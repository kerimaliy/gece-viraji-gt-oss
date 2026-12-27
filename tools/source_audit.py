"""Fail closed on unreviewed tracked paths and create an export without Git history.
This is a source inventory and heuristic secret/media scan, not a legal opinion.
"""
from pathlib import Path, PurePosixPath
from hashlib import sha256
import re, subprocess, sys, zipfile

ROOT = Path(__file__).resolve().parents[1]
def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT)

PRIVATE = {'OSS_READINESS.md', 'docs/PUBLICATION_CHECKLIST.md', 'docs/OSS_APPLICATION_DRAFT.md'}
ALLOWED = set(git('show','HEAD:tools/release_allowlist.txt').decode().splitlines())
SECRETS = re.compile(r'-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|sk-[A-Za-z0-9_-]{25,}|AKIA[A-Z0-9]{16}')
MEDIA = re.compile(r'data:[^,;\s]{1,80};base64,[A-Za-z0-9+/=]{100,}', re.I)
BINARY = {'.apk','.dex','.so','.wasm','.ogg','.mp3','.wav','.glb','.gltf','.webp','.png','.jpg','.jpeg','.woff','.woff2','.gz','.bin','.jar','.jks','.keystore','.zip','.exe','.dll','.pdf'}
errors = []
tracked = {}
for entry in git('ls-tree','-r','-z','HEAD').split(b'\0'):
    if not entry:
        continue
    meta, name = entry.split(b'\t',1)
    mode, kind, blob = meta.decode().split()
    path = name.decode()
    if kind != 'blob' or mode not in ('100644','100755'):
        errors.append('Non-regular tracked file: '+path)
        continue
    if PurePosixPath(path).suffix.lower() in BINARY:
        errors.append('Forbidden binary extension: '+path)
    tracked[path] = blob
    raw = git('cat-file','blob',blob)
    try:
        s = raw.decode('utf-8')
    except UnicodeError:
        errors.append('Non-UTF-8 file: '+path)
        continue
    if '\x00' in s:
        errors.append('NUL byte: '+path)
    if SECRETS.search(s):
        errors.append('Possible credential: '+path)
    if MEDIA.search(s):
        errors.append('Embedded base64 media: '+path)
present_private = PRIVATE & set(tracked)
if present_private and present_private != PRIVATE:
    errors.append('Partial private documentation set: refuse export')
expected_tracked = ALLOWED if present_private else ALLOWED - PRIVATE
if set(tracked) != expected_tracked:
    errors += ['Unexpected tracked path: '+p for p in sorted(set(tracked)-expected_tracked)]
    errors += ['Expected tracked path missing: '+p for p in sorted(expected_tracked-set(tracked))]
if errors:
    raise SystemExit('\n'.join(errors))
print(f'Audit passed: {len(tracked)} regular UTF-8 tracked files; no matching credentials/base64 media or forbidden binaries.')
if '--archive' in sys.argv:
    dist = ROOT/'dist'; dist.mkdir(exist_ok=True)
    target = dist/'Gece-Viraji-GT-OSS-source.zip'
    prefix = 'gece-viraji-gt-oss/'
    subprocess.run(['git','archive','--format=zip','--prefix='+prefix,'-o',str(target),'HEAD'],cwd=ROOT,check=True)
    with zipfile.ZipFile(target) as z:
        names = [x.filename for x in z.infolist() if not x.is_dir()]
        expected = {prefix+p for p in tracked if p not in PRIVATE}
        if len(names)!=len(set(names)) or set(names)!=expected:
            target.unlink()
            raise SystemExit('Archive contents differ from reviewed export manifest')
        for item in names:
            if z.read(item) != git('cat-file','blob',tracked[item[len(prefix):]]):
                target.unlink()
                raise SystemExit('Archive payload differs from tracked blob: '+item)
    digest = sha256(target.read_bytes()).hexdigest()
    target.with_suffix('.zip.sha256').write_text(digest+'  '+target.name+'\n',encoding='utf-8')
    print(f'Exported {len(expected)} files: {target.name}; SHA-256 {digest}')
