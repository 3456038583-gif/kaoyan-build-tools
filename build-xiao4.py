#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""根据转录并校对完成的 /tmp/xiao4_sets/xiao4-{1..4}.json 生成肖四数据与页面。

用法：python3 build-tools/build-xiao4.py [json_dir]
默认读取 /tmp/xiao4_sets/xiao4-{1..4}.json，生成：
  - kaoyan-hub/politics/data/xiao4-{1..4}.js
  - kaoyan-hub/politics/xiao4-{1..4}.html
随后自动调用 build-tools/patch-politics-bars.py 统一刷新全部政治页面顶部栏。
"""

import json
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
SITE = ROOT / 'kaoyan-hub'
CN = ['一', '二', '三', '四']
VER = '20261205a'


def validate_paper(p, idx):
    errs = []
    assert p['id'] == f'xiao4-{idx}', f'bad id: {p.get("id")}'
    secs = p.get('sections') or []
    if len(secs) != 3:
        errs.append(f'sections count={len(secs)}')
        return errs

    s_single, s_multi, s_essay = secs
    if len(s_single['questions']) != 16:
        errs.append(f'single count={len(s_single["questions"])}')
    if len(s_multi['questions']) != 17:
        errs.append(f'multi count={len(s_multi["questions"])}')
    if len(s_essay['questions']) != 5:
        errs.append(f'essay count={len(s_essay["questions"])}')

    for q in s_single['questions']:
        n = q['n']
        if not (1 <= n <= 16):
            errs.append(f'single bad n={n}')
        if len(q.get('options') or []) != 4 or any(not o.strip() for o in q['options']):
            errs.append(f'q{n} bad options')
        if not re.fullmatch(r'[A-D]', q.get('answer', '')):
            errs.append(f'q{n} bad answer={q.get("answer")!r}')
        if not (q.get('ana') or '').strip():
            errs.append(f'q{n} empty ana')
        if (q.get('ana') or '').strip().startswith('简析'):
            errs.append(f'q{n} ana starts with 简析')

    for q in s_multi['questions']:
        n = q['n']
        if not (17 <= n <= 33):
            errs.append(f'multi bad n={n}')
        if len(q.get('options') or []) != 4 or any(not o.strip() for o in q['options']):
            errs.append(f'q{n} bad options')
        ans = q.get('answer', '')
        if not re.fullmatch(r'[A-D]{2,4}', ans) or ''.join(sorted(set(ans))) != ans:
            errs.append(f'q{n} bad multi answer={ans!r}')
        if not (q.get('ana') or '').strip():
            errs.append(f'q{n} empty ana')
        if (q.get('ana') or '').strip().startswith('简析'):
            errs.append(f'q{n} ana starts with 简析')

    for q in s_essay['questions']:
        n = q['n']
        if not (34 <= n <= 38):
            errs.append(f'essay bad n={n}')
        if not (q.get('paras') or []) or len(q['paras']) < 3:
            errs.append(f'q{n} short paras={len(q.get("paras") or [])}')
        if not (q.get('ans') or []):
            errs.append(f'q{n} empty ans')

    blob = json.dumps(p, ensure_ascii=False)
    for bad in ('□', '答業', '马近平', '抗目'):
        if bad in blob:
            errs.append(f'suspicious OCR token: {bad!r}')
    return errs


def page_html(p, idx):
    papers = json.dumps([{'id': f'xiao4-{k}', 'y': 2027} for k in range(1, 5)])
    # pbar 占位，随后立即由 patch-politics-bars.py 统一渲染
    return f'''<!doctype html>
<html lang="zh-CN" data-view="pol">
<head>
<meta charset="utf-8">
<link rel="icon" type="image/png" sizes="32x32" href="/img/icons/f/politics-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/img/icons/f/politics-16.png">
<link rel="apple-touch-icon" href="/img/icons/apple-touch-icon.png">
<title>{p["title"]} · 考研资料总库</title>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="{p["title"]}：16 道单选、17 道多选、5 道材料分析，逐题作答并附官方解析，可自动算分。">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600&family=Noto+Sans+SC:wght@400;500;700&family=Noto+Serif+SC:wght@600;700&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
<link rel="stylesheet" href="/site.css?v=20261203e">
<link rel="stylesheet" href="/exam/exam.css?v=20261203a">
<link rel="stylesheet" href="/exam/shell.css?v={VER}">
<link rel="stylesheet" href="/politics/politics.css?v=20261130a">
<script src="/countdown.js?v={VER}" defer></script>
<script id="ky-theme-init">(function(){{try{{var t=localStorage.getItem('kaoyan.theme.v1'),f=localStorage.getItem('kaoyan.fontsize.v1'),r=document.documentElement;if(t&&t!=='classic'){{r.setAttribute('data-style',t);r.setAttribute('data-theme',(t==='glass'||t==='sage'||t==='eink')?'light':'dark');}}if(f&&f!=='md')r.setAttribute('data-fontsize',f);}}catch(e){{}}}})();</script>
<link rel="stylesheet" href="/theme.css?v=20261203e">
</head>
<body>
<nav class="sitebar" aria-label="站点导航">
  <a class="sb-brand" href="/">考研资料总库</a>
  <a class="ghbtn" href="https://github.com/3456038583-gif/kaoyan-hub" target="_blank" rel="noopener noreferrer" title="GitHub 仓库" aria-label="GitHub 仓库"><svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg><span>GitHub</span></a>
  <div class="sb-links">
    <a href="/math/">考研数学</a>
    <a href="/exam/">考研英语</a>
    <a href="/politics/" class="on">考研政治</a>
    <a href="/vocab/">英语词汇</a>
    <a href="/library/">知识库</a>
    <a href="/export/">备份 · 桌面版</a>
  </div>
</nav>
<div class="pbar"><div class="pbar-in"><div class="pmods"></div><div class="pbar-years"><div class="pyears"></div></div></div></div>
<div id="paper"></div>
<script>
(function () {{
  [].forEach.call(document.querySelectorAll('.pyear[data-id]'), function (a) {{
    try {{
      var s = JSON.parse(localStorage.getItem('kaoyan-politics:' + a.dataset.id) || '{{}}');
      var n = Object.keys(s.picks || {{}}).length;
      var st = a.querySelector('.y-st');
      if (n) {{ a.classList.add('has'); a.title = a.title + ' · 已答 ' + n + ' 题'; if (st) st.textContent = '答 ' + n; }}
    }} catch (e) {{}}
  }});
}})();
</script>
<script>window.__PAPERS__ = {papers};</script>
<script src="/exam/pdfview.js?v=20261130a" defer></script>
<script src="/politics/data/xiao4-{idx}.js?v={VER}"></script>
<script src="/politics/politics.js?v={VER}"></script>
</body>
</html>
'''


def main():
    src_dir = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path('/tmp/xiao4_sets')
    all_ok = True
    for i in range(1, 5):
        jf = src_dir / f'xiao4-{i}.json'
        if not jf.exists():
            print(f'ERROR: missing {jf}')
            all_ok = False
            continue
        p = json.loads(jf.read_text(encoding='utf-8'))
        # 规范化元信息
        p['id'] = f'xiao4-{i}'
        p['year'] = 2027
        p['title'] = f'2027 肖秀荣四套卷（{CN[i-1]}）'
        p['kicker'] = f'肖四·模拟卷{CN[i-1]}'
        p['meta'] = ['38 题', '满分 100 分', '建议 180 分钟']
        p['paper'] = f'/pdfs/politics/xiao4-{i}.pdf'
        p['sol'] = f'/pdfs/politics/xiao4-{i}-sol.pdf'

        errs = validate_paper(p, i)
        if errs:
            print(f'VALIDATION FAILED xiao4-{i}:', errs)
            all_ok = False
            continue

        js_path = SITE / 'politics' / 'data' / f'xiao4-{i}.js'
        js_path.write_text('window.__PPAPER__ = ' + json.dumps(p, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8')
        html_path = SITE / 'politics' / f'xiao4-{i}.html'
        html_path.write_text(page_html(p, i), encoding='utf-8')
        print(f'OK xiao4-{i}: 16+17+5 题, js={js_path.stat().st_size}B')

    if not all_ok:
        return 1

    subprocess.run([sys.executable, str(ROOT / 'build-tools' / 'patch-politics-bars.py')], check=True)
    return 0


if __name__ == '__main__':
    sys.exit(main())
