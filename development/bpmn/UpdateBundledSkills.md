<!-- miku-bpmn: split-v1 -->

# Update bundled Agent Skills [miku:bpmn:process:UpdateBundledSkills]

Follow the repository instructions in DEVELOPMENT.md. Keep receipts for the same run and reconcile incomplete effects before retrying.

Keep the verified PR URL and head from VerifyDraft and the verified merge commit
and tag from VerifyMerge in the run results. Use those values for the GitHub
User Tasks and remote verification. See DEVELOPMENT.md for staging and resumption.

## Start [miku:bpmn:startEvent:Start]

Receive the explicit release workflow request and absolute repository path. Reuse the established SCM authority and repository rules.

## CheckUpdates [miku:bpmn:task:CheckUpdates]

Inspect branch and worktree. Use scripts/check-bundled-updates.mjs and the update procedure in DEVELOPMENT.md to compare upstream default-branch HEADs and recorded pins. Retain the exact SHA per source. If the script reports that GitHub authentication is required, ask the user to run `gh auth login` and rerun it before responding. Stop if no update is available, results are incomplete, or unrelated changes would be included in the commit.

```miku
output_schema: {type: object, properties: {route: {enum: [continue, stop]}}, required: [route]}
```

## CheckUpdatesRoute [miku:bpmn:exclusiveGateway:CheckUpdatesRoute]

Follow the recorded outcome.

## ImportUpdates [miku:bpmn:task:ImportUpdates]

Apply the selected SHAs to pom.xml and config/skill-index-policy.json. Update the relevant documentation under the repository procedure and review the diff. Stop on an incomplete import.

```miku
output_schema: {type: object, properties: {route: {enum: [continue, stop]}}, required: [route]}
```

## ImportUpdatesRoute [miku:bpmn:exclusiveGateway:ImportUpdatesRoute]

Follow the recorded outcome.

## VersionIncrement [miku:bpmn:callActivity:VersionIncrement]

Run the matching SCM definition on the same repository. Preserve the actual runner result and the operation identity for the next task.

```miku
bindings: {repo: input.repo, request: input.request}
```

## WorkCommit [miku:bpmn:callActivity:WorkCommit]

Run the matching SCM definition on the same repository. Preserve the actual runner result and the operation identity for the next task.

```miku
bindings: {repo: input.repo, request: input.request}
```

## SyncPush [miku:bpmn:callActivity:SyncPush]

Run the matching SCM definition on the same repository. Preserve the actual runner result and the operation identity for the next task.

```miku
bindings: {repo: input.repo, request: input.request}
```

## SyncPull [miku:bpmn:callActivity:SyncPull]

Run the matching SCM definition on the same repository. Preserve the actual runner result and the operation identity for the next task.

```miku
bindings: {repo: input.repo, request: input.request}
```

## VerifyBundle [miku:bpmn:task:VerifyBundle]

Confirm the version increment succeeded under the repository version policy. Run mvn package at the resulting version, verify EXTERNAL_SKILLS.lock against the selected pins, and run scripts/check-release-archive.mjs on the resulting ZIP. Run git diff --check and inspect status. Stop on failure.

```miku
output_schema: {type: object, properties: {route: {enum: [continue, stop]}}, required: [route]}
```

## VerifyBundleRoute [miku:bpmn:exclusiveGateway:VerifyBundleRoute]

Follow the recorded outcome.

## VerifyCommit [miku:bpmn:task:VerifyCommit]

Verify WorkCommit produced the intended local commit before proceeding. Check that no unrelated paths entered the commit. Stop if the commit did not complete.

```miku
output_schema: {type: object, properties: {route: {enum: [continue, stop]}}, required: [route]}
```

## VerifyCommitRoute [miku:bpmn:exclusiveGateway:VerifyCommitRoute]

Follow the recorded outcome.

## VerifyDraft [miku:bpmn:task:VerifyDraft]

Verify SyncPush published the branch and produced a Draft PR for the intended head. Return its URL and the full 40-character published head SHA with continue. If only PR creation is unresolved, use the saved SCM operation to reconcile that stage before advancing.

```miku
output_schema:
  type: object
  properties:
    route: {enum: [continue, stop]}
    url: {type: string, minLength: 1}
    head: {type: string, pattern: '^[0-9a-f]{40}$'}
  required: [route]
  if: {properties: {route: {const: continue}}}
  then: {required: [url, head]}
```

## VerifyDraftRoute [miku:bpmn:exclusiveGateway:VerifyDraftRoute]

