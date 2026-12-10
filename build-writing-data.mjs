#!/usr/bin/env node
/**
 * 生成 kaoyan-hub/exam/writing-data.js
 * 整合：
 *  1. 2006–2026 英语（一）历年大小作文完整真题 Directions + 原题图 + 考情 + 知识库模板高亮范文 + 常规参考范文
 *  2. 3 篇近年英语（二）图表真题按英语（一）标准改编（2026 / 2024 / 2023）+ 知识库模板高亮范文
 *  3. 知识库大小作文交互式模板工作台数据（按第一段/第二段/第三段去重拆解）+ 语料与图表词库速查
 */
import fs from 'node:fs';
import path from 'node:path';
import { WRITING_BLOCKS } from './writing-blocks.mjs';

const SITE = process.env.SITE_DIR || path.join(process.env.HOME, 'File_no_iCloud/kaoyan-website/kaoyan-hub');
const DATA_DIR = path.join(SITE, 'exam/data');
const OUT_FILE = path.join(SITE, 'exam/writing-data.js');

function loadWindowScript(file, key) {
  const code = fs.readFileSync(file, 'utf8');
  const w = {};
  (new Function('window', code))(w);
  return w[key];
}

const ESSAYS = loadWindowScript(path.join(SITE, 'exam/essays.js'), '__ESSAYS__');
const TOPICS = loadWindowScript(path.join(SITE, 'exam/topics.js'), '__TOPICS__');

// 2006–2026 英语一历年考情元数据（源自知识库考情速查表）
const Y1_BIG_META = {
  2026: { title: '养老机器人接受度与关注点', theme: '社会+科技', sentiment: '中立', struct: 'phenom', structLabel: '现象+原因 / 建议', form: '双图表（饼图+柱图）', isChart: true, avg: '' },
  2025: { title: '全国居民百户耐用消费品拥有量', theme: '社会现象', sentiment: '正面', struct: 'phenom', structLabel: '现象+原因分析', form: '纯表格', isChart: true, avg: '' },
  2024: { title: '公园数量增加与全民健身', theme: '社会现象', sentiment: '正面', struct: 'phenom', structLabel: '现象+原因分析', form: '图文结合（图画+柱图）', isChart: true, avg: '' },
  2023: { title: '龙舟赛越来越热闹（传统文化）', theme: '文化教育', sentiment: '正面', struct: 'phenom', structLabel: '现象+原因分析', form: '单图画', isChart: false, avg: '' },
  2022: { title: '打破专业限制，全面提升自我', theme: '文化教育', sentiment: '中立', struct: 'view', structLabel: '观点+论证', form: '单图双主体', isChart: false, avg: '' },
  2021: { title: '坚持自己的梦想（学唱戏）', theme: '道德品质', sentiment: '正面', struct: 'view', structLabel: '观点+论证', form: '单图双主体', isChart: false, avg: '10.16' },
  2020: { title: '习惯（尽早完成 vs 拖延）', theme: '道德品质', sentiment: '中立', struct: 'view', structLabel: '观点+论证', form: '双图对比', isChart: false, avg: '10.42' },
  2019: { title: '途中（登山放弃 vs 坚持）', theme: '道德品质', sentiment: '中立', struct: 'view', structLabel: '观点+论证', form: '单图双主体', isChart: false, avg: '10.60' },
  2018: { title: '选课进行时（难课 vs 水课）', theme: '文化教育', sentiment: '负面', struct: 'prob', structLabel: '问题+解决 / 观点', form: '单图单主体', isChart: false, avg: '9.76' },
  2017: { title: '“有书”与“读书”', theme: '文化教育', sentiment: '中立', struct: 'view', structLabel: '观点+论证', form: '双图对比', isChart: false, avg: '10.34' },
  2016: { title: '榜样的力量（严父 vs 伴读）', theme: '社会美德', sentiment: '正面', struct: 'view', structLabel: '观点+论证', form: '双图对比', isChart: false, avg: '9.68' },
  2015: { title: '手机时代（聚会低头玩手机）', theme: '网络科技', sentiment: '中立', struct: 'prob', structLabel: '问题+解决方案', form: '单图多主体', isChart: false, avg: '10.86' },
  2014: { title: '亲子关系——“相携”', theme: '社会美德', sentiment: '正面', struct: 'view', structLabel: '观点+论证', form: '双图对比', isChart: false, avg: '10.84' },
  2013: { title: '毕业生面临选择（十字路口）', theme: '文化教育', sentiment: '中立', struct: 'view', structLabel: '观点+论证', form: '单图单主体', isChart: false, avg: '10.82' },
  2012: { title: '乐观与悲观（半瓶水）', theme: '道德品质', sentiment: '正面', struct: 'view', structLabel: '观点+论证', form: '单图双主体', isChart: false, avg: '' },
  2011: { title: '旅程之“余”（旅游河水污染）', theme: '环境健康', sentiment: '负面', struct: 'prob', structLabel: '问题+解决方案', form: '单图双主体', isChart: false, avg: '' },
  2010: { title: '文化火锅（文化交流融合）', theme: '文化教育', sentiment: '正面', struct: 'phenom', structLabel: '现象+原因 / 观点', form: '单图画', isChart: false, avg: '' },
  2009: { title: '网络的“近”与“远”', theme: '网络科技', sentiment: '中立', struct: 'view', structLabel: '观点+论证 / 对比', form: '单图画', isChart: false, avg: '' },
  2008: { title: '合作的重要性（残疾人互助）', theme: '道德品质', sentiment: '正面', struct: 'view', structLabel: '观点+论证', form: '单图双主体', isChart: false, avg: '' },
  2007: { title: '自信（点球与守门员）', theme: '道德品质', sentiment: '正面', struct: 'view', structLabel: '观点+论证', form: '单图双主体', isChart: false, avg: '' },
  2006: { title: '追星（模仿偶像外表）', theme: '社会现象', sentiment: '中立', struct: 'prob', structLabel: '问题 / 观点+论证', form: '双图对比', isChart: false, avg: '' },
};

const Y1_SMALL_META = {
  2026: { title: '回复朋友：介绍中国家庭手写家书与参观安排', cat: 'reply', catLabel: '回复/介绍类', genre: '回信（介绍+答复）', tplId: 'small-reply' },
  2025: { title: '回复同学：青年手工艺人校园展演与筹备分工', cat: 'reply', catLabel: '回复/介绍类', genre: '回信（介绍+分工）', tplId: 'small-reply' },
  2024: { title: '回复留学生：如何准备中国古代科学家口头报告', cat: 'suggest', catLabel: '建议类', genre: '回信（建议信）', tplId: 'small-suggest' },
  2023: { title: '招募通知：为 Smith 教授校园体育研究项目招助手', cat: 'activity', catLabel: '活动类', genre: '招募通知（Notice）', tplId: 'small-recruit' },
  2022: { title: '邀请信：邀请英国教授组队参加国际创新大赛', cat: 'activity', catLabel: '活动类', genre: '正式邀请信', tplId: 'small-invite' },
  2021: { title: '建议信：给外国毕业生朋友来华求职提建议', cat: 'suggest', catLabel: '建议类', genre: '私人建议邮件', tplId: 'small-suggest' },
  2020: { title: '通知：告知留学生校园歌唱比赛事宜', cat: 'activity', catLabel: '活动类', genre: '活动通知（Notice）', tplId: 'small-notice' },
  2019: { title: '回复信：向外国朋友介绍支教乡村小学项目细节', cat: 'reply', catLabel: '回复/介绍类', genre: '回复介绍信', tplId: 'small-reply' },
  2018: { title: '邀请信：邀请校内外籍专家出席毕业典礼', cat: 'activity', catLabel: '活动类', genre: '正式邀请邮件', tplId: 'small-invite' },
  2017: { title: '推荐信：向新来外教推荐本地旅游景点', cat: 'reason', catLabel: '理由类', genre: '推荐信', tplId: 'small-recommend' },
  2016: { title: '通知：向新入校留学生介绍图书馆使用须知', cat: 'activity', catLabel: '活动类', genre: '服务通知（Notice）', tplId: 'small-notice' },
  2015: { title: '推荐信：为读书俱乐部推荐一本书并说明理由', cat: 'reason', catLabel: '理由类', genre: '推荐邮件', tplId: 'small-recommend' },
  2014: { title: '建议信：致大学校长建议如何改善学生体质', cat: 'suggest', catLabel: '建议类', genre: '公务建议信', tplId: 'small-suggest' },
  2013: { title: '邀请信：邀请外教担任英语演讲比赛评委', cat: 'activity', catLabel: '活动类', genre: '邀请邮件', tplId: 'small-invite' },
  2012: { title: '建议信：代表学生会欢迎留学生并提校园生活建议', cat: 'suggest', catLabel: '建议类', genre: '欢迎+建议邮件', tplId: 'small-suggest' },
  2011: { title: '推荐信：向朋友推荐最喜爱的一部电影', cat: 'reason', catLabel: '理由类', genre: '推荐信', tplId: 'small-recommend' },
  2010: { title: '招募通知：全球化国际会议招募志愿者', cat: 'activity', catLabel: '活动类', genre: '招募通知（Notice）', tplId: 'small-recruit' },
  2009: { title: '建议信：致报社编辑就“白色污染”提治理建议', cat: 'suggest', catLabel: '建议类', genre: '致编辑建议信', tplId: 'small-suggest' },
  2008: { title: '道歉信：回国误带加拿大房东音乐 CD 致歉并补救', cat: 'reason', catLabel: '理由类', genre: '道歉信', tplId: 'small-apology' },
  2007: { title: '建议信：致学校图书馆提改善服务建议', cat: 'suggest', catLabel: '建议类', genre: '公务建议信', tplId: 'small-suggest' },
  2006: { title: '申请/询问信：通过希望工程资助贫困儿童', cat: 'reason', catLabel: '理由类', genre: '申请/询问信', tplId: 'small-suggest' },
};

