#!/usr/bin/env bash
# Empaqueta SOLO los archivos del entregable (html, css, js, img) en un ZIP.
# Deja fuera CLAUDE.md, .claude/, scripts/, docs/ y cualquier archivo de trabajo.
# Uso: bash scripts/build-zip.sh [nombre-del-zip]
set -euo pipefail
cd "$(dirname "$0")/.."
NAME="${1:-demin-house-entregable}"
OUT="dist/${NAME}.zip"
mkdir -p dist
rm -f "$OUT"
FILES=$(ls *.html 2>/dev/null; echo css js img)
# shellcheck disable=SC2086
# img/README.md es la lista de fotos que esperamos del cliente: sirve para
# trabajar, no para entregar.
zip -r -q "$OUT" $FILES -x '*.DS_Store' 'cotizacion*' 'img/README.md'
echo "ZIP listo: $OUT"
unzip -l "$OUT" | tail -n +1
