#!/bin/bash
# producir.sh <slug>: ChatGPT construye -> control de código -> cuadros -> ChatGPT corrige (2 vueltas) -> video final
s=$1; KF="${KEYFRAMES_DIR:-$HOME/Documents/Keyframes}"; FV="$KF/engine/full-visual"; R="$FV/reels/$s"; L="$R/notes/produccion"; mkdir -p "$L"
export PATH="$KF/.keyframes/bin:$PATH" FV_NO_CACHE=1
C="${CODEX_BIN:-/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex}"; ctl="$FV/reels/_control/control.py"
cd "$R" || exit 1
pide(){ # pide <vuelta> <mensaje> [imágenes...]
  local v=$1 m=$2; shift 2; local img=(); for i in "$@"; do img+=(-i "$i"); done
  local rc=1 try
  for try in 1 2 3; do
    if [ ! -s "$L/id" ]; then "$C" exec -s workspace-write --skip-git-repo-check -C "$R" --json -o "$L/$v.md" "$m" >"$L/$v.jsonl" 2>"$L/$v.err" </dev/null &
    else printf '%s' "$m" >"$L/msg.txt"; "$C" exec resume -c 'sandbox_mode="workspace-write"' --skip-git-repo-check --json -o "$L/$v.md" "${img[@]}" "$(cat "$L/id")" - >"$L/$v.jsonl" 2>"$L/$v.err" <"$L/msg.txt" & fi
    local p=$! colgado=0
    while kill -0 $p 2>/dev/null; do sleep 10; if [ $(( $(date +%s) - $(stat -f %m "$L/$v.jsonl") )) -gt 600 ]; then kill $p; colgado=1; fi; done   # diez minutos sin dar señal: está colgado
    wait $p; rc=$?; [ -s "$L/id" ] || grep -o '"thread_id":"[^"]*' "$L/$v.jsonl" | head -1 | cut -d'"' -f4 >"$L/id"
    [ $colgado = 1 ] || break; m="Te quedaste colgado a mitad del trabajo. Revisa cómo quedaron los archivos y termina lo que faltaba: $m"
  done
  if [ $rc -ne 0 ]; then echo "ChatGPT falló en $v ($rc): $(grep -o '"message":"[^"]*' "$L/$v.jsonl" | tail -1 | cut -c1-300) $(tail -c 300 "$L/$v.err")"; exit 2; fi; }
codigo(){ local n=0; while ! python3 "$ctl" codigo "$s" >"$L/codigo.txt" 2>&1; do n=$((n+1)); [ $n -gt 3 ] && { echo "código con fallas tras 3 devoluciones:"; head -12 "$L/codigo.txt"; return 1; }
  pide "$1-codigo$n" "Tu código NO pasa el control. Corrige todas estas fallas de raíz, sin quitar animación ni hacer trampa al control, y vuelve a correrlo hasta que diga TODO EN VERDE:
$(head -40 "$L/codigo.txt")"; done; }
cuadros(){ local d; d=$(python3 -c "import json;print(json.load(open('words.json'))['duration'])"); local t; t=$(python3 -c "d=$d;print(','.join(f'{i*.25:.2f}' for i in range(int((d-.05)/.25)+1))+f',{d-.02:.2f}')")
  (cd "$FV" && node render.mjs "$s" --stills "$t") >"$L/cuadros.log" 2>&1 || return 1
  ls stills/t_*.00.png | awk '{print "file \x27'"$R"'/"$0"\x27\nduration 1"}' >"$L/lista.txt"
  ffmpeg -y -v error -f concat -safe 0 -i "$L/lista.txt" -vf "scale=324:-1,tile=6x3:padding=8:color=white" -fps_mode vfr "$L/hoja%d.jpg"
  uv run -q --no-project --with numpy python "$ctl" imagen "$s" >"$L/imagen.txt" 2>&1; true; }
[ -s "$L/id" ] || pide 1-construir "Lee ../_control/ESTRUCTURA.md y luego INDICACION.md. Produce el reel $s completo, siguiendo esa estructura al pie de la letra. Se exige código bien hecho: limpio, tipado, por piezas, y animación de nivel estudio. No entregues hasta que el control de código diga TODO EN VERDE."
codigo 1 || true
for v in ${2:-2 3}; do
  if cuadros; then pide "$v-corregir" "Claude renderizó tu reel: estas hojas traen un cuadro por segundo (de izquierda a derecha, de arriba abajo, desde el segundo 0). Míralas con ojo de director de arte exigente. Control automático:
$(cat "$L/imagen.txt")

Corrige: 1) todo lo que marca el control; 2) planos que se parecen al anterior o se ven vacíos, pobres, como tarjeta con texto; 3) textos cortados, encimados o que chocan con los subtítulos (y 300 a 500); 4) objetos mal dibujados o que no se entienden sin sonido; 5) que el gancho golpee en el segundo 0, 1 y 2; 6) que el último cuadro sea igual al primero. Compara con assets/refs/estilo-hotspot. Sube el nivel, no hagas arreglos tímidos. Deja el control de código en TODO EN VERDE." "$L"/hoja*.jpg
  else pide "$v-render" "El render falló. Corrige: $(tail -25 "$L/cuadros.log")"; fi
  codigo "$v" || true
done
O="$KF/workspace/output/$s"; mkdir -p "$O"; cuadros; cat "$L/imagen.txt"
(cd "$FV" && node render.mjs "$s" --out "$O/$s.mp4") >"$L/render.log" 2>&1 && echo "VIDEO $O/$s.mp4" || { echo "render final falló"; tail -5 "$L/render.log"; }
uv run -q --no-project --with numpy python "$FV/reels/_control/mezclar.py" "$s" "$O/$s.mp4" || echo 'mezcla de sonido falló'
