#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""从「解题手册」里抽出带 ✗/✔ 标记的真题说法，生成「判断对错练习」页。

数据源：kaoyan-hub/library/政治/解题手册.html（卡片流，标记已是 <img class="ico">）
产出：kaoyan-hub/library/政治/判断题.html + tf.css
交互：复用 sheet.js 的答题逻辑（data-ans 用 T/F），提交后展开答案与解析。
"""
import html as htmllib
import re
from html.parser import HTMLParser
from pathlib import Path

from PIL import Image

SITE = Path.home() / 'File_no_iCloud/kaoyan-website/kaoyan-hub'
LIB = SITE / 'library/政治'
SRC = LIB / '解题手册.html'
CSS_SRC = LIB / 'sheet.css'

OUT_HTML = LIB / '判断题.html'
OUT_CSS = LIB / 'tf.css'

esc = htmllib.escape

SEC_STYLE = {
    '解题思维 · 命题手法': ('#cde6dc', '#3e7a68'),
    '墓碑词': ('#f3c9c7', '#bd3f3f'),
}
SEC_MERGE = {'高正确率解题思维': '解题思维 · 命题手法',
             '出题老头命题手法': '解题思维 · 命题手法'}
CARD_STYLE = ('#f7f5ee', '#e2ded1', '#8a8a80')

# 书里夹的玩梗句、「/」合并的残句不算可判断题
DROP_KW = ('你就是我的唯一', '宇爹', '小宇', '考研数学', '想考上', '封神',
           '你来到了去年', '以下这些', '先左栏',
           '考研成功', '平均分', '录大观', '大观', '肖老')


# ---------- 图标分类：✗ / ✔ / 其它 ----------
_kind = {}


def icon_kind(src):
    name = Path(src).name
    if name in _kind:
        return _kind[name]
    try:
        im = Image.open(SITE / src.lstrip('/')).convert('RGBA')
    except Exception:
        _kind[name] = '?'
        return '?'
    px = [q for q in im.getdata() if q[3] > 120]
    if not px:
        _kind[name] = '?'
        return '?'
    r = sum(q[0] for q in px) / len(px)
    g = sum(q[1] for q in px) / len(px)
    b = sum(q[2] for q in px) / len(px)
    if r > 110 and r > g * 1.5 and r > b * 1.5:
        k = 'X'
    elif g > 95 and g > r * 1.35 and g > b * 1.15:
        k = 'V'
    else:
        k = '?'
    _kind[name] = k
    return k


# ---------- 解析 ----------
TAG_RE = re.compile(r'^(?:真\s*题|[文理])?\s*(?:19|20)\d{2}\s*[-–—]\s*\d{1,2}\s*[A-E]?')
TOK_RE = re.compile(r'<span class="(t\d+)">(.*?)</span>|<img class="ico" src="([^"]+)"', re.S)
POOL = {}


def load_pool():
    css = CSS_SRC.read_text(encoding='utf-8')
    for m in re.finditer(r'\.(t\d+)\{color:(#[0-9a-fA-F]{6});font-size:([\d.]+)px;font-weight:(\d+)\}', css):
        POOL[m.group(1)] = (m.group(2).lower(), int(m.group(4)))


def plain(s):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', s)).strip()


def split_line(toks):
    """一行 token → 若干 (说法 spans, 答案, 尾随 spans 即 tag/解析)"""
    out, pending = [], []
    for t in toks:
        if t[0] == 'IMG':
            k = icon_kind(t[1])
            if k in ('X', 'V') and pending:
                out.append({'say': pending, 'ans': 'F' if k == 'X' else 'T', 'tail': []})
                pending = []
            continue
        if pending:
            pending.append(t)
        elif out:
            out[-1]['tail'].append(t)
        else:
            pending.append(t)
    return out


def parse_groups(body):
    groups, cur = [], None
    for m in re.finditer(r'<div class="grp">|<div class="(ln[^"]*)">(.*?)</div>', body, re.S):
        if m.group(0).startswith('<div class="grp">'):
            cur = []
            groups.append(cur)
            continue
        if cur is None:
            cur = []
            groups.append(cur)
        toks = []
        for t in TOK_RE.finditer(m.group(2)):
            if t.group(3):
                toks.append(('IMG', t.group(3)))
            else:
                toks.append(('T', t.group(2), t.group(1)))
        cur.append(toks)
    return groups


# ---------- 极简 DOM：用来原地改造卡片，保留原有 span 与 emoji ----------
VOID = {'img', 'br', 'hr', 'meta', 'link', 'input'}


class Node:
    __slots__ = ('tag', 'attrs', 'cls', 'kids')

    def __init__(self, tag, attrs=None):
        self.tag = tag
        self.attrs = dict(attrs or {})
        self.cls = self.attrs.get('class', '') or ''
        self.kids = []


class _Builder(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.root = Node('#root')
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs)
        self.stack[-1].kids.append(n)
        if tag not in VOID:
            self.stack.append(n)

    def handle_startendtag(self, tag, attrs):
        self.stack[-1].kids.append(Node(tag, attrs))

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]
                return

    def handle_data(self, data):
        self.stack[-1].kids.append(data)

    def handle_entityref(self, name):
        self.stack[-1].kids.append('&%s;' % name)

    def handle_charref(self, name):
        self.stack[-1].kids.append('&#%s;' % name)


def parse_dom(s):
    p = _Builder()
    p.feed(s)
    return p.root


def ser(n):
    if isinstance(n, str):
        return n
    if n.tag == '#root':
        return ''.join(ser(k) for k in n.kids)
    a = ''.join(' %s="%s"' % (k, v) for k, v in n.attrs.items())
    if n.tag in VOID:
        return '<%s%s>' % (n.tag, a)
    return '<%s%s>%s</%s>' % (n.tag, a, ''.join(ser(k) for k in n.kids), n.tag)


def ntxt(n):
    if isinstance(n, str):
        return n
    return ''.join(ntxt(k) for k in n.kids)


def is_mark(n):
    return (not isinstance(n, str) and n.tag == 'img' and 'ico' in n.cls
            and icon_kind(n.attrs.get('src', '')) in ('X', 'V'))


def squash(s):
    return re.sub(r'\s+', ' ', s).strip(' ·-—')


def seg_line(kids):
    """一行拆成 [(片段节点列表, 段末标记 T/F/None)]"""
    out, cur = [], []
    for k in kids:
        if is_mark(k):
            out.append((cur, 'T' if icon_kind(k.attrs.get('src', '')) == 'V' else 'F'))
            cur = []
        else:
            cur.append(k)
    if cur:
        out.append((cur, None))
    return out


CIRCLED = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳'
BLOCK_START = re.compile(r'^[（(]\s*\d{4}|^[（(]\s*文|^比如|^例如|^注意|^答案|^改正|^这个题|^那么|^于是|^我们|^\d+[.、]|^[一二三四五六七八九十]、')
MIN_SAY = 6          # 少于 6 个字的标记，多半是「错的 / 对的」小标题，不当题目
EXP_MAX = 80         # 紧跟在说法后面的短句当解析（收起），长句当讲解（照旧显示）
EXP_LINES = 4        # 一条说法最多收 4 段解析
EXP_HARD = 320       # 解析累计字数上限，超过就留在明面当讲解
SUB_MAX = 40         # 同一行第二段的长度上限，超过就当成讲解而不是第二条说法


def drop_prefix(nodes, n):
    """从节点序列开头删掉 n 个字符，保留 span 结构（就地改副本）"""
    left, out = n, []
    for nd in nodes:
        if left <= 0:
            out.append(nd)
            continue
        if isinstance(nd, str):
            if len(nd) <= left:
                left -= len(nd)
                continue
            out.append(nd[left:])
            left = 0
            continue
        if not nd.kids:
            out.append(nd)
            continue
        kids, left = drop_prefix(nd.kids, left)
        if kids:
            nd.kids = kids
            out.append(nd)
    return out, left


def is_badge(n):
    """①②③ 这种数字角标图（不是 ✗/✔）"""
    return (not isinstance(n, str) and n.tag == 'img' and 'ico' in n.cls
            and icon_kind(n.attrs.get('src', '')) == 'NUM')


def strip_lead(nodes):
    """去掉说法开头的角标图和空白：编号由卡片自己的 .tfq-n 显示，不再重复"""
    i = 0
    while i < len(nodes):
        nd = nodes[i]
        if isinstance(nd, str) and not nd.strip():
            i += 1
            continue
        if is_badge(nd):
            i += 1
            continue
        break
    return nodes[i:]


def is_opt_say(plain):
    return bool(re.match(r'^[A-D]\s*[.．、]', plain or ''))


def decorate_card(raw, no, tomb, opt_card):
    """把一张知识点卡片改造成「讲解在上、说法可判断、答案在下」的自测卡。"""
    art = parse_dom(raw).kids[0]
    body = None
    for k in art.kids:
        if not isinstance(k, str) and 'kbody' in k.cls:
            body = k
            break
    if body is None:
        return raw, 0

    lines = []                    # [(ln, segs)]
    for grp in list(body.kids):
        if isinstance(grp, str):
            continue
        for ln in list(grp.kids):
            if not isinstance(ln, str):
                lines.append((ln, seg_line(ln.kids)))

    seq = []                      # [{'k':'text'|'item', ...}]
    for i, (ln, segs) in enumerate(lines):
        nxt_ln = lines[i + 1][0] if i + 1 < len(lines) else None
        nxt = squash(ntxt(nxt_ln)) if nxt_ln is not None else ''
        stem = nxt_ln is not None and 'opt' in nxt_ln.attrs.get('class', '')
        if not any(s[1] for s in segs):
            seq.append({'k': 'text', 'htm': ser(_wrap_line(ln)),
                        'plain': squash(ntxt(ln)), 'hard': hard_line(ln) or stem})
            continue
        made = False
        prev = None
        tail = []
        for j, (nodes, mk) in enumerate(segs):
            if not mk:
                tail = nodes
                continue
            nodes = strip_lead(nodes)
            say = squash(''.join(ntxt(n) for n in nodes))
            # 同一行挤两条时，前一条的来源标记就排在两条之间
            if prev is not None and say:
                mt = TAG_RE.match(say)
                if mt:
                    if not prev['tag']:
                        prev['tag'] = mt.group(0).strip()
                    nodes, _ = drop_prefix(nodes, len(mt.group(0)))
                    say = squash(''.join(ntxt(n) for n in nodes))
            if not say:
                continue
            ok = (len(re.sub(r'[\s，。、；：,.;:“”‘’（）()]', '', say)) >= MIN_SAY
                  and not re.fullmatch(r'[A-D][.．、]?', say)
                  and '/' not in say and '？' not in say
                  and not any(k in say for k in DROP_KW))
            if ok and prev is not None and len(say) > SUB_MAX:
                ok = False                      # 一行里的第二段太长，多半是紧接着的讲解
            if not ok:
                if prev is not None:
                    seg_txt = squash(''.join(ntxt(n) for n in nodes))
                    if not re.search(r'[①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳]', seg_txt):
                        prev['exp'].append(''.join(ser(n) for n in nodes))
                continue
            tail_txt = ''.join(ntxt(n) for n in segs[j + 1][0]) if j + 1 < len(segs) else ''
            tagged = bool(TAG_RE.match(squash(tail_txt)) or TAG_RE.match(nxt))
            # 纯方法论卡片：只有带真题来源的才算「说法」，其余标记是步骤装饰
            if not (tomb or opt_card) and not tagged:
                continue
            prev = {'say': ''.join(ser(n) for n in nodes).strip().strip(' ·-—'),
                    'plain': say, 'ans': mk, 'tag': '', 'exp': []}
            seq.append({'k': 'item', 'it': prev})
            made = True
        # 这一行最后一个标记之后还有字：交给第二遍统一判定（来源 / 解析 / 讲解）
        if made and tail:
            t = squash(''.join(ntxt(n) for n in tail))
            if t:
                seq.append({'k': 'text', 'htm': ''.join(ser(n) for n in tail),
                            'plain': t, 'hard': False})
        if not made:
            seq.append({'k': 'text', 'htm': ser(_wrap_line(ln)),
                        'plain': squash(ntxt(ln)), 'hard': hard_line(ln) or stem})

    n_item = sum(1 for x in seq if x['k'] == 'item')
    if not n_item:
        return raw, 0

    # 紧跟说法之后的文字才算解析：来源行抽成 tag，超长/换段的当讲解留在明面
    out, last_item, opened = [], None, False
    for ent in seq:
        if ent['k'] == 'item':
            out.append(ent)
            last_item = ent['it']
            opened = True
            continue
        htm, plain, hard = ent['htm'], ent['plain'], ent['hard']
        if last_item is not None and opened and plain and not hard:
            mt = TAG_RE.match(plain)
            if mt and not last_item['tag']:
                last_item['tag'] = mt.group(0).strip()
                if len(plain) <= len(mt.group(0)) + 3:
                    continue                      # 整行就是一个来源
                node = parse_dom(htm).kids[0]
                node.kids, _ = drop_prefix(node.kids, len(mt.group(0)))
                htm, plain = ser(node), squash(ntxt(node))
            used = ''.join(re.sub(r'<[^>]+>', '', e) for e in last_item['exp'])
            if (not is_opt_say(last_item['plain'])
                    and not re.search(r'[①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳]', plain)
                    and len(last_item['exp']) < EXP_LINES
                    and len(used) + len(plain) <= EXP_HARD
                    and not BLOCK_START.match(plain)):
                last_item['exp'].append(htm)
                continue
        out.append(ent)
        opened = False

    pieces, buf, used = [], [], 0
    for it in out:
        if it['k'] == 'text':
            buf.append(it['htm'])
            continue
        if buf:
            pieces.append('<div class="grp">' + ''.join(buf) + '</div>')
            buf = []
        used += 1
        pieces.append(_item_html(it['it'], used))
    if buf:
        pieces.append('<div class="grp">' + ''.join(buf) + '</div>')

    tot = n_item
    bar = ('<div class="tfbar"><span class="tfbar-n">已选 <b>0</b> / %d</span>'
           '<button class="tfsub" type="button" disabled>对照答案</button>'
           '<button class="tfredo" type="button" hidden>重做</button>'
           '<span class="tfbar-s" hidden></span></div>' % tot)
    body.kids = [parse_dom(''.join(pieces) + bar)]

    art.attrs['data-tf'] = 'k%03d' % no
    head = next((k for k in art.kids if not isinstance(k, str) and 'khead' in k.cls), None)
    if head is not None:
        head.kids.append(parse_dom('<span class="tfscore">0 / %d</span>' % tot))
    return ser(art), tot


def hard_line(ln):
    """选项行、题干行必须留在明面上，不能被收进「解析」"""
    return 'opt' in ln.attrs.get('class', '') or bool(BLOCK_START.match(squash(ntxt(ln))))


def _wrap_line(ln):
    """把一行原样包成 div，顺手摘掉 ✗/✔ 标记（emoji 保留）"""
    n = Node('div', {'class': ln.attrs.get('class', 'ln')})
    n.kids = [k for k in ln.kids if not is_mark(k)]
    return n


def _item_html(it, idx):
    num = CIRCLED[idx - 1] if idx <= len(CIRCLED) else '(%d)' % idx
    exp = ('<div class="tfq-x" hidden><p class="qexp-h">解析</p>'
           + ''.join('<div class="kbody">%s</div>' % e for e in it['exp']) + '</div>'
           ) if it['exp'] else ''
    return ('<div class="tfq" data-a="%s"><div class="tfq-s"><span class="tfq-n">%s</span>'
            '<span class="tfq-t">%s</span></div>'
            '<div class="tfq-b"><button class="tfb" type="button" data-k="T">正确</button>'
            '<button class="tfb" type="button" data-k="F">错误</button></div>'
            '<div class="tfq-r" hidden></div>%s</div>'
            % (it['ans'], num, it['say'], exp))


BLUE_SET = {'#2000ff', '#0040ff', '#275bd1', '#009fff', '#118aff'}
CIRC_RE = re.compile(r'[①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳]')


def exp_line_ok(texts):
    """第二部分：整行判定是否为解释性文字（混合色说明行里的高亮蓝词须保留）"""
    joined = ''.join(t[1] for t in texts).strip()
    if not joined:
        return False
    if re.match(r'^[A-D]\s*[.．、]', joined):
        return False                                  # 选项行
    if CIRC_RE.search(joined):
        return False                                  # 下一条说法的编号
    if re.match(r'^[（(]\s*(?:19|20)\d{2}', joined):
        return False                                  # 题干（年份-题号）
    non_empty = [t for t in texts if (t[1] or '').strip()]
    if non_empty and all(POOL.get(t[2], ('', 0))[0].lower() in BLUE_SET for t in non_empty):
        return False                                  # 整行纯蓝＝说法本身
    return True


def exp_entry_ok(txt, cls):
    """兼容单条 span 检查（按整行规则回落）"""
    return exp_line_ok([('T', txt, cls)])


def collect(html):
    cut = html.index('<section class="op-sec" id="sec-q1"')
    kp = html[:cut]

    stream = []
    for m in re.finditer(
            r'<h2 class="sec-banner"[^>]*>.*?</h2>|'
            r'<h3 class="sub-banner"[^>]*>.*?</h3>|'
            r'<article class="kcard" id="k(\d+)"[^>]*>.*?</article>', kp, re.S):
        raw = m.group(0)
        if raw.startswith('<h2 class="sec-banner"'):
            t = re.search(r'<span class="sb-t">(.*?)</span>', raw)
            stream.append(('SEC', plain(t.group(1)) if t else '', raw))
        elif raw.startswith('<h3 class="sub-banner"'):
            stream.append(('SUB', plain(raw), raw))
        else:
            stream.append(('CARD', int(m.group(1)), raw))

    items, blocks = [], []
    cur_sec, cur_sub = None, None
    for kind, val, raw in stream:
        if kind == 'SEC':
            cur_sec = {'name': val, 'html': raw, 'subs': []}
            cur_sub = {'name': '', 'html': '', 'cards': []}
            cur_sec['subs'].append(cur_sub)
            blocks.append(cur_sec)
            continue
        if kind == 'SUB':
            if cur_sec is None:
                cur_sec = {'name': '', 'html': '', 'subs': []}
                blocks.append(cur_sec)
            cur_sub = {'name': val, 'html': raw, 'cards': []}
            cur_sec['subs'].append(cur_sub)
            continue

        if cur_sub is None:
            cur_sec = {'name': '', 'html': '', 'subs': []}
            cur_sub = {'name': '', 'html': '', 'cards': []}
            cur_sec['subs'].append(cur_sub)
            blocks.append(cur_sec)
        card = {'no': val, 'html': raw, 'items': [], 'sec': cur_sec['name']}
        cur_sub['cards'].append(card)

        inner = re.sub(r'^\s*<article[^>]*>|</article>\s*$', '', raw)
        title = re.search(r'<h4>(.*?)</h4>', inner, re.S)
        title = plain(title.group(1)) if title else ''
        kb = re.search(r'<div class="kbody">(.*)$', inner, re.S)
        if not kb:
            continue
        groups = parse_groups(kb.group(1))
        built = []                       # [(本组条目, 本组纯文本行)]
        for g in groups:
            g_items, g_text = [], []
            last = None
            for toks in g:
                parts = split_line(toks)
                if not parts:
                    texts = [t for t in toks if t[0] == 'T']
                    if not texts:
                        continue
                    joined = ''.join(t[1] for t in texts).strip()
                    if last is None or not last['exp'] and not joined:
                        if exp_line_ok(texts):
                            if g_text:
                                g_text.append(('\n', ''))
                            g_text.extend((t[1], t[2]) for t in texts)
                        continue
                    mt = TAG_RE.match(joined)
                    if mt and len(joined) <= len(mt.group(0)) + 3 and not last['tag']:
                        last['tag'] = mt.group(0).strip()
                        continue
                    if exp_line_ok(texts):
                        if last['exp']:
                            last['exp'].append(('\n', ''))
                        last['exp'].extend((t[1], t[2]) for t in texts)
                    continue
                for p in parts:
                    say = ''.join(t[1] for t in p['say'])
                    say = re.sub(r'\s+', ' ', say).strip(' ·-—')
                    if len(re.sub(r'\s', '', say)) < 6:
                        continue
                    tail = ''.join(t[1] for t in p['tail']).strip()
                    mt = TAG_RE.match(tail)
                    tag = mt.group(0).strip() if mt else ''
                    rest = tail[len(tag):].strip() if tag else tail
                    it = {'k': val, 'sec': cur_sec['name'], 'sub': cur_sub['name'],
                          'title': title, 'say': say, 'spans': p['say'],
                          'ans': p['ans'], 'tag': tag,
                          'exp': [(rest, '')] if rest else []}
                    g_items.append(it)
                    last = it
            built.append((g_items, g_text))

        # 解析常常排在下一组的纯文本里（如「将南方国家代入朝鲜，显然是错的」）
        for gi, (g_items, g_text) in enumerate(built):
            if g_text:
                prev = built[gi - 1][0] if gi else []
                if prev and not prev[-1]['exp']:
                    prev[-1]['exp'] = list(g_text)
                elif g_items and not g_items[0]['exp']:
                    g_items[0]['exp'] = list(g_text)
            items.extend(g_items)
        card['items'] = [it for it in items if it['k'] == val]
    # 解析开头若挂着真题来源，挪到卡片的来源标签上
    for it in items:
        if not it['exp']:
            continue
        t0, c0 = it['exp'][0]
        mt = TAG_RE.match(t0 or '')
        if not mt:
            continue
        if not it['tag']:
            it['tag'] = mt.group(0).strip()
        rest = t0[mt.end():].lstrip(' ，,、')
        if rest:
            it['exp'][0] = (rest, c0)
        else:
            it['exp'].pop(0)
    return items, blocks


# ---------- 渲染 ----------
def span_html(text, cls, force_color=None):
    color, weight = POOL.get(cls, ('#333b35', 400))
    color = force_color or color
    if color == '#000000':
        color = '#2f332e'
    style = 'color:%s' % color
    if weight >= 600:
        style += ';font-weight:600'
    return f'<span style="{style}">{esc(text)}</span>'


def say_html(spans):
    return ''.join(span_html(t[1], t[2]) for t in spans)


def exp_html(exp):
    txt = ''.join(t[0] for t in exp if t[0] != '\n').strip()
    if not txt or len(txt) < 6 or re.fullmatch(r'[A-D]{1,4}', txt):
        exp = []
        return ('<div class="grp"><div class="ln"><span style="color:#8a8f88">'
                '原书这条只标了对错，没写解析；记住它踩的是哪个墓碑词就行。</span></div></div>')
    lines, cur = [], []
    for seg_t, seg_c in exp:
        if seg_t == '\n':
            if cur:
                lines.append(cur)
                cur = []
        else:
            cur.append((seg_t, seg_c))
    if cur:
        lines.append(cur)
    return '<div class="grp">' + ''.join(
        '<div class="ln">' + ''.join(span_html(t[0], t[1]) for t in ln) + '</div>'
        for ln in lines
    ) + '</div>'


def card_html(it, idx):
    no = '%03d' % idx
    cs, cb, ci = CARD_STYLE
    tag = (f'<span class="ktag t-src">{esc(it["tag"])}</span>' if it['tag']
           else '<span class="ktag t-book">书中举例</span>')
    return (f'<article class="kcard qcard" id="q{no}" data-no="{idx}" '
            f'data-ans="{it["ans"]}" data-type="single" style="--cs:{cs};--cb:{cb};--ci:{ci}">'
            f'<header class="khead"><span class="kno">判断 {no}</span>{tag}'
            f'<span class="qmark" aria-hidden="true"></span></header>'
            f'<div class="kbody">'
            f'<div class="grp"><div class="ln tf-say">{say_html(it["spans"])}</div></div>'
            '<div class="opts tf-opts">'
            '<button class="opt" type="button" data-k="T" aria-pressed="false">'
            '<b class="ok">✓</b><span class="ov">正确</span></button>'
            '<button class="opt" type="button" data-k="F" aria-pressed="false">'
            '<b class="ok">✗</b><span class="ov">错误</span></button>'
            '</div>'
            '<div class="qbtns"><button class="qsub" type="button" hidden>提交</button>'
            '<button class="qredo" type="button" hidden>重做</button></div>'
            '<div class="qres" hidden></div></div></article>')


def store_html(exp, idx):
    return (f'<div class="xan" id="a{idx:03d}" data-no="{idx}">'
            f'<div class="kbody">{exp}</div></div>')


CSS = """@import url("sheet.css?v=20261117a");

