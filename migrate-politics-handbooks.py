#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把政治一页纸手册（知识点手册 / 解题方法手册 / 判断题）从 /library/政治/ 迁移直驻 /politics/ 板块下。
旧 /library/政治/*.html 保留带 hash 透传的轻量跳转页以防旧书签失效。
"""

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HUB = ROOT / 'kaoyan-hub'
LIB_POL = HUB / 'library/政治'
POL = HUB / 'politics'
VER = '20261212c'

PBAR_PLACEHOLDER = '<div class="pbar"><div class="pbar-in"><div class="pmods" aria-label="板块"></div><div class="pbar-years"><div class="pyears"></div></div></div></div>'


def make_redirect(target_url, title):
    return f'''<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>{title} · 正在跳转</title>
<meta http-equiv="refresh" content="0;url={target_url}">
<script>location.replace({target_url!r} + location.search + location.hash);</script>
</head>
<body>
<p>页面已迁入「考研政治」板块，正在跳转至 <a href="{target_url}">{title}</a>…</p>
</body>
</html>
'''


def migrate_page(src_name, dst_name, new_title, crumb_label, extra_btn_html=None):
    src_path = LIB_POL / src_name
    dst_path = POL / dst_name
    s = src_path.read_text(encoding='utf-8')

    # 若源已经是跳转页，说明已迁移，直接跳过覆盖源
    if 'http-equiv="refresh"' in s:
        print(f'跳过 {src_name}（已是跳转页）')
        return

    # 1. <html lang="zh-CN"> -> data-view="pol"
    s = s.replace('<html lang="zh-CN">', '<html lang="zh-CN" data-view="pol">', 1)
    # 2. 图标与标题
    s = s.replace('/img/icons/f/search-32.png', '/img/icons/f/politics-32.png')
    s = s.replace('/img/icons/f/search-16.png', '/img/icons/f/politics-16.png')
    s = re.sub(r'<title>.*?</title>', f'<title>{new_title} · 考研资料总库</title>', s, count=1)
    # 3. 注入 shell.css + politics.css 并刷新 countdown.js / sheet.js 版本
    s = s.replace(
        '<link rel="stylesheet" href="/site.css?v=20261208a">',
        f'<link rel="stylesheet" href="/site.css?v=20261208a">\n'
        f'<link rel="stylesheet" href="/exam/shell.css?v=20261205a">\n'
        f'<link rel="stylesheet" href="/politics/politics.css?v={VER}">',
        1,
    )
    s = re.sub(r'/countdown\.js(?:\?v=[^"]+)?', f'/countdown.js?v={VER}', s)
    s = re.sub(r'/library/政治/sheet\.js(?:\?v=[^"]+)?', f'/library/政治/sheet.js?v={VER}', s)
    # 4. 顶栏导航：高亮 考研政治 而非 知识库
    s = s.replace('<a href="/politics/">考研政治</a>', '<a href="/politics/" class="on">考研政治</a>', 1)
    s = s.replace('<a href="/library/" class="on">知识库</a>', '<a href="/library/">知识库</a>', 1)
    # 5. 在 </nav> 后插入 .pbar 占位（交由 patch-politics-bars.py 统一渲染）
    s = s.replace('</nav>\n', f'</nav>\n{PBAR_PLACEHOLDER}\n', 1)
    # 6. 面包屑改为 考研政治 / ...
    s = re.sub(
        r'<nav class="crumbs">.*?</nav>',
        f'<nav class="crumbs"><a href="/politics/">考研政治</a> <span class="sep">/</span> <span>{crumb_label}</span></nav>',
        s,
        count=1,
    )
    # 7. 更新内部跳转链接全部指向 /politics/...
    s = s.replace('href="/library/政治/一页纸.html"', 'href="/politics/yiyeye"')
    s = s.replace('href="/library/政治/一页纸"', 'href="/politics/yiyeye"')
    s = s.replace('href="/library/政治/解题手册.html"', 'href="/politics/jieti"')
    s = s.replace('href="/library/政治/解题手册"', 'href="/politics/jieti"')
    s = s.replace('href="/library/政治/判断题.html"', 'href="/politics/panduan"')
    s = s.replace('href="/library/政治/判断题"', 'href="/politics/panduan"')
    s = s.replace('href="/library/政治/"', 'href="/politics/yiyeye"')
    s = s.replace('<a href="/library/">返回知识库</a>', '<a href="/politics/">返回考研政治</a>')

    # 8. 补充「配套 347 题」快捷按钮
    if extra_btn_html and extra_btn_html not in s:
        s = s.replace('<div class="op-actions">', '<div class="op-actions">\n      ' + extra_btn_html, 1)

    dst_path.write_text(s, encoding='utf-8')
    target_pretty = '/politics/' + dst_name.replace('.html', '')
    src_path.write_text(make_redirect(target_pretty, new_title), encoding='utf-8')
    print(f'✅ 迁移 {src_name} -> politics/{dst_name} ({dst_path.stat().st_size // 1024} KB)，旧址保留跳转')


def main():
    migrate_page(
        '一页纸.html',
        'yiyeye.html',
        '27 考研政治一页纸 · 知识点手册',
        '知识点手册（一页纸）',
        extra_btn_html='<a class="op-btn" href="/politics/kp347">配套 347 题练习</a>',
    )
    migrate_page(
        '解题手册.html',
        'jieti.html',
        '27 考研政治一页纸 · 解题方法手册',
        '解题方法手册（一页纸）',
        extra_btn_html='<a class="op-btn" href="/politics/kp347">知识点 347 题练习</a>',
    )
    migrate_page(
        '判断题.html',
        'panduan.html',
        '27 考研政治一页纸 · 判断对错练习',
        '判断对错练习',
        extra_btn_html='<a class="op-btn" href="/politics/kp347">知识点 347 题练习</a>',
    )
    (LIB_POL / 'index.html').write_text(
        make_redirect('/politics/yiyeye', '27 考研政治一页纸 · 知识点手册'),
        encoding='utf-8',
    )
    print('✅ library/政治/index.html 已改为自动跳转至 /politics/yiyeye')


if __name__ == '__main__':
    main()
