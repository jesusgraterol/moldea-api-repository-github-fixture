# moldea-api-repository-github-fixture

Public GitHub repository fixture for testing the `@moldea/api-repository-github` reader against stable committed Git objects.

## Fixture contract

The `main` branch contains the baseline snapshot. The `snapshot_variant` branch starts from that baseline, changes `fixture/branch-state.txt`, and adds `fixture/variant-only.txt`. Tests must treat both branches as immutable inputs and must never update them during execution.

| Path                         | Git representation         | Purpose                                                   |
| ---------------------------- | -------------------------- | --------------------------------------------------------- |
| `fixture/regular.txt`        | regular file (`100644`)    | Exact UTF-8 file bytes.                                   |
| `fixture/empty.txt`          | regular file (`100644`)    | Zero-byte file behavior.                                  |
| `fixture/nested/content.txt` | regular file (`100644`)    | Nested directory inventory.                               |
| `fixture/executable.sh`      | executable file (`100755`) | Executable blobs remain repository files.                 |
| `fixture/link-to-regular`    | symbolic link (`120000`)   | Symlinks are represented without following their target.  |
| `fixture/case/Case.txt`      | regular file (`100644`)    | First case-distinct path.                                 |
| `fixture/case/case.txt`      | regular file (`100644`)    | Second case-distinct path.                                |
| `fixture/unicode/café.txt`   | regular file (`100644`)    | Composed-Unicode path preservation without normalization. |
| `fixture/branch-state.txt`   | regular file (`100644`)    | Distinguishes the baseline and variant snapshots.         |

The fixture intentionally contains no credentials, generated output, Git LFS objects, or submodules. Synthetic provider tests own malformed-response and gitlink coverage without introducing another external repository dependency.

## Assurance fixture branches

The `uninitialized_fixture` branch adds a small realistic TypeScript refund-policy application without a `/moldea/**` tree. It is the pre-adoption baseline for source exploration and silent moldea abstention. The `initialized_unbound_fixture` branch adds the minimum valid project state without agents or implementation relationships. The `assurance_base_fixture` branch declares the canonical refund policy, one exact implementation binding, focused `affectedBy` paths, and unrelated source that a bounded analysis must not materialize.

Every assurance branch is immutable after a platform test pins its commit. Public and private repositories receive the same signed commit objects so visibility changes authentication only.
