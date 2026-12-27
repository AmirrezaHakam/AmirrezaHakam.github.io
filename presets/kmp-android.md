# Preset: KMP / Android

Copy this block into `AGENTS.md` when initializing a Kotlin Multiplatform / Android repo.

## Commands

- **Lint/Check:** `./gradlew check`
- **Test:** `./gradlew testDebugUnitTest`
- **Build:** `./gradlew assembleDebug`

## Boundaries

- Audit state mutations, concurrency/coroutine scopes, and offline persistence changes before merging; never alter signing configs or release keys.

## Review Focus

Lifecycle leaks, thread safety, and release-readiness diffs.
