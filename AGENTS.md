# Too Small? Working rules
A phone web page that draws a real-size ring. If you see red all the way round an object, it is too small for a baby.

- Never output "safe", "OK" or "passed" as a result. Unsure always means too small.
- Sizes live only in src/core/constants.ts. Do not change them without a source.
- Facts shown to users live only in src/core/claims.ts, each with a link. Do not invent facts, numbers, quotes or users.
- AI and Paper Scan may add a warning. They never remove one.
- No accounts, analytics, trackers or cookies. No secrets in the repo.
- Plain words, short sentences, one question per screen. No green.
- Write the test first for anything in src/core and src/scan.
- Never ask for, print or commit an API key.
- Before saying a task is done, run: npm run typecheck && npm test && npm run build
- Update docs/STATUS.md after each task: what works, what does not, what is next.
