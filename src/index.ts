export interface ProjectMetadata {
  readonly name: string;
  readonly packageName: string;
  readonly version: string;
  readonly description: string;
  readonly repository: string;
}

export const project = {
  name: "oe",
  packageName: "@marcus-bergh/oe",
  version: "0.0.0",
  description: "A small TypeScript starter for OE experiments.",
  repository: "https://github.com/marcus-bergh/oe"
} satisfies ProjectMetadata;

export function createProjectSummary(metadata: ProjectMetadata = project): string {
  return `${metadata.name} v${metadata.version}\n${metadata.description}\n${metadata.repository}`;
}
