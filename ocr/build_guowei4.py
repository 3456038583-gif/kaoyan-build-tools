#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Dedicated assembler & polisher for 2027 郭伟冲刺四套卷（数一）(gw4s1-1..4).

Reads MinerU markdown from out/mineru/gw4s1-*/{paper,sol}/full.md,
fixes known OCR quirks, copies stem & solution figures into both
kaoyan-hub/figs/mock/ and kaoyan-math-standalone/figs/mock/, maps
Guo Wei's 【试题特征】 difficulty labels and curated topics, and writes
out/papers/gw4s1-{1..4}.json.
"""
import json
import os
import re
import shutil
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import baidu_ocr as B
import mineru_ocr as M

MDROOT = os.path.join(HERE, 'out', 'mineru')
OUT = os.path.join(HERE, 'out', 'papers')
HUB_FIGS = '/Users/feikntn111/File_no_iCloud/kaoyan-website/kaoyan-hub/figs/mock'
MATH_FIGS = '/Users/feikntn111/File_no_iCloud/kaoyan-website/kaoyan-math-standalone/figs/mock'

TOPICS = {
    'gw4s1-1': {
        1: ('高数', '隐函数求导'),
        2: ('高数', '幂级数收敛域'),
        3: ('高数', '单调性与极值'),
        4: ('高数', '曲线积分与路径无关'),
        5: ('线代', '线性方程组解的判定'),
        6: ('线代', '矩阵相似对角化'),
        7: ('线代', '正交变换与标准形'),
        8: ('概率', '条件概率与独立性'),
        9: ('概率', '无偏估计与数字特征'),
        10: ('概率', '假设检验与第二类错误'),
        11: ('高数', '等价无穷小'),
        12: ('高数', '曲面切平面方程'),
        13: ('高数', '数项级数求和'),
        14: ('高数', '第一型曲线积分'),
        15: ('线代', '矩阵运算'),
        16: ('概率', '条件概率'),
        17: ('高数', '二重积分换序'),
        18: ('高数', '偏微分方程与极值'),
        19: ('高数', '格林公式与曲线积分'),
        20: ('高数', '柯西中值定理与不等式'),
        21: ('线代', '齐次线性方程组求解'),
        22: ('概率', '矩估计与最大似然估计'),
    },
    'gw4s1-2': {
        1: ('高数', '二元函数可微性'),
        2: ('高数', '定积分比较大小'),
        3: ('高数', '高阶导数与连续性'),
        4: ('高数', '反常积分敛散性'),
        5: ('线代', '反对称矩阵与矩阵的秩'),
        6: ('线代', '线性方程组解的结构'),
        7: ('线代', '二次型与惯性指数'),
        8: ('概率', '二维正态分布与协方差'),
        9: ('概率', '指数分布与随机变量函数'),
        10: ('概率', '抽样分布'),
        11: ('高数', '泰勒展开求极限'),
        12: ('高数', '二元函数极值'),
        13: ('高数', '傅里叶级数'),
        14: ('高数', '第二型曲面积分'),
        15: ('线代', '线性方程组同解'),
        16: ('概率', '切比雪夫不等式'),
        17: ('高数', '曲率与微分方程'),
        18: ('高数', '方向导数与曲面面积'),
        19: ('高数', '空间曲面与形心坐标'),
        20: ('高数', '数列极限证明'),
        21: ('线代', '正交变换与二次型'),
        22: ('概率', '二维随机变量与边缘密度'),
    },
    'gw4s1-3': {
        1: ('高数', '斜渐近线'),
        2: ('高数', '第二型曲面积分'),
        3: ('高数', '一阶线性微分方程'),
        4: ('高数', '二重积分计算'),
        5: ('线代', '空间平面位置关系与秩'),
        6: ('线代', '向量组线性相关性'),
        7: ('线代', '正定矩阵与广义特征值'),
        8: ('概率', '泊松定理近似计算'),
        9: ('概率', '三大抽样分布'),
        10: ('概率', '相关系数'),
        11: ('高数', '向量叉积与散度'),
        12: ('高数', '泰勒展开求极限'),
        13: ('高数', '第二型曲线积分'),
        14: ('高数', '高斯公式与曲面积分'),
        15: ('线代', '矩阵的秩'),
        16: ('概率', '条件分布与数字特征'),
        17: ('高数', '旋转体体积与条件极值'),
        18: ('高数', '幂级数展开与求和'),
        19: ('高数', '高斯公式与曲面积分'),
        20: ('高数', '泰勒公式与积分不等式'),
        21: ('线代', '正定二次型与瑞利商'),
        22: ('概率', '最大似然估计与方差'),
    },
    'gw4s1-4': {
        1: ('高数', '定积分奇偶性与周期性'),
        2: ('高数', '间断点分类与可导性'),
        3: ('高数', '中值定理与数列极限'),
        4: ('高数', '二阶常系数微分方程'),
        5: ('线代', '向量组线性无关与几何'),
        6: ('线代', '线性方程组基础解系'),
        7: ('线代', '二次型合同与相似'),
        8: ('概率', '泊松分布与数字特征'),
        9: ('概率', '正态分布与次序统计量'),
        10: ('概率', '独立性与协方差'),
        11: ('高数', '导数定义与可导性'),
        12: ('高数', '方向导数'),
        13: ('高数', '格林公式与曲线积分'),
        14: ('高数', '定积分换元法'),
        15: ('线代', '矩阵特征值'),
        16: ('概率', '辛钦大数定律'),
        17: ('高数', '旋转体体积与极值'),
        18: ('高数', '全微分与条件极值'),
        19: ('高数', '二重积分不等式证明'),
        20: ('高数', '高斯公式与曲面积分'),
        21: ('线代', '线性方程组公共解'),
        22: ('概率', '次序统计量与无偏估计'),
    },
}

LEVEL_MAP = {
    '难度小': '常规',
    '难度适中': '中档',
    '难度大': '难题',
}


def patch_paper_md(pid, md):
    if pid == 'gw4s1-1':
        md = md.replace('$a_{n}=Aa_{n-1}$', r'$\boldsymbol{\alpha}_{n}=A\boldsymbol{\alpha}_{n-1}$')
    elif pid == 'gw4s1-2':
        md = md.replace('且比曲线上点', '且此曲线上点')
    elif pid == 'gw4s1-4':
        md = md.replace('之间部分的下侧， $h > 0$ ：', '之间部分的下侧， $h > 0$ .')
    return md


def patch_sol_md(pid, md):
    if pid == 'gw4s1-3':
        md = md.replace(
            '【试题特征】难度适中\n\n$$\nr (B A) - r (A B) = 1\n$$',
            '【试题特征】难度适中\n\n15. 设2阶矩阵 $A, B$ 满足 $r(BA) - r(AB) = 1$ ，则 $r(BAB) =$'
        )
    elif pid == 'gw4s1-4':
        md = md.replace(
            '10.设随机事件 $A,B$ 相互独立， $P(A) = \\frac{1}{3}$ ，且 $P(A\\overline{B}) = P(\\overline{A} B)$ ，令 $X = \\begin{cases} 1, & A \\text{发生} \\\\ 0, & A \\text{不发生} \\end{cases}$ ， $Y = \\begin{cases} 1, & AB \\text{发生} \\\\ 0, & AB \\text{不发生} \\end{cases}$ ，则 $Cov(X,Y) = (\\quad)$ A. $\\frac{1}{9}$ B. $\\frac{1}{27}$ C. $\\frac{2}{27}$ D. $\\frac{1}{81}$\n\n$$',
            '10.设随机事件 $A,B$ 相互独立， $P(A) = \\frac{1}{3}$ ，且 $P(A\\overline{B}) = P(\\overline{A} B)$ ，令 $X = \\begin{cases} 1, & A \\text{发生} \\\\ 0, & A \\text{不发生} \\end{cases}$ ， $Y = \\begin{cases} 1, & AB \\text{发生} \\\\ 0, & AB \\text{不发生} \\end{cases}$ ，则 $Cov(X,Y) = (\\quad)$ A. $\\frac{1}{9}$ B. $\\frac{1}{27}$ C. $\\frac{2}{27}$ D. $\\frac{1}{81}$\n\n【答案】C\n\n【解析】\n$$'
        )
        md = md.replace(
            '$$\nE (X Y) = P \\{X = 1, Y = 1 \\} = P \\{\n$$\n\n$$\n\\left. \\right\\} = P (A B) = \\frac {1}{9}\n$$',
            '$$\nE (X Y) = P \\{X = 1, Y = 1 \\} = P \\{A \\text{发生}, AB \\text{发生}\\} = P (A B) = \\frac {1}{9}\n$$'
        )
        md = md.replace('【解析】2\n', '【解析】\n')
    return md


def split_sol_blocks(md):
    lines = md.splitlines()
    blocks = {}
    cur_n = None
    cur_lines = []
    expected = 1
    for ln in lines:
        s = ln.strip()
        if re.match(r'^#+\s*[一二三]、', s) or re.match(r'^#\s*(2027|郭伟)', s):
            continue
        m = re.match(r'^(?:#+\s*)?(\d{1,2})\s*[\.．]\s*(.*)$', s)
        if m:
            cand = int(m.group(1))
            if cand == expected or (cand == expected + 1 and expected <= 22):
                if cur_n is not None:
                    blocks[cur_n] = '\n'.join(cur_lines).strip()
                cur_n = cand
                expected = cand + 1
                cur_lines = [ln]
                continue
        if cur_n is not None:
            cur_lines.append(ln)
    if cur_n is not None:
        blocks[cur_n] = '\n'.join(cur_lines).strip()
    return blocks


def clean_md_body(text, pid, n):
    """Clean markdown block for analysis: resolve images, strip markdown headings/bold."""
    sol_dir = os.path.join(MDROOT, pid, 'sol')

    def repl_img(m):
        rel = m.group(1).strip()
        src = os.path.join(sol_dir, rel.lstrip('./'))
        if os.path.exists(src):
            h8 = os.path.splitext(os.path.basename(rel))[0][:8]
            ext = os.path.splitext(rel)[1] or '.jpg'
            fname = f'{pid}-q{n}-sol-{h8}{ext}'
            os.makedirs(HUB_FIGS, exist_ok=True)
            os.makedirs(MATH_FIGS, exist_ok=True)
            shutil.copyfile(src, os.path.join(HUB_FIGS, fname))
            shutil.copyfile(src, os.path.join(MATH_FIGS, fname))
            return f'\n<fig>figs/mock/{fname}</fig>\n'
        return ''

    text = re.sub(r'!\[[^\]]*\]\(([^)]+)\)', repl_img, text)
    # Strip markdown heading prefixes line by line
    out_lines = []
    for ln in text.splitlines():
        ln = re.sub(r'^\s*#{1,6}\s*', '', ln)
        ln = re.sub(r'\*\*([^*]+)\*\*', r'\1', ln)
        ln = ln.replace('<br>', ' ').replace('<br/>', ' ')
        ln = re.sub(r'</?[A-Za-z][A-Za-z0-9]*(?:\s[^<>]*)?/?>', lambda m: m.group(0) if m.group(0).startswith('<fig') or m.group(0) == '</fig>' else '', ln)
        out_lines.append(ln.rstrip())
    text = '\n'.join(out_lines)
    # Normalize display math blocks $$ ... $$ so multi-line $$ stays clean
    text = re.sub(r'\n*\$\$\s*\n([\s\S]*?)\n\s*\$\$\n*', lambda m: '\n$$' + m.group(1).strip() + '$$\n', text)
    # Collapse excessive blank lines
    text = re.sub(r'\n{3,}', '\n\n', text).strip()
    return text


def parse_sol_block(pid, n, raw):
    """Extract (answer, analysis, level) from a single question block in sol/full.md."""
    # Extract 【试题特征】
    level = None
    m_feat = re.search(r'(?:#+\s*)?【试题特征】\s*([^\n【]+)', raw)
    if m_feat:
        feat = m_feat.group(1).strip()
        for k, v in LEVEL_MAP.items():
            if k in feat:
                level = v
                break
        raw = raw[:m_feat.start()] + raw[m_feat.end():]

    # Extract 【注】
    note = ''
    m_note = re.search(r'(?:#+\s*)?【注】\s*([^\n【]+)', raw)
    if m_note:
        note = '【注】' + m_note.group(1).strip()
        raw = raw[:m_note.start()] + raw[m_note.end():]

    # Extract 【答案】
    ans = ''
    m_ans = re.search(r'【答案】\s*([^\n【]+)', raw)
    if m_ans:
        ans = m_ans.group(1).strip()

    # Extract body after 【解析】 or 【证明】 or 【答案】
    m_sol = re.search(r'【(?:解析|证明)】\s*', raw)
    if m_sol:
        body = raw[m_sol.end():].strip()
    elif m_ans:
        body = raw[m_ans.end():].strip()
    else:
        body = raw.strip()

    # Fallback answer extraction if 【答案】 missing
    if not ans:
        if n <= 10:
            m_ch = re.findall(r'(?:应选|故选|选)\s*([A-D])', body)
            if m_ch:
                ans = m_ch[-1]
        elif n <= 16:
            if pid == 'gw4s1-1' and n == 11:
                ans = '$-10$'
        else:
            ans = '见解析'

    if n <= 10:
        m_a = re.search(r'[A-D]', ans)
        ans = m_a.group(0) if m_a else ans
    elif n >= 17:
        ans = '见解析'

    body = clean_md_body(body, pid, n)
    # Apply B.tidy while protecting <fig>...</fig>
    figs = []
    def save_fig(m):
        figs.append(m.group(0))
        return f'@@FIG{len(figs)-1}@@'
    body_p = re.sub(r'<fig>[^<]*</fig>', save_fig, body)
    body_p = B.tidy(body_p)
    for idx, fg in enumerate(figs):
        body_p = body_p.replace(f'@@FIG{idx}@@', fg)

    # Tidy spacing around method headers & sub-parts
    body_p = re.sub(r'(?<!\n)\s*(方法[一二三四]|法[一二三四])\s*[:：]', r'\n\n\1：', body_p)
    body_p = re.sub(r'\n{3,}', '\n\n', body_p).strip()

    if note:
        body_p = body_p + '\n\n' + note

    if ans and ans != '见解析' and n > 10:
        ans = B.tidy(ans)

    return ans, body_p, level


def main():
    manifest = json.load(open(os.path.join(HERE, 'papers.json'), encoding='utf-8'))
    by_id = {e['id']: e for e in manifest['papers']}

    for pid in ['gw4s1-1', 'gw4s1-2', 'gw4s1-3', 'gw4s1-4']:
        entry = by_id[pid]
        pm_path = os.path.join(MDROOT, pid, 'paper', 'full.md')
        sm_path = os.path.join(MDROOT, pid, 'sol', 'full.md')
        paper_md = patch_paper_md(pid, open(pm_path, encoding='utf-8').read())
        sol_md = patch_sol_md(pid, open(sm_path, encoding='utf-8').read())

        qs = B.assemble_paper(M.md_to_lines(paper_md), entry['subject'])
        sol_blocks = split_sol_blocks(sol_md)

        for q in qs:
            n = q['n']
            ans, analysis, level = parse_sol_block(pid, n, sol_blocks.get(n, ''))
            q['answer'] = ans
            q['analysis'] = analysis
            mod, topic = TOPICS[pid][n]
            q['module'] = mod
            q['topic'] = topic
            q['level'] = level or ('难题' if n >= 19 else '中档')

        # Clean stems and options via B.tidy
        for q in qs:
            if q.get('stem'):
                q['stem'] = B.tidy(q['stem'])
            if q.get('options'):
                q['options'] = [B.tidy(o) for o in q['options']]

        M.attach_figs(qs, pid)
        # Also sync stem fig to kaoyan-math-standalone/figs/mock
        for q in qs:
            if q.get('has_fig'):
                src = os.path.join(HUB_FIGS, f'{pid}-q{q["n"]}.png')
                if os.path.exists(src):
                    os.makedirs(MATH_FIGS, exist_ok=True)
                    shutil.copyfile(src, os.path.join(MATH_FIGS, f'{pid}-q{q["n"]}.png'))

        qs.sort(key=lambda x: x['n'])
        M.write_paper(entry, qs)


if __name__ == '__main__':
    main()
