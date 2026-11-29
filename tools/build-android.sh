#!/usr/bin/env bash
# Builds the Android app: the web app first (into docs/), then the APK around it.
#   tools/build-android.sh debug     quick test build, signed with Android's standard debug key
#   tools/build-android.sh release   the installable build; needs your signing key (see README, "Android app")
# Needs JDK 17+, and an Android SDK with platform 34 and build-tools 34.0.0 (set ANDROID_HOME to it).
set -euo pipefail
cd "$(dirname "$0")/.."

variant="${1:-release}"
case "$variant" in
  debug | release) ;;
  *) echo "usage: $0 [debug|release]" >&2; exit 2 ;;
esac
Variant="$(tr '[:lower:]' '[:upper:]' <<<"${variant:0:1}")${variant:1}"

if [ -z "${ANDROID_HOME:-}" ] && [ -z "${ANDROID_SDK_ROOT:-}" ] && [ ! -f android/local.properties ]; then
  echo "Set ANDROID_HOME to your Android SDK folder (it needs platform 34 and build-tools 34.0.0)." >&2
  exit 1
fi
if [ "$variant" = release ] && { [ -z "${ROOMWALK_KEYSTORE:-}" ] || [ -z "${ROOMWALK_KEYSTORE_PASSWORD:-}" ]; }; then
  cat >&2 <<'MSG'
A release build has to be signed, or Android will not install it. Set:
  ROOMWALK_KEYSTORE=/path/to/roomwalk-release.jks
  ROOMWALK_KEYSTORE_PASSWORD=...
(optional: ROOMWALK_KEY_ALIAS, default "roomwalk"; ROOMWALK_KEY_PASSWORD, default the keystore password)
To make a key:  keytool -genkeypair -v -keystore roomwalk-release.jks -alias roomwalk -keyalg RSA -keysize 4096 -validity 36500
Or run "tools/build-android.sh debug" for a quick test build.
MSG
  exit 1
fi

node build.mjs site
(cd android && ./gradlew --no-daemon "test${Variant}UnitTest" "lint${Variant}" "assemble${Variant}")

apk="android/app/build/outputs/apk/$variant/app-$variant.apk"
mkdir -p dist
cp "$apk" "dist/roomwalk-$variant.apk"

# check the signature when the SDK's apksigner can be found
sdk="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}"
if [ -z "$sdk" ] && [ -f android/local.properties ]; then sdk="$(sed -n 's/^sdk\.dir=//p' android/local.properties)"; fi
signer="$(ls -d "$sdk"/build-tools/*/apksigner 2>/dev/null | sort -V | tail -1 || true)"
if [ -n "$signer" ]; then "$signer" verify --verbose "dist/roomwalk-$variant.apk" | head -8; fi

# when Playwright is installed, also run the page checks on the very files inside the APK
if node -e "require('playwright')" 2>/dev/null; then
  node test/native.test.mjs --apk "dist/roomwalk-$variant.apk"
else
  echo "(Playwright is not installed, so the page checks on the APK's files were skipped.)"
fi

echo
echo "Built dist/roomwalk-$variant.apk ($(du -h "dist/roomwalk-$variant.apk" | cut -f1))"
