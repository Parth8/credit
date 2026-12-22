cd /home/user/credit; cp /tmp/claude-0/s/070244386308/scratchpad/{p-*.jsonl,letters.md} .wip/ 2>/dev/null
git add -A && git commit -q -m "wip: ${1:-save progress}" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01UD5nzM8bEEHTKnBdoR9aLz"; git push -q origin HEAD:claude/gifted-brown-c28xk1 && git log --oneline -1
