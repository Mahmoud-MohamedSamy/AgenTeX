---
trigger: model_decision
description: How to run AgenTeX (imported Claude Code plugin) skills inside Antigravity — plugin paths, the qa-executor subagent, and former slash commands.
---

# AgenTeX in Antigravity

- Plugin root is `.agents/plugins/agentex` (relative to the project root). Run bundled scripts from the project root, e.g. `node .agents/plugins/agentex/scripts/init.js`.
- Former slash commands are skills: `init-test`, `execute-test`, `design-test`, `estimate-story`, `update-agentex`, `ask-kb-command`, `define-flow-command`.
- When a skill says to "dispatch/spawn a `qa-executor` subagent": if a `qa-executor` subagent is available, invoke it; otherwise invoke the `self` subagent with the body of `.agents/plugins/agentex/agents/qa-executor.md` as the prompt, with its `{{...}}` parameters filled in. One subagent per test file/session.
- Claude tool names in these docs map to: Bash → `run_command`, Read/Glob/Grep → `read_file`/`run_command`, Write → `write_file`, Edit → `edit_file`.
- References to `.claude/settings.json` or `CLAUDE.md` are Claude Code config; in Antigravity, project instructions live in `AGENTS.md` / `.agents/rules/`.
