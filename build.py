#!/usr/bin/env python3
"""Assemble the campus page from src/.  Produces
   index.html                                   – published page for GitHub Pages (loads vendor/three.r128.min.js and photos/)
   dist/Yinzhou_High_School_3D_Campus.html      – self-contained offline file (pass e.g. `v1.6` for `_v1.6.html`)
   TEST_OUT=<path>                              – optional copy of the standalone HTML for local browser tests
"""
import os, sys, glob, json, base64

ROOT = os.path.dirname(os.path.abspath(__file__))
src = lambda *p: os.path.join(ROOT, 'src', *p)


def read(p):
    return open(p, encoding='utf-8').read()


tpl = read(src('index.template.html'))
parts = [read(src('trees_data.js'))]
for f in sorted(glob.glob(src('0*.js'))):
    parts.append('/* ===== %s ===== */\n' % os.path.basename(f) + read(f))
# card photos: served from photos/ on GitHub Pages, embedded as data URIs in the offline file
photo_files = sorted(glob.glob(os.path.join(ROOT, 'photos', '*.jpg')))
rel = {os.path.splitext(os.path.basename(p))[0]: 'photos/' + os.path.basename(p) for p in photo_files}
inl = {os.path.splitext(os.path.basename(p))[0]: 'data:image/jpeg;base64,' + base64.b64encode(open(p, 'rb').read()).decode() for p in photo_files}
bundle = lambda photos: "(function () {\n'use strict';\nconst PHOTOS = " + json.dumps(photos) + ";\n" + '\n'.join(parts) + "\n})();"
js, js_inline = bundle(rel), bundle(inl)
assert '</script' not in js
page = tpl.replace('<!--__THREE__-->', '<script src="vendor/three.r128.min.js"></script>').replace('/*__JS__*/', js)


def write(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w', encoding='utf-8', newline='\n').write(s)


write(os.path.join(ROOT, 'index.html'), page)
three = read(os.path.join(ROOT, 'vendor', 'three.r128.min.js'))
assert '</script' not in three
standalone = tpl.replace('<!--__THREE__-->', '<script>\n' + three + '\n</script>').replace('/*__JS__*/', js_inline)
ver = sys.argv[1].strip() if len(sys.argv) > 1 else ''
if ver and not ver.startswith('v'):
    ver = 'v' + ver
default_dist = 'Yinzhou_High_School_3D_Campus.html'
write(os.path.join(ROOT, 'dist', default_dist), standalone)
built_dists = ['dist/' + default_dist]
if ver:
    ver_dist = 'Yinzhou_High_School_3D_Campus_%s.html' % ver
    write(os.path.join(ROOT, 'dist', ver_dist), standalone)
    built_dists.append('dist/' + ver_dist)
out = os.environ.get('TEST_OUT')
if out:
    write(out, standalone)
print('index.html %d KB, %s %d KB' % (len(page.encode()) // 1024, ', '.join(built_dists), len(standalone.encode()) // 1024))
