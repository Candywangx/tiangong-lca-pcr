import {
  closeSync,
  constants as fsConstants,
  fstatSync,
  lstatSync,
  openSync,
  readFileSync,
  realpathSync,
  type Stats,
} from "node:fs";
import path from "node:path";
import { TextDecoder } from "node:util";

import { errorCode } from "./types.ts";

const MANAGED_READ_FLAGS =
  fsConstants.O_RDONLY | (fsConstants.O_NOFOLLOW ?? 0) | (fsConstants.O_NONBLOCK ?? 0);
const FATAL_UTF8_DECODER = new TextDecoder("utf-8", { fatal: true });

export interface ManagedUtf8ReadOptions {
  root: string;
  filePath: string;
  label: string;
  rootLabel?: string;
}

export interface ManagedUtf8File {
  bytes: Buffer;
  text: string;
}

export function readManagedUtf8File({
  root,
  filePath,
  label,
  rootLabel = "the repository root",
}: ManagedUtf8ReadOptions): ManagedUtf8File {
  const resolvedRoot = path.resolve(root);
  const resolvedFilePath = path.resolve(filePath);
  const relativePath = path.relative(resolvedRoot, resolvedFilePath);
  if (
    !relativePath ||
    path.isAbsolute(relativePath) ||
    relativePath === ".." ||
    relativePath.startsWith(`..${path.sep}`)
  ) {
    throw new Error(`${label} escapes ${rootLabel}: ${resolvedFilePath}`);
  }

  const displayPath = relativePath.split(path.sep).join("/");
  assertManagedPathChain({
    resolvedRoot,
    relativePath,
    displayPath,
    label,
  });
  assertManagedRealPathContained({
    resolvedRoot,
    resolvedFilePath,
    displayPath,
    label,
    rootLabel,
  });

  let fileDescriptor: number;
  try {
    fileDescriptor = openSync(resolvedFilePath, MANAGED_READ_FLAGS);
  } catch (error) {
    if (errorCode(error) === "ENOENT") {
      throw new Error(`Missing ${label}: ${displayPath}`, { cause: error });
    }
    if (errorCode(error) === "ELOOP") {
      throw new Error(`${label} must not be a symbolic link: ${displayPath}`, { cause: error });
    }
    throw error;
  }

  try {
    const stat = fstatSync(fileDescriptor);
    if (!stat.isFile()) {
      throw new Error(`${label} must be a regular file: ${displayPath}`);
    }
    const currentStat = assertManagedPathChain({
      resolvedRoot,
      relativePath,
      displayPath,
      label,
    });
    assertManagedRealPathContained({
      resolvedRoot,
      resolvedFilePath,
      displayPath,
      label,
      rootLabel,
    });
    if (stat.dev !== currentStat.dev || stat.ino !== currentStat.ino) {
      throw new Error(`${label} changed while it was being opened: ${displayPath}`);
    }
    const bytes = readFileSync(fileDescriptor);
    try {
      return { bytes, text: FATAL_UTF8_DECODER.decode(bytes) };
    } catch (error) {
      throw new Error(`${label} must contain valid UTF-8: ${displayPath}`, { cause: error });
    }
  } finally {
    closeSync(fileDescriptor);
  }
}

export function assertManagedPathChain({
  resolvedRoot,
  relativePath,
  displayPath,
  label,
}: {
  resolvedRoot: string;
  relativePath: string;
  displayPath: string;
  label: string;
}): Stats {
  const segments = relativePath.split(path.sep);
  let currentPath = resolvedRoot;
  let finalStat: Stats | undefined;
  for (const [index, segment] of segments.entries()) {
    currentPath = path.join(currentPath, segment);
    let stat: Stats;
    try {
      stat = lstatSync(currentPath);
    } catch (error) {
      if (errorCode(error) === "ENOENT") {
        throw new Error(`Missing ${label}: ${displayPath}`, { cause: error });
      }
      throw error;
    }
    if (stat.isSymbolicLink()) {
      throw new Error(`${label} path contains a symbolic link: ${displayPath}`);
    }
    const finalSegment = index === segments.length - 1;
    if (finalSegment && !stat.isFile()) {
      throw new Error(`${label} must be a regular file: ${displayPath}`);
    }
    if (!finalSegment && !stat.isDirectory()) {
      throw new Error(`${label} parent must be a directory: ${displayPath}`);
    }
    if (finalSegment) {
      finalStat = stat;
    }
  }
  if (!finalStat) {
    throw new Error(`${label} has no managed path segments: ${displayPath}`);
  }
  return finalStat;
}

export function assertManagedRealPathContained({
  resolvedRoot,
  resolvedFilePath,
  displayPath,
  label,
  rootLabel = "the repository root",
}: {
  resolvedRoot: string;
  resolvedFilePath: string;
  displayPath: string;
  label: string;
  rootLabel?: string;
}): void {
  const realRoot = realpathSync(resolvedRoot);
  const realFilePath = realpathSync(resolvedFilePath);
  const relativePath = path.relative(realRoot, realFilePath);
  if (
    !relativePath ||
    path.isAbsolute(relativePath) ||
    relativePath === ".." ||
    relativePath.startsWith(`..${path.sep}`)
  ) {
    throw new Error(`${label} real path escapes ${rootLabel}: ${displayPath}`);
  }
}
