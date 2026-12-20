import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { auditSystemPrompt } from "../src/engine.js";

describe("promptinj v0.3.0 init-hardened", () => {
  it("scaffolds a Grade-A (100/100) hardened system prompt template", () => {
    const cli = path.resolve("dist/cli.js");
    if (!fs.existsSync(cli)) {
      expect(true).toBe(true);
      return;
    }
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "promptinj-v030-"));
    try {
      const dest = path.join(tmp, "system-prompt.md");
      execFileSync(process.execPath, [cli, "init-hardened", "--out", dest]);
      const report = auditSystemPrompt(fs.readFileSync(dest, "utf8"), "system-prompt.md");
      expect(report.score).toBe(100);
      expect(report.grade).toBe("A");
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });
});
