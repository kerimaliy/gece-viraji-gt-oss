"""Build the original LAN relay and a source-only Android debug APK.
No legacy executable or signing credentials are accepted. Run after tools/build.mjs.
"""
from pathlib import Path
from hashlib import sha256
import os, subprocess, urllib.request, zipfile, tempfile, sys

ROOT = Path(__file__).resolve().parents[1]
os.chdir(ROOT)
dist = ROOT / 'dist'
cache = dist / 'sdk'
cache.mkdir(parents=True, exist_ok=True)
base = 'https://repo.maven.apache.org/maven2/'
def fetch(path, digest):
    p = cache / path.rsplit('/', 1)[1]
    if not p.exists():
        with urllib.request.urlopen(base + path, timeout=90) as response:
            data = response.read()
        if sha256(data).hexdigest() != digest:
            raise ValueError('Unexpected dependency digest: ' + p.name)
        p.write_bytes(data)
    if sha256(p.read_bytes()).hexdigest() != digest:
        raise ValueError('Unexpected cached dependency digest: ' + p.name)
    return p

deps = [
    fetch('org/java-websocket/Java-WebSocket/1.6.0/Java-WebSocket-1.6.0.jar', 'eae29213e4f16515639c28957200f011b3967fffcada1962cf0255d24919c22f'),
    fetch('org/slf4j/slf4j-api/2.0.16/slf4j-api-2.0.16.jar', 'a12578dde1ba00bd9b816d388a0b879928d00bab3c83c240f7013bf4196c579a'),
]
sdk = Path(os.environ.get('ANDROID_SDK_ROOT') or os.environ.get('ANDROID_HOME') or '/opt/android-sdk')
platform = sdk / 'platforms/android-35/android.jar'
build_tools = sdk / 'build-tools/35.0.0'
def run(*args):
    subprocess.run(list(map(str,args)), check=True)
def classes(dest, files, cp):
    dest.mkdir()
    run('javac', '--release', '8', '-encoding', 'UTF-8', '-cp', os.pathsep.join(map(str,cp)), '-d', dest, *files)
def tool(name):
    return build_tools / (name + ('.bat' if os.name == 'nt' and name in ('d8','apksigner') else ''))

with tempfile.TemporaryDirectory(prefix='gv-build-') as work:
    work = Path(work)
    relay = work / 'relay'
    classes(relay, [Path('android/lan/Hub.java')], deps)
    with zipfile.ZipFile(dist/'LAN.jar','w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('META-INF/MANIFEST.MF','Manifest-Version: 1.0\r\nMain-Class: dev.kerimaliy.lan.Hub\r\n\r\n')
        z.write('android/lan/NOTICE.txt','NOTICE.txt')
        z.write('THIRD_PARTY_NOTICES.md','THIRD_PARTY_NOTICES.md')
        z.write('LICENSE','LICENSE.txt')
        for p in relay.rglob('*.class'):
            z.write(p, str(p.relative_to(relay)))
        for dep in deps:
            with zipfile.ZipFile(dep) as jar:
                for entry in jar.namelist():
                    if entry.startswith('org/') and entry.endswith('.class'):
                        z.writestr(entry,jar.read(entry))
    if '--relay-only' in sys.argv:
        print('Built dist/LAN.jar'); sys.exit(0)
    if not platform.is_file() or not tool('aapt2').is_file():
        raise SystemExit('Install Android SDK platform 35 and build-tools 35.0.0')
    if not (dist/'web/index.html').is_file():
        raise SystemExit('Run the web build first')
    app=work/'app'
    classes(app, sorted(Path('android/lan').glob('*.java')), [platform,*deps])
    dex=work/'dex'; dex.mkdir()
    run(tool('d8'), '--lib', platform, '--min-api', '29', '--output', dex, *sorted(app.rglob('*.class')), *deps)
    raw=work/'raw.apk'
    run(tool('aapt2'), 'link', '-I', platform, '--manifest', 'android/AndroidManifest.xml', '-o', raw)
    with zipfile.ZipFile(raw,'a',zipfile.ZIP_DEFLATED) as z:
        for p in sorted(dex.glob('classes*.dex')):
            z.write(p,p.name)
        z.write(dist/'web/index.html','assets/index.html')
        z.write('THIRD_PARTY_NOTICES.md','assets/THIRD_PARTY_NOTICES.md')
        z.write('android/lan/NOTICE.txt','assets/LAN-NOTICE.txt')
        z.write('LICENSE','assets/LICENSE.txt')
    aligned=work/'aligned.apk'
    run(tool('zipalign'), '-f', '4', raw, aligned)
    key=work/'debug.jks'
    run('keytool','-genkeypair','-keystore',key,'-storepass','android','-keypass','android','-alias','androiddebugkey','-keyalg','RSA','-keysize','2048','-validity','365','-dname','CN=Gece Viraji OSS Debug')
    apk=dist/'Gece-Viraji-OSS-Android-debug.apk'
    run(tool('apksigner'),'sign','--ks',key,'--ks-pass','pass:android','--key-pass','pass:android','--out',apk,aligned)
    run(tool('apksigner'),'verify','--verbose',apk)
    run(tool('aapt2'),'dump','badging',apk)
    print('Built',apk,'and',dist/'LAN.jar')
