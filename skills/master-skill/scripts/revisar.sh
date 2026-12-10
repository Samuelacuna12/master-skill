#!/bin/bash
# Dice qué está listo y qué falta. No cambia nada y no muestra claves.
export PATH="$HOME/.local/bin:$HOME/.local/node/bin:$PATH"; E="${ESTUDIO_DIR:-$HOME/Estudio-IA}"; K="${KEYFRAMES_DIR:-$HOME/Documents/Keyframes}"; D="${SKILLS_DIR:-$HOME/.claude/skills}"
v(){ if eval "$2" >/dev/null 2>&1; then echo "OK     $1"; else echo "${3:-FALTA}  $1"; fi; }
for s in master-skill master-video-editor-pro hyperframes hyperframes-cli hyperframes-registry media-use remotion-best-practices remotion-captions reanimate video-shotcraft kinetic-reel motion-broll animate choreograph animation-vocabulary earshot real-sound real-sfx lemo-opuscar ponytail graphify; do v "skill $s" "[ -f '$D/$s/SKILL.md' ]"; done
for c in uv node ffmpeg ffprobe markitdown yt-dlp skillspector earshot graphify meta-ads-mcp; do v "programa $c" "command -v $c"; done
v "programa rtk" "command -v rtk" "OPCIONAL"
v "carpeta de trabajo y conectores" "[ -f '$E/.mcp.json' ]"
v "clave de OpenAI" "grep -qE '^OPENAI_API_KEY=.+' '$E/chatgpt-mcp/.env'" "TÚ   "
v "token de Meta Ads" "grep -qE '^PIPEBOARD_API_TOKEN=.+' '$E/meta-ads.env'" "TÚ   "
v "Keyframes / Full Visual (de pago)" "[ -d '$K/engine/full-visual' ]" "TÚ   "
v "línea de producción de reels" "[ -f '$K/engine/full-visual/reels/_control/control.py' ] && [ \$(ls '$K/engine/full-visual/reels/_control/sfx' | wc -l) -ge 21 ]" "ESPERA Keyframes:"
v "voz de ElevenLabs" "grep -qE '^ELEVENLABS_API_KEY=.+' '$K/.env.local'" "TÚ   "
v "ChatGPT.app (Codex)" "[ -x '${CODEX_BIN:-/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex}' ]" "TÚ   "
v "VoiceStudio (voz gratis)" "[ -d /Applications/VoiceStudio.app ]" "OPCIONAL"