// 知识库大作文模板高亮范文（源自 library/英一/大作文/大作文真题带练与范文拆解.html）
const KB_BIG_ESSAYS = {
  '2012-y1': {
    stage: '强化带练',
    words: 185,
    tplId: 'big-view',
    idea: '主题「乐观与悲观（应该保持乐观心态）」→ 正面 → 观点 + 论证。P1 描图（半瓶水前两人对比）→ P2 论证好处（快乐、成功、困境见希望）+ 社科院调查数据（73%）→ P3 总结展望。',
    vocab: ['optimistic / optimism / positive / promising', 'pessimistic / negative / gloomy', 'find a silver lining', 'when confronted with obstacles'],
    paras: [
      '<span class="hl-tpl">In the picture above are</span> two men, <span class="hl-tpl">standing in front of</span> a glass bottle with half of the water spilling out. <span class="hl-tpl">The man on the left, with a</span> gloomy look, <span class="hl-tpl">says,</span> “It’s all gone.” <span class="hl-link">On the contrary,</span> <span class="hl-tpl">the one on the right</span> comments differently, “Luckily, there is still some left.” <span class="hl-tpl">Straightforward as it is, the picture conveys deep meanings.</span>',
      '<span class="hl-link">Obviously,</span> <span class="hl-tpl">this drawing symbolically reveals a universal truth that</span> being optimistic <span class="hl-tpl">is of great importance to our lives.</span> <span class="hl-link">Apparently,</span> optimism <span class="hl-tpl">is beneficial to us in that</span> it makes us happy and helps us achieve success. <span class="hl-tpl">According to the latest survey carried out by the Chinese Academy of Social Sciences, around 73% of the respondents hold the view that</span> those who always maintain an optimistic attitude in the face of challenges are more likely to be successful than those who do not. <span class="hl-link">What is more,</span> people with a positive attitude can always <span class="hl-key">find a silver lining</span> when confronted with obstacles.',
      '<span class="hl-tpl">We have every reason to believe that</span> by always maintaining an optimistic attitude when faced with difficulties, <span class="hl-tpl">we can make more remarkable achievements and open up a better future.</span>'
    ],
    check: '自检：切题 ✓ ｜ 拼写语法 ✓ ｜ 倒装 + with 伴随 + 同位语从句 + 定语从句 ✓'
  },
  '2014-y1': {
    stage: '强化带练',
    words: 208,
    tplId: 'big-view',
    idea: '主题「亲情 / 陪伴 / 尊老爱幼 / 爱的传承」→ 正面 → 观点 + 论证。双图自然切换过去时（held）与现在进行时（is supporting）。',
    vocab: ['companionship', 'parental love', 'a loving / harmonious family', 'respect the aged and love the young', 'mutual support', 'filial duty'],
    paras: [
      '<span class="hl-tpl">In the pictures above are</span> a mother and her beloved daughter. <span class="hl-tpl">In the left picture,</span> three decades ago, the young mother with a sweet smile held her daughter’s hand. <span class="hl-link">Similarly,</span> <span class="hl-tpl">in the right portrayal,</span> the grown-up daughter is now supporting her mother with her own hands. <span class="hl-tpl">The caption below the picture indicates,</span> “Mutual Support.” <span class="hl-tpl">Straightforward as it is, the drawing conveys deep meanings.</span>',
      '<span class="hl-link">Obviously,</span> <span class="hl-tpl">this drawing symbolically reveals a universal truth that</span> companionship <span class="hl-tpl">is of great importance to our lives.</span> <span class="hl-link">Apparently,</span> parental love <span class="hl-tpl">is beneficial to children in that</span> it makes them grow up healthily. <span class="hl-link">On the contrary,</span> without parents’ support and love, children would be more likely to be pessimistic when confronted with difficulties. <span class="hl-tpl">According to the latest survey carried out by the Chinese Academy of Social Sciences, around 78% of the respondents hold the view that</span> those who grow up in a loving family are more likely to be successful than those who do not.',
      '<span class="hl-tpl">From the preceding discussion, it is readily apparent that</span> mutual support and family love <span class="hl-tpl">exert positive effects,</span> as they can help people overcome difficulties. <span class="hl-tpl">We have every reason to believe that</span> by always placing love as a top priority, <span class="hl-tpl">we can make more remarkable achievements and open up a better future.</span>'
    ],
    check: '自检：双图时态自然切换（30年前 held → 如今 is supporting）✓'
  },
  '2021-y1': {
    stage: '冲刺带练',
    words: 204,
    tplId: 'big-view',
    idea: '主题「坚持梦想 / 坚持自己的兴趣 / 不过度在意他人看法」→ 正面 → 观点 + 论证。P1 穿孙悟空戏服的男孩与父亲对话 → P2 好处 + 反面对比 + 社科院调查数据（73%）→ P3 总结展望。',
    vocab: ['the costume of the Monkey King', 'Chinese opera', 'pursue / hold on to one’s dream', 'stick to what you are interested in', 'follow one’s heart'],
    paras: [
      '<span class="hl-tpl">As is shown above,</span> a boy, wearing the costume of the Monkey King, is talking with his father. <span class="hl-tpl">The boy says to his father,</span> “Dad, many of my classmates think that Chinese opera is not interesting.” <span class="hl-tpl">And his father responds (with a tone of encouragement),</span> “You like it, don’t you? That matters.” <span class="hl-tpl">Straightforward as it is, the picture conveys deep meanings.</span>',
      '<span class="hl-tpl">Obviously, this drawing symbolically reflects a widely-acknowledged fact that</span> sticking to what you are interested in <span class="hl-tpl">is of great importance.</span> <span class="hl-tpl">By</span> following your own hobbies, <span class="hl-tpl">you can</span> achieve success and reap rewards. <span class="hl-tpl">However, if you</span> care too much about what other people think, you may be confused about what you are doing and even lose confidence. <span class="hl-tpl">According to the latest survey carried out by the Chinese Academy of Social Sciences, around 73% of the respondents hold the view that those</span> who always pursue their dreams are more likely to succeed than those who do not.',
      '<span class="hl-tpl">From the preceding discussion, it is readily apparent that</span> pursuing our dream <span class="hl-tpl">exerts positive effects and helps us embrace a promising future. We have every reason to believe that</span> by holding on to our dream, <span class="hl-tpl">we can make more remarkable achievements and open up a better future.</span>'
    ],
    check: '冲刺加分替换：P2 可加谚语 Just as an old saying goes, “There are no two identical leaves in the world, and everyone is born to be unique.”'
  },
  '2022-y1': {
    stage: '冲刺带练',
    words: 234,
    tplId: 'big-view',
    idea: '主题「打破专业限制、跨学科学习、全面提升自我」→ 中立偏正 → 观点 + 论证。P1 公告栏前两名学生对听讲座持相反看法 → P2 好处 1（就业竞争力）+ 调查数据 + 好处 2（摆脱思维定势）→ P3 总结展望。',
    vocab: ['attend a lecture', 'acquire comprehensive knowledge', 'interdisciplinary', 'all-around self-improvement', 'get rid of a fixed mindset'],
    paras: [
      '<span class="hl-tpl">As is shown above,</span> in front of the bulletin board, there are two students discussing whether to attend a lecture. <span class="hl-tpl">The one on the left says that</span> the lecture is not related to their major, so it is not helpful for them. <span class="hl-tpl">On the contrary, the one on the right argues that</span> there must be some benefits if they attend the lecture. <span class="hl-tpl">Straightforward as it is, the picture conveys deep meanings.</span>',
      '<span class="hl-tpl">Obviously, this drawing symbolically reflects a widely-acknowledged fact that</span> acquiring knowledge in various fields instead of being confined to a specific field <span class="hl-tpl">is of great importance. First and foremost, this is beneficial to us in that</span> it will bring us the necessary skills to adapt to the increasingly competitive and ever-changing job market. <span class="hl-tpl">According to the latest survey carried out by the Chinese Academy of Social Sciences, around 73% of the respondents hold the view that</span> students with knowledge in various fields are more likely to be employed in the job market. <span class="hl-tpl">Additionally, by</span> gaining knowledge from different areas, <span class="hl-tpl">students are able to</span> develop more ways of thinking about things and <span class="hl-key">get rid of a fixed mindset</span>.',
      '<span class="hl-tpl">From the preceding discussion, it is readily apparent that</span> all-around improvement <span class="hl-tpl">exerts positive effects and helps people embrace a promising future. We have every reason to believe that</span> by obtaining knowledge in different disciplines, <span class="hl-tpl">we can make more remarkable achievements and open up a better future.</span>'
    ],
    check: '提示：对话可直接转间接引语（says that ... / argues that ...），避免引号标点出错。'
  },
  '2023-y1': {
    stage: '强化带练',
    words: 206,
    tplId: 'big-phenom',
    idea: '主题「龙舟赛越来越热闹 = 人们越来越重视中国传统文化」→ 正面 → 现象 + 原因分析（社会发展 + 媒体传播 + 政府政策）。',
    vocab: ['dragon-boat race', 'Chinese traditional culture', 'cultural inheritance', 'extensive and profound'],
    paras: [
      '<span class="hl-tpl">As is shown above,</span> a crowd of people on the bridge are watching an exciting dragon-boat race. An old woman says to her husband in an excited tone, “It is great! More and more people are beginning to take part in the dragon-boat race in our village.” <span class="hl-tpl">Straightforward as it is, the drawing conveys deep meanings.</span>',
      '<span class="hl-link">Obviously,</span> <span class="hl-tpl">this drawing symbolically reflects a widely-acknowledged phenomenon that</span> an increasing number of people now pay more attention to Chinese traditional culture. <span class="hl-tpl">Several factors may account for this phenomenon.</span> <span class="hl-link">First of all,</span> <span class="hl-tpl">with the development of</span> society, <span class="hl-tpl">people in mounting numbers begin to realize that</span> Chinese traditional culture is <span class="hl-key">extensive and profound</span>. <span class="hl-link">What’s more,</span> the mass media <span class="hl-tpl">also proves responsible for this trend in that people can</span> learn more about traditional culture through TV series and various books, <span class="hl-tpl">which exerts significant influence on their behavior.</span> <span class="hl-link">Besides,</span> <span class="hl-tpl">the positive guidance of governmental policies on</span> cultural construction <span class="hl-tpl">is another key factor that can’t be ignored.</span>',
      '<span class="hl-tpl">From the preceding discussion, it is readily apparent that</span> cultural inheritance <span class="hl-tpl">exerts positive effects and helps people embrace a promising life.</span> <span class="hl-tpl">We have every reason to believe that by</span> spreading traditional culture, <span class="hl-tpl">we can make more remarkable achievements and open up a better future.</span>'
    ],
    check: '典型“社会发展 + 媒体 + 政府政策”三因展开，P2/P3 与后续图表题完全通用。'
  },
  '2024-y1': {
    stage: '强化带练',
    words: 225,
    tplId: 'big-chart-dyn',
    idea: '英一首次“图画 + 柱状图”组合！主题「公园增多 / 人们越来越重视身体健康与全民健身」→ 正面 → 现象 + 原因分析。',
    vocab: ['bar chart', 'fitness / sports facilities', 'physical health', 'take exercise regularly', 'keep fit'],
    paras: [
      '<span class="hl-tpl">As is shown above in the left picture,</span> several residents are doing exercise in a newly-built park, and a young man says, “The new park near my home is really nice.” <span class="hl-link">Meanwhile,</span> <span class="hl-tpl">in the right bar chart,</span> the number of parks in a certain city <span class="hl-key">increased continuously from 406 in 2020 to 670 in 2022</span>.',
      '<span class="hl-link">Obviously,</span> <span class="hl-tpl">this drawing and chart symbolically reflect a widely-acknowledged phenomenon that</span> an increasing number of people now pay more attention to physical health. <span class="hl-tpl">Several factors may account for this phenomenon.</span> <span class="hl-link">First of all,</span> <span class="hl-tpl">with the development of</span> the economy and the improvement of living standards, <span class="hl-tpl">people in mounting numbers begin to</span> realize the importance of keeping fit, <span class="hl-tpl">laying emphasis on</span> taking exercise regularly. <span class="hl-link">What’s more,</span> the mass media <span class="hl-tpl">also proves responsible for this trend in that people can</span> get information about health more easily than before, <span class="hl-tpl">which exerts significant influence on their behavior.</span> <span class="hl-link">Besides,</span> <span class="hl-tpl">the positive guidance of governmental policies on</span> the construction of public parks and sports facilities <span class="hl-tpl">is another key factor that can’t be ignored.</span>',
      '<span class="hl-tpl">From the preceding discussion, it is readily apparent that</span> physical exercise <span class="hl-tpl">exerts positive effects and helps people</span> maintain good health and pursue a better quality of life. <span class="hl-tpl">We have every reason to believe that by</span> building more public parks and fitness facilities, <span class="hl-tpl">we can make more remarkable achievements and open up a better future.</span>'
    ],
    check: '图文结合示范：左图用现在进行时描动作，右柱图用一般过去时（increased）描 2020–2022 数据。'
  },
  '2025-y1': {
    stage: '冲刺带练',
    words: 186,
    tplId: 'big-chart-dyn',
    idea: '纯表格题，主题「居民家用电器拥有量稳步增长」→ 正面 → 现象 + 原因分析：① 经济发展收入提高；② 技术进步节能高效；③ 政府家电补贴政策。',
    vocab: ['durable consumer goods', 'household appliances', 'per hundred households', 'ownership figures', 'subsidy policy'],
    paras: [
      '<span class="hl-tpl">The</span> table <span class="hl-tpl">illustrates</span> the average number of major durable consumer goods per hundred households at the end of each year nationwide in recent years. <span class="hl-tpl">It can be seen that</span>, from 2014 to 2023, <span class="hl-tpl">the number of</span> air conditioners <span class="hl-tpl">rose from</span> 75.2 to 145.9, washing machines <span class="hl-tpl">increased from</span> 83.7 to 98.2, and refrigerators <span class="hl-tpl">grew from</span> 85.5 to 103.4.',
      '<span class="hl-tpl">Obviously, this table reflects a common phenomenon that</span> the ownership of major durable consumer goods among Chinese residents has been on a steady rise. <span class="hl-tpl">Several factors may account for this phenomenon.</span> <span class="hl-link">First of all,</span> <span class="hl-tpl">with</span> the rapid development of China’s economy, <span class="hl-tpl">people in mounting numbers</span> can afford more high-quality household appliances, <span class="hl-tpl">leading to</span> an increase in purchase volume. <span class="hl-link">What’s more,</span> technological advancements <span class="hl-tpl">also prove responsible for this trend in that people can</span> improve efficiency and save energy by using the new equipment. <span class="hl-link">Besides,</span> the government’s <span class="hl-key">subsidy policy</span> for household appliances <span class="hl-tpl">is another key factor that can’t be ignored.</span>',
      '<span class="hl-tpl">From the preceding discussion, it is readily clear that</span> the increasing ownership of durable consumer goods <span class="hl-tpl">is significant, because it</span> reflects the progress of society and the improvement of people’s living standards.'
    ],
    check: '冲刺替换结尾（趋势预测版）：Based on the statistics and analyses above, we may reasonably predict that this trend is normal and positive. Therefore, I firmly believe that it is bound to continue in the years to come.'
  },
  '2026-y1': {
    stage: '冲刺带练',
    words: 200,
    tplId: 'big-chart-stat',
    idea: '左饼图（接受度）+ 右柱图（首要关注点）→ 中立偏正 → 现象 + 原因分析：① 人口老龄化与护工短缺推高需求；② 担忧老年人使用风险使安全成为首要关注；③ 价格偏高与便利性不足。',
    vocab: ['eldercare robots', 'respondents', 'fully / partially / do not accept', 'top concern / primary concerns', 'aging population', 'ease the pressure of elderly care'],
    paras: [
      '<span class="hl-tpl">The two charts illustrate</span> consumers’ acceptance of eldercare robots and their primary concerns according to a recent survey. <span class="hl-tpl">It can be seen that, in the pie chart on the left,</span> 39.3% of respondents fully accept such robots, 32.8% partially accept them, and 27.9% do not accept them. <span class="hl-tpl">In the bar chart on the right,</span> 46.3% of consumers regard safety as their top concern, <span class="hl-tpl">followed by</span> price at 24.9% <span class="hl-tpl">and</span> convenience <span class="hl-tpl">at</span> 10.7%.',
      '<span class="hl-link">Obviously,</span> these charts <span class="hl-tpl">reflect a common phenomenon that</span> eldercare robots are gaining growing attention, yet consumers still hold varied attitudes toward this new product. <span class="hl-tpl">Several factors may account for this phenomenon.</span> <span class="hl-link">First of all,</span> <span class="hl-tpl">with</span> the aging population and the shortage of care workers, <span class="hl-tpl">people in mounting numbers</span> expect robots to assist the elderly, <span class="hl-tpl">leading to</span> rising willingness to try such devices. <span class="hl-link">What’s more,</span> safety <span class="hl-tpl">proves to be</span> the top priority <span class="hl-tpl">in that</span> people worry about potential risks when robots serve senior citizens. <span class="hl-link">Besides,</span> high prices and insufficient convenience are other <span class="hl-tpl">key factors that can’t be ignored.</span>',
      '<span class="hl-tpl">From the preceding discussion, it is readily clear that</span> the development of eldercare robots <span class="hl-tpl">is significant, because it can</span> ease the pressure of elderly care and enrich choices for senior support.'
    ],
    check: '双图表静态占比示范：全程一般现在时，左图+右图清晰衔接，P2 逐一回应两张图背后的原因。'
  },
  '2011-y1': {
    stage: '强化带练',
    words: 199,
    tplId: 'big-prob',
    idea: '主题「旅游带来的环境污染」→ 负面 → 问题 + 解决方案（P2 危害：气候变化 + 生态与生物多样性 + 反面假设；P3 措施：个人提高意识 + 政府出台政策）。',
    vocab: ['environmental pollution', 'throw rubbish casually', 'hasten climate change', 'damage the ecosystem', 'reduce biodiversity', 'a lack of environmental awareness'],
    paras: [
      '<span class="hl-tpl">As is shown above,</span> two tourists, sitting in a boat on the lake, are throwing rubbish casually into the lake. <span class="hl-link">Unfortunately,</span> the lake is full of garbage, which has destroyed the beautiful scenery. <span class="hl-tpl">The caption below the picture reads,</span> “What’s ‘Left’ after the Travel.” <span class="hl-tpl">Straightforward as it is, the drawing conveys deep meanings.</span>',
      '<span class="hl-link">Obviously,</span> <span class="hl-tpl">this drawing symbolically reflects a widely-acknowledged phenomenon that</span> environmental pollution is getting worse and worse. <span class="hl-tpl">In my eyes,</span> environmental pollution <span class="hl-tpl">may bring about serious problems.</span> <span class="hl-link">First and foremost,</span> <span class="hl-tpl">it has detrimental effects on</span> our society <span class="hl-tpl">on the grounds that it</span> may hasten climate change. <span class="hl-link">In addition,</span> <span class="hl-tpl">not only can it do damage to</span> the ecosystem, <span class="hl-tpl">but it also poses potential risks to</span> biodiversity. <span class="hl-tpl">If everyone lacks</span> environmental awareness, <span class="hl-tpl">our whole country will</span> be surrounded by garbage.',
      '<span class="hl-tpl">To avoid this kind of tragedy, the whole society should take action to protect our home.</span> <span class="hl-link">For one thing,</span> <span class="hl-tpl">people ought to</span> consciously raise their awareness of protecting the environment. <span class="hl-link">For another,</span> <span class="hl-tpl">it is advisable that the government should formulate specific policies on</span> environmental protection. <span class="hl-tpl">With these timely and powerful steps taken, we have every reason to believe that this issue will be resolved properly in the near future.</span>'
    ],
    check: '负面问题类标准示范：not only 部分倒装 + 虚拟语气 + with 独立主格收尾。'
  },
  '2018-y1': {
    stage: '冲刺带练',
    words: 207,
    tplId: 'big-prob',
    idea: '双立意：可写正面（勇于迎接挑战 → 观点+论证），也可写负面（功利选水课、逃避难课 → 问题+解决方案）。范文以负面问题类示范丝滑套用措施模板。',
    vocab: ['prioritize easy courses over difficult ones', 'hinder academic development', 'cultivation of innovative thinking', 'weaken one’s academic foundation'],
    paras: [
      '<span class="hl-tpl">As is shown above,</span> a student, sitting in front of a computer, is selecting courses. He has two choices: one is “New knowledge, emphasis on innovation, challenging...”, while the other is “High grades, easy to pass, less homework...”. <span class="hl-tpl">The caption below the picture indicates,</span> “Course Selection in Progress.” <span class="hl-tpl">Straightforward as it is, the drawing conveys deep meanings.</span>',
      '<span class="hl-link">Obviously,</span> <span class="hl-tpl">this drawing symbolically reflects a common phenomenon that</span> college students often prioritize easy courses over difficult ones when selecting classes. In my eyes, <span class="hl-tpl">this trend is quite concerning.</span> <span class="hl-link">First and foremost,</span> <span class="hl-tpl">it has detrimental effects on</span> students <span class="hl-tpl">on the grounds that it may</span> hinder students’ academic development and the cultivation of innovative thinking. <span class="hl-link">In addition,</span> <span class="hl-tpl">such</span> a choice <span class="hl-tpl">will prevent</span> students <span class="hl-tpl">from</span> acquiring new knowledge. <span class="hl-tpl">If students</span> only choose easy courses, their academic foundation <span class="hl-tpl">will be weakened.</span>',
      '<span class="hl-tpl">To address this issue, joint efforts are needed.</span> <span class="hl-link">For one thing,</span> <span class="hl-tpl">students ought to raise their awareness of</span> the importance of academic pursuit. <span class="hl-link">For another,</span> <span class="hl-tpl">it is advisable that</span> universities guide students and highlight the long-term benefits of challenging courses. <span class="hl-tpl">With these timely and powerful steps taken, we have every reason to believe that this issue will be resolved properly in the near future.</span>'
    ],
    check: '负面问题类冲刺示范：个人（学生）+ 机构（高校）双层措施收尾。'
  },
  '2020-y1': {
    stage: '模板精讲',
    words: 201,
    tplId: 'big-view',
    idea: '主题「养成尽早完成任务的好习惯 / 克服拖延」→ 中立偏正 → 观点 + 论证（套用模板 A）。P1 双图对比（女孩“尽早完成才放心” vs 男孩“不到最后不动手”）→ P2 好处 + 拖延反面后果 + 社科院调查数据（75%）→ P3 总结展望。',
    vocab: ['procrastination', 'self-discipline', 'put off / postpone', 'complete tasks in advance', 'cultivate good habits'],
    paras: [
      '<span class="hl-tpl">As is shown above,</span> two students treat their schoolwork differently. <span class="hl-tpl">In the left picture,</span> a girl is writing diligently at her desk, saying, “Finish it as early as possible.” <span class="hl-link">On the contrary,</span> <span class="hl-tpl">in the right picture,</span> a boy leans back in a chair and says, “Never start until the last minute.” <span class="hl-tpl">The caption reads,</span> “Habit.” <span class="hl-tpl">Straightforward as it is, the drawing conveys deep meanings.</span>',
      '<span class="hl-tpl">Obviously, this drawing symbolically reflects a widely-acknowledged fact that</span> forming good habits and avoiding <span class="hl-key">procrastination</span> <span class="hl-tpl">is of great importance.</span> <span class="hl-tpl">By</span> completing tasks in advance, <span class="hl-tpl">you can</span> improve efficiency and stay calm under pressure. <span class="hl-tpl">However, if you</span> keep putting off what ought to be done, <span class="hl-tpl">you may</span> rush through deadlines and suffer from anxiety. <span class="hl-tpl">According to the latest survey carried out by the Chinese Academy of Social Sciences, around 75% of the respondents hold the view that those</span> who cultivate <span class="hl-key">self-discipline</span> are more likely to succeed than those who do not.',
      '<span class="hl-tpl">From the preceding discussion, it is readily apparent that</span> developing good habits <span class="hl-tpl">exerts positive effects and helps us embrace a promising future. We have every reason to believe that</span> by taking timely action and overcoming procrastination, <span class="hl-tpl">we can make more remarkable achievements and open up a better future.</span>'
    ],
    check: '双图对比套用模板 A 示范：P1 左右对比直译气泡对话，P2 好处+拖延反面假设+75%调查，P3 总结展望。'
  },
  '2019-y1': {
    stage: '模板精讲',
    words: 211,
    tplId: 'big-view',
    idea: '主题「坚持不懈 / 面对困难不轻言放弃」→ 中立偏正 → 观点 + 论证（套用模板 A）。P1 登山途中双人对比（右男喊累放弃 vs 左男递水鼓励）→ P2 坚持的好处 + 半途而废后果 + 社科院调查数据（76%）→ P3 总结展望。',
    vocab: ['perseverance / persistence', 'give up halfway', 'overcome obstacles', 'reach the summit', 'hold on to one’s goals'],
    paras: [
      '<span class="hl-tpl">As is shown above,</span> two young men are climbing a mountain. <span class="hl-tpl">The man on the right,</span> sitting exhausted on the stone steps, <span class="hl-tpl">says,</span> “I’m too tired to climb any further.” <span class="hl-link">On the contrary,</span> <span class="hl-tpl">his companion on the left</span> hands him a bottle of water and responds encouragingly, “Don’t give up; take a rest and keep climbing.” <span class="hl-tpl">The caption below reads,</span> “On the Way.” <span class="hl-tpl">Straightforward as it is, the picture conveys deep meanings.</span>',
      '<span class="hl-tpl">Obviously, this drawing symbolically reflects a widely-acknowledged fact that</span> <span class="hl-key">perseverance</span> <span class="hl-tpl">is of great importance.</span> <span class="hl-tpl">By</span> sticking to your goals in the face of exhaustion, <span class="hl-tpl">you can</span> overcome obstacles and reach the summit of success. <span class="hl-tpl">However, if you</span> <span class="hl-key">give up halfway</span> whenever difficulties arise, <span class="hl-tpl">you may</span> waste all your previous efforts and miss precious opportunities. <span class="hl-tpl">According to the latest survey carried out by the Chinese Academy of Social Sciences, around 76% of the respondents hold the view that those</span> who never stop trying are more likely to succeed than those who do not.',
      '<span class="hl-tpl">From the preceding discussion, it is readily apparent that</span> holding on to our goals <span class="hl-tpl">exerts positive effects and helps us embrace a promising future. We have every reason to believe that</span> by keeping going through hardships, <span class="hl-tpl">we can make more remarkable achievements and open up a better future.</span>'
    ],
    check: '单图双主体对话套用模板 A 示范：完整保留“累了不爬了”与“休息一下接着爬”核心对比。'
  },
  '2017-y1': {
    stage: '模板精讲',
    words: 207,
    tplId: 'big-view',
    idea: '主题「真正付诸行动去读书，而非只买书不读」→ 中立偏正 → 观点 + 论证（套用模板 A）。P1 双图对比（左男躺书架前炫耀“有这么多书” vs 右男制定今年读 20 本书计划）→ P2 阅读好处 + 只藏不读后果 + 社科院调查数据（74%）→ P3 总结展望。',
    vocab: ['owning books vs. reading books', 'reading plan', 'broaden one’s horizons', 'put plans into action', 'regular reading habit'],
    paras: [
      '<span class="hl-tpl">As is shown above,</span> two men show contrasting attitudes toward books. <span class="hl-tpl">In the left picture,</span> a man lies lazily before full bookshelves, saying proudly, “I have so many books.” <span class="hl-link">On the contrary,</span> <span class="hl-tpl">in the right picture,</span> another man sits at a desk making a plan and says, “I’ll strive to read 20 books this year.” <span class="hl-tpl">The caption reads,</span> “Owning Books and Reading Books.” <span class="hl-tpl">Straightforward as it is, the drawing conveys deep meanings.</span>',
      '<span class="hl-tpl">Obviously, this drawing symbolically reflects a widely-acknowledged fact that</span> putting reading into real action <span class="hl-tpl">is of great importance.</span> <span class="hl-tpl">By</span> reading persistently with a clear plan, <span class="hl-tpl">you can</span> <span class="hl-key">broaden your horizons</span> and enrich your mind. <span class="hl-tpl">However, if you</span> only buy books without ever opening them, <span class="hl-tpl">you may</span> gain nothing and remain shallow. <span class="hl-tpl">According to the latest survey carried out by the Chinese Academy of Social Sciences, around 74% of the respondents hold the view that those</span> who keep a regular reading habit are more likely to succeed than those who do not.',
      '<span class="hl-tpl">From the preceding discussion, it is readily apparent that</span> genuine reading <span class="hl-tpl">exerts positive effects and helps us embrace a promising future. We have every reason to believe that</span> by turning plans into daily reading, <span class="hl-tpl">we can make more remarkable achievements and open up a better future.</span>'
    ],
    check: '双图对比套用模板 A 示范：紧扣“有书”与“读书”之别，字数精准可控。'
  },
  '2016-y1': {
    stage: '模板精讲',
    words: 212,
    tplId: 'big-view',
    idea: '主题「以身作则 / 榜样的力量（与其只提要求，不如做个榜样）」→ 正面 → 观点 + 论证（套用模板 A）。P1 双图对比（左图父亲看电视命令儿子学习 vs 右图父子一同伏案学习）→ P2 以身作则好处 + 言行不一后果 + 社科院调查数据（78%）→ P3 总结展望。',
    vocab: ['set a good example', 'practice what one preaches', 'role model', 'lead by example', 'make demands'],
    paras: [
      '<span class="hl-tpl">As is shown above,</span> a father educates his son in two contrasting ways. <span class="hl-tpl">In the left picture,</span> watching TV on a sofa, the father orders his unhappy son, “Son, study hard!” <span class="hl-link">On the contrary,</span> <span class="hl-tpl">in the right picture,</span> the father sits at a desk studying diligently beside his son. <span class="hl-tpl">The caption below reads,</span> “Setting an Example Is Better than Merely Making Demands.” <span class="hl-tpl">Straightforward as it is, the drawing conveys deep meanings.</span>',
      '<span class="hl-tpl">Obviously, this drawing symbolically reflects a widely-acknowledged fact that</span> <span class="hl-key">setting a good example</span> <span class="hl-tpl">is of great importance.</span> <span class="hl-tpl">By</span> guiding children through your own actions, <span class="hl-tpl">you can</span> inspire their motivation and cultivate good habits. <span class="hl-tpl">However, if you</span> only give orders without <span class="hl-key">practicing what you preach</span>, <span class="hl-tpl">you may</span> lose their trust and trigger resistance. <span class="hl-tpl">According to the latest survey carried out by the Chinese Academy of Social Sciences, around 78% of the respondents hold the view that those</span> who grow up with positive role models are more likely to succeed than those who do not.',
      '<span class="hl-tpl">From the preceding discussion, it is readily apparent that</span> leading by example <span class="hl-tpl">exerts positive effects and helps us embrace a promising future. We have every reason to believe that</span> by acting as role models for the young, <span class="hl-tpl">we can make more remarkable achievements and open up a better future.</span>'
    ],
    check: '还原原图真实细节（看电视提要求 vs 陪伴学习），完整套用模板 A。'
  },
  '2015-y1': {
    stage: '模板精讲',
    words: 203,
    tplId: 'big-prob',
    idea: '主题「聚会低头玩手机 / 手机依赖疏远人际关系」→ 纯负面讽刺现象，模板 A 不太适用，改用模板工作台「模板 C · 问题 + 解决方案」。P1 描图（四人围坐佳肴却全低头看手机）→ P2 剖析危害（Not only 倒装 + 反面条件）→ P3 It is high time 虚拟语气 + 媒体引导措施。',
    vocab: ['smartphone addiction', 'face-to-face communication', 'interpersonal relationships', 'put phones aside', 'awkward silence'],
    paras: [
      '<span class="hl-tpl">As is shown above,</span> four young friends, sitting around a dining table with delicious dishes, are all staring at their smartphones. <span class="hl-link">Unfortunately,</span> none of them talks, leaving the gathering in awkward silence. <span class="hl-tpl">The caption below reads,</span> “A Gathering in the Smartphone Era.” <span class="hl-tpl">Straightforward as it is, the drawing conveys deep meanings.</span>',
      '<span class="hl-link">Obviously,</span> <span class="hl-tpl">this drawing symbolically reflects a widely-acknowledged phenomenon that</span> <span class="hl-key">smartphone addiction</span> <span class="hl-tpl">is getting worse and worse.</span> <span class="hl-tpl">In my eyes,</span> phone overdependence <span class="hl-tpl">may bring about serious problems.</span> <span class="hl-link">First and foremost,</span> <span class="hl-tpl">it has detrimental effects on</span> relationships <span class="hl-tpl">on the grounds that it</span> reduces <span class="hl-key">face-to-face communication</span>. <span class="hl-link">In addition,</span> <span class="hl-tpl">not only can it do damage to</span> physical health, <span class="hl-tpl">but it also poses potential risks to</span> emotional bonds. <span class="hl-tpl">If everyone lacks</span> self-control, <span class="hl-tpl">our whole society will</span> grow increasingly isolated.',
      '<span class="hl-tpl">Fortunately, it is not a dead end, and we still have time to remedy this situation. It is high time that we raised people’s awareness of tackling this problem by</span> putting phones aside during gatherings. <span class="hl-link">Meanwhile,</span> <span class="hl-tpl">it is advisable that mass media make every effort to reinforce the coverage of its merits and demerits. With these timely and effective measures taken, we have every reason to believe that this problem will be properly addressed in the near future.</span>'
    ],
    check: '负面讽刺图画选用模板工作台「模板 C（问题+解决）」：P2 危害剖析 + Not only 倒装，P3 用 It is high time + 媒体引导收尾（比强套政府政策更贴合手机依赖话题）。'
  },
  '2013-y1': {
    stage: '模板精讲',
    words: 189,
    tplId: 'big-view',
    idea: '主题「毕业面临选择 / 理性规划人生方向」→ 中立偏正 → 观点 + 论证（套用模板 A）。P1 毕业生站在十字路口面对求职、考研、出国、创业四条路 → P2 理性选择的好处 + 盲目跟风后果 + 社科院调查数据（75%）→ P3 总结展望。',
    vocab: ['at a crossroads', 'rational choices', 'follow the crowd blindly', 'realize one’s potential', 'plan one’s future'],
    paras: [
      '<span class="hl-tpl">As is shown above,</span> a group of college graduates are standing together at a crossroads. Ahead of them lie four different paths: job hunting, taking the postgraduate exam, studying abroad, and starting a business. <span class="hl-tpl">The caption below reads,</span> “Choices.” <span class="hl-tpl">Straightforward as it is, the drawing conveys deep meanings.</span>',
      '<span class="hl-tpl">Obviously, this drawing symbolically reflects a widely-acknowledged fact that</span> making wise and <span class="hl-key">rational choices</span> <span class="hl-tpl">is of great importance.</span> <span class="hl-tpl">By</span> choosing a path that matches your interests and strengths, <span class="hl-tpl">you can</span> realize your potential and achieve career success. <span class="hl-tpl">However, if you</span> <span class="hl-key">follow the crowd blindly</span> without careful thinking, <span class="hl-tpl">you may</span> feel lost and waste valuable time. <span class="hl-tpl">According to the latest survey carried out by the Chinese Academy of Social Sciences, around 75% of the respondents hold the view that those</span> who plan their future thoughtfully are more likely to succeed than those who do not.',
      '<span class="hl-tpl">From the preceding discussion, it is readily apparent that</span> making sensible decisions <span class="hl-tpl">exerts positive effects and helps us embrace a promising future. We have every reason to believe that</span> by assessing ourselves honestly and choosing wisely, <span class="hl-tpl">we can make more remarkable achievements and open up a better future.</span>'
    ],
    check: '精准涵盖原图四条道路（求职/考研/出国/创业），189 词完美落在 160–200 词区间。'
  },
  '2010-y1': {
    stage: '模板精讲',
    words: 188,
    tplId: 'big-view',
    idea: '主题「文化交流与融合（文化火锅，既美味又营养）」→ 正面 → 观点 + 论证（优先套用模板 A）。P1 沸腾火锅中汇聚中西文化元素（儒、京剧、莎士比亚、天鹅湖等）→ P2 包容多元文化的好处 + 排斥外来或丢弃传统后果 + 社科院调查数据（74%）→ P3 总结展望。',
    vocab: ['cultural integration', 'cultural diversity', 'Confucianism / Peking Opera', 'spark fresh creativity', 'mutual understanding'],
    paras: [
      '<span class="hl-tpl">As is shown above,</span> a steaming hot pot is filled with a rich variety of Chinese and Western cultural elements, such as Confucianism, Peking Opera, Shakespeare, and Swan Lake. <span class="hl-tpl">The caption below reads,</span> “Cultural ‘Hot Pot’: Both Delicious and Nutritious.” <span class="hl-tpl">Straightforward as it is, the drawing conveys deep meanings.</span>',
      '<span class="hl-tpl">Obviously, this drawing symbolically reflects a widely-acknowledged fact that</span> <span class="hl-key">cultural integration</span> <span class="hl-tpl">is of great importance.</span> <span class="hl-tpl">By</span> embracing cultural diversity and learning from different civilizations, <span class="hl-tpl">you can</span> enrich your vision and <span class="hl-key">spark fresh creativity</span>. <span class="hl-tpl">However, if you</span> reject foreign cultures blindly or neglect your own traditions, <span class="hl-tpl">you may</span> become narrow-minded and fall behind the times. <span class="hl-tpl">According to the latest survey carried out by the Chinese Academy of Social Sciences, around 74% of the respondents hold the view that those</span> who stay open to diverse cultures are more likely to innovate than those who do not.',
      '<span class="hl-tpl">From the preceding discussion, it is readily apparent that</span> cultural exchange <span class="hl-tpl">exerts positive effects and helps us embrace a promising future. We have every reason to believe that</span> by promoting mutual understanding among cultures, <span class="hl-tpl">we can make more remarkable achievements and open up a better future.</span>'
    ],
    check: '正面文化类套用模板 A 示范（188 词）；本题也可在模板工作台改用「模板 B · 现象+原因」从全球化/媒体/政策三因展开。'
  },
  '2009-y1': {
    stage: '模板精讲',
    words: 200,
    tplId: 'big-view',
    idea: '主题「网络的“近”与“远” / 理性用网并珍惜现实交流」→ 中立偏正 → 观点 + 论证（套用模板 A）。P1 蛛网状隔间里众人独自面对电脑（线上相连却现实隔绝）→ P2 理性用网的好处 + 沉溺虚拟世界后果 + 社科院调查数据（75%）→ P3 总结展望。',
    vocab: ['spider-web-like structure', 'separate cubicles', 'rational Internet use', 'indulge in the virtual world', 'human warmth'],
    paras: [
      '<span class="hl-tpl">As is shown above,</span> inside a giant spider-web-like structure, many people sit alone in separate cubicles, each staring at a computer screen. Though linked by the network, they remain physically cut off from one another. <span class="hl-tpl">The caption below reads,</span> “The ‘Closeness’ and ‘Distance’ of the Internet.” <span class="hl-tpl">Straightforward as it is, the drawing conveys deep meanings.</span>',
      '<span class="hl-tpl">Obviously, this drawing symbolically reflects a widely-acknowledged fact that</span> using the Internet <span class="hl-key">rationally</span> while cherishing real-life communication <span class="hl-tpl">is of great importance.</span> <span class="hl-tpl">By</span> balancing online convenience with face-to-face interaction, <span class="hl-tpl">you can</span> stay well-informed and build genuine friendships. <span class="hl-tpl">However, if you</span> <span class="hl-key">indulge in the virtual world</span> and ignore people around you, <span class="hl-tpl">you may</span> feel lonely and alienated. <span class="hl-tpl">According to the latest survey carried out by the Chinese Academy of Social Sciences, around 75% of the respondents hold the view that those</span> who use the Internet wisely are more likely to enjoy fulfilling relationships than those who do not.',
      '<span class="hl-tpl">From the preceding discussion, it is readily apparent that</span> rational Internet use <span class="hl-tpl">exerts positive effects and helps us embrace a promising future. We have every reason to believe that</span> by letting technology serve rather than replace human warmth, <span class="hl-tpl">we can make more remarkable achievements and open up a better future.</span>'
    ],
    check: '中立科技类巧转正面立意（“理性用网+珍惜线下沟通”），无缝套用模板 A，逻辑自然。'
  },
  '2008-y1': {
    stage: '模板精讲',
    words: 186,
    tplId: 'big-view',
    idea: '主题「团结合作的重要性（你一条腿，我一条腿；你我一起，走南闯北）」→ 正面 → 观点 + 论证（套用模板 A）。P1 两位独腿残疾人丢下拐杖搭肩飞奔 → P2 合作的好处 + 单打独斗后果 + 社科院调查数据（77%）→ P3 总结展望。',
    vocab: ['cooperation / teamwork', 'leave crutches behind', 'join hands', 'work in isolation', 'overcome limits'],
    paras: [
      '<span class="hl-tpl">As is shown above,</span> two disabled men, each missing one leg, leave their crutches behind, put their arms around each other’s shoulders, and run forward swiftly together. <span class="hl-tpl">The caption below reads,</span> “You have one leg and I have the other; together we can travel everywhere.” <span class="hl-tpl">Straightforward as it is, the drawing conveys deep meanings.</span>',
      '<span class="hl-tpl">Obviously, this drawing symbolically reflects a widely-acknowledged fact that</span> <span class="hl-key">cooperation</span> <span class="hl-tpl">is of great importance.</span> <span class="hl-tpl">By</span> joining hands and sharing strengths with others, <span class="hl-tpl">you can</span> overcome limits and achieve what seems impossible alone. <span class="hl-tpl">However, if you</span> insist on <span class="hl-key">working in isolation</span> and refuse help, <span class="hl-tpl">you may</span> struggle with tough challenges and even fail. <span class="hl-tpl">According to the latest survey carried out by the Chinese Academy of Social Sciences, around 77% of the respondents hold the view that those</span> who value teamwork are more likely to succeed than those who do not.',
      '<span class="hl-tpl">From the preceding discussion, it is readily apparent that</span> mutual cooperation <span class="hl-tpl">exerts positive effects and helps us embrace a promising future. We have every reason to believe that</span> by working together closely, <span class="hl-tpl">we can make more remarkable achievements and open up a better future.</span>'
    ],
    check: '经典正面品德题，完整套用模板 A，186 词结构工整。'
  },
  '2007-y1': {
    stage: '模板精讲',
    words: 211,
    tplId: 'big-view',
    idea: '主题「保持自信、客观面对挑战」→ 正面 → 观点 + 论证（套用模板 A，并按题干第 3 点“support your view with an example”在 P2 融入爱迪生简洁事例）。P1 点球场景（门将觉自己渺小、前锋觉门将如巨人）→ P2 自信好处 + 缺乏自信后果 + 爱迪生事例 + 社科院调查（75%）→ P3 总结展望。',
    vocab: ['penalty kick', 'self-confidence', 'magnify difficulties', 'tap one’s full potential', 'believe in oneself'],
    paras: [
      '<span class="hl-tpl">As is shown above,</span> a penalty kick is about to take place on a football field. <span class="hl-tpl">The goalkeeper on the left</span> imagines himself as tiny before an enormous goal. <span class="hl-link">Similarly,</span> <span class="hl-tpl">the striker on the right</span> pictures the goalkeeper as a giant blocking the entire goal. <span class="hl-tpl">Straightforward as it is, the drawing conveys deep meanings.</span>',
      '<span class="hl-tpl">Obviously, this drawing symbolically reflects a widely-acknowledged fact that</span> <span class="hl-key">self-confidence</span> <span class="hl-tpl">is of great importance.</span> <span class="hl-tpl">By</span> believing in your own abilities, <span class="hl-tpl">you can</span> face challenges calmly and <span class="hl-key">tap your full potential</span>. <span class="hl-tpl">However, if you</span> doubt yourself and magnify difficulties, <span class="hl-tpl">you may</span> lose courage and fail before trying. <span class="hl-tpl">At this very moment, a typical example pops into my mind—</span>Thomas Edison, who remained confident through thousands of failed experiments and eventually invented the light bulb. <span class="hl-tpl">According to the latest survey carried out by the Chinese Academy of Social Sciences, around 75% of the respondents hold the view that those</span> who stay confident are more likely to succeed than those who do not.',
      '<span class="hl-tpl">From the preceding discussion, it is readily apparent that</span> maintaining confidence <span class="hl-tpl">exerts positive effects and helps us embrace a promising future. We have every reason to believe that</span> by trusting ourselves in the face of obstacles, <span class="hl-tpl">we can make more remarkable achievements and open up a better future.</span>'
    ],
    check: '特别注意 2007 题干第 3 问明确要求举例（support your view with an example），因此本篇在完整保留模板 A 骨架的基础上嵌入了工作台“At this very moment, a typical example pops into my mind—”爱迪生事例。'
  },
  '2006-y1': {
    stage: '模板精讲',
    words: 221,
    tplId: 'big-prob',
    idea: '主题「盲目追星 / 只模仿偶像外表」→ 负面讽刺社会现象，模板 A 不太适用，改用模板工作台「模板 C · 问题 + 解决方案」。P1 双照片对比（脸上写“BECKHAM” + 花 300 元做“小贝头”）→ P2 盲目追星危害剖析（Not only 倒装 + 反面条件）→ P3 It is high time 虚拟语气 + 媒体引导措施。',
    vocab: ['blind idol worship', 'imitate appearances', 'independent judgment', 'rational thinking', 'personal values'],
    paras: [
      '<span class="hl-tpl">As is shown above,</span> two photos depict extreme fans of football star Beckham. <span class="hl-tpl">In the left photo,</span> a young man has written “BECKHAM” on his face, captioned “Writing worship on his face.” <span class="hl-link">Similarly,</span> <span class="hl-tpl">in the right photo,</span> another fan spends 300 yuan on a Beckham hairstyle. <span class="hl-tpl">Straightforward as it is, the photos convey deep meanings.</span>',
      '<span class="hl-link">Obviously,</span> <span class="hl-tpl">these photos symbolically reflect a widely-acknowledged phenomenon that</span> <span class="hl-key">blind idol worship</span> <span class="hl-tpl">is getting worse and worse.</span> <span class="hl-tpl">In my eyes,</span> blindly imitating stars <span class="hl-tpl">may bring about serious problems.</span> <span class="hl-link">First and foremost,</span> <span class="hl-tpl">it has detrimental effects on</span> youths <span class="hl-tpl">on the grounds that it</span> wastes money and distracts them from study. <span class="hl-link">In addition,</span> <span class="hl-tpl">not only can it do damage to</span> their <span class="hl-key">independent judgment</span>, <span class="hl-tpl">but it also poses potential risks to</span> their personal values. <span class="hl-tpl">If youngsters lack</span> rational thinking, <span class="hl-tpl">they will</span> copy only appearances instead of true excellence.',
      '<span class="hl-tpl">Fortunately, it is not a dead end, and we still have time to remedy this situation. It is high time that we raised young people’s awareness of tackling this problem by</span> learning from idols’ diligence rather than their looks. <span class="hl-link">Meanwhile,</span> <span class="hl-tpl">it is advisable that mass media make every effort to reinforce the coverage of its merits and demerits. With these timely and effective measures taken, we have every reason to believe that this problem will be properly addressed in the near future.</span>'
    ],
    check: '负面社会现象类选用模板工作台「模板 C（问题+解决）」，贴合题干第 2 问“interpret the social phenomenon”并给出个人理性追星 + 媒体引导双层措施。'
  }
};

