# Türkçe kurulum

Gece Virajı GT'nin MIT lisanslı kaynak adayını derlemek için README.md'deki gereksinimleri kur. Linux, macOS veya WSL üzerinde:

```sh
rustup target add wasm32-unknown-unknown
sh tools/build.sh
node tools/build.mjs
node checks/core.mjs
node checks/three-d.mjs
```

WebGL2 destekli Chrome/Chromium ile `dist/Gece-Viraji-OSS-3D.html` dosyasını aç.

Android için JDK 17+, Python 3 ve Android SDK 35 / build-tools 35.0.0 gereklidir. SDK yolunu ANDROID_HOME veya ANDROID_SDK_ROOT ile belirt ve çalıştır:

```sh
python3 tools/android_lan.py
node checks/lan.mjs
```

APK, `dist/Gece-Viraji-OSS-Android-debug.apk` yolunda oluşur. Android 10 ve üzerinde WebGL2 destekli sistem WebView gerekir. Bu geçici imzalı test sürümüdür; eski kurulu oyunu değiştirmez. Yeniden imzalanan test APK'sı önceki test kurulumunun kaldırılmasını gerektirebilir; bu yalnızca test sürümündeki kayıtları siler.

LAN: bilgisayarda ev sahibi `java -jar dist/LAN.jar` komutunu çalıştırır; Android kendi yerel sunucusunu başlatabilir. İki cihaz aynı Wi-Fi ağında olmalı. Oyunda Wi-Fi menüsünden oda kur veya IP/davet koduyla katıl. Yerel TCP/UDP 5959 portunu internete açma.

Otomatik test sonuçları ve doğrulanmamış özellikler için docs/VERIFICATION.md'ye bak. Bu sürüm orijinal APK ile birebir aynı değildir.
