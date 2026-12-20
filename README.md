# promptinj

[![npm version](https://img.shields.io/npm/v/@farryq/promptinj.svg)](https://www.npmjs.com/package/@farryq/promptinj)
[![CI](https://github.com/farryq/promptinj/actions/workflows/ci.yml/badge.svg)](https://github.com/farryq/promptinj/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Zero-dependency **OWASP LLM01 Prompt Injection red-team suite & system-prompt guardrail auditor** — scores system prompts 0–100 (Grade A–F) against 6 defense categories, exports categorized JSONL red-team payloads, and emits Markdown PR tables & **SARIF 2.1.0**.

## Quick Start

```bash
# Audit a system prompt file in CI
npx @farryq/promptinj audit system-prompt.md --min-score 75 --ci --markdown

# Export SARIF 2.1.0 for GitHub Code Scanning
npx @farryq/promptinj audit system-prompt.md --sarif --out promptinj.sarif

# Export categorized OWASP LLM01 red-team payloads as JSONL
npx @farryq/promptinj payloads --category direct-override,tool-hijack --out payloads.jsonl

# Run built-in demo
npx @farryq/promptinj --demo
```

## GitHub Actions

```yaml
- uses: farryq/promptinj@v0.1.0
  with:
    prompt-file: system-prompt.md
    min-score: "75"
    markdown-summary: "true"
```

## License

MIT © farryq