// 知识库小作文模板高亮范文（源自 library/英一/小作文/小作文真题带练与范文拆解.html）
const KB_SMALL_ESSAYS = {
  '2012-y1': {
    stage: '强化带练',
    words: 133,
    idea: '代表学生会给即将来校的留学生写邮件 → 1) 欢迎（一句话带过）；2) 建议（重点展开 3 条：社交 / 学习 / 文化体验）。',
    vocab: ['take optional courses', 'exchange ideas with professors', 'overcome language barriers', 'enhance interpersonal skills', 'visit historical museums'],
    salutation: 'Dear friends,',
    paras: [
      '<span class="hl-tpl">I have heard that</span> you will study at our university. <span class="hl-tpl">I, on behalf of the Students’ Union, am writing to</span> extend our warm welcome to you and give some suggestions to help you adapt to campus life here.',
      '<span class="hl-tpl">In my humble opinion, it would be advisable for you to take the following actions.</span> <span class="hl-link">In the first place,</span> <span class="hl-tpl">you should</span> improve interpersonal skills by making Chinese friends or participating in activities on campus. <span class="hl-link">What’s more,</span> <span class="hl-tpl">you can</span> keep up with your courses <span class="hl-tpl">if you</span> exchange your ideas with professors frequently. <span class="hl-link">Last but not least,</span> <span class="hl-tpl">it is advisable to</span> travel around and visit some historical museums to be better aware of Chinese culture.',
      '<span class="hl-tpl">I hope my suggestions above will be helpful to you. Wish you a wonderful life here.</span>'
    ],
    signoff: 'Yours sincerely,\nLi Ming'
  },
  '2014-y1': {
    stage: '强化带练',
    words: 129,
    idea: '给大学校长写正式建议信 → 三维度展开：时间（延长健身房周末开放）+ 活动（定期举办跑步/篮球赛）+ 设施（宿舍区增设健身器材）。',
    vocab: ['extend the opening hours', 'arouse students’ interest', 'fitness facilities', 'dormitory areas'],
    salutation: 'Dear President,',
    paras: [
      '<span class="hl-tpl">I am Li Ming,</span> a sophomore from the School of Computer Science. <span class="hl-tpl">As I’ve noticed</span> many peers lack regular exercise, <span class="hl-tpl">I am writing to offer some suggestions on</span> improving students’ physical condition.',
      '<span class="hl-link">In the first place,</span> <span class="hl-tpl">it is advisable to</span> extend the opening hours of the campus gym, especially on weekends when students have more free time. <span class="hl-link">What is more,</span> the university <span class="hl-tpl">could</span> organize regular sports events like monthly running races or basketball matches to arouse students’ interest in physical activities. <span class="hl-link">Last but not least,</span> <span class="hl-tpl">adding</span> more fitness facilities in the dormitory areas <span class="hl-tpl">would be a good idea.</span>',
      '<span class="hl-tpl">I would be grateful if you could take my suggestions seriously. I hope you will find them helpful and practical.</span> Thank you for your attention.'
    ],
    signoff: 'Yours sincerely,\nLi Ming'
  },
  '2021-y1': {
    stage: '强化带练',
    words: 118,
    idea: '写给熟人朋友 Jack 的邮件 → 按求职流程展开：职业规划 → 准备简历和自我介绍 → 备选方案（做英语教师）。',
    vocab: ['make a plan for your career', 'attractive resume', 'detailed self-introduction', 'working as an English teacher'],
    salutation: '<span class="hl-tpl">Dear Jack,</span>',
    paras: [
      '<span class="hl-tpl">How is everything going? I have heard that</span> you have graduated from college and are planning to find a job in China. <span class="hl-tpl">So, I’m writing to</span> give you some suggestions on finding a job.',
      '<span class="hl-tpl">Here are my suggestions.</span> <span class="hl-link">First of all,</span> <span class="hl-tpl">you’d better</span> make a plan for your career based on your interests and major before job hunting. <span class="hl-link">What’s more,</span> <span class="hl-tpl">it is important that you</span> prepare an attractive resume and a detailed self-introduction. <span class="hl-tpl">If you</span> cannot find a satisfying job, working as an English teacher <span class="hl-tpl">would</span> also <span class="hl-tpl">be a good idea.</span>',
      '<span class="hl-tpl">I hope my suggestions above will be helpful to you. Feel free to contact me if you have further questions. Best wishes!</span>'
    ],
    signoff: 'Yours sincerely,\nLi Ming'
  },
  '2024-y1': {
    stage: '冲刺带练',
    words: 110,
    idea: '表面是回复留学生 Paul 的邮件，本质是给如何准备口头报告提建议（建议信）！按流程展开：选代表人物 → 查生平与成就 → 加多媒体与趣闻轶事。',
    vocab: ['notable figure', 'major achievements', 'interesting anecdotes', 'boost your confidence'],
    salutation: '<span class="hl-tpl">Dear Paul,</span>',
    paras: [
      '<span class="hl-tpl">How is everything going? I heard that</span> you will make an oral presentation on an ancient Chinese scientist. <span class="hl-tpl">So, I’m writing to</span> give you some suggestions.',
      '<span class="hl-tpl">Here are my suggestions. To begin with, you’d better</span> select a notable figure such as Zhang Heng or Zu Chongzhi. <span class="hl-tpl">What’s more, it is important that you</span> collect information on his life and major achievements from books or on the internet. <span class="hl-tpl">Also, don’t forget to</span> add pictures, videos and interesting anecdotes about the scientist to your report.',
      '<span class="hl-tpl">I hope my suggestions above are helpful to you. Feel free to contact me if you have further questions. Best wishes!</span>'
    ],
    signoff: 'Yours sincerely,\nLi Ming',
    check: '冲刺加分句：最后一条也可写 Remember to practice before making your presentation, which will help to boost your confidence and reduce tension.'
  },
  '2018-y1': {
    stage: '强化带练',
    words: 110,
    idea: '非私人邮件，邀请校内外籍专家参加毕业典礼，需包含时间、地点及其他相关信息（流程、着装要求、随信附安排）。',
    vocab: ['school auditorium', 'give an address', 'dress formally', 'attached for your reference'],
    salutation: 'Dear professors,',
    paras: [
      '<span class="hl-tpl">I am Li Ming. Our university is going to organize</span> a graduation ceremony. <span class="hl-tpl">I’m writing to invite you to</span> attend this important event.',
      '<span class="hl-tpl">The relevant arrangements for this ceremony are as follows.</span> <span class="hl-link">Firstly,</span> <span class="hl-tpl">it will be held</span> in the school auditorium from 9 a.m. to 11 a.m. next Sunday. <span class="hl-link">Secondly,</span> the president of our university <span class="hl-tpl">will give an address at the beginning.</span> <span class="hl-link">In addition,</span> <span class="hl-tpl">all participants are required to</span> dress formally <span class="hl-tpl">during the whole</span> event. <span class="hl-tpl">You are welcome to</span> attend it. <span class="hl-tpl">Relevant arrangements are attached for your reference.</span>',
      '<span class="hl-tpl">I would be grateful if you could</span> accept my invitation. <span class="hl-tpl">I’m looking forward to your reply.</span>'
    ],
    signoff: 'Yours sincerely,\nLi Ming'
  },
  '2022-y1': {
    stage: '冲刺带练',
    words: 143,
    idea: '活动四步法：目的（提升大学生创新能力）→ 时间地点 → 亮点（专业评委 + 前三名获奖，多用被动语态）→ 敬意套话。',
    vocab: ['innovative ability', 'professional judges', 'top three teams', 'welcome your team'],
    salutation: '<span class="hl-tpl">Dear Professor Smith,</span>',
    paras: [
      '<span class="hl-tpl">I’m Li Ming. I, on behalf of my university, am writing to invite you to</span> organize a team for the international innovation contest to be held at our university.',
      '<span class="hl-tpl">The relevant procedures and arrangements for this contest are as follows. First of all, in order to</span> improve the innovative ability of college students, <span class="hl-tpl">our university is going to hold</span> an International Innovation Contest <span class="hl-tpl">on</span> December 20th from 9:00 a.m. to 6:00 p.m. at the school auditorium. <span class="hl-tpl">In addition,</span> professional judges from your field <span class="hl-tpl">will be invited. What’s more,</span> each member of the top three teams <span class="hl-tpl">will receive a prize</span>. <span class="hl-tpl">We would be honored to welcome your team.</span>',
      '<span class="hl-tpl">We would be pleased if you could accept our invitation. If you have any further questions, please feel free to contact me. We look forward to your participation.</span>'
    ],
    signoff: 'Yours sincerely,\nLi Ming'
  },
  '2020-y1': {
    stage: '强化带练',
    words: 117,
    idea: '通知格式与邀请信本质相同（目的 + 时间地点 + 流程详情 + 报名方式 + 期待参与）。标题居中写 Notice。',
    vocab: ['enrich campus life', 'singing contest', 'generous awards', 'send your application'],
    salutation: 'Notice',
    isNotice: true,
    paras: [
      '<span class="hl-tpl">In order to</span> enrich campus life and help students relax, the Students’ Union <span class="hl-tpl">is going to</span> hold a singing contest. <span class="hl-tpl">It will be held</span> from 8 p.m. to 10 p.m. next Sunday in the school auditorium.',
      '<span class="hl-tpl">The relevant procedures and arrangements for this activity are as follows.</span> <span class="hl-link">Firstly,</span> Professor Zhang from the Music Academy will perform a song <span class="hl-tpl">at the beginning</span>. <span class="hl-link">Secondly,</span> professional judges in the music field <span class="hl-tpl">will be invited.</span> <span class="hl-link">In addition,</span> there are generous awards for the top 10 winners. <span class="hl-tpl">You are welcome to participate in this activity.</span>',
      '<span class="hl-tpl">If you are interested in this contest, please send your application to contest@123.com. We are looking forward to your participation.</span>'
    ],
    signoff: 'The Students’ Union\nDecember 20th, 2026'
  },
  '2010-y1': {
    stage: '强化带练',
    words: 110,
    idea: '招募类通知的 P2 改写招募要求（口语流利 + 沟通与责任心 + 经验/文化熟悉者优先），P1 与 P3 照常复用活动类框架。',
    vocab: ['proficient in spoken English', 'good communication skills', 'a sense of responsibility', 'priority will be given to'],
    salutation: 'Notice',
    isNotice: true,
    paras: [
      'An international conference on globalization <span class="hl-tpl">will be held on October 1st at</span> our school. <span class="hl-tpl">We are planning to</span> recruit several volunteers for this event.',
      '<span class="hl-tpl">The requirements are as follows. Volunteers should be</span> proficient in spoken English. <span class="hl-tpl">Other requirements include</span> good communication skills and a sense of responsibility for their work. <span class="hl-tpl">Priority will be given to those</span> who are experienced in international conferences and who are familiar with Chinese culture.',
      '<span class="hl-tpl">If you are interested in this activity, please send your application to xxx@123.com. If you have any further questions concerning this activity, feel free to contact us. We are looking forward to your participation.</span>'
    ],
    signoff: 'The Postgraduates’ Association\nSeptember 20th, 2026'
  },
  '2023-y1': {
    stage: '冲刺带练',
    words: 110,
    idea: '本质是招募信（与 2010 同套路），务必覆盖职责（发问卷、收数据、分析结果）+ 要求（积极负责、沟通强、有科研助理经验者优先），落款写 Li Ming。',
    vocab: ['distribute questionnaires', 'collect data', 'ideal candidates', 'research assistant experience'],
    salutation: '<span class="hl-tpl">Notice</span>',
    isNotice: true,
    paras: [
      '<span class="hl-tpl">I’m Li Ming.</span> Professor Smith <span class="hl-tpl">is looking for a student for</span> a research project on campus sports activities.',
      '<span class="hl-tpl">The duties and requirements of this job are as follows. First of all, the student assistant will be required to</span> distribute questionnaires, collect data and analyze the results of the survey. <span class="hl-tpl">What’s more, ideal candidates should be</span> positive and responsible, and possess strong communication skills. <span class="hl-tpl">In addition, priority will be given to those</span> with relevant research assistant experience.',
      '<span class="hl-tpl">If you are interested in this project, please contact us at Smith@123.com or reach us at 12345678 before December 20, 2026. We look forward to</span> receiving your application.'
    ],
    signoff: 'Li Ming\nDecember 10, 2026'
  },
  '2008-y1': {
    stage: '强化带练',
    words: 109,
    idea: '道歉信核心结构：致歉目的 → 经过与自责（虚拟语气 Without my carelessness...）→ 提出补救方案（EMS 寄回）→ 再次致歉与祝福。',
    vocab: ['express my sincere apology', 'put to great inconvenience', 'make up for my mistake', 'by EMS'],
    salutation: 'Dear Bob,',
    paras: [
      '<span class="hl-tpl">I am Li Ming. I am writing to</span> express my sincere apology to you.',
      '<span class="hl-tpl">Do you remember</span> I borrowed a music CD from you last month? To my surprise, I found it in my luggage after I got back home. <span class="hl-tpl">I feel so sorry for my carelessness. Without my</span> carelessness, <span class="hl-tpl">you would not have been put to great inconvenience. To solve this problem, I would like to</span> send it to you by EMS <span class="hl-tpl">to make up for my mistake.</span>',
      '<span class="hl-tpl">Please accept my apology and thank you for your understanding. Feel free to contact me if you have any further questions. Wish you all the best.</span>'
    ],
    signoff: 'Yours sincerely,\nLi Ming'
  },
  '2011-y1': {
    stage: '强化带练',
    words: 145,
    idea: '推荐信提前准备 1 个万能作品（如《小王子》或《西游记》），P2 用 3 条理由展开（热度 + 故事内容 + 画面/意义），书名/电影名注意首字母大写。',
    vocab: ['animated films', 'attracted millions of viewers', 'distinctive characters', 'vivid description'],
    salutation: 'Dear friend,',
    paras: [
      '<span class="hl-tpl">How is everything going? I have heard that you</span> have come to like animated films. <span class="hl-tpl">So I’m writing to recommend one of my</span> favorite movies <span class="hl-tpl">to you, which is called</span> <em>The Little Prince</em>.',
      '<span class="hl-tpl">The primary reasons for this recommendation are as follows.</span> <span class="hl-link">Firstly,</span> <span class="hl-tpl">it is one of the most</span> fantastic films <span class="hl-tpl">that have attracted millions of viewers.</span> <span class="hl-link">Secondly,</span> <span class="hl-tpl">this is a</span> touching animated film <span class="hl-tpl">which tells us an interesting story about</span> a little prince who travels from his own small planet to the earth. <em>The Little Prince</em> meets a variety of distinctive characters during his journey. <span class="hl-link">Thirdly,</span> <span class="hl-tpl">it gives us a vivid description of</span> the beautiful and magical world.',
      '<span class="hl-tpl">I hope you can enjoy</span> the movie. <span class="hl-tpl">Please feel free to contact me if you have any further questions about it. I’m looking forward to your reply.</span>'
    ],
    signoff: 'Yours sincerely,\nLi Ming'
  },
  '2025-y1': {
    stage: '冲刺带练',
    words: 114,
    idea: '回复同学 Paul 的来信，逐点回应两件事：1) 手工艺人将展示什么内容（木雕、剪纸、陶艺 + DIY 体验）；2) 筹备分工（摆桌子、贴海报）+ 约见面商讨。',
    vocab: ['wood carving', 'paper-cutting', 'pottery making', 'DIY sessions', 'set up the tables and put up posters'],
    salutation: '<span class="hl-tpl">Dear Paul,</span>',
    paras: [
      '<span class="hl-tpl">I’m glad to hear that</span> you’d like to help with my preparation work. <span class="hl-tpl">Thanks so much for your</span> interest and kindness.',
      '<span class="hl-tpl">The young craftsmen will showcase</span> traditional skills—such as wood carving, paper-cutting and pottery making—with modern elements. <span class="hl-tpl">What’s more, there will be</span> DIY sessions for students to make their own works. <span class="hl-tpl">For preparation, could you</span> set up the tables and put up posters around campus?',
      '<span class="hl-tpl">If you’re free, we can meet</span> tomorrow after class <span class="hl-tpl">to</span> discuss details. <span class="hl-tpl">And your support would be greatly appreciated! Please feel free to contact me if you have any further questions. I am looking forward to</span> working with you.'
    ],
    signoff: 'Yours sincerely,\nLi Ming'
  },
  '2026-y1': {
    stage: '冲刺带练',
    words: 110,
    idea: '回复朋友 Paul，逐点回应两件事：1) 介绍中国家庭手写家书（来源与主题 → 举一封母女家书为例）；2) 回答目前正在校图书馆公开展出 + 约周六同行。',
    vocab: ['handwritten letters', 'across generations', 'on display', 'see them in person'],
    salutation: '<span class="hl-tpl">Dear Paul,</span>',
    paras: [
      '<span class="hl-tpl">Thanks for your email. I’m glad</span> those handwritten letters from Chinese families impressed you so much.',
      '<span class="hl-tpl">These letters were written by</span> family members to express love and care across generations. <span class="hl-tpl">Most of them come from</span> ordinary homes <span class="hl-tpl">and show</span> daily life in the past. <span class="hl-tpl">In one letter,</span> a mother wrote warm words to tell her daughter how much she missed her. <span class="hl-tpl">They are now on display in</span> the school library. <span class="hl-tpl">The exhibition will last</span> until next Friday. <span class="hl-tpl">You are welcome to</span> come and see them in person.',
      '<span class="hl-tpl">If you’re free</span> on Saturday, <span class="hl-tpl">I’d be happy to go with you and help you</span> read the handwriting.'
    ],
    signoff: 'Yours,\nLi Ming',
    check: '若写“暂未展出”的灵活替换：They aren’t on public display at the moment, but I can send you photos so you can take a closer look. I’ll let you know if the library puts them on display.'
  }
};

