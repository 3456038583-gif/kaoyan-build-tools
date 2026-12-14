#!/usr/bin/env python3
"""把 out/papers/*.json（OCR 结果）拼成站点用的 mockdata.js。

- 伪年份：3000 + 系列序号*100 + 套号*10 + 科目（李林 3201/3211/3221…、张宇 3301…、崔命 3411/3421…）
- 每题转成 Q(n, 模块, 考点, 难度, 分值, 题干, 选项, 答案, 解析)
- 分值按 2021 年后的结构：1—16 题 5 分，17 题 10 分，18—22 题 12 分
- 题干里的 <fig>FIG</fig> 换成 <fig>figs/mock/<id>-qN.png</fig>（缺图时退化为「图见试卷 PDF」）

用法：python3 mkmock.py
"""
import glob
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'out', 'papers')
HUB = '/Users/feikntn111/File_no_iCloud/kaoyan-website/kaoyan-hub'
DST = os.path.join(HUB, 'mockdata.js')

# id -> 伪年份；套卷顺序也照这个表
YEAR_OF = {}
SET_OF = {}


def load_manifest():
    m = json.load(open(os.path.join(HERE, 'papers.json')))
    for e in m['papers']:
        YEAR_OF[e['id']] = e['year']
        SET_OF[e['id']] = e


def qmax(n):
    return 5 if n <= 16 else (10 if n == 17 else 12)


# Q(n, 模块, 考点, 难度, 星级, 题干, 选项, 答案, 解析)——第 5 个参数是难度星级，
# 分值是 app.js 按 qMax(year, n) 现算的（与真题同一条规则），这里只给星级。
LV_STARS = {'常规': 2, '中档': 3, '难题': 4}


def module_of(subject, n):
    """题位对应的模块（与 app.js 的 mockModule 一致）"""
    if subject == 2:
        return '高数' if (n <= 7 or 11 <= n <= 15 or 17 <= n <= 21) else '线代'
    if n <= 4 or 11 <= n <= 14 or 17 <= n <= 20:
        return '高数'
    if n in (5, 6, 7, 15, 21):
        return '线代'
    return '概率'


def sanitize_text(s):
    """兜底清洗：避免数学公式外出现裸 \\underline{\\qquad...} / 字面量 \\n、公式内弯引号、以及失效的临时图片标签。"""
    if not s:
        return ''
    # 剔除指向不存在文件的临时 <fig>images/...</fig>
    def check_fig(m):
        rel = m.group(1).strip()
        if rel.upper() == 'FIG':
            return m.group(0)
        if os.path.exists(os.path.join(HUB, rel)):
            return m.group(0)
        return '<br>'
    s = re.sub(r'<fig>\s*([^<]+?)\s*</fig>', check_fig, s, flags=re.I)
    parts = re.split(r'(\$\$[\s\S]*?\$\$|\$[^$]*\$)', s)
    for i in range(len(parts)):
        t = parts[i]
        if i % 2 == 0:
            t = re.sub(r'\\underline\{\\qquad(?:\\quad)?\}', lambda m: f'${m.group(0)}$', t)
            t = t.replace('\\n', '\n')
        else:
            # 公式内的中文弯引号 ‘ ’ 还原为导数撇号 '
            t = t.replace('‘', "'").replace('’', "'")
        parts[i] = t
    out = ''.join(parts)
    out = re.sub(r'=\s*\$\s*\$(\\underline\{\\qquad(?:\\quad)?\}\$)', r'= \1', out)
    return out


def fix_stem(stem, pid, n):
    """把图形占位替换成真实图片引用；没有图就退化成文字提示"""
    s = sanitize_text(stem or '')
    s = re.sub(r'<fig>\s*FIG\s*</fig>', f'<fig>figs/mock/{pid}-q{n}.png</fig>', s, flags=re.I)
    # 模型偶尔会写「（图略）」「如图」而没给占位，统一加一句提示
    return s.strip()


