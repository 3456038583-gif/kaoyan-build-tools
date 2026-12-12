#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""生成《27 考研政治一页纸 · 知识点题目习题册（347 题）》网页版（直驻 /politics/kp347.html）。

特点：
  - 完整保留原版 PDF 15 章配色（--sb / --si / --cs / --cb / --ci）与知识点分组；
  - 每道题一张独立卡片，支持单选/多选（兼容早期真题 A–E 五选项）在线作答、自动判分与云同步；
  - 提交后展示双版本解析：先展示「原书配套解析」（含帽子题标记），紧接下方展示「补充精解」；
  - 每个知识点分组条可一键跳转至 /politics/yiyeye#kNNN 对照复习，内置科目/真题/模拟/未做/错题筛选与搜索。

用法：python3 build-tools/build-kp347.py
"""

import html as htmllib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = Path(__file__).resolve().parent / 'kp347-data.json'
YIYEYE_PATH = ROOT / 'kaoyan-hub/politics/yiyeye.html'
OUT_PATH = ROOT / 'kaoyan-hub/politics/kp347.html'
VER = '20261212j'
BILI_BVID = 'BV1Vkk9zaEjG'
BILI_AID = '117745958001267'
BILI_CID = '44260265732'
BILI_URL = f'https://www.bilibili.com/video/{BILI_BVID}/'

esc = htmllib.escape


def ts_to_seconds(ts):
    parts = [int(p) for p in ts.strip().split(':')]
    if len(parts) == 2:
        return parts[0] * 60 + parts[1]
    if len(parts) == 3:
        return parts[0] * 3600 + parts[1] * 60 + parts[2]
    return 0


def render_paras(text):
    if not text or not text.strip():
        return ''
    parts = [p.strip() for p in text.strip().split('\n') if p.strip()]
    return ''.join(f'<p>{esc(p)}</p>' for p in parts)


def load_yiyeye_cards():
    """从 yiyeye.html 提取每张知识点卡片（#k001–#k100）的标题与正文 HTML。"""
    src = YIYEYE_PATH.read_text(encoding='utf-8')
    cards = {}
    pat = re.compile(
        r'<article\b[^>]*\bid="(k\d+)"[^>]*>'
        r'<header class="khead">.*?<h4>(.*?)</h4></header>'
        r'<div class="kbody">(.*?)</div>\s*</article>',
        re.S,
    )
    for m in pat.finditer(src):
        kid, title, body = m.group(1), m.group(2), m.group(3)
        body = re.sub(r'<img\b(?![^>]*loading=)', '<img loading="lazy"', body)
        cards[kid] = (title, body)
    return cards


