#!/bin/sh
# Erneuert Logo und Titelbild des README aus dem echten Konfigurator (macOS, braucht Google Chrome).
cd "$(dirname "$0")" || exit 1
chrome="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
bild() { # Name, Breite, Höhe
  "$chrome" --headless=new --hide-scrollbars --force-device-scale-factor=2 --default-background-color=00000000 \
    --virtual-time-budget=5000 --window-size="$2,$3" --screenshot="$PWD/$1.png" "file://$PWD/readme-art.html?bild=$1" 2>/dev/null
}
bild logo-light 440 100
bild logo-dark 440 100
bild hero 1200 720
sips -s format jpeg -s formatOptions 90 hero.png --out hero.jpg >/dev/null && rm hero.png
