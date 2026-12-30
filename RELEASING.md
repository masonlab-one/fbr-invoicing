# Releasing

How a change reaches nuget.org and npm. The three .NET packages are released together, with the same version, on `v*`
tags. The TypeScript package (`typescript/`) has its own version, changelog and `npm-v*` tags.

## Flow

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Contributor
    actor M as Maintainer
    participant GH as GitHub
    participant CLA as CLA Assistant
    participant CI as ci workflow
    participant RW as release workflow
    participant NG as nuget.org

    Dev->>GH: Pull request to main
    GH->>CLA: first-time contributor?
    CLA-->>Dev: sign the CLA (one click)
    GH->>CI: dotnet test (incl. conformance kit), pack
    CI-->>GH: required check "dotnet"
    M->>GH: Squash-merge
    M->>GH: Create release with tag vX.Y.Z on main
    GH->>RW: push tag v*
    RW->>RW: Fail unless the tag is on main and CHANGELOG.md has the version
    RW->>RW: dotnet test, dotnet pack -p:Version=X.Y.Z (all packages)
    RW-->>M: Waits for "nuget" environment approval
    M->>RW: Approve
    RW->>NG: NuGet/login trades the GitHub OIDC token for a 1-hour key
    RW->>NG: dotnet nuget push (skip duplicates)
```

## Before tagging

1. Move entries from each package's `PublicAPI.Unshipped.txt` to `PublicAPI.Shipped.txt` (previews may keep them).
2. Rename `[Unreleased]` in `CHANGELOG.md` to the version and date, and add a fresh `[Unreleased]`.
3. Keep the `-preview` suffix until the kit is verified against the live FBR sandbox.
4. Merge that change to `main`, then create the GitHub release.

## Guards

- `main` is protected: pull request and the `dotnet` check required, no force-push.
- The CLA must be signed before a contribution is merged.
- The `nuget` environment needs a maintainer's approval. No API key is stored.
- A version on nuget.org cannot be deleted, only unlisted.
- After a release is published, the `issues` workflow comments the version on every issue fixed in it and closes them.

## TypeScript package (npm)

1. In `typescript/`, set `version` in `package.json` and rename `[Unreleased]` in `typescript/CHANGELOG.md` to that
   version and date, with a fresh `[Unreleased]`. Run `npm run api` and commit `etc/` if the public API changed.
2. Merge that change to `main`, then create a GitHub release with tag `npm-vX.Y.Z` on `main`.
3. The `release-npm` workflow fails unless the tag is on `main`, matches `typescript/package.json` and has a changelog
   section. It runs lint, tests, build, the API report check and `publint`, then waits for the `npm` environment
   approval and publishes with npm trusted publishing (no token stored) and a provenance statement. A pre-release
   (`npm-v1.2.0-rc.1`) goes to the `next` dist-tag.