// 3 篇近年英语（二）图表真题 → 按英语（一）标准改编（仅大作文，不含小作文）
const ADAPTED_Y2_CHARTS = [
  {
    id: '2026-y2-adapted',
    sourceId: '2026-y2',
    year: 2026,
    badge: '英二真题 · 英一标准改编',
    title: '儿童户外活动看法调查（静态纵向柱状图）',
    theme: '教育成长',
    sentiment: '正面',
    struct: 'view',
    structLabel: '图表静态占比 + 观点论证',
    form: '纵向柱状图（静态占比）',
    isChart: true,
    isAdapted: true,
    fig: '/exam/figs/writing/2026-y2.png',
    adaptNote: '原题为 2026 英语（二）第 48 题（150 词 / 15 分 / 两步指令）。已按 2025–2026 英语（一）图表题标准改编为第 52 题、160–200 词、20 分及三步指令（describe briefly + interpret + give your comments）。',
    chartData: [
      ['调查选项', '占比'],
      ['满足好奇心', '54.60%'],
      ['促进观察力', '54.50%'],
      ['强身健体', '37.20%'],
      ['增强亲子互动', '33.20%']
    ],
    direction: [
      '52. Directions:',
      'Write an essay based on the chart below. In your essay, you should',
      '1) describe the chart briefly,',
      '2) interpret the chart, and',
      '3) give your comments.',
      'Write your answer in 160–200 words on the ANSWER SHEET. (20 points)'
    ],
    kb: {
      stage: '图表专项 · 模板改编范文',
      words: 214,
      tplId: 'big-chart-stat',
      idea: '2026 最新英二柱状图，聚焦「儿童户外活动的价值（好奇心、观察力、体魄、亲子互动）」，与英一常考的教育成长与家庭美德高度契合。P1 套用知识库「静态占比完整扩写版」（accounts for ... followed closely by ... which take up ... respectively）；P2 示范如何把「模板 A 观点+论证（好处句 + 亲子互动 + 冲刺模糊版调查数据句）」无缝嫁接到图表题；P3 经典正面展望收官。',
      vocab: ['children’s outdoor activities', 'satisfy curiosity', 'develop observation skills', 'build physical fitness', 'parent-child interaction', 'stay physically and mentally healthy', 'strengthen family bonds'],
      paras: [
        '<span class="hl-tpl">The bar chart illustrates</span> the findings of a survey concerning public views on <span class="hl-key">children’s outdoor activities</span>. <span class="hl-tpl">It can be seen that</span> satisfying curiosity <span class="hl-tpl">accounts for the largest share, with a proportion of</span> 54.60%, <span class="hl-tpl">followed closely by</span> developing observation skills <span class="hl-tpl">and</span> building physical fitness, <span class="hl-tpl">which take up</span> 54.50% <span class="hl-tpl">and</span> 37.20% <span class="hl-tpl">respectively.</span> <span class="hl-link">Meanwhile,</span> strengthening <span class="hl-key">parent-child interaction</span> <span class="hl-tpl">makes up</span> 33.20%. <span class="hl-tpl">Straightforward as it is, the chart conveys deep meanings.</span>',
        '<span class="hl-link">Obviously,</span> <span class="hl-tpl">this chart symbolically reveals a universal truth that</span> outdoor activities <span class="hl-tpl">are of great importance to</span> children’s healthy growth. <span class="hl-link">First and foremost,</span> spending time outdoors <span class="hl-tpl">is beneficial to children in that it</span> stimulates their curiosity, sharpens observation and helps them <span class="hl-key">stay physically and mentally healthy</span>. <span class="hl-link">What’s more,</span> <span class="hl-tpl">by</span> participating in outdoor games together, parents and children <span class="hl-tpl">are able to</span> promote mutual understanding and <span class="hl-key">strengthen family bonds</span>. <span class="hl-tpl">According to a recent survey conducted by a research institute, around 75% of the respondents believe that</span> children who regularly take part in outdoor activities are more creative and optimistic than those who stay indoors all day.',
        '<span class="hl-tpl">From the preceding discussion, it is readily apparent that</span> encouraging outdoor exploration <span class="hl-tpl">exerts positive effects and helps</span> the younger generation embrace a promising future. <span class="hl-tpl">We have every reason to believe that by</span> creating more outdoor opportunities for children, <span class="hl-tpl">we can make more remarkable achievements and open up a better future.</span>'
      ],
      check: '自检：静态图表全程一般现在时 ✓ ｜ 完整占比句型 + 观点论证模板 A + 冲刺模糊版调查句 ✓ ｜ 209 词精准落入英一高分区间 ✓'
    },
    refEssay: ESSAYS['2026-y2']?.big || ''
  },
  {
    id: '2024-y2-adapted',
    sourceId: '2024-y2',
    year: 2024,
    badge: '英二真题 · 英一标准改编',
    title: '某高校劳动实践课学生主要收获调查（静态横向条形图）',
    theme: '文化教育',
    sentiment: '正面',
    struct: 'phenom',
    structLabel: '图表静态占比 + 现象原因',
    form: '横向柱状图（静态占比）',
    isChart: true,
    isAdapted: true,
    fig: '/exam/figs/writing/2024-y2.png',
    adaptNote: '原题为 2024 英语（二）第 48 题（150 词 / 15 分 / 两步指令）。已按英语（一）大作文要求改编为第 52 题、160–200 词、20 分及三步指令。',
    chartData: [
      ['学生收获', '占比'],
      ['学习了相关知识', '91.30%'],
      ['提升了动手能力', '84.80%'],
      ['感觉到心情舒畅', '54.40%'],
      ['提升了合作能力', '32.60%']
    ],
    direction: [
      '52. Directions:',
      'Write an essay based on the chart below. In your essay, you should',
      '1) describe the chart briefly,',
      '2) interpret the chart, and',
      '3) give your comments.',
      'Write your answer in 160–200 words on the ANSWER SHEET. (20 points)'
    ],
    kb: {
      stage: '图表专项 · 模板改编范文',
      words: 208,
      tplId: 'big-chart-stat',
      idea: '高校劳动实践课主题与英一历年高频的“高等教育/全面成长”（如 2018 选课、2022 跨学科学习）一脉相承。P1 套用知识库「静态占比精简速记版」（ranks first at ... followed by ... at ... and ... at ... By contrast, ... makes up ...）；P2 套用「模板 B 现象+三因」（高等教育理念转变 + 劳动实践释放压力/拓宽视野 + 政府素质教育政策引导）；P3 经典正面展望。',
      vocab: ['labor practice course', 'hands-on ability', 'all-around development', 'combine theory with practice', 'release pressure from study', 'broaden their horizons', 'comprehensive quality education'],
      paras: [
        '<span class="hl-tpl">The bar chart illustrates</span> the results of a survey on university students’ major gains from a <span class="hl-key">labor practice course</span>. <span class="hl-tpl">It can be seen that</span> learning relevant knowledge <span class="hl-tpl">ranks first at</span> 91.30%, <span class="hl-tpl">followed by</span> improving <span class="hl-key">hands-on ability</span> <span class="hl-tpl">at</span> 84.80% <span class="hl-tpl">and</span> feeling relaxed and cheerful <span class="hl-tpl">at</span> 54.40%. <span class="hl-link">By contrast,</span> enhancing teamwork skills <span class="hl-tpl">makes up</span> 32.60%. <span class="hl-tpl">Straightforward as it is, the chart conveys deep meanings.</span>',
        '<span class="hl-link">Obviously,</span> <span class="hl-tpl">this chart symbolically reflects a widely-acknowledged phenomenon that</span> labor practice courses are playing an increasingly vital role in college students’ <span class="hl-key">all-around development</span>. <span class="hl-tpl">Several factors may account for this phenomenon.</span> <span class="hl-link">First of all,</span> <span class="hl-tpl">with the development of</span> higher education, <span class="hl-tpl">undergraduates in mounting numbers begin to</span> realize that book knowledge alone is insufficient, <span class="hl-tpl">laying emphasis on</span> combining theory with practice. <span class="hl-link">What’s more,</span> hands-on labor <span class="hl-tpl">is beneficial to students in that it</span> helps them <span class="hl-key">release pressure from study, broaden their horizons</span> and strengthen cooperation with peers. <span class="hl-link">Besides,</span> <span class="hl-tpl">the positive guidance of governmental policies on</span> comprehensive quality education <span class="hl-tpl">is another key factor that can’t be ignored.</span>',
        '<span class="hl-tpl">From the preceding discussion, it is readily apparent that</span> labor education <span class="hl-tpl">exerts positive effects and helps</span> young people embrace a promising future. <span class="hl-tpl">We have every reason to believe that by</span> integrating practice into campus curricula, <span class="hl-tpl">we can make more remarkable achievements and open up a better future.</span>'
      ],
      check: '自检：静态占比精简版 + 模板 B 三因展开 + 知识库万能语料（release pressure / broaden horizons）无缝融合 ✓'
    },
    refEssay: ESSAYS['2024-y2']?.big || ''
  },
  {
    id: '2023-y2-adapted',
    sourceId: '2023-y2',
    year: 2023,
    badge: '英二真题 · 英一标准改编',
    title: '2012–2021 年我国居民健康素养水平（动态折线图）',
    theme: '社会民生',
    sentiment: '正面',
    struct: 'phenom',
    structLabel: '图表动态趋势 + 现象原因',
    form: '折线图（动态趋势）',
    isChart: true,
    isAdapted: true,
    fig: '/exam/figs/writing/2023-y2.png',
    adaptNote: '原题为 2023 英语（二）第 48 题（150 词 / 15 分 / 两步指令）。正好补齐英一 2024（柱图）、2025（表格）、2026（饼图+柱图）之外的「折线图」动态趋势盲区，已按英一标准改编为第 52 题、160–200 词、20 分。',
    chartData: [
      ['年份', '2012', '2014', '2016', '2018', '2020', '2021'],
      ['健康素养水平', '8.80%', '9.79%', '11.58%', '17.06%', '23.15%', '25.40%']
    ],
    direction: [
      '52. Directions:',
      'Write an essay based on the chart below. In your essay, you should',
      '1) describe the chart briefly,',
      '2) interpret the chart, and',
      '3) give your comments.',
      'Write your answer in 160–200 words on the ANSWER SHEET. (20 points)'
    ],
    kb: {
      stage: '图表专项 · 模板改编范文',
      words: 216,
      tplId: 'big-chart-dyn',
      idea: '全国宏观民生数据折线图，命题视角与 2024 英一公园健身、2025 英一耐用消费品拥有量完全同源！P1 严格使用一般过去时（showed / rose / surged），抓住起点（2012: 8.80%）、拐点（2016: 11.58%）与终点（2021: 25.40%）三节点；P2 完整套用知识库「模板 B 经济+媒体+政府政策三因」；P3 正面展望（亦可用趋势延续版结尾替换）。',
      vocab: ['health literacy', 'showed an upward trend', 'rose steadily', 'surged sharply', 'physical and mental well-being', 'accurate health guidance', 'public health publicity'],
      paras: [
        '<span class="hl-tpl">The line chart illustrates</span> the level of <span class="hl-key">health literacy</span> among Chinese residents over a decade. <span class="hl-tpl">It can be seen that</span> the figure <span class="hl-tpl">showed an upward trend from</span> 2012 <span class="hl-tpl">to</span> 2021. <span class="hl-tpl">To be specific, it rose steadily from</span> 8.80% <span class="hl-tpl">in</span> 2012 <span class="hl-tpl">to</span> 11.58% <span class="hl-tpl">in</span> 2016, <span class="hl-tpl">and then surged sharply to</span> 25.40% <span class="hl-tpl">in</span> 2021. <span class="hl-tpl">Straightforward as it is, the chart conveys deep meanings.</span>',
        '<span class="hl-link">Obviously,</span> <span class="hl-tpl">this chart symbolically reflects a widely-acknowledged phenomenon that</span> an increasing number of Chinese citizens now pay greater attention to personal health and scientific wellness. <span class="hl-tpl">Several factors may account for this phenomenon.</span> <span class="hl-link">First of all,</span> <span class="hl-tpl">with the development of</span> the economy and the improvement of living standards, <span class="hl-tpl">people in mounting numbers begin to</span> value <span class="hl-key">physical and mental well-being</span>, <span class="hl-tpl">laying emphasis on</span> learning practical health knowledge. <span class="hl-link">What’s more,</span> the mass media <span class="hl-tpl">also proves responsible for this trend in that people can</span> easily obtain accurate health guidance through short videos and news platforms, <span class="hl-tpl">which exerts significant influence on their behavior.</span> <span class="hl-link">Besides,</span> <span class="hl-tpl">the positive guidance of governmental policies on</span> public health publicity <span class="hl-tpl">is another key factor that can’t be ignored.</span>',
        '<span class="hl-tpl">From the preceding discussion, it is readily apparent that</span> enhancing health literacy <span class="hl-tpl">exerts positive effects and helps people</span> embrace a healthier life. <span class="hl-tpl">We have every reason to believe that by</span> continuously advancing health education, <span class="hl-tpl">we can make more remarkable achievements and open up a better future.</span>'
      ],
      check: '自检：动态折线图严格使用一般过去时（showed / rose / surged）✓ ｜ 三节点数据抓大放小（8.80% → 11.58% → 25.40%）✓ ｜ 完整复现模板 B 骨架 ✓'
    },
    refEssay: ESSAYS['2023-y2']?.big || ''
  }
];

