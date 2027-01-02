---
purpose: ai-agent-goal
read_when:
  - before_starting_work
  - before_finishing_work
  - when_scope_is_unclear
update_when:
  - goal_changes
  - done_conditions_change
  - stop_conditions_change
---

# Goal

## Objective

Maintain igapyon-agent-skills as a release bundle of the internal Skills in
`skills/` and the external Skills pinned in `pom.xml`, with documentation that
matches what the bundle contains.

There is no single active project goal. Take the objective of each piece of
work from the user's request, and check `TODO.md` for unfinished items.

## Done Conditions

- The requested change is complete within its scope.
- The checks that `DEVELOPMENT.md` assigns to that kind of change pass.
- Catalogs, counts, pins, and install guidance agree with the release bundle.

## Stop

- Do not infer authorization to commit, push, tag, publish a Release, or
  install Skills locally.
- Do not modify an external Skill here. Change it in its upstream repository,
  then update the pin.
- Do not claim the update collector's remaining items in `TODO.md` are complete.