def js_str(s):
    return json.dumps(s if s is not None else '', ensure_ascii=False)


def main():
    load_manifest()
    files = sorted(glob.glob(os.path.join(OUT, '*.json')))
    if not files:
        print('没有 OCR 结果')
        return

    papers = []
    for f in files:
        d = json.load(open(f))
        pid = d['id']
        if pid not in YEAR_OF:
            print('skip (不在 manifest)：', pid)
            continue
        entry = SET_OF[pid]
        qs = sorted([q for q in d['questions'] if 1 <= q.get('n', 0) <= 22], key=lambda q: q['n'])
        if len(qs) < 20:
            print(f'skip {pid}：只有 {len(qs)} 题')
            continue
        papers.append((entry, qs, d))
    papers.sort(key=lambda p: p[0]['year'])

    lines = [
        '/* 内置成套模拟卷题库（2027 李林 / 张宇 / 崔命 / 郭伟 / 周洋鑫模拟卷）',
        '   由 build-tools/ocr 的视觉 OCR 管线生成：试卷页认题目、解析页认答案与解析。',
        '   用 3200—3699 的伪年份挂进 PAPERS，渲染、计时、判分、错题本与真题完全共用同一套逻辑。 */',
        '',
        'const MOCK_SETS = [',
    ]
    seen_sets = []
    for entry, _, _ in papers:
        if entry['set'] not in seen_sets:
            seen_sets.append(entry['set'])
    set_names = {}
    for entry, _, _ in papers:
        set_names.setdefault(entry['set'], entry.get('setName') or entry['set'])
    for s in seen_sets:
        lines.append(f'  {{ id: {js_str(s)}, name: {js_str(set_names[s])} }},')
    lines.append('];')
    lines.append('')
    lines.append('const MOCK_PAPERS = {')

    body = []
    for entry, qs, d in papers:
        year = entry['year']
        subject = entry['subject']
        meta = {
            'name': entry['name'],
            'short': entry.get('short') or entry['name'].split('·')[-1].strip(),
            'set': entry['set'],
            'setName': entry.get('setName'),
            'subject': subject,
            'time': entry.get('time', 180),
            'pdfPaper': entry.get('servePaper', ''),
            'pdfSol': entry.get('serveSol', ''),
            'source': entry.get('source', ''),
        }
        if entry.get('allChoice'):
            meta['allChoice'] = True
        lines.append(f'  {year}: {json.dumps(meta, ensure_ascii=False)},')
        rows = []
        for q in qs:
            n = q['n']
            mod = q.get('module') or module_of(subject, n)
            topic = q.get('topic') or ''
            lv = q.get('level') or '常规'
            stars = LV_STARS.get(lv, 3)
            opts = q.get('options') if q.get('options') and len(q['options']) == 4 else 'null'
            opts_js = 'null' if opts == 'null' else '[' + ', '.join(js_str(sanitize_text(o)) for o in opts) + ']'
            rows.append(
                f'  Q({n}, {js_str(mod)}, {js_str(topic)}, {js_str(lv)}, {stars},\n'
                f'    {js_str(fix_stem(q.get("stem"), entry["id"], n))},\n'
                f'    {opts_js}, {js_str(sanitize_text(q.get("answer") or ""))},\n'
                f'    {js_str(sanitize_text(q.get("analysis") or ""))}),'
            )
        body.append(f"\n/* {entry['name']} · 伪年份 {year}-{subject} · {len(qs)} 题 */\n"
                    f"PAPERS['{year}-{subject}'] = [\n" + '\n'.join(rows) + '\n];')
    lines.append('};')

    text = '\n'.join(lines) + '\n' + '\n'.join(body) + '\n'
    with open(DST, 'w', encoding='utf-8') as f:
        f.write(text)
    print(f'写入 {DST}：{len(papers)} 套卷，'
          f'{sum(len(q) for _, q, _ in papers)} 题，{len(text)/1024:.0f} KB')


if __name__ == '__main__':
    main()
