#!/usr/bin/env bash
# Remove GPS location data from images and videos, in place, without re-compressing them.
#
#   scripts/strip-gps.sh                 # every image/video under img/ and source-images/
#   scripts/strip-gps.sh a.jpg b.png     # just these files
#
# Used by `npm run strip-gps` and by the pre-commit hook (.githooks/pre-commit).
set -euo pipefail
cd "$(dirname "$0")/.."

if ! command -v exiftool >/dev/null 2>&1; then
  echo "strip-gps: exiftool is needed (Debian/Kali: sudo apt install libimage-exiftool-perl; macOS: brew install exiftool)" >&2
  exit 1
fi

if [ "$#" -eq 0 ]; then
  set -- img source-images
  [ -d source-images ] || set -- img
fi

EXT=(-ext jpg -ext jpeg -ext png -ext heic -ext heif -ext webp -ext tif -ext tiff -ext mov -ext mp4 -ext m4v)

# -gps:all= drops the EXIF GPS block; -xmp:gps*= drops GPS copies in XMP. The Keys/UserData/ItemList
# tags are where iPhone videos (.mov/.mp4) keep their location.
# -r recurses into folders; -ext limits it to image/video types; files named directly are always processed.
exiftool -q -q -r -overwrite_original -P "${EXT[@]}" \
  -gps:all= -xmp:gps*= \
  -Keys:GPS*= -Keys:Location*= -UserData:GPS*= -UserData:Location*= -ItemList:GPS*= \
  -- "$@"

# Report anything that still carries a location.
left=$(exiftool -q -q -r -if '$gps:all or $xmp:gpslatitude or $gpscoordinates or $locationaccuracyhorizontal' \
  -p '$directory/$filename' "${EXT[@]}" -- "$@" 2>/dev/null || true)
if [ -n "$left" ]; then
  echo "strip-gps: these still have location data:" >&2
  echo "$left" >&2
  exit 1
fi
