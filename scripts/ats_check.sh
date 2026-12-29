#!/usr/bin/env bash
# Vérifie qu'un PDF de CV est lisible par un ATS.
# Usage : scripts/ats_check.sh <cv.pdf> [offre.txt]
#   offre.txt (optionnel) : texte d'une offre ; liste les mots-clés techniques absents du CV.
set -uo pipefail
PDF="${1:?Usage: $0 <cv.pdf> [offre.txt]}"
OFFRE="${2:-}"
fail=0
ok()   { printf '  [OK]   %s\n' "$1"; }
warn() { printf '  [WARN] %s\n' "$1"; }
ko()   { printf '  [FAIL] %s\n' "$1"; fail=1; }

TXT="$(pdftotext -layout "$PDF" - 2>/dev/null)"
RAW="$(pdftotext "$PDF" - 2>/dev/null)"

echo "== Structure du PDF"
pages=$(pdfinfo "$PDF" | awk '/^Pages:/{print $2}')
[ "$pages" = "1" ] && ok "1 page" || warn "$pages pages (1 page recommandée en alternance/stage)"
imgs=$(pdfimages -list "$PDF" 2>/dev/null | tail -n +3 | wc -l)
[ "$imgs" = "0" ] && ok "Aucune image" || ko "$imgs image(s) trouvée(s) (photo/icônes à retirer)"
notemb=$(pdffonts "$PDF" | tail -n +3 | awk '$(NF-4)!="yes"' | wc -l)
[ "$notemb" = "0" ] && ok "Polices intégrées" || ko "Police(s) non intégrée(s)"
nfonts=$(pdffonts "$PDF" | tail -n +3 | awk '{print $1}' | sed 's/^[A-Z]*+//; s/-.*//' | sort -u | wc -l)
[ "$nfonts" -le 1 ] && ok "1 seule famille de police" || warn "$nfonts familles de police"
[ "$(echo "$RAW" | wc -w)" -gt 150 ] && ok "Texte extractible ($(echo "$RAW" | wc -w) mots)" || ko "Peu ou pas de texte extractible (PDF image ?)"

echo "== Sections standards"
for s in "PROFIL" "COMPÉTENCES" "EXPÉRIENCE" "FORMATION" "LANGUES"; do
  echo "$TXT" | grep -qi "$s" && ok "$s" || ko "Section manquante : $s"
done

echo "== Coordonnées"
echo "$RAW" | grep -qE '[[:alnum:]._-]+@[[:alnum:].-]+\.[a-z]{2,}' && ok "E-mail" || ko "E-mail introuvable"
echo "$RAW" | grep -qE '0[1-9]( ?[0-9]{2}){4}|\+33' && ok "Téléphone" || ko "Téléphone introuvable"
echo "$RAW" | grep -qi 'linkedin' && ok "LinkedIn" || warn "LinkedIn absent"

echo "== Caractères à risque"
echo "$RAW" | grep -q '[’“”]' && warn "Guillemets/apostrophes typographiques" || ok "Apostrophes droites"
echo "$RAW" | grep -qP '[\x{FB00}-\x{FB06}]' && ko "Ligatures (fi, fl...) dans le texte" || ok "Pas de ligatures"
echo "$RAW" | grep -qP '[\x{E000}-\x{F8FF}]' && ko "Glyphes d'icônes (zone privée Unicode)" || ok "Pas de glyphes d'icônes"

echo "$RAW" | grep -qP '[\x{00AD}\x{200B}-\x{200F}\x{202A}-\x{202E}\x{2060}-\x{2064}\x{FEFF}\x{E0000}-\x{E007F}]' && ko "Caractères invisibles" || ok "Aucun caractère invisible"
{ pdfinfo "$PDF"; pdfinfo -meta "$PDF"; echo "$RAW"; } | grep -qiE 'claude|anthropic|chatgpt|openai|copilot|gemini' && ko "Nom d'un outil d'IA dans le fichier" || ok "Aucun nom d'outil d'IA"

echo "== Ordre de lecture"
echo "$RAW" | grep -v '^[[:space:]]*$' | grep -A1 -E '^(Projets|Expérience professionnelle|Formation)$' | grep -qE '^[^ ]+ ?[0-9]{4} - ' && ko "Une date sort avant son titre" || ok "Les dates suivent leur titre"
pdfinfo -struct "$PDF" 2>/dev/null | grep -qE '^ *H[1-6]?\b' && ok "Titres de section balisés" || warn "Titres de section non balisés"

if [ -n "$OFFRE" ]; then
  echo "== Mots-clés de l'offre absents du CV"
  # Termes techniques : mots avec majuscule, chiffres ou caractères tech, >= 2 caractères
  grep -oP '\b[A-Z][A-Za-z0-9+#./-]{1,}\b|\b[a-z]+[0-9]+[a-z0-9]*\b' "$OFFRE" | sort -u | while read -r k; do
    echo "$RAW" | grep -qiF -- "$k" || printf '  - %s\n' "$k"
  done
fi

echo
[ "$fail" = 0 ] && echo "Résultat : CV compatible ATS" || echo "Résultat : problèmes à corriger"
exit $fail
