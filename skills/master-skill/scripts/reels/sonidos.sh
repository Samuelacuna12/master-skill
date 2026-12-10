#!/bin/bash
# sonidos.sh <destino>: copia los 21 efectos desde las skills media-use y video-shotcraft.
D="${SKILLS_DIR:-$HOME/.claude/skills}"; M="$D/media-use/audio/assets/sfx"; V="$D/video-shotcraft/template/public/audio"; mal=0
while read -r o n; do [ -e "$1/$n.mp3" ] || cp "$o" "$1/$n.mp3" || mal=1; done <<F
$M/impact-bass-1.mp3 golpe
$M/impact-bass-2.mp3 golpe-grave
$V/impact-cine.mp3 golpe-cine
$M/whoosh.mp3 zoom
$M/whoosh-short.mp3 paso
$V/whoosh-fast.mp3 zoom-rapido
$V/whoosh-big.mp3 zoom-fuerte
$M/whoosh-cinematic.mp3 viaje
$M/riser.mp3 subida
$M/notification.mp3 notificacion
$M/click.mp3 clic
$M/click-soft.mp3 clic-suave
$M/pop.mp3 pop
$M/ping.mp3 ping
$M/error.mp3 error
$M/glitch-1.mp3 falla
$M/sparkle.mp3 brillo
$M/typing.mp3 escribir
$M/key-press.mp3 tecla
$M/chime.mp3 campana
$V/click-camera.mp3 camara
F
exit $mal
