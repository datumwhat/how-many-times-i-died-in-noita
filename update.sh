#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"

fail() {
  echo "$1" >&2
  exit 1
}

if [[ ${1:-} != --increment ]]; then
  read -r -p "New death count: " next
  [[ $next =~ ^[0-9]{1,18}$ ]] || fail "Enter a nonnegative integer of up to 18 digits."
  next=$((10#$next))
fi

current=$(sed -n 's|^[[:space:]]*<strong id="count">\([0-9]*\)</strong>[[:space:]]*$|\1|p' index.html)
[[ $current =~ ^[0-9]{1,18}$ ]] || fail "Expected one death count in index.html."
if [[ ${1:-} == --increment ]]; then
  next=$((10#$current + 1))
  (( ${#next} <= 18 )) || fail "Count limit reached."
fi

if [[ $current != "$next" ]]; then
  [[ ! -e index.html.bak ]] || fail "Move index.html.bak first."
  sed -i.bak "s|<strong id=\"count\">$current</strong>|<strong id=\"count\">$next</strong>|" index.html
  rm index.html.bak
fi
echo "Death count: $next"
