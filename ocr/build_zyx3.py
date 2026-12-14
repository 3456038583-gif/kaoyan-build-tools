#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Dedicated assembler & polisher for 2027 周洋鑫考研数学终极预测 3 套卷
(zyx3s1-1..3, zyx3s2-2..3, zyx3s3-1..3 -> 8 sets / 176 Qs).

Reads MinerU markdown from out/mineru/zyx3-raw/{s1-paper,s1-sol,s2-all,s3-paper,s3-sol}/full.md,
splits per-set PDFs into kaoyan-hub/pdfs/mock/, copies stem & solution figures into both
kaoyan-hub/figs/mock/ and kaoyan-math-standalone/figs/mock/, writes out/papers/zyx3s*.json,
and updates papers.json.
"""
import glob
import html as html_lib
import json
import os
import re
import shutil
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import baidu_ocr as B
import mineru_ocr as M

RAW_ROOT = os.path.join(HERE, 'out', 'mineru', 'zyx3-raw')
OUT_PAPERS = os.path.join(HERE, 'out', 'papers')
HUB_FIGS = '/Users/feikntn111/File_no_iCloud/kaoyan-website/kaoyan-hub/figs/mock'
MATH_FIGS = '/Users/feikntn111/File_no_iCloud/kaoyan-website/kaoyan-math-standalone/figs/mock'
HUB_PDFS = '/Users/feikntn111/File_no_iCloud/kaoyan-website/kaoyan-hub/pdfs/mock'
SRC_ROOT = '/Users/feikntn111/Desktop/考研数学资料/27周洋鑫3套卷'

# Exact 1-based page slices verified from MinerU content_list.json
PDF_SPLITS = [
    # Math I
    ('zyx3s1-1', 'paper', f'{SRC_ROOT}/数一/扫描件/周洋鑫3套卷-数一-试题.pdf', [3, 4, 5, 6, 7, 8]),
    ('zyx3s1-2', 'paper', f'{SRC_ROOT}/数一/扫描件/周洋鑫3套卷-数一-试题.pdf', [9, 10, 11, 12, 13]),
    ('zyx3s1-3', 'paper', f'{SRC_ROOT}/数一/扫描件/周洋鑫3套卷-数一-试题.pdf', [14, 15, 16, 17, 18]),
    ('zyx3s1-1', 'sol',   f'{SRC_ROOT}/数一/扫描件/周洋鑫3套卷-数一-答案.pdf', list(range(4, 19))),
    ('zyx3s1-2', 'sol',   f'{SRC_ROOT}/数一/扫描件/周洋鑫3套卷-数一-答案.pdf', list(range(19, 33))),
    ('zyx3s1-3', 'sol',   f'{SRC_ROOT}/数一/扫描件/周洋鑫3套卷-数一-答案.pdf', list(range(33, 48))),
    # Math II (only sets 2 & 3 paper scanned, no answer PDF)
    ('zyx3s2-2', 'paper', f'{SRC_ROOT}/数二/扫描件/周洋鑫3套卷 数二.pdf', [1, 2, 3, 4, 5]),
    ('zyx3s2-3', 'paper', f'{SRC_ROOT}/数二/扫描件/周洋鑫3套卷 数二.pdf', [6, 7, 8, 9, 10]),
    # Math III (pages 2-3 in s3-paper are duplicate scan of 4-5; skip 2-3)
    ('zyx3s3-1', 'paper', f'{SRC_ROOT}/数三/扫描件/周洋鑫3套卷-数三-试题扫描件.pdf', [1, 4, 5, 6, 7, 8]),
    ('zyx3s3-2', 'paper', f'{SRC_ROOT}/数三/扫描件/周洋鑫3套卷-数三-试题扫描件.pdf', [9, 10, 11, 12, 13]),
    ('zyx3s3-3', 'paper', f'{SRC_ROOT}/数三/扫描件/周洋鑫3套卷-数三-试题扫描件.pdf', [14, 15, 16, 17, 18]),
    ('zyx3s3-1', 'sol',   f'{SRC_ROOT}/数三/扫描件/周洋鑫3套卷-数三-答案扫描件.pdf', list(range(3, 18))),
    ('zyx3s3-2', 'sol',   f'{SRC_ROOT}/数三/扫描件/周洋鑫3套卷-数三-答案扫描件.pdf', list(range(18, 32))),
    ('zyx3s3-3', 'sol',   f'{SRC_ROOT}/数三/扫描件/周洋鑫3套卷-数三-答案扫描件.pdf', list(range(32, 47))),
]

MANIFEST_ENTRIES = [
    ('zyx3s1-1', 3601, 1, '卷一', '周洋鑫三套卷（数一）· 卷一', '2027 周洋鑫考研数学终极预测3套卷（数一）', True),
    ('zyx3s1-2', 3602, 1, '卷二', '周洋鑫三套卷（数一）· 卷二', '2027 周洋鑫考研数学终极预测3套卷（数一）', True),
    ('zyx3s1-3', 3603, 1, '卷三', '周洋鑫三套卷（数一）· 卷三', '2027 周洋鑫考研数学终极预测3套卷（数一）', True),
    ('zyx3s2-2', 3612, 2, '卷二', '周洋鑫三套卷（数二）· 卷二', '2027 周洋鑫考研数学终极预测3套卷（数二）', False),
    ('zyx3s2-3', 3613, 2, '卷三', '周洋鑫三套卷（数二）· 卷三', '2027 周洋鑫考研数学终极预测3套卷（数二）', False),
    ('zyx3s3-1', 3621, 3, '卷一', '周洋鑫三套卷（数三）· 卷一', '2027 周洋鑫考研数学终极预测3套卷（数三）', True),
    ('zyx3s3-2', 3622, 3, '卷二', '周洋鑫三套卷（数三）· 卷二', '2027 周洋鑫考研数学终极预测3套卷（数三）', True),
    ('zyx3s3-3', 3623, 3, '卷三', '周洋鑫三套卷（数三）· 卷三', '2027 周洋鑫考研数学终极预测3套卷（数三）', True),
]


def split_pdfs():
    """Split raw PDFs into per-set PDFs in kaoyan-hub/pdfs/mock/ using macOS PDFKit."""
    os.makedirs(HUB_PDFS, exist_ok=True)
    jobs = []
    for pid, kind, src, pages in PDF_SPLITS:
        dst = os.path.join(HUB_PDFS, f'{pid}-{kind}.pdf')
        if os.path.exists(dst) and os.path.getsize(dst) > 10000:
            continue
        jobs.append({'src': src, 'dst': dst, 'pages': pages})
    if not jobs:
        print('Per-set PDFs already exist.')
        return
    swift_code = r'''
import Foundation
import PDFKit

let data = FileManager.default.contents(atPath: CommandLine.arguments[1])!
let jobs = try! JSONSerialization.jsonObject(with: data) as! [[String: Any]]
var cache: [String: PDFDocument] = [:]
for j in jobs {
    let src = j["src"] as! String
    let dst = j["dst"] as! String
    let pages = j["pages"] as! [Int]
    let doc = cache[src] ?? PDFDocument(url: URL(fileURLWithPath: src))!
    cache[src] = doc
    let out = PDFDocument()
    for p in pages {
        if let page = doc.page(at: p - 1) {
            out.insert(page, at: out.pageCount)
        }
    }
    out.write(to: URL(fileURLWithPath: dst))
    print("Wrote \(dst) (\(out.pageCount) pages)")
}
'''
    tmp_json = '/tmp/zyx3_split_jobs.json'
    tmp_swift = '/tmp/zyx3_split.swift'
    with open(tmp_json, 'w', encoding='utf-8') as f:
        json.dump(jobs, f, ensure_ascii=False)
    with open(tmp_swift, 'w', encoding='utf-8') as f:
        f.write(swift_code)
    subprocess.run(['swift', tmp_swift, tmp_json], check=True)
    os.remove(tmp_json)
    os.remove(tmp_swift)


def slice_raw_md_by_sets(raw_md, is_sol=False, raw_key=''):
    """Slice a multi-set MinerU full.md into {set_num: md_chunk}."""
    # For s3-paper, remove duplicate pages 2-3 (first occurrence of 一、选择题 before second 一、选择题 in Set 1)
    if raw_key == 's3-paper':
        matches = list(re.finditer(r'^##\s*一、选择题', raw_md, re.M))
        if len(matches) >= 4:
            # Drop between matches[0] and matches[1]
            raw_md = raw_md[:matches[0].start()] + raw_md[matches[1].start():]

    # Match set headings
    if is_sol:
        pat = re.compile(r'^#\s*2027\s*年全国硕士研究生招生考试\s*考研数学终极预测\s*3\s*套卷\s*[\(（]([一二三])[\)）]\s*参考答案', re.M)
    else:
        pat = re.compile(r'^#\s*(?:2027\s*年全国硕士研究生招生考试\s*)?考研数学终极预测\s*3\s*套卷\s*[\(（]([一二三])[\)）]', re.M)

    cn_map = {'一': 1, '二': 2, '三': 3}
    hits = [(m.start(), cn_map[m.group(1)]) for m in pat.finditer(raw_md)]
    chunks = {}
    for idx, (pos, snum) in enumerate(hits):
        end = hits[idx + 1][0] if idx + 1 < len(hits) else len(raw_md)
        chunk = raw_md[pos:end]
        # Strip trailing ad/back-cover content after Q22
        if not is_sol:
            m_ad = re.search(r'\n(?:01\s*成绩概况|##\s*①\s*成绩概况)', chunk)
            if m_ad:
                chunk = chunk[:m_ad.start()]
        chunks[snum] = chunk.strip()
    return chunks


def patch_paper_chunk(pid, md):
    """Fix known OCR quirks in paper markdown."""
    # Fix OCR glitch in s1-3 Q3 & s2-3 Q6: option B had = instead of \neq
    if pid in ('zyx3s1-3', 'zyx3s2-3'):
        md = md.replace(
            'B. $\\left.\\frac{\\partial f}{\\partial x}\\right|_{(0,0)}=\\left.\\frac{\\partial f}{\\partial y}\\right|_{(0,0)}$ ，且 $\\left.\\frac{\\partial^{2}f}{\\partial y\\partial x}\\right|_{(0,0)}=\\left.\\frac{\\partial^{2}f}{\\partial x\\partial y}\\right|_{(0,0)}.$',
            'B. $\\left.\\frac{\\partial f}{\\partial x}\\right|_{(0,0)}=\\left.\\frac{\\partial f}{\\partial y}\\right|_{(0,0)}$ ，且 $\\left.\\frac{\\partial^{2}f}{\\partial y\\partial x}\\right|_{(0,0)}\\neq\\left.\\frac{\\partial^{2}f}{\\partial x\\partial y}\\right|_{(0,0)}.$'
        )
    # Fix upside-down header artifact in s3-1 Q20 & stray bleed-through / footer
    if pid == 'zyx3s3-1':
        md = md.replace('## (代 SI 令部题本)\n', '')
    if pid == 'zyx3s3-3':
        md = re.sub(r'\n*\$\$\s*\\frac\s*\{e\}\{e\}\s*\$\$\n*', '\n', md)
    if pid == 'zyx3s2-2':
        md = md.replace('2027 年全国硕士研究生招生考试', '')
    # Fix minor OCR typo 一1倍 -> -1倍 in s2-2 Q9
    if pid == 'zyx3s2-2':
        md = md.replace('第1行的一1倍', '第1行的 $-1$ 倍')
    # Wrap plain-text math options consistently
    md = md.replace('A. y = 2x - 2.', 'A. $y = 2x - 2$.')
    md = md.replace('A.y = 2x - 2.', 'A. $y = 2x - 2$.')
    md = md.replace('C. p < 0, q > 0.', 'C. $p < 0, q > 0$.')
    md = md.replace('D. p > 0, q > 0.', 'D. $p > 0, q > 0$.')
    # Fix Greek alpha typo in s1-3 Q6 / s2-3 Q9
    md = md.replace('(-α_{2}, α_{1} + α_{3}, 2α_{1} + 2α_{3})', r'(-\alpha_{2}, \alpha_{1} + \alpha_{3}, 2\alpha_{1} + 2\alpha_{3})')
    md = md.replace('(\\alpha_{1} + \\alpha_{3}, -α_{2}, 2α_{1} - α_{3})', r'(\alpha_{1} + \alpha_{3}, -\alpha_{2}, 2\alpha_{1} - \alpha_{3})')
    md = md.replace('(\\alpha_{1} + \\alpha_{3}, -\\alpha_{2}, 2α_{1} - \\alpha_{3})', r'(\alpha_{1} + \alpha_{3}, -\alpha_{2}, 2\alpha_{1} - \alpha_{3})')
    md = md.replace('(-α_{2}, α_{1} + α_{3}, 2α_{1} - α_{3})', r'(-\alpha_{2}, \alpha_{1} + \alpha_{3}, 2\alpha_{1} - \alpha_{3})')
    md = md.replace('(-α_{2}, α_{1} + α_{2}, 2α_{1} - α_{3})', r'(-\alpha_{2}, \alpha_{1} + \alpha_{2}, 2\alpha_{1} - \alpha_{3})')
    # Fix (-∞,1)∪(4,+∞) etc.
    md = md.replace('$(-∞,1)∪(4,+∞)$', r'$(-\infty,1)\cup(4,+\infty)$')
    md = md.replace('B.(1,2)∪(2,4).', r'B. $(1,2)\cup(2,4)$.')
    md = md.replace('D.(1,3)∪(3,4).', r'D. $(1,3)\cup(3,4)$.')
    md = md.replace('D. $(1,3)∪(3,4)$ .', r'D. $(1,3)\cup(3,4)$.')
    md = md.replace('A.(1,4).', r'A. $(1,4)$.')
    # Strip cover/instructions table before 一、选择题
    m_start = re.search(r'^##\s*一、选择题', md, re.M)
    if m_start:
        md = md[m_start.start():]
    return md


def copy_fig(src_dir, rel_img, pid, qn, kind_tag):
    src = os.path.join(src_dir, rel_img.lstrip('./'))
    if not os.path.exists(src):
        return ''
    ext = os.path.splitext(rel_img)[1] or '.jpg'
    if kind_tag == 'stem':
        fname = f'{pid}-q{qn}{ext}'
    else:
        h8 = os.path.splitext(os.path.basename(rel_img))[0][:8]
        fname = f'{pid}-q{qn}-sol-{h8}{ext}'
    os.makedirs(HUB_FIGS, exist_ok=True)
    os.makedirs(MATH_FIGS, exist_ok=True)
    shutil.copyfile(src, os.path.join(HUB_FIGS, fname))
    shutil.copyfile(src, os.path.join(MATH_FIGS, fname))
    return f'<fig>figs/mock/{fname}</fig>'


def parse_paper_questions(pid, md, raw_dir):
    """Parse 22 questions from a single-set paper markdown."""
    # Preserve stem images by converting them to <fig>...</fig> BEFORE splitting
    # First split into 1..22 blocks carefully
    lines = md.splitlines()
    blocks = {}
    cur_n = None
    cur_lines = []
    expected = 1
    sec = 1  # 1=choice, 2=fill, 3=essay
    for ln in lines:
        s = ln.strip()
        if re.match(r'^#+\s*一、选择题', s):
            sec = 1
            continue
        if re.match(r'^#+\s*二、填空题', s):
            sec = 2
            continue
        if re.match(r'^#+\s*三、解答题', s):
            sec = 3
            continue
        m = re.match(r'^(?:#+\s*)?(\d{1,2})\s*[\.．]\s*(.*)$', s)
        if m:
            cand = int(m.group(1))
            # Guard against sub-question numbers like (1)/(2) or stray numbers
            valid = False
            if sec == 1 and 1 <= cand <= 10 and cand == expected:
                valid = True
            elif sec == 2 and 11 <= cand <= 16 and cand == expected:
                valid = True
            elif sec == 3 and 17 <= cand <= 22 and cand == expected:
                valid = True
            if valid:
                if cur_n is not None:
                    blocks[cur_n] = '\n'.join(cur_lines).strip()
                cur_n = cand
                expected = cand + 1
                cur_lines = [m.group(2).strip()]
                continue
        if cur_n is not None:
            cur_lines.append(ln)
    if cur_n is not None:
        blocks[cur_n] = '\n'.join(cur_lines).strip()

    qs = []
    for n in range(1, 23):
        raw = blocks.get(n, '')
        # Strip leading （本题满分 XX 分）
        raw = re.sub(r'^[（(]\s*本题满分\s*\d+\s*分\s*[）)]\s*', '', raw).strip()
        # Resolve any stem images
        def repl_stem_img(m):
            tag = copy_fig(raw_dir, m.group(1).strip(), pid, n, 'stem')
            return f'\n{tag}\n' if tag else ''
        raw = re.sub(r'!\[[^\]]*\]\(([^)]+)\)', repl_stem_img, raw)

        # Clean HTML / markdown headings
        raw = re.sub(r'^\s*#{1,6}\s*', '', raw, flags=re.M)
        raw = re.sub(r'\n*\$\$\s*\n([\s\S]*?)\n\s*\$\$\n*', lambda m: '\n$$' + m.group(1).strip() + '$$\n', raw)
        raw = re.sub(r'\n{3,}', '\n\n', raw).strip()

        if n <= 10:
            # Extract options A., B., C., D.
            # Find A. / B. / C. / D. markers (allow preceding space, newline, $, punctuation, or Chinese)
            # Use careful splitting on A. B. C. D.
            # Protect image tags temporarily
            fig_tags = re.findall(r'<fig>[^<]+</fig>', raw)
            raw_nofig = re.sub(r'\s*<fig>[^<]+</fig>\s*', ' ', raw).strip()

            # Locate A., B., C., D. in order
            m_opts = re.search(
                r'(?:^|[\s$。．.？?，,）)=：:\u4e00-\u9fff])A\s*[\.．]\s*([\s\S]*?)'
                r'(?:^|[\s$。．.，,）)])B\s*[\.．]\s*([\s\S]*?)'
                r'(?:^|[\s$。．.，,）)])C\s*[\.．]\s*([\s\S]*?)'
                r'(?:^|[\s$。．.，,）)])D\s*[\.．]\s*([\s\S]*)$',
                raw_nofig
            )
            if m_opts:
                # Find exact start of 'A.'
                a_start = m_opts.start()
                a_sub = raw_nofig[a_start:]
                a_idx = a_sub.find('A')
                stem = raw_nofig[:a_start + a_idx].strip()
                opts = [m_opts.group(i).strip() for i in range(1, 5)]
                # Clean trailing period on options if isolated
                opts = [re.sub(r'\s+', ' ', o).strip() for o in opts]
            else:
                stem = raw_nofig
                opts = []
            # Clean stem blank/parens
            stem = re.sub(r'\s+', ' ', stem).strip()
            if fig_tags:
                stem = stem + '\n' + '\n'.join(fig_tags)
            qs.append({'n': n, 'stem': stem, 'options': opts})
        else:
            # Fill-in or essay: ensure all blanks are valid KaTeX math ($\underline{\qquad\quad}$)
            stem = raw
            # If \_\_\_\_ or ____ or \_ is already inside $...$, replace directly without adding extra $
            stem = re.sub(r'=\s*(?:\\_){1,}\s*\$', r'= \\underline{\\qquad\\quad}$', stem)
            stem = re.sub(r'=\s*_{3,}\s*\$', r'= \\underline{\\qquad\\quad}$', stem)
            # Replace raw markdown blanks \_\_\_\_ or ____ outside math with $\underline{\qquad\quad}$
            stem = stem.replace('\\_\\_\\_\\_', r'$\underline{\qquad\quad}$')
            stem = re.sub(r'(?:\\_){2,}|_{3,}', r'$\\underline{\\qquad\\quad}$', stem)
            stem = re.sub(r'=\s*\\_\s*([.。．]?)$', r'= $\\underline{\\qquad\\quad}$\1', stem)
            # Fix un-mathed 'a = $\underline{\qquad\quad}$' -> '$a = \underline{\qquad\quad}$'
            stem = re.sub(r'(?:^|\n)\s*([a-zA-Z])\s*=\s*\$\\underline\{\\qquad\\quad\}\$', r' $\1 = \\underline{\\qquad\\quad}$', stem)
            # Merge adjacent '$... =$' + ' $\underline{\qquad\quad}$' -> '$... = \underline{\qquad\quad}$'
            stem = re.sub(r'=\s*\$\s*\$\\underline\{\\qquad\\quad\}\$', r'= \\underline{\\qquad\\quad}$', stem)
            # If a fill-in question (11..16) still ends with bare '= $' (or '= $ .'), insert \underline{\qquad\quad}
            if 11 <= n <= 16 and r'\underline' not in stem:
                stem = re.sub(r'=\s*\$\s*([.。．]?)$', r'= \\underline{\\qquad\\quad}$\1', stem)
                if r'\underline' not in stem:
                    stem = re.sub(r'([.。．]?)$', r' $\\underline{\\qquad\\quad}$\1', stem)
            qs.append({'n': n, 'stem': stem.strip(), 'options': None})
    return qs


def split_sol_blocks(md):
    """Split a single-set solution markdown into {1..22: block_text}."""
    lines = md.splitlines()
    blocks = {}
    cur_n = None
    cur_lines = []
    expected = 1
    sec = 1
    for ln in lines:
        s = ln.strip()
        if re.match(r'^#+\s*一、选择题', s):
            sec = 1
            continue
        if re.match(r'^#+\s*二、填空题', s):
            sec = 2
            continue
        if re.match(r'^#+\s*三、解答题', s):
            sec = 3
            continue
        # Match question starts like: 1. 【答案】... or ## 6. 【答案】... or ## 17. 【考点】... or 17. 【解析】...
        m = re.match(r'^(?:#+\s*)?(\d{1,2})\s*[\.．]\s*(.*)$', s)
        if m:
            cand = int(m.group(1))
            rest = m.group(2).strip()
            is_q_start = False
            if cand == expected and (
                '【答案】' in rest or '【考点】' in rest or '【解析】' in rest or '【证明】' in rest
                or (sec == 3 and (rest == '' or rest.startswith('（') or rest.startswith('(') or rest.startswith('解') or rest.startswith('证')))
            ):
                is_q_start = True
            # Also handle rare case where MinerU put 【答案】 on the next line after "## 17."
            if not is_q_start and cand == expected and re.match(r'^#+\s*\d{1,2}\s*[\.．]?\s*$', s):
                is_q_start = True
            if is_q_start:
                if cur_n is not None:
                    blocks[cur_n] = '\n'.join(cur_lines).strip()
                cur_n = cand
                expected = cand + 1
                cur_lines = [rest] if rest else []
                continue
        if cur_n is not None:
            cur_lines.append(ln)
    if cur_n is not None:
        blocks[cur_n] = '\n'.join(cur_lines).strip()
    return blocks


def html_table_to_tbl(m):
    """Convert MinerU HTML <table>...</table> into site <tbl>...</tbl> syntax."""
    tbl_html = html_lib.unescape(m.group(0))
    rows = []
    for tr in re.findall(r'<tr[^>]*>([\s\S]*?)</tr>', tbl_html, re.I):
        cells = re.findall(r'<t[dh][^>]*>([\s\S]*?)</t[dh]>', tr, re.I)
        cleaned = []
        for c in cells:
            c = re.sub(r'<[^>]+>', '', c).strip()
            c = c.replace('∞', r'\infty')
            # Wrap pure math-like cells (intervals, signs, variable headers, f''(x)) in $...$ if not already
            if c and '$' not in c and not re.search(r'[\u4e00-\u9fff]', c):
                c = f'${c}$'
            cleaned.append(c.replace('|', r'\|').replace(';', r'\;'))
        if any(cleaned):
            rows.append('|'.join(cleaned))
    if not rows:
        return ''
    return '\n<tbl>' + ';'.join(rows) + '</tbl>\n'


def clean_sol_body(text, pid, n, raw_dir):
    def repl_img(m):
        tag = copy_fig(raw_dir, m.group(1).strip(), pid, n, 'sol')
        return f'\n{tag}\n' if tag else ''
    text = re.sub(r'!\[[^\]]*\]\(([^)]+)\)', repl_img, text)
    # Convert HTML tables to <tbl>...</tbl> BEFORE stripping other HTML tags
    text = re.sub(r'<table[\s\S]*?</table>', html_table_to_tbl, text, flags=re.I)
    text = html_lib.unescape(text)
    out_lines = []
    for ln in text.splitlines():
        ln = re.sub(r'^\s*#{1,6}\s*', '', ln)
        ln = re.sub(r'\*\*([^*]+)\*\*', r'\1', ln)
        ln = ln.replace('<br>', ' ').replace('<br/>', ' ')
        # Keep <fig> and <tbl> tags; strip only genuine HTML tags (not math inequalities)
        ln = re.sub(r'</?(?:div|span|p|sup|sub|table|tr|td|th|thead|tbody|center|font|small|u)(?:\s[^<>]*)?/?>', '', ln, flags=re.I)
        # Drop known reverse-page bleed-through lines in s3-2 Q12 etc.
        if ln.strip() in ('面从', '景干', '次因', '解答题', '[1]', '[Unreadable]', '题答案：', '图2-10', r'$$\frac {8}{4} = 0$$'):
            continue
        out_lines.append(ln.rstrip())
    text = '\n'.join(out_lines)
    # Fix escaped subscripts outside math: x=P\_{1}z -> $x = P_1 z$
    text = text.replace(r'x=P\_{1}z', r'$x = P_1 z$').replace(r'y=P\_{2}z', r'$y = P_2 z$')
    # Fix minor OCR typos & bare Chinese in math
    text = text.replace('己 $D = ', '记 $D = ')
    text = text.replace(r'\mathrm{原式}', r'\text{原式}')
    text = re.sub(r'(?<!\\text\{)(?<!\\text \{)(其他\.?)', lambda m: m.group(1), text)
    text = re.sub(r'(&\s*(?:\\quad\s*)?)其他(\.?)', r'\1\\text{其他}\2', text)
    text = re.sub(r'\n*\$\$\s*\n([\s\S]*?)\n\s*\$\$\n*', lambda m: '\n$$' + m.group(1).strip() + '$$\n', text)
    text = re.sub(r'\n{3,}', '\n\n', text).strip()
    return text


def shorten_topic(kp_text):
    """Turn '本题考查斜渐近线的求法以及函数极限计算.' into a clean, non-truncated topic tag."""
    s = kp_text.strip()
    s = re.sub(r'^本题考查', '', s)
    s = re.sub(r'[。．.]$', '', s)
    parts = [p.strip() for p in re.split(r'[，,；;。、]|以及|和|与|及', s) if p.strip()]
    t = parts[0] if parts else s
    if len(t) <= 3 and len(parts) > 1:
        t = parts[0] + '与' + parts[1]
    t = re.sub(r'的(?:求法|计算|判定|判断|概念|性质|应用|求解|分类|意义|关系|条件|证明|定义|问题)$', '', t).strip()
    t = re.sub(r'(?:问题|的求|的计)$', '', t).strip()
    # Keep complete phrases instead of chopping mid-word
    if len(t) > 14:
        t = re.sub(r'^利用|^求|^根据', '', t).strip()
        if len(t) > 14 and '的' in t:
            cand = t.split('的', 1)[1].strip()
            if len(cand) >= 4:
                t = cand
    t = re.sub(r'[、，,的之与和及]$', '', t).strip()
    return t or '综合题'


def parse_sol_block(pid, n, raw, raw_dir):
    # Extract 【考点】
    topic = ''
    m_kp = re.search(r'(?:#+\s*)?【考点】\s*([^\n【]+)', raw)
    if m_kp:
        topic = shorten_topic(m_kp.group(1))

    # Extract 【答案】
    ans = ''
    m_ans = re.search(r'【答案】\s*([^\n【]+)', raw)
    if m_ans:
        ans = m_ans.group(1).strip()
    if n <= 10:
        m_ch = re.search(r'([A-D])', ans)
        ans = m_ch.group(1) if m_ch else ''
    elif n <= 16:
        ans = re.sub(r'^应填\s*', '', ans).strip()
        ans = re.sub(r'[。．.]$', '', ans).strip()
        ans = re.sub(r'[。．.]\$$', '$', ans).strip()
    else:
        ans = '见解析'

    # Body: keep everything from 【解析】 or 【证明】 (or full block minus 【答案】/【考点】)
    m_body = re.search(r'(?:【解析】|【证明】|【解】)\s*', raw)
    if m_body:
        body = raw[m_body.end():].strip()
    else:
        body = re.sub(r'(?:#+\s*)?【(?:答案|考点)】[^\n]*\n?', '', raw).strip()

    analysis = clean_sol_body(body, pid, n, raw_dir)
    if m_kp:
        kp_clean = m_kp.group(1).strip()
        analysis = f'【考点】{kp_clean}\n\n{analysis}'
    return ans, analysis, topic


def default_level(n):
    if n in (1, 2, 4, 8, 11, 12, 16, 17):
        return '常规'
    if n in (19, 20, 21, 22):
        return '中档'
    return '中档'


def norm_key(stem):
    """Normalize a question stem for cross-subject matching (Math II/III <- Math I)."""
    s = re.sub(r'\s+', '', stem or '')
    s = re.sub(r'\\(?:mathrm|mathbf|boldsymbol|pmb|left|right|displaystyle|quad|qquad|underline|,|;|\s)', '', s)
    s = re.sub(r'[{}$]', '', s)
    s = s.replace('，', ',').replace('。', '.').replace('．', '.').replace('（', '(').replace('）', ')')
    return s[:60]


def update_manifest():
    mpath = os.path.join(HERE, 'papers.json')
    manifest = json.load(open(mpath, encoding='utf-8'))
    existing_ids = {e['id'] for e in manifest['papers']}
    page_map = {}
    for pid, kind, src, pages in PDF_SPLITS:
        page_map[(pid, kind)] = (src, pages)

    added = 0
    for pid, year, subj, short, name, source, has_sol in MANIFEST_ENTRIES:
        if pid in existing_ids:
            continue
        p_src, p_pages = page_map[(pid, 'paper')]
        s_src, s_pages = page_map.get((pid, 'sol'), ('', []))
        entry = {
            'id': pid,
            'year': year,
            'subject': subj,
            'name': name,
            'short': short,
            'set': 'zhouyangxin3',
            'setName': '周洋鑫三套卷',
            'source': source,
            'time': 180,
            'paperPages': list(range(1, len(p_pages) + 1)),
            'solPages': list(range(1, len(s_pages) + 1)),
            'pdfPaper': os.path.join(HUB_PDFS, f'{pid}-paper.pdf'),
            'pdfSol': os.path.join(HUB_PDFS, f'{pid}-sol.pdf') if has_sol else '',
            'servePaper': f'/pdfs/mock/{pid}-paper.pdf',
            'serveSol': f'/pdfs/mock/{pid}-sol.pdf' if has_sol else '',
        }
        manifest['papers'].append(entry)
        added += 1
    if added:
        with open(mpath, 'w', encoding='utf-8') as f:
            json.dump(manifest, f, ensure_ascii=False, indent=1)
        print(f'Updated papers.json (+{added} entries).')


def main():
    os.makedirs(OUT_PAPERS, exist_ok=True)
    split_pdfs()

    # Load all raw markdowns
    raw_mds = {}
    for key in ('s1-paper', 's1-sol', 's2-all', 's3-paper', 's3-sol'):
        raw_mds[key] = open(os.path.join(RAW_ROOT, key, 'full.md'), encoding='utf-8').read()

    s1_p_chunks = slice_raw_md_by_sets(raw_mds['s1-paper'], is_sol=False, raw_key='s1-paper')
    s1_s_chunks = slice_raw_md_by_sets(raw_mds['s1-sol'], is_sol=True, raw_key='s1-sol')
    s2_p_chunks = slice_raw_md_by_sets(raw_mds['s2-all'], is_sol=False, raw_key='s2-all')
    s3_p_chunks = slice_raw_md_by_sets(raw_mds['s3-paper'], is_sol=False, raw_key='s3-paper')
    s3_s_chunks = slice_raw_md_by_sets(raw_mds['s3-sol'], is_sol=True, raw_key='s3-sol')

    print('Chunks found:',
          's1-p:', sorted(s1_p_chunks), 's1-s:', sorted(s1_s_chunks),
          's2-p:', sorted(s2_p_chunks),
          's3-p:', sorted(s3_p_chunks), 's3-s:', sorted(s3_s_chunks))

    sol_lookup = {}  # norm_key(stem) -> (ans, analysis, topic)

    # First process Math I & Math III (which have complete official solutions)
    # Process Math I first so its cleaner scan is preserved in sol_lookup and reused for identical Math III & Math II questions.
    for subj, p_chunks, s_chunks, p_key, s_key in [
        (1, s1_p_chunks, s1_s_chunks, 's1-paper', 's1-sol'),
        (3, s3_p_chunks, s3_s_chunks, 's3-paper', 's3-sol'),
    ]:
        for snum in (1, 2, 3):
            pid = f'zyx3s{subj}-{snum}'
            pmd = patch_paper_chunk(pid, p_chunks[snum])
            smd = s_chunks[snum]
            p_qs = parse_paper_questions(pid, pmd, os.path.join(RAW_ROOT, p_key))
            s_blocks = split_sol_blocks(smd)
            final_qs = []
            for q in p_qs:
                n = q['n']
                raw_sol = s_blocks.get(n, '')
                ans, analysis, topic = parse_sol_block(pid, n, raw_sol, os.path.join(RAW_ROOT, s_key))
                nk = norm_key(q['stem'])
                # For Math III, if an identical question exists in cleaner Math I scan, prefer Math I's clean solution
                if subj == 3 and nk in sol_lookup:
                    s1_ans, s1_analysis, s1_topic = sol_lookup[nk]
                    if s1_ans.rstrip('.。') == ans.rstrip('.。') or (n >= 17 and s1_ans == '见解析'):
                        analysis = s1_analysis
                        if s1_topic:
                            topic = s1_topic
                q_obj = {
                    'n': n,
                    'module': M.module_of(subj, n) if hasattr(M, 'module_of') else (
                        '高数' if (n <= 4 or 11 <= n <= 14 or 17 <= n <= 20) else ('线代' if n in (5, 6, 7, 15, 21) else '概率')
                    ),
                    'topic': topic or '综合题',
                    'level': default_level(n),
                    'stem': q['stem'],
                    'options': q['options'],
                    'answer': ans,
                    'analysis': analysis,
                }
                final_qs.append(q_obj)
                if ans and analysis and nk not in sol_lookup:
                    sol_lookup[nk] = (ans, analysis, topic)
            out_path = os.path.join(OUT_PAPERS, f'{pid}.json')
            with open(out_path, 'w', encoding='utf-8') as f:
                json.dump({'id': pid, 'questions': final_qs}, f, ensure_ascii=False, indent=2)
            ok_opt = sum(1 for q in final_qs if q['n'] <= 10 and q['options'] and len(q['options']) == 4)
            ok_ans = sum(1 for q in final_qs if q['answer'])
            ok_sol = sum(1 for q in final_qs if len(q['analysis']) > 20)
            print(f'[{pid}] 22 Qs | opts={ok_opt}/10 | ans={ok_ans}/22 | sol={ok_sol}/22')

    # Process Math II (sets 2 & 3), reusing matched official solutions from Math I/III where identical
    for snum in (2, 3):
        pid = f'zyx3s2-{snum}'
        pmd = patch_paper_chunk(pid, s2_p_chunks[snum])
        p_qs = parse_paper_questions(pid, pmd, os.path.join(RAW_ROOT, 's2-all'))
        final_qs = []
        matched = 0
        for q in p_qs:
            n = q['n']
            hit = sol_lookup.get(norm_key(q['stem']))
            if hit:
                ans, analysis, topic = hit
                matched += 1
            else:
                ans, analysis, topic = '', '', '综合题'
            final_qs.append({
                'n': n,
                'module': '高数' if (n <= 7 or 11 <= n <= 15 or 17 <= n <= 21) else '线代',
                'topic': topic or '综合题',
                'level': default_level(n),
                'stem': q['stem'],
                'options': q['options'],
                'answer': ans,
                'analysis': analysis,
            })
        out_path = os.path.join(OUT_PAPERS, f'{pid}.json')
        with open(out_path, 'w', encoding='utf-8') as f:
            json.dump({'id': pid, 'questions': final_qs}, f, ensure_ascii=False, indent=2)
        ok_opt = sum(1 for q in final_qs if q['n'] <= 10 and q['options'] and len(q['options']) == 4)
        print(f'[{pid}] 22 Qs | opts={ok_opt}/10 | matched_sol={matched}/22')

    update_manifest()


if __name__ == '__main__':
    main()
