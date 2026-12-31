#!/usr/bin/env bash
# up:   starts the test authentik and waits for its pages.
# down: throws it away.
set -euo pipefail
cd "$(dirname "$0")/.."
compose=(docker compose -f tests/authentik/compose.yml)
api="http://127.0.0.1:${E2E_PORT:-18200}/api/v3"

if [ "${1:-up}" = down ]; then exec "${compose[@]}" down --volumes; fi

"${compose[@]}" up --detach --wait --wait-timeout 420
# One brand for each theme, and one without.
wanted=$(($(find themes -mindepth 1 -maxdepth 1 -type d | wc -l) + 1))
echo "Waiting for the test pages..."
for _ in $(seq 1 180); do
    # No match is no error here: the worker is still reading the blueprint.
    brands="$(curl -fsS -H "Authorization: Bearer test-only-token" "$api/core/brands/?page_size=100" 2> /dev/null || true)"
    found="$(grep -o '\.localhost:' <<< "$brands" | wc -l || true)"
    if [ "$found" -ge "$wanted" ]; then exit 0; fi
    sleep 1
done
echo "Only $found of $wanted brands of tests/authentik/blueprints/pages.yaml appeared. The end of the worker's log:" >&2
"${compose[@]}" logs --tail 40 worker >&2
exit 1
