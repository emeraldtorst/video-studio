#!/usr/bin/env bash
# Download one ElevenLabs file into audio/.
# Usage: ./scripts/fetch-audio.sh <https://elevenlabsusercontent.com/...> <name.mp3>
set -euo pipefail
url="${1:?url}"; out="${2:?file name}"
case "$url" in https://elevenlabsusercontent.com/*) ;; *) echo "Only elevenlabsusercontent.com URLs are allowed." >&2; exit 1;; esac
case "$out" in */*|.*|"") echo "Give a plain file name, like voice.mp3." >&2; exit 1;; esac
cd "$(dirname "$0")/.."
mkdir -p audio
curl -sS -f -o "audio/$out" "$url"
echo "audio/$out"
