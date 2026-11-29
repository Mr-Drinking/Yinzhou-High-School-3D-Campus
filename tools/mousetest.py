# Needs: pip install playwright  (drives the installed Google Chrome; no browser download). Run after `python build.py`.
"""Mouse behaviour on a desktop-sized page: left-drag turns, right-drag drags the ground, wheel zooms to the cursor,
double click zooms in, a click on a label opens the place, a drag from a label does not."""
import os, sys, math
from playwright.sync_api import sync_playwright
SCR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGE = os.environ.get('PAGE', os.path.join(SCR, 'dist', 'Yinzhou_High_School_3D_Campus.html'))
PROJ = "(p) => { const c = window.__campus, v = new THREE.Vector3(p[0], p[1], p[2]); c.camera.updateMatrixWorld(); v.project(c.camera); const r = document.querySelector('#scene').getBoundingClientRect(); return [ (v.x*0.5+0.5)*r.width + r.left, (-v.y*0.5+0.5)*r.height + r.top ]; }"
UNPROJ = "(s) => { const c = window.__campus, r = document.querySelector('#scene').getBoundingClientRect(); const rc = new THREE.Raycaster(); c.camera.updateMatrixWorld(); rc.setFromCamera(new THREE.Vector2((s[0]-r.left)/r.width*2-1, -((s[1]-r.top)/r.height)*2+1), c.camera); const o = new THREE.Vector3(); rc.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0), 0), o); return [o.x, o.y, o.z]; }"
res = []
def check(name, ok, detail=''):
    res.append(ok); print(('PASS  ' if ok else 'FAIL  ') + name + ('   ' + detail if detail else ''))
def state(pg): return pg.evaluate("(()=>{const c=window.__campus;return {t:[c.cam.t.x,c.cam.t.z],d:c.cam.d,az:c.cam.az,el:c.cam.el,poi:c.state.poi}})()")
def reset(pg): pg.evaluate("window.__campus.jump({t:[44,0,-69.4],d:294.7,az:0.0243,el:0.6})"); pg.wait_for_timeout(350)
def drag(pg, a, b, button='left', steps=10):
    pg.mouse.move(*a); pg.mouse.down(button=button)
    for k in range(1, steps + 1): pg.mouse.move(a[0] + (b[0] - a[0]) * k / steps, a[1] + (b[1] - a[1]) * k / steps); pg.wait_for_timeout(16)
    pg.mouse.up(button=button); pg.wait_for_timeout(700)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe', args=['--use-angle=d3d11', '--ignore-gpu-blocklist'])
    pg = b.new_context(viewport={'width': 1280, 'height': 760}).new_page()
    errs = []; pg.on('pageerror', lambda e: (errs.append(str(e)), print('[pageerror]', e)))
    pg.route('**/fonts.googleapis.com/**', lambda r: r.abort())
    pg.goto('file:///' + PAGE.replace('\\', '/')); pg.wait_for_function('window.__campus && window.__campus.state.built', timeout=120000); pg.wait_for_timeout(3200)
    check('desktop: the one-finger switch stays hidden with a mouse', pg.evaluate("document.querySelector('#modeBar').hidden"))
    reset(pg); s0 = state(pg); drag(pg, (640, 420), (760, 470)); s1 = state(pg)
    check('left-drag turns and tilts the view, the pivot stays put', s1['az'] < s0['az'] - 0.4 and s1['el'] > s0['el'] + 0.1 and abs(s1['t'][0] - s0['t'][0]) < 1e-6, 'az %+.2f el %+.2f' % (s1['az'] - s0['az'], s1['el'] - s0['el']))
    reset(pg); g = pg.evaluate(UNPROJ, [600, 480]); drag(pg, (600, 480), (700, 430), 'right'); a = pg.evaluate(PROJ, g)
    check('right-drag drags the ground with the cursor', math.hypot(a[0] - 700, a[1] - 430) < 3, 'error %.1f px' % math.hypot(a[0] - 700, a[1] - 430))
    reset(pg); g = pg.evaluate(UNPROJ, [820, 520]); s0 = state(pg); pg.mouse.move(820, 520); pg.mouse.wheel(0, -300); pg.wait_for_timeout(600); a = pg.evaluate(PROJ, g); s1 = state(pg)
    check('wheel zooms toward the cursor', s1['d'] < s0['d'] * 0.8 and math.hypot(a[0] - 820, a[1] - 520) < 3, 'distance x%.2f, drift %.1f px' % (s1['d'] / s0['d'], math.hypot(a[0] - 820, a[1] - 520)))
    reset(pg); pg.click('#btnLabels'); g = pg.evaluate(UNPROJ, [700, 500]); s0 = state(pg); pg.mouse.dblclick(700, 500); pg.wait_for_timeout(700); a = pg.evaluate(PROJ, g); s1 = state(pg)
    check('double click zooms in on the spot', abs(s1['d'] / s0['d'] - 0.5) < 0.03 and math.hypot(a[0] - 700, a[1] - 500) < 4, 'distance x%.2f' % (s1['d'] / s0['d']))
    pg.click('#btnLabels'); reset(pg)
    box = pg.evaluate("(()=>{const e=[...document.querySelectorAll('.tag.on .txt')].map(t=>{const r=t.getBoundingClientRect();return {id:t.parentElement.id,x:r.left+r.width/2,y:r.top+r.height/2}}).filter(o=>o.y>160&&o.y<600&&o.x>380&&o.x<1100);return e[0]||null})()")
    s0 = state(pg); drag(pg, (box['x'], box['y']), (box['x'] + 60, box['y'] + 10)); s1 = state(pg)
    check('a drag that starts on a label turns the view and opens nothing', s1['az'] < s0['az'] - 0.2 and s1['poi'] is None, box['id'])
    reset(pg); box = pg.evaluate("(id)=>{const r=document.querySelector('#'+id+' .txt').getBoundingClientRect();return {id:id,x:r.left+r.width/2,y:r.top+r.height/2}}", box['id'])
    pg.mouse.click(box['x'], box['y']); pg.wait_for_timeout(400); s1 = state(pg)
    check('a click on a label opens that place', s1['poi'] is not None and 'tag-' + s1['poi'] == box['id'], str(s1['poi']))
    pg.keyboard.press('Escape'); pg.click('#cardClose'); reset(pg)
    pg.focus('#scene'); s0 = state(pg); pg.keyboard.press('ArrowLeft'); pg.keyboard.press('+'); pg.wait_for_timeout(700); s1 = state(pg)
    check('keyboard: arrows turn, + zooms', s1['az'] > s0['az'] + 0.1 and s1['d'] < s0['d'] * 0.9)
    check('no script errors', not errs)
    print('ALL OK' if all(res) else 'SOMETHING FAILED (%d of %d)' % (res.count(False), len(res)))
    b.close()
