#!/bin/sh
set -eu

if ! git diff --quiet --ignore-submodules=none --; then
  printf '%s\n' "Stage the intended tracked edits or set them aside before running CodeRabbit." >&2
  exit 1
fi

exec coderabbit review --agent --base origin/main