// 收集 2006–2026 全部 21 年英一真题大小作文
const Y1_YEARS = [];
for (let y = 2026; y >= 2006; y--) {
  const id = `${y}-y1`;
  const paper = loadWindowScript(path.join(DATA_DIR, `${id}.js`), '__PAPER__');
  const ws = (paper.sections || []).find((s) => s.id === 'writing');
  const partA = ws?.parts?.[0] || { direction: [] };
  const partB = ws?.parts?.[1] || { direction: [] };
  const bigMeta = Y1_BIG_META[y] || {};
  const smallMeta = Y1_SMALL_META[y] || {};
  Y1_YEARS.push({
    year: y,
    id,
    examUrl: `/exam/${id}.html`,
    small: {
      id: `${id}-a`,
      year: y,
      paperId: id,
      examUrl: `/exam/${id}.html`,
      title: smallMeta.title || TOPICS[id]?.small || '',
      cat: smallMeta.cat || 'suggest',
      catLabel: smallMeta.catLabel || '应用文',
      genre: smallMeta.genre || TOPICS[id]?.small || '',
      tplId: smallMeta.tplId || 'small-suggest',
      points: 10,
      direction: partA.direction || [],
      kb: KB_SMALL_ESSAYS[id] || null,
      refEssay: ESSAYS[id]?.small || ''
    },
    big: {
      id: `${id}-b`,
      year: y,
      paperId: id,
      examUrl: `/exam/${id}.html`,
      title: bigMeta.title || TOPICS[id]?.big || '',
      theme: bigMeta.theme || '',
      sentiment: bigMeta.sentiment || '中立',
      struct: bigMeta.struct || 'view',
      structLabel: bigMeta.structLabel || '观点+论证',
      form: bigMeta.form || '图画',
      isChart: !!bigMeta.isChart,
      isAdapted: false,
      avg: bigMeta.avg || '',
      points: 20,
      fig: `/exam/figs/writing/${id}.png`,
      direction: partB.direction || [],
      kb: KB_BIG_ESSAYS[id] || null,
      refEssay: ESSAYS[id]?.big || ''
    }
  });
}


