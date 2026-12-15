#!/usr/bin/env node
/**
 * 将《27 考研数学终极预测（小崔说数）》OCR 清洗后的三科 Markdown
 * 构建为静态知识库页面并接入 kaoyan-hub/library/（首页目录、nav.json、search.json、主站首页）。
 *
 * 用法：node build-tools/build-xiaocui-predict.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import katex from './node_modules/katex/dist/katex.mjs';
import { marked } from './node_modules/marked/lib/marked.esm.js';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC_DIR = path.join(ROOT, 'build-tools', 'xiaocui-predict');
const SRC_ASSETS = path.join(SRC_DIR, 'assets');
const SITE = path.join(ROOT, 'kaoyan-hub');
const LIB = path.join(SITE, 'library');
const OUT_BASE_REL = '数一/4-终极预测';
const OUT_DIR = path.join(LIB, OUT_BASE_REL);
const OUT_ASSETS = path.join(LIB, 'assets', 'xiaocui-predict');
const VER = '20261215a';

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/* ─────────────────────────── 章节元数据（40 讲） ─────────────────────────── */

const PARTS = [
  {
    file: 'part1-gaoshu.md',
    dirSlug: '1-高等数学',
    dirLabel: '1 高等数学终极预测',
    shortSubject: '高等数学',
    subjectTag: '高数',
    chapters: [
      { slug: '01-常用反例与特例', title: '一、常用反例与特例', match: /^##\s+一、常用反例/ },
      { slug: '02-渐近线的计算', title: '二、渐近线的计算', match: /^##\s+二、渐近线/ },
      { slug: '03-反函数求导', title: '三、反函数求导', match: /^##\s+三、反函数求导/ },
      { slug: '04-高阶导数', title: '四、高阶导数', match: /^##\s+四、高阶导数/ },
      { slug: '05-定积分与二重积分比较大小', title: '五、定积分 / 二重积分比较大小', match: /^##\s+五、定积分/ },
      { slug: '06-特殊微分方程', title: '六、特殊微分方程', match: /^#\s+六、特殊微分方程/ },
      { slug: '07-隐函数存在定理', title: '七、隐函数存在定理', match: /^##\s+七、隐函数存在定理/ },
      { slug: '08-二阶混合偏导相等', title: '八、二阶混合偏导相等（fxy = fyx）', match: /^##\s+八、\$f_\{xy\}/ },
      { slug: '09-无条件极值', title: '九、无条件极值（AC - B² = 0）', match: /^##\s+九、无条件极值/ },
      { slug: '10-二重积分中值定理', title: '十、二重积分中值定理', match: /^#\s+十、二重积分中值定理/ },
      { slug: '11-轮换对称性的判断方法', title: '十一、轮换对称性的判断方法', match: /^##\s+十一、轮换对称性/ },
      { slug: '12-积分的几何与物理应用', title: '十二、积分的几何与物理应用', match: /^##\s+十二、积分的几何与物理应用/ },
      { slug: '13-幂级数求和', title: '十三、幂级数求和（数一 & 数三）', match: /^##\s+十三、幂级数求和/ },
      { slug: '14-傅里叶级数', title: '十四、傅里叶级数（仅数一）', match: /^#\s+十四、傅里叶级数/ },
      { slug: '15-空间解析几何', title: '十五、空间解析几何（仅数一）', match: /^#\s+十五、空间解几/ },
      { slug: '16-线面积分', title: '十六、线面积分（仅数一）', match: /^##\s+十六、线面积分/ },
    ],
  },
  {
    file: 'part2-xiandai.md',
    dirSlug: '2-线性代数',
    dirLabel: '2 线性代数终极预测',
    shortSubject: '线性代数',
    subjectTag: '线代',
    chapters: [
      { slug: '01-线代常见反例与特例', title: '一、线代常见反例与特例', match: /^##\s+一、线代常见反例/ },
      { slug: '02-反对称矩阵', title: '二、反对称矩阵', match: /^##\s+二、反对称矩阵/ },
      { slug: '03-伴随矩阵', title: '三、伴随矩阵', match: /^##\s+三、伴随矩阵/ },
      { slug: '04-矩阵的秩', title: '四、矩阵的秩', match: /^#\s+四、矩阵的秩/ },
      { slug: '05-初等变换的进阶理解', title: '五、初等变换的进阶理解', match: /^#\s+五、初等变换/ },
      { slug: '06-向量组等价', title: '六、向量组等价', match: /^#\s+六、向量组等价/ },
      { slug: '07-克拉默法则', title: '七、克拉默法则', match: /^##\s+七、克拉默法则/ },
      { slug: '08-方程组同解与公共解', title: '八、方程组同解与公共解', match: /^##\s+八、方程组同解/ },
      { slug: '09-特征值与特征向量', title: '九、特征值与特征向量', match: /^#\s+九、特征值/ },
      { slug: '10-相似与相似对角化', title: '十、相似与相似对角化', match: /^##\s+十、相似与相似对角化/ },
      { slug: '11-二次型', title: '十一、二次型', match: /^##\s+十一、二次型/ },
      { slug: '12-向量空间与过渡矩阵', title: '十二、向量空间、基向量、过渡矩阵（仅数一）', match: /^##\s+十二、向量空间/ },
      { slug: '13-方程组与空间平面的位置关系', title: '十三、方程组与空间平面的位置关系（仅数一）', match: /^#\s+十三、方程组与空间平面/ },
      { slug: '14-向量组与空间直线位置关系', title: '十四、向量组与空间直线位置关系（仅数一）', match: /^##\s+十四、向量组与空间直线/ },
    ],
  },
  {
    file: 'part3-gailv.md',
    dirSlug: '3-概率统计',
    dirLabel: '3 概率统计终极预测',
    shortSubject: '概率统计',
    subjectTag: '概率论',
    chapters: [
      { slug: '01-泊松近似', title: '一、泊松近似', match: /^##\s+一、泊松近似/ },
      { slug: '02-正态分布相关的重要结论', title: '二、正态分布相关的重要结论', match: /^##\s+二、正态分布/ },
      { slug: '03-二维混合型随机变量函数分布', title: '三、二维混合型随机变量函数分布', match: /^##\s+三、二维混合型/ },
      { slug: '04-全期望与全方差', title: '四、全期望与全方差', match: /^#\s+四、全期望/ },
      { slug: '05-切比雪夫不等式', title: '五、切比雪夫不等式', match: /^#\s+五、切比雪夫不等式/ },
      { slug: '06-大数定律', title: '六、大数定律', match: /^##\s+六、大数定律/ },
      { slug: '07-中心极限定理', title: '七、中心极限定理', match: /^#\s+七、中心极限定理/ },
      { slug: '08-经验分布函数', title: '八、经验分布函数（数三）', match: /^##\s+八、经验分布函数/ },
      { slug: '09-点估计的评选标准', title: '九、点估计的评选标准（数一）', match: /^##\s+九、点估计/ },
      { slug: '10-区间估计与假设检验', title: '十、区间估计与假设检验（数一）', match: /^##\s+十、区间估计/ },
    ],
  },
];

/* ─────────────────────────── Markdown 拆分 ─────────────────────────── */

function splitPartIntoChapters(part) {
  const raw = fs.readFileSync(path.join(SRC_DIR, part.file), 'utf8');
  const lines = raw.split(/\r?\n/);
  const hits = [];

  for (const ch of part.chapters) {
    const idx = lines.findIndex((l) => ch.match.test(l.trim()));
    if (idx < 0) {
      throw new Error(`未找到章节标题：${part.file} -> ${ch.title}`);
    }
    hits.push({ ch, idx });
  }
  // Ensure monotonically increasing order
  for (let i = 1; i < hits.length; i++) {
    if (hits[i].idx <= hits[i - 1].idx) {
      throw new Error(`章节顺序错乱：${part.file} -> ${hits[i].ch.title}`);
    }
  }

  return hits.map((h, i) => {
    const start = h.idx + 1;
    const end = i + 1 < hits.length ? hits[i + 1].idx : lines.length;
    const md = lines.slice(start, end).join('\n').trim();
    const p = `${OUT_BASE_REL}/${part.dirSlug}/${h.ch.slug}`;
    return {
      part,
      slug: h.ch.slug,
      title: h.ch.title,
      md,
      p,
      u: '/library/' + encodeURI(p),
      g: `数一/终极预测/${part.dirLabel}`,
    };
  });
}

/* ─────────────────────────── 标题与正文结构化 ─────────────────────────── */

function slugifyId(raw) {
  const plain = String(raw)
    .replace(/\$\$[\s\S]*?\$\$/g, '')
    .replace(/\$[^$\n]*\$/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/[`*_~=]/g, '')
    .replace(/[\\/#?%^&{}[\]()'"“”‘’]/g, ' ')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[-.]+|[-.]+$/g, '');
  return plain || 'section';
}

function preprocessBodyMarkdown(md) {
  const lines = md.split('\n');
  const out = [];

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    const trimmed = line.trim();

    // 1. Convert headings like "## 【答案】..." / "## 【解析】" to regular markers (so they don't pollute TOC)
    if (/^#{1,6}\s+【答案】/.test(trimmed)) {
      out.push(trimmed.replace(/^#{1,6}\s+/, ''));
      continue;
    }
    if (/^#{1,6}\s+【解析】/.test(trimmed)) {
      out.push(trimmed.replace(/^#{1,6}\s+/, ''));
      continue;
    }
    // Convert bullet-prefixed headings like "## - 第一型曲线积分计算总结" -> "## 第一型曲线积分计算总结"
    if (/^#{1,6}\s+-\s+/.test(trimmed)) {
      const text = trimmed.replace(/^#{1,6}\s+-\s+/, '');
      if (text.length > 26 && /[！!。]/.test(text)) {
        out.push(`> **提示**：${text}`);
      } else {
        out.push(`## ${text}`);
      }
      continue;
    }
    // Normalize section headings:
    // - Top-level subsections like (一), 【...】 -> ##
    // - Sub-items like (1), ①, 1、 -> ###
    const hm = /^(#{1,6})\s+(.+)$/.exec(trimmed);
    if (hm) {
      const text = hm[2].trim();
      if (/^(?:[（(]\d+[）)]|[①②③④⑤⑥⑦⑧⑨⑩]|\d+[、.])/.test(text)) {
        out.push(`### ${text}`);
      } else if (text.length > 28 && !text.startsWith('【') && !text.startsWith('(') && !text.startsWith('（')) {
        // Long sentence mistakenly promoted to heading by OCR -> render as callout/bold
        out.push(`**${text}**`);
      } else {
        out.push(`## ${text}`);
      }
      continue;
    }

    out.push(line);
  }
  return out.join('\n');
}

/* ─────────────────────────── KaTeX + Marked 渲染 ─────────────────────────── */

let katexErrors = [];

function renderMarkdownWithKatex(md, noteLabel) {
  const mathTokens = [];
  const putMath = (tex, displayMode) => {
    const idx = mathTokens.length;
    try {
      const rendered = katex.renderToString(tex.trim(), {
        displayMode,
        throwOnError: true,
        strict: 'ignore',
      });
      mathTokens.push(displayMode ? `<div class="math-display">${rendered}</div>` : rendered);
    } catch (e) {
      katexErrors.push(`${noteLabel}: ${e.message} :: ${tex.slice(0, 80)}`);
      mathTokens.push(`<span class="math-error">${esc(tex)}</span>`);
    }
    return `XCMATHTOKEN${idx}END`;
  };

  // 1. Protect display math $$...$$
  let s = md.replace(/\$\$([\s\S]*?)\$\$/g, (_, tex) => putMath(tex, true));

  // 2. Protect inline math $...$ (including inside raw HTML tables!)
  s = s.replace(/(?<!\\)\$([^$\n]+?)(?<!\\)\$/g, (_, tex) => putMath(tex, false));

  // 3. Rewrite asset paths to /library/assets/xiaocui-predict/
  s = s.replace(/(!\[[^\]]*\])\(assets\/([^)]+)\)/g, '$1(/library/assets/xiaocui-predict/$2)');
  s = s.replace(/src="assets\/([^"]+)"/g, 'src="/library/assets/xiaocui-predict/$1"');

  // 4. Configure marked renderer for headings (IDs for TOC) & figures
  const usedIds = new Map();
  const headings = [];
  const renderer = new marked.Renderer();

  renderer.heading = function (arg1, arg2) {
    const isObj = arg1 && typeof arg1 === 'object' && 'depth' in arg1;
    const depth = isObj ? arg1.depth : arg2;
    const inner = isObj ? this.parser.parseInline(arg1.tokens) : String(arg1);
    const plainForId = inner.replace(/XCMATHTOKEN\d+END/g, '').replace(/<[^>]*>/g, '').trim();
    let id = slugifyId(plainForId);
    const cnt = usedIds.get(id) || 0;
    usedIds.set(id, cnt + 1);
    if (cnt) id = `${id}-${cnt}`;
    if (depth === 2 || depth === 3) {
      headings.push({ level: depth, text: plainForId, id });
    }
    return `<h${depth} id="${esc(id)}">${inner}</h${depth}>\n`;
  };

  renderer.image = function (arg1, arg2, arg3) {
    const isObj = arg1 && typeof arg1 === 'object' && 'href' in arg1;
    const href = isObj ? arg1.href : arg1;
    const text = isObj ? arg1.text : arg3;
    const alt = esc(text || '');
    const cap = text ? `<figcaption>${alt}</figcaption>` : '';
    return `<figure class="note-fig xc-fig"><img src="${esc(href)}" alt="${alt}" loading="lazy" decoding="async">${cap}</figure>`;
  };

  let html = marked.parse(s, { renderer, gfm: true, breaks: false });

  // Unwrap <p><figure ...>...</figure></p>
  html = html.replace(/<p>\s*(<figure class="note-fig xc-fig">[\s\S]*?<\/figure>)\s*<\/p>/g, '$1');

  // Restore math tokens
  html = html.replace(/XCMATHTOKEN(\d+)END/g, (_, idx) => mathTokens[Number(idx)]);

  // Post-process HTML blocks to structure 例题 / 【答案】 / 【解析】 / 【注】 cleanly!
  const structured = structureExamplesAndSolutions(html);

  return { html: structured.html, headings, solCount: structured.solCount };
}

/**
 * 将正文中的「例、…」标出例题标签，并把紧随其后的「【答案】…」「【解析】…」
 * 包进可折叠的 <details class="callout callout-note xc-sol" open> 中，
 * 既方便通读，也可一键全部收起做自测。
 */
function structureExamplesAndSolutions(html) {
  // Split into top-level HTML chunks cleanly using regex on block tags
  const blockRe = /<(h[1-6]|p|ul|ol|table|figure|blockquote|div|pre)\b[^>]*>[\s\S]*?<\/\1>/g;
  const blocks = [];
  let last = 0;
  let m;
  while ((m = blockRe.exec(html)) !== null) {
    if (m.index > last) {
      const gap = html.slice(last, m.index).trim();
      if (gap) blocks.push(gap);
    }
    blocks.push(m[0]);
    last = m.index + m[0].length;
  }
  if (last < html.length) {
    const tail = html.slice(last).trim();
    if (tail) blocks.push(tail);
  }

  const out = [];
  let solCount = 0;
  let i = 0;

  const isExampleStart = (b) => /^<p>\s*例[、.：:（(【]/.test(b);
  const isAnswerLine = (b) => /^<p>\s*【答案】/.test(b);
  const isSolStart = (b) => /^<p>\s*【解析】/.test(b);
  const isNoteLine = (b) => /^<p>\s*【注】/.test(b);
  const isHeading = (b) => /^<h[1-6]\b/.test(b);

  while (i < blocks.length) {
    const cur = blocks[i];

    // Style 例、... prompt lead
    if (isExampleStart(cur)) {
      const styled = cur.replace(
        /^<p>\s*例[、.：:]?\s*/,
        '<p class="xc-ex"><span class="xc-ex-badge">例题</span> '
      );
      out.push(styled);
      i++;
      continue;
    }

    // Style 【注】... callout
    if (isNoteLine(cur)) {
      const body = cur.replace(/^<p>\s*【注】\s*/, '<p>');
      out.push(`<div class="callout callout-tip xc-note"><div class="callout-title">注</div><div class="callout-body">${body}</div></div>`);
      i++;
      continue;
    }

    // Group 【答案】 + 【解析】... until next 例题 / heading / 【注】
    if (isAnswerLine(cur) || isSolStart(cur)) {
      const solParts = [];
      let ansLabel = '查看解析';

      if (isAnswerLine(cur)) {
        ansLabel = '查看答案与解析';
        solParts.push(
          cur.replace(/^<p>\s*【答案】\s*/, '<p class="xc-ans"><strong>答案：</strong>')
        );
        i++;
      }

      if (i < blocks.length && isSolStart(blocks[i])) {
        const solHead = blocks[i];
        const restInSameP = solHead.replace(/^<p>\s*【解析】\s*/, '').replace(/<\/p>$/, '').trim();
        if (restInSameP) {
          solParts.push(`<p><strong>解析：</strong>${restInSameP}</p>`);
        } else {
          solParts.push(`<p class="xc-sol-label"><strong>解析：</strong></p>`);
        }
        i++;
        // Collect all subsequent blocks belonging to this solution
        while (
          i < blocks.length &&
          !isExampleStart(blocks[i]) &&
          !isHeading(blocks[i]) &&
          !isAnswerLine(blocks[i]) &&
          !isSolStart(blocks[i]) &&
          !isNoteLine(blocks[i])
        ) {
          solParts.push(blocks[i]);
          i++;
        }
      }

      solCount++;
      out.push(
        `<details class="callout callout-note xc-sol" open>` +
          `<summary>${ansLabel}</summary>` +
          `<div class="callout-body">${solParts.join('\n')}</div>` +
        `</details>`
      );
      continue;
    }

    out.push(cur);
    i++;
  }

  return { html: out.join('\n'), solCount };
}

/* ─────────────────────────── 页面模板 ─────────────────────────── */

function renderNoteHtml(note, rendered, prev, next) {
  const { part, title } = note;
  const solBtn =
    rendered.solCount > 0
      ? `<button type="button" class="xc-toggle-btn" id="xcToggleSol" data-state="open" title="一键折叠或展开本页全部例题解析">收起全部解析（${rendered.solCount}）</button>`
      : '';

  const pagerHtml =
    prev || next
      ? `<nav class="pager">` +
        (prev ? `<a class="pg prev" href="${esc(prev.u)}"><span>上一篇</span>${esc(prev.title)}</a>` : '<span></span>') +
        (next ? `<a class="pg next" href="${esc(next.u)}"><span>下一篇</span>${esc(next.title)}</a>` : '') +
        `</nav>`
      : '';

  const solScript =
    rendered.solCount > 0
      ? `<script>
(function(){
  var btn=document.getElementById('xcToggleSol');
  if(!btn)return;
  var sols=[].slice.call(document.querySelectorAll('details.xc-sol'));
  function sync(){
    var anyOpen=sols.some(function(d){return d.open;});
    btn.dataset.state=anyOpen?'open':'closed';
    btn.textContent=(anyOpen?'收起全部解析（':'展开全部解析（')+sols.length+'）';
  }
  btn.addEventListener('click',function(){
    var open=btn.dataset.state!=='open';
    sols.forEach(function(d){d.open=open;});
    sync();
  });
  document.getElementById('prose').addEventListener('toggle',sync,true);
})();
</script>`
      : '';

  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<link rel="icon" type="image/png" sizes="32x32" href="/img/icons/f/search-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/img/icons/f/search-16.png">
<link rel="apple-touch-icon" href="/img/icons/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<title>${esc(title)} · 27 数学终极预测 · 知识库</title>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link rel="stylesheet" href="/vendor/katex/katex.min.css">
<link rel="stylesheet" href="/site.css?v=${VER}">
<link rel="stylesheet" href="/library/note.css?v=${VER}">
<script src="/countdown.js?v=${VER}" defer></script>
<script id="ky-theme-init">(function(){try{var t=localStorage.getItem('kaoyan.theme.v1'),f=localStorage.getItem('kaoyan.fontsize.v1'),r=document.documentElement;if(t&&t!=='classic'){r.setAttribute('data-style',t);r.setAttribute('data-theme',(t==='glass'||t==='sage'||t==='eink')?'light':'dark');}if(f&&f!=='md')r.setAttribute('data-fontsize',f);}catch(e){}})();</script>
<link rel="stylesheet" href="/theme.css?v=${VER}">
</head>
<body class="note-page">

<nav class="sitebar" aria-label="站点导航">
  <a class="sb-brand" href="/">考研资料总库</a>
  <a class="ghbtn" href="https://github.com/3456038583-gif/kaoyan-hub" target="_blank" rel="noopener noreferrer" title="GitHub 仓库" aria-label="GitHub 仓库"><svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg><span>GitHub</span></a>
  <div class="sb-links">
    <a href="/math/">考研数学</a>
    <a href="/exam/">考研英语</a>
    <a href="/politics/">考研政治</a>
    <a href="/vocab/">英语词汇</a>
    <a href="/library/" class="on">知识库</a>
    <a href="/export/">备份 · 桌面版</a>
  </div>
</nav>
<div class="lib-layout">
  <aside class="lib-side" id="libSide" aria-label="知识库目录">
    <div class="side-head">
      <a href="/library/">知识库</a>
      <a href="/export/">备份 · 桌面版</a>
      <button type="button" class="side-toggle" id="sideToggle" aria-expanded="false">目录</button>
    </div>
    <div class="side-search">
      <input id="sideQ" type="search" placeholder="搜索笔记…" autocomplete="off" aria-label="搜索笔记">
      <div class="side-results" id="sideResults" hidden></div>
    </div>
    <div class="side-tree" id="sideTree"></div>
  </aside>
  <main class="note-main">
    <nav class="crumbs"><a href="/library/">知识库</a> <span class="sep">/</span> <a href="/library/#xiaocui-yuce">27 数学终极预测</a> <span class="sep">/</span> <span>${esc(part.shortSubject)}</span></nav>
    <article class="note-article">
      <header class="note-head">
        <span class="badge">终极预测</span>
        <h1>${esc(title)}</h1>
        <div class="note-meta">
          <span class="tag">#小崔说数</span>
          <span class="tag">#27终极预测</span>
          <span class="tag">#${esc(part.subjectTag)}</span>
          ${solBtn}
        </div>
      </header>
      <div class="prose" id="prose">
${rendered.html}
      </div>
      ${pagerHtml}
    </article>
  </main>
  <aside class="note-toc" aria-label="本篇目录"><div class="toc-title">本篇目录</div><div id="toc"></div></aside>
</div>
<script src="/library/note.js?v=${VER}"></script>
<script src="/library/note-search.js?v=${VER}" defer></script>
${solScript}
</body>
</html>
`;
}

/* ─────────────────────────── 主流程 ─────────────────────────── */

// 1. Copy verified figures into kaoyan-hub/library/assets/xiaocui-predict/
fs.rmSync(OUT_ASSETS, { recursive: true, force: true });
fs.mkdirSync(OUT_ASSETS, { recursive: true });
const assetFiles = fs.readdirSync(SRC_ASSETS).filter((f) => !f.startsWith('.'));
for (const f of assetFiles) {
  fs.copyFileSync(path.join(SRC_ASSETS, f), path.join(OUT_ASSETS, f));
}

// 2. Parse all 40 chapters
const allNotes = [];
for (const part of PARTS) {
  allNotes.push(...splitPartIntoChapters(part));
}
console.log(`Parsed ${allNotes.length} chapters across ${PARTS.length} subjects.`);

// 3. Render & write 40 HTML files
fs.rmSync(OUT_DIR, { recursive: true, force: true });
const searchEntries = [];

allNotes.forEach((note, idx) => {
  const pre = preprocessBodyMarkdown(note.md);
  const rendered = renderMarkdownWithKatex(pre, `${note.part.shortSubject}/${note.title}`);
  const prev = allNotes[idx - 1] || null;
  const next = allNotes[idx + 1] || null;
  const html = renderNoteHtml(note, rendered, prev, next);

  const dest = path.join(LIB, note.p + '.html');
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html, 'utf8');

  // Plain text snippet for search.json
  const plainText = note.md
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$/g, ' ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}_^#>*`|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  searchEntries.push({
    t: `${note.title}（${note.part.shortSubject}终极预测）`,
    u: note.u,
    p: note.p,
    g: note.g,
    y: '终极预测',
    k: `小崔说数 终极预测 27考研 数学 ${note.part.shortSubject} ${note.part.subjectTag}`,
    a: '小崔说数 终极预测',
    h: rendered.headings.map((h) => h.text).join(' '),
    x: plainText.slice(0, 1400),
  });
});

if (katexErrors.length) {
  console.error('KaTeX 渲染出错：');
  for (const e of katexErrors) console.error('  ' + e);
  process.exit(1);
}
console.log(`✓ 40 HTML pages rendered with 0 KaTeX errors -> ${OUT_DIR}`);

// 4. Update kaoyan-hub/library/nav.json
const navPath = path.join(LIB, 'nav.json');
const nav = JSON.parse(fs.readFileSync(navPath, 'utf8'));
const mathNode = (nav.d || []).find((x) => x.p === '数一');
if (!mathNode) throw new Error('nav.json 中未找到 数一 节点');
mathNode.d = (mathNode.d || []).filter((x) => x.p !== OUT_BASE_REL);
mathNode.d.push({
  n: '4 终极预测（小崔说数）',
  p: OUT_BASE_REL,
  d: PARTS.map((part) => ({
    n: part.dirLabel,
    p: `${OUT_BASE_REL}/${part.dirSlug}`,
    d: [],
    f: allNotes
      .filter((n) => n.part === part)
      .map((n) => ({ t: n.title, u: n.u, y: '终极预测', p: n.p })),
  })),
  f: [],
});
fs.writeFileSync(navPath, JSON.stringify(nav), 'utf8');
console.log('✓ Updated library/nav.json');

// 5. Update kaoyan-hub/library/search.json
const searchPath = path.join(LIB, 'search.json');
const search = JSON.parse(fs.readFileSync(searchPath, 'utf8'));
const keptSearch = search.filter((it) => !String(it.p || '').startsWith(OUT_BASE_REL + '/'));
const newSearch = [...keptSearch, ...searchEntries];
fs.writeFileSync(searchPath, JSON.stringify(newSearch), 'utf8');
console.log(`✓ Updated library/search.json (${keptSearch.length} -> ${newSearch.length} items)`);

// 6. Update kaoyan-hub/library/index.html
const libIndexPath = path.join(LIB, 'index.html');
let libIndex = fs.readFileSync(libIndexPath, 'utf8');

// Build the <section class="lib-col" id="xiaocui-yuce" data-subject="math"> block
const yuceSection =
  `<section class="lib-col" id="xiaocui-yuce" data-subject="math">` +
  `<h2>27 考研数学终极预测（小崔说数）<small>${allNotes.length} 篇</small></h2>` +
  PARTS.map((part) => {
    const list = allNotes.filter((n) => n.part === part);
    const lis = list
      .map(
        (n) =>
          `<li><a href="${esc(n.u)}" data-type="终极预测"><span class="li-title">${esc(n.title)}</span><span class="badge">终极预测</span></a></li>`
      )
      .join('');
    return `<details class="chapter" open><summary><span class="ch-name">${esc(part.dirLabel)}</span><span class="ch-count">${list.length}</span></summary><ul>${lis}</ul></details>`;
  }).join('') +
  `</section>`;

// Remove any previously injected xiaocui-yuce section
libIndex = libIndex.replace(/<section class="lib-col" id="xiaocui-yuce"[\s\S]*?<\/section>/g, '');

// Insert right before <section class="lib-col" id="yingyi"
const yingyiAnchor = '<section class="lib-col" id="yingyi"';
if (!libIndex.includes(yingyiAnchor)) {
  throw new Error('library/index.html 中未找到 id="yingyi" 锚点');
}
libIndex = libIndex.replace(yingyiAnchor, yuceSection + yingyiAnchor);

// Update subtitle summary line
const totalNotes = newSearch.length;
libIndex = libIndex.replace(
  /<p class="lib-sub">[\s\S]*?<\/p>/,
  `<p class="lib-sub">收录 ${totalNotes} 篇笔记：高数 141 篇、线代 72 篇、概率论 37 篇、27 数学终极预测（小崔说数）${allNotes.length} 篇、英语一 7 篇（大作文 4 · 小作文 3）；政治一页纸手册与习题已直驻「考研政治」板块。</p>`
);

// Update static version query params on library/index.html
libIndex = libIndex
  .replace(/\/library\/note\.css(\?v=[^"]*)?/g, `/library/note.css?v=${VER}`)
  .replace(/\/library\/index\.js(\?v=[^"]*)?/g, `/library/index.js?v=${VER}`);

fs.writeFileSync(libIndexPath, libIndex, 'utf8');
console.log(`✓ Updated library/index.html (total ${totalNotes} notes)`);

// 7. Bump cache-bust query params in library/note.js, library/note-search.js, library/index.js
const bumpVer = (filePath, pattern, repl) => {
  const txt = fs.readFileSync(filePath, 'utf8');
  const next = txt.replace(pattern, repl);
  fs.writeFileSync(filePath, next, 'utf8');
};
bumpVer(path.join(LIB, 'note.js'), /\/library\/nav\.json(\?v=[^'"]*)?/g, `/library/nav.json?v=${VER}`);
bumpVer(path.join(LIB, 'note-search.js'), /\/library\/search\.json(\?v=[^'"]*)?/g, `/library/search.json?v=${VER}`);
bumpVer(path.join(LIB, 'index.js'), /\/library\/search\.json(\?v=[^'"]*)?/g, `/library/search.json?v=${VER}`);
console.log(`✓ Bumped nav.json & search.json version to ?v=${VER}`);

// 8. Append minimal 6-theme-compatible styles to library/note.css (idempotent block)
const noteCssPath = path.join(LIB, 'note.css');
let noteCss = fs.readFileSync(noteCssPath, 'utf8');
const CSS_START = '/* ── 小崔终极预测（xc-*） ── */';
const CSS_END = '/* ── /小崔终极预测 ── */';
const xcCssBlock = `${CSS_START}
.xc-fig { text-align: center; }
.xc-fig img {
  max-width: min(100%, 680px);
  background: #fff;
  padding: 6px;
  border-radius: 6px;
  border: 1px solid var(--line);
}
.prose td img {
  max-width: 140px;
  background: #fff;
  padding: 4px;
  border-radius: 4px;
  border: 1px solid var(--line);
  vertical-align: middle;
}
.xc-ex {
  margin-top: 1.25em !important;
  padding-top: .85em;
  border-top: 1px dashed var(--line);
}
.xc-ex-badge {
  display: inline-block;
  font-size: 11.5px;
  line-height: 1.5;
  padding: 0 7px;
  margin-right: 6px;
  border-radius: 4px;
  background: var(--accent);
  color: var(--accent-ink, #fff);
  font-weight: 600;
  vertical-align: 1px;
}
.xc-sol { margin: .65em 0 1.15em; }
.xc-sol > summary { user-select: none; }
.xc-ans { margin-top: .3em !important; }
.xc-toggle-btn {
  margin-left: auto;
  appearance: none;
  cursor: pointer;
  font-family: var(--sans);
  font-size: 12px;
  line-height: 1.4;
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--muted);
  transition: color .15s, border-color .15s, background .15s;
}
.xc-toggle-btn:hover {
  color: var(--accent);
  border-color: var(--accent);
  background: var(--accent-soft);
}
${CSS_END}`;

if (noteCss.includes(CSS_START)) {
  noteCss = noteCss.replace(new RegExp(`${CSS_START.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[\\s\\S]*?${CSS_END.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`), xcCssBlock);
} else {
  noteCss = noteCss.trimEnd() + '\n\n' + xcCssBlock + '\n';
}
fs.writeFileSync(noteCssPath, noteCss, 'utf8');
console.log('✓ Updated library/note.css');

// 9. Update kaoyan-hub/index.html (total notes count + 知识库目录 entry)
const hubIndexPath = path.join(SITE, 'index.html');
let hubIndex = fs.readFileSync(hubIndexPath, 'utf8');
hubIndex = hubIndex.replace(/(<b data-stat="notes">)\d+(<\/b>)/, `$1${totalNotes}$2`);
hubIndex = hubIndex.replace(
  /<p>高数、线代、概率论的知识框架与解题方法，旁及英语一大小作文模板与真题带练，支持全文搜索与按科目筛选。<\/p>/,
  '<p>高数、线代、概率论的知识框架与解题方法，新增小崔说数《27 考研数学终极预测》全 40 讲，旁及英语一大小作文模板与真题带练，支持全文搜索与按科目筛选。</p>'
);

const yuceColStart = '<!-- xc-yuce-col -->';
const yuceColEnd = '<!-- /xc-yuce-col -->';
const yuceColHtml = `${yuceColStart}
        <section class="col">
          <h3>27 数学终极预测 <small><span data-stat="yuce">${allNotes.length}</span> 篇 · 小崔说数</small></h3>
          <ul>
            <li><a href="/library/#xiaocui-yuce">高等数学终极预测（16 讲 · 反例、特殊方程、线面积分等）</a></li>
            <li><a href="/library/#xiaocui-yuce">线性代数终极预测（14 讲 · 秩、相似对角化、二次型、空间位置等）</a></li>
            <li><a href="/library/#xiaocui-yuce">概率统计终极预测（10 讲 · 混合分布、大数定律、区间估计等）</a></li>
          </ul>
        </section>
        ${yuceColEnd}`;

if (hubIndex.includes(yuceColStart)) {
  hubIndex = hubIndex.replace(new RegExp(`${yuceColStart}[\\s\\S]*?${yuceColEnd}`), yuceColHtml);
} else {
  const gailvClose = `            <li><a href="/library/#gailv">8 假设检验</a></li>\n          </ul>\n        </section>`;
  if (!hubIndex.includes(gailvClose)) {
    throw new Error('kaoyan-hub/index.html 中未找到概率论目录锚点');
  }
  hubIndex = hubIndex.replace(gailvClose, gailvClose + '\n\n        ' + yuceColHtml);
}
fs.writeFileSync(hubIndexPath, hubIndex, 'utf8');
console.log('✓ Updated kaoyan-hub/index.html');
