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

The candidate branches cover a policy regression, an unrelated analytics change, a moved binding, and a bounded large repository with 1,024 deterministic generated source files. The large corpus stays below 16 MiB and includes a multi-page Unicode blob. Provider-cap extremes remain synthetic-test responsibilities and must not be added as permanent repository data.

The `fixture_manifest` branch is created only after every scenario commit is final. [`fixture/assurance-scenarios.json`](fixture/assurance-scenarios.json) pins each base and head commit and tree, initialization and binding state, exact changed-path digest, expected relevance, bounded source reads, and deterministic or semantic result. Run `node scripts/generate-assurance-manifest.mjs` to reproduce it from the immutable local branches. The manifest intentionally omits its own commit identity so regeneration has no self-reference.

Fixture PRs target `assurance_base_fixture`, are closed without merging, and remain immutable provider objects. Repository-specific PR numbers belong to the consuming platform test map because the public and private repositories must retain identical Git trees.
