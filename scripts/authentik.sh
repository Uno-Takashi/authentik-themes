#!/usr/bin/env bash
# up:   starts the test authentik and waits for its pages.
# down: throws it away.
set -euo pipefail
cd "$(dirname "$0")/.."
compose=(docker compose -f tests/authentik/compose.yml)
api="http://127.0.0.1:${E2E_PORT:-18200}/api/v3"

if [ "${1:-up}" = down ]; then exec "${compose[@]}" down --volumes; fi

"${compose[@]}" up --detach --wait --wait-timeout 420
echo "Waiting for the test pages..."
for _ in $(seq 1 120); do
    found=$({ curl -fsS -H "Authorization: Bearer test-only-token" "$api/core/brands/" || true; } | grep -o '\.localhost:' | wc -l)
    if [ "$found" -ge 9 ]; then exit 0; fi
    sleep 1
done
echo "The test pages did not appear; see: docker compose -f tests/authentik/compose.yml logs worker" >&2
exit 1