/* 判断对错练习：叠在解题手册的卡片流上 */
.tf-say { font-size: 19px; letter-spacing: .01em; }
.tf-say span { line-height: 1.72; }
.qexp { font-size: 18px; line-height: 1.78; }
.opts.tf-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 16px 0 2px; }
.tf-opts .opt {
  display: flex; align-items: center; justify-content: center; gap: 9px;
  padding: 11px 8px; font-size: 17px; font-family: var(--sans);
}
.tf-opts .opt .ok { font-family: var(--mono); font-size: 15px; color: #8b918a; }
.tf-opts .opt.sel .ok { color: #3f6ba8; }
.tf-opts .opt.tru .ok { color: #2f6b46; }
.tf-opts .opt.err .ok { color: #a33a2c; }
.tf-opts .opt.miss .ok { color: #2f6b46; }
.ktag.t-book { color: #9a958a; border-style: dashed; }
.tf-stat { display: flex; flex-wrap: wrap; gap: 10px; margin: 0 0 4px; }
.tf-stat b { font-family: var(--mono); font-size: 15px; }
.tf-stat i { font-style: normal; font-size: 12px; color: var(--muted); }

/* ---- 卡片内自测（第一部分） ---- */
.tfq {
  position: relative; margin: 13px 0 6px; padding: 3px 0 3px 15px;
  border-left: 2px solid #e8e4d6; border-radius: 2px;
  transition: border-color .15s, background .15s;
}
.tfq:hover { border-left-color: #cdc7b6; }
.tfq-s { display: flex; gap: 7px; align-items: baseline; line-height: 1.72; }
.tfq-n { flex: 0 0 auto; font-family: var(--mono); font-size: 12.5px; color: #a8a294; }
.tfq-t { flex: 1 1 auto; min-width: 0; }
.tfq-t img.ico { display: none; }
.tfq .ktag { vertical-align: 1px; margin-left: 5px; }
.tfq-b { display: flex; gap: 7px; margin: 8px 0 1px; }
.tfb {
  appearance: none; cursor: pointer; font-family: var(--sans); font-size: 13.5px;
  padding: 4px 15px; border-radius: 999px; border: 1px solid #e2ddcd;
  background: #fbfaf5; color: #5b645c; transition: all .13s;
}
.tfb:hover:not(:disabled) { border-color: #b9c8bd; background: #fff; color: #2c342e; }
.tfb.on[data-k="T"],
.tfb.on[data-k="T"]:hover { border-color: #3d7d58; border-width: 2px; padding: 3px 14px; background: #dff0e5; color: #23583a; font-weight: 500; }
.tfb.on[data-k="F"],
.tfb.on[data-k="F"]:hover { border-color: #b1503f; border-width: 2px; padding: 3px 14px; background: #fbe3df; color: #8f2e1f; font-weight: 500; }
.tfb:disabled { cursor: default; opacity: .55; }
.tfb.hit { opacity: 1; border-color: #3d7d58; background: #dff0e5; color: #23583a; }
.tfb.bad { opacity: 1; border-color: #b1503f; background: #fbe3df; color: #8f2e1f; }

.tfq-r { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 9px 0 1px; }
.tfr-v { font-family: var(--sans); font-size: 13px; font-weight: 600; padding: 1px 9px; border-radius: 4px; }
.tfr-v.ok { color: #2f6b46; background: #e5f2e9; }
.tfr-v.no { color: #a33a2c; background: #fae7e4; }
.tfr-v.na { color: #7d8a80; background: #f0efe8; }
.tfr-a { font-family: var(--sans); font-size: 13px; color: #6f766d; }
.tfr-a b { font-family: var(--sans); font-size: 13.5px; color: #2b3a31; }
.tfq-x { margin: 8px 0 2px; padding: 8px 11px 9px; border-radius: 8px; background: #f7f9f6; border: 1px solid #e2e8e2; }
.tfq-x .qexp-h { margin: 0 0 4px; padding: 0; border: 0; }
.tfq-x .kbody { padding: 0; font-size: 15.5px; line-height: 1.75; }
.tfq-x .kbody .ln { font-size: 15.5px; line-height: 1.75; }

.tfq-done { border-left-color: #c9c3b2; }
.tfq-done.tfq-ok { border-left-color: #4b8f6c; background: linear-gradient(90deg, #f2f9f4, #fff 60%); }
.tfq-done.tfq-no { border-left-color: #bb5b4a; background: linear-gradient(90deg, #fdf1ef, #fff 60%); }

.tfbar {
  display: flex; flex-wrap: wrap; align-items: center; gap: 10px;
  margin: 16px 0 0; padding-top: 12px; border-top: 1px dashed #e2ded1;
}
.tfbar-n { font-family: var(--sans); font-size: 12.5px; color: #8b9188; }
.tfbar-n b { font-family: var(--mono); font-size: 13px; color: #3f6ba8; }
.tfbar button {
  appearance: none; cursor: pointer; font-family: var(--sans); font-size: 13.5px;
  padding: 6px 15px; border-radius: 6px; border: 1px solid var(--line, #e0dbcc);
  background: #fff; color: #6f766d; transition: all .14s;
}
.tfbar button:hover:not(:disabled) { border-color: #3f6ba8; color: #3f6ba8; }
.tfbar .tfsub { background: #3f6ba8; border-color: #3f6ba8; color: #fff; }
.tfbar .tfsub:hover:not(:disabled) { filter: brightness(1.08); color: #fff; }
.tfbar .tfsub:disabled { background: #f3f2ec; border-color: var(--line, #e0dbcc); color: #a8b0a8; cursor: default; }
.tfbar-s { font-family: var(--sans); font-size: 13px; color: #4a544c; }
.tfbar-s b { font-family: var(--mono); font-size: 14px; color: #2b6b46; }
.tfscore {
  margin-left: auto; font-family: var(--mono); font-size: 12px; letter-spacing: .02em;
  color: #2b6b46; background: #e5f2e9; border-radius: 999px; padding: 1px 9px;
}
.tfscore.all { background: #d8eedf; color: #1f5c3c; }
.quiz-hud .qh-tfc { border-left: 1px solid #e6e2d6; padding-left: 10px; color: #4a544c; }
.quiz-hud .qh-tfc b { color: #3f6ba8; }
.kcard[data-tf] .khead h4 { flex: 1 1 auto; }
@media (max-width: 620px) {
  .quiz-hud { gap: 6px; padding: 5px 9px; font-size: 11px; }
  .quiz-hud .qh-tfc { padding-left: 6px; }
  .tfq { padding-left: 12px; }
  .tfb { padding: 5px 14px; }
  .tfbar { gap: 8px; }
}

/* 两块分区：上面的原卡片 / 下面的独立练习 */
.op-part { margin: 0 0 26px; scroll-margin-top: 58px; }
.part-banner {
  display: flex; flex-wrap: wrap; align-items: baseline; gap: 12px;
  margin: 30px 0 18px; padding: 16px 22px 15px;
  border-left: 5px solid var(--pb, #3e7a68); border-radius: 4px 12px 12px 4px;
  background: #f4f6f1; border-top: 1px solid #e2e5dc; border-right: 1px solid #e2e5dc;
  border-bottom: 1px solid #e2e5dc;
}
.part-banner .pb-n {
  font-family: var(--sans); font-size: 12.5px; font-weight: 600; letter-spacing: .18em;
  color: var(--pb, #3e7a68);
}
.part-banner .pb-t {
  font-family: var(--serif); font-size: 25px; font-weight: 700; color: #2b3a31;
  letter-spacing: .02em;
}
.part-banner .pb-d { font-family: var(--sans); font-size: 14px; color: #6f766d; }
#part-2 .part-banner { background: #f3f6fb; border-color: #dde4f0; }
#part-2 .part-banner .pb-t { color: #2c3f5c; }
#part-1 .card-grid { margin-bottom: 16px; grid-template-columns: 1fr; }
@media (min-width: 1120px) {
  #part-1 .card-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  #part-1 .card-grid > .kcard:only-child,
  #part-1 .card-grid > .kcard:last-child:nth-child(odd) { grid-column: 1 / -1; }
}
#part-1 .kcard { box-shadow: 0 1px 0 rgba(0, 0, 0, .02); }

@media (max-width: 620px) {
  .part-banner { padding: 13px 15px; gap: 6px 10px; }
  .part-banner .pb-t { font-size: 21px; }
  .part-banner .pb-d { flex-basis: 100%; font-size: 13px; }
}
"""

HEAD = """<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<link rel="icon" type="image/png" sizes="32x32" href="/img/icons/f/search-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/img/icons/f/search-16.png">
<link rel="apple-touch-icon" href="/img/icons/apple-touch-icon.png">
<title>27 考研政治一页纸 · 判断对错练习 · 知识库</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&family=Noto+Serif+SC:wght@600;700&family=IBM+Plex+Mono:wght@500&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
<link rel="stylesheet" href="/site.css">
<link rel="stylesheet" href="/library/note.css">
<link rel="stylesheet" href="/library/政治/tf.css?v=20261117a">
<script src="/countdown.js" defer></script>
</head>
<body class="note-page op-page tf-page">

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


def strip_id(raw):
    return re.sub(r'\sid="[^"]*"', '', raw)


def main():
    load_pool()
    html = SRC.read_text(encoding='utf-8')
    items, blocks = collect(html)

    seen, uniq = set(), []
    for it in items:
        key = (re.sub(r'[\s，。、；：“”‘’（）()]', '', it['say']), it['ans'])
        if key in seen:
            continue
        seen.add(key)
        uniq.append(it)

    def keep(it):
        say = it['say']
        # 解题思维 / 命题手法两章只收带真题来源的（其余是作者讲解，不是说法）
        if it['sec'] != '墓碑词' and not it['tag']:
            return False
        if len(re.sub(r'\s', '', say)) < 8:
            return False
        if '/' in say or '？' in say or '?' in say:
            return False
        if any(k in say for k in DROP_KW):
            return False
        return True

    uniq = [it for it in uniq if keep(it)]
    for it in uniq:
        it['sec'] = SEC_MERGE.get(it['sec'], it['sec'])
    n = len(uniq)
    n_f = sum(1 for i in uniq if i['ans'] == 'F')
    print('说法 %d 条（错 %d / 对 %d）' % (n, n_f, n - n_f))

    by_card = {}
    for it in uniq:
        by_card.setdefault(it['k'], []).append(it)

    # ---------- 第一部分：卡片原地改造（讲解在上、说法可自测） ----------
    part1, kp_secs = [], []
    n_card = 0
    n_tf_card = 0
    n_tf_item = 0
    for bi, blk in enumerate(blocks):
        subs = []
        for si, sub in enumerate(blk['subs']):
            # 第一部分保留全部卡片，哪怕这张卡里没有可判断题
            keep_cards = list(sub['cards'])
            if keep_cards:
                subs.append((si, sub, keep_cards))
        if not subs:
            continue
        sid = 'kp-sec-%d' % (bi + 1)
        if blk['html']:
            banner = strip_id(blk['html']).replace(
                '<h2 class="sec-banner"', '<h2 class="sec-banner" id="%s"' % sid, 1)
            part1.append(banner)
        kp_secs.append((sid, blk['name']))
        for si, sub, keep_cards in subs:
            if sub['html']:
                ssid = 'kp-sub-%d-%d' % (bi + 1, si + 1)
                part1.append(strip_id(sub['html']).replace(
                    '<h3 class="sub-banner"', '<h3 class="sub-banner" id="%s"' % ssid, 1))
            grid_cls = 'card-grid solo' if len(keep_cards) == 1 else 'card-grid'
            out_cards = []
            for c in keep_cards:
                tomb = c['sec'] == '墓碑词'
                opt_card = len(re.findall(r'<div class="ln opt"', c['html'])) >= 2
                new_html, ni = decorate_card(c['html'], c['no'], tomb, opt_card)
                out_cards.append(new_html)
                if ni:
                    n_tf_card += 1
                    n_tf_item += ni
            part1.append(f'<div class="{grid_cls}">' + ''.join(out_cards) + '</div>')
            n_card += len(keep_cards)
    print('卡片 %d 张，其中可自测 %d 张 / 共有 %d 条说法' % (n_card, n_tf_card, n_tf_item))

    # ---------- 第二部分：判断练习 ----------
    secs = []
    for it in uniq:
        if not secs or secs[-1]['name'] != it['sec']:
            secs.append({'name': it['sec'], 'subs': []})
        subs = secs[-1]['subs']
        if not subs or subs[-1]['name'] != it['sub']:
            subs.append({'name': it['sub'], 'items': []})
        subs[-1]['items'].append(it)

    main_parts = []
    main_parts.append(f"""<header class="op-head">
    <nav class="crumbs"><a href="/library/">知识库</a> <span class="sep">/</span> <a href="/library/政治/">政治</a> <span class="sep">/</span> <span>判断对错练习</span></nav>
    <h1>27 考研政治一页纸 · 判断对错练习</h1>
    <p class="op-sub">书里的知识点卡片一张不少，<b>✗ / ✔ 标记全部收起来了</b>：讲解照原样排在上面，每条说法下面的「正确 / 错误」自己判断，选完点「对照答案」，判定、来源与解析就地展开。{n_card} 张卡里共 {n_tf_item} 条可判断；另附 {n} 条纯判断题快刷。</p>
    <div class="op-actions">
      <a class="op-btn solid" href="#part-1">开始自测</a>
      <a class="op-btn" href="#part-2">只用判断题快刷</a>
      <a class="op-btn" href="/library/政治/解题手册">解题方法手册</a>
      <a class="op-btn" href="/library/政治/一页纸">知识点手册</a>
      <a class="op-btn" href="/pdfs/politics/27-jieti.pdf" target="_blank" rel="noopener">原版 PDF ↗</a>
    </div>
  </header>""")

    main_parts.append('<section class="op-part" id="part-1">'
                      '<h2 class="part-banner"><span class="pb-n">第一部分</span>'
                      '<span class="pb-t">知识点卡片 · 就地自测</span>'
                      f'<span class="pb-d">{n_tf_card} 张卡里共 {n_tf_item} 条说法：讲解照旧，✗/✔ 换成「正确 / 错误」</span></h2>'
                      + ''.join(part1) + '</section>')

    main_parts.append('<section class="op-part" id="part-2">'
                      '<h2 class="part-banner" style="--pb:#3f6ba8"><span class="pb-n">第二部分</span>'
                      '<span class="pb-t">判断题快刷</span>'
                      f'<span class="pb-d">同样的说法去掉重复、去掉讲解，只剩 {n} 条（{n_f} 条是错项）：只给「正确 / 错误」，提交后看答案</span></h2>'
                      '</section>')

    idx = 0
    store = []
    p2 = []
    for si, s in enumerate(secs):
        bg, ink = SEC_STYLE.get(s['name'], ('#eef0e9', '#3e4a42'))
        cnt = sum(len(sub['items']) for sub in s['subs'])
        p2.append(
            f'<section class="op-sec" id="sec-p{si + 1}">'
            f'<h2 class="sec-banner" style="--sb:{bg};--si:{ink}">'
            f'<span class="sb-t">{esc(s["name"])}</span>'
            f'<span class="sb-en">CHAPTER {si + 1:02d} / 判断</span>'
            f'<span class="sb-n">{cnt} 条</span></h2>')
        for sj, sub in enumerate(s['subs']):
            if sub['name']:
                p2.append(f'<h3 class="sub-banner" id="sub-p{si + 1}-{sj + 1}" '
                          f'style="--sb:{bg};--si:{ink}">{esc(sub["name"])}</h3>')
            cards = []
            for it in sub['items']:
                idx += 1
                cards.append(card_html(it, idx))
                store.append(store_html(exp_html(it['exp']), idx))
            p2.append('<div class="card-grid">' + ''.join(cards) + '</div>')
        p2.append('</section>')

    main_parts.append('<div class="op-part-body">' + ''.join(p2) + '</div>')
    main_parts.append('<div class="xstore" hidden aria-hidden="true">' + ''.join(store) + '</div>')
    main_parts.append('<footer class="op-foot"><p>卡片、说法、答案与解析均取自《27 考研政治一页纸 · 解题方法手册》，'
                      '仅重排版式，供自测复盘。</p>'
                      '<p><a href="/library/政治/解题手册">解题方法手册</a> · '
                      '<a href="/library/政治/">政治知识库</a> · '
                      '<a href="/politics/">政治真题练习</a></p></footer>')

    # ---------- 目录 ----------
    toc_rows = ['<a class="toc-i" href="#part-1"><i>壹</i><span>知识点卡片 · %d 张 / %d 条</span></a>' % (n_card, n_tf_item)]
    for sid, name in kp_secs:
        toc_rows.append(f'<a class="toc-i" href="#{sid}"><i>·</i><span>{esc(name)}</span></a>')
    toc_rows.append('<a class="toc-i" href="#part-2"><i>贰</i><span>判断题快刷 · %d 条</span></a>' % n)
    nav = ['<a class="op-nav-item lvl0" href="#contents">内容总览</a>',
           '<a class="op-nav-item lvl0" href="#part-1">第一部分 · 卡片就地自测</a>']
    for sid, name in kp_secs:
        nav.append(f'<a class="op-nav-item lvl1" href="#{sid}">{esc(name)}</a>')
    nav.append('<a class="op-nav-item lvl0" href="#part-2">第二部分 · 判断题快刷</a>')
    for si, s in enumerate(secs):
        nav.append(f'<a class="op-nav-item lvl1" href="#sec-p{si + 1}">{esc(s["name"])}</a>')
        for sj, sub in enumerate(s['subs']):
            if sub['name']:
                nav.append(f'<a class="op-nav-item lvl2" href="#sub-p{si + 1}-{sj + 1}">{esc(sub["name"])}</a>')

    toc = ('<section class="op-toc" id="contents">'
           '<h2 class="toc-title"><span class="toc-en">CONTENTS</span> / 目录</h2>'
           '<h3 class="toc-main">判断在卡片里，答案也在卡片里</h3>'
           f'<p class="toc-lead">第一部分是《解题方法手册》的全部 {n_card} 张知识点卡片，'
           '标题、编号、讲解、红字都按原样排版，只是把书里直接标好的 ✗/✔ 收起来了：'
           f'每条说法下面都有「正确 / 错误」，{n_tf_card} 张卡共 {n_tf_item} 条。'
           f'选完点「对照答案」，正确答案、真题来源和解析就地展开。'
           f'第二部分是同一批说法去重后的 {n} 条纯判断题，适合背完快刷。'
           '两处进度分开记，刷新不丢。</p>'
           '<div class="toc-cols"><div class="toc-blk"><h4 class="toc-h">内容 · 数量</h4>'
           '<div class="toc-list">' + ''.join(toc_rows) + '</div></div>'
           '<div class="toc-blk"><h4 class="toc-h">怎么用</h4>'
           '<div class="toc-quick"><a href="#part-1">卡片自测</a><a href="#part-2">快刷</a></div>'
           '<p class="toc-ch">先读卡上的讲解，再逐条判断</p>'
           '<p class="sec-note">红字只是书里标出的「墓碑词」，正确说法里也常有，'
           '判断依据是句子本身是否成立，别看到红字就判错。</p></div></div></section>')
    main_parts.insert(1, toc)

    body = ['<div class="op-wrap"><div class="op-layout">']
    body.append('<aside class="op-side" id="opSide">'
                '<button class="op-side-btn" id="opSideBtn" type="button" aria-expanded="false" '
                'aria-controls="opSideNav">目录 ▾</button>'
                '<div class="op-side-in"><div class="op-side-h"><p class="op-side-t">目录</p>'
                '<button class="op-side-hide" type="button" aria-label="隐藏目录" title="隐藏目录">✕</button></div>'
                '<nav class="op-side-nav" id="opSideNav">' + ''.join(nav) + '</nav></div></aside>')
    body.append('<div class="op-main">' + ''.join(main_parts) + '</div>')
    body.append('</div></div>')

    out = HEAD + '\n'.join(body) + \
        '\n<script src="/library/政治/sheet.js"></script>' \
        '\n<script src="/library/政治/tfcard.js"></script>\n</body>\n</html>\n'
    OUT_HTML.write_text(out, encoding='utf-8')
    OUT_CSS.write_text(CSS, encoding='utf-8')
    print('写出 %s（%.0f KB），原卡片 %d 张，判断 %d 条，章节 %d' %
          (OUT_HTML.name, len(out.encode()) / 1024, n_card, idx, len(secs)))


if __name__ == '__main__':
    main()
