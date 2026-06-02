import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { createProjectSummary, project } from "../src/index.ts";

const packageJson = JSON.parse(readFileSync(join(process.cwd(), "package.json"), "utf8")) as {
  description: string;
  name: string;
  repository?: {
    url?: string;
  };
  version: string;
};

describe("project metadata", () => {
  it("exposes stable public metadata for the starter", () => {
    expect(project).toEqual({
      name: "oe",
      packageName: "@marcus-bergh/oe",
      version: "0.0.0",
      description: "A small TypeScript starter for OE experiments.",
      repository: "https://github.com/marcus-bergh/oe"
    });
  });

  it("formats a readable project summary", () => {
    expect(createProjectSummary(project)).toBe(
      "oe v0.0.0\nA small TypeScript starter for OE experiments.\nhttps://github.com/marcus-bergh/oe"
    );
  });

  it("stays aligned with package metadata", () => {
    expect(project.packageName).toBe(packageJson.name);
    expect(project.version).toBe(packageJson.version);
    expect(project.description).toBe(packageJson.description);
    expect(project.repository).toBe(packageJson.repository?.url);
  });
});
