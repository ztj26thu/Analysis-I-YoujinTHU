/* =====================================================================
 * 数据注册入口（schema）
 * ---------------------------------------------------------------------
 * 所有 data/*.js 文件在页面中按顺序加载，并调用这里的登记函数。
 *
 * 节点分两类：
 *   【原理】def 定义 | thm 定理 | prop 命题 | cor 推论 | lem 引理
 *   【应用】ex 讲义例题 | hw 讲义作业 | rev 讲义复习题
 *           bex 教材例题 | bpr 教材练习题 | bref 教材参考题
 *
 * 原理节点（定义/定理…）字段：
 *   id         唯一 ID。讲义编号：D=定义 T=定理 P=命题 C=推论 L=引理，
 *              后接讲义编号，如 T1.5.1、D1.7.2
 *   kind       def|thm|prop|cor|lem
 *   section    所属小节 ID（见 sections 登记）
 *   order      小节内排序（步长 10，便于插入）
 *   label      教材中的编号原文，如「定理 1.5.1」
 *   title      简短标题 / 最简要概括（显示在按钮上，黑体）
 *   source     出处，如「讲义 p.15」
 *   body       严谨表述（HTML，公式用 \( \) 或 \[ \]，逐字照录教材）
 *   proof      严谨证明（HTML，逐字照录教材；没有证明的定理省略）
 *   idea       证明思路（数组，每项一段 HTML）——本游戏撰写
 *   techniques 可复用证明技巧 ID 数组（见技巧库）
 *   insight    理解要点 / 注（可选，本游戏撰写）
 *   links      { prereq: [前置概念与定理 id], related: [相关性质/判定定理 id],
 *                problems: [对应例题习题 id] }
 *
 * 应用节点（题目）字段：
 *   id          讲义例题 E+编号（E1.2.1）；讲义作业 H+节+题（H1.1.1）；
 *               讲义复习题 R+章+题（R1.1）；
 *               教材《习题课讲义》例题 B+节+题（B2.1.5）、练习题 BQ+节+题、参考题 BR+节+题
 *   kind        ex|hw|rev|bex|bpr|bref
 *   section, order, label, title, source   同上
 *   problem     题目原文（HTML，逐字照录）
 *   solution    解答（HTML）
 *   solutionSrc 'textbook' 教材原解（逐字照录）| 'own' 本游戏撰写的参考解答
 *   idea        解题思路（可选，本游戏撰写）
 *   hint        教材给出的提示（可选）
 *   techniques  本题体现的技巧 ID
 *   uses        本题体现其证明技巧的定理/定义 id（显示为按钮）
 *   star        true = 黄色五角星：特别好地体现定理证明技巧
 *   starWhy     星标理由（一句话）
 * ===================================================================== */
window.SF_DATA = {
  chapters: {},
  sections: [],
  nodes: [],
  techniques: [],
};

window.SF = {
  chapter(obj) {
    if (SF_DATA.chapters[obj.id]) throw new Error('重复的章 ID: ' + obj.id);
    SF_DATA.chapters[obj.id] = obj;
  },
  section(obj) {
    if (Array.isArray(obj)) { obj.forEach(o => SF.section(o)); return; }
    if (SF_DATA.sections.some(s => s.id === obj.id)) throw new Error('重复的小节 ID: ' + obj.id);
    SF_DATA.sections.push(obj);
  },
  node(obj) {
    if (Array.isArray(obj)) { obj.forEach(o => SF.node(o)); return; }
    SF_DATA.nodes.push(obj);
  },
  tech(obj) {
    if (Array.isArray(obj)) { obj.forEach(o => SF.tech(o)); return; }
    SF_DATA.techniques.push(obj);
  },
};

// 显示用：节点类型 → 中文名与颜色
window.SF_KIND = {
  def:  { name: '定义', color: 'blue',   theory: true },
  thm:  { name: '定理', color: 'green',  theory: true },
  prop: { name: '命题', color: 'green',  theory: true },
  cor:  { name: '推论', color: 'green',  theory: true },
  lem:  { name: '引理', color: 'green',  theory: true },
  ex:   { name: '例题', color: 'orange', theory: false },
  hw:   { name: '作业', color: 'purple', theory: false },
  rev:  { name: '复习题', color: 'purple', theory: false },
  bex:  { name: '教材例题', color: 'orange', theory: false },
  bpr:  { name: '教材练习题', color: 'purple', theory: false },
  bref: { name: '教材参考题', color: 'purple', theory: false },
};
