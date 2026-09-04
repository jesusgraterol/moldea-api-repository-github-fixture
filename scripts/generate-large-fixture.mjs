import { createHash } from "node:crypto";
import {
  mkdir,
  readFile,
  readdir,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const GENERATED_FILE_COUNT = 1_024;
const GENERATED_ROOT_NAME = "generated-unrelated";
const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const generatedRoot = join(repositoryRoot, "src", GENERATED_ROOT_NAME);

/** Creates deterministic source for one generated fixture record. */
const createSource = (index) => {
  const identifier = String(index).padStart(4, "0");
  const seed = createHash("sha256")
    .update(`moldea-fixture-${identifier}`)
    .digest("hex");
  const payload =
    index === 0
      ? "áβ🙂".repeat(32_768)
      : `${seed}:${"abcdefghijklmnopqrstuvwxyz0123456789".repeat(48)}`;

  return `// deterministic large-repository fixture record ${identifier}\nexport const GENERATED_RECORD_${identifier} = ${JSON.stringify(payload)};\n`;
};

/** Returns the portable path for one generated fixture record. */
const getGeneratedPath = (index) => {
  const identifier = String(index).padStart(4, "0");
  const group = String(Math.floor(index / 64)).padStart(2, "0");

  return join(generatedRoot, `group-${group}`, `record-${identifier}.ts`);
};

/** Lists generated fixture files without following links. */
const listGeneratedFiles = async (directoryPath) => {
  const entries = await readdir(directoryPath, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const entryPath = join(directoryPath, entry.name);
    if (entry.isDirectory())
      files.push(...(await listGeneratedFiles(entryPath)));
    else if (entry.isFile()) files.push(entryPath);
    else throw new Error(`Unsupported generated fixture entry: ${entryPath}`);
  }

  return files.sort();
};

/** Writes the complete deterministic large-repository fixture. */
const writeFixture = async () => {
  await rm(generatedRoot, { force: true, recursive: true });

  for (let index = 0; index < GENERATED_FILE_COUNT; index += 1) {
    const filePath = getGeneratedPath(index);
    await mkdir(dirname(filePath), { recursive: true });
    await writeFile(filePath, createSource(index), "utf8");
  }
};

/** Verifies exact generated content and the bounded logical byte total. */
const verifyFixture = async () => {
  const files = await listGeneratedFiles(generatedRoot);
  if (files.length !== GENERATED_FILE_COUNT) {
    throw new Error(
      `Expected ${GENERATED_FILE_COUNT} generated files, received ${files.length}.`,
    );
  }

  let totalBytes = 0;
  for (let index = 0; index < GENERATED_FILE_COUNT; index += 1) {
    const filePath = getGeneratedPath(index);
    const [actualSource, fileStats] = await Promise.all([
      readFile(filePath, "utf8"),
      stat(filePath),
    ]);
    if (actualSource !== createSource(index)) {
      throw new Error(
        `Generated fixture content differs: ${relative(repositoryRoot, filePath)}`,
      );
    }
    totalBytes += fileStats.size;
  }

  if (totalBytes > 16 * 1_024 * 1_024) {
    throw new Error(`Generated fixture exceeds 16 MiB: ${totalBytes} bytes.`);
  }

  process.stdout.write(
    `${JSON.stringify({ files: files.length, totalBytes, status: "valid" })}\n`,
  );
};

const mode = process.argv[2];
if (mode === "--write") await writeFixture();
else if (mode === "--verify") await verifyFixture();
else
  throw new Error(
    "Usage: node scripts/generate-large-fixture.mjs --write|--verify",
  );
