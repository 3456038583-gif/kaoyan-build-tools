#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""为《27 考研政治一页纸 · 解题方法手册》133 道习题注入双版本解析（原书配套解析 + 补充精解）。

数据源：build-tools/jieti-ai-explanations.json（{"1": "...", ..., "133": "..."}）
目标文件：kaoyan-hub/politics/jieti.html（同时刷新 sheet.css 版本号）

支持幂等重复运行：若 <div class="xan" id="aNNN"> 已存在 .kbody-ai，则先替换更新再写回。
"""

import html as htmllib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = Path(__file__).resolve().parent / 'jieti-ai-explanations.json'
JIETI_PATH = ROOT / 'kaoyan-hub/politics/jieti.html'
VER = '20261212k'


def render_paras(text):
    parts = [p.strip() for p in text.strip().split('\n') if p.strip()]
    return ''.join(f'<p>{htmllib.escape(p)}</p>' for p in parts)


def main():
    exps = json.loads(DATA_PATH.read_text(encoding='utf-8'))
    missing = [str(i) for i in range(1, 134) if not exps.get(str(i), '').strip()]
    if missing:
        raise SystemExit(f'缺少题号补充精解：{missing}')

    src = JIETI_PATH.read_text(encoding='utf-8')

    # 找到 xstore 区间
    m_xs = re.search(r'(<div class="xstore"[^>]*>)(.*?)(</div>\s*(?=<section|<footer))', src, re.S)
    if not m_xs:
        raise SystemExit('未找到 jieti.html 中的 .xstore 容器')

    xstore_open, xstore_body, xstore_close = m_xs.group(1), m_xs.group(2), m_xs.group(3)
    starts = list(re.finditer(r'<div class="xan" id="a(\d{3})"[^>]*>', xstore_body))
    if len(starts) != 133:
        raise SystemExit(f'期望 133 个 .xan 块，实际找到 {len(starts)} 个')

    out_chunks = [xstore_body[:starts[0].start()]]
    injected = 0
    for idx, sm in enumerate(starts):
        end = starts[idx + 1].start() if idx + 1 < len(starts) else len(xstore_body)
        chunk = xstore_body[sm.start():end]
        no = str(int(sm.group(1)))
        # 幂等清理旧的 .kbody-ai
        chunk = re.sub(r'<div class="kbody-ai">.*?</div>(?=\s*</div>\s*$)', '', chunk, flags=re.S)
        ai_html = f'<div class="kbody-ai">{render_paras(exps[no])}</div>'
        # 在 .xan 闭合 </div> 之前插入 .kbody-ai
        new_chunk, n = re.subn(r'</div>\s*$', f'{ai_html}</div>', chunk)
        if n != 1:
            raise SystemExit(f'注入 a{int(no):03d} 失败')
        out_chunks.append(new_chunk)
        injected += 1

    new_xstore = xstore_open + ''.join(out_chunks) + xstore_close
    new_src = src[:m_xs.start()] + new_xstore + src[m_xs.end():]

    # 刷新 sheet.css 版本号以生效双版本解析样式
    new_src = re.sub(r'/library/政治/sheet\.css(\?v=[^"]*)?', f'/library/政治/sheet.css?v={VER}', new_src)

    JIETI_PATH.write_text(new_src, encoding='utf-8')
    print(f'✅ 已为 {JIETI_PATH} 注入 {injected} 道题的「补充精解」（sheet.css?v={VER}）')


if __name__ == '__main__':
    main()
