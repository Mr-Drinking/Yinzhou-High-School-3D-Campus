# Needs: pip install playwright  (drives the installed Google Chrome; no browser download). Run after `python build.py`.
"""Drive the page with real multi-touch (CDP Input.dispatchTouchEvent) and check that the scene follows the fingers.
Covers: map mode (1-finger drag, twist, pinch, 2-finger tilt), glide, labels (tap opens, drag passes through), double tap,
orbit mode (1-finger turn / tilt, 2-finger drag), and that the page itself never scrolls or zooms."""
import os, sys, json, math
from playwright.sync_api import sync_playwright

SCR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGE = os.environ.get('PAGE', os.path.join(SCR, 'dist', 'Yinzhou_High_School_3D_Campus.html'))
W, H = 390, 780
PROJ = """(p) => { const c = window.__campus, v = new THREE.Vector3(p[0], p[1], p[2]); c.camera.updateMatrixWorld(); v.project(c.camera);
  const r = document.querySelector('#scene').getBoundingClientRect(); return [ (v.x*0.5+0.5)*r.width + r.left, (-v.y*0.5+0.5)*r.height + r.top ]; }"""
UNPROJ = """(s) => { const c = window.__campus, r = document.querySelector('#scene').getBoundingClientRect();
  const rc = new THREE.Raycaster(); c.camera.updateMatrixWorld();
  rc.setFromCamera(new THREE.Vector2((s[0]-r.left)/r.width*2-1, -((s[1]-r.top)/r.height)*2+1), c.camera);
  const o = new THREE.Vector3(); rc.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0), 0), o); return [o.x, o.y, o.z]; }"""
results = []

def check(name, ok, detail=''):
    results.append(ok); print(('PASS  ' if ok else 'FAIL  ') + name + ('   ' + detail if detail else ''))

def touch(cdp, typ, pts):
    cdp.send('Input.dispatchTouchEvent', {'type': typ, 'touchPoints': [{'x': x, 'y': y, 'id': i, 'radiusX': 2, 'radiusY': 2, 'force': 1} for i, (x, y) in enumerate(pts)]})

def gesture(pg, cdp, start, end, steps=12, hold=260, step_ms=20):
    touch(cdp, 'touchStart', start); pg.wait_for_timeout(30)
    for k in range(1, steps + 1):
        t = k / steps
        touch(cdp, 'touchMove', [(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) for a, b in zip(start, end)]); pg.wait_for_timeout(step_ms)
    pg.wait_for_timeout(hold)
    touch(cdp, 'touchEnd', []); pg.wait_for_timeout(200)

def tap(pg, cdp, x, y):
    touch(cdp, 'touchStart', [(x, y)]); pg.wait_for_timeout(40); touch(cdp, 'touchEnd', []); pg.wait_for_timeout(60)

def state(pg):
    return pg.evaluate("(()=>{const c=window.__campus;return {t:[c.cam.t.x,c.cam.t.z],d:c.cam.d,az:c.cam.az,el:c.cam.el,gt:[c.goal.t.x,c.goal.t.z],poi:c.state.poi,sy:window.scrollY,vs:(window.visualViewport?window.visualViewport.scale:1)}})()")

