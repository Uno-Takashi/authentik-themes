#!/usr/bin/env bash
# Puts the files of a release together: scripts/release.sh <folder with the built stylesheets> <new folder>
#
# One stylesheet to paste for every folder in themes/, the licences, and the checksums. Stops if a theme is missing or empty,
# or if there is a stylesheet without a theme.
set -euo pipefail
themes="$(cd "$(dirname "$0")/.." && pwd)/themes"
notices="$themes/../THIRD_PARTY_NOTICES.md"
built="$1"
out="$2"

mkdir "$out"
for folder in "$themes"/*/; do
    name="$(basename "$folder")"
    if [ ! -s "$built/$name.css" ]; then
        echo "The stylesheet of $name is missing or empty: $built/$name.css" >&2
        exit 1
    fi
    cp "$built/$name.css" "$out/authentik-$name.css"
done
for file in "$built"/*.css; do
    if [ ! -d "$themes/$(basename "$file" .css)" ]; then
        echo "There is no theme for $file" >&2
        exit 1
    fi
done
cp "$notices" "$out/"
cd "$out"
sha256sum -- *.css THIRD_PARTY_NOTICES.md > SHA256SUMS.txt
ls -l
