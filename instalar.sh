#!/bin/bash
# Instala y deja listo todo el estudio. Uso: bash instalar.sh [--solo-skills]
# No usa sudo, no pide claves, no borra y no reemplaza nada que ya exista.
set -uo pipefail
AQUI="$(cd "$(dirname "$0")" && pwd)"; MS="$AQUI/skills/master-skill"
D="${SKILLS_DIR:-$HOME/.claude/skills}"; E="${ESTUDIO_DIR:-$HOME/Estudio-IA}"; K="${KEYFRAMES_DIR:-$HOME/Documents/Keyframes}"; B="$HOME/.local/bin"; N="$HOME/.local/node"
export PATH="$B:$N/bin:$PATH"; mkdir -p "$D" "$B"; FALLAS=""; T=$(mktemp -d)   # carpeta temporal: la limpia el sistema
falla(){ echo "  FALLÓ: $1"; FALLAS="$FALLAS\n  - $1"; }
pon(){ local n="${2:-$(basename "$1")}"; if [ -e "$D/$n" ] || [ -L "$D/$n" ]; then echo "  ya existe, no la toco: $n"; elif [ -f "$1/SKILL.md" ] && cp -R "$1" "$D/$n"; then echo "  instalada: $n"; else falla "skill $n"; fi; }

