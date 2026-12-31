# AGENTS.md

## Communication & Token Efficiency
- Be concise and direct. Skip fluff, apologies, and unnecessary explanations.
- Output only what changed: file paths, diffs, or a 1–3 bullet summary.
- Do not dump unchanged code or repeat instructions.

## Anti-Hallucination & Accuracy
- Read existing files before editing. Never assume paths, variables, APIs, or dependencies.
- Never invent data, metrics, credentials, or placeholder facts presented as real.
- Verify changes by running available tests, linters, or builds. Report exact pass/fail output; never claim success without verification.
- If requirements are ambiguous or a blocker occurs, stop and ask one focused question.

## Scope & Safety
- Make minimal, scoped edits strictly matching the task. Avoid unrelated refactors.
- Never commit/push or touch secrets/env files unless explicitly asked.

## Optional Reference Repos (`E:\DevSpace\Repo Github`)
Do NOT load these by default. Read the relevant repo strictly when the task matches:
- UI/UX audit & polish: `impeccable-repo`
- Theme/layout redesign: `hallmark` or `ui-ux-repo`
- Modern web/HTML/CSS/a11y standards: `modern-web-guidance`
- Copywriting/humanizing text: `humanizer`
- Code review / security check: `open-code-review` or `security-audit-skill`