def reset(pg, el=0.6):
    pg.evaluate("el => window.__campus.jump({t:[44,0,-69.4],d:294.7,az:0.0243,el:el})", el); pg.wait_for_timeout(350)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe', args=['--use-angle=d3d11', '--ignore-gpu-blocklist'])
    ctx = b.new_context(viewport={'width': W, 'height': H}, is_mobile=True, has_touch=True, device_scale_factor=1,
                        user_agent='Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36')
    pg = ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: (errs.append(str(e)), print('[pageerror]', e)))
    pg.on('console', lambda m: m.type == 'error' and 'ERR_' not in m.text and print('[console]', m.text[:300]))
    pg.route('**/fonts.googleapis.com/**', lambda r: r.abort())
    pg.goto('file:///' + PAGE.replace('\\', '/'))
    pg.wait_for_function('window.__campus && window.__campus.state.built', timeout=120000)
    pg.wait_for_timeout(3200)                                   # let the opening flight finish
    cdp = ctx.new_cdp_session(pg)
    print('hint:', pg.evaluate("document.querySelector('#hint').textContent"))

    # ---------- map mode ----------
    reset(pg)
    s0, s1 = (200, 520), (290, 430)
    g = pg.evaluate(UNPROJ, list(s0)); st0 = state(pg)
    gesture(pg, cdp, [s0], [s1])
    after = pg.evaluate(PROJ, g); st1 = state(pg); err = math.hypot(after[0] - s1[0], after[1] - s1[1])
    check('map: one finger drags the ground (spot stays under the finger)', err < 3 and abs(st1['az'] - st0['az']) < 1e-6 and abs(st1['el'] - st0['el']) < 1e-6, 'error %.1f px' % err)

    reset(pg)
    g = pg.evaluate(UNPROJ, [200, 520]); st0 = state(pg)
    gesture(pg, cdp, [(200, 520)], [(200, 400)], steps=6, hold=0, step_ms=16)          # flick up and let go
    pg.wait_for_timeout(700)
    after = pg.evaluate(PROJ, g); st1 = state(pg)
    check('map: a flick glides on a little in the same direction, then stops', 400 - 90 < after[1] < 400 - 3 and abs(st1['t'][0] - st1['gt'][0]) + abs(st1['t'][1] - st1['gt'][1]) < 0.5, 'spot ended %.0f px beyond the finger' % (400 - after[1]))

    reset(pg)
    c = (195, 400); r = 90
    def ring(a): return [(c[0] - r * math.cos(a), c[1] - r * math.sin(a)), (c[0] + r * math.cos(a), c[1] + r * math.sin(a))]
    gm = pg.evaluate(UNPROJ, list(c)); st0 = state(pg)
    gesture(pg, cdp, ring(0), ring(math.radians(30)), 16)
    am = pg.evaluate(PROJ, gm); st1 = state(pg)
    check('map: twisting clockwise turns the scene clockwise by the same angle, about the point between the fingers',
          abs((st1['az'] - st0['az']) - math.radians(30)) < 0.02 and math.hypot(am[0] - c[0], am[1] - c[1]) < 6, 'az %+.3f rad (fingers %+.3f), centre drift %.1f px' % (st1['az'] - st0['az'], math.radians(30), math.hypot(am[0] - c[0], am[1] - c[1])))

    reset(pg)
    g = pg.evaluate(UNPROJ, list(c)); st0 = state(pg)
    gesture(pg, cdp, [(c[0] - 60, c[1]), (c[0] + 60, c[1])], [(c[0] - 120, c[1]), (c[0] + 120, c[1])], 14)
    after = pg.evaluate(PROJ, g); st1 = state(pg)
    check('map: spreading two fingers zooms in about the point between them', abs(st1['d'] / st0['d'] - 0.5) < 0.03 and math.hypot(after[0] - c[0], after[1] - c[1]) < 6, 'distance x%.2f, drift %.1f px' % (st1['d'] / st0['d'], math.hypot(after[0] - c[0], after[1] - c[1])))

    reset(pg)
    st0 = state(pg)
    gesture(pg, cdp, [(c[0] - 120, c[1]), (c[0] + 120, c[1])], [(c[0] - 60, c[1]), (c[0] + 60, c[1])], 14)
    st1 = state(pg)
    check('map: pinching two fingers together zooms out', abs(st1['d'] / st0['d'] - 2.0) < 0.12, 'distance x%.2f' % (st1['d'] / st0['d']))

    reset(pg)
    st0 = state(pg)
    gesture(pg, cdp, [(140, 500), (250, 500)], [(140, 420), (250, 420)], 14)
    st1 = state(pg)
    check('map: two fingers sliding up together lower the view (more side-on)', st1['el'] < st0['el'] - 0.2 and abs(st1['d'] - st0['d']) < 1 and abs(st1['az'] - st0['az']) < 1e-6, 'elevation %.2f -> %.2f' % (st0['el'], st1['el']))
    gesture(pg, cdp, [(140, 420), (250, 420)], [(140, 560), (250, 560)], 14)
    st2 = state(pg)
    check('map: sliding down raises it again (more top-down)', st2['el'] > st1['el'] + 0.3, 'elevation %.2f -> %.2f' % (st1['el'], st2['el']))

    reset(pg)
    g = pg.evaluate(UNPROJ, [195, 470]); st0 = state(pg)
    gesture(pg, cdp, [(150, 470), (240, 470)], [(60, 450), (150, 450)], 14)           # two fingers dragged sideways
    after = pg.evaluate(PROJ, g); st1 = state(pg)
    check('map: two fingers dragged sideways move the map with them', math.hypot(after[0] - 105, after[1] - 450) < 6 and abs(st1['el'] - st0['el']) < 1e-6, 'error %.1f px' % math.hypot(after[0] - 105, after[1] - 450))

    # ---------- labels ----------
    reset(pg)
    box = pg.evaluate("(()=>{const e=[...document.querySelectorAll('.tag.on .txt')].map(t=>{const r=t.getBoundingClientRect();return {id:t.parentElement.id,x:r.left+r.width/2,y:r.top+r.height/2,w:r.width}}).filter(o=>o.y>140&&o.y<640&&o.x>60&&o.x<330);return e[0]||null})()")
    if box:
        g = pg.evaluate(UNPROJ, [box['x'], box['y']]); st0 = state(pg)
        gesture(pg, cdp, [(box['x'], box['y'])], [(box['x'] + 40, box['y'] + 90)])
        after = pg.evaluate(PROJ, g); st1 = state(pg)
        err = math.hypot(after[0] - (box['x'] + 40), after[1] - (box['y'] + 90))
        check('labels: a drag that starts on a label still drags the map, and does not open the place', err < 3 and st1['poi'] is None, '%s, error %.1f px, selected %s' % (box['id'], err, st1['poi']))
        reset(pg)
        box = pg.evaluate("(id)=>{const t=document.querySelector('#'+id+' .txt'), r=t.getBoundingClientRect();return {id:id,x:r.left+r.width/2,y:r.top+r.height/2}}", box['id'])
        tap(pg, cdp, box['x'], box['y']); pg.wait_for_timeout(300)
        st1 = state(pg)
        check('labels: a tap on a label opens that place', st1['poi'] is not None and ('tag-' + st1['poi']) == box['id'] and not pg.evaluate("document.querySelector('#card').hidden"), 'selected %s' % st1['poi'])
        pg.evaluate("document.querySelector('#cardClose').click()"); pg.wait_for_timeout(200)
    else:
        check('labels: found a visible label to test', False)

    # ---------- double tap ----------
    reset(pg)
    pg.evaluate("document.querySelector('#btnLabels').click()")                        # labels off so the taps land on the scene
    g = pg.evaluate(UNPROJ, [230, 500]); st0 = state(pg)
    tap(pg, cdp, 230, 500); tap(pg, cdp, 230, 500); pg.wait_for_timeout(700)
    after = pg.evaluate(PROJ, g); st1 = state(pg)
    check('double tap zooms in on the tapped spot', abs(st1['d'] / st0['d'] - 0.5) < 0.03 and math.hypot(after[0] - 230, after[1] - 500) < 6, 'distance x%.2f, drift %.1f px' % (st1['d'] / st0['d'], math.hypot(after[0] - 230, after[1] - 500)))
    reset(pg); st0 = state(pg)
    tap(pg, cdp, 230, 500); pg.wait_for_timeout(600); st1 = state(pg)
    check('a single tap on the scene changes nothing', abs(st1['d'] - st0['d']) < 1e-6 and abs(st1['t'][0] - st0['t'][0]) < 1e-6)
    pg.evaluate("document.querySelector('#btnLabels').click()")

    # ---------- orbit mode ----------
    bar = pg.evaluate("(()=>{const e=document.querySelector('#modeBar'),r=e.getBoundingClientRect();return {hidden:e.hidden,x:r.left,y:r.top,w:r.width,h:r.height}})()")
    check('the one-finger switch is on screen above the place chips', (not bar['hidden']) and bar['w'] > 80 and 0 <= bar['x'] and bar['y'] + bar['h'] < H - 40, str({k: round(v) if not isinstance(v, bool) else v for k, v in bar.items()}))
    qb = pg.evaluate("(()=>{const r=document.querySelector('#quickOrbit').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()")
    pg.touchscreen.tap(qb[0], qb[1]); pg.wait_for_timeout(200)
    hint2 = pg.evaluate("document.querySelector('#hint').textContent")
    check('tapping "旋转" on the switch selects orbit mode', pg.evaluate("document.querySelector('#quickOrbit').getAttribute('aria-pressed')") == 'true' and pg.evaluate("document.querySelector('#modeOrbit').getAttribute('aria-pressed')") == 'true')
    reset(pg)
    near = pg.evaluate(PROJ, [44, 0, -20]); st0 = state(pg)        # a ground point in front of the pivot
    gesture(pg, cdp, [(200, 560)], [(280, 560)])
    near2 = pg.evaluate(PROJ, [44, 0, -20]); st1 = state(pg)
    check('orbit: one finger sliding right turns the view; the near side of the scene follows the finger', st1['az'] < st0['az'] - 0.3 and near2[0] > near[0] + 20 and abs(st1['t'][0] - st0['t'][0]) < 1e-6, 'az %+.2f, near point %+.0f px' % (st1['az'] - st0['az'], near2[0] - near[0]))
    reset(pg); st0 = state(pg)
    gesture(pg, cdp, [(200, 420)], [(200, 540)])
    st1 = state(pg)
    check('orbit: one finger sliding down tips the view toward top-down', st1['el'] > st0['el'] + 0.15 and abs(st1['az'] - st0['az']) < 1e-6, 'elevation %.2f -> %.2f' % (st0['el'], st1['el']))
    reset(pg)
    g = pg.evaluate(UNPROJ, [195, 470]); st0 = state(pg)
    gesture(pg, cdp, [(150, 470), (240, 470)], [(150, 390), (240, 390)], 14)           # in orbit mode two fingers moving up = drag
    after = pg.evaluate(PROJ, g); st1 = state(pg)
    check('orbit: two fingers drag the map (no tilt)', math.hypot(after[0] - 195, after[1] - 390) < 6 and abs(st1['el'] - st0['el']) < 1e-6, 'error %.1f px' % math.hypot(after[0] - 195, after[1] - 390))
    print('orbit hint:', hint2)
    qb = pg.evaluate("(()=>{const r=document.querySelector('#quickMap').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()")
    pg.touchscreen.tap(qb[0], qb[1]); pg.wait_for_timeout(200)
    reset(pg); g = pg.evaluate(UNPROJ, [200, 520])
    gesture(pg, cdp, [(200, 520)], [(260, 470)])
    after = pg.evaluate(PROJ, g)
    check('tapping "拖动" switches back: one finger drags the ground again', math.hypot(after[0] - 260, after[1] - 470) < 3, 'error %.1f px' % math.hypot(after[0] - 260, after[1] - 470))

    st = state(pg)
    check('the page itself never scrolled or zoomed', st['sy'] == 0 and abs(st['vs'] - 1) < 1e-6, 'scrollY %s, viewport scale %s' % (st['sy'], st['vs']))
    check('no script errors', not errs)
    print('ALL OK' if all(results) else 'SOMETHING FAILED (%d of %d)' % (results.count(False), len(results)))
    b.close()
