#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把《27 考研政治一页纸 · 解题方法手册》从「逐页复刻」重排成「卡片流」网页。

思路与 build-onepage-web.py（知识点手册）一致：
- 数据源仍是逐页复刻页（绝对定位的文字/色块/图标坐标），build-jieti.py 生成，
  已快照到 .cache/jieti-src.html，改版后不会再被覆盖；
- 以「知识点 NNN / 习题 NNN」标签为锚点切出卡片，卡片正文按原行序重排成自然段；
- 保留原版配色（文字颜色、卡片头色、边框色）与符号图标，只是把 A4 双栏版心
  变成自适应宽度的卡片流，手机上可直接阅读。

输出：library/政治/解题手册.html + sheet.css + sheet.js
"""
import html as htmllib
import re
import sys
from pathlib import Path

SITE = Path.home() / 'File_no_iCloud/kaoyan-website/kaoyan-hub'
OUT = SITE / 'library/政治'
SRC = Path(__file__).resolve().parent / '.cache/jieti-src.html'
ASSETS_REL = '/library/政治/assets-jieti'

# 复刻页几何（复刻时整体放大 1.5 倍，单位 px）
X0, X1 = 59.0, 836.0
COL_SPLIT = 446.6
Y_TOP, Y_BOT = 84.0, 1190.0
SIZE_K = 1.43            # 复刻 px → 输出 px（正文 ≈ 19px，接近浏览器 150% 观感）

# 页面职责（1 封面 / 3 前言 / 4 注意事项 / 5 诗词不收录，7-8、33 是原书目录，正文自带目录）
RANGE_KP = range(9, 33)      # 知识点卡片
RANGE_EX = range(35, 61)     # 遴选题卡片
RANGE_AN = range(63, 71)     # 逐题解析卡片
PAGE_ANS = 61                # 答案速查
PAGE_KW = 71                 # 墓碑词关键词索引

esc = htmllib.escape

STYLES = {}
SPAN_RE = re.compile(r'<span class="sh-t (f-\w+) (s\d+)" style="([^"]+)"[^>]*>(.*?)</span>', re.S)
BAR_RE = re.compile(r'<i class="sh-b" style="([^"]+)"></i>')
IMG_RE = re.compile(r'<img class="sh-img" src="([^"]+)"[^>]*style="([^"]+)"')
SHEET_RE = re.compile(r'<section class="sheet" id="p(\d+)"(.*?)</section>', re.S)


def px(v):
    return float(str(v).replace('px', '').strip())


def clean(s):
    return ''.join(ch for ch in s if ch == '\t' or ord(ch) >= 32)


# ---------- 1. 解析复刻页 ----------
def load_pages():
    raw = SRC.read_text(encoding='utf-8')
    for m in re.finditer(r'\.(s\d+)\{font-size:([\d.]+)px;color:(#[0-9a-f]{6});font-weight:(\d+)\}', raw):
        STYLES[m.group(1)] = (float(m.group(2)), m.group(3), int(m.group(4)))
    pages = {}
    for m in SHEET_RE.finditer(raw):
        pid, body = int(m.group(1)), m.group(2)
        texts = []
        for t in SPAN_RE.finditer(body):
            fam, cls, style, inner = t.groups()
            d = dict(p.split(':', 1) for p in style.split(';') if ':' in p)
            size, color, weight = STYLES.get(cls, (13.5, '#000000', 400))
            txt = clean(htmllib.unescape(inner))
            if not txt.strip():
                continue
            texts.append({'x': px(d.get('left', 0)), 'y': px(d.get('top', 0)), 'size': size,
                          'color': color, 'weight': weight, 'font': fam, 'text': txt,
                          'rot': 'rotate' in style})
        bars = []
        for b in BAR_RE.finditer(body):
            d = dict(p.split(':', 1) for p in b.group(1).split(';') if ':' in p)
            if 'left' not in d:
                continue
            bars.append({'x': px(d['left']), 'y': px(d['top']), 'w': px(d['width']), 'h': px(d['height']),
                         'bg': d.get('background'), 'border': d.get('border')})
        imgs = []
        for im in IMG_RE.finditer(body):
            d = dict(p.split(':', 1) for p in im.group(2).split(';') if ':' in p)
            imgs.append({'x': px(d['left']), 'y': px(d['top']), 'w': px(d['width']),
                         'h': px(d['height']), 'src': im.group(1)})
        # 选项字体 (13.2, #1e2927) 的单字弯引号 “ ” 全部上飘 27.5px；
        # 解析字体 (12.3, #202b25) 中部分单字弯引号上飘 25.6px（同行无字、下方 +25.6px 有正文）
        norm_ts = [t for t in texts if not t['rot']]
        for t in norm_ts:
            if t['text'].strip() not in ('“', '”'):
                continue
            if t['size'] == 13.2 and t['color'] == '#1e2927':
                t['y'] += 27.5
            elif t['size'] == 13.8 and t['color'] == '#1e2927':
                col = t['x'] < COL_SPLIT
                same_col = [o for o in norm_ts if o is not t and (o['x'] < COL_SPLIT) == col
                            and o['text'].strip() not in ('“', '”')
                            and o['size'] == 13.8 and o['color'] == '#1e2927']
                has_same = any(abs(o['y'] - t['y']) <= 4.0 for o in same_col)
                below = [o for o in same_col if 20.0 <= (o['y'] - t['y']) <= 24.5]
                collides = any(abs(o['y'] - t['y']) <= 4.0 and o['x'] < t['x'] < o['x'] + est_w(o['text'], o['size']) - 2 for o in same_col)
                if (not has_same or collides) and below:
                    b_collides = any(o['x'] + 2 < t['x'] < o['x'] + est_w(o['text'], o['size']) - 2 for o in below)
                    b_near = any(abs(t['x'] - o['x']) <= 16 or abs(t['x'] - (o['x'] + est_w(o['text'], o['size']))) <= 16 for o in below)
                    if not b_collides and b_near:
                        t['y'] = below[0]['y']
            elif t['size'] == 12.3 and t['color'] == '#202b25':
                col = t['x'] < COL_SPLIT
                same_col = [o for o in norm_ts if o is not t and (o['x'] < COL_SPLIT) == col
                            and o['text'].strip() not in ('“', '”')
                            and o['size'] == 12.3 and o['color'] == '#202b25']
                has_same = any(abs(o['y'] - t['y']) <= 4.0 for o in same_col)
                has_below = any(abs((o['y'] - t['y']) - 25.6) <= 3.5 for o in same_col)
                if not has_same and has_below:
                    t['y'] += 25.6
        pages[pid] = {'texts': texts, 'bars': bars, 'imgs': imgs}
    return pages


# ---------- 2. 切卡片 ----------
def colored_band(bars, y, min_w=600):
    """整幅横幅条（章节标题 / 整幅卡片头）：宽条即可，白底也算（有些整幅卡片没有底色条）"""
    for b in bars:
        if b['w'] >= min_w and 30 <= b['h'] <= 700 and abs(b['y'] - y) <= 14:
            return b
    return None


def strip_for(bars, x, y, w):
    """卡片头部色条：与卡片同宽、位于卡片顶部"""
    best = None
    for b in bars:
        if abs(b['y'] - y) <= 12 and abs(b['w'] - w) <= 8 and abs(b['x'] - x) <= 8 and 25 <= b['h'] <= 80:
            if best is None or b['h'] < best['h']:
                best = b
    return best


def box_for(bars, anchor_y, col):
    """卡片主体白框（有描边的那种），用来取边框颜色"""
    xs = X0 + 1 if col == 0 else COL_SPLIT + 5
    best = None
    for b in bars:
        if b['bg'] == '#ffffff' and b['border'] and 250 <= b['w'] <= 800:
            if b['y'] - 2 <= anchor_y <= b['y'] + 12 and (b['x'] < COL_SPLIT) == (col == 0):
                if best is None or b['h'] > best['h']:
                    best = b
    return best


def detect_cards(page):
    """按「知识点 / 习题」标签切出卡片区域，返回 [{kind, no, header, region, ...}]"""
    texts = [t for t in page['texts'] if not t['rot']]
    anchors = [t for t in texts if t['text'].strip() in ('知识点', '习题')]
    if not anchors:
        return []
    marks = sorted([(a['y'], 0 if a['x'] < COL_SPLIT else 1) for a in anchors])
    cards = []
    for a in anchors:
        col = 0 if a['x'] < COL_SPLIT else 1
        wide = colored_band(page['bars'], a['y'] - 7) is not None and a['x'] < COL_SPLIT
        if wide:
            rx0, rx1 = X0, X1
            nxt = [y for y, _ in marks if y > a['y'] + 24]
        else:
            rx0, rx1 = (X0, COL_SPLIT - 6) if col == 0 else (COL_SPLIT + 6, X1)
            nxt = [y for y, c in marks if y > a['y'] + 24 and c == col]
        end = (min(nxt) - 10) if nxt else Y_BOT
        def grab(x1):
            hdr = [t for t in texts if abs(t['y'] - a['y']) <= 12 and a['x'] - 3 <= t['x'] <= x1]
            hdr.sort(key=lambda t: t['x'])
            return ''.join(t['text'] for t in hdr).strip()

        hdr_objs = [t for t in texts if abs(t['y'] - a['y']) <= 12 and a['x'] - 3 <= t['x'] <= X1 + 2]
        label = grab(rx1 + 2)
        if re.fullmatch(r'(知识点|习题)\s*\d{1,3}', label):
            # 面包屑有时右对齐到整幅宽度（卡片本体只有一栏），再放开到整页找一次
            wider = grab(X1 + 2)
            if len(wider) > len(label):
                label = wider
        box = box_for(page['bars'], a['y'] - 7, col)
        if box:
            end = min(end, box['y'] + box['h'] + 4)
        cards.append({'label': label, 'hdr': hdr_objs, 'y': a['y'], 'x': a['x'], 'col': col,
                      'wide': wide, 'fg': a['color'],
                      'rx0': rx0, 'rx1': rx1, 'y0': a['y'] - 7, 'y1': end,
                      'strip': strip_for(page['bars'], rx0 + 1, a['y'] - 7, rx1 - rx0 - 2),
                      'box': box})
    return cards


# ---------- 3. 行重组 ----------
def est_w(s, size):
    w = 0.0
    for ch in s:
        w += size * (0.32 if ch == ' ' else 0.56) if ord(ch) < 128 else size
    return w


def ascii_word(ch):
    return ch.isascii() and (ch.isalnum())


def build_lines(items, ytol=5.0):
    """items: 文本 span + 图标 img，按基线聚成行"""
    items = sorted(items, key=lambda it: (it['y'], it['x']))
    rows = []
    for it in items:
        if rows and abs(it['y'] - rows[-1]['y0']) <= ytol:
            rows[-1]['items'].append(it)
        else:
            rows.append({'y0': it['y'], 'items': [it]})
    # 孤立标点（如基线偏低 6~9px 的英文逗号或感叹号）并回最近的相邻正文行
    PUNCT_ONLY = re.compile(r'^[,.;:!?，。；：！？、“”‘’（）()]+$')
    merged_rows = []
    for row in rows:
        rtxt = ''.join(it['text'] for it in row['items'] if it.get('src') is None).strip()
        is_punct = bool(rtxt and PUNCT_ONLY.match(rtxt) and all(it.get('src') is None for it in row['items']))
        if is_punct and merged_rows and abs(row['y0'] - merged_rows[-1]['y0']) <= 9.5:
            merged_rows[-1]['items'].extend(row['items'])
        else:
            merged_rows.append(row)
    rows = merged_rows
    out = []
    for row in rows:
        row['items'].sort(key=lambda it: it['x'])
        runs = []
        for it in row['items']:
            if it.get('src') is not None:
                runs.append({'type': 'img', 'x': it['x'], 'w': it['w'], 'h': it['h'], 'src': it['src']})
                continue
            size, color, weight, font = it['size'], it['color'], it['weight'], it['font']
            txt = it['text']
            if runs and runs[-1]['type'] == 't':
                p = runs[-1]
                gap = it['x'] - (p['x'] + p['w'])
                same = (p['color'] == color and p['size'] == size and p['weight'] == weight
                        and p['font'] == font)
                if same and -1.0 <= gap <= max(6.0, size * 0.6):
                    if gap > size * 0.22 and p['text'] and txt and ascii_word(p['text'][-1]) and ascii_word(txt[0]):
                        p['text'] += ' '
                    p['text'] += txt
                    p['w'] = (it['x'] + est_w(txt, size)) - p['x']
                    continue
            runs.append({'type': 't', 'x': it['x'], 'w': est_w(txt, size), 'size': size,
                         'color': color, 'weight': weight, 'font': font, 'text': txt})
        sizes = [r['size'] for r in runs if r['type'] == 't'] or [13.5]
        out.append({'y': row['y0'], 'runs': runs, 'size': max(sizes),
                    'x0': runs[0]['x'] if runs else 0,
                    'xend': max((r['x'] + r['w']) for r in runs) if runs else 0})
    return out


NO_JOIN_HEAD = re.compile(r'^[A-D][\.、．]|^[①②③④⑤⑥⑦⑧⑨⑩]|^【|^注[:：]|^\d{1,2}[\.、]|^[·›•]|^[A-Za-z]')
NO_JOIN_TAIL = re.compile(r'[。；！？』】：]$|[。；！？]”$')
SRC_TAIL = re.compile(r'(?:文)?(?:19|20)\d{2}\s*[-–—]\s*\d{1,2}\s*[A-D]?$')

_MARKSRC = {}


def icon_kind_src(src):
    """X=红叉 / V=绿勾 / NUM=①②③ 这种蓝灰数字角标 / ?=emoji"""
    if src in _MARKSRC:
        return _MARKSRC[src]
    kind = '?'
    try:
        from PIL import Image
        im = Image.open(SITE / src.lstrip('/')).convert('RGBA')
        px = [q for q in im.getdata() if q[3] > 120]
        if px:
            r = sum(q[0] for q in px) / len(px)
            g = sum(q[1] for q in px) / len(px)
            b = sum(q[2] for q in px) / len(px)
            if r > 110 and r > g * 1.5 and r > b * 1.5:
                kind = 'X'
            elif g > 95 and g > r * 1.35 and g > b * 1.15:
                kind = 'V'
            elif b > g and b > r:
                kind = 'NUM'
    except Exception:
        kind = '?'
    _MARKSRC[src] = kind
    return kind


def starts_badge(ln):
    """这一行以 ①②③ 数字角标开头 → 一定是新的一条说法，不能并到上一行"""
    for r in ln['runs']:
        if r['type'] == 'img':
            return icon_kind_src(r['src']) == 'NUM'
        if r['type'] == 't' and r.get('text', '').strip():
            return False
    return False


def ends_block(ln):
    """这一行本身就是语义结尾（✗/✔ 标记 或 真题来源），下一行必是新段落"""
    runs = [r for r in ln['runs'] if r['type'] in ('t', 'img')]
    if not runs:
        return False
    last = runs[-1]
    if last['type'] == 'img':
        return icon_kind_src(last['src']) in ('X', 'V')
    return bool(SRC_TAIL.search(last['text'].rstrip()))


def drop_empty_quotes(lines):
    """PDF 里成对引号有时被提到底线之上单独成行，落成空的 “”，去掉不影响文意"""
    out = []
    for ln in lines:
        runs = ln['runs']
        for r in runs:
            if r['type'] == 't' and '“”' in r['text']:
                r['text'] = r['text'].replace('“”', '')
        txt = ''.join(r['text'] for r in runs if r['type'] == 't').strip()
        if txt and re.fullmatch(r'[“”\s]+', txt):
            continue          # 整行只有引号
        i = 0
        while i < len(runs) - 1:
            a, b = runs[i], runs[i + 1]
            if (a['type'] == 't' and b['type'] == 't'
                    and re.fullmatch(r'[“”\s]+', a['text']) and re.fullmatch(r'[“”\s]+', b['text'])):
                del runs[i:i + 2]
                continue
            i += 1
        out.append(ln)
    return out


def join_wraps(lines, right):
    """把被版心截断的续行并回上一行（表格行、列表项、段落末尾不并）"""
    out = []
    for ln in lines:
        if out:
            p = out[-1]
            gap = ln['y'] - p.get('y_last', p['y'])
            ptxt = ''.join(r['text'] for r in p['runs'] if r['type'] == 't').rstrip()
            ntxt = ''.join(r['text'] for r in ln['runs'] if r['type'] == 't').lstrip()
            is_hang_head = bool(re.match(r'^(?:[A-DＡ-Ｄ]\s*[.．、]|[①②③④⑤⑥⑦⑧⑨⑩]|\d{1,2}[.．、])', ptxt))
            dx = ln['x0'] - p['x0']
            x_ok = (abs(dx) <= 8) or (is_hang_head and 8 < dx <= 34)
            right_tol = 52 if (is_hang_head and 8 < dx <= 34) else 46
            if (gap < max(23.0, p['size'] * 2.1)
                    and p['xend'] >= right - right_tol
                    and ln['x0'] <= right - 60
                    and x_ok
                    and not NO_JOIN_HEAD.match(ntxt)
                    and not NO_JOIN_TAIL.search(ptxt)
                    and not ends_block(p)
                    and not starts_badge(ln)):
                p['runs'] = p['runs'] + ln['runs']
                p['xend'] = ln['xend']
                p['y_last'] = ln['y']
                continue
        ln = dict(ln)
        ln['y_last'] = ln['y']
        out.append(ln)
    return out


# ---------- 4. 样式池 ----------
TXC = {}


def tx_class(color, size, weight, serif):
    key = (color, round(size, 1), weight, serif)
    if key not in TXC:
        name = 't%d' % (len(TXC) + 1)
        TXC[key] = name
    return TXC[key]


CJK = '\u2e80-\u9fff\u3000-\u303f\uff00-\uff60'
CJK_SPACE = re.compile(r'(?<=[%s])\s+(?=[%s])' % (CJK, CJK))


def runs_html(runs):
    prev_t = None
    for r in runs:
        if r['type'] != 't':
            continue
        r['text'] = CJK_SPACE.sub('', r['text'])
        if prev_t and prev_t[-1:] and re.match('[%s]' % CJK, prev_t[-1]):
            r['text'] = r['text'].lstrip()
        prev_t = r['text']
    out = []
    for r in runs:
        if r['type'] == 'img':
            if r['h'] > 46:
                out.append(f'<img class="big-fig" src="{r["src"]}" alt="">')
            else:
                out.append(f'<img class="ico" src="{r["src"]}" alt="">')
            continue
        size = round(r['size'] * SIZE_K, 1)
        serif = r['font'] == 'f-serif'
        cls = tx_class(r['color'], size, r['weight'], serif)
        out.append(f'<span class="{cls}{" sf" if serif else ""}">{esc(r["text"])}</span>')
    return ''.join(out)


def lines_html(lines, right):
    lines = join_wraps(drop_empty_quotes(lines), right)
    groups, cur = [], []
    for ln in lines:
        if cur and (ln['y'] - cur[-1]['y']) > min(ln['size'], cur[-1]['size']) * 2.3:
            groups.append(cur)
            cur = [ln]
        else:
            cur.append(ln)
    if cur:
        groups.append(cur)
    html = []
    for g in groups:
        rows = []
        for ln in g:
            first = next((r for r in ln['runs'] if r['type'] == 't'), None)
            opt = ' opt' if first and re.match(r'^[A-DＡ-Ｄ][.．、]', first['text'].strip()) else ''
            rows.append(f'<div class="ln{opt}">{runs_html(ln["runs"])}</div>')
        html.append('<div class="grp">' + ''.join(rows) + '</div>')
    return ''.join(html)


# ---------- 5. 建模型 ----------
ORPHANS = {}
ANSMAP = {}          # 题号 -> 'AB'


def build_cards(pages, pid_range, kind):
    """返回 [{no, header, parts:[{lines, right}], strip, box, pid}]，同号自动合并续排"""
    cards, order = {}, []
    for pid in pid_range:
        page = pages.get(pid)
        if not page:
            continue
        texts = [t for t in page['texts'] if not t['rot'] and Y_TOP <= t['y'] <= Y_BOT]
        imgs = [im for im in page['imgs'] if Y_TOP <= im['y'] <= Y_BOT]
        dcards = detect_cards(page)
        # 不在任何卡片里的正文行（通常是章节横幅下的提示句）
        orph = []
        for t in texts:
            if t['y'] < 150:          # 页眉（书名 / 章名 / 续）
                continue
            if re.fullmatch(r'(知识点|习题)\s*\d{0,3}', t['text'].strip()):
                continue
            if any(c['y0'] - 2 <= t['y'] <= c['y1'] and c['rx0'] - 2 <= t['x'] <= c['rx1'] + 2 for c in dcards):
                continue
            if any(600 < b['w'] < 860 and b['h'] < 200 and b['y'] - 6 <= t['y'] <= b['y'] + b['h'] - 2
                   for b in page['bars']):
                continue
            orph.append((t['y'], t['text'].strip()))
        if orph:
            orph.sort()
            ORPHANS[pid] = ' '.join(x for _, x in orph)

        for c in dcards:
            skip = ()
            label = c['label']
            m = re.match(r'^(知识点|习题)\s*(\d{1,3})', label)
            if not m:
                continue
            no = int(m.group(2))
            head = label[m.end():].strip()
            body = [t for t in texts if c['y0'] - 1 <= t['y'] and c['rx0'] - 2 <= t['x'] <= c['rx1'] + 2
                    and t['y'] > c['y'] + 13 and t['y'] < c['y1'] - 1 and id(t) not in skip]
            icons = [im for im in imgs if c['rx0'] - 2 <= im['x'] <= c['rx1'] + 2
                     and im['y'] > c['y'] + 13 and im['y'] < c['y1'] - 1]
            for t in body:
                t = dict(t)
                t.pop('src', None)
            items = body + [{'x': im['x'], 'y': im['y'], 'w': im['w'], 'h': im['h'], 'src': im['src'],
                             'size': 13.5, 'text': ''} for im in icons]
            lines = build_lines(items)
            if not lines:
                continue
            # 有些卡片的标题排在标签下一行，会被当成正文首行，去掉避免重复
            seg = split_path(head)
            first = ''.join(r['text'] for r in lines[0]['runs'] if r['type'] == 't').strip()
            if len(lines) > 1 and seg and first == seg[-1]:
                lines = lines[1:]
            if no not in cards:
                cards[no] = {'no': no, 'kind': kind, 'head': head, 'parts': [], 'pid': pid,
                             'strip': c['strip'], 'box': c['box'], 'wide': c['wide'], 'fg': c['fg']}
                order.append(no)
            elif not cards[no]['head']:
                cards[no]['head'] = head
            cards[no]['parts'].append({'lines': lines, 'right': c['rx1'] - 12})
    return [cards[n] for n in order]


def split_path(head):
    """知识点卡片头里的面包屑：『墓碑词›时态表示词›一开始就』"""
    s = re.sub(r'\s+', '', head)
    return [p for p in re.split(r'[›>]', s) if p]


def banner_events(pages, pid_range):
    """章节横幅：返回 {pid: [(y, 文本, 深色, 浅色)]}"""
    out = {}
    for pid in pid_range:
        page = pages.get(pid)
        if not page:
            continue
        items = []
        for b in page['bars']:
            if b['w'] > 600 and b['h'] >= 40 and b['bg'] and b['bg'] != '#ffffff':
                txt = ''.join(t['text'] for t in page['texts']
                              if not t['rot'] and b['y'] - 6 <= t['y'] <= b['y'] + b['h'] + 3)
                if not txt.strip():
                    continue
                items.append({'y': b['y'], 'txt': txt.strip(), 'bg': b['bg'], 'h': b['h']})
        # 同一横幅常有深色底 + 浅色覆盖两层，取浅色那层做底色
        items.sort(key=lambda it: (round(it['y']), -int(it['bg'][1:3], 16)))
        kept = []
        for it in items:
            if kept and abs(it['y'] - kept[-1]['y']) < 3:
                kept[-1]['dark'] = kept[-1]['bg'] if _lum(kept[-1]['bg']) < 0.6 else it['bg']
                kept[-1]['bg'] = it['bg'] if _lum(it['bg']) > 0.6 else kept[-1]['bg']
                continue
            kept.append(dict(it, dark=None))
        out[pid] = kept
    return out


def _lum(hexc):
    if not hexc or len(hexc) < 7:
        return 1.0
    r, g, b = int(hexc[1:3], 16), int(hexc[3:5], 16), int(hexc[5:7], 16)
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255


def darker(hexc, k=0.82):
    r, g, b = int(hexc[1:3], 16), int(hexc[3:5], 16), int(hexc[5:7], 16)
    f = lambda v: max(0, min(255, int(v * k)))
    return '#%02x%02x%02x' % (f(r), f(g), f(b))


# ---------- 6. 特殊页 ----------
def parse_answers(page):
    texts = [t for t in page['texts'] if not t['rot'] and 240 <= t['y'] <= Y_BOT]
    rows = {}
    for t in texts:
        rows.setdefault(round(t['y'] / 5), []).append(t)
    lines = []
    for k in sorted(rows):
        ts = sorted(rows[k], key=lambda t: t['x'])
        lines.append([t['text'].strip() for t in ts])
    pairs = []
    i = 0
    while i < len(lines) - 1:
        a, b = lines[i], lines[i + 1]
        if (len(a) >= 4 and all(re.fullmatch(r'\d{3}', x) for x in a)
                and len(b) == len(a) and all(re.fullmatch(r'[A-D]{1,4}', x) for x in b)):
            pairs += list(zip(a, b))
            i += 2
        else:
            i += 1
    return pairs


def parse_keyword_index(page):
    """三栏关键词表：每行是「关键词 → 编号」，编号与关键词同一行（y 略有偏移）"""
    cols = [(40, 300), (315, 590), (595, 875)]
    out = []
    for cx0, cx1 in cols:
        ts = sorted([t for t in page['texts'] if not t['rot'] and cx0 <= t['x'] < cx1 and 120 <= t['y'] <= Y_BOT],
                    key=lambda t: t['y'])
        rows = []
        for t in ts:
            if rows and abs(t['y'] - rows[-1]['y']) <= 8:
                rows[-1]['runs'].append(t)
            else:
                rows.append({'y': t['y'], 'runs': [t]})
        for row in rows:
            runs = sorted(row['runs'], key=lambda t: t['x'])
            txt = ''.join(t['text'] for t in runs).strip()
            if txt.startswith('注'):
                continue
            kw = ''.join(t['text'] for t in runs
                         if t['text'].strip() not in ('•', '·') and not re.fullmatch(r'\d{3}', t['text'].strip()))
            nos = [t['text'].strip() for t in runs if re.fullmatch(r'\d{3}', t['text'].strip())]
            if kw.strip() and nos:
                out.append((kw.strip(), nos))
    return out


# ---------- 7. 渲染 ----------
def card_inline_vars(strip, box, label_color, fallback):
    cs = (strip or {}).get('bg') or '#ffffff'
    if cs == '#ffffff':
        cs = '#ffffff'
    cb = None
    if box and box.get('border'):
        m = re.search(r'#[0-9a-fA-F]{6}', box['border'])
        cb = m.group(0).lower() if m else None
    if not cb:
        cb = darker(cs, 0.86) if cs != '#ffffff' else fallback
    ci = label_color or darker(cb, 0.72)
    return f'--cs:{cs};--cb:{cb};--ci:{ci}'


# ---------- 8. 章节结构 ----------
SEC_COLORS = {
    '高正确率解题思维': ('#cde6dc', '#3e7a68'),
    '出题老头命题手法': ('#c9d9f3', '#3f6ba8'),
    '墓碑词': ('#f3c9c7', '#bd3f3f'),
}


class Doc:
    def __init__(self):
        self.blocks = []      # ('sec'|'sub'|'cards'|'html', payload)
        self.nav = []         # [(lvl, id, text)]
        self.grid = []

    def flush(self):
        if self.grid:
            self.blocks.append(('cards', ''.join(self.grid)))
            self.grid = []

    def sec(self, name, sid, bg, ink, extra=''):
        self.flush()
        self.blocks.append(('sec', {'name': name, 'id': sid, 'bg': bg, 'ink': ink, 'extra': extra}))
        self.nav.append((1, sid, name))

    def sub(self, name, sid, depth, bg, ink):
        self.flush()
        self.blocks.append(('sub', {'name': name, 'id': sid, 'depth': depth, 'bg': bg, 'ink': ink}))
        self.nav.append((2, sid, name))

    def card(self, html):
        self.grid.append(html)

    def html(self, html):
        self.flush()
        self.blocks.append(('html', html))

    def render(self):
        self.flush()
        out = []
        for kind, p in self.blocks:
            if kind == 'sec':
                extra = p['extra']
                out.append(f'<section class="op-sec" id="{p["id"]}">'
                           f'<h2 class="sec-banner" style="--sb:{p["bg"]};--si:{p["ink"]}">'
                           f'<span class="sb-t">{esc(p["name"])}</span>{extra}</h2>')
            elif kind == 'sub':
                out.append(f'<h3 class="sub-banner" id="{p["id"]}" data-d="{p["depth"]}" '
                           f'style="--sb:{p["bg"]};--si:{p["ink"]}">{esc(p["name"])}</h3>')
            elif kind == 'cards':
                out.append(f'<div class="card-grid">{p}</div>')
            else:
                out.append(p)
        # 每个 section 结束标签：这里用扁平结构，收尾统一补一次
        return ''.join(out)


def sec_theme(cards, name):
    if name in SEC_COLORS:
        return SEC_COLORS[name]
    for c in cards:
        s = c.get('strip')
        if s and s['bg'] and s['bg'] != '#ffffff':
            return (s['bg'], darker(s['bg'], 0.62))
    return ('#eef0e9', '#3e4a42')


def build_kp_doc(doc, cards):
    # 每章起始页 → 挂该页区间内的提示句
    starts, prev = [], None
    for c in cards:
        sec = c['path'][0] if c['path'] else '知识点'
        if sec != prev:
            starts.append((sec, c['pid']))
            prev = sec

    def note_for(sec, pid):
        idx = next((i for i, (n, _) in enumerate(starts) if n == sec and _ == pid), None)
        if idx is None:
            return ''
        end = starts[idx + 1][1] if idx + 1 < len(starts) else max(RANGE_KP) + 1
        parts = [ORPHANS.pop(p) for p in sorted(list(ORPHANS)) if pid <= p < end]
        return ' '.join(parts)

    cur_sec, cur_subs = None, []
    for c in cards:
        path = c['path']
        sec = path[0] if len(path) > 1 else (path[0] if path else '知识点')
        subs = path[1:-1]
        if sec != cur_sec:
            bg, ink = sec_theme(cards, sec)
            doc.sec(sec, 'sec-%d' % (len(doc.nav) + 1), bg, ink)
            txt = note_for(sec, c['pid'])
            if txt:
                doc.html('<p class="sec-note">%s</p>' % esc(txt))
            cur_sec, cur_subs = sec, []
        common = 0
        while common < min(len(subs), len(cur_subs)) and subs[common] == cur_subs[common]:
            common += 1
        for i in range(common, len(subs)):
            bg, ink = sec_theme(cards, sec)
            doc.sub(subs[i], 'sub-%d-%d' % (len(doc.nav) + 1, i + 1), i + 1,
                    _mix(bg, '#ffffff', 0.45), ink)
        cur_subs = subs
        doc.card(render_one_kp(c))


def _mix(c1, c2, k):
    a = [int(c1[i:i + 2], 16) for i in (1, 3, 5)]
    b = [int(c2[i:i + 2], 16) for i in (1, 3, 5)]
    return '#%02x%02x%02x' % tuple(int(a[i] + (b[i] - a[i]) * k) for i in range(3))


DUP_TITLE = {}


def render_one_kp(c):
    label_color = c.get('fg')
    style = card_inline_vars(c['strip'], c['box'], label_color, '#e0dccf')
    dup = DUP_TITLE.get((tuple(c['subs']), c['title']), 0) > 1
    h4 = '' if dup or not c['title'] else f'<h4>{esc(c["title"])}</h4>'
    body = ''.join(lines_html(p['lines'], p['right']) for p in c['parts'])
    cls = 'kcard wide' if c['wide'] else 'kcard'
    return (f'<article class="{cls}" id="k{c["no"]:03d}" data-no="{c["no"]}" style="{style}">'
            f'<header class="khead"><span class="kno">知识点 {c["no"]:03d}</span>{h4}</header>'
            f'<div class="kbody">{body}</div></article>')


def build_ex_doc(doc, cards, events):
    chapters = []
    for pid in sorted(events):
        for ev in events[pid]:
            m = re.match(r'^CHAPTER\s*0*(\d+)\s*/\s*(.*?)\s*(\d+)\s*道\s*习\s*题', re.sub(r'\s+', '', ev['txt']))
            if not m:
                m2 = re.match(r'^CHAPTER\s*0*(\d+)\s*/\s*(.+)$', re.sub(r'\s+', '', ev['txt']))
                if m2:
                    chapters.append({'pid': pid, 'no': int(m2.group(1)),
                                     'title': re.sub(r'^专题', '', m2.group(2)), 'cnt': '',
                                     'bg': ev['bg'], 'ink': ev.get('dark') or darker(ev['bg'], .6)})
                continue
            title = re.sub(r'^专题', '', m.group(2))
            chapters.append({'pid': pid, 'no': int(m.group(1)), 'title': title, 'cnt': m.group(3),
                             'bg': ev['bg'], 'ink': ev.get('dark') or darker(ev['bg'], .6)})
    if not chapters:
        return
    by_pid = {}
    for c in cards:
        by_pid.setdefault(c['pid'], []).append(c)
    for i, ch in enumerate(chapters):
        nxt = chapters[i + 1]['pid'] if i + 1 < len(chapters) else 999
        pids = [p for p in sorted(by_pid) if ch['pid'] <= p < nxt]
        if not pids:
            continue
        sid = 'sec-q%d' % ch['no']
        extra = (f'<span class="sb-en">CHAPTER {ch["no"]:02d} / 专题</span>'
                 f'<span class="sb-n">{ch["cnt"]} 题</span>')
        doc.sec(f'{ch["no"]:02d}　{ch["title"]}', sid, ch['bg'], ch['ink'], extra)
        parts = [ORPHANS.pop(p) for p in sorted(list(ORPHANS)) if ch['pid'] <= p < nxt]
        if parts:
            doc.html('<p class="sec-note">%s</p>' % esc(' '.join(parts)))
        for p in pids:
            for c in by_pid[p]:
                doc.card(render_one_ex(c))


OPT_MARK = 'ＡＢＣＤ'
OPT_RE = re.compile(r'^\s*([A-DＡ-Ｄ])\s*[.．、]\s*')


def split_option(ln):
    """行首是 A./B./C./D. 就当选项，返回 (字母, 去掉前缀后的 runs)"""
    runs = [dict(r) for r in ln['runs']]
    txt = ''.join(r['text'] for r in runs if r['type'] == 't')
    m = OPT_RE.match(txt)
    if not m:
        return None
    k = m.group(1)
    k = 'ABCD'[OPT_MARK.index(k)] if k in OPT_MARK else k
    cut = m.end()
    for r in runs:
        if r['type'] != 't' or cut <= 0:
            continue
        if len(r['text']) <= cut:
            cut -= len(r['text'])
            r['text'] = ''
        else:
            r['text'] = r['text'][cut:]
            cut = 0
    return k, runs


def ex_body(c):
    """题干照排，A–D 提出来做成可点的选项"""
    blocks, opts = [], []
    for p in c['parts']:
        lines = join_wraps(drop_empty_quotes([dict(x) for x in p['lines']]), p['right'])
        groups, cur = [], []
        for ln in lines:
            got = split_option(ln)
            if got:
                opts.append(got)
                continue
            if opts:
                # 已进入选项区：未以 A-D 开头的续行直接拼回上一选项，绝不倒灌回题干
                opts[-1] = (opts[-1][0], opts[-1][1] + [dict(r) for r in ln['runs']])
                continue
            if cur and (ln['y'] - cur[-1]['y']) > min(ln['size'], cur[-1]['size']) * 2.3:
                groups.append(cur)
                cur = [ln]
            else:
                cur.append(ln)
        if cur:
            groups.append(cur)
        for g in groups:
            blocks.append('<div class="grp">' + ''.join(
                f'<div class="ln">{runs_html(l["runs"])}</div>' for l in g) + '</div>')
    if opts:
        btns = ''.join(
            f'<button class="opt" type="button" data-k="{k}" aria-pressed="false">'
            f'<b class="ok">{k}</b><span class="ov">{runs_html(rs)}</span></button>'
            for k, rs in opts)
        blocks.append(f'<div class="opts">{btns}</div>')
    return ''.join(blocks), len(opts)


def render_one_ex(c):
    head = re.sub(r'\s+', ' ', re.sub(r'^(单选|多选)', r'\1 ', c['head'])).strip()
    typ = next((t for t in head.split(' ') if t in ('单选', '多选')), '')
    src = next((t for t in head.split(' ') if re.fullmatch(r'\d{4}-\d+', t)), '')
    ans = ANSMAP.get(c['no'], '')
    if not typ:
        typ = '多选' if len(ans) > 1 else '单选'
    style = card_inline_vars(c['strip'], c['box'], c.get('fg'), '#d5ddd8')
    body, nopt = ex_body(c)
    meta = f'<span class="ktag t-type">{typ}</span>' if typ else ''
    meta += f'<span class="ktag t-src">{src}</span>' if src else ''
    data = (f' data-ans="{ans}" data-type="{"multi" if len(ans) > 1 else "single"}"'
            if ans and nopt == 4 else '')
    return (f'<article class="kcard qcard" id="q{c["no"]:03d}" data-no="{c["no"]}"{data} style="{style}">'
            f'<header class="khead"><span class="kno">习题 {c["no"]:03d}</span>{meta}'
            f'<span class="qmark" aria-hidden="true"></span></header>'
            f'<div class="kbody">{body}'
            f'<div class="qbtns"><button class="qsub" type="button" hidden>提交</button>'
            f'<button class="qredo" type="button" hidden>重做</button></div>'
            f'<div class="qres" hidden></div></div></article>')


def render_one_an(c):
    """解析只作为「提交后展开」的数据源，不单独占板块。"""
    body = ''.join(lines_html(p['lines'], p['right']) for p in c['parts'])
    return (f'<div class="xan" id="a{c["no"]:03d}" data-no="{c["no"]}">'
            f'<div class="kbody">{body}</div></div>')


def exp_store(an):
    return ('<div class="xstore" hidden aria-hidden="true">'
            + ''.join(render_one_an(c) for c in an) + '</div>')


# ---------- 9. 目录 / 速查 / 索引 ----------
def toc_html(kp, ex, events):
    rows = []
    for c in kp:
        no, title = c['no'], c['title'] or '—'
        rows.append(f'<a class="toc-i" href="#k{no:03d}"><i>{no:03d}</i><span>{esc(title)}</span></a>')
    kp_block = ('<div class="toc-blk"><h4 class="toc-h">解题知识点 · %d</h4>'
                '<div class="toc-list">%s</div></div>') % (len(kp), ''.join(rows))

    chips = []
    seen = set()
    for pid in sorted(events):
        for ev in events[pid]:
            m = re.match(r'^CHAPTER\s*0*(\d+)\s*/\s*(.*?)\s*(\d+)\s*道\s*习\s*题', re.sub(r'\s+', '', ev['txt']))
            if not m or int(m.group(1)) in seen:
                continue
            seen.add(int(m.group(1)))
            chips.append('<span class="toc-chip"><b>%02d</b> %s<em>%s</em></span>'
                         % (int(m.group(1)), esc(re.sub(r'^专题', '', m.group(2))), m.group(3)))
    ex_rows = ''.join(f'<a href="#q{c["no"]:03d}">{c["no"]:03d}</a>' for c in ex)
    ex_block = ('<div class="toc-blk"><h4 class="toc-h">遴选题 · %d</h4>'
                '<p class="toc-ch">%s</p><div class="toc-ex">%s</div>'
                '<p class="toc-ch">索引</p><div class="toc-quick">'
                '<a href="#sec-kw">关键词索引</a>'
                '</div></div>') % (len(ex), ''.join(chips), ex_rows)
    return kp_block + ex_block


def kw_html(page):
    items = parse_keyword_index(page)
    def cell(kw, nos):
        return '<div class="kw-i">%s%s</div>' % (esc(kw), ''.join(f'<a href="#k{int(n):03d}">{n}</a>'
                                                                 for n in nos))

    per = -(-len(items) // 3) or 1
    cols = ''.join('<div class="kw-col">%s</div>' % ''.join(cell(kw, nos) for kw, nos in items[i * per:(i + 1) * per])
                   for i in range(3))
    return (f'<section class="op-sec" id="sec-kw">'
            f'<h2 class="sec-banner" style="--sb:#f3c9c7;--si:#bd3f3f">'
            f'<span class="sb-t">墓碑词关键词索引</span><span class="sb-en">KEYWORDS / 索引</span>'
            f'<span class="sb-n">{len(items)} 词</span></h2>'
            f'<p class="sec-note">按关键词查对应的知识点卡片，数字即知识点编号，点开即达。</p>'
            f'<div class="kw-grid">{cols}</div>'
            + ''.join('<p class="sec-note kw-note">%s</p>' % esc(t['text'].strip())
                      for t in page['texts'] if t['text'].strip().startswith('注'))
            + '</section>')


# ---------- 10. 样式 / 脚本 ----------
CSS = """/* 解题手册 · 卡片流（对齐知识点手册一页纸版式） */
:root {
  --serif: "Noto Serif SC", "Songti SC", "STSong", "SimSun", serif;
  --sans: "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
}
.op-page { background: var(--paper); }
.op-page .sitebar { max-width: 1560px; padding-left: 20px; padding-right: 20px; }
.op-wrap { max-width: 1560px; margin: 0 auto; padding: 0 20px 80px; }
.op-layout { display: grid; grid-template-columns: 272px minmax(0, 1fr); gap: 28px; align-items: start; }
.op-layout.nav-off { grid-template-columns: minmax(0, 1fr); gap: 0; }
.op-layout.nav-off .op-side { display: none; }
.nav-toggle[hidden] { display: none; }
.nav-toggle {
  position: fixed; left: 18px; bottom: 18px; z-index: 41;
  display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px;
  font-family: var(--sans); font-size: 13px; color: #2b3f33;
  background: rgba(255, 255, 255, .96); border: 1px solid var(--line); border-radius: 999px;
  box-shadow: 0 6px 20px rgba(30, 40, 32, .12); cursor: pointer; transition: all .14s;
}
.nav-toggle:hover { color: var(--accent); border-color: var(--accent); }
@media (max-width: 720px) { .nav-toggle { left: 10px; bottom: 10px; padding: 6px 11px; font-size: 12.5px; } }
.op-main { min-width: 0; }
.op-side { position: sticky; top: 62px; align-self: start; }
.op-side-in {
  max-height: calc(100vh - 78px); overflow: auto; overscroll-behavior: contain;
  background: #fff; border: 1px solid var(--line); border-radius: 12px; padding: 14px 10px 16px;
}
.op-side-in::-webkit-scrollbar { width: 6px; }
.op-side-in::-webkit-scrollbar-thumb { background: var(--line); border-radius: 3px; }
.op-side-h { display: flex; align-items: center; justify-content: space-between; margin: 0 8px 10px; }
.op-side-t { margin: 0; font-family: var(--sans); font-size: 12.5px; font-weight: 600; letter-spacing: .2em; color: var(--muted); }
.op-side-hide {
  appearance: none; border: 0; background: none; cursor: pointer; padding: 2px 5px;
  font-family: var(--sans); font-size: 13px; line-height: 1; color: var(--muted); border-radius: 5px;
}
.op-side-hide:hover { color: var(--accent); background: var(--surface, #f6f5ef); }
.op-side-nav { display: flex; flex-direction: column; gap: 1px; }
.op-nav-item {
  display: block; padding: 6px 9px; border-radius: 6px; font-family: var(--sans);
  font-size: 14.5px; line-height: 1.5; color: var(--ink, #1b211d); text-decoration: none;
  border-left: 2px solid transparent;
}
.op-nav-item:hover { background: var(--surface, #f6f5ef); }
.op-nav-item.on { color: var(--accent); background: var(--accent-soft, #f3f0e8); border-left-color: var(--accent); font-weight: 600; }
.op-nav-item.lvl0 { font-weight: 600; }
.op-nav-item.lvl1 { margin-top: 8px; font-weight: 700; font-size: 15px; border-top: 1px solid var(--line); border-radius: 0 6px 6px 0; padding-top: 9px; }
.op-nav-item.lvl2 { padding-left: 18px; font-size: 13.5px; color: var(--muted); }
.op-side-btn { display: none; }

.sec-banner, .sub-banner, .kcard, .op-toc { scroll-margin-top: 64px; }
.op-head { padding: 26px 0 16px; border-bottom: 1px solid var(--line); margin-bottom: 18px; }
.crumbs { font-size: 13px; color: var(--muted); margin-bottom: 10px; }
.crumbs a:hover { color: var(--accent); }
.crumbs .sep { margin: 0 6px; opacity: .6; }
.op-head h1 { margin: 0; font-family: var(--serif); font-size: clamp(26px, 3.2vw, 35px); letter-spacing: .03em; }
.op-sub { margin: 8px 0 14px; font-size: 14.5px; color: var(--muted); }
.op-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.op-btn {
  appearance: none; cursor: pointer; font-size: 13.5px; padding: 7px 14px; border-radius: 5px;
  border: 1px solid var(--line); background: var(--surface); color: var(--muted);
  transition: all .15s; text-decoration: none; display: inline-block; font-family: var(--sans);
}
.op-btn:hover { color: var(--accent); border-color: var(--accent); }
.op-btn.solid { background: #3f6ba8; border-color: #3f6ba8; color: #fff; }
.op-btn.solid:hover { filter: brightness(1.08); color: #fff; }

/* 目录 */
.op-toc { background: #fff; border: 1px solid var(--line); border-radius: 12px; padding: 24px clamp(16px, 3vw, 34px) 26px; margin: 8px 0 24px; }
.toc-title { margin: 0 0 14px; font-family: var(--sans); font-size: 13px; font-weight: 500; color: #3f6ba8; letter-spacing: .12em; }
.toc-main { margin: 0 0 6px; font-family: var(--sans); font-size: 30px; font-weight: 700; letter-spacing: .06em; }
.toc-lead { margin: 0 0 18px; padding-bottom: 14px; border-bottom: 2px solid #dbe4f0; font-size: 14.5px; line-height: 1.85; color: var(--muted); }
.toc-cols { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 26px; }
@media (max-width: 980px) { .toc-cols { grid-template-columns: 1fr; gap: 18px; } }
.toc-h { margin: 0 0 10px; font-family: var(--sans); font-size: 13px; font-weight: 600; letter-spacing: .16em; color: var(--gold, #856b2a); }
.toc-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 14px; }
@media (max-width: 700px) { .toc-list { grid-template-columns: 1fr; } }
.toc-i { display: flex; gap: 8px; align-items: baseline; padding: 3px 0; font-size: 14px; color: var(--ink); text-decoration: none; border-bottom: 1px dotted transparent; }
.toc-i:hover { color: var(--accent); border-bottom-color: var(--line); }
.toc-i i { flex: none; font-family: var(--mono); font-style: normal; font-size: 12px; color: var(--muted); }
.toc-i span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.toc-ch { margin: 10px 0 6px; font-size: 13.5px; font-weight: 600; color: var(--ink); line-height: 1.7; }
.toc-ch em { font-style: normal; font-weight: 400; color: var(--muted); margin-left: 6px; }
.toc-ex { display: flex; flex-wrap: wrap; gap: 4px; }
.toc-ex a { font-family: var(--mono); font-size: 12px; color: var(--muted); border: 1px solid var(--line); border-radius: 3px; padding: 1px 5px; text-decoration: none; }
.toc-ex a:hover { color: var(--accent); border-color: var(--accent); }
.toc-chip { display: inline-flex; align-items: baseline; gap: 5px; margin: 0 10px 6px 0; font-size: 13.5px; color: var(--ink); }
.toc-chip b { font-family: var(--mono); font-size: 12px; color: var(--gold, #856b2a); }
.toc-chip em { font-style: normal; font-size: 12px; color: var(--muted); }
.toc-quick { display: flex; flex-wrap: wrap; gap: 6px; }
.toc-quick a { font-size: 13.5px; padding: 5px 11px; border: 1px solid var(--line); border-radius: 999px; color: var(--muted); text-decoration: none; }
.toc-quick a:hover { color: var(--accent); border-color: var(--accent); }

/* 分节 */
.op-sec { margin: 30px 0 6px; }
.sec-banner {
  display: flex; align-items: baseline; flex-wrap: wrap; gap: 10px;
  margin: 30px 0 14px; padding: 12px 18px; border-radius: 9px;
  background: var(--sb, #eef0e9); color: var(--si, #3e4a42);
  border-left: 5px solid var(--si, #3e4a42);
  font-family: var(--sans); font-size: 20px; font-weight: 700; letter-spacing: .1em;
}
.sb-t { flex: 1 1 auto; }
.sb-en { order: -1; flex: 1 1 100%; font-family: var(--mono); font-size: 12px; font-weight: 400; letter-spacing: .16em; opacity: .85; }
.sb-n { font-size: 13px; font-weight: 500; letter-spacing: .04em; opacity: .8; }
.sub-banner {
  margin: 20px 0 12px; padding: 8px 16px; border-radius: 7px;
  background: var(--sb, #f1f3ee); color: var(--si, #3e4a42);
  border-left: 3px solid var(--si, #3e4a42);
  font-family: var(--sans); font-size: 17px; font-weight: 700; letter-spacing: .1em;
}
.sub-banner[data-d="2"] { margin-left: 22px; font-size: 16px; padding: 7px 14px; }
.sub-banner[data-d="3"] { margin-left: 44px; font-size: 15px; padding: 6px 12px; letter-spacing: .06em; }
.sec-note { margin: -4px 0 16px; font-size: 14px; line-height: 1.9; color: var(--muted); }
.sec-note .mini {
  margin: 0 4px; padding: 2px 9px; cursor: pointer; font-family: var(--sans); font-size: 12px;
  color: var(--accent); background: #fff; border: 1px solid var(--line); border-radius: 999px;
}
.sec-note .mini:hover { border-color: var(--accent); }
.ans-hidden-tip { display: none; }

/* 卡片 */
.card-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; align-items: start; margin-bottom: 10px; }
@media (max-width: 900px) { .card-grid { grid-template-columns: 1fr; } }
.kcard.wide { grid-column: 1 / -1; }
.kcard {
  background: #fff; border: 1px solid var(--cb, #ded9cc); border-radius: 11px; overflow: hidden;
  display: flex; flex-direction: column;
}
.khead { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 9px 15px 10px; background: var(--cs, #f8ede1); }
.kno { font-family: var(--sans); font-size: 12.5px; color: var(--ci, #8a8a80); letter-spacing: .04em; }
.khead h4 { flex: 1 1 100%; margin: 1px 0 0; font-family: var(--sans); font-size: 19px; font-weight: 700; color: #14160f; line-height: 1.4; }
.ktag { font-family: var(--sans); font-size: 12.2px; color: var(--ci, #8a8a80); border: 1px solid currentColor; border-radius: 3px; padding: 0 5px; line-height: 1.7; }
.ktag.t-type { color: #fff; background: var(--ci, #8a8a80); border-color: transparent; }
.kans { font-family: var(--mono); font-size: 12px; padding: 0 6px; border-radius: 3px; color: #fff; background: #3e7a68; letter-spacing: .04em; }
.ka { margin-left: auto; font-family: var(--sans); font-size: 12.5px; color: var(--ci, #8a8a80); text-decoration: none; opacity: .85; }
.ka:hover { text-decoration: underline; }
.kbody { padding: 12px 15px 15px; font-family: var(--sans); flex: 1 1 auto; }
.kbody .grp { margin: .5em 0; }
.kbody .grp:first-child { margin-top: .1em; }
.kbody .ln { line-height: 1.72; }
.kbody .ln.opt { padding-left: 1.4em; text-indent: -1.4em; margin: .16em 0; }
.qcard .kbody { border-top: 1px solid rgba(0, 0, 0, .04); }
.acard .kbody { font-size: 13px; }

/* 图标（emoji / ✗✔）随正文字号等比放大：正文 span 由 PDF 尺寸 ×SIZE_K 内联放大，
   .ln 基准字号仍是 15px，所以用 1.45em（含图片自身约 20% 留白）对齐放大后的正文，别再改回 1em */
.ico { height: 1.45em; width: auto; vertical-align: -0.2em; }
.big-fig { display: block; width: 100%; max-width: 100%; height: auto; margin: 6px 0 10px; }
mark { padding: 0 1px; border-radius: 2px; color: inherit; }

/* 解析数据源（仅供提交后展开取用） */
.xstore { display: none !important; }

/* 关键词索引 */
.kw-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 18px; align-items: start; }
@media (max-width: 900px) { .kw-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 560px) { .kw-grid { grid-template-columns: 1fr; } }
.kw-i { display: flex; align-items: baseline; gap: 6px; padding: 6px 0; border-bottom: 1px dotted var(--line); font-size: 15px; font-family: var(--sans); }
.kw-i a { font-family: var(--mono); font-size: 12px; color: var(--muted); border: 1px solid var(--line); border-radius: 3px; padding: 0 5px; text-decoration: none; }
.kw-i a:hover { color: var(--accent); border-color: var(--accent); }
.kw-note { margin: 14px 0 0; font-size: 13px; }

.op-foot { margin-top: 40px; padding-top: 16px; border-top: 1px solid var(--line); font-size: 14px; color: var(--muted); }
.op-foot a { border-bottom: 1px solid var(--line); }

@media (max-width: 1080px) {
  .op-layout { grid-template-columns: 1fr; gap: 0; }
  .op-side { position: static; }
  .op-side-in { display: none; max-height: none; margin-top: 10px; }
  .op-side.open .op-side-in { display: block; }
  .op-side-btn {
    display: inline-flex; align-items: center; gap: 6px; margin: 10px 0 0; padding: 7px 14px;
    cursor: pointer; font-family: var(--sans); font-size: 13px; font-weight: 600;
    color: var(--accent); background: #fff; border: 1px solid var(--line); border-radius: 7px;
  }
}
@media (max-width: 720px) {
  .op-wrap { padding: 0 12px 60px; }
  .op-head h1 { font-size: 24px; }
  .sec-banner { font-size: 18px; }
  .khead h4 { font-size: 18px; }
}

/* 答题（习题卡片） */
.opts { display: grid; gap: 7px; margin: 12px 0 2px; }
.opts .opt {
  display: grid; grid-template-columns: 1.4em minmax(0, 1fr); gap: 8px; align-items: baseline;
  margin: 0; padding: 8px 11px; text-align: left; font-family: var(--sans); font-size: inherit;
  line-height: 1.72; color: #1c211d; background: #fbfaf5; border: 1px solid #e4dfd1;
  border-radius: 9px; cursor: pointer; transition: border-color .14s, background .14s;
}
.opts .opt:hover:not(:disabled) { border-color: #b9c8bd; background: #fff; }
.opts .opt .ok { font-family: var(--mono); font-size: 13px; font-weight: 600; color: #8b918a; }
.opts .opt .ov { display: block; }
.opts .opt.sel,
.opts .opt.sel:hover:not(:disabled) {
  border-color: #3f6ba8; border-width: 2px; padding: 7px 10px;
  background: #dfeafa; box-shadow: inset 0 0 0 1px #b9cdec;
}
.opts .opt.sel .ok { color: #2c5b96; }
.opts .opt.sel .ov { font-weight: 500; color: #16324f; }
.opts .opt.sel:hover:not(:disabled) { background: #d2e2f8; }
.opts:not(.tf-opts) .opt.sel::after {
  content: "已选"; grid-column: 2; justify-self: start; margin-top: 2px;
  font-family: var(--sans); font-size: 11.5px; letter-spacing: .1em; color: #2c5b96;
}
.opts .opt.tru { border-color: #4b8f6c; background: #e9f4ed; }
.opts .opt.tru .ok { color: #2f6b46; }
.opts .opt.err { border-color: #bb5b4a; background: #faeceb; }
.opts .opt.err .ok { color: #a33a2c; }
.opts .opt.miss { border-color: #4b8f6c; border-style: dashed; background: #f6fbf8; }
.opts .opt.miss .ok { color: #2f6b46; }
.opts:not(.tf-opts) .opt.tru::after,
.opts:not(.tf-opts) .opt.err::after,
.opts:not(.tf-opts) .opt.miss::after {
  grid-column: 2; justify-self: start; margin-top: 2px;
  font-family: var(--sans); font-size: 11.5px; letter-spacing: .1em;
}
.opts:not(.tf-opts) .opt.tru::after { content: "正确"; color: #2f6b46; }
.opts:not(.tf-opts) .opt.err::after { content: "你选的 · 错"; color: #a33a2c; }
.opts:not(.tf-opts) .opt.miss::after { content: "漏选"; color: #2f6b46; }
.opts .opt:disabled { cursor: default; }
.qbtns { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 12px; }
.qbtns button {
  appearance: none; cursor: pointer; font-family: var(--sans); font-size: 14px;
  padding: 7px 16px; border-radius: 6px; border: 1px solid var(--line);
  background: #fff; color: var(--muted); transition: all .14s;
}
.qbtns button:hover { border-color: var(--accent); color: var(--accent); }
.qbtns .qsub { background: #3f6ba8; border-color: #3f6ba8; color: #fff; }
.qbtns .qsub:hover:not(:disabled) { filter: brightness(1.08); color: #fff; }
.qbtns .qsub:disabled { background: #f3f2ec; border-color: var(--line); color: #a8b0a8; cursor: default; }
.qres { margin-top: 13px; padding: 12px 14px 13px; border-radius: 9px; background: #f7f9f6; border: 1px solid #e2e8e2; }
.qline { display: flex; flex-wrap: wrap; gap: 8px; align-items: baseline; margin: 0 0 9px; font-size: 13.5px; }
.qtag { font-family: var(--sans); font-size: 12px; letter-spacing: .08em; color: #7d8a80; }
.qans { font-family: var(--mono); font-size: 16px; letter-spacing: .06em; color: #2f6b46; }
.qline .qbad { color: #a33a2c; }
.qline .qgood { color: #2f6b46; }
.qexp-h {
  margin: 0 0 5px; padding-top: 9px; border-top: 1px dashed #d8e2da;
  font-family: var(--sans); font-size: 12px; letter-spacing: .14em; color: #7d8a80;
}
.qexp { font-family: var(--sans); font-size: 15px; line-height: 1.8; color: #333b35; }
.qexp .grp { margin: .35em 0; }
.qexp .grp:first-child { margin-top: 0; }
.qmark { font-family: var(--sans); font-size: 12px; font-weight: 700; }
.qcard.done-ok .qmark::after { content: "✓"; color: #2f6b46; }
.qcard.done-no .qmark::after { content: "✗"; color: #a33a2c; }
.quiz-hud {
  position: fixed; right: 18px; bottom: 18px; z-index: 40; display: flex; gap: 10px; align-items: center;
  padding: 8px 14px; font-family: var(--sans); font-size: 13.5px; color: #2b3f33;
  background: rgba(255, 255, 255, .96); border: 1px solid var(--line); border-radius: 999px;
  box-shadow: 0 6px 20px rgba(30, 40, 32, .12);
}
.quiz-hud b { font-family: var(--mono); font-size: 13px; }
.quiz-hud button {
  appearance: none; border: 0; background: none; color: #7d8a80; font-size: 12px;
  cursor: pointer; padding: 0 2px; font-family: var(--sans);
}
.quiz-hud button:hover { color: #a33a2c; }
@media (max-width: 720px) { .quiz-hud { right: 10px; bottom: 10px; padding: 6px 11px; font-size: 12px; } }
"""

JS = """/* 解题手册：左侧目录高亮 / 窄屏折叠 / 答案遮挡 */
(function () {
  var nav = document.getElementById('opSideNav');
  if (nav) {
    var links = [].slice.call(nav.querySelectorAll('a'));
    var targets = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    function highlight() {
      var y = window.scrollY + 130, cur = 0;
      for (var i = 0; i < targets.length; i++) {
        var t = targets[i];
        if (t && t.getBoundingClientRect().top + window.scrollY <= y) cur = i;
      }
      for (var j = 0; j < links.length; j++) links[j].classList.toggle('on', j === cur);
    }
    window.addEventListener('scroll', highlight, { passive: true });
    window.addEventListener('resize', highlight);
    highlight();

    var btn = document.getElementById('opSideBtn');
    var side = document.getElementById('opSide');
    if (btn && side) {
      btn.addEventListener('click', function () {
        var open = side.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
        btn.textContent = open ? '目录 ▴' : '目录 ▾';
      });
      nav.addEventListener('click', function (e) {
        if (e.target.closest('a') && window.innerWidth <= 1080) {
          side.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
          btn.textContent = '目录 ▾';
        }
      });
    }
  }

  /* 侧栏折叠：默认显示，可隐藏，状态记在本地 */
  (function () {
    var layout = document.querySelector('.op-layout');
    if (!layout) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nav-toggle';
    document.body.appendChild(btn);
    var K = 'kaoyan-jieti-nav.v1';
    function apply(off, persist) {
      layout.classList.toggle('nav-off', off);
      btn.textContent = '☰ 目录';
      btn.hidden = !off;
      btn.setAttribute('aria-expanded', String(!off));
      btn.title = off ? '显示左侧目录' : '隐藏左侧目录';
      if (persist) { try { localStorage.setItem(K, off ? 'off' : 'on'); } catch (e) {} }
    }
    var off = false;
    try { off = localStorage.getItem(K) === 'off'; } catch (e) {}
    apply(off, false);
    btn.addEventListener('click', function () { apply(false, true); });
    var hideBtn = document.querySelector('.op-side-hide');
    if (hideBtn) hideBtn.addEventListener('click', function () { apply(true, true); });
  })();

  /* 答题：单选/多选统一先选选项，点「提交」后判定并展开答案与解析 */
  (function () {
    var KEY = 'kaoyan-jieti-ans.v1' + (document.body.classList.contains('tf-page') ? ':tf' : '');
    var LAB = { T: '正确', F: '错误' };
    var cards = [].slice.call(document.querySelectorAll('.qcard[data-ans]'));
    if (!cards.length) return;
    var store = {};
    try { store = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { store = {}; }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
    function same(a, b) { return a.split('').sort().join('') === b.split('').sort().join(''); }

    var hud = document.createElement('div');
    hud.className = 'quiz-hud';
    hud.innerHTML = '<span>已答 <b class="qh-n">0</b> / ' + cards.length +
      ' · 对 <b class="qh-ok">0</b></span><button type="button" class="qh-r">清空</button>';
    document.body.appendChild(hud);
    var hudN = hud.querySelector('.qh-n');
    var hudOk = hud.querySelector('.qh-ok');

    function stat() {
      var n = 0, ok = 0;
      cards.forEach(function (q) {
        var r = store[q.dataset.no];
        if (r) { n++; if (r.ok) ok++; }
      });
      hudN.textContent = n;
      hudOk.textContent = ok;
    }

    var resets = [];

    cards.forEach(function (q) {
      var no = q.dataset.no;
      var ans = q.dataset.ans || '';
      var multi = q.dataset.type === 'multi';
      var opts = [].slice.call(q.querySelectorAll('.opt'));
      var sub = q.querySelector('.qsub');
      var redo = q.querySelector('.qredo');
      var res = q.querySelector('.qres');
      var sel = [];
      var done = false;

      function resetCard() {
        sel = [];
        done = false;
        if (res) { res.hidden = true; res.innerHTML = ''; }
        paint();
      }
      resets.push(resetCard);

      function paint() {
        opts.forEach(function (b) {
          var k = b.dataset.k;
          var on = sel.indexOf(k) >= 0;
          var hit = ans.indexOf(k) >= 0;
          b.classList.toggle('sel', !done && on);
          b.classList.toggle('tru', done && hit && (on || !multi));
          b.classList.toggle('err', done && on && !hit);
          b.classList.toggle('miss', done && multi && !on && hit);
          b.setAttribute('aria-pressed', String(on));
          b.disabled = done;
        });
        var right = done && same(sel.join(''), ans);
        q.classList.toggle('done-ok', right);
        q.classList.toggle('done-no', done && !right);
        if (sub) {
          sub.hidden = done;
          sub.textContent = '提交';
          sub.disabled = !sel.length;
        }
        if (redo) redo.hidden = !done;
      }

      function fmt(a) { return a ? a.split('').map(function (c) { return LAB[c] || c; }).join('') : '—'; }

      function reveal() {
        var mine = sel.slice().sort().join('');
        var right = same(mine, ans);
        res.innerHTML = '<p class="qline"><span class="qtag">正确答案</span><b class="qans">' + fmt(ans) +
          '</b><span class="qtag">你的作答</span><b class="qans ' + (right ? 'qgood' : 'qbad') + '">' +
          fmt(mine) + '</b><span class="' + (right ? 'qgood' : 'qbad') + '">' +
          (right ? '答对了' : '答错了') + '</span></p>'
          + '<p class="qexp-h">解析</p><div class="qexp"></div>';
        var src = document.getElementById('a' + ('000' + no).slice(-3));
        var body = src && src.querySelector('.kbody');
        if (body) res.querySelector('.qexp').innerHTML = body.innerHTML;
        res.hidden = false;
      }

      function commit() {
        done = true;
        var mine = sel.slice().sort().join('');
        store[no] = { c: mine, ok: same(mine, ans) };
        save();
        paint();
        reveal();
        stat();
      }

      opts.forEach(function (b) {
        b.addEventListener('click', function () {
          if (done) return;
          var k = b.dataset.k;
          if (multi) {
            var i = sel.indexOf(k);
            if (i >= 0) sel.splice(i, 1); else sel.push(k);
          } else {
            sel = (sel[0] === k) ? [] : [k];
          }
          paint();
        });
      });
      if (sub) sub.addEventListener('click', function () { if (!done && sel.length) commit(); });
      if (redo) redo.addEventListener('click', function () {
        sel = [];
        done = false;
        delete store[no];
        save();
        res.hidden = true;
        res.innerHTML = '';
        paint();
        stat();
      });

      var old = store[no];
      if (old) {
        sel = (old.c || '').split('');
        done = true;
        paint();
        reveal();
      } else {
        paint();
      }
    });

    hud.querySelector('.qh-r').addEventListener('click', function () {
      if (!confirm('清空全部作答记录？')) return;
      store = {};
      save();
      resets.forEach(function (fn) { fn(); });
      stat();
      window.dispatchEvent(new CustomEvent('quiz:reset'));
    });

    stat();
  })();
})();
"""

HEAD = """<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<link rel="icon" type="image/png" sizes="32x32" href="/img/icons/f/search-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/img/icons/f/search-16.png">
<link rel="apple-touch-icon" href="/img/icons/apple-touch-icon.png">
<title>27 考研政治一页纸 · 解题方法手册 · 知识库</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&family=Noto+Serif+SC:wght@600;700&family=IBM+Plex+Mono:wght@500&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
<link rel="stylesheet" href="/site.css">
<link rel="stylesheet" href="/library/note.css">
<link rel="stylesheet" href="/library/政治/sheet.css?v=20261117a">
<script src="/countdown.js" defer></script>
</head>
<body class="note-page op-page">

<nav class="sitebar" aria-label="站点导航">
  <a class="sb-brand" href="/">考研资料总库</a>
  <div class="sb-links">
    <a href="/math/">考研数学</a>
    <a href="/exam/">考研英语</a>
    <a href="/politics/">考研政治</a>
    <a href="/library/" class="on">知识库</a>
  </div>
</nav>
"""


def main():
    if not SRC.exists():
        sys.exit('缺少数据源 %s（先运行 build-jieti.py 生成逐页复刻页）' % SRC)
    pages = load_pages()
    kp = build_cards(pages, RANGE_KP, 'kp')
    ex = build_cards(pages, RANGE_EX, 'ex')
    an = build_cards(pages, RANGE_AN, 'an')

    for c in kp:
        path = split_path(c['head'])
        c['path'], c['title'], c['subs'] = path, (path[-1] if path else ''), path[:-1]
        key = (tuple(c['subs']), c['title'])
        DUP_TITLE[key] = DUP_TITLE.get(key, 0) + 1

    ANSMAP.update({int(n): a for n, a in parse_answers(pages[PAGE_ANS])})
    events = banner_events(pages, RANGE_EX)
    doc = Doc()
    build_kp_doc(doc, kp)
    build_ex_doc(doc, ex, events)
    doc.html(exp_store(an))
    doc.html(kw_html(pages[PAGE_KW]))

    nav = ['<a class="op-nav-item lvl0" href="#contents">内容总览</a>']
    for lvl, sid, name in doc.nav:
        nav.append(f'<a class="op-nav-item lvl{lvl}" href="#{sid}">{esc(name)}</a>')

    body = []
    body.append('<div class="op-wrap"><div class="op-layout">')
    body.append('<aside class="op-side" id="opSide">'
                '<button class="op-side-btn" id="opSideBtn" type="button" aria-expanded="false" '
                'aria-controls="opSideNav">目录 ▾</button>'
                '<div class="op-side-in"><div class="op-side-h"><p class="op-side-t">目录</p>'
                '<button class="op-side-hide" type="button" aria-label="隐藏目录" title="隐藏目录">✕</button></div>'
                '<nav class="op-side-nav" id="opSideNav">' + ''.join(nav) + '</nav></div></aside>')
    body.append('<div class="op-main">')
    body.append(("""<header class="op-head">
    <nav class="crumbs"><a href="/library/">知识库</a> <span class="sep">/</span> <a href="/library/政治/">政治</a> <span class="sep">/</span> <span>解题手册</span></nav>
    <h1>27 考研政治一页纸 · 解题方法手册</h1>
    <p class="op-sub">澄潇宇一页纸 · %d 个解题知识点 + %d 道遴选习题，可直接勾选作答，点「提交」即判对错并展开答案与解析，文字可选中、可检索</p>
    <div class="op-actions">
      <a class="op-btn solid" href="/pdfs/politics/27-jieti.pdf" target="_blank" rel="noopener">打开原版 PDF ↗</a>
      <a class="op-btn" href="/pdfs/politics/27-jieti.pdf" download>下载 PDF</a>
      <a class="op-btn" href="/library/政治/判断题">判断对错练习</a>
      <a class="op-btn" href="/library/政治/一页纸">配套知识点手册</a>
      <a class="op-btn" href="/politics/">政治真题练习</a>
    </div>
  </header>""") % (len(kp), len(ex)))
    body.append('<section class="op-toc" id="contents">'
                '<h2 class="toc-title"><span class="toc-en">CONTENTS</span> / 目录</h2>'
                '<h3 class="toc-main">解题方法手册</h3>'
                '<p class="toc-lead">先看「解题思维 → 命题手法 → 墓碑词」三章吃透选择题套路，'
                '再用九个专题的遴选题练手，最后用答案解析和关键词索引复盘。</p>'
                '<div class="toc-cols">' + toc_html(kp, ex, events) + '</div></section>')
    body.append(doc.render())
    body.append('<footer class="op-foot"><p>内容取自《27 考研政治一页纸 · 解题方法手册》，'
                '仅重排版式，文字与配色与原版一致，仅供复习查阅。</p>'
                '<p><a href="/pdfs/politics/27-jieti.pdf" target="_blank" rel="noopener">原版 PDF</a>'
                ' · <a href="/library/政治/一页纸">知识点手册</a> · <a href="/library/">返回知识库</a></p></footer>')
    body.append('</div></div></div>')

    pool = '\n/* 文字样式池（渲染时按需生成） */\n' + '\n'.join(
        f'.{v}{{color:{k[0]};font-size:{k[1]}px;font-weight:{k[2]}}}' for k, v in TXC.items()) + '\n'
    html = HEAD + '\n'.join(body) + '\n<script src="/library/政治/sheet.js"></script>\n<script src="/library/政治/pet.js?v=20261128b" defer></script>\n</body>\n</html>\n'
    (OUT / '解题手册.html').write_text(html, encoding='utf-8')
    (OUT / 'sheet.css').write_text(CSS + pool, encoding='utf-8')
    (OUT / 'sheet.js').write_text(JS, encoding='utf-8')

    print('知识点 %d / 习题 %d / 解析 %d' % (len(kp), len(ex), len(an)))
    print('答案 %d 条 / 关键词 %d 条' % (len(parse_answers(pages[PAGE_ANS])),
                                        len(parse_keyword_index(pages[PAGE_KW]))))
    print('章节 %d，小节 %d' % (sum(1 for l, _, _ in doc.nav if l == 1),
                                sum(1 for l, _, _ in doc.nav if l == 2)))
    print('HTML %.0f KB / 样式类 %d' % (len(html.encode('utf-8')) / 1024, len(TXC)))


if __name__ == '__main__':
    main()
