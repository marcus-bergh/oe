#!/usr/bin/env node
import { realpathSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { createProjectSummary, project } from "./index.js";

export interface CliResult {
  readonly exitCode: 0 | 1;
  readonly stdout: string;
  readonly stderr: string;
}

const helpText =
  "Usage: oe [--json] [--help]\n\nOptions:\n  --json   Print project metadata as JSON.\n  --help   Show this help message.\n";

export function runCli(args: readonly string[]): CliResult {
  const [firstArg] = args;

  if (firstArg === undefined) {
    return {
      exitCode: 0,
      stderr: "",
      stdout: `${createProjectSummary(project)}\n`
    };
  }

  if (args.length > 1) {
    return {
      exitCode: 1,
      stderr: `Unexpected argument: ${args[1]}\n`,
      stdout: ""
    };
  }

  if (firstArg === "--json") {
    return {
      exitCode: 0,
      stderr: "",
      stdout: `${JSON.stringify(project)}\n`
    };
  }

  if (firstArg === "--help") {
    return {
      exitCode: 0,
      stderr: "",
      stdout: helpText
    };
  }

  return {
    exitCode: 1,
    stderr: `Unknown option: ${firstArg}\n`,
    stdout: ""
  };
}

export function isCliEntrypoint(moduleUrl: string, invokedPath: string | undefined): boolean {
  return (
    invokedPath !== undefined &&
    realpathSync.native(fileURLToPath(moduleUrl)) === realpathSync.native(resolve(invokedPath))
  );
}

if (isCliEntrypoint(import.meta.url, process.argv[1])) {
  const result = runCli(process.argv.slice(2));
  process.stdout.write(result.stdout);
  process.stderr.write(result.stderr);
  process.exitCode = result.exitCode;
}
