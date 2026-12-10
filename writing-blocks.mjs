/**
 * 互动模板工作台 · 按第一段 / 第二段 / 第三段彻底去重整理的模块库
 * 100% 源自知识库《大作文万能模板与核心功能句》《小作文分类模板与功能句》
 *
 * token 类型：
 *   { t: 'tpl', v: '...' }                          固定模板句（可开启红底模板高亮）
 *   { t: 'slot', id: '...', ph: '...', hint: '...' } 可编辑槽位胶囊
 *   { t: 'swap', id: '...', opts: ['...', '...'] }   点击切换的高频衔接/同义词
 *   { t: 'txt', v: '...' }                          标点或中性文本
 */

const T = (v) => ({ t: 'tpl', v });
const S = (id, ph, hint = '') => ({ t: 'slot', id, ph, hint });
const W = (id, opts) => ({ t: 'swap', id, opts });
const X = (v) => ({ t: 'txt', v });

export const WRITING_BLOCKS = {
  // =========================================================================
  // 一、大作文（Part B · 20 分）
  // 第一段 14 套（图画 7 + 图文/图表 7）· 第二段 7 套（彻底去重）· 第三段 5 套（彻底去重）
  // =========================================================================
  big: {
    label: '大作文（Part B · 20 分）',
    targetWords: '180–215 词',
    desc: '按第一段（描图/图表）、第二段（观点/现象/问题）、第三段（展望/措施）彻底去重拆解；任意三段可自由组合拼装。',
    sections: {
      p1: {
        title: '第一段 · 描图 / 图表描述与过渡',
        short: '第一段（P1）',
        role: '3–4 句 · 约 45–60 词 · 描图/描数据 + 过渡句',
        groups: [
          {
            group: '图画类 · 描图（7 套）',
            items: [
              {
                id: 'bp1-pic-dual',
                name: '单图双主体 / 双图对比（最常用）',
                tag: '双主体/双图 · 地点全倒装',
                when: '适用：一幅画两人对比（如 2012 半瓶水、2022 讲座）或两幅对比漫画。',
                tokens: [
                  W('bp1_dual_open', ['In the picture above are ', 'In the pictures above are ']),
                  S('p1_subj', '主体人物与场景总述', '如 two men standing in front of a glass bottle'),
                  X('. '),
                  W('bp1_dual_l', ['The person on the left, ', 'In the left picture, the person ']),
                  S('p1_left_det', '伴随细节/动作', '如 with a gloomy look'),
                  T(', says, “'), S('p1_left_say', '左图对话或文字', '如 It’s all gone.'), X('” '),
                  W('bp1_dual_cmp', ['By contrast,', 'On the contrary,', 'Similarly,']), X(' '),
                  W('bp1_dual_r', ['the one on the right ', 'in the right portrayal, the one ']),
                  S('p1_right_act', '右图人物与主要动作', '如 comments differently, “Luckily, there is still some left.”'),
                  X(' '),
                  T('Straightforward as it is, the drawing conveys deep meanings.')
                ],
                zh: '地点全倒装总述（In the picture above are...）→ 左主体细节与话语 → 衔接词 + 右主体对比 → 倒装万能过渡句（Straightforward as it is...）。',
                demo: {
                  p1_subj: 'two men standing in front of a glass bottle with half of the water spilling out',
                  p1_left_det: 'with a gloomy look',
                  p1_left_say: 'It’s all gone.',
                  p1_right_act: 'comments differently, “Luckily, there is still some left.”'
                }
              },
              {
                id: 'bp1-pic-dual-cap',
                name: '双图对比 · 含底部标题（Caption）',
                tag: '双图 + 中文标题',
                when: '适用：带底部标题的两幅对比漫画（如 2014 相携、2016 榜样、2017 读书）。',
                tokens: [
                  T('In the pictures above are '), S('p1_subj', '人物关系总述', '如 a mother and her beloved daughter'),
                  X('. '),
                  T('In the left picture, '), S('p1_left_det', '左图时间/动作', '如 three decades ago, the young mother held her daughter’s hand'),
                  X('. '),
                  W('bp1_dcap_cmp', ['Similarly,', 'By contrast,']), X(' '),
                  T('in the right portrayal, '), S('p1_right_act', '右图动作与细节', '如 the grown-up daughter is now supporting her mother with her own hands'),
                  X('. '),
                  W('bp1_dcap_lead', ['The caption below the picture reads, “', 'The caption below the picture indicates, “']),
                  S('p1_cap', '底部标题译文', '如 Mutual Support'),
                  X('.” '),
                  T('Straightforward as it is, the drawing conveys deep meanings.')
                ],
                zh: '总述人物关系 → 左图时间与动作 → Similarly / By contrast 引出右图 → 准确引用底部 Caption 标题 + 万能过渡句。',
                demo: {
                  p1_subj: 'a mother and her beloved daughter',
                  p1_left_det: 'three decades ago, the young mother held her young daughter’s hand carefully as she learned to walk',
                  p1_right_act: 'the grown-up daughter is now supporting her aging mother with her own hands',
                  p1_cap: 'Mutual Support'
                }
              },
              {
                id: 'bp1-pic-single-participle',
                name: '单图单主体 · 黄金句型 ① 分词插入语',
                tag: '单图 · 分词插入语',
                when: '适用：单图单个核心人物/群体（如 2018 选课、2013 毕业生、2021 学唱戏）。',
                tokens: [
                  W('bp1_sp_in', ['As is shown above, ', 'It is vividly depicted that ']),
                  S('p1_who', '主体人物', '如 a group of graduates / a young student'),
                  X(', '),
                  S('p1_part', '次要动作 V-ing/V-ed 插入语', '如 sitting in front of a computer with a course selection system on it'),
                  X(', '),
                  S('p1_main', '主要动作（多用进行时）', '如 is considering whether to choose challenging courses or easy ones'),
                  X('. '),
                  T('Straightforward as it is, the drawing conveys deep meanings.')
                ],
                zh: '知识库黄金句型 ①：主体 + 分词短语插入语 + 主句谓语（进行时）+ 倒装过渡句。',
                demo: {
                  p1_who: 'a young student',
                  p1_part: 'sitting in front of a computer with a course selection system on it',
                  p1_main: 'is considering whether to choose challenging courses with new knowledge or easy ones with high scores'
                }
              },
              {
                id: 'bp1-pic-single-inv',
                name: '单图单主体 · 黄金句型 ② 地点全倒装',
                tag: '单图 · 地点全倒装',
                when: '适用：地点明确的画面（如 2013 十字路口、2002 画面中央），单句直接拉高语法分。',
                tokens: [
                  S('p1_place', '地点状语+谓语（倒装）', '如 At a fork in the road stand / In the middle of the picture is'),
                  X(' '),
                  S('p1_who', '主体人物', '如 a group of graduates'),
                  X(', '),
                  S('p1_part', '分词短语 / with 伴随细节', '如 with an air of confusion on their faces, facing four different choices'),
                  X('. '),
                  T('Straightforward as it is, the drawing conveys deep meanings.')
                ],
                zh: '知识库黄金句型 ②：地点状语前置全倒装 + with 伴随/分词短语，紧凑有力。',
                demo: {
                  p1_place: 'At a fork in the road stand',
                  p1_who: 'a group of graduates',
                  p1_part: 'with an air of confusion on their faces, facing four different choices: hunting for a job, taking the postgraduate exam, going abroad and starting a business'
                }
              },
              {
                id: 'bp1-pic-single-there',
                name: '单图单主体 · 黄金句型 ③ There be + with 伴随',
                tag: '单图 · There be',
                when: '适用：任何单图场景稳妥兜底（如 2007 足球点球、2010 文化火锅）。',
                tokens: [
                  T('There '), W('bp1_th_be', ['is ', 'are ']),
                  S('p1_who', '主体人物与地点', '如 a man on a football field'),
                  X(', '),
                  S('p1_part', '分词动作 + with 细节', '如 preparing to shoot at the goal, with an image in his mind'),
                  X('. '),
                  T('Straightforward as it is, the picture conveys deep meanings.')
                ],
                zh: '知识库黄金句型 ③：There is/are + 主体 + 地点 + 分词动作 + with 伴随细节。',
                demo: {
                  p1_who: 'a man on a football field',
                  p1_part: 'preparing to shoot at the goal defended by a goalkeeper, with an image in his mind in which the huge goalkeeper fills the entire goal'
                }
              },
              {
                id: 'bp1-pic-scene',
                name: '单图群像场景 + 人物对话',
                tag: '群像场景 · 2023 龙舟赛同款',
                when: '适用：热闹群像或生活场景配人物对话（如 2023 龙舟赛）。',
                tokens: [
                  W('bp1_sc_open', ['As is shown above, ', 'It is vividly depicted that ']),
                  S('p1_scene', '图画主体与核心场景', '如 a crowd of people on the bridge are watching an exciting dragon-boat race'),
                  X('. '),
                  S('p1_detail', '细节动作或人物对话', '如 An old woman says to her husband, “More and more people are taking part in the race.”'),
                  X(' '),
                  T('Straightforward as it is, the drawing conveys deep meanings.')
                ],
                zh: '引入画面核心场景 → 补充人物对话或关键细节 → 万能过渡句衔接第二段。',
                demo: {
                  p1_scene: 'a crowd of people on the bridge are watching an exciting dragon-boat race',
                  p1_detail: 'An old woman says to her husband in an excited tone, “It is great! More and more people are beginning to take part in the dragon-boat race in our village.”'
                }
              },
              {
                id: 'bp1-pic-neg',
                name: '负面图画场景 · Unfortunately 补后果 + 标题',
                tag: '负面讽刺 · 2011/2015 同款',
                when: '适用：负面讽刺漫画（如 2011 旅游乱扔垃圾、2015 聚会低头玩手机）。',
                tokens: [
                  T('As is shown above, '), S('p1_who', '图画主体', '如 two tourists'), X(', '),
                  S('p1_part', '分词伴随动作', '如 sitting in a boat on the lake'), X(', '),
                  S('p1_act', '主要负面行为', '如 are throwing rubbish casually into the lake'), X('. '),
                  W('bp1_neg_un', ['Unfortunately,', 'Worse still,']), X(' '),
                  S('p1_bad', '画面不良后果细节', '如 the lake is full of garbage, which has destroyed the beautiful scenery'), X('. '),
                  T('The caption below the picture reads, “'), S('p1_cap', '标题文字', '如 What’s “Left” after the Travel'), X('.” '),
                  T('Straightforward as it is, the drawing conveys deep meanings.')
                ],
                zh: '先描负面行为，再用 Unfortunately / Worse still 补足不良后果，最后引标题 + 过渡句。',
                demo: {
                  p1_who: 'two tourists',
                  p1_part: 'sitting in a boat on the lake',
                  p1_act: 'are throwing rubbish casually into the lake',
                  p1_bad: 'the lake is full of garbage, which has destroyed the beautiful scenery',
                  p1_cap: 'What’s “Left” after the Travel'
                }
              }
            ]
          },
          {
            group: '图文 / 图表类 · 2024–2026 新趋势（7 套）',
            items: [
              {
                id: 'bp1-mix-pic-chart',
                name: '图文结合 · 左图画 + 右图表（2024 同款）',
                tag: '图文混合 · 进行时 + 过去时',
                when: '适用：2024 英一新题型「左漫画 + 右柱图/折线/表格」。',
                tokens: [
                  T('As is shown above in the left picture, '),
                  S('p1_scene', '左图人物动作与对话', '如 several residents are doing exercise in a newly-built park'),
                  X('. '),
                  W('bp1_mix_mid', ['Meanwhile,', 'At the same time,']), X(' '),
                  T('in the right '), W('bp1_mix_ct', ['bar chart', 'line chart', 'table']),
                  T(', the number of '), S('p1_detail', '右图指标与起止变化（过去时）', '如 parks in a certain city increased continuously from 406 in 2020 to 670 in 2022'),
                  X('.')
                ],
                zh: '左图用现在进行时描动作对话 + Meanwhile 衔接 + 右图用一般过去时写过去年份数据变化。',
                demo: {
                  p1_scene: 'several residents are doing exercise in a newly-built park, and a young man says, “The new park near my home is really nice.”',
                  p1_detail: 'parks in a certain city increased continuously from 406 in 2020 to 670 in 2022'
                }
              },
              {
                id: 'bp1-chart-dyn-single',
                name: '动态图表 · 单变量三节点趋势（一般过去时）',
                tag: '动态单折线/单柱 · 过去时',
                when: '适用：含过去年份变化的单一指标折线图或柱图（如 2023 英二居民健康素养）。',
                tokens: [
                  T('The '), S('p1_ctype', '图表类型', 'line chart / bar chart / table'), X(' '),
                  W('bp1_ds_v', ['illustrates', 'shows', 'presents']), X(' '),
                  S('p1_ctopic', '图表核心主题（译标题）', '如 the level of health literacy among Chinese residents'),
                  X('. '),
                  T('It can be seen that '), S('p1_metric', '统计指标', '如 the figure / the number of ...'), X(' '),
                  W('bp1_ds_tr', ['showed an upward trend', 'showed a downward trend']),
                  T(' from '), S('p1_y1', '起始年份', '2012'), T(' to '), S('p1_y2', '结束年份', '2021'), X('. '),
                  T('To be specific, it '), W('bp1_ds_mv1', ['rose steadily', 'climbed gradually', 'fell steadily']),
                  T(' from '), S('p1_v1', '起点数值', '8.80%'), T(' in '), S('p1_y1', '起始年份', '2012'),
                  T(' to '), S('p1_v2', '中间数值', '11.58%'), T(' in '), S('p1_ymid', '中间拐点年份', '2016'),
                  T(', and then '), W('bp1_ds_mv2', ['surged sharply', 'jumped dramatically', 'dropped sharply']),
                  T(' to '), S('p1_v3', '终点数值', '25.40%'), T(' in '), S('p1_y2', '结束年份', '2021'), X('. '),
                  T('Straightforward as it is, the chart conveys deep meanings.')
                ],
                zh: '动态单变量黄金三句：总述标题 → 整体上升/下降趋势（一般过去时）→ 抓起点、拐点、终点三数据精写 + 过渡句。',
                demo: {
                  p1_ctype: 'line chart',
                  p1_ctopic: 'the level of health literacy among Chinese residents over a decade',
                  p1_metric: 'the figure',
                  p1_y1: '2012',
                  p1_y2: '2021',
                  p1_v1: '8.80%',
                  p1_v2: '11.58%',
                  p1_ymid: '2016',
                  p1_v3: '25.40%'
                }
              },
              {
                id: 'bp1-chart-dyn-multi-up',
                name: '动态图表 · 多变量并列增长（2025 表格同款）',
                tag: '动态多列同向 · 过去时',
                when: '适用：2025 英一纯表格（空调/洗衣机/冰箱三项同步增长）及同类多柱图。',
                tokens: [
                  T('The '), S('p1_ctype', '图表类型', 'table / bar chart'), X(' '),
                  W('bp1_dmu_v', ['illustrates', 'shows', 'presents']), X(' '),
                  S('p1_ctopic', '图表核心主题', '如 the average number of durable consumer goods per hundred households'),
                  X('. '),
                  T('It can be seen that, from '), S('p1_y1', '起始年份', '2014'), T(' to '), S('p1_y2', '结束年份', '2023'),
                  T(', the number of '), S('p1_varA', '变量 A', 'air conditioners'), X(' '),
                  W('bp1_dmu_va', ['rose from', 'increased dramatically from', 'surged from']), X(' '),
                  S('p1_a1', 'A 起点', '75.2'), T(' to '), S('p1_a2', 'A 终点', '145.9'), X(', '),
                  S('p1_varB', '变量 B', 'washing machines'), X(' '),
                  W('bp1_dmu_vb', ['increased from', 'grew from', 'climbed from']), X(' '),
                  S('p1_b1', 'B 起点', '83.7'), T(' to '), S('p1_b2', 'B 终点', '98.2'), T(', and '),
                  S('p1_varC', '变量 C', 'refrigerators'), X(' '),
                  W('bp1_dmu_vc', ['grew from', 'went up from']), X(' '),
                  S('p1_c1', 'C 起点', '85.5'), T(' to '), S('p1_c2', 'C 终点', '103.4'), X('. '),
                  T('Straightforward as it is, the table conveys deep meanings.')
                ],
                zh: '用 rose / increased / grew 三个不同动词错落描写三列并列增长数据，避免动词重复，全程一般过去时。',
                demo: {
                  p1_ctype: 'table',
                  p1_ctopic: 'the average number of major durable consumer goods per hundred households nationwide in recent years',
                  p1_y1: '2014',
                  p1_y2: '2023',
                  p1_varA: 'air conditioners',
                  p1_a1: '75.2',
                  p1_a2: '145.9',
                  p1_varB: 'washing machines',
                  p1_b1: '83.7',
                  p1_b2: '98.2',
                  p1_varC: 'refrigerators',
                  p1_c1: '85.5',
                  p1_c2: '103.4'
                }
              },
              {
                id: 'bp1-chart-dyn-multi-cmp',
                name: '动态图表 · 多变量一升一降反向对比',
                tag: '动态正反对比 · while / that of',
                when: '适用：有升有降的多变量表格、双折线或多柱对比图。',
                tokens: [
                  T('The '), S('p1_ctype', '图表类型', 'table / bar chart'), X(' '),
                  W('bp1_dmc_v', ['illustrates', 'shows']), X(' '),
                  S('p1_ctopic', '图表核心主题', '如 the changes in market shares of different brands'),
                  X('. '),
                  T('It can be seen that the number of '), S('p1_varA', '上升变量 A', '如 domestic brands'),
                  T(' increased dramatically from '), S('p1_a1', 'A 起点', '25%'), T(' in '), S('p1_y1', '起始年', '2018'),
                  T(' to '), S('p1_a2', 'A 终点', '40%'), T(' in '), S('p1_y2', '结束年', '2023'),
                  T(', '), W('bp1_dmc_wh', ['while', 'whereas']), T(' that of '), S('p1_varB', '下降变量 B', '如 foreign brands'),
                  T(' decreased significantly from '), S('p1_b1', 'B 起点', '35%'), T(' to '), S('p1_b2', 'B 终点', '20%'),
                  T(' during the same period. '),
                  W('bp1_dmc_cmp', ['Meanwhile,', 'By contrast,']), X(' '),
                  T('there was a '), W('bp1_dmc_dir', ['slight growth', 'slight decline', 'moderate fluctuation']),
                  T(' in that of '), S('p1_varC', '第三项变量 C', '如 other brands'), X('.')
                ],
                zh: 'while 连接增减对比，that of 巧妙代指避免重复主语，第三句平稳收束其余指标。',
                demo: {
                  p1_ctype: 'bar chart',
                  p1_ctopic: 'the market share changes of major smartphone brands between 2018 and 2023',
                  p1_varA: 'domestic brands',
                  p1_a1: '25%',
                  p1_y1: '2018',
                  p1_a2: '40%',
                  p1_y2: '2023',
                  p1_varB: 'foreign brands',
                  p1_b1: '35%',
                  p1_b2: '20%',
                  p1_varC: 'other brands'
                }
              },
              {
                id: 'bp1-chart-stat-full',
                name: '静态占比 · 完整扩写版（accounts for + 定语从句）',
                tag: '静态单图 · 一般现在时',
                when: '适用：百分比分布的饼图/柱图（如 2024 英二劳动实践课、2026 英二儿童户外活动）。',
                tokens: [
                  T('The '), S('p1_ctype', '图表类型', 'bar chart / pie chart'), X(' '),
                  W('bp1_sf_v', ['illustrates', 'shows', 'presents']), X(' '),
                  S('p1_ctopic', '图表核心主题', '如 the findings of a survey concerning ...'),
                  X('. '),
                  T('It can be seen that '), S('p1_itemA', '占比第一项 A', '如 learning relevant knowledge'),
                  T(' accounts for the largest share, with a proportion of '), S('p1_pctA', '占比 A', '91.30%'),
                  T(', followed by '), S('p1_itemB', '第二项 B', '如 improving hands-on ability'),
                  T(' and '), S('p1_itemC', '第三项 C', '如 feeling relaxed and cheerful'),
                  T(', which take up '), S('p1_pctB', '占比 B', '84.80%'), T(' and '), S('p1_pctC', '占比 C', '54.40%'),
                  T(' respectively. '),
                  W('bp1_sf_cmp', ['By contrast,', 'Meanwhile,']), X(' '),
                  S('p1_itemD', '末项 D', '如 enhancing teamwork skills'),
                  T(' only makes up '), S('p1_pctD', '占比 D', '32.60%'), X('. '),
                  T('Straightforward as it is, the chart conveys deep meanings.')
                ],
                zh: '静态占比高分扩写版：accounts for + 非限制性定语从句 which take up ... respectively + By contrast 收尾末项（一般现在时）。',
                demo: {
                  p1_ctype: 'bar chart',
                  p1_ctopic: 'the results of a survey on university students’ major gains from a labor practice course',
                  p1_itemA: 'learning relevant knowledge',
                  p1_pctA: '91.30%',
                  p1_itemB: 'improving hands-on ability',
                  p1_pctB: '84.80%',
                  p1_itemC: 'feeling relaxed and cheerful',
                  p1_pctC: '54.40%',
                  p1_itemD: 'enhancing teamwork skills',
                  p1_pctD: '32.60%'
                }
              },
              {
                id: 'bp1-chart-stat-short',
                name: '静态占比 · 精简速记版（ranks first at）',
                tag: '静态单图 · 极简防错',
                when: '适用：考场时间紧张或希望零语法失误快速写完占比数据。',
                tokens: [
                  T('The '), S('p1_ctype', '图表类型', 'bar chart / pie chart'), X(' '),
                  W('bp1_ss_v', ['illustrates', 'shows']), X(' '),
                  S('p1_ctopic', '图表核心主题', '如 university students’ major gains from a labor practice course'),
                  X('. '),
                  T('It can be seen that '), S('p1_itemA', '第一项 A', '如 learning relevant knowledge'),
                  T(' ranks first at '), S('p1_pctA', '占比 A', '91.30%'),
                  T(', followed by '), S('p1_itemB', '第二项 B', '如 improving hands-on ability'),
                  T(' at '), S('p1_pctB', '占比 B', '84.80%'),
                  T(' and '), S('p1_itemC', '第三项 C', '如 feeling relaxed and cheerful'),
                  T(' at '), S('p1_pctC', '占比 C', '54.40%'), X('. '),
                  W('bp1_ss_cmp', ['By contrast,', 'Meanwhile,']), X(' '),
                  S('p1_itemD', '末项 D', '如 enhancing teamwork skills'),
                  T(' makes up '), S('p1_pctD', '占比 D', '32.60%'), X('. '),
                  T('Straightforward as it is, the chart conveys deep meanings.')
                ],
                zh: '考场速记版：ranks first at ... followed by ... at ... and ... at ... 简洁紧凑、极不易出语法错。',
                demo: {
                  p1_ctype: 'bar chart',
                  p1_ctopic: 'parents’ expectations for children’s outdoor activities',
                  p1_itemA: 'satisfying curiosity',
                  p1_pctA: '54.60%',
                  p1_itemB: 'developing observation skills',
                  p1_pctB: '54.50%',
                  p1_itemC: 'building physical fitness',
                  p1_pctC: '37.20%',
                  p1_itemD: 'strengthening parent-child interaction',
                  p1_pctD: '33.20%'
                }
              },
              {
                id: 'bp1-chart-stat-dual',
                name: '静态双图联动 · 左饼图 + 右柱图（2026 同款）',
                tag: '双图表 · 一般现在时',
                when: '适用：2026 英一双图表（左饼图态度占比 + 右柱图首要关注点）及同类组合图。',
                tokens: [
                  T('The two charts illustrate '), S('p1_ctopic', '双图共同主题', '如 consumers’ acceptance of eldercare robots and their primary concerns'),
                  X('. '),
                  T('It can be seen that, in the '), W('bp1_sd_l', ['pie chart', 'bar chart']), T(' on the left, '),
                  S('p1_left_data', '左图占比分布', '如 39.3% of respondents fully accept such robots, 32.8% partially accept them, while 27.9% do not accept them'),
                  X('. '),
                  W('bp1_sd_cmp', ['By contrast,', 'Meanwhile,']), X(' '),
                  T('in the '), W('bp1_sd_r', ['bar chart', 'pie chart']), T(' on the right, '),
                  S('p1_right_a', '右图第一项', 'safety'),
                  T(' accounts for '), S('p1_right_pa', '占比 1', '46.3%'),
                  T(', followed by '), S('p1_right_b', '右图第二项', 'price'), T(' at '), S('p1_right_pb', '占比 2', '24.9%'),
                  T(' and '), S('p1_right_c', '右图第三项', 'convenience'), T(' at '), S('p1_right_pc', '占比 3', '10.7%'), X('.')
                ],
                zh: '2026 英一双图表实测句型：总述两图主题 → 左图占比分布 → 右图 accounts for + followed by 清晰衔接。',
                demo: {
                  p1_ctopic: 'consumers’ acceptance of eldercare robots and their primary concerns according to a recent survey',
                  p1_left_data: '39.3% of respondents fully accept such robots, 32.8% partially accept them, while 27.9% do not accept them',
                  p1_right_a: 'safety',
                  p1_right_pa: '46.3%',
                  p1_right_b: 'price',
                  p1_right_pb: '24.9%',
                  p1_right_c: 'convenience',
                  p1_right_pc: '10.7%'
                }
              }
            ]
          }
        ]
      },

      // ---------------- 第二段（彻底去重，共 7 套，图画/图表完全通用！） ----------------
      p2: {
        title: '第二段 · 揭示寓意与核心论证（已去重 · 全题型通用）',
        short: '第二段（P2）',
        role: '4–5 句 · 核心得分段 · 图画与图表完全共用这 7 套',
        groups: [
          {
            group: '观点 + 论证类（模板 A · 4 套）',
            items: [
              {
                id: 'bp2-view-std',
                name: '模板 A 原版 · 好处 + 反面对比 + 社科院调查',
                tag: '最高频 · 约 11 次真题',
                when: '适用：人生哲理、道德品质、社会美德、学习态度（乐观、坚持、陪伴、榜样、跨专业学习）。',
                tokens: [
                  W('bp2_vs_adv', ['Obviously,', 'Evidently,', 'Clearly,']), X(' '),
                  T('this '), W('bp2_vs_mat', ['drawing', 'picture', 'chart', 'table']),
                  T(' symbolically reveals a universal truth that '),
                  S('p2_theme', '核心主题词/观点', '如 being optimistic / companionship'),
                  T(' is of great importance to our lives. '),
                  W('bp2_vs_l1', ['Apparently,', 'First and foremost,', 'To begin with,']), X(' '),
                  S('p2_theme_s', '主题词', '如 optimism'),
                  T(' is beneficial to us in that it '),
                  S('p2_benefit1', '核心好处 1（动词短语）', '如 makes us happy and helps us achieve success'),
                  X('. '),
                  W('bp2_vs_ctr', ['On the contrary,', 'By contrast,', 'However,']), X(' '),
                  T('without '), S('p2_theme_neg', '主题词/正面品质', '如 optimism / parents’ support'),
                  T(', people would be more likely to '), S('p2_neg_res', '反面后果', '如 fail or feel discouraged'),
                  T(' when confronted with difficulties. '),
                  T('According to the latest survey carried out by the Chinese Academy of Social Sciences, around 75% of the respondents hold the view that '),
                  S('p2_survey_cl', '调查支持观点（完整分句）', '如 those who always maintain an optimistic attitude are more likely to be successful than those who do not'),
                  X('. '),
                  W('bp2_vs_l2', ['What is more,', 'Furthermore,', 'Additionally,']), X(' '),
                  S('p2_benefit2', '补充好处 2 或亮点短语（完整分句）', '如 people with a positive attitude can always find a silver lining when confronted with obstacles'),
                  X('.')
                ],
                zh: '揭示普遍真理（……至关重要）→ 正面好处（in that 原因状语）→ 反面对比假设 → 社科院 75% 调查数据佐证 → 补充好处 2。',
                demo: {
                  p2_theme: 'being optimistic',
                  p2_theme_s: 'optimism',
                  p2_benefit1: 'makes us happy and helps us achieve success',
                  p2_theme_neg: 'optimism',
                  p2_neg_res: 'feel discouraged and give up halfway',
                  p2_survey_cl: 'those who always maintain an optimistic attitude in the face of challenges are more likely to be successful than those who do not',
                  p2_benefit2: 'people with a positive attitude can always find a silver lining when confronted with obstacles'
                }
              },
              {
                id: 'bp2-view-sprint',
                name: '冲刺防雷同版 · by doing + 谚语金句 + 模糊调研',
                tag: '防雷同升级版',
                when: '适用：坚持梦想/独特性/学习成长类话题，避免千篇一律写社科院。',
                tokens: [
                  W('bp2_vsp_adv', ['Obviously,', 'Evidently,', 'Clearly,']), X(' '),
                  T('this '), W('bp2_vsp_mat', ['drawing', 'picture', 'chart', 'table']),
                  T(' symbolically reflects a widely-acknowledged fact that '),
                  S('p2_theme', '核心主题词/观点', '如 sticking to what you are interested in'),
                  T(' is of vital significance to our lives. '),
                  W('bp2_vsp_l1', ['First and foremost,', 'To begin with,', 'Apparently,']), X(' '),
                  T('by '), S('p2_action_ing', '采取积极做法（doing）', '如 following your own hobbies'),
                  T(', people are able to '), S('p2_benefit1', '具体收获（动词原形）', '如 achieve success and reap rewards'),
                  X('. '),
                  T('Just as an old saying goes, “There are no two identical leaves in the world, and everyone is born to be unique.” '),
                  T('According to a recent survey conducted by a research institute, around 73% of the respondents believe that '),
                  S('p2_survey_cl', '调查观点（完整分句）', '如 those who pursue their dreams are more likely to succeed than those who do not'),
                  X('.')
                ],
                zh: '冲刺防雷同版：采用“by doing + are able to”好处句 + 谚语金句 + 模糊调研机构表达。',
                demo: {
                  p2_theme: 'sticking to one’s own dream',
                  p2_action_ing: 'following what we truly love',
                  p2_benefit1: 'stay motivated and realize our personal potential',
                  p2_survey_cl: 'those who persist in pursuing their dreams are more likely to succeed than those who simply follow the crowd'
                }
              },
              {
                id: 'bp2-view-example',
                name: '举例论证版 · 破折号同位语 + 强调句',
                tag: '举例 + It is...that...',
                when: '适用：想用具体名人或身边事例佐证品质/习惯类话题。',
                tokens: [
                  W('bp2_ve_adv', ['Obviously,', 'Evidently,', 'Clearly,']), X(' '),
                  T('this '), W('bp2_ve_mat', ['drawing', 'picture', 'chart', 'table']),
                  T(' metaphorically demonstrates a universal truth that '),
                  S('p2_theme', '核心主题词/观点', '如 perseverance / interdisciplinary learning'),
                  T(' plays an indispensable positive role in '), S('p2_field', '作用领域', '如 personal growth and career success'),
                  X('. '),
                  T('At this very moment, a typical example pops into my mind—'),
                  S('p2_ex_subj', '具体人物或事例（名词/同位语）', '如 a renowned scientist or my cousin'),
                  T(', who '), S('p2_ex_act', '所做之事（谓语部分）', '如 overcame numerous setbacks through persistent efforts'),
                  X('. '),
                  T('It is '), S('p2_theme_s', '核心主题词', '如 perseverance'),
                  T(' that '), S('p2_ex_res', '强调结果（谓语部分）', '如 enabled him to attain remarkable achievements'),
                  X('. '),
                  W('bp2_ve_l2', ['What’s more,', 'Besides,', 'In addition,']), X(' '),
                  S('p2_theme_s2', '主题词指代', '如 this quality'),
                  T(' provides us with a golden chance to '), S('p2_benefit2', '进一步好处（动词原形）', '如 broaden our horizons and realize our dreams'),
                  X('.')
                ],
                zh: '引出观点 → 破折号同位语 + 定语从句举具体事例 → It is ... that ... 强调句点题 → 补充好处。',
                demo: {
                  p2_theme: 'perseverance',
                  p2_field: 'personal growth and academic success',
                  p2_ex_subj: 'my cousin, a dedicated researcher',
                  p2_ex_act: 'overcame numerous experimental failures through years of persistent effort',
                  p2_theme_s: 'perseverance',
                  p2_ex_res: 'enabled him to achieve breakthroughs in his field',
                  p2_theme_s2: 'this quality',
                  p2_benefit2: 'broaden our horizons and realize our dreams'
                }
              },
              {
                id: 'bp2-view-balance',
                name: '正反碰撞版 · 利远大于弊（中立/争议话题）',
                tag: '双面权衡 · 利大于弊',
                when: '适用：正反两面或双观点碰撞话题（如 2022 跨专业讲座、2009 网络近与远、2026 养老机器人）。',
                tokens: [
                  T('When it comes to '), S('p2_theme', '核心话题', '如 attending lectures outside one’s major'),
                  T(', views may vary from person to person. Some people argue that '),
                  S('p2_demerit', '反方担忧/弊端（完整分句）', '如 it may distract students from their own specialization'),
                  X('. '),
                  W('bp2_vb_turn', ['However,', 'Nevertheless,']), X(' '),
                  T('I embrace an entirely different view. From my perspective, the merits of '),
                  S('p2_theme_s', '核心话题', '如 interdisciplinary learning'),
                  T(' far outweigh its demerits. '),
                  W('bp2_vb_l1', ['To begin with,', 'First and foremost,']), X(' '),
                  T('it is beneficial to us in that it '), S('p2_benefit1', '核心优势 1', '如 equips us with versatile skills for the job market'),
                  X('. '),
                  W('bp2_vb_l2', ['Furthermore,', 'What’s more,']), X(' '),
                  T('it is conducive to the development of '), S('p2_benefit2', '促进发展的方面', '如 innovative thinking and problem-solving abilities'),
                  X('.')
                ],
                zh: '先让步指出少数人担忧，再转折亮明“利远大于弊”，分两点展开优势论证。',
                demo: {
                  p2_theme: 'attending lectures outside one’s major',
                  p2_demerit: 'it may take up time and distract students from their own specialization',
                  p2_theme_s: 'interdisciplinary learning',
                  p2_benefit1: 'equips us with versatile skills for an increasingly competitive job market',
                  p2_benefit2: 'innovative thinking and comprehensive problem-solving abilities'
                }
              }
            ]
          },
          {
            group: '现象 + 原因分析类（模板 B · 2 套）',
            items: [
              {
                id: 'bp2-phenom-3factors',
                name: '模板 B 经典三因 · 经济/社会 + 媒体/科技 + 政府政策',
                tag: '2023–2026 连考王牌',
                when: '适用：一切正面/中性社会现象、传统文化热、民生与全部图表题（2023 龙舟/2024 公园/2025 表格/2026 机器人）。',
                tokens: [
                  W('bp2_p3_adv', ['Obviously,', 'Evidently,', 'Clearly,']), X(' '),
                  T('this '), W('bp2_p3_mat', ['chart', 'table', 'drawing', 'drawing and chart']),
                  T(' symbolically reflects a widely-acknowledged phenomenon that '),
                  S('p2_phenom', '概括核心社会现象（完整分句）', '如 an increasing number of people now pay more attention to physical health'),
                  X('. '),
                  T('Several factors may account for this phenomenon. '),
                  W('bp2_p3_f1', ['First of all,', 'To begin with,', 'First and foremost,']), X(' '),
                  T('with the development of '), S('p2_f1_bg', '社会/经济背景', '如 the economy and the improvement of living standards'),
                  T(', people in mounting numbers begin to '), S('p2_f1_act', '意识/需求转变（动词原形）', '如 realize the importance of keeping fit'),
                  T(', laying emphasis on '), S('p2_f1_em', '具体重视的行为（doing/名词）', '如 taking exercise regularly'),
                  X('. '),
                  W('bp2_p3_f2', ['What’s more,', 'Furthermore,', 'In addition,']), X(' '),
                  S('p2_f2_subj', '媒体/科技因素', '如 the mass media / technological innovation'),
                  T(' also proves responsible for this trend in that people can '),
                  S('p2_f2_act', '具体便利或获取方式（动词原形）', '如 access relevant information more easily than before'),
                  T(', which exerts significant influence on their behavior. '),
                  W('bp2_p3_f3', ['Besides,', 'Last but not least,', 'Moreover,']), X(' '),
                  T('the positive guidance of governmental policies on '),
                  S('p2_f3_pol', '政策引导领域（名词短语）', '如 public facilities and cultural construction'),
                  T(' is another key factor that can’t be ignored.')
                ],
                zh: '2023–2026 真题王牌骨架：引出现象 → 总起句 → 原因 1（经济与生活水平 + 分词伴随）→ 原因 2（媒体/科技 + in that + 非限定从）→ 原因 3（政府政策定语从句）。',
                demo: {
                  p2_phenom: 'an increasing number of people now pay more attention to Chinese traditional culture',
                  p2_f1_bg: 'society and the improvement of living standards',
                  p2_f1_act: 'realize that Chinese traditional culture is extensive and profound',
                  p2_f1_em: 'preserving traditional festivals',
                  p2_f2_subj: 'the mass media',
                  p2_f2_act: 'learn more about traditional culture through TV series and various books',
                  p2_f3_pol: 'cultural construction'
                }
              },
              {
                id: 'bp2-phenom-question',
                name: '设问引入 + 主语从句进阶版',
                tag: '设问 + 主语从句提分',
                when: '适用：图表/社会现象题，用设问句 + That 主语从句替代常规三因结构。',
                tokens: [
                  W('bp2_pq_adv', ['Obviously,', 'Clearly,', 'Evidently,']), X(' '),
                  T('this '), W('bp2_pq_mat', ['chart', 'table', 'drawing', 'drawing and chart']),
                  T(' reflects a common phenomenon that '),
                  S('p2_phenom', '概括核心现象（完整分句）', '如 the ownership of durable consumer goods has been on a steady rise'),
                  X('. '),
                  T('What exactly contributes to this phenomenon? It is a thought-provoking question. '),
                  W('bp2_pq_f1', ['First of all,', 'To begin with,']), X(' '),
                  T('with '), S('p2_f1_bg', '宏观趋势背景', '如 the aging population and rapid economic growth'),
                  T(', people in mounting numbers '), S('p2_f1_act', '具体表现（谓语）', '如 expect better services and products'),
                  T(', leading to '), S('p2_f1_em', '直接结果（名词短语）', '如 rising public demand'),
                  X('. '),
                  W('bp2_pq_f2', ['Last but not least,', 'What’s more,']), X(' '),
                  T('that a majority of people begin to attach importance to '), S('p2_theme_s', '主题词', '如 this trend'),
                  T(' is mainly due to the fact that '), S('p2_deep_reason', '深层原因（完整分句）', '如 it directly enhances their quality of life and efficiency'),
                  X('.')
                ],
                zh: '设问句开头提亮 + 主语从句（That ... is mainly due to the fact that ...）打造高分复合句。',
                demo: {
                  p2_phenom: 'the ownership of major durable consumer goods among Chinese residents has been on a steady rise',
                  p2_f1_bg: 'the rapid development of China’s economy and rising household incomes',
                  p2_f1_act: 'can afford more high-quality household appliances',
                  p2_f1_em: 'a sustained increase in purchase volume',
                  p2_theme_s: 'upgrading household equipment',
                  p2_deep_reason: 'technological advancements and government subsidies make modern appliances more energy-saving and affordable'
                }
              }
            ]
          },
          {
            group: '问题 + 危害剖析类（模板 C · 1 套）',
            items: [
              {
                id: 'bp2-prob-harm',
                name: '模板 C 危害剖析 · Not only 倒装 + 反面条件',
                tag: '负面兜底 · 2006/2011/2015',
                when: '适用：明显负面社会现象（旅游污染、聚会玩手机、盲目追星、功利选课等）。',
                tokens: [
                  W('bp2_pr_adv', ['Obviously,', 'Evidently,', 'Clearly,']), X(' '),
                  T('this '), W('bp2_pr_mat', ['drawing', 'picture', 'chart', 'table']),
                  T(' symbolically reflects a widely-acknowledged phenomenon that '),
                  S('p2_prob', '负面问题现状', '如 environmental pollution'),
                  T(' is getting worse and worse. In my eyes, '),
                  S('p2_prob', '负面问题', '如 environmental pollution'),
                  T(' may bring about serious problems. '),
                  W('bp2_pr_f1', ['First and foremost,', 'To begin with,']), X(' '),
                  T('it has detrimental effects on '), S('p2_target', '受害对象', '如 our society / college students'),
                  T(' on the grounds that it '), S('p2_harm1', '具体危害 1', '如 may hasten climate change'), X('. '),
                  W('bp2_pr_f2', ['In addition,', 'Besides,', 'What’s more,']), X(' '),
                  T('not only can it do damage to '), S('p2_harmA', '受损对象 A', '如 the ecosystem'),
                  T(', but it also poses potential risks to '), S('p2_harmB', '受损对象 B', '如 biodiversity'), X('. '),
                  T('If everyone lacks '), S('p2_lack', '相关意识/自律', '如 environmental awareness'),
                  T(', our whole society will '), S('p2_worse', '严重后果（动词原形）', '如 be surrounded by garbage'), X('.')
                ],
                zh: '危害 1（on the grounds that）→ 危害 2（Not only 部分倒装）→ 反面条件假设（If everyone lacks...）。',
                demo: {
                  p2_prob: 'environmental pollution',
                  p2_target: 'our society',
                  p2_harm1: 'may hasten climate change and deteriorate living conditions',
                  p2_harmA: 'the ecosystem',
                  p2_harmB: 'biodiversity',
                  p2_lack: 'environmental awareness',
                  p2_worse: 'be surrounded by garbage'
                }
              }
            ]
          }
        ]
      },

      // ---------------- 第三段（彻底去重，共 5 套，全题型通用！） ----------------
      p3: {
        title: '第三段 · 总结、措施与展望（已去重 · 全题型通用）',
        short: '第三段（P3）',
        role: '2–4 句 · 总结表态 + 措施/展望 · 全大作文共用这 5 套',
        groups: [
          {
            group: '正面 / 中立收尾（模板 A / B 通用 · 3 套）',
            items: [
              {
                id: 'bp3-pos-std',
                name: '最稳万能展望 · From the preceding discussion',
                tag: '模板 A/B 原版 · 零失误',
                when: '适用：几乎所有正面/中立图画与图表题，最稳妥百搭。',
                tokens: [
                  W('bp3_ps_lead', ['From the preceding discussion, it is readily apparent that ', 'From what has been discussed above, we can safely draw the conclusion that ']),
                  S('p3_theme', '核心主题词/正面现象', '如 cultural inheritance / physical exercise'),
                  T(' exerts positive effects and helps people '),
                  S('p3_res', '积极结果（动词原形）', '如 embrace a promising future / pursue a better quality of life'),
                  X('. '),
                  T('We have every reason to believe that by '),
                  S('p3_act', '具体积极行动（doing）', '如 always maintaining this attitude / building more public facilities'),
                  T(', we can make more remarkable achievements and open up a better future.')
                ],
                zh: '总结正面价值 + 展望未来（We have every reason to believe that by doing ...），稳妥零失误。',
                demo: {
                  p3_theme: 'maintaining an optimistic attitude',
                  p3_res: 'embrace a promising future',
                  p3_act: 'always staying optimistic when faced with difficulties'
                }
              },
              {
                id: 'bp3-pos-chart',
                name: '图表趋势延续版 · bound to continue',
                tag: '2025/2026 图表专属',
                when: '适用：正面或积极向好的动态/静态图表题，收尾自然贴合数据。',
                tokens: [
                  T('Based on the statistics and analyses above, we may reasonably draw a conclusion that this '),
                  W('bp3_pc_noun', ['trend', 'phenomenon']),
                  T(' is normal and positive, because it '),
                  S('p3_why', '核心社会意义（谓语）', '如 reflects the progress of society and the improvement of people’s living standards'),
                  X('. '),
                  W('bp3_pc_conn', ['Therefore,', 'Hence,', 'Consequently,']), X(' '),
                  T('I firmly believe that it is bound to continue in the years to come.')
                ],
                zh: '判断图表趋势正常且积极 + 点明社会意义 + 预测未来将持续。',
                demo: {
                  p3_why: 'reflects the progress of society and the improvement of people’s living standards'
                }
              },
              {
                id: 'bp3-pos-only',
                name: 'Only 部分倒装提分收官',
                tag: '倒装亮眼收尾',
                when: '适用：品质、成长、坚持、学习类话题，用部分倒装给阅卷老师留下高分印象。',
                tokens: [
                  T('From the preceding discussion, it is readily apparent that '),
                  S('p3_theme', '核心主题词', '如 perseverance and interdisciplinary learning'),
                  T(' exerts positive effects and helps people embrace a promising future. '),
                  T('Only by '), S('p3_act', '持续努力的具体方式（doing）', '如 making constant efforts and never stopping making progress'),
                  T(' can we attain outstanding accomplishments and realize our dreams.')
                ],
                zh: 'Only by ... can we ... 部分倒装收官，结构精炼且语法亮点突出。',
                demo: {
                  p3_theme: 'perseverance and interdisciplinary learning',
                  p3_act: 'making constant efforts and never stopping making progress'
                }
              }
            ]
          },
          {
            group: '负面 / 问题解决收尾（模板 C 专用 · 2 套）',
            items: [
              {
                id: 'bp3-prob-gov',
                name: '政民协同措施版 · 个人意识 + 政府政策',
                tag: '模板 C 原版 · 社会治理类',
                when: '适用：环保、公共秩序、社会风气等需要“个人 + 政府”协同解决的负面话题。',
                tokens: [
                  T('To avoid this kind of tragedy, the whole society should take action to '),
                  S('p3_goal', '解决目标（动词原形）', '如 protect our home'), X('. '),
                  T('For one thing, people ought to consciously raise their awareness of '),
                  S('p3_people', '具体正确行为（doing/名词）', '如 protecting the environment'), X('. '),
                  T('For another, it is advisable that the government should formulate specific policies on '),
                  S('p3_gov', '监管/治理领域', '如 environmental protection'), X('. '),
                  T('With these timely and powerful steps taken, we have every reason to believe that this issue will be resolved properly in the near future.')
                ],
                zh: '微观（个人意识）+ 宏观（政府政策虚拟语气）+ With 独立主格收尾。',
                demo: {
                  p3_goal: 'protect our home',
                  p3_people: 'protecting the environment',
                  p3_gov: 'environmental protection'
                }
              },
              {
                id: 'bp3-prob-time',
                name: '虚拟语气 It is high time + 媒体引导版',
                tag: '非纯政府类负面 · 手机/拖延/追星',
                when: '适用：拖延、聚会低头玩手机、盲目追星等更适合“个人自律 + 媒体引导”的负面话题。',
                tokens: [
                  T('Fortunately, it is not a dead end, and we still have time to remedy this situation. '),
                  T('It is high time that we raised people’s awareness of tackling this problem by '),
                  S('p3_people', '具体做法（doing）', '如 cultivating good habits and communicating face to face'), X('. '),
                  T('Meanwhile, it is advisable that mass media make every effort to reinforce the coverage of its merits and demerits. '),
                  T('With these timely and effective measures taken, we have every reason to believe that this problem will be properly addressed in the near future.')
                ],
                zh: 'It is high time that + 过去时虚拟语气 + 媒体正面引导 + With 独立主格收尾。',
                demo: {
                  p3_people: 'cultivating healthy habits and valuing real-life communication'
                }
              }
            ]
          }
        ]
      }
    },
    presets: [
      {
        id: 'big-chart-dyn',
        name: '2025 表格 · 动态多变量 + 经典三因 + 趋势延续',
        p1: 'bp1-chart-dyn-multi-up',
        p2: 'bp2-phenom-3factors',
        p3: 'bp3-pos-chart',
        demoLabel: '填入 2025 耐用消费品表格 示例',
        demo: {
          p1_ctype: 'table',
          p1_ctopic: 'the average number of major durable consumer goods per hundred households nationwide in recent years',
          p1_y1: '2014',
          p1_y2: '2023',
          p1_varA: 'air conditioners',
          p1_a1: '75.2',
          p1_a2: '145.9',
          p1_varB: 'washing machines',
          p1_b1: '83.7',
          p1_b2: '98.2',
          p1_varC: 'refrigerators',
          p1_c1: '85.5',
          p1_c2: '103.4',
          p2_phenom: 'the ownership of major durable consumer goods among Chinese residents has been on a steady rise',
          p2_f1_bg: 'China’s economy and the improvement of living standards',
          p2_f1_act: 'afford more high-quality household appliances',
          p2_f1_em: 'upgrading daily living comfort',
          p2_f2_subj: 'technological advancements',
          p2_f2_act: 'improve efficiency and save energy by using new equipment',
          p2_f3_pol: 'household appliance subsidy programs',
          p3_why: 'reflects the progress of society and the improvement of people’s living standards'
        }
      },
      {
        id: 'big-chart-stat',
        name: '2026 双图 · 静态双图 + 经典三因 + 趋势延续',
        p1: 'bp1-chart-stat-dual',
        p2: 'bp2-phenom-3factors',
        p3: 'bp3-pos-chart',
        demoLabel: '填入 2026 养老机器人双图 示例',
        demo: {
          p1_ctopic: 'consumers’ acceptance of eldercare robots and their primary concerns according to a recent survey',
          p1_left_data: '39.3% of respondents fully accept such robots, 32.8% partially accept them, while 27.9% do not accept them',
          p1_right_a: 'safety',
          p1_right_pa: '46.3%',
          p1_right_b: 'price',
          p1_right_pb: '24.9%',
          p1_right_c: 'convenience',
          p1_right_pc: '10.7%',
          p2_phenom: 'eldercare robots are gaining growing attention, yet consumers still hold varied attitudes toward this new product',
          p2_f1_bg: 'the aging population and the shortage of care workers',
          p2_f1_act: 'expect robots to assist the elderly',
          p2_f1_em: 'trying intelligent senior-care devices',
          p2_f2_subj: 'concerns about safety',
          p2_f2_act: 'worry about potential risks when robots serve senior citizens',
          p2_f3_pol: 'product standards and affordable pricing',
          p3_why: 'can ease the pressure of elderly care and enrich choices for senior support'
        }
      },
      {
        id: 'big-view',
        name: '模板 A · 双主体图画 + 观点论证 + 万能展望',
        p1: 'bp1-pic-dual',
        p2: 'bp2-view-std',
        p3: 'bp3-pos-std',
        demoLabel: '填入 2012 乐观与悲观（半瓶水）示例',
        demo: {
          p1_subj: 'two men standing in front of a glass bottle with half of the water spilling out',
          p1_left_det: 'with a gloomy look',
          p1_left_say: 'It’s all gone.',
          p1_right_act: 'comments differently, “Luckily, there is still some left.”',
          p2_theme: 'being optimistic',
          p2_theme_s: 'optimism',
          p2_benefit1: 'makes us happy and helps us achieve success',
          p2_theme_neg: 'optimism',
          p2_neg_res: 'feel discouraged and give up halfway',
          p2_survey_cl: 'those who always maintain an optimistic attitude in the face of challenges are more likely to be successful than those who do not',
          p2_benefit2: 'people with a positive attitude can always find a silver lining when confronted with obstacles',
          p3_theme: 'maintaining an optimistic attitude',
          p3_res: 'embrace a promising future',
          p3_act: 'always staying optimistic when faced with difficulties'
        }
      },
      {
        id: 'big-phenom',
        name: '模板 B · 群像图画 + 经典三因 + 万能展望',
        p1: 'bp1-pic-scene',
        p2: 'bp2-phenom-3factors',
        p3: 'bp3-pos-std',
        demoLabel: '填入 2023 龙舟赛（传统文化）示例',
        demo: {
          p1_scene: 'a crowd of people on the bridge are watching an exciting dragon-boat race',
          p1_detail: 'An old woman says to her husband in an excited tone, “It is great! More and more people are beginning to take part in the dragon-boat race in our village.”',
          p2_phenom: 'an increasing number of people now pay more attention to Chinese traditional culture',
          p2_f1_bg: 'society',
          p2_f1_act: 'realize that Chinese traditional culture is extensive and profound',
          p2_f1_em: 'preserving traditional festivals',
          p2_f2_subj: 'the mass media',
          p2_f2_act: 'learn more about traditional culture through TV series and various books',
          p2_f3_pol: 'cultural construction',
          p3_theme: 'cultural inheritance',
          p3_res: 'embrace a promising life',
          p3_act: 'spreading traditional culture'
        }
      },
      {
        id: 'big-mix-2024',
        name: '2024 图文 · 左图右柱 + 经典三因 + 万能展望',
        p1: 'bp1-mix-pic-chart',
        p2: 'bp2-phenom-3factors',
        p3: 'bp3-pos-std',
        demoLabel: '填入 2024 公园数量与全民健身 示例',
        demo: {
          p1_scene: 'several residents are doing exercise in a newly-built park, and a young man says, “The new park near my home is really nice.”',
          p1_detail: 'parks in a certain city increased continuously from 406 in 2020 to 670 in 2022',
          p2_phenom: 'an increasing number of people now pay more attention to physical health',
          p2_f1_bg: 'the economy and the improvement of living standards',
          p2_f1_act: 'realize the importance of keeping fit',
          p2_f1_em: 'taking exercise regularly',
          p2_f2_subj: 'the mass media',
          p2_f2_act: 'get information about health more easily than before',
          p2_f3_pol: 'the construction of public parks and sports facilities',
          p3_theme: 'physical exercise',
          p3_res: 'maintain good health and pursue a better quality of life',
          p3_act: 'building more public parks and fitness facilities'
        }
      },
      {
        id: 'big-chart-dyn-single',
        name: '动态折线 · 单变量趋势 + 经典三因 + 万能展望',
        p1: 'bp1-chart-dyn-single',
        p2: 'bp2-phenom-3factors',
        p3: 'bp3-pos-std',
        demoLabel: '填入 2023 英二改编（居民健康素养折线图）示例',
        demo: {
          p1_ctype: 'line chart',
          p1_ctopic: 'the level of health literacy among Chinese residents over a decade',
          p1_metric: 'the figure',
          p1_y1: '2012',
          p1_y2: '2021',
          p1_v1: '8.80%',
          p1_v2: '11.58%',
          p1_ymid: '2016',
          p1_v3: '25.40%',
          p2_phenom: 'an increasing number of Chinese citizens now pay greater attention to personal health and scientific wellness',
          p2_f1_bg: 'the economy and the improvement of living standards',
          p2_f1_act: 'value physical and mental well-being',
          p2_f1_em: 'learning practical health knowledge',
          p2_f2_subj: 'the mass media',
          p2_f2_act: 'easily obtain accurate health guidance through short videos and news platforms',
          p2_f3_pol: 'public health publicity',
          p3_theme: 'enhancing health literacy',
          p3_res: 'embrace a healthier life',
          p3_act: 'continuously advancing health education'
        }
      },
      {
        id: 'big-chart-stat-single',
        name: '静态柱图 · 完整扩写 + 经典三因 + 万能展望',
        p1: 'bp1-chart-stat-full',
        p2: 'bp2-phenom-3factors',
        p3: 'bp3-pos-std',
        demoLabel: '填入 2024 英二改编（高校劳动实践课）示例',
        demo: {
          p1_ctype: 'bar chart',
          p1_ctopic: 'the results of a survey on university students’ major gains from a labor practice course',
          p1_itemA: 'learning relevant knowledge',
          p1_pctA: '91.30%',
          p1_itemB: 'improving hands-on ability',
          p1_pctB: '84.80%',
          p1_itemC: 'feeling relaxed and cheerful',
          p1_pctC: '54.40%',
          p1_itemD: 'enhancing teamwork skills',
          p1_pctD: '32.60%',
          p2_phenom: 'labor practice courses are playing an increasingly vital role in college students’ all-around development',
          p2_f1_bg: 'higher education',
          p2_f1_act: 'realize that book knowledge alone is insufficient',
          p2_f1_em: 'combining theory with practice',
          p2_f2_subj: 'hands-on campus practice',
          p2_f2_act: 'release pressure from study and broaden their horizons',
          p2_f3_pol: 'comprehensive quality education',
          p3_theme: 'labor education',
          p3_res: 'embrace a promising future',
          p3_act: 'integrating practice into campus curricula'
        }
      },
      {
        id: 'big-prob',
        name: '模板 C · 负面图画 + 危害剖析 + 政民协同措施',
        p1: 'bp1-pic-neg',
        p2: 'bp2-prob-harm',
        p3: 'bp3-prob-gov',
        demoLabel: '填入 2011 旅程之“余”（旅游污染）示例',
        demo: {
          p1_who: 'two tourists',
          p1_part: 'sitting in a boat on the lake',
          p1_act: 'are throwing rubbish casually into the lake',
          p1_bad: 'the lake is full of garbage, which has destroyed the beautiful scenery',
          p1_cap: 'What’s “Left” after the Travel',
          p2_prob: 'environmental pollution',
          p2_target: 'our society',
          p2_harm1: 'may hasten climate change',
          p2_harmA: 'the ecosystem',
          p2_harmB: 'biodiversity',
          p2_lack: 'environmental awareness',
          p2_worse: 'be surrounded by garbage',
          p3_goal: 'protect our home',
          p3_people: 'protecting the environment',
          p3_gov: 'environmental protection'
        }
      }
    ]
  },

  // =========================================================================
  // 二、小作文（Part A · 10 分）
  // 第一段 13 套 · 第二段 15 套（按五大功能分类去重）· 第三段 10 套（合并重复结尾）
  // =========================================================================
  small: {
    label: '小作文（Part A · 10 分）',
    targetWords: '100–135 词',
    desc: '按第一段（称呼/表头与目的）、第二段（五大功能正文）、第三段（通用结尾与落款）去重整理，合并原本多处重复的书信结尾与通知落款。',
    sections: {
      p1: {
        title: '第一段 · 称呼 / 表头、缘由与写信目的',
        short: '第一段（P1）',
        role: '2–3 句 · 交代身份/寒暄 + 写信目的（或通知/纪要开头）',
        groups: [
          {
            group: '私人 / 朋友邮件（6 套）',
            items: [
              {
                id: 'sp1-friend-suggest',
                name: '朋友寒暄 + 提建议（建议信）',
                tag: '私人建议 · 2021/2024',
                when: '适用：给朋友/留学生写建议信或建议型回信。',
                tokens: [
                  T('Dear '), S('sp1_salut', '称呼', 'Paul / Jack'), X(',\n'),
                  W('sp1_fs_gr', ['How is everything going?', 'I hope this email finds you well.', 'Long time no see.']), X(' '),
                  W('sp1_fs_hd', ['I have heard that ', 'I’m glad to receive your email saying that ']),
                  S('sp1_reason', '写信缘由（完整分句）', '如 you will make an oral presentation on an ancient Chinese scientist'),
                  X('. '),
                  T('So, I am writing to offer you some suggestions on '), S('sp1_topic', '建议主题（doing/名词）', '如 preparing for your report'), X('.')
                ],
                zh: '称呼顶格 + 寒暄 1 句 + 写信缘由 + 亮明提建议目的。',
                demo: {
                  sp1_salut: 'Paul',
                  sp1_reason: 'you will make an oral presentation on an ancient Chinese scientist',
                  sp1_topic: 'preparing for your report'
                }
              },
              {
                id: 'sp1-friend-recommend',
                name: '朋友寒暄 + 推荐对象（推荐信）',
                tag: '推荐信 · 2011/2015/2017',
                when: '适用：向朋友或外教推荐书籍、电影、景点或活动。',
                tokens: [
                  T('Dear '), S('sp1_salut', '称呼', 'friend / Professor Cook'), X(',\n'),
                  W('sp1_fr_g', ['How is everything going?', 'I hope this letter finds you well.']), X(' '),
                  T('I have heard that '), S('sp1_bg', '对方需求/背景', '如 you have come to like animated films'),
                  T('. So I am writing to recommend '), S('sp1_rec_item', '推荐的具体对象', '如 one of my favorite movies, The Little Prince'), T(' to you.')
                ],
                zh: '点明知晓对方需求，直接给出推荐名称（书名/电影名注意首字母大写）。',
                demo: {
                  sp1_salut: 'friend',
                  sp1_bg: 'you have come to like animated films',
                  sp1_rec_item: 'one of my favorite movies, The Little Prince'
                }
              },
              {
                id: 'sp1-reply',
                name: '回复朋友来信 + 感谢关注（2024–2026 新趋势）',
                tag: '回信专用 · 2025/2026',
                when: '适用：题干给出朋友邮件要求写 reply（如 2025 手工艺展演、2026 手写家书）。',
                tokens: [
                  T('Dear '), S('sp1_salut', '朋友姓名', 'Paul'), X(',\n'),
                  W('sp1_rp_th', ['Thanks for your email. ', 'I’m glad to receive your email. ']),
                  T('I’m glad to hear that '), S('sp1_glad', '呼应来信内容', '如 you’d like to help with my preparation work'),
                  T('. Thanks so much for your interest and kindness.')
                ],
                zh: '开篇直接呼应来信中的具体信息，体现读题准确、语域亲切自然。',
                demo: {
                  sp1_salut: 'Paul',
                  sp1_glad: 'you’d like to help with my preparation work'
                }
              },
              {
                id: 'sp1-thanks',
                name: '平安归来 + 表明致谢（感谢信）',
                tag: '感谢信',
                when: '适用：感谢接待、指导、热心帮助等场景。',
                tokens: [
                  T('Dear '), S('sp1_salut', '称呼', 'Mr. Johnson'), X(',\n'),
                  T('I have arrived home safe and sound. I am writing to express my sincere gratitude for '), S('sp1_for', '感谢之事', '如 your warm hospitality and generous help'), X('.')
                ],
                zh: '客居归来常用 I have arrived home safe and sound，自然引出致谢。',
                demo: {
                  sp1_salut: 'Mr. Johnson',
                  sp1_for: 'your warm hospitality and generous help during my stay in your city'
                }
              },
              {
                id: 'sp1-apology',
                name: '开门见山诚挚致歉（道歉信）',
                tag: '道歉信 · 2008 同款',
                when: '适用：爽约、误带物品、造成不便等致歉场景。',
                tokens: [
                  T('Dear '), S('sp1_salut', '称呼', 'Bob'), X(',\n'),
                  T('I am Li Ming. I am writing to apologize sincerely for '), S('sp1_for', '致歉原因（doing/名词）', '如 forgetting to return the music CD you lent me'), X('.')
                ],
                zh: '简洁直接表明写信致歉目的，态度诚恳。',
                demo: {
                  sp1_salut: 'Bob',
                  sp1_for: 'forgetting to return the music CD you lent me before I left Canada'
                }
              },
              {
                id: 'sp1-congrats',
                name: '喜闻佳音 + 热烈祝贺（祝贺信）',
                tag: '祝贺信',
                when: '适用：祝贺升学、获奖、晋升等喜讯。',
                tokens: [
                  T('Dear '), S('sp1_salut', '称呼', 'Zhang Wei'), X(',\n'),
                  T('I was delighted to hear about '), S('sp1_news', '具体喜讯/成就', '如 your admission to your dream graduate school'),
                  T('. Please accept my warmest congratulations on '), S('sp1_on', '祝贺之事', '如 this remarkable success'), X('.')
                ],
                zh: '热情真挚地表达欣喜与祝贺。',
                demo: {
                  sp1_salut: 'Zhang Wei',
                  sp1_news: 'your admission to your dream graduate school',
                  sp1_on: 'this remarkable success'
                }
              }
            ]
          },
          {
            group: '公务 / 组织书信（4 套）',
            items: [
              {
                id: 'sp1-formal-suggest',
                name: '公务自我介绍 + 背景 + 提建议',
                tag: '公务建议 · 2007/2009/2014',
                when: '适用：致校长、图书馆、报社编辑等陌生/公务对象提建议。',
                tokens: [
                  T('Dear '), S('sp1_salut', '公务称呼', 'President / Sir or Madam / Editor'), X(',\n'),
                  T('I am Li Ming, '), S('sp1_id', '身份介绍', '如 a sophomore from the School of Computer Science'), X('. '),
                  T('As I have noticed that '), S('sp1_reason', '客观背景', '如 many peers lack regular exercise'),
                  T(', I am writing to offer some suggestions on '), S('sp1_topic', '建议主题', '如 improving students’ physical condition'), X('.')
                ],
                zh: '写给公务/陌生对象时，第一段务必先自我介绍再说客观背景与写信目的。',
                demo: {
                  sp1_salut: 'President',
                  sp1_id: 'a sophomore from the School of Computer Science',
                  sp1_reason: 'many peers lack regular exercise',
                  sp1_topic: 'improving students’ physical condition'
                }
              },
              {
                id: 'sp1-invite',
                name: '代表机构发出正式邀请（邀请信）',
                tag: '邀请信 · 2013/2018/2022',
                when: '适用：代表学生会/学校邀请教授、外教或专家出席活动/比赛。',
                tokens: [
                  T('Dear '), S('sp1_salut', '受邀人称呼', 'Professor Smith'), X(',\n'),
                  T('I am Li Ming. I, on behalf of '), S('sp1_org', '代表机构', 'the Students’ Union / my university'),
                  T(', am writing to invite you to '), S('sp1_act', '受邀事项（动词原形）', '如 organize a team for the international innovation contest'), X('.')
                ],
                zh: '简洁得体亮明身份、代表组织及邀请事项。',
                demo: {
                  sp1_salut: 'Professor Smith',
                  sp1_org: 'my university',
                  sp1_act: 'organize a team for the international innovation contest to be held at our university'
                }
              },
              {
                id: 'sp1-proposal',
                name: '面向同学/大众发起倡议（倡议信）',
                tag: '倡议信',
                when: '适用：环保、公益、阅读等面向全体同学或公众的行动倡议。',
                tokens: [
                  T('Dear fellow students,\n'),
                  T('As you may know, '), S('sp1_bg', '倡议背景', '如 plastic waste and energy consumption on campus have become growing concerns'), X('. '),
                  T('On behalf of '), S('sp1_org', '发起组织', 'the Students’ Union'),
                  T(', I am writing to call on you to '), S('sp1_call', '倡议行动（动词原形）', '如 join our Green Campus Campaign'), X('.')
                ],
                zh: '用 Dear fellow students, 与 call on you to do sth. 确立大众倡议语域。',
                demo: {
                  sp1_bg: 'plastic waste and energy consumption on campus have become growing concerns',
                  sp1_org: 'the Students’ Union',
                  sp1_call: 'join our Green Campus Campaign'
                }
              },
              {
                id: 'sp1-complaint',
                name: '礼貌而坚定表明投诉不满（投诉信）',
                tag: '投诉信',
                when: '适用：网购商品缺陷、服务态度不当等投诉场景。',
                tokens: [
                  T('Dear '), S('sp1_salut', '称呼', 'Sir or Madam'), X(',\n'),
                  T('I am writing to express my dissatisfaction with '), S('sp1_prod', '投诉产品或服务', '如 an electronic dictionary I purchased from your online store'), X('.')
                ],
                zh: '投诉信语域应克制礼貌、就事论事，避免情绪化措辞。',
                demo: {
                  sp1_salut: 'Sir or Madam',
                  sp1_prod: 'an electronic dictionary I purchased from your online store'
                }
              }
            ]
          },
          {
            group: '特殊格式 · 通知 / 招募 / 会议纪要（3 套）',
            items: [
              {
                id: 'sp1-notice',
                name: 'Notice 居中标题 + 活动目的与时间地点',
                tag: '活动通知 · 2016/2020',
                when: '适用：校园比赛、讲座、服务须知等通知告示（无称呼语！）。',
                tokens: [
                  T('Notice\n'),
                  T('In order to '), S('sp1_purpose', '活动目的', '如 enrich campus life and help students relax'),
                  T(', '), S('sp1_org', '主办方', 'the Students’ Union'),
                  T(' is going to hold '), S('sp1_event', '活动名称', '如 a singing contest'), X('. '),
                  T('It will be held '), S('sp1_when_where', '时间与地点', '如 from 8 p.m. to 10 p.m. next Sunday in the school auditorium'), X('.')
                ],
                zh: '第一段一次性交代目的、主办方、活动名、时间与地点。',
                demo: {
                  sp1_purpose: 'enrich campus life and help students relax',
                  sp1_org: 'the Students’ Union',
                  sp1_event: 'a singing contest',
                  sp1_when_where: 'from 8 p.m. to 10 p.m. next Sunday in the school auditorium'
                }
              },
              {
                id: 'sp1-recruit',
                name: 'Notice 居中标题 + 招募对象与项目',
                tag: '招募通知 · 2010/2023',
                when: '适用：招募会议志愿者、教授科研助手等招募启事。',
                tokens: [
                  T('Notice\n'),
                  S('sp1_host', '招募方', 'Professor Smith / Our university'),
                  T(' is looking for '), S('sp1_role', '招募岗位', 'a student assistant / several volunteers'),
                  T(' for '), S('sp1_project', '项目或会议名称', '如 a research project on campus sports activities'), X('.')
                ],
                zh: '开门见山交代招募主体、岗位与项目名称。',
                demo: {
                  sp1_host: 'Professor Smith',
                  sp1_role: 'a student assistant',
                  sp1_project: 'a research project on campus sports activities'
                }
              },
              {
                id: 'sp1-minutes',
                name: 'Meeting Minutes 标准 6 项表头',
                tag: '会议纪要 · 新大纲兜底',
                when: '适用：会议纪要体裁，表头 6 要素齐全即锁格式满分。',
                tokens: [
                  T('Meeting Minutes\n'),
                  T('Subject: '), S('sp1_subject', '会议议题', 'Organization of the Campus Food Fair'), X('\n'),
                  T('Location: '), S('sp1_loc', '地点', 'School Auditorium'), T(' | Date: '), S('sp1_date', '日期', 'December 1, 2026'), T(' | Time: '), S('sp1_time', '时间', '10:00 a.m. – 11:00 a.m.'), X('\n'),
                  T('Attendees: '), S('sp1_att', '参会人员', 'Professor Smith; Mr. Zhang (President)'), T(' | Prepared by: Li Ming')
                ],
                zh: 'Subject / Location / Date / Time / Attendees / Prepared by 六项要素齐备。',
                demo: {
                  sp1_subject: 'Organization of the Campus Food Fair',
                  sp1_loc: 'School Auditorium',
                  sp1_date: 'December 1, 2026',
                  sp1_time: '10:00 a.m. – 11:00 a.m.',
                  sp1_att: 'Professor Smith; Mr. Zhang (President); Members of the Students’ Union'
                }
              }
            ]
          }
        ]
      },

      // ---------------- 小作文第二段（15 套，按五大题型清晰分组，零重复） ----------------
      p2: {
        title: '第二段 · 核心功能正文（按五大题型去重）',
        short: '第二段（P2）',
        role: '4 句左右 · 全覆盖题干信息点 · 稳妥准确零硬伤',
        groups: [
          {
            group: '① 建议 / 倡议类（4 套）',
            items: [
              {
                id: 'sp2-suggest-a',
                name: '私人建议组合 ①（you’d better + It is important + don’t forget）',
                tag: '考频第 1 · 2021/2024 同款',
                when: '适用：给朋友/留学生提 3 条建议，交替句式拒绝全篇 you should。',
                tokens: [
                  W('sp2_sa_head', ['Here are my suggestions.', 'In my humble opinion, it would be advisable for you to take the following actions.']), X(' '),
                  W('sp2_sa_l1', ['To begin with,', 'First of all,', 'In the first place,']), X(' '),
                  T('you’d better '), S('sp2_sug1', '建议一（动词原形 + 细节）', '如 select a notable figure such as Zhang Heng or Zu Chongzhi'), X('. '),
                  W('sp2_sa_l2', ['What’s more,', 'Furthermore,', 'Second,']), X(' '),
                  T('it is important that you '), S('sp2_sug2', '建议二（动词原形）', '如 collect information on his life and major achievements'), X('. '),
                  W('sp2_sa_l3', ['Also,', 'Last but not least,', 'Finally,']), X(' '),
                  T('don’t forget to '), S('sp2_sug3', '建议三（动词原形）', '如 add pictures, videos and interesting anecdotes to your report'), X('.')
                ],
                zh: '3 条建议分别使用 you’d better / It is important that / don’t forget to 三种不同句式，自然流畅。',
                demo: {
                  sp2_sug1: 'select a notable figure such as Zhang Heng or Zu Chongzhi',
                  sp2_sug2: 'collect information on his life and major achievements from books or on the internet',
                  sp2_sug3: 'add pictures, videos and interesting anecdotes about the scientist to your report'
                }
              },
              {
                id: 'sp2-suggest-b',
                name: '私人建议组合 ②（it is advisable + wise to + remember to, which）',
                tag: '进阶建议 + 定语从句',
                when: '适用：想在建议信末尾加非限定从句点明好处、提升句式多样度。',
                tokens: [
                  T('You may find the following suggestions helpful. '),
                  W('sp2_sb_l1', ['In the first place,', 'First of all,']), X(' '),
                  T('it is advisable to '), S('sp2_sug1', '建议一（动词原形）', '如 make a career plan based on your major'), X('. '),
                  W('sp2_sb_l2', ['What’s more,', 'Besides,']), X(' '),
                  T('you would be wise to '), S('sp2_sug2', '建议二（动词原形）', '如 prepare an attractive resume and self-introduction'), X('. '),
                  W('sp2_sb_l3', ['Last but not least,', 'Finally,']), X(' '),
                  T('remember to '), S('sp2_sug3', '建议三（动词原形）', '如 practice aloud before the presentation'),
                  T(', which will help to boost your confidence.')
                ],
                zh: '进阶三句型交替 + 末尾 which 非限定从句点明积极效果。',
                demo: {
                  sp2_sug1: 'make a career plan based on your interests and major',
                  sp2_sug2: 'prepare an attractive resume and a detailed self-introduction',
                  sp2_sug3: 'practice aloud before the interview'
                }
              },
              {
                id: 'sp2-suggest-formal',
                name: '公务正式三建议（it is advisable + could + Doing would be）',
                tag: '公务正式 · 2014 致校长同款',
                when: '适用：给校长、图书馆、报社编辑提改进措施（语域正式礼貌）。',
                tokens: [
                  W('sp2_sf_l1', ['In the first place,', 'First and foremost,']), X(' '),
                  T('it is advisable to '), S('sp2_sug1', '建议一（动词原形）', '如 extend the opening hours of the campus gym, especially on weekends'), X('. '),
                  W('sp2_sf_l2', ['What is more,', 'In addition,']), X(' '),
                  T('the '), W('sp2_sf_org', ['university', 'library', 'authorities']), T(' could '),
                  S('sp2_sug2', '建议二（动词原形）', '如 organize regular sports events like monthly running races'), X('. '),
                  W('sp2_sf_l3', ['Last but not least,', 'Finally,']), X(' '),
                  S('sp2_sug3', '建议三（动名词短语 doing）', '如 adding more fitness facilities in the dormitory areas'),
                  T(' would be a good idea.')
                ],
                zh: '公务正式语域，兼顾时间、活动、设施多维度展开。',
                demo: {
                  sp2_sug1: 'extend the opening hours of the campus gym, especially on weekends',
                  sp2_sug2: 'organize regular sports events like monthly running races or basketball matches',
                  sp2_sug3: 'adding more fitness facilities in the dormitory areas'
                }
              },
              {
                id: 'sp2-proposal',
                name: '倡议三条行动 + Together 共同成果',
                tag: '公益/校园倡议',
                when: '适用：号召大众参与环保、节水、文明校园等倡议信。',
                tokens: [
                  T('Here are three ways you can help. '),
                  W('sp2_pr_l1', ['First,', 'First of all,']), X(' '), S('sp2_w1', '做法一', '如 carry reusable bottles instead of disposable plastics'), X('. '),
                  W('sp2_pr_l2', ['Second,', 'What’s more,']), X(' '), S('sp2_w2', '做法二', '如 turn off lights and computers before leaving classrooms'), X('. '),
                  W('sp2_pr_l3', ['Finally,', 'Last but not least,']), X(' '), S('sp2_w3', '做法三', '如 take part in weekend clean-up activities'), X('. '),
                  T('Together, these efforts can help '), S('sp2_res', '共同成果（动词原形）', '如 build a cleaner and more sustainable environment'), X('.')
                ],
                zh: '给出三条可落地的具体做法，并用 Together 凝聚号召力。',
                demo: {
                  sp2_w1: 'carry reusable bottles and cloth bags instead of disposable plastics',
                  sp2_w2: 'turn off lights and computers before leaving classrooms or dormitories',
                  sp2_w3: 'take part in our weekend campus clean-up and tree-planting activities',
                  sp2_res: 'build a cleaner and more sustainable environment for everyone'
                }
              }
            ]
          },
          {
            group: '② 活动类 · 邀请 / 通知 / 招募（3 套）',
            items: [
              {
                id: 'sp2-invite',
                name: '邀请信 · 活动四步法（目的 + 时间地点 + 亮点 + 附件）',
                tag: '邀请高频 · 2018/2022 同款',
                when: '适用：邀请外教/教授/嘉宾参加比赛、典礼、讲座等活动。',
                tokens: [
                  T('The relevant procedures and arrangements for this event are as follows. '),
                  W('sp2_iv_l1', ['First of all,', 'Firstly,']), X(' '),
                  T('in order to '), S('sp2_purpose', '活动目的', '如 improve the innovative ability of college students'),
                  T(', we are going to hold '), S('sp2_event', '活动名称', '如 an International Innovation Contest'), X(' '),
                  S('sp2_when_where', '时间与地点', '如 on December 20th from 9:00 a.m. to 6:00 p.m. at the school auditorium'), X('. '),
                  W('sp2_iv_l2', ['In addition,', 'Secondly,']), X(' '),
                  S('sp2_d1', '流程/嘉宾亮点 1', '如 professional judges from your field will be invited'), X('. '),
                  W('sp2_iv_l3', ['What’s more,', 'Besides,']), X(' '),
                  S('sp2_d2', '着装/奖项/补充要求 2', '如 each member of the top three teams will receive a prize'), X('. '),
                  T('We would be honored to welcome you. Relevant arrangements are attached for your reference.')
                ],
                zh: '覆盖目的、时间地点、核心流程亮点与附件套话，任何邀请信直接套用。',
                demo: {
                  sp2_purpose: 'improve the innovative ability of college students',
                  sp2_event: 'an International Innovation Contest',
                  sp2_when_where: 'on December 20th from 9:00 a.m. to 6:00 p.m. at the school auditorium',
                  sp2_d1: 'professional judges from your field will be invited',
                  sp2_d2: 'each member of the top three teams will receive a prize'
                }
              },
              {
                id: 'sp2-notice',
                name: '活动通知 · 三步流程展开（嘉宾 + 主体 + 奖励）',
                tag: '活动通知 · 2020 同款',
                when: '适用：校园活动 Notice（第一段已交代时间地点，第二段专注流程与亮点）。',
                tokens: [
                  T('The relevant procedures and arrangements for this activity are as follows. '),
                  W('sp2_nt_l1', ['Firstly,', 'First of all,']), X(' '), S('sp2_s1', '开场环节', '如 Professor Zhang from the Music Academy will perform a song at the beginning'), X('. '),
                  W('sp2_nt_l2', ['Secondly,', 'What’s more,']), X(' '), S('sp2_s2', '主体环节/评委', '如 professional judges in the music field will be invited'), X('. '),
                  W('sp2_nt_l3', ['In addition,', 'Besides,']), X(' '), S('sp2_s3', '奖项/要求', '如 there are generous awards for the top 10 winners'), X('. '),
                  T('All students are welcome to participate in this activity.')
                ],
                zh: '依次写开场嘉宾、主体安排、奖励或出席要求，最后欢迎全员参与。',
                demo: {
                  sp2_s1: 'Professor Zhang from the Music Academy will perform a song at the beginning',
                  sp2_s2: 'professional judges in the music field will be invited',
                  sp2_s3: 'there are generous awards for the top 10 winners'
                }
              },
              {
                id: 'sp2-recruit',
                name: '招募通知 · 职责 + 要求 + Priority will be given to',
                tag: '招募王牌 · 2010/2023 同款',
                when: '适用：志愿者招募、研究助手招募，覆盖职责、素质与优先条件。',
                tokens: [
                  T('The duties and requirements of this job are as follows. '),
                  W('sp2_rc_l1', ['First of all,', 'Firstly,']), X(' '),
                  T('the ideal candidate will be required to '), S('sp2_duties', '主要职责（动词原形）', '如 distribute questionnaires, collect data and analyze the results'), X('. '),
                  W('sp2_rc_l2', ['What’s more,', 'Besides,']), X(' '),
                  T('applicants should be '), S('sp2_reqs', '基本素质要求', '如 positive and responsible, and possess strong communication skills'), X('. '),
                  W('sp2_rc_l3', ['In addition,', 'Above all,']), X(' '),
                  T('priority will be given to those '), S('sp2_prio', '优先条件（with / who...）', '如 with relevant research assistant experience'), X('.')
                ],
                zh: 'Priority will be given to those... 是招募通知绝对的提分亮点句！',
                demo: {
                  sp2_duties: 'distribute questionnaires, collect data and analyze the results of the survey',
                  sp2_reqs: 'positive and responsible, and possess strong communication skills',
                  sp2_prio: 'with relevant research assistant experience'
                }
              }
            ]
          },
          {
            group: '③ 回复 / 介绍类 · 2025–2026 新趋势（2 套）',
            items: [
              {
                id: 'sp2-reply-event',
                name: '展演 / 活动介绍 + 筹备分工（2025 同款）',
                tag: '回信新趋势 · 2025',
                when: '适用：回复同学询问活动展示内容并安排具体协助分工。',
                tokens: [
                  T('They will showcase '), S('sp2_intro1', '展示内容 A, B and C', '如 traditional skills—such as wood carving, paper-cutting and pottery making'), X('. '),
                  W('sp2_re_l2', ['What’s more,', 'In addition,']), X(' '),
                  T('there will be '), S('sp2_intro2', '互动/亮点环节', '如 DIY sessions for students to make their own works'), X('. '),
                  S('sp2_resp', '回应对方请求（分工/安排）', '如 For preparation, could you set up the tables and put up posters around campus?')
                ],
                zh: '先整体后具体介绍展演内容与亮点，再直接回应来信中的筹备分工请求。',
                demo: {
                  sp2_intro1: 'traditional skills—such as wood carving, paper-cutting and pottery making—with modern elements',
                  sp2_intro2: 'DIY sessions for students to make their own works',
                  sp2_resp: 'For preparation, could you set up the tables and put up posters around campus?'
                }
              },
              {
                id: 'sp2-reply-exhibit',
                name: '藏品 / 家书介绍 + 公开展览信息（2026 同款）',
                tag: '回信新趋势 · 2026',
                when: '适用：回复朋友介绍展品/文化物件的来源、个例及公开展览地点与展期。',
                tokens: [
                  T('Most of them come from '), S('sp2_intro1', '来源与主题', '如 ordinary homes and show daily life in the past'), X('. '),
                  T('In one item, '), S('sp2_intro2', '具体举一例细节', '如 a mother wrote warm words to tell her daughter how much she missed her'), X('. '),
                  T('They are now on display in '), S('sp2_resp', '展出地点与展期', '如 the school library, and the exhibition will last until next Friday'),
                  T('. You are welcome to come and see them in person.')
                ],
                zh: '2026 真题同款：整体来源 → 具象个例 → 展出地点与展期 → 欢迎亲临。',
                demo: {
                  sp2_intro1: 'ordinary homes and show daily life in the past',
                  sp2_intro2: 'a mother wrote warm words to tell her daughter how much she missed her',
                  sp2_resp: 'the school library, and the exhibition will last until next Friday'
                }
              }
            ]
          },
          {
            group: '④ 理由类 · 推荐 / 道歉 / 感谢 / 祝贺 / 投诉（5 套）',
            items: [
              {
                id: 'sp2-recommend',
                name: '推荐信 · 三理由递增展开（复用大作文好处句）',
                tag: '推荐高频 · 2011/2015/2017',
                when: '适用：推荐电影、书籍、城市景点，三大万能好处直接套。',
                tokens: [
                  T('The primary reasons for this recommendation are as follows. '),
                  W('sp2_rm_l1', ['First and foremost,', 'Firstly,']), X(' '), S('sp2_r1', '理由一（知名度/特色）', '如 it is one of the most fantastic films that have attracted millions of viewers'), X('. '),
                  W('sp2_rm_l2', ['Secondly,', 'Also,']), X(' '), S('sp2_r2', '理由二（具体内容/细节）', '如 it tells a touching story about a little prince'), X('. '),
                  W('sp2_rm_l3', ['What’s more,', 'Thirdly,']), X(' '), S('sp2_r3', '理由三（万能好处：减压/视野/社交）', '如 by watching it, you can release pressure from study and broaden your horizons'), X('.')
                ],
                zh: '推荐信三大万能好处直接套：release pressure / broaden your horizons / expand your social circle。',
                demo: {
                  sp2_r1: 'it is one of the most fantastic films that have attracted millions of viewers',
                  sp2_r2: 'it tells a touching story about a little prince who travels from his small planet to the earth',
                  sp2_r3: 'by watching it, you can release pressure from study and broaden your horizons'
                }
              },
              {
                id: 'sp2-apology',
                name: '道歉信 · 原因经过 + 不便 + 补救方案',
                tag: '道歉核心 · To put things right',
                when: '适用：道歉信必写“具体原因 + 致歉自责 + 可行补救措施”。',
                tokens: [
                  S('sp2_cause', '具体原因（完整句子）', '如 I packed in a hurry and found it in my luggage only after arriving home'), X('. '),
                  T('As a result, '), S('sp2_conseq', '造成的不便', '如 you have been put to great inconvenience'),
                  T(', and I feel terribly sorry for the trouble. To put things right, I would like to '),
                  S('sp2_remedy', '具体补救措施（动词原形）', '如 send it back to you by EMS immediately and cover all the postage'),
                  T('. Please let me know whether this arrangement would be suitable for you.')
                ],
                zh: '道歉信得分关键：绝不能只道歉，一定要给出可行的补救方案（To put things right...）。',
                demo: {
                  sp2_cause: 'I packed in a hurry and found it in my luggage only after arriving home',
                  sp2_conseq: 'you have been put to great inconvenience',
                  sp2_remedy: 'send it back to you by EMS immediately and cover all the postage'
                }
              },
              {
                id: 'sp2-thanks',
                name: '感谢信 · 具体帮助 + 感动细节（which 定语从句）',
                tag: '感谢信',
                when: '适用：避免空泛致谢，点出 1–2 个具体细节并用 which 从句写感受。',
                tokens: [
                  T('Your help with '), S('sp2_help', '具体帮助', '如 arranging school visits and local tours'),
                  T(' enabled me to '), S('sp2_enable', '实现的结果（动词原形）', '如 gain a deeper insight into local culture and education'), X('. '),
                  T('I especially appreciated '), S('sp2_detail', '印象最深的细节', '如 the home-cooked dinner you prepared for me'),
                  T(', which '), S('sp2_impact', '带来的影响（谓语）', '如 made me feel completely at home in a foreign country'),
                  T('. Your kindness meant a great deal to me.')
                ],
                zh: '用具体帮助 + 印象最深的细节 + 非限定定语从句让感谢信真挚动人。',
                demo: {
                  sp2_help: 'arranging school visits and local tours',
                  sp2_enable: 'gain a deeper insight into local culture and education',
                  sp2_detail: 'the home-cooked dinner you prepared for me',
                  sp2_impact: 'made me feel completely at home in a foreign country'
                }
              },
              {
                id: 'sp2-congrats',
                name: '祝贺信 · 具体赞赏努力与成就',
                tag: '祝贺信',
                when: '适用：结合对方的努力过程给予真诚肯定。',
                tokens: [
                  T('This is a wonderful achievement. '), S('sp2_praise', '具体赞赏其付出与才华（完整句子）', '如 Your perseverance and dedication have finally paid off'),
                  T('. You have every reason to be proud of what you have accomplished, and I am very happy for you.')
                ],
                zh: '肯定付出 + 真诚为对方感到骄傲。',
                demo: {
                  sp2_praise: 'I know how many late nights and persistent efforts you devoted to preparing for the examination, and your hard work has finally paid off'
                }
              },
              {
                id: 'sp2-complaint',
                name: '投诉信 · 经过 + 两个具体问题 + 换货/退款诉求',
                tag: '投诉信',
                when: '适用：有理有据列明两个核心问题并提出明确解决要求。',
                tokens: [
                  T('On '), S('sp2_date', '购买/体验日期', 'March 8th'), T(', I '), S('sp2_exp', '购买或体验经过', '如 ordered the device for my translation course'), X('. '),
                  T('Unfortunately, '), S('sp2_i1', '具体问题 1', '如 the screen flickers constantly whenever the backlight is turned on'), X('. '),
                  W('sp2_cp_l2', ['In addition,', 'What’s worse,']), X(' '), S('sp2_i2', '具体问题 2', '如 several keys on the keyboard fail to respond properly'), X('. '),
                  T('These issues have caused '), S('sp2_inconv', '具体不便', '如 serious disruption to my daily study'),
                  T('. I would appreciate it if you could '), S('sp2_sol', '具体解决诉求（换货/退款）', '如 replace the faulty device with a new one or issue a full refund'), X('.')
                ],
                zh: '先交代时间经过，再摆两个具体问题与不便，最后礼貌提出换货/退款诉求。',
                demo: {
                  sp2_date: 'March 8th',
                  sp2_exp: 'ordered the device (Order No. 20260308) for my upcoming translation course',
                  sp2_i1: 'the screen flickers constantly whenever the backlight is turned on',
                  sp2_i2: 'several keys on the keyboard fail to respond properly',
                  sp2_inconv: 'serious disruption to my daily study',
                  sp2_sol: 'replace the faulty device with a new one or issue a full refund'
                }
              }
            ]
          },
          {
            group: '⑤ 会议纪要正文（1 套）',
            items: [
              {
                id: 'sp2-minutes',
                name: 'Agenda 1 & 2 · 议题回顾与讨论提案（一般过去时）',
                tag: '会议纪要',
                when: '适用：会议纪要正文前两项（全程一般过去时 was held / reviewed / proposed / discussed）。',
                tokens: [
                  T('Agenda and Notes:\n1. Purpose and review: The meeting was held to discuss '), S('sp2_topic', '核心议题', '如 preparations for the upcoming Campus Food Fair'), X('. '),
                  S('sp2_spk1', '发言人 1', 'Mr. Zhang'), T(' reviewed '), S('sp2_rev', '回顾内容', '如 the overall budget and venue layout'), T(' and explained '), S('sp2_pts', '要点', '如 the safety and hygiene guidelines'), X('.\n'),
                  T('2. Discussion and proposals: '), S('sp2_spk2', '提案人 2', 'Professor Smith'), T(' proposed '), S('sp2_prop', '具体方案', '如 inviting international students to host traditional food booths'),
                  T('. Participants discussed '), S('sp2_disc', '讨论事项', '如 publicity posters, ticket pricing and volunteer schedules'), X('.')
                ],
                zh: '会议纪要全程使用一般过去时，分 1. 目的回顾 与 2. 讨论提案 条理清晰。',
                demo: {
                  sp2_topic: 'preparations for the upcoming Campus Food Fair',
                  sp2_spk1: 'Mr. Zhang',
                  sp2_rev: 'the overall budget and venue layout',
                  sp2_pts: 'the safety and hygiene guidelines',
                  sp2_spk2: 'Professor Smith',
                  sp2_prop: 'inviting international students to host traditional food booths',
                  sp2_disc: 'publicity posters, ticket pricing and volunteer schedules'
                }
              }
            ]
          }
        ]
      },

      // ---------------- 小作文第三段（彻底去重，共 10 套，合并重复结尾！） ----------------
      p3: {
        title: '第三段 · 结尾套话与标准落款（已去重）',
        short: '第三段（P3）',
        role: '2 句 + 标准落款 · 合并了重复的建议/推荐/邀请/通知收尾',
        groups: [
          {
            group: '高频通用结尾（书信类复用 · 3 套）',
            items: [
              {
                id: 'sp3-friend-wish',
                name: '私人友好结尾（建议信 / 推荐信通用）',
                tag: '建议 & 推荐共用',
                when: '适用：给朋友写的建议信、推荐信（点击虚线词一键切换 suggestions / recommendation）。',
                tokens: [
                  T('I hope '), W('sp3_fw_obj', ['my suggestions above', 'this recommendation', 'the information above']),
                  T(' will be helpful to you. Please feel free to contact me if you have any further questions. '),
                  W('sp3_fw_wish', ['Best wishes!', 'Wish you all the best.', 'I am looking forward to your reply.']),
                  X('\n'), T('Yours sincerely,\nLi Ming')
                ],
                zh: '希望有帮助 + 随时联系 + 祝福/期待回复 + 标准落款，一套搞定所有私人建议与推荐信。',
                demo: {}
              },
              {
                id: 'sp3-reply-meet',
                name: '约见面 + 感谢支持（2025/2026 回信同款）',
                tag: '回信专用',
                when: '适用：回复同学/朋友来信，顺势约时间见面商讨细节或一同参观。',
                tokens: [
                  T('If you’re free '), S('sp3_time', '约定时间', 'tomorrow after class / on Saturday'),
                  T(', we can meet to '), S('sp3_do', '见面事项', 'discuss details / visit the exhibition together'),
                  T('. Your support would be greatly appreciated! I am looking forward to '),
                  W('sp3_rm_end', ['working with you.', 'seeing you.']),
                  X('\n'), W('sp3_rm_sign', ['Yours,\nLi Ming', 'Yours sincerely,\nLi Ming'])
                ],
                zh: '自然收束，给朋友写回信落款可用 Yours, 或 Yours sincerely,。',
                demo: {
                  sp3_time: 'tomorrow after class',
                  sp3_do: 'discuss details'
                }
              },
              {
                id: 'sp3-formal-grateful',
                name: '公务致谢与期待回复（公务建议 / 邀请信通用）',
                tag: '公务建议 & 邀请共用',
                when: '适用：致校长/编辑的公务建议信、正式邀请信（点击虚线词切换诉求）。',
                tokens: [
                  T('I would be deeply grateful if you could '),
                  W('sp3_fg_act', ['take my suggestions seriously.', 'accept our invitation.']),
                  T(' Please feel free to contact me if you have any further questions. '),
                  W('sp3_fg_end', ['Thank you for your time and attention.', 'We look forward to your reply at your earliest convenience.']),
                  X('\n'), W('sp3_fg_sign', ['Sincerely yours,\nLi Ming', 'Yours sincerely,\nLi Ming'])
                ],
                zh: '公务黄金结尾句，点击虚线词即可在“采纳建议”与“接受邀请”间无缝切换。',
                demo: {}
              }
            ]
          },
          {
            group: '专项表态结尾（5 套）',
            items: [
              {
                id: 'sp3-proposal-join',
                name: '倡议呼吁加入 + 报名邮箱与落款',
                tag: '倡议信',
                when: '适用：公益/校园倡议信，强调个人参与价值并附报名方式。',
                tokens: [
                  T('We hope you will join us. Your support would make a real difference. If you would like to take part, please contact us at '),
                  S('sp3_email', '联系邮箱', 'green@campus.edu.cn'), T(' by '), S('sp3_ddl', '截止日期', 'next Friday'), X('.'),
                  X('\n'), T('Yours sincerely,\nLi Ming')
                ],
                zh: '强调个人行动价值（make a real difference）+ 报名邮箱与截止时间。',
                demo: {
                  sp3_email: 'green@campus.edu.cn',
                  sp3_ddl: 'next Friday'
                }
              },
              {
                id: 'sp3-apology',
                name: '再次致歉 + 感谢谅解与落款',
                tag: '道歉信',
                when: '适用：道歉信结尾，再次诚挚致歉并感谢对方体谅。',
                tokens: [
                  T('Please accept my sincere apologies once again, and thank you for your understanding. Feel free to contact me if you have any further questions.'),
                  X('\n'), T('Yours sincerely,\nLi Ming')
                ],
                zh: '再次表达歉意并感谢对方谅解。',
                demo: {}
              },
              {
                id: 'sp3-thanks',
                name: '再次致谢 + 愿回报善意与落款',
                tag: '感谢信',
                when: '适用：感谢信结尾，礼貌重申感谢并表达未来回报愿望。',
                tokens: [
                  T('Thank you again for your kindness and support. I hope I will have the opportunity to return the favor if you ever visit China. Wish you all the best.'),
                  X('\n'), T('Yours sincerely,\nLi Ming')
                ],
                zh: '重申感谢 + 表达回礼愿望 + 诚挚祝福。',
                demo: {}
              },
              {
                id: 'sp3-congrats',
                name: '再次祝贺 + 祝愿再创佳绩与落款',
                tag: '祝贺信',
                when: '适用：祝贺信简洁得体收尾。',
                tokens: [
                  T('Congratulations once again. I wish you continued success and every happiness in the future.'),
                  X('\n'), T('Yours sincerely,\nLi Ming')
                ],
                zh: '再次祝贺并祝愿前程似锦。',
                demo: {}
              },
              {
                id: 'sp3-complaint',
                name: '投诉限期答复 + Yours faithfully 落款',
                tag: '投诉信',
                when: '适用：要求对方在指定日期前给出处理方案（Dear Sir or Madam 搭配 Yours faithfully）。',
                tokens: [
                  T('Please let me know how you intend to resolve this matter by '), S('sp3_ddl', '截止日期', 'next Friday'),
                  T('. I look forward to your prompt reply.'),
                  X('\n'), W('sp3_cp_sign', ['Yours faithfully,\nLi Ming', 'Sincerely yours,\nLi Ming'])
                ],
                zh: '礼貌给出回复期限（by ...），克制有力。',
                demo: {
                  sp3_ddl: 'next Friday'
                }
              }
            ]
          },
          {
            group: '特殊格式收尾 · 通知 / 招募 / 会议纪要（2 套）',
            items: [
              {
                id: 'sp3-notice-apply',
                name: '通知 / 招募报名邮箱 + 截止日期 + 单位与日期落款',
                tag: '通知 & 招募共用 · 无 Yours',
                when: '适用：所有 Notice（活动通知、志愿者/助手招募），切记右下角只写单位/人名与日期，不写 Yours sincerely。',
                tokens: [
                  T('If you are interested in this '), W('sp3_na_obj', ['activity', 'position', 'project']),
                  T(', please send your application to '), S('sp3_email', '联系邮箱', 'contest@123.com'),
                  T(' '), W('sp3_na_prep', ['no later than', 'before']), X(' '), S('sp3_ddl', '截止日期', 'this Friday'),
                  T('. '), W('sp3_na_end', ['We are looking forward to your participation.', 'We look forward to receiving your application.']),
                  X('\n'), S('sp3_sign_org', '发布单位/落款人', 'The Students’ Union / Li Ming'), X('\n'), S('sp3_sign_date', '日期', 'December 20th, 2026')
                ],
                zh: '一套合并活动通知与招募通知：邮箱 + 截止日期 + 期待参与/来信 + 单位/姓名与日期。',
                demo: {
                  sp3_email: 'contest@123.com',
                  sp3_ddl: 'this Friday',
                  sp3_sign_org: 'The Students’ Union',
                  sp3_sign_date: 'December 20th, 2026'
                }
              },
              {
                id: 'sp3-minutes',
                name: 'Agenda 3 · 会议决议与任务分工截止时间',
                tag: '会议纪要',
                when: '适用：会议纪要最后一项，明确决议内容、任务负责人与完成节点。',
                tokens: [
                  T('3. Decisions and follow-up actions: It was agreed that '), S('sp3_dec', '会议决议', '如 the event will take place on December 15 on the central square'), X('. '),
                  S('sp3_owner', '负责人', 'Li Ming'), T(' was assigned to '), S('sp3_task', '具体任务', '如 coordinate booth registration and poster design'),
                  T(' by '), S('sp3_due', '完成期限', 'December 8'), X('.')
                ],
                zh: 'It was agreed that ... + was assigned to ... by ... 锁定纪要结尾高分句式。',
                demo: {
                  sp3_dec: 'the event will take place on December 15 on the central square',
                  sp3_owner: 'Li Ming',
                  sp3_task: 'coordinate booth registration and poster design',
                  sp3_due: 'December 8'
                }
              }
            ]
          }
        ]
      }
    },
    presets: [
      {
        id: 'small-suggest',
        name: '私人建议信（2024 古代科学家口头报告）',
        p1: 'sp1-friend-suggest',
        p2: 'sp2-suggest-a',
        p3: 'sp3-friend-wish',
        demoLabel: '填入 2024 建议回信（古代科学家口头报告）示例',
        demo: {
          sp1_salut: 'Paul',
          sp1_reason: 'you will make an oral presentation on an ancient Chinese scientist',
          sp1_topic: 'preparing for your report',
          sp2_sug1: 'select a notable figure such as Zhang Heng or Zu Chongzhi',
          sp2_sug2: 'collect information on his life and major achievements from books or on the internet',
          sp2_sug3: 'add pictures, videos and interesting anecdotes about the scientist to your report'
        }
      },
      {
        id: 'small-suggest-formal',
        name: '公务建议信（2014 致校长改善学生体质）',
        p1: 'sp1-formal-suggest',
        p2: 'sp2-suggest-formal',
        p3: 'sp3-formal-grateful',
        demoLabel: '填入 2014 致校长改善学生体质 示例',
        demo: {
          sp1_salut: 'President',
          sp1_id: 'a sophomore from the School of Computer Science',
          sp1_reason: 'many peers lack regular exercise',
          sp1_topic: 'improving students’ physical condition',
          sp2_sug1: 'extend the opening hours of the campus gym, especially on weekends',
          sp2_sug2: 'organize regular sports events like monthly running races or basketball matches',
          sp2_sug3: 'adding more fitness facilities in the dormitory areas'
        }
      },
      {
        id: 'small-invite',
        name: '正式邀请信（2022 邀请教授参加创新大赛）',
        p1: 'sp1-invite',
        p2: 'sp2-invite',
        p3: 'sp3-formal-grateful',
        swaps: { sp3_fg_act: 1, sp3_fg_end: 1 },
        demoLabel: '填入 2022 邀请英国教授参加创新大赛 示例',
        demo: {
          sp1_salut: 'Professor Smith',
          sp1_org: 'my university',
          sp1_act: 'organize a team for the international innovation contest to be held at our university',
          sp2_purpose: 'improve the innovative ability of college students',
          sp2_event: 'an International Innovation Contest',
          sp2_when_where: 'on December 20th from 9:00 a.m. to 6:00 p.m. at the school auditorium',
          sp2_d1: 'professional judges from your field will be invited',
          sp2_d2: 'each member of the top three teams will receive a prize'
        }
      },
      {
        id: 'small-notice',
        name: '活动通知 Notice（2020 国际学生歌唱比赛）',
        p1: 'sp1-notice',
        p2: 'sp2-notice',
        p3: 'sp3-notice-apply',
        demoLabel: '填入 2020 国际学生歌唱比赛通知 示例',
        demo: {
          sp1_purpose: 'enrich campus life and help students relax',
          sp1_org: 'the Students’ Union',
          sp1_event: 'a singing contest',
          sp1_when_where: 'from 8 p.m. to 10 p.m. next Sunday in the school auditorium',
          sp2_s1: 'Professor Zhang from the Music Academy will perform a song at the beginning',
          sp2_s2: 'professional judges in the music field will be invited',
          sp2_s3: 'there are generous awards for the top 10 winners',
          sp3_email: 'contest@123.com',
          sp3_ddl: 'this Friday',
          sp3_sign_org: 'The Students’ Union',
          sp3_sign_date: 'December 20th, 2026'
        }
      },
      {
        id: 'small-recruit',
        name: '招募通知 Notice（2023 Smith 教授招助手）',
        p1: 'sp1-recruit',
        p2: 'sp2-recruit',
        p3: 'sp3-notice-apply',
        swaps: { sp3_na_obj: 1, sp3_na_prep: 1, sp3_na_end: 1 },
        demoLabel: '填入 2023 Smith 教授招学生助手 示例',
        demo: {
          sp1_host: 'Professor Smith',
          sp1_role: 'a student assistant',
          sp1_project: 'a research project on campus sports activities',
          sp2_duties: 'distribute questionnaires, collect data and analyze the results of the survey',
          sp2_reqs: 'positive and responsible, and possess strong communication skills',
          sp2_prio: 'with relevant research assistant experience',
          sp3_email: 'Smith@123.com',
          sp3_ddl: 'December 20, 2026',
          sp3_sign_org: 'Li Ming',
          sp3_sign_date: 'December 10, 2026'
        }
      },
      {
        id: 'small-reply',
        name: '回复/介绍信（2025 手工艺人展演与分工）',
        p1: 'sp1-reply',
        p2: 'sp2-reply-event',
        p3: 'sp3-reply-meet',
        demoLabel: '填入 2025 青年手工艺人展演回信 示例',
        demo: {
          sp1_salut: 'Paul',
          sp1_glad: 'you’d like to help with my preparation work',
          sp2_intro1: 'traditional skills—such as wood carving, paper-cutting and pottery making—with modern elements',
          sp2_intro2: 'DIY sessions for students to make their own works',
          sp2_resp: 'For preparation, could you set up the tables and put up posters around campus?',
          sp3_time: 'tomorrow after class',
          sp3_do: 'discuss details'
        }
      },
      {
        id: 'small-reply-2026',
        name: '回复/介绍信（2026 中国家庭手写家书与展览）',
        p1: 'sp1-reply',
        p2: 'sp2-reply-exhibit',
        p3: 'sp3-reply-meet',
        swaps: { sp3_rm_end: 1 },
        demoLabel: '填入 2026 手写家书回信 示例',
        demo: {
          sp1_salut: 'Paul',
          sp1_glad: 'those handwritten letters from Chinese families impressed you so much',
          sp2_intro1: 'ordinary homes and show daily life in the past',
          sp2_intro2: 'a mother wrote warm words to tell her daughter how much she missed her',
          sp2_resp: 'the school library, and the exhibition will last until next Friday',
          sp3_time: 'on Saturday',
          sp3_do: 'visit the exhibition together and read the handwriting'
        }
      },
      {
        id: 'small-recommend',
        name: '推荐信（2011 推荐电影《小王子》）',
        p1: 'sp1-friend-recommend',
        p2: 'sp2-recommend',
        p3: 'sp3-friend-wish',
        swaps: { sp3_fw_obj: 1, sp3_fw_wish: 2 },
        demoLabel: '填入 2011 推荐电影《小王子》示例',
        demo: {
          sp1_salut: 'friend',
          sp1_bg: 'you have come to like animated films',
          sp1_rec_item: 'one of my favorite movies, The Little Prince',
          sp2_r1: 'it is one of the most fantastic films that have attracted millions of viewers',
          sp2_r2: 'it tells a touching story about a little prince who travels from his small planet to the earth',
          sp2_r3: 'by watching it, you can release pressure from study and broaden your horizons'
        }
      },
      {
        id: 'small-apology',
        name: '道歉信（2008 误带房东音乐 CD）',
        p1: 'sp1-apology',
        p2: 'sp2-apology',
        p3: 'sp3-apology',
        demoLabel: '填入 2008 误带房东 CD 示例',
        demo: {
          sp1_salut: 'Bob',
          sp1_for: 'forgetting to return the music CD you lent me before I left Canada',
          sp2_cause: 'I packed in a hurry and found it in my luggage only after arriving home',
          sp2_conseq: 'you have been put to great inconvenience',
          sp2_remedy: 'send it back to you by EMS immediately and cover all the postage'
        }
      },
      {
        id: 'small-thanks',
        name: '感谢信（感谢外教/朋友热情接待）',
        p1: 'sp1-thanks',
        p2: 'sp2-thanks',
        p3: 'sp3-thanks',
        demoLabel: '填入感谢外教/朋友接待示例',
        demo: {
          sp1_salut: 'Mr. Johnson',
          sp1_for: 'your warm hospitality and generous help during my stay in your city',
          sp2_help: 'arranging school visits and local tours',
          sp2_enable: 'gain a deeper insight into local culture and education',
          sp2_detail: 'the home-cooked dinner you prepared for me',
          sp2_impact: 'made me feel completely at home in a foreign country'
        }
      },
      {
        id: 'small-proposal',
        name: '倡议信（绿色校园环保倡议）',
        p1: 'sp1-proposal',
        p2: 'sp2-proposal',
        p3: 'sp3-proposal-join',
        demoLabel: '填入绿色校园环保倡议示例',
        demo: {
          sp1_bg: 'plastic waste and energy consumption on campus have become growing concerns',
          sp1_org: 'the Students’ Union',
          sp1_call: 'join our Green Campus Campaign',
          sp2_w1: 'carry reusable bottles and cloth bags instead of disposable plastics',
          sp2_w2: 'turn off lights and computers before leaving classrooms or dormitories',
          sp2_w3: 'take part in our weekend campus clean-up and tree-planting activities',
          sp2_res: 'build a cleaner and more sustainable environment for everyone',
          sp3_email: 'green@campus.edu.cn',
          sp3_ddl: 'next Friday'
        }
      },
      {
        id: 'small-congrats',
        name: '祝贺信（祝贺考取研究生/获奖）',
        p1: 'sp1-congrats',
        p2: 'sp2-congrats',
        p3: 'sp3-congrats',
        demoLabel: '填入祝贺考取研究生/获奖示例',
        demo: {
          sp1_salut: 'Zhang Wei',
          sp1_news: 'your admission to your dream graduate school',
          sp1_on: 'this remarkable success',
          sp2_praise: 'I know how many late nights and persistent efforts you devoted to preparing for the examination, and your hard work has finally paid off'
        }
      },
      {
        id: 'small-complaint',
        name: '投诉信（投诉电子词典质量问题）',
        p1: 'sp1-complaint',
        p2: 'sp2-complaint',
        p3: 'sp3-complaint',
        demoLabel: '填入投诉电子词典质量问题示例',
        demo: {
          sp1_salut: 'Sir or Madam',
          sp1_prod: 'an electronic dictionary I purchased from your online store',
          sp2_date: 'March 8th',
          sp2_exp: 'ordered the device (Order No. 20260308) for my upcoming translation course',
          sp2_i1: 'the screen flickers constantly whenever the backlight is turned on',
          sp2_i2: 'several keys on the keyboard fail to respond properly',
          sp2_inconv: 'serious disruption to my daily study',
          sp2_sol: 'replace the faulty device with a new one or issue a full refund',
          sp3_ddl: 'next Friday'
        }
      },
      {
        id: 'small-minutes',
        name: '会议纪要（校园美食节筹备会议）',
        p1: 'sp1-minutes',
        p2: 'sp2-minutes',
        p3: 'sp3-minutes',
        demoLabel: '填入校园美食节筹备会议纪要示例',
        demo: {
          sp1_subject: 'Organization of the Campus Food Fair',
          sp1_loc: 'School Auditorium',
          sp1_date: 'December 1, 2026',
          sp1_time: '10:00 a.m. – 11:00 a.m.',
          sp1_att: 'Professor Smith; Mr. Zhang (President); Members of the Students’ Union',
          sp2_topic: 'preparations for the upcoming Campus Food Fair',
          sp2_spk1: 'Mr. Zhang',
          sp2_rev: 'the overall budget and venue layout',
          sp2_pts: 'the safety and hygiene guidelines',
          sp2_spk2: 'Professor Smith',
          sp2_prop: 'inviting international students to host traditional food booths',
          sp2_disc: 'publicity posters, ticket pricing and volunteer schedules',
          sp3_dec: 'the event will take place on December 15 on the central square',
          sp3_owner: 'Li Ming',
          sp3_task: 'coordinate booth registration and poster design',
          sp3_due: 'December 8'
        }
      }
    ]
  }
};
