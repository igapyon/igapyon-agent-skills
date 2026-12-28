"""Install selected skills from the igapyon-agent-skills distribution."""
import argparse
import json
import re
import shutil
import stat
import subprocess
import tempfile
import unicodedata
from pathlib import Path
from urllib.parse import quote
from zipfile import ZipFile, BadZipFile

REPO = "igapyon/igapyon-agent-skills"
ASSET = re.compile(r"igapyon-agent-skills-[0-9][a-zA-Z0-9.+-]*\.zip")
SKILL = re.compile(r"[a-z0-9][a-z0-9-]*")
HOSTS = {
    "codex": ".codex",
    "claude": ".claude",
    "copilot": ".copilot",
    "gemini": ".gemini",
    "opencode": ".config/opencode",
    "cursor": ".cursor",
    "agents": ".agents",
}


def run(*args):
    result = subprocess.run(args, text=True, capture_output=True, check=False)
    if result.returncode:
        raise ValueError(result.stderr.strip() or f"{args[0]} failed ({result.returncode})")
    return result.stdout


def archive_for(args, temporary):
    if args.zip:
        return args.zip.expanduser().resolve(strict=True), None
    endpoint = f"repos/{REPO}/releases"
    if args.tag:
        releases = [json.loads(run("gh", "api", f"{endpoint}/tags/{quote(args.tag, safe='')}"))]
    else:
        pages = json.loads(run("gh", "api", "--paginate", "--slurp", f"{endpoint}?per_page=100"))
        releases = (release for page in pages for release in page)
    for release in releases:
        if release["draft"] or (release["prerelease"] and not args.tag):
            continue
        names = [item["name"] for item in release["assets"] if ASSET.fullmatch(item["name"])]
        if len(names) > 1:
            raise ValueError(f"Multiple distribution ZIPs on {release['tag_name']}")
        if names:
            tag = release["tag_name"]
            run("gh", "release", "download", "--repo", REPO, "--pattern", names[0],
                "--dir", str(temporary), "--", tag)
            return temporary / names[0], tag
    raise ValueError("No distribution ZIP found")


def extract_skills(archive, temporary):
    with ZipFile(archive) as bundle:
        entries = []
        seen = set()
        for member in bundle.infolist():
            name = member.orig_filename.rstrip("/")
            parts = name.split("/")
            if (not name or any(part in ("", ".", "..") for part in parts)
                    or any(ord(char) < 32 or char in "\\:" for char in name)):
                raise ValueError(f"Unsafe archive path: {name!r}")
            key = unicodedata.normalize("NFC", name).casefold()
            if key in seen:
                raise ValueError(f"Duplicate archive path: {name!r}")
            seen.add(key)
            mode = member.external_attr >> 16
            if stat.S_IFMT(mode) not in (0, stat.S_IFREG, stat.S_IFDIR):
                raise ValueError(f"Unsupported archive entry: {name!r}")
            entries.append((member, parts, mode))
        roots = {parts[0] for _, parts, _ in entries}
        prefix = 0 if "skills" in roots else 1
        if prefix and len(roots) != 1:
            raise ValueError("Expected an igapyon-agent-skills distribution ZIP")
        layout = {tuple(parts[prefix:]) for _, parts, _ in entries}
        if ("EXTERNAL_SKILLS.lock",) not in layout:
            raise ValueError("Distribution ZIP is missing EXTERNAL_SKILLS.lock")
        names = set()
        for member, parts, mode in entries:
            parts = parts[prefix:]
            if not parts or parts[0] != "skills" or len(parts) < 2:
                continue
            name = parts[1]
            if not SKILL.fullmatch(name) or (len(parts) == 2 and not member.is_dir()):
                raise ValueError(f"Invalid skill directory: {name!r}")
            names.add(name)
            target = temporary.joinpath(*parts)
            if member.is_dir():
                target.mkdir(parents=True, exist_ok=True)
            else:
                target.parent.mkdir(parents=True, exist_ok=True)
                with bundle.open(member) as source, target.open("xb") as output:
                    shutil.copyfileobj(source, output)
                target.chmod(0o755 if mode & 0o111 else 0o644)
    if not names or any(not (temporary / "skills" / n / "SKILL.md").is_file() for n in names):
        raise ValueError("Missing skill definitions in distribution ZIP")
    return names


def mirror(source, target, preview):
    flags = ("-a", "--dry-run", "--checksum", "--itemize-changes") if preview else ("-a", "--checksum")
    return run("rsync", *flags, "--delete", "--omit-dir-times", "--no-times",
               "--no-owner", "--no-group", "--", f"{source}/", f"{target}/")


