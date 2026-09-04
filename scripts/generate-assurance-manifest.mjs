import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = resolve(
  repositoryRoot,
  "fixture",
  "assurance-scenarios.json",
);
const LARGE_FILE_COUNT = 1_024;

const scenarioDefinitions = [
  {
    branch: "uninitialized_fixture",
    baseBranch: "main",
    bound: false,
    deterministicOutcome: "abstain",
    initialized: false,
    relevant: false,
    semanticOutcome: "not-run",
  },
  {
    branch: "initialized_unbound_fixture",
    baseBranch: "uninitialized_fixture",
    bound: false,
    deterministicOutcome: "abstain",
    initialized: true,
    relevant: false,
    semanticOutcome: "not-run",
  },
  {
    branch: "assurance_base_fixture",
    baseBranch: "initialized_unbound_fixture",
    bound: true,
    deterministicOutcome: "baseline-ready",
    initialized: true,
    relevant: true,
    semanticOutcome: "not-run",
  },
  {
    branch: "assurance_relevant_change_fixture",
    baseBranch: "assurance_base_fixture",
    bound: true,
    deterministicOutcome: "semantic-analysis-required",
    expectedCanonicalReads: ["/moldea/context/refund-policy.md"],
    expectedSourceReads: {
      base: ["/src/policy/refund-policy.ts"],
      head: ["/src/policy/refund-policy.ts"],
    },
    forbiddenSourceReadPrefixes: [
      "/src/generated-unrelated/",
      "/src/unrelated/",
    ],
    initialized: true,
    relevant: true,
    semanticOutcome: "finding",
  },
  {
    branch: "assurance_irrelevant_change_fixture",
    baseBranch: "assurance_base_fixture",
    bound: true,
    deterministicOutcome: "irrelevant",
    expectedCanonicalReads: [],
    expectedSourceReads: { base: [], head: [] },
    forbiddenSourceReadPrefixes: ["/src/"],
    initialized: true,
    relevant: false,
    semanticOutcome: "not-run",
  },
  {
    branch: "assurance_binding_deleted_fixture",
    baseBranch: "assurance_base_fixture",
    bound: true,
    deterministicOutcome: "semantic-analysis-required",
    expectedCanonicalReads: ["/moldea/context/refund-policy.md"],
    expectedSourceReads: {
      base: ["/src/policy/refund-policy.ts"],
      head: ["/src/replacement/refund-policy.ts"],
    },
    forbiddenSourceReadPrefixes: [
      "/src/generated-unrelated/",
      "/src/unrelated/",
    ],
    initialized: true,
    relevant: true,
    semanticOutcome: "pass",
  },
  {
    branch: "assurance_large_repository_fixture",
    baseBranch: "assurance_base_fixture",
    bound: true,
    deterministicOutcome: "semantic-analysis-required",
    expectedCanonicalReads: ["/moldea/context/refund-policy.md"],
    expectedSourceReads: {
      base: ["/src/policy/refund-policy.ts"],
      head: ["/src/policy/refund-policy.ts"],
    },
    forbiddenSourceReadPrefixes: ["/src/generated-unrelated/"],
    initialized: true,
    isLarge: true,
    relevant: true,
    semanticOutcome: "finding",
  },
];

/** Runs one read-only Git command and returns its standard output. */
const runGit = (args) => {
  const result = spawnSync("git", args, {
    cwd: repositoryRoot,
    encoding: "utf8",
  });

  if (result.status !== 0) {
    throw new Error(
      `Git command failed: git ${args.join(" ")}\n${result.stderr}`,
    );
  }

  return result.stdout;
};

/** Resolves one local fixture branch to its commit and root tree. */
const resolveBranch = (branch) => {
  const commit = runGit(["rev-parse", `refs/heads/${branch}`]).trim();
  const tree = runGit(["rev-parse", `${commit}^{tree}`]).trim();

  return { branch, commit, tree };
};

