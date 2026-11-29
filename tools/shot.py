# Needs: pip install playwright  (drives the installed Google Chrome; no browser download). Run after `python build.py`.
"""Render the campus page in headless Chrome (GPU) and take screenshots.
usage: python shot.py OUTPREFIX [W H] [VIEWS]   VIEWS = 'home;gate;{"t":[..],"d":..,"az":..,"el":..,"fov":..}' or 'none'
env: PAGE (default ../dist/Yinzhou_High_School_3D_Campus.html), TIME=day|dusk|night, DPR, WAIT ms, MOBILE=1, NOUI=1, FONTS=1, SCHEME=dark, SWIFT=1 (software GL)
"""
import os, sys, json, time, re
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
SCR = os.path.dirname(HERE)
VIEWS = {
    'home': {'t': [44, 0, -69.4], 'd': 294.7, 'az': 0.0243, 'el': 0.4071, 'fov': 46.3},
    'wide': {'t': [120, 0, -130], 'd': 900, 'az': 0.5, 'el': 0.7},
    'top': {'t': [120, 0, -130], 'd': 1000, 'az': 0.0, 'el': 1.5},
    'gate': {'t': [0, 8, 41.2], 'd': 150, 'az': -0.18, 'el': 0.3},
    'tower': {'t': [-33, 24, -6], 'd': 120, 'az': 0.62, 'el': 0.24},
    'lib': {'t': [-6, 10, -54], 'd': 115, 'az': 0.2, 'el': 0.32},
    'libn': {'t': [-12, 6, -104], 'd': 115, 'az': 2.8, 'el': 0.36},
    'teach': {'t': [78, 8, 1.2], 'd': 190, 'az': 0.5, 'el': 0.6},
    'lab': {'t': [-100, 10, -114.8], 'd': 210, 'az': -0.5, 'el': 0.52},
    'bakery': {'t': [-153, 3, -112], 'd': 58, 'az': -2.1, 'el': 0.38},
    'shop': {'t': [160, 2, -130], 'd': 72, 'az': -0.7, 'el': 0.45},
    'bridge': {'t': [141, 3, -59], 'd': 96, 'az': 0.55, 'el': 0.5},
    'canteen3f': {'t': [190, 12, -96], 'd': 66, 'az': -0.7, 'el': 0.52},
    'huilang': {'t': [-143, 3, -115], 'd': 54, 'az': -1.65, 'el': 0.35},
    'libstairs': {'t': [-52, 2, -113], 'd': 72, 'az': 2.6, 'el': 0.48},
    'courtsw': {'t': [252, 2, -140], 'd': 155, 'az': -0.9, 'el': 0.46},
    'courtse': {'t': [420, 2, -142], 'd': 115, 'az': 1.15, 'el': 0.48},
    'fengyu': {'t': [393, 2, -133], 'd': 150, 'az': -1.2, 'el': 0.45},
    'egate': {'t': [352, 2, -36], 'd': 96, 'az': 0.9, 'el': 0.45},
    'admin': {'t': [-52, 5, 15.8], 'd': 120, 'az': 0.25, 'el': 0.42},
    'parking': {'t': [150, 0, 135], 'd': 230, 'az': 0.3, 'el': 0.72},
    'pond': {'t': [24, 0, -140], 'd': 190, 'az': 0.25, 'el': 0.5},
    'dorm': {'t': [170, 8, -181.6], 'd': 230, 'az': 0.45, 'el': 0.55},
    'gym': {'t': [236, 8, -13.2], 'd': 200, 'az': 0.3, 'el': 0.45},
    'field': {'t': [332, 0, -140], 'd': 250, 'az': 0.9, 'el': 0.6},
    'north': {'t': [60, 0, -100], 'd': 600, 'az': 3.14, 'el': 0.55},
    'low': {'t': [0, 6, 20], 'd': 110, 'az': 0.0, 'el': 0.08},
}

def main():
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(SCR, 'shots', 's')
    W = int(sys.argv[2]) if len(sys.argv) > 2 else 1600
    H = int(sys.argv[3]) if len(sys.argv) > 3 else 900
    names = re.split(r';', sys.argv[4]) if len(sys.argv) > 4 else ['home']
    page_path = os.environ.get('PAGE', os.path.join(SCR, 'dist', 'Yinzhou_High_School_3D_Campus.html'))
    args = ['--ignore-gpu-blocklist', '--enable-gpu-rasterization']
    args += ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] if os.environ.get('SWIFT') else ['--use-angle=d3d11']
    mobile = bool(os.environ.get('MOBILE'))
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe', args=args, headless=True)
        ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=float(os.environ.get('DPR', '1')),
                            is_mobile=mobile, has_touch=mobile, color_scheme=os.environ.get('SCHEME', 'light'),
                            user_agent=('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' if mobile else None))
        pg = ctx.new_page()
        errs = []
        pg.on('console', lambda m: (m.type in ('error', 'warning')) and not re.search(r'GPU stall|parser-blocking|ERR_FAILED|ERR_ABORTED', m.text) and print('[%s] %s' % (m.type, m.text[:400])))
        pg.on('pageerror', lambda e: (errs.append(str(e)), print('[pageerror]', e)))
        if not os.environ.get('FONTS'):
            pg.route('**/fonts.googleapis.com/**', lambda r: r.abort())
        t0 = time.time()
        pg.goto('file:///' + page_path.replace('\\', '/'))
        try:
            pg.wait_for_function('window.__campus && window.__campus.state.built', timeout=180000)
        except Exception:
            print('BUILD TIMEOUT; loadText =', pg.evaluate("document.querySelector('#loadText').textContent"))
            pg.screenshot(path=out + '_fail.png'); b.close(); sys.exit(1)
        print('built in %.1fs' % (time.time() - t0), pg.evaluate("(()=>{const gl=document.querySelector('#scene').getContext('webgl2')||document.querySelector('#scene').getContext('webgl');const e=gl&&gl.getExtension('WEBGL_debug_renderer_info');return e?gl.getParameter(e.UNMASKED_RENDERER_WEBGL):'?'})()"))
        tm = os.environ.get('TIME')
        if tm and tm != 'day':
            pg.evaluate('t => window.__campus.applyTime(t)', tm)
        if os.environ.get('NOUI'):
            pg.add_style_tag(content='.chrome,#loading{display:none!important}')
        for ni, n in enumerate(names):
            v = None if n == 'none' else (VIEWS.get(n) or json.loads(n))
            if v:
                pg.evaluate('v => window.__campus.jump(v)', v)
            pg.wait_for_timeout(int(os.environ.get('WAIT', '900')))
            tag = n if (n in VIEWS or n == 'none') else 'c%d' % ni
            f = '%s_%s.png' % (out, tag)
            pg.screenshot(path=f)
            info = pg.evaluate("(()=>{const i=window.__campus.info();return {calls:i.render.calls,tris:i.render.triangles,geos:i.memory.geometries,tex:i.memory.textures}})()")
            print(f, json.dumps(info))
        b.close()
        if errs:
            sys.exit(2)

if __name__ == '__main__':
    main()
