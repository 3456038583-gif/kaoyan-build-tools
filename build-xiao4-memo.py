#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""合并校对后的肖四附录（附录一 20 道分析题背诵提纲 + 附录二 17 道时政补漏加练包）并生成数据文件。

用法：python3 build-tools/build-xiao4-memo.py [src_dir]
默认读取 /tmp/xiao4_app/part{1,2,3}.json，输出：
  - kaoyan-hub/politics/data/xiao4-memo.js
随后自动调用 build-tools/patch-politics-bars.py 刷新政治板块顶部栏。
"""

import json
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
SITE = ROOT / 'kaoyan-hub'
SUBJ_MAP = {34: '马原', 35: '习思想', 36: '史纲', 37: '思法', 38: '当代'}


def check_bold_pairs(s, ctx, errs):
    if s.count('**') % 2 != 0:
        errs.append(f'{ctx}: unmatched **')
    if '****' in s or '** **' in s:
        errs.append(f'{ctx}: empty bold marker')


def main():
    src = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path('/tmp/xiao4_app')
    p1 = json.loads((src / 'part1.json').read_text('utf-8'))
    p2 = json.loads((src / 'part2.json').read_text('utf-8'))
    p3 = json.loads((src / 'part3.json').read_text('utf-8'))

    outline = p1 + p2
    errs = []
    seen = set()
    for it in outline:
        s, q = int(it['set']), int(it['q'])
        it['set'] = s
        it['q'] = q
        it['subject'] = SUBJ_MAP[q]
        if (s, q) in seen:
            errs.append(f'duplicate outline ({s}, {q})')
        seen.add((s, q))
        if not it.get('subs'):
            errs.append(f'({s},{q}) empty subs')
        for si, sub in enumerate(it.get('subs', [])):
            if not sub.get('title'):
                errs.append(f'({s},{q}) sub {si} empty title')
            if not sub.get('points'):
                errs.append(f'({s},{q}) sub {si} empty points')
            for pi, paras in enumerate(sub.get('points', [])):
                for gi, g in enumerate(paras):
                    check_bold_pairs(g, f'outline({s},{q}).s{si}.p{pi}.{gi}', errs)

    expected = {(s, q) for q in range(34, 39) for s in range(1, 5)}
    missing = sorted(expected - seen)
    if missing:
        errs.append(f'missing outline pairs: {missing}')

    qs = p3.get('questions') or []
    if len(qs) != 17 or [q['n'] for q in qs] != list(range(1, 18)):
        errs.append(f'supp questions bad count/nums: {[q["n"] for q in qs]}')
    for q in qs:
        if q.get('kind') not in ('single', 'multi'):
            errs.append(f'supp q{q["n"]} bad kind={q.get("kind")}')
        if len(q.get('options') or []) != 4 or any(not o.strip() for o in q['options']):
            errs.append(f'supp q{q["n"]} bad options')
        ans = q.get('answer', '')
        if q['kind'] == 'single' and not re.fullmatch(r'[A-D]', ans):
            errs.append(f'supp q{q["n"]} bad single ans={ans!r}')
        if q['kind'] == 'multi' and (not re.fullmatch(r'[A-D]{2,4}', ans) or ''.join(sorted(set(ans))) != ans):
            errs.append(f'supp q{q["n"]} bad multi ans={ans!r}')

    notes = p3.get('notes') or []
    for ni, note in enumerate(notes):
        for ii, item in enumerate(note.get('items') or []):
            for gi, g in enumerate(item.get('paras') or []):
                check_bold_pairs(g, f'note{ni}.i{ii}.{gi}', errs)

    if errs:
        print('VALIDATION FAILED:', errs)
        return 1

    # 按题号 34..38、套卷 1..4 排序（与原书顺序完全一致）
    outline.sort(key=lambda x: (x['q'], x['set']))
    payload = {
        'title': '2027 肖秀荣四套卷 · 附录',
        'pdf': '/pdfs/politics/xiao4-appendix.pdf',
        'outline': outline,
        'supp': {'notes': notes, 'questions': qs},
    }
    out_js = SITE / 'politics' / 'data' / 'xiao4-memo.js'
    out_js.write_text('window.__X4_MEMO__ = ' + json.dumps(payload, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8')
    kw_count = sum(g.count('**') // 2 for it in outline for sub in it['subs'] for pts in sub['points'] for g in pts)
    print(f'OK xiao4-memo.js: {len(outline)} outline items ({kw_count} bold keywords), {len(qs)} supp Qs, {len(notes)} notes, size={out_js.stat().st_size}B')

    subprocess.run([sys.executable, str(ROOT / 'build-tools' / 'patch-politics-bars.py')], check=True)
    return 0


if __name__ == '__main__':
    sys.exit(main())