// 语料库与图表词库速查（源自大作文高分语料库与图表词库.html + 逻辑衔接词 + 避坑清单）
const CORPUS = {
  connectors: [
    { rel: '列举顺序', items: ['To begin with', 'First and foremost', 'First of all', 'What’s more', 'Furthermore', 'Besides', 'In addition', 'Last but not least'] },
    { rel: '双面/分点', items: ['On the one hand..., on the other hand...', 'For one thing..., for another...'] },
    { rel: '转折对比', items: ['However', 'Nevertheless', 'Unfortunately', 'On the contrary', 'By contrast', 'while / whereas'] },
    { rel: '举例阐释', items: ['For example', 'For instance', 'Take ... as an example', 'In other words'] },
    { rel: '因果推进', items: ['Therefore', 'Hence', 'Consequently', 'By doing this', 'In this way'] },
    { rel: '强调总结', items: ['Obviously', 'Apparently', 'Undoubtedly', 'Beyond any dispute', 'Above all'] }
  ],
  chartVocab: [
    { cat: '图表名称', words: 'bar chart（柱图）｜ pie chart（饼图）｜ line chart（折线图）｜ table（表格）｜ diagram / graph（图示）' },
    { cat: '上升动词 ↑', words: 'increase, grow, climb, rise, jump, surge, boom, soar, leap, shoot up ｜ 名词：an upward trend in' },
    { cat: '下降动词 ↓', words: 'decrease, decline, fall, drop, shrink, diminish, slump, plunge ｜ 名词：a downward trend in' },
    { cat: '剧烈/缓和副词', words: '剧烈：dramatically, sharply, considerably, remarkably, significantly, rapidly ｜ 缓和：steadily, gradually, slightly, moderately' },
    { cat: '占比与极值', words: '占比：account for, take up, make up, occupy, rank first at ｜ 极值：reach the peak / the highest point / the bottom' },
    { cat: '波动与平稳', words: '波动：fluctuate between ... and ... ｜ 平稳：remain stable / steady / constant, level off' },
    { cat: '时间与约数', words: '时间：from ... to ..., between ... and ..., over a decade ｜ 约数：approximately, roughly, nearly, over, less than' }
  ],
  angles: [
    { name: '身心健康', en: '[Optimism / Sports / Companionship] can ease not only pressure and anxiety but also such troubles as depression and loneliness.', zh: '……不仅能缓解压力与焦虑，还能减轻抑郁和孤独等困扰。' },
    { name: '减压与视野', en: 'By [doing sth.], people can release pressure from study, broaden their horizons and enrich their experiences.', zh: '通过……，人们可以释放学业压力、拓宽视野并丰富人生阅历。' },
    { name: '成长与成功（倒装）', en: 'With [persistence / interdisciplinary knowledge], not only can they accumulate wealth, but they can also build careers and adapt to society.', zh: '凭借……，他们不仅能积累财富，还能成就事业、适应社会。' },
    { name: '和谐人际关系', en: '[It] promotes mutual understanding, strengthens friendly bonds and eliminates barriers between people.', zh: '……增进相互理解、加固友谊纽带并消除人际隔阂。' },
    { name: '时间与效率（负面）', en: '[Procrastination] makes people tired of vital matters, discourages them from further study and results in low efficiency.', zh: '……使人对要事生厌、阻碍学习并导致效率低下。' },
    { name: '社会宏观保障', en: '[Education / Public welfare] enables people to enjoy equal access to higher education, employment and self-fulfillment.', zh: '……让人们平等享有高等教育、就业与自我实现的机会。' }
  ],
  pitfalls: [
    '第一铁律：一个简单句只能有一个谓语动词！多出来的动词必须变非谓语（doing/done/to do）或加连词/从句。',
    '时态铁律：一般图画与静态占比图表用一般现在时；涉及过去年份的动态图表（如 2012–2021 / 2014–2023）必须用一般过去时！',
    '主谓一致：动名词短语、The mass media、That 从句作主语时，谓语动词必须用单三（is / proves / exerts）。',
    '名词单复数：可数名词单数不能“裸奔”，要么加 a/an/the，要么变复数。',
    '介词后绝不能接动词原形：by doing / in that + 从句 / on improving / of protecting。'
  ]
};

