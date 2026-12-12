#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""刷新政治板块的顶部条（可重复执行）。

改动要点：
  1. 「政治真题」「肖八模拟」「肖四模拟」「抄材料」「知识点手册（一页纸）」「知识点习题（347 题）」「解题方法手册（一页纸）」并列为左侧主板块标签，全部直驻 /politics/ 内部切换，不再跳转知识库；
  2. 第二行按当前板块展示年份 / 套卷 / 讲义章节 / 手册分区；
  3. 右侧保留工具入口：成绩台账 / 练习记录 / 判断题。

用法：python3 build-tools/patch-politics-bars.py
"""

import pathlib
import re
import sys

SITE = pathlib.Path(__file__).resolve().parents[1] / 'kaoyan-hub'
OUT = SITE / 'politics'

YEARS = list(range(2026, 2009, -1))
SETS8 = ['一', '二', '三', '四', '五', '六', '七', '八']
SETS4 = ['一', '二', '三', '四']

CHAO_SECS = [
    ('sec-01', '01 注意事项', '阅卷·判卷分'),
    ('sec-02', '02 抄材料', '抄什么·怎么抄'),
    ('sec-03', '03 水字数', '帽子·13 维导图'),
    ('sec-13', '13 维表述', '每格 3 句'),
    ('sec-how', '怎么做', '区联分展勿'),
    ('sec-tpl', '万能模版', '4 段·可复制'),
]

YIYEYE_LINKS = [
    ('#contents', '目录总览', '100 知识点', True),
    ('#sec-1', '马原', '001–036', False),
    ('#sec-2', '史纲', '037–094', False),
    ('#sec-3', '其他', '095–100', False),
    ('/politics/kp347', '配套刷题', '347 题 →', False),
]

KP347_LINKS = [
    ('#contents', '目录总览', '15 章·347 题', True),
    ('#sec-ch01', '马原', '110 题', False),
    ('#sec-ch06', '史纲', '235 题', False),
    ('#sec-ch15', '其他', '2 题', False),
    ('/politics/yiyeye', '知识点手册', '对照翻阅 →', False),
]

JIETI_LINKS = [
    ('#contents', '目录总览', '73 考点·133 题', True),
    ('#sec-1', '解题思维', '001–003', False),
    ('#sec-2', '命题手法', '004–009', False),
    ('#sec-3', '墓碑词', '010–073', False),
    ('#sec-q1', '遴选题', '133 题', False),
    ('#sec-kw', '关键词索引', '速查表', False),
    ('/politics/panduan', '判断对错', '329 条 →', False),
]

PANDUAN_LINKS = [
    ('#contents', '判断对错练习', '329 条自测', True),
    ('/politics/jieti', '解题方法手册', '查看原文 →', False),
    ('/politics/kp347', '知识点 347 题', '配套刷题 →', False),
]

BAR_START = '<div class="pbar">'
BAR_END = '</div></div></div></div>'


def chip(label, count, href, on, aria=False):
    cls = 'pmod on' if on else 'pmod'
    cur = ' aria-current="page"' if aria else ''
    return f'<a class="{cls}" href="{href}"{cur}>{label}<span class="cnt">{count}</span></a>'


def tool(label, href, active=False):
    cls = 'pmod pmod--tool is-active' if active else 'pmod pmod--tool'
    cur = ' aria-current="page"' if active else ''
    return f'<a class="{cls}" href="{href}"{cur}>{label}</a>'


def year_row(cur_year):
    out = []
    for y in YEARS:
        on = ' on' if y == cur_year else ''
        cur = ' aria-current="page"' if y == cur_year else ''
        href = f'/politics/{y}'
        out.append(
            f'<a class="pyear{on}" href="{href}"{cur} data-id="{y}" data-n="38" '
            f'title="{y} 年考研政治真题">{y}<span class="y-st">38 题</span></a>'
        )
    return ''.join(out)


def set_row(prefix, title_prefix, sets, cur_set, with_memo=False):
    out = []
    for i, cn in enumerate(sets, start=1):
        on = ' on' if cur_set == i else ''
        cur = ' aria-current="page"' if cur_set == i else ''
        out.append(
            f'<a class="pyear{on}" href="/politics/{prefix}-{i}"{cur} data-id="{prefix}-{i}" data-n="38" '
            f'title="{title_prefix}（{cn}）">卷{cn}<span class="y-st">38 题</span></a>'
        )
    if with_memo:
        on = ' on' if cur_set == 'memo' else ''
        cur = ' aria-current="page"' if cur_set == 'memo' else ''
        out.append(
            f'<a class="pyear{on}" href="/politics/xiao4-memo"{cur} '
            f'title="2027 肖四附录：20 道分析题背诵提纲与 17 道时政补漏">大题背诵<span class="y-st">20 题·附录</span></a>'
        )
        on_dy = ' on' if cur_set == 'daya' else ''
        cur_dy = ' aria-current="page"' if cur_set == 'daya' else ''
        out.append(
            f'<a class="pyear{on_dy}" href="/politics/xiao4-daya"{cur_dy} '
            f'title="2027 肖四大牙大题带背：按马原/新思想/史纲/思修题型整理，含肖四原题对照">大牙带背<span class="y-st">4 科·大题</span></a>'
        )
    return ''.join(out)


def chao_row():
    out = []
    for idx, (sid, label, sub) in enumerate(CHAO_SECS):
        on = ' on' if idx == 0 else ''
        cur = ' aria-current="true"' if idx == 0 else ''
        out.append(
            f'<a class="pyear{on}" href="#{sid}" data-sec="{sid}"{cur}>{label}<span class="y-st">{sub}</span></a>'
        )
    return ''.join(out)


def links_row(items):
    out = []
    for href, label, sub, is_on in items:
        on = ' on' if is_on else ''
        cur = ' aria-current="true"' if is_on else ''
        out.append(f'<a class="pyear{on}" href="{href}"{cur}>{label}<span class="y-st">{sub}</span></a>')
    return ''.join(out)


def build_bar(kind, cur, tool_act):
    """kind: 'year' | 'xiao8' | 'xiao4' | 'chao' | 'yiyeye' | 'kp347' | 'jieti' | 'panduan'"""
    on_year = kind == 'year' and tool_act is None
    on_x8 = kind == 'xiao8'
    on_x4 = kind == 'xiao4'
    on_chao = kind == 'chao'
    on_yy = kind == 'yiyeye'
    on_kp = kind == 'kp347'
    on_jt = kind == 'jieti'
    on_pd = kind == 'panduan'

    sec_pol = chip('政治真题', '17 套', '/politics/', on_year, aria=on_year and cur is not None)
    sec_x8 = chip(
        '肖八模拟', '8 套',
        f'/politics/xiao8-{cur}' if on_x8 else '/politics/xiao8-1',
        on_x8, aria=on_x8,
    )
    if on_x4 and cur == 'memo':
        x4_href = '/politics/xiao4-memo'
    elif on_x4 and cur == 'daya':
        x4_href = '/politics/xiao4-daya'
    elif on_x4:
        x4_href = f'/politics/xiao4-{cur}'
    else:
        x4_href = '/politics/xiao4-1'
    sec_x4 = chip('肖四模拟', '4 套', x4_href, on_x4, aria=on_x4)
    sec_chao = chip('抄材料', '讲义', '/politics/chao-cailiao', on_chao, aria=on_chao)
    sec_yy = chip('知识点手册', '一页纸', '/politics/yiyeye', on_yy, aria=on_yy)
    sec_kp = chip('知识点习题', '347 题', '/politics/kp347', on_kp, aria=on_kp)
    sec_jt = chip('解题方法手册', '一页纸', '/politics/jieti', on_jt, aria=on_jt)

    tools = (
        tool('成绩台账', '/politics/scores', tool_act == 'scores')
        + tool('练习记录', '/politics/records.html', tool_act == 'records')
        + tool('判断题', '/politics/panduan', on_pd or tool_act == 'panduan')
    )

    if on_x8:
        years = set_row('xiao8', '2027 肖秀荣八套卷', SETS8, cur)
        label = '套卷'
    elif on_x4:
        years = set_row('xiao4', '2027 肖秀荣四套卷', SETS4, cur, with_memo=True)
        label = '套卷与大题背诵'
    elif on_chao:
        years = chao_row()
        label = '讲义章节'
    elif on_yy:
        years = links_row(YIYEYE_LINKS)
        label = '知识点手册分区'
    elif on_kp:
        years = links_row(KP347_LINKS)
        label = '知识点习题分区'
    elif on_jt:
        years = links_row(JIETI_LINKS)
        label = '解题方法手册分区'
    elif on_pd:
        years = links_row(PANDUAN_LINKS)
        label = '判断对错练习导航'
    else:
        years = year_row(cur if kind == 'year' else None)
        label = '年份'

    return (
        f'{BAR_START}<div class="pbar-in">'
        f'<div class="pmods" aria-label="板块">'
        f'<div class="pmodgroup">{sec_pol}{sec_x8}{sec_x4}{sec_chao}{sec_yy}{sec_kp}{sec_jt}</div>'
        f'<div class="pmodgroup pmodgroup--tools">{tools}</div>'
        f'</div>'
        f'<div class="pbar-years"><div class="pyears" aria-label="{label}">{years}</div></div>'
        f'</div></div>'
    )


def current_page(name: str):
    """返回 (kind, cur, tool_act)"""
    if name == 'chao-cailiao.html':
        return 'chao', None, None
    if name == 'yiyeye.html':
        return 'yiyeye', None, None
    if name == 'kp347.html':
        return 'kp347', None, None
    if name == 'jieti.html':
        return 'jieti', None, None
    if name == 'panduan.html':
        return 'panduan', None, 'panduan'
    if name == 'xiao4-memo.html':
        return 'xiao4', 'memo', None
    if name == 'xiao4-daya.html':
        return 'xiao4', 'daya', None
    if name.startswith('xiao8-'):
        try:
            return 'xiao8', int(name.split('-')[1].split('.')[0]), None
        except ValueError:
            return 'xiao8', 1, None
    if name.startswith('xiao4-'):
        try:
            return 'xiao4', int(name.split('-')[1].split('.')[0]), None
        except ValueError:
            return 'xiao4', 1, None
    if name == 'records.html':
        return 'year', None, 'records'
    if name == 'scores.html':
        return 'year', None, 'scores'
    if name == 'index.html':
        return 'year', 2026, None
    m = re.fullmatch(r'(20\d{2})\.html', name)
    if m:
        return 'year', int(m.group(1)), None
    return None, None, None


def main():
    changed = 0
    skipped = []
    for p in sorted(OUT.glob('*.html')):
        kind, cur, tool_act = current_page(p.name)
        if kind is None:
            skipped.append(p.name)
            continue

        s = p.read_text(encoding='utf-8')
        i = s.find(BAR_START)
        if i < 0:
            skipped.append(p.name + '(无板块条)')
            continue
        j = s.find(BAR_END, i)
        if j < 0:
            skipped.append(p.name + '(板块条未闭合)')
            continue

        new = build_bar(kind, cur, tool_act)
        s2 = s[:i] + new + s[j + len(BAR_END):]
        if s2 != s:
            p.write_text(s2, encoding='utf-8')
            changed += 1

    print(f'已刷新 {changed} 页；跳过 {len(skipped)}：{skipped}')


if __name__ == '__main__':
    sys.exit(main())
