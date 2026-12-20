#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"

fail() {
  echo "$1" >&2
  exit 1
}

[[ $(git branch --show-current) == main ]] || fail "Switch to main first."
git diff --quiet HEAD -- index.html || fail "Commit or stash your index.html edits first."

if [[ ${1:-} != --increment ]]; then
  read -r -p "New death count: " next
  [[ $next =~ ^[0-9]{1,18}$ ]] || fail "Enter a nonnegative integer of up to 18 digits."
  next=$((10#$next))
fi

remote_main=$(git ls-remote origin refs/heads/main)
if [[ -n $remote_main ]]; then
  git fetch origin main
  git merge --ff-only FETCH_HEAD
fi
current=$(sed -n 's|^<strong id="count">\([0-9]*\)</strong>$|\1|p' index.html)
[[ $current =~ ^[0-9]{1,18}$ ]] || fail "Expected one death count in index.html."
if [[ ${1:-} == --increment ]]; then
  next=$((10#$current + 1))
  (( ${#next} <= 18 )) || fail "Count limit reached."
fi

if [[ $current != "$next" ]]; then
  [[ ! -e index.html.bak ]] || fail "Move index.html.bak first."
  sed -i.bak "s|^<strong id=\"count\">$current</strong>$|<strong id=\"count\">$next</strong>|" index.html
  rm index.html.bak
  git commit --only -m "Update Noita death count to $next" -- index.html
fi
git push origin main || fail "Count committed locally. Resolve the push error and retry git push origin main before incrementing again."
echo "Death count: $next"
