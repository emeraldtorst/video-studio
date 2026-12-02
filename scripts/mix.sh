#!/usr/bin/env bash
# Lay a voice track over a video. The video's own music stays underneath, turned down.
# Usage: ./scripts/mix.sh <video.mp4> <voice.mp3> <out.mp4> [voice-start-seconds=0] [music-volume=0.6]
set -euo pipefail
video="${1:?video}"; voice="${2:?voice}"; out="${3:?output}"; at="${4:-0}"; music="${5:-0.6}"
ms=$(awk -v s="$at" 'BEGIN{printf "%d", s*1000}')
mkdir -p "$(dirname "$out")"
if ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$video" | grep -q .; then
  ffmpeg -y -v error -i "$video" -i "$voice" \
    -filter_complex "[0:a]volume=${music}[m];[1:a]adelay=${ms}|${ms}[v];[m][v]amix=inputs=2:duration=first:normalize=0[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k "$out"
else
  ffmpeg -y -v error -i "$video" -i "$voice" \
    -filter_complex "[1:a]adelay=${ms}|${ms},apad[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest "$out"
fi
echo "$out"