echo "1. Skills propias"
for s in "$AQUI"/skills/*; do pon "$s"; done
[ "${1:-}" = "--solo-skills" ] && { echo "Listo."; exit 0; }
command -v git >/dev/null && git --version >/dev/null 2>&1 || { echo "Falta git. En Mac: xcode-select --install"; exit 1; }

echo "2. Programas"
if ! command -v uv >/dev/null; then curl -LsSf https://astral.sh/uv/install.sh -o "$T/uv.sh" && UV_NO_MODIFY_PATH=1 sh "$T/uv.sh" -q || falla uv; fi
ut(){ echo "  → $1"; command -v "$1" >/dev/null && return; uv tool install -q --python 3.12 "$2" >/dev/null 2>"$T/e" || { tail -2 "$T/e"; falla "$1"; }; }
ut markitdown 'markitdown[pdf,docx,pptx,xlsx,xls]==0.1.10'
ut graphify 'graphifyy==0.9.129'
ut yt-dlp yt-dlp
ut skillspector 'skillspector[mcp] @ git+https://github.com/NVIDIA/SkillSpector@7a9e5a5495a638df7fe93a7c1543b9a4dc97ab35'
ut earshot 'earshot @ git+https://github.com/Leonxlnx/earshot@7a7f7c5c70d4a763a1eca4b3666af7c77e313f97'
ut meta-ads-mcp 'git+https://github.com/pipeboard-co/meta-ads-mcp@5ba9b7da21aca61392d546f3b3d59ef05ea021a1'
[ -f "$D/graphify/SKILL.md" ] || graphify install --platform claude >/dev/null 2>&1 || falla "skill graphify"
SO=$(uname -s | tr A-Z a-z); case $(uname -m) in arm64|aarch64) AR=arm64;; *) AR=x64;; esac
if [ ! -x "$N/bin/node" ]; then
  V=v22.24.0; F="node-$V-$SO-$AR.tar.gz"
  if (cd "$T" && curl -fsLO "https://nodejs.org/dist/$V/$F" && curl -fsLO "https://nodejs.org/dist/$V/SHASUMS256.txt" && grep " $F\$" SHASUMS256.txt | { if command -v shasum >/dev/null; then shasum -a 256 -c -; else sha256sum -c -; fi; } >/dev/null && tar xzf "$F"); then mkdir -p "$HOME/.local" && mv "$T/node-$V-$SO-$AR" "$N" && echo "  → node"; else falla node; fi
fi
if ! command -v ffprobe >/dev/null || ! command -v ffmpeg >/dev/null; then
  X="$HOME/.local/share/master-skill/ffmpeg"; mkdir -p "$X"
  if npm i --silent --no-fund --no-audit --prefix "$X" ffmpeg-static@5 ffprobe-static@3 >/dev/null 2>&1; then
    command -v ffmpeg >/dev/null || ln -s "$X/node_modules/ffmpeg-static/ffmpeg" "$B/ffmpeg"
    command -v ffprobe >/dev/null || ln -s "$X/node_modules/ffprobe-static/bin/$SO/$AR/ffprobe" "$B/ffprobe"
    ffmpeg -version >/dev/null 2>&1 && ffprobe -version >/dev/null 2>&1 && echo "  → ffmpeg y ffprobe" || falla "ffmpeg/ffprobe"
  else falla "ffmpeg/ffprobe"; fi
fi
if ! command -v rtk >/dev/null; then
  if [ "$SO-$AR" = darwin-arm64 ]; then F=rtk-oss-aarch64-apple-darwin.tar.gz; U=https://github.com/rtk-ai/rtk/releases/download/v1.3.0
    (cd "$T" && curl -fsLO "$U/$F" && curl -fsLO "$U/checksums.txt" && grep "$F" checksums.txt | shasum -a 256 -c - >/dev/null && mkdir rtk && tar xzf "$F" -C rtk && install -m 755 "$(find rtk -type f -name rtk | head -1)" "$B/rtk") && echo "  → rtk" || falla rtk
  else echo "  rtk (opcional): https://github.com/rtk-ai/rtk"; fi
fi

echo "3. Skills de video y sonido, desde sus autores"
# baja <repo> <commit> <rutas...>: descarga solo esas rutas
baja(){ local r=$1 c=$2; shift 2; local k="$T/${r//\//_}" p falta=0; for p in "$@"; do [ -e "$D/$(basename "$p")" ] || falta=1; done; [ $falta = 0 ] && { echo "  ya estaban: $r"; return; }
  git init -q "$k" && git -C "$k" remote add origin "https://github.com/$r" && git -C "$k" sparse-checkout set --no-cone "$@" && git -C "$k" fetch -q --depth 1 --filter=blob:none origin "$c" && git -C "$k" checkout -q FETCH_HEAD || { falla "$r"; return; }
  for p in "$@"; do pon "$k/$p"; done; }
baja heygen-com/hyperframes 2bd7d0a8fdf69c212a0694bbd39054352bd1440b skills/hyperframes skills/hyperframes-cli skills/hyperframes-registry skills/media-use
baja remotion-dev/skills 95b307d6c8b2de01548b5c8f8a1e396c18c83bbd skills/remotion-{best-practices,captions,create,docs,elements,interactivity,license,maps,markup,multimedia,render,saas,studio,upgrade}
baja NiazMorshed2007/reanimate 3f7a55a2986a84ca2173e86ee9127eefe31d046d skills/reanimate
baja tuzhechen2005/opus-video-skills dafed5bd55eb8bca01baeff2b059cab2446cf042 skills/kinetic-reel
baja Barty-Bart/motion-graphics 3d83d987d658601d8a1269eb691622bdcd427335 skills/motion-broll
baja emilkowalski/skills 8191efe18fc813cc77854c0b7dc10960d18130fa skills/animate skills/choreograph skills/animation-vocabulary
baja Leonxlnx/earshot 7a7f7c5c70d4a763a1eca4b3666af7c77e313f97 skills/earshot skills/real-sound
baja Clipwing/skills edbefcbc3474869e6cc1e8a7ca583b0efd0dab7e skills/real-sfx
baja DietrichGebert/ponytail ebd8654c2c627f721eb8f9c0d1bd4090a29f9e10 skills/ponytail
baja lemomo-ai/lemo-opuscar 439b98af08b04400f8fd8a8dd19cd773c0c96532 plugin/skills/lemo-opuscar
if [ ! -e "$D/video-shotcraft" ]; then Y="$T/shot"   # la skill es el repositorio entero; se omiten videos y galería
  git init -q "$Y" && git -C "$Y" remote add origin https://github.com/Vincentwei1021/video-shotcraft && git -C "$Y" sparse-checkout set --no-cone '/*' '!/videos/' '!/gallery/' && git -C "$Y" fetch -q --depth 1 --filter=blob:none origin 24243efc76d8b73f5d21345f3bd077eb68ad7777 && git -C "$Y" checkout -q FETCH_HEAD && mv "$Y/.git" "$T/shot-git" && pon "$Y" video-shotcraft || falla video-shotcraft; fi

echo "4. Carpeta de trabajo y conectores: $E"
mkdir -p "$E/chatgpt-mcp"
si(){ [ -e "$2" ] || cp "$1" "$2"; }   # copia solo si no existe
si "$MS/assets/estudio/CLAUDE.md" "$E/CLAUDE.md"; si "$MS/scripts/chatgpt-mcp/server.py" "$E/chatgpt-mcp/server.py"
[ -e "$E/chatgpt-mcp/.env" ] || (umask 077; echo 'OPENAI_API_KEY=' > "$E/chatgpt-mcp/.env")
[ -e "$E/meta-ads.env" ] || (umask 077; echo 'PIPEBOARD_API_TOKEN=' > "$E/meta-ads.env")
[ -e "$E/.mcp.json" ] || sed -e "s#__HOME__#$HOME#g" -e "s#__ESTUDIO__#$E#g" "$MS/assets/estudio/mcp.json" > "$E/.mcp.json"
G="$HOME/.local/share/master-skill/chatgpt"; [ -x "$G/bin/python" ] || { uv venv -q --python 3.12 "$G" && uv pip install -q --python "$G/bin/python" mcp==2.3.0 openai==3.66.0; } || falla "conector de ChatGPT"

echo "5. Línea de producción de reels"
R="$K/engine/full-visual/reels"
if [ -d "$R" ]; then
  mkdir -p "$R/_control/sfx" "$K/workspace/library"
  for f in producir.sh control.py mezclar.py ESTRUCTURA.md; do si "$MS/scripts/reels/$f" "$R/_control/$f"; done
  si "$MS/assets/estudio/full-visual.preferences.md" "$K/workspace/library/full-visual.preferences.md"
  for p in "$MS"/assets/reels/*; do [ -e "$R/$(basename "$p")" ] || cp -R "$p" "$R/"; done
  SKILLS_DIR="$D" bash "$MS/scripts/reels/sonidos.sh" "$R/_control/sfx" || falla "sonidos"
  echo "  lista en Keyframes"
else echo "  No encontré Keyframes en $K. Es de pago: instálalo y repite este comando. Mientras, los videos se hacen con HyperFrames."; fi

echo; echo "6. Revisión"; SKILLS_DIR="$D" ESTUDIO_DIR="$E" KEYFRAMES_DIR="$K" bash "$MS/scripts/revisar.sh" | grep -v '^OK' || true
[ -z "$FALLAS" ] || { printf "\nTerminó con fallas:$FALLAS\n"; exit 1; }
printf '\nListo. Abre Claude en %s y di: «usa la master skill».\n' "$E"