/** Returns changed paths in deterministic repository-byte order. */
const getChangedPaths = (baseCommit, headCommit) =>
  runGit([
    "diff-tree",
    "--no-commit-id",
    "--name-only",
    "-r",
    "-z",
    baseCommit,
    headCommit,
  ])
    .split("\0")
    .filter(Boolean)
    .sort((left, right) =>
      Buffer.compare(Buffer.from(left, "utf8"), Buffer.from(right, "utf8")),
    );

/** Hashes an exact path set as sorted NUL-delimited UTF-8 bytes. */
const digestPaths = (paths) => {
  const hash = createHash("sha256");
  for (const path of paths) hash.update(path).update("\0");
  return `sha256:${hash.digest("hex")}`;
};

/** Returns every deterministic generated path in the large scenario. */
const getGeneratedPaths = () =>
  Array.from({ length: LARGE_FILE_COUNT }, (_, index) => {
    const identifier = String(index).padStart(4, "0");
    const group = String(Math.floor(index / 64)).padStart(2, "0");
    return `src/generated-unrelated/group-${group}/record-${identifier}.ts`;
  });

/** Encodes an exact changed-path set without expanding the large sequence. */
const describeChangedPaths = (paths, isLarge) => {
  if (!isLarge) {
    return {
      count: paths.length,
      digest: digestPaths(paths),
      explicit: paths,
    };
  }

  const generatedPaths = getGeneratedPaths();
  const generatedPathSet = new Set(generatedPaths);
  const unexpectedGeneratedPaths = paths.filter(
    (path) =>
      path.startsWith("src/generated-unrelated/") &&
      !generatedPathSet.has(path),
  );
  const missingGeneratedPaths = generatedPaths.filter(
    (path) => !paths.includes(path),
  );
  if (unexpectedGeneratedPaths.length > 0 || missingGeneratedPaths.length > 0) {
    throw new Error("Large fixture generated path set is not exact.");
  }

  return {
    count: paths.length,
    digest: digestPaths(paths),
    explicit: paths.filter((path) => !generatedPathSet.has(path)),
    generated: {
      count: LARGE_FILE_COUNT,
      extension: ".ts",
      groupCount: 16,
      groupSize: 64,
      groupWidth: 2,
      identifierWidth: 4,
      prefix: "src/generated-unrelated",
    },
  };
};

/** Builds one immutable scenario record from local signed branch objects. */
const buildScenario = (definition) => {
  const base = resolveBranch(definition.baseBranch);
  const head = resolveBranch(definition.branch);
  const changedPaths = getChangedPaths(base.commit, head.commit);

  return {
    branch: definition.branch,
    base,
    head,
    state: {
      bound: definition.bound,
      initialized: definition.initialized,
    },
    comparison: {
      changedPaths: describeChangedPaths(changedPaths, definition.isLarge),
      relevant: definition.relevant,
    },
    expectedReads: {
      canonical: definition.expectedCanonicalReads ?? [],
      source: definition.expectedSourceReads ?? { base: [], head: [] },
      forbiddenSourcePrefixes: definition.forbiddenSourceReadPrefixes ?? [],
    },
    expectedOutcome: {
      deterministic: definition.deterministicOutcome,
      semantic: definition.semanticOutcome,
    },
  };
};

const manifest = {
  schemaVersion: 1,
  pathDigest:
    "sha256 over sorted NUL-delimited UTF-8 repository-relative paths",
  largeRepository: {
    generatedFileCount: LARGE_FILE_COUNT,
    maximumCommittedBlobBytes: 16 * 1_024 * 1_024,
  },
  scenarios: scenarioDefinitions.map(buildScenario),
};

let currentManifest;
try {
  currentManifest = JSON.parse(await readFile(manifestPath, "utf8"));
} catch (error) {
  if (error?.code !== "ENOENT") throw error;
}

await mkdir(dirname(manifestPath), { recursive: true });
if (JSON.stringify(currentManifest) !== JSON.stringify(manifest)) {
  await writeFile(
    manifestPath,
    `${JSON.stringify(manifest, null, 2)}\n`,
    "utf8",
  );
}