def main():
    data = json.loads(DATA_PATH.read_text(encoding='utf-8'))
    yiyeye_cards = load_yiyeye_cards()
    chapters = data['chapters']
    questions = data['questions']
    chap_map = {c['num']: c for c in chapters}
    used_kp_ids = []
    used_kp_set = set()

    subj_counts = {}
    real_cnt = 0
    mock_cnt = 0
    for q in questions:
        c = chap_map[q['chapter']]
        subj_counts[c['subject']] = subj_counts.get(c['subject'], 0) + 1
        if q['is_mock']:
            mock_cnt += 1
        else:
            real_cnt += 1

    # 左侧目录导航
    nav_items = ['<a class="op-nav-item lvl0" href="#contents">内容总览</a>']
    last_subj = None
    for c in chapters:
        if c['subject'] != last_subj:
            nav_items.append(
                f'<a class="op-nav-item lvl1" href="#sec-ch{c["num"]}">{esc(c["subject"])}</a>'
            )
            last_subj = c['subject']
        nav_items.append(
            f'<a class="op-nav-item lvl2" href="#sec-ch{c["num"]}">{c["num"]} {esc(c["title"])}（{c["count"]}）</a>'
        )

    # 顶部目录总览卡片（按马原 / 史纲 / 其他三栏）
    toc_by_subj = {'马原': [], '史纲': [], '其他': []}
    for c in chapters:
        toc_by_subj[c['subject']].append(c)

    toc_cols = []
    for subj in ('马原', '史纲', '其他'):
        cs = toc_by_subj[subj]
        total_s = sum(c['count'] for c in cs)
        lis = []
        for c in cs:
            lis.append(
                f'<li><a href="#sec-ch{c["num"]}" style="--ci:{c["ci"]}">'
                f'<span class="cn">{c["num"]}</span>'
                f'<span class="ct">{esc(c["title"])}</span>'
                f'<span class="cm">{c["count"]} 题</span></a></li>'
            )
        toc_cols.append(
            f'<div class="kp-toc-subj">'
            f'<h4><span>{subj}</span><small>{len(cs)} 章 · {total_s} 题</small></h4>'
            f'<ul class="kp-toc-list">{"".join(lis)}</ul>'
            f'</div>'
        )

    # 逐章渲染题目卡片 + 隐藏双版本解析库
    sec_html = []
    exp_items = []
    qs_by_chap = {c['num']: [] for c in chapters}
    for q in questions:
        qs_by_chap[q['chapter']].append(q)

    for c in chapters:
        cqs = qs_by_chap[c['num']]
        sb, si, cs_col, cb, ci = c['sb'], c['si'], c['cs'], c['cb'], c['ci']
        cards_parts = []
        last_kp = None
        for q in cqs:
            no = q['no']
            no3 = f'{no:03d}'
            if q['kp_group'] and q['kp_group'] != last_kp:
                last_kp = q['kp_group']
                kid = q.get('kp_id') or ''
                has_note = kid in yiyeye_cards
                if has_note and kid not in used_kp_set:
                    used_kp_set.add(kid)
                    used_kp_ids.append(kid)
                right_links = []
                if q.get('see_also'):
                    m_see = re.search(r'(\d{3})', q['see_also'])
                    if m_see:
                        target_no = m_see.group(1)
                        right_links.append(
                            f'<a class="kp-grp-see" href="#q{target_no}">{esc(q["see_also"])} →</a>'
                        )
                    else:
                        right_links.append(f'<span class="kp-grp-see">{esc(q["see_also"])}</span>')
                if kid:
                    right_links.append(
                        f'<a class="kp-grp-jump" href="/politics/yiyeye#{kid}" title="跳转知识点手册对应卡片">手册原文 ↗</a>'
                    )
                links_html = f'<span class="kp-grp-links">{"".join(right_links)}</span>' if right_links else ''
                if has_note:
                    cards_parts.append(
                        f'<div class="kp-grp-head" data-kpid="{kid}" style="--ci:{ci};--cs:{cs_col}">'
                        f'<div class="kp-grp-sum">'
                        f'<button type="button" class="kp-grp-toggle" aria-expanded="false">'
                        f'<span class="kp-grp-caret" aria-hidden="true">▸</span>'
                        f'<span class="kp-grp-name">{esc(q["kp_group"])}</span>'
                        f'<span class="kp-grp-hint"><span class="h-open">展开知识点</span><span class="h-close">收起知识点</span></span>'
                        f'</button>'
                        f'{links_html}</div>'
                        f'<div class="kp-note-body" hidden data-loaded="0"></div>'
                        f'</div>'
                    )
                else:
                    cards_parts.append(
                        f'<div class="kp-grp-head" style="--ci:{ci};--cs:{cs_col}">'
                        f'<div class="kp-grp-sum"><span class="kp-grp-name">{esc(q["kp_group"])}</span>{links_html}</div></div>'
                    )

            qtype_cn = '多选' if q['type'] == 'multi' else '单选'
            meta_right = []
            if q['source']:
                meta_right.append(f'<span class="ksrc">{esc(q["source"])}</span>')
            if q['is_mock']:
                meta_right.append('<span class="kmock">模拟</span>')
            if q['ts']:
                sec = ts_to_seconds(q['ts'])
                ms = sec * 1000
                bili_href = f'{BILI_URL}?t={sec}&start_progress={ms}'
                meta_right.append(
                    f'<a class="kts kts-link" href="{bili_href}" target="_blank" rel="noopener noreferrer" '
                    f'data-bvid="{BILI_BVID}" data-aid="{BILI_AID}" data-cid="{BILI_CID}" '
                    f'data-sec="{sec}" data-ts="{esc(q["ts"])}" data-qno="{no3}" '
                    f'title="点击播放 / 唤起 B 站 App 跳转 {esc(q["ts"])} 处讲解">▶ {esc(q["ts"])}</a>'
                )
            meta_right.append('<span class="qmark" aria-hidden="true"></span>')

            opts_html = []
            for o in q['options']:
                opts_html.append(
                    f'<button type="button" class="opt" data-k="{o["k"]}" aria-pressed="false">'
                    f'<span class="ok">{o["k"]}.</span><span class="ov">{esc(o["text"])}</span></button>'
                )

            search_blob = f'习题{no3} {no} {q["kp_group"]} {q["source"]} {q["stem"]} ' + ' '.join(o['text'] for o in q['options'])
            cards_parts.append(
                f'<article class="kcard qcard" id="q{no3}" data-no="{no}" data-ans="{q["ans"]}" '
                f'data-type="{q["type"]}" data-subj="{esc(c["subject"])}" '
                f'data-mock="{"1" if q["is_mock"] else "0"}" '
                f'data-search="{esc(search_blob)}" '
                f'style="--cs:{cs_col};--cb:{cb};--ci:{ci}">'
                f'<header class="khead">'
                f'<span class="kno">习题 {no3}</span>'
                f'<span class="ktag t-type">{qtype_cn}</span>'
                f'<span class="kmeta-right">{"".join(meta_right)}</span>'
                f'</header>'
                f'<div class="kbody">'
                f'<p class="qstem">{esc(q["stem"])}</p>'
                f'<div class="opts">{"".join(opts_html)}</div>'
                f'<div class="qbtns">'
                f'<button type="button" class="qsub" disabled>提交</button>'
                f'<button type="button" class="qredo" hidden>重做</button>'
                f'</div>'
                f'<div class="qres" hidden></div>'
                f'</div></article>'
            )

            # 隐藏双版本解析数据
            orig_html = render_paras(q['orig_exp'])
            if not orig_html:
                orig_html = '<p class="qexp-empty">原书本条仅标为「帽子题」，未附展开文字，请直接看下方补充精解。</p>'
            ai_html = render_paras(q['ai_exp'])
            exp_items.append(
                f'<article id="a{no3}" data-hat="{"1" if q["orig_is_hat"] else "0"}">'
                f'<div class="kbody-orig">{orig_html}</div>'
                f'<div class="kbody-ai">{ai_html}</div>'
                f'</article>'
            )

        sec_html.append(
            f'<section class="op-sec" id="sec-ch{c["num"]}" data-subj="{esc(c["subject"])}">'
            f'<h2 class="sec-banner" style="--sb:{sb};--si:{si}">'
            f'<span class="sb-en">CHAPTER {c["num"]} / {esc(c["subject"])} · 知识点 {esc(c["kp_range"])}</span>'
            f'<span class="sb-t">{c["num"]}　{esc(c["title"])}</span>'
            f'<span class="sb-n">{esc(c["stats"])} · 共 {c["count"]} 题</span>'
            f'</h2>'
            f'<div class="card-grid">{"".join(cards_parts)}</div>'
            f'</section>'
        )

    kp_tpls = []
    for kid in used_kp_ids:
        ktitle, kbody = yiyeye_cards[kid]
        knum = kid[1:]
        kp_tpls.append(
            f'<template id="kp-tpl-{kid}">'
            f'<div class="kp-note-cap"><span class="kp-note-tag">知识点 {knum}</span>'
            f'<strong class="kp-note-title">{ktitle}</strong></div>'
            f'<div class="kp-note-content">{kbody}</div>'
            f'</template>'
        )

    html = f'''<!doctype html>
<html lang="zh-CN" data-view="pol">
<head>
<meta charset="utf-8">
<link rel="icon" type="image/png" sizes="32x32" href="/img/icons/f/politics-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/img/icons/f/politics-16.png">
<link rel="apple-touch-icon" href="/img/icons/apple-touch-icon.png">
<title>27 考研政治一页纸 · 知识点题目习题册（347 题） · 考研资料总库</title>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="27 考研政治一页纸知识点题目习题册（课上讲过的 347 题）：15 章原版配色卡片流，在线作答自动判分，每题附原书配套解析与逐项补充精解，支持云同步。">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&family=Noto+Serif+SC:wght@600;700&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
<link rel="stylesheet" href="/site.css?v=20261208a">
<link rel="stylesheet" href="/exam/shell.css?v=20261205a">
<link rel="stylesheet" href="/politics/politics.css?v={VER}">
<link rel="stylesheet" href="/library/note.css?v=20261208a">
<link rel="stylesheet" href="/library/政治/sheet.css?v=20261208a">
<link rel="stylesheet" href="/library/政治/kp347.css?v={VER}">
<script src="/countdown.js?v={VER}" defer></script>
<script id="ky-theme-init">(function(){{try{{var t=localStorage.getItem('kaoyan.theme.v1'),f=localStorage.getItem('kaoyan.fontsize.v1'),r=document.documentElement;if(t&&t!=='classic'){{r.setAttribute('data-style',t);r.setAttribute('data-theme',(t==='glass'||t==='sage'||t==='eink')?'light':'dark');}}if(f&&f!=='md')r.setAttribute('data-fontsize',f);}}catch(e){{}}}})();</script>
<link rel="stylesheet" href="/theme.css?v=20261208a">
</head>
<body class="note-page op-page kp347-page" data-ans-key="kp347">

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
<div class="pbar"><div class="pbar-in"><div class="pmods" aria-label="板块"></div><div class="pbar-years"><div class="pyears"></div></div></div></div>

<div class="op-wrap"><div class="op-layout">
<aside class="op-side" id="opSide">
  <button class="op-side-btn" id="opSideBtn" type="button" aria-expanded="false" aria-controls="opSideNav">目录 ▾</button>
  <div class="op-side-in">
    <div class="op-side-h"><p class="op-side-t">目录</p><button class="op-side-hide" type="button" aria-label="隐藏目录" title="隐藏目录">✕</button></div>
    <nav class="op-side-nav" id="opSideNav">{"".join(nav_items)}</nav>
  </div>
</aside>

<div class="op-main">
  <header class="op-head">
    <nav class="crumbs"><a href="/politics/">考研政治</a> <span class="sep">/</span> <span>知识点习题（347 题）</span></nav>
    <h1>27 考研政治一页纸 · 知识点题目习题册</h1>
    <p class="op-sub">澄潇宇一页纸课上精讲 347 题（真题 {real_cnt} · 模拟 {mock_cnt}）· 保留原书 15 章配色，一道题一张卡片；点「提交」先展原书配套解析，紧接展示逐项补充精解，作答自动保存并支持云同步</p>
    <div class="op-actions">
      <a class="op-btn solid" href="/pdfs/politics/27-kp347.pdf" target="_blank" rel="noopener">打开原版 PDF ↗</a>
      <a class="op-btn" href="https://www.bilibili.com/video/BV1Vkk9zaEjG/" target="_blank" rel="noopener noreferrer">B 站配套精讲视频 ↗</a>
      <a class="op-btn" href="/pdfs/politics/27-kp347.pdf" download>下载 PDF</a>
      <a class="op-btn" href="/politics/yiyeye">对照知识点手册</a>
      <a class="op-btn" href="/politics/jieti">解题方法手册</a>
      <a class="op-btn" href="/politics/chao-cailiao">抄材料讲义</a>
    </div>
  </header>

  <section class="op-toc" id="contents">
    <h2 class="toc-title"><span class="toc-en">CONTENTS</span> / 目录</h2>
    <h3 class="toc-main">知识点题目习题册 · 347 题</h3>
    <p class="toc-lead">按《知识点手册》001–100 知识点顺序编排，每组题上方均内嵌对应知识点原文（默认折叠，点标题条即可展开对照复习）；提交后同时展示「原书配套解析」（含原书帽子题与口诀标注）与「补充精解」（补全每个选项正误与概念辨析）。</p>
    <div class="kp-toc-grid">{"".join(toc_cols)}</div>
  </section>

  <div class="kp-bar" id="kpFilterBar" role="region" aria-label="筛选与检索习题">
    <div class="kp-chips" role="group" aria-label="筛选条件">
      <button type="button" class="kp-chip on" data-f="all" aria-pressed="true">全部 {len(questions)}</button>
      <button type="button" class="kp-chip" data-f="马原" aria-pressed="false">马原 {subj_counts.get("马原", 0)}</button>
      <button type="button" class="kp-chip" data-f="史纲" aria-pressed="false">史纲 {subj_counts.get("史纲", 0)}</button>
      <button type="button" class="kp-chip" data-f="其他" aria-pressed="false">其他 {subj_counts.get("其他", 0)}</button>
      <button type="button" class="kp-chip" data-f="real" aria-pressed="false">仅真题 {real_cnt}</button>
      <button type="button" class="kp-chip" data-f="mock" aria-pressed="false">仅模拟 {mock_cnt}</button>
      <button type="button" class="kp-chip" data-f="todo" aria-pressed="false">仅未做</button>
      <button type="button" class="kp-chip" data-f="wrong" aria-pressed="false">仅错题</button>
    </div>
    <div class="kp-search-wrap">
      <input type="search" id="kpSearch" class="kp-search" placeholder="搜索题号 / 知识点 / 关键词…" aria-label="搜索习题">
      <span class="kp-count" id="kpCount">{len(questions)} / {len(questions)} 题</span>
    </div>
  </div>

  {"".join(sec_html)}

  <div class="xstore" aria-hidden="true">{"".join(exp_items)}</div>
  <div class="kpstore" aria-hidden="true">{"".join(kp_tpls)}</div>

  <footer class="op-foot">
    <p>原题、答案、章节配色与「原书配套解析」取自《27 考研政治一页纸 · 知识点题目习题册（课上讲过的 347 题）》；「补充精解」为便于复习额外整理的逐项辨析，仅供备考查阅。</p>
    <p><a href="/pdfs/politics/27-kp347.pdf" target="_blank" rel="noopener">原版 PDF</a> · <a href="/politics/yiyeye">知识点手册</a> · <a href="/politics/jieti">解题方法手册</a> · <a href="/politics/">政治真题</a></p>
  </footer>
</div>
</div></div>

<script src="/library/政治/sheet.js?v={VER}"></script>
<script src="/library/政治/readpos.js?v={VER}"></script>
<script src="/library/政治/pet.js?v=20261128b" defer></script>
</body>
</html>
'''

    OUT_PATH.write_text(html, encoding='utf-8')
    print(f'✅ 生成 {OUT_PATH} ({len(html.encode("utf-8")) // 1024} KB), {len(chapters)} 章, {len(questions)} 题')


if __name__ == '__main__':
    main()
