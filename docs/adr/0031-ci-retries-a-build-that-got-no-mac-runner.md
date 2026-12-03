# 0031 - CI retries a build that got no Mac runner

Status: accepted

## Context

This adds to ADR 0016, which still holds.
GitHub sometimes finds no `macos-26` runner for a job in 15 minutes, cancels it before any step runs, and marks the run failed with "The job was not acquired by Runner".
Nothing in the code is wrong then, and a manual re-run a few minutes later passes.
Three pushes to `main` in a row failed this way, so no TestFlight build came from them until someone re-ran the last one by hand.
Re-running an older run is not safe: Xcode gives each upload the next build number, so an older commit uploaded again reaches TestFlight as the newest build.
It would also cancel the newer run of the same ref through `ios.yml`'s concurrency group.

## Decision

- `.github/workflows/ios-retry.yml` runs on `workflow_run` each time a run of `ios.yml` completes, on `ubuntu-latest`, with `actions: write` and no checkout.
- It re-runs the failed jobs only while all three hold:
  - the run's conclusion is `failure`;
  - one of its jobs ended `cancelled` with no runner name, so it never started;
  - the run's commit is still the head of its branch, read from the head repository, so forks work too.
- It waits for each re-run with `gh run watch` and checks again, up to three re-runs.
- It skips runs that it re-ran itself (`triggering_actor` is `github-actions[bot]`), so only its own loop counts the re-runs.
- A run with a real failure has a runner on its failed job, so it stays red.

## Consequences

- A run that got no Mac runner turns green on its own once GitHub has one free, with no one watching.
- A merge that waits for a runner reaches TestFlight up to an hour later instead of never.
- The retry job holds an Ubuntu runner while it waits; the repository is public, so it costs no minutes.
- After three re-runs with no runner, the run stays red and someone re-runs it by hand.
- `workflow_run` takes the workflow from `main`, so a change to `ios-retry.yml` works only once merged.
- Nothing tests the retry rules; the workflow's own log says why it re-ran or skipped each run.
