#!/usr/bin/env bash
# Instala las skills de diseño obligatorias del proyecto Demin House.
# Idempotente: si ya están instaladas, no hace nada.
# Uso: bash scripts/setup-skills.sh
#
# Destino: ~/.claude/skills/<nombre>/SKILL.md  (nivel usuario, las ve cualquier sesión de Claude Code)
# Fuentes (todas MIT):
#   1. https://github.com/wheresryan22/anatomy              -> anatomy   (LA PRINCIPAL)
#   2. https://github.com/emilkowalski/skills               -> animate, choreograph, apple-design, review-animations, ...
#   3. https://github.com/nextlevelbuilder/ui-ux-pro-max-skill -> ui-ux-pro-max, design-system, ui-styling, brand, design, ...
#   4. https://github.com/VoltAgent/awesome-design-md       -> awesome-design-md (134 DESIGN.md de referencia)

set -euo pipefail

DEST="${HOME}/.claude/skills"
SRC="${HOME}/.cache/demin-house-skills"
mkdir -p "$DEST" "$SRC"

if [ -f "$DEST/anatomy/SKILL.md" ] && [ -f "$DEST/ui-ux-pro-max/SKILL.md" ] \
   && [ -f "$DEST/animate/SKILL.md" ] && [ -f "$DEST/awesome-design-md/SKILL.md" ]; then
  echo "[setup-skills] Skills ya instaladas en $DEST"
  exit 0
fi

clone() { # url carpeta
  if [ ! -d "$SRC/$2/.git" ]; then
    git clone --depth 1 -q "$1" "$SRC/$2" || { echo "[setup-skills] No se pudo clonar $1" >&2; return 1; }
  fi
}

clone https://github.com/wheresryan22/anatomy.git              anatomy
clone https://github.com/emilkowalski/skills.git               emil
clone https://github.com/nextlevelbuilder/ui-ux-pro-max-skill.git uiux
clone https://github.com/VoltAgent/awesome-design-md.git       designmd

# 1. anatomy (el repo completo ES la skill: SKILL.md, kit/, scripts/, examples/, references/)
rm -rf "$DEST/anatomy"
cp -r "$SRC/anatomy" "$DEST/anatomy" && rm -rf "$DEST/anatomy/.git"

# 2. Emil Kowalski: cada subcarpeta de skills/ es una skill
# Ojo: sin slash final. En el cp de macOS/BSD, "dir/" copia el CONTENIDO, no la carpeta,
# y las skills terminaban desparramadas como SKILL.md suelto en ~/.claude/skills.
for d in "$SRC/emil/skills/"*/; do cp -R "${d%/}" "$DEST/"; done
cp "$SRC/emil/ui-cheatsheet.md" "$SRC/emil/performance-cheatsheet.md" "$DEST/emil-design-eng/" 2>/dev/null || true

# 3. UI/UX Pro Max: las skills viven en .claude/skills/
cp -r "$SRC/uiux/.claude/skills/"* "$DEST/"

# 4. awesome-design-md: no trae SKILL.md, se le crea uno
mkdir -p "$DEST/awesome-design-md"
cp -r "$SRC/designmd/design-md" "$DEST/awesome-design-md/"
cat > "$DEST/awesome-design-md/SKILL.md" <<'EOF'
---
name: awesome-design-md
description: Biblioteca de 134 DESIGN.md (sistemas de diseño analizados de sitios reales como Apple, Linear, Airbnb, YSL, Stripe, Notion). Úsala para fijar el lenguaje visual (tokens, tipografía, espaciado, reglas) antes de construir o restilizar una interfaz, o cuando se pida que algo "se vea como" una marca.
---

# Awesome DESIGN.md

Cada carpeta en `design-md/<marca>/DESIGN.md` describe un sistema de diseño completo en texto plano
(paleta, tipografía, espaciado, componentes, reglas de uso y anti-patrones).

Cómo usarla:
1. Lista las opciones: `ls ~/.claude/skills/awesome-design-md/design-md/`
2. Elige 1–2 referencias cuyo tono coincida con la marca (para Demin House: editorial de lujo cálido;
   buenos puntos de partida: `apple`, `ysl`, `airbnb`, `linear.app` para disciplina de espaciado).
3. Lee su DESIGN.md completo y toma sus REGLAS (ritmo, jerarquía, contención), no su marca.
4. Escribe/actualiza el DESIGN.md propio del proyecto con los tokens de la marca real.
EOF

echo "[setup-skills] Listo. Skills instaladas en $DEST:"
ls "$DEST" | tr '\n' ' '; echo
