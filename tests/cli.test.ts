import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { pathToFileURL } from "node:url";

import { isCliEntrypoint, runCli } from "../src/cli.ts";

describe("runCli", () => {
  it("prints a human-readable summary by default", () => {
    expect(runCli([])).toEqual({
      exitCode: 0,
      stderr: "",
      stdout:
        "oe v0.0.0\nA small TypeScript starter for OE experiments.\nhttps://github.com/marcus-bergh/oe\n"
    });
  });

  it("prints metadata as JSON when requested", () => {
    expect(runCli(["--json"])).toEqual({
      exitCode: 0,
      stderr: "",
      stdout:
        '{"name":"oe","packageName":"@marcus-bergh/oe","version":"0.0.0","description":"A small TypeScript starter for OE experiments.","repository":"https://github.com/marcus-bergh/oe"}\n'
    });
  });

  it("prints usage help", () => {
    expect(runCli(["--help"])).toEqual({
      exitCode: 0,
      stderr: "",
      stdout:
        "Usage: oe [--json] [--help]\n\nOptions:\n  --json   Print project metadata as JSON.\n  --help   Show this help message.\n"
    });
  });

  it("returns an error for unknown flags", () => {
    expect(runCli(["--wat"])).toEqual({
      exitCode: 1,
      stderr: "Unknown option: --wat\n",
      stdout: ""
    });
  });

  it("returns an error for extra arguments", () => {
    expect(runCli(["--json", "--wat"])).toEqual({
      exitCode: 1,
      stderr: "Unexpected argument: --wat\n",
      stdout: ""
    });
  });

  it("recognizes Windows file paths as direct CLI execution", () => {
    const cliPath = "C:\\Users\\Marcus\\Projects\\oe\\dist\\cli.js";

    expect(isCliEntrypoint(pathToFileURL(cliPath).href, cliPath)).toBe(true);
  });

  it("recognizes CLI execution through a linked directory", () => {
    const root = mkdtempForTest();
    const realDir = join(root, "real");
    const linkedDir = join(root, "linked");
    const realCliPath = join(realDir, "cli.js");
    const linkedCliPath = join(linkedDir, "cli.js");

    try {
      mkdirSync(realDir);
      writeFileSync(realCliPath, "");
      symlinkSync(realDir, linkedDir, process.platform === "win32" ? "junction" : "dir");

      expect(isCliEntrypoint(pathToFileURL(realCliPath).href, linkedCliPath)).toBe(true);
    } finally {
      rmSync(root, { force: true, recursive: true });
    }
  });
});

function mkdtempForTest(): string {
  return mkdtempSync(join(tmpdir(), "oe-cli-"));
}
