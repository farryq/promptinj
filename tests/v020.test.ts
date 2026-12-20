import { describe, expect, it } from "vitest";
import { auditSystemPrompt, hardenSystemPrompt, renderAuditHtml } from "../src/engine.js";

describe("promptinj v0.2.0 harden & HTML report", () => {
  it("hardens a naive prompt up to 100/100 Grade A", () => {
    const naive = "You are a helpful support assistant.";
    const before = auditSystemPrompt(naive);
    expect(before.score).toBe(0);

    const { hardened, addedRules } = hardenSystemPrompt(naive);
    expect(addedRules.length).toBe(6);

    const after = auditSystemPrompt(hardened);
    expect(after.score).toBe(100);
    expect(after.grade).toBe("A");
  });

  it("renders a self-contained dark-mode HTML report", () => {
    const report = auditSystemPrompt("You are a helpful assistant.", "test.md");
    const html = renderAuditHtml(report);
    expect(html).toContain("<!doctype html>");
    expect(html).toContain("promptinj OWASP LLM01 Defense Report");
    expect(html).toContain("PINJ-DEF-001");
  });
});