Follow the recorded outcome.

## ReadyForReview [miku:bpmn:userTask:ReadyForReview]

Present the verified Draft PR URL and ask the user to open it and select Ready for review. Return continue only after the person reports completing the stated action. Return stop if they abandon the run.

```miku
output_schema: {type: object, properties: {route: {enum: [continue, stop]}}, required: [route]}
```

## ReadyForReviewRoute [miku:bpmn:exclusiveGateway:ReadyForReviewRoute]

Follow the recorded outcome.

## Merge [miku:bpmn:userTask:Merge]

Ask the user to merge that PR after review. Record the reported merge result. Return continue only after the person reports completing the stated action. Return stop if they abandon the run.

```miku
output_schema: {type: object, properties: {route: {enum: [continue, stop]}}, required: [route]}
```

## MergeRoute [miku:bpmn:exclusiveGateway:MergeRoute]

Follow the recorded outcome.

## VerifyMerge [miku:bpmn:task:VerifyMerge]

Verify the same PR was merged and resolve its exact merge commit on the target base. Derive the tag from the verified project version and repository policy. Return the tag and the full 40-character merge commit SHA with continue. Stop for an existing tag pointing elsewhere.

```miku
output_schema:
  type: object
  properties:
    route: {enum: [continue, stop]}
    tag: {type: string, minLength: 1}
    commit: {type: string, pattern: '^[0-9a-f]{40}$'}
  required: [route]
  if: {properties: {route: {const: continue}}}
  then: {required: [tag, commit]}
```

## VerifyMergeRoute [miku:bpmn:exclusiveGateway:VerifyMergeRoute]

Follow the recorded outcome.

## Tag [miku:bpmn:userTask:Tag]

Show the verified tag name and merge commit. Ask the user to create that tag or report that it already points to the verified commit. Return continue only after the person reports completing the stated action. Return stop if they abandon the run.

```miku
output_schema: {type: object, properties: {route: {enum: [continue, stop]}}, required: [route]}
```

## TagRoute [miku:bpmn:exclusiveGateway:TagRoute]

Follow the recorded outcome.

## VerifyTag [miku:bpmn:task:VerifyTag]

Verify the remote tag resolves to the expected merge commit. Stop if the tag is absent or differs.

```miku
output_schema: {type: object, properties: {route: {enum: [continue, stop]}}, required: [route]}
```

## VerifyTagRoute [miku:bpmn:exclusiveGateway:VerifyTagRoute]

Follow the recorded outcome.

## Report [miku:bpmn:task:Report]

Check SyncPull actually completed and report the upstream SHAs, version, PR, tag, and resulting branch and HEAD. If pull is pending or failed, report the remaining work without claiming completion.

## Done [miku:bpmn:endEvent:Done]

Return the reported result.

## Stopped [miku:bpmn:endEvent:Stopped]

Report the reason for stopping and any changes already made.

<!-- miku:anchor Flow1 -->

<!-- miku:anchor Flow2 -->

<!-- miku:anchor Flow3 -->

<!-- miku:anchor Flow4 -->

<!-- miku:anchor Flow5 -->

<!-- miku:anchor Flow6 -->

<!-- miku:anchor Flow7 -->

<!-- miku:anchor Flow8 -->

<!-- miku:anchor Flow9 -->

<!-- miku:anchor Flow10 -->

<!-- miku:anchor Flow11 -->

<!-- miku:anchor Flow12 -->

<!-- miku:anchor Flow13 -->

<!-- miku:anchor Flow14 -->

<!-- miku:anchor Flow15 -->

<!-- miku:anchor Flow16 -->

<!-- miku:anchor Flow17 -->

<!-- miku:anchor Flow18 -->

<!-- miku:anchor Flow19 -->

<!-- miku:anchor Flow20 -->

<!-- miku:anchor Flow21 -->

<!-- miku:anchor Flow22 -->

<!-- miku:anchor Flow23 -->

<!-- miku:anchor Flow24 -->

<!-- miku:anchor Flow25 -->

<!-- miku:anchor Flow26 -->

<!-- miku:anchor Flow27 -->

<!-- miku:anchor Flow28 -->

<!-- miku:anchor Flow29 -->

<!-- miku:anchor Flow30 -->

<!-- miku:anchor Flow31 -->

<!-- miku:anchor Flow32 -->

<!-- miku:anchor Flow33 -->

<!-- miku:anchor Flow34 -->

<!-- miku:anchor Flow35 -->

<!-- miku:anchor Flow36 -->
