#!/usr/bin/env python3
"""Assemble the campus page from src/.  Produces
   index.html                       – page body for publishing (three.js from the CDN)
   dist/鄞州中学3D校园.html          – self-contained file that also works offline (three.js inlined)
   TEST_OUT=<path>                  – optional full HTML document for local browser tests
"""
import os, glob, json, base64

ROOT = os.path.dirname(os.path.abspath(__file__))
src = lambda *p: os.path.join(ROOT, 'src', *p)


def read(p):
    return open(p, encoding='utf-8').read()


tpl = read(src('index.template.html'))
parts = [read(src('trees_data.js'))]
for f in sorted(glob.glob(src('0*.js'))):
    parts.append('/* ===== %s ===== */\n' % os.path.basename(f) + read(f))
# card photos: published next to the page as files, embedded as data URIs in the offline file
photo_files = sorted(glob.glob(os.path.join(ROOT, 'photos', '*.jpg')))
rel = {os.path.splitext(os.path.basename(p))[0]: 'photos/' + os.path.basename(p) for p in photo_files}
inl = {os.path.splitext(os.path.basename(p))[0]: 'data:image/jpeg;base64,' + base64.b64encode(open(p, 'rb').read()).decode() for p in photo_files}
bundle = lambda photos: "(function () {\n'use strict';\nconst PHOTOS = " + json.dumps(photos) + ";\n" + '\n'.join(parts) + "\n})();"
js, js_inline = bundle(rel), bundle(inl)
assert '</script' not in js
CDN = '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>'
page = tpl.replace('<!--__THREE__-->', CDN).replace('/*__JS__*/', js)


def write(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w', encoding='utf-8', newline='\n').write(s)


write(os.path.join(ROOT, 'index.html'), page)
three = read(os.path.join(ROOT, 'vendor', 'three.r128.min.js'))
assert '</script' not in three
inline = tpl.replace('<!--__THREE__-->', '<script>\n' + three + '\n</script>').replace('/*__JS__*/', js_inline)
head, body = inline.split('<div id="app"', 1)
standalone = ('<!DOCTYPE html>\n<html lang="zh-CN">\n<head>\n<meta charset="utf-8">\n'
              '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
              '<style>html{color-scheme:light}:root{padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px);box-sizing:border-box}'
              'body{margin:0}[hidden]{display:none!important}</style>\n'
              + head + '</head>\n<body>\n<div id="app"' + body + '\n</body>\n</html>\n')
write(os.path.join(ROOT, 'dist', '鄞州中学3D校园.html'), standalone)
out = os.environ.get('TEST_OUT')
if out:
    test = ('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">'
            '<style>:root{color-scheme:light;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px);box-sizing:border-box}'
            'body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style>'
            '</head><body>' + inline + '</body></html>')
    write(out, test)
print('index.html %d KB, standalone %d KB' % (len(page.encode()) // 1024, len(standalone.encode()) // 1024))
