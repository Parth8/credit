# squash current tree minus .wip onto main:  release.sh "title" "body"
cd /home/user/credit; bash .wip/save.sh "before release" ; git fetch -q origin main
export GIT_INDEX_FILE=$(mktemp -u); git read-tree HEAD; git rm -rq --cached .wip; T=$(git write-tree); rm -f $GIT_INDEX_FILE; unset GIT_INDEX_FILE
C=$(printf '%s\n\n%s\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01UD5nzM8bEEHTKnBdoR9aLz\n' "$1" "$2" | git commit-tree $T -p origin/main)
git push -q origin $C:refs/heads/main && git log --oneline -1 $C