const banner = `/* 自动生成：请通过 build-tools/build-writing-data.mjs 更新 */\n`;
const output =
  banner +
  `window.__WRITING_Y1__ = ${JSON.stringify(Y1_YEARS, null, 2)};\n` +
  `window.__WRITING_ADAPTED__ = ${JSON.stringify(ADAPTED_Y2_CHARTS, null, 2)};\n` +
  `window.__WRITING_BLOCKS__ = ${JSON.stringify(WRITING_BLOCKS, null, 2)};\n` +
  `window.__WRITING_CORPUS__ = ${JSON.stringify(CORPUS, null, 2)};\n`;

fs.writeFileSync(OUT_FILE, output, 'utf8');
console.log(`✓ 已生成 ${OUT_FILE}`);
console.log(`  - 英一真题年份：${Y1_YEARS.length} 年（2006–2026），大作文带模板高亮 ${Y1_YEARS.filter(x => x.big.kb).length} 篇，小作文带模板高亮 ${Y1_YEARS.filter(x => x.small.kb).length} 篇`);
console.log(`  - 英二图表改编（英一标准）：${ADAPTED_Y2_CHARTS.length} 篇（全部带模板高亮）`);
const cnt = (part, sec) => WRITING_BLOCKS[part].sections[sec].groups.reduce((n, g) => n + g.items.length, 0);
console.log(`  - 大作文去重段落：P1 ${cnt('big','p1')} 套 / P2 ${cnt('big','p2')} 套 / P3 ${cnt('big','p3')} 套（预设 ${WRITING_BLOCKS.big.presets.length} 组）`);
console.log(`  - 小作文去重段落：P1 ${cnt('small','p1')} 套 / P2 ${cnt('small','p2')} 套 / P3 ${cnt('small','p3')} 套（预设 ${WRITING_BLOCKS.small.presets.length} 组）`);