def is_installed(directory):
    definition = directory / "SKILL.md"
    return (not directory.is_symlink() and directory.is_dir()
            and not definition.is_symlink() and definition.is_file())


def install(args):
    destination = (args.dest or Path.home() / HOSTS[args.host] / "skills").expanduser().absolute()
    if destination.is_symlink() or (destination.exists() and not destination.is_dir()):
        raise ValueError(f"Invalid skills directory: {destination}")
    destination = destination.resolve()
    if not destination.is_dir() or not any(is_installed(entry) for entry in destination.iterdir()):
        raise ValueError(f"Destination must already contain an installed skill: {destination}")
    state = args.workplace.expanduser().resolve() / "agent-skills-installer"
    history_path = state / "history.json"
    history = json.loads(history_path.read_text()) if history_path.exists() else {}
    installed = history.setdefault(str(destination), {})
    if args.apply:
        state.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as directory:
        temporary = Path(directory)
        archive, tag = archive_for(args, temporary)
        names = extract_skills(archive, temporary)
        if args.mode == "selected":
            unknown = set(args.skill) - names
            if unknown:
                raise ValueError(f"Unknown skills: {', '.join(sorted(unknown))}")
            names = set(args.skill)
        elif args.mode == "installed-only":
            names = {name for name in names if is_installed(destination / name)}
        print(f"Destination: {destination}\nZIP: {archive.name}\nRelease: {tag or 'unknown'}", flush=True)
        if not names:
            print("No skills selected.")
            return
        for name in sorted(names):
            target = destination / name
            if state.is_relative_to(target):
                raise ValueError(f"History directory overlaps skill: {target}")
            if target.is_symlink() or (target.exists() and not target.is_dir()):
                raise ValueError(f"Invalid skill destination: {target}")
            previous = installed.get(name, {}).get("tag") or "unknown"
            source = temporary / "skills" / name
            print(f"{name} (previous Release: {previous})")
            print((mirror(source, target, True) or "  identical") if target.exists() else "  add")
        if not args.apply:
            return
        destination.mkdir(parents=True, exist_ok=True)
        for name in sorted(names):
            target = destination / name
            source = temporary / "skills" / name
            if target.is_symlink():
                raise ValueError(f"Invalid skill destination: {target}")
            mirror(source, target, False)
            if any(not line.startswith(".f..T.... ") for line in mirror(source, target, True).splitlines()):
                raise ValueError(f"Verification failed: {name}")
            installed[name] = {"tag": tag, "zip": archive.name}
            with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", dir=state, delete=False) as output:
                json.dump(history, output, indent=2)
                output.write("\n")
            Path(output.name).replace(history_path)
            print(f"Applied and verified: {name}", flush=True)


def discover_destinations():
    found = []
    for host, folder in HOSTS.items():
        path = Path.home() / folder / "skills"
        if path.is_dir() and not path.is_symlink():
            found.append({"host": host, "path": str(path), "eligible": any(
                is_installed(entry) for entry in path.iterdir())})
    return found


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--list-destinations", action="store_true")
    source = parser.add_mutually_exclusive_group()
    source.add_argument("--zip", type=Path)
    source.add_argument("--tag")
    destination = parser.add_mutually_exclusive_group()
    destination.add_argument("--host", choices=[*HOSTS, "all"])
    destination.add_argument("--dest", type=Path)
    parser.add_argument("--mode", choices=("all", "installed-only", "selected"))
    parser.add_argument("--skill", action="append", default=[])
    parser.add_argument("--workplace", type=Path, default=Path("workplace"))
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    if args.list_destinations:
        if args.host or args.dest or args.mode or args.skill or args.zip or args.tag or args.apply:
            parser.error("--list-destinations cannot be combined with installation options")
        print(json.dumps(discover_destinations(), ensure_ascii=False, indent=2))
        return
    if not (args.host or args.dest) or not args.mode:
        parser.error("a destination and --mode are required")
    if bool(args.skill) != (args.mode == "selected"):
        parser.error("--skill is required for selected mode and only allowed in that mode")
    try:
        if args.host == "all":
            destinations = discover_destinations()
            if not destinations:
                raise ValueError("No existing skills directories found")
            ineligible = [item["path"] for item in destinations if not item["eligible"]]
            if ineligible:
                raise ValueError("Destinations without an installed skill: " + ", ".join(ineligible))
            for item in destinations:
                args.host = item["host"]
                install(args)
        else:
            install(args)
    except (ValueError, OSError, BadZipFile) as error:
        parser.exit(1, f"Install failed: {error}\n")


if __name__ == "__main__":
    main()
