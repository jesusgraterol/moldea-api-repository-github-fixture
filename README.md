# moldea-api-repository-github-fixture

Public GitHub repository fixture for testing the `@moldea/api-repository-github` reader against stable committed Git objects.

## Fixture contract

The `main` branch contains the baseline snapshot. The `snapshot_variant` branch starts from that baseline, changes `fixture/branch-state.txt`, and adds `fixture/variant-only.txt`. The `cross_composition_fixture` branch starts from the baseline and adds a valid, representative `moldea/**` project plus related and unrelated implementation files. The `project_inspection_fixture` branch starts from `cross_composition_fixture` commit `fe3c051b187261b98c03eebb6f3dc8359a5d43c0` and expands that project across the complete current universal inspection contract and one representative official runtime adapter. Tests must treat every published fixture branch as an immutable input and must never update one during execution.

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

## Cross-composition contract

The `cross_composition_fixture` branch supports equivalence checks between the GitHub reader, Repository FS, Core, and the canonical CLI composition. Its `moldea/moldea.yaml` manifest exercises exact bindings and exact and glob `affectedBy` relationships across context, decisions, an agent, a tool, and a skill.

The branch also contains an unrelated source area. Structural Core inspection may inspect repository metadata for declared relationships, but it must not materialize unrelated source-file content. Tests may read every bounded fixture file only when verifying complete source equivalence.

## Project-inspection contract

The `project_inspection_fixture` branch adds complete context, decision supersession, runtime guidance, two agents, optional handoff behavior, variables, bindings, schemas, tools, skills, mirrors, unresolved requirements, and deterministic OpenAI Responses adapter evidence. It remains a static source fixture: its declared OpenAI dependency and source files are inspected as text and are never installed or executed.

Tests use this branch for full repository, Core, runtime-adapter, and CLI result parity. Ordinary inspection lists canonical metadata beneath `moldea/**` and reads only canonical documents and selected bound implementation files. Exhaustive regular-file reads are reserved for the bounded source-equivalence assertion.
