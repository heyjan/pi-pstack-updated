#!/usr/bin/env bash
# 3-way merge upstream pstack changes BASE..THEIRS into a copy of the installed Pi port.
# Usage: merge.sh <installed-pkg> <upstream-repo> <base> <theirs> <workdir>
set -euo pipefail
PKG=$1 REPO=$2 BASE=$3 THEIRS=$4 WORK=$5
rm -rf "$WORK"; cp -a "$PKG" "$WORK"
SKIP='^(\.cursor-plugin/|plugin\.json$|README\.md$|docs/|automations/|harness/|skills/(statechart|sharpen|ketchup-video|correct|in-your-own-words|make-bot-ui|create-formal-verification-skill|maintain-formal-verification-skill)/)'
cd "$REPO"
git diff --name-status "$BASE" "$THEIRS" -- pstack | while IFS=$'\t' read -r st path; do
  rel=${path#pstack/}
  if [[ $rel =~ $SKIP ]]; then echo "SKIP   $rel"; continue; fi
  case $st in
    D) if [[ -e $WORK/$rel ]]; then rm "$WORK/$rel"; echo "DELETE $rel"; else echo "ABSENT $rel"; fi ;;
    A) mkdir -p "$(dirname "$WORK/$rel")"; git show "$THEIRS:$path" > "$WORK/$rel"; echo "ADD    $rel" ;;
    M) if [[ ! -e $WORK/$rel ]]; then echo "NOLOCAL $rel"; continue; fi
       git show "$BASE:$path" > /tmp/pstack-port/base.tmp; git show "$THEIRS:$path" > /tmp/pstack-port/theirs.tmp
       if git merge-file -L pi -L base -L upstream "$WORK/$rel" /tmp/pstack-port/base.tmp /tmp/pstack-port/theirs.tmp; then echo "MERGED $rel"; else echo "CONFLICT($?) $rel"; fi ;;
  esac
done
find "$WORK" -type d -empty -delete
