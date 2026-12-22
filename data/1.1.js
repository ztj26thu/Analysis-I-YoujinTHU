/* =============== 1.1 实数与数轴（讲义 p.1–5） =============== */
/* 严谨表述与证明均逐字照录讲义《数学分析-I》第一章 §1.1。 */

SF.node([

{ id: 'D1.1.1', kind: 'def', section: 's1.1', order: 10,
  label: '定义 1.1.1', title: '上界与有界集', source: '讲义 p.3',
  body: String.raw`<p>称集合 \(X\subset\mathbb{R}\) 是<b>有上界的</b>, 若存在 \(c\in\mathbb{R}\), 使得对任意 \(x\in X\) 均有 \(x\le c\); 此时称 \(c\) 为 \(X\) 的一个<b>上界</b>. 类似地, 称 \(X\) 是<b>有下界的</b>, 若存在 \(c\in\mathbb{R}\), 使得对任意 \(x\in X\) 均有 \(x\ge c\); 此时称 \(c\) 为 \(X\) 的一个<b>下界</b>. 若 \(X\) 既有上界又有下界, 则称 \(X\) 为<b>有界集</b>.</p>
<p class="note">讲义在此之前的背景（p.1–3）：实数系通过 Dedekind 分割 \(\mathbb{R}=\{(A,B)\mid(A,B)\ \text{为}\ \mathbb{Q}\ \text{的戴德金分割并且}\ A\ \text{中没有最大元}\}\) 给出，其上的线性序、四则运算满足有序域的各条性质与相容性条件，并且 \(\mathbb{R}\) 满足<b>阿基米德公理</b>，即对任意给定的正实数 \(a,b\) 总存在自然数 \(n\), 使得 \(na>b\).</p>`,
  links: { prereq: [], related: ['D1.1.2', 'T1.1.1'], problems: ['E1.1.1', 'E1.1.2', 'H1.1.3'] },
},

{ id: 'D1.1.2', kind: 'def', section: 's1.1', order: 20,
  label: '定义 1.1.2', title: '上确界与下确界', source: '讲义 p.3–4',
  body: String.raw`<p>设 \(a\) 是集合 \(X\subset\mathbb{R}\) 的一个上界. 若对 \(X\) 的任意一个上界 \(c\), 均有 \(a\le c\), 则称 \(a\) 为 \(X\) 的<b>上确界</b>. 类似地, 设 \(a\) 是 \(X\) 的一个下界. 若对 \(X\) 的任意一个下界 \(c\), 均有 \(a\ge c\), 则称 \(a\) 为 \(X\) 的<b>下确界</b>.</p>
<p>由上述定义可知, 如果集合 \(X\) 的上确界或下确界存在, 则其必唯一. 我们分别以 \(\sup X\) (supremum) 和 \(\inf X\) (infimum) 表示集合 \(X\) 的上确界和下确界.</p>`,
  idea: [
    String.raw`上确界 = 「最小上界」，两要素：(1) 它是上界；(2) 任何比它小的数都不是上界，即对任意 \(\varepsilon>0\) 存在 \(x\in X\) 使 \(x>a-\varepsilon\)（当 \(a\notin X\) 时这就是「ε 取点」技巧的来源）.`,
  ],
  links: { prereq: ['D1.1.1'], related: ['T1.1.1', 'T1.1.2', 'D1.1.3'], problems: ['E1.1.1', 'E1.1.2', 'H1.1.1', 'H1.1.2', 'H1.1.3', 'H1.1.9'] },
},

{ id: 'T1.1.1', kind: 'thm', section: 's1.1', order: 30,
  label: '定理 1.1.1', title: '确界原理（完备性定理）', source: '讲义 p.4',
  body: String.raw`<p>设 \(X\) 是 \(\mathbb{R}\) 的一个非空子集. 若 \(X\) 有上界, 则 \(X\) 存在唯一的上确界; 若 \(X\) 有下界, 则 \(X\) 存在唯一的下确界.</p>`,
  proof: String.raw`<p>设非空集 \(X\subset\mathbb{R}\) 有上界. 定义集合</p>
\[ A_0=\bigcup_{(A,B)\in X}A:=\{r\in\mathbb{Q}\mid \text{存在}\ (A,B)\in X\ \text{使得}\ r\in A\},\quad B_0=\mathbb{Q}\setminus A_0, \]
<p>则易知 \(x_0=(A_0,B_0)\in\mathbb{R}\), 并且对任意 \((A,B)\in X\) 成立 \(A\subset A_0\), 故 \(x_0=(A_0,B_0)\) 是 \(X\) 的一个上界. 现设 \(x_1=(A_1,B_1)\) 为 \(X\) 的任一给定的上界, 则对任意 \(x=(A,B)\in X\), 有 \(A\subset A_1\), 因此由 \(A_0\) 的定义即知 \(A_0\subset A_1\), 即 \(x_0\le x_1\), 从而 \(x_0\) 是 \(X\) 的上确界.</p>
<p>如果非空集 \(X\subset\mathbb{R}\) 有下界, 则同理可证 \(X\) 有唯一的下确界. 定理证毕. \(\qquad\blacksquare\)</p>
<p class="note">上述定理称为实数的<b>确界原理</b>, 也称为实数的<b>完备性定理</b>, 因此实数集是一个完备的有序域.</p>`,
  idea: [
    String.raw`证明在「实数 = 有理数的 Dedekind 分割」这一模型下进行：把 \(X\) 中所有分割的下类并起来，得到一个新的分割 \((A_0,B_0)\).`,
    String.raw`验证两件事：\(x_0\) 是上界（每个 \(A\subset A_0\)，按实数序的定义即 \(x\le x_0\)）；任何上界 \(x_1\) 都满足 \(x_0\le x_1\)（\(A_0\subset A_1\)）——这恰好就是上确界的两要素.`,
  ],
  techniques: ['tech-dedekind', 'tech-supinf'],
  insight: String.raw`本定理是第一章一切「存在性」证明的总开关；注意证明的唯一性部分直接来自定义 1.1.2（比所有上界都小）.`,
  links: { prereq: ['D1.1.1', 'D1.1.2'], related: ['T1.1.2'], problems: ['E1.1.1', 'E1.1.2', 'H1.1.2', 'H1.1.3', 'H1.1.4', 'B3.1.1'] },
},

{ id: 'T1.1.2', kind: 'thm', section: 's1.1', order: 40,
  label: '定理 1.1.2', title: '实数的连续性定理（Dedekind 定理）', source: '讲义 p.4',
  body: String.raw`<p class="note">与有理数集的分割类似, 我们称 \(\mathbb{R}\) 的两个非空子集 \(C\) 和 \(D\) 构成 \(\mathbb{R}\) 的一个<b>分割</b>, 如果它们满足如下条件:</p>
<p>(1) \(\mathbb{R}=C\cup D\) 且 \(C\cap D=\varnothing\);</p>
<p>(2) 对任意 \(x\in C\) 和 \(y\in D\) 均有 \(x&lt;y\).</p>
<p><b>定理.</b> 实数系的任一分割 \((C,D)\) 必对应于唯一的实数 \(\alpha\), 使得 \(\alpha\) 要么是 \(C\) 中的最大数, 要么是 \(D\) 中的最小数.</p>`,
  proof: String.raw`<p><b>由确界原理证明实数的连续性定理.</b> 设 \((C,D)\) 为实数的一个分割, 则 \(C\) 有上界. 由确界原理可知, \(C\) 有上确界 \(\alpha\). 假设 \(\alpha\notin C\), 则必有 \(\alpha\in D\). 由于 \(D\) 中的每个元素均为 \(C\) 的上界, 故根据上确界的定义, \(\alpha\) 是 \(D\) 的最小数. 满足该性质的实数 \(\alpha\) 显然是唯一的, 因此定理得证. \(\qquad\blacksquare\)</p>
<p><b>由实数的连续性定理证明确界原理.</b> 设 \(X\subset\mathbb{R}\) 为非空且有上界的集合. 如果存在 \(X\) 的某个上界 \(c\in X\), 则显然 \(c\) 是 \(X\) 的唯一上确界. 如果 \(X\) 的上界均不属于 \(X\), 则可以定义 \(\mathbb{R}\) 的一个分割 \((C,D)\), 其中</p>
\[ D=\{\beta\in\mathbb{R}\mid \beta\ \text{为}\ X\ \text{的上界}\},\qquad C=\mathbb{R}\setminus D. \]
<p>则由实数的连续性定理, 存在 \(\alpha\in\mathbb{R}\), 使得 \(\alpha\) 是 \(C\) 中的最大元或 \(D\) 中的最小元. 如果 \(\alpha\) 是 \(C\) 的最大元, 则由 \(X\subset C\) 可知 \(\alpha\) 是 \(X\) 的上界, 这与 \(\alpha\notin D\) 矛盾, 因此 \(\alpha\) 一定是 \(D\) 的最小数, 从而是 \(X\) 的上确界. 上确界的唯一性是显然的. 对具有下界的非空子集 \(X\subset\mathbb{R}\), 同理可证其存在唯一的下确界. 定理证毕. \(\qquad\blacksquare\)</p>
<p class="note">上面的证明说明有序域 \(\mathbb{R}\) 上的确界原理和连续性定理是<b>等价</b>的.</p>`,
  idea: [
    String.raw`两个方向的证明都是「一句话 + 验证细节」：确界原理 ⇒ 连续性定理，取 \(\alpha=\sup C\)，若 \(\alpha\notin C\) 则由分割条件 (2) 知 \(D\) 中每个元素都是 \(C\) 的上界，故 \(\alpha\) 是 \(D\) 的最小数.`,
    String.raw`连续性定理 ⇒ 确界原理：把「\(X\) 的上界」归成一类 \(D\)、其余归成 \(C\)，分界数 \(\alpha\) 被夹在中间，讨论 \(\alpha\in C\) 与 \(\alpha\in D\) 两种情形，用反证排除 \(\alpha\in C\).`,
  ],
  techniques: ['tech-dedekind', 'tech-supinf', 'tech-contradiction'],
  insight: String.raw`这是「两个等价命题互推」的标准写法：各写一段，每段自洽；结尾用一句话点明等价性。有理数 \(\mathbb{Q}\) 不满足本定理（分割 \(\{x\mid x^2&lt;2\}\) 类无有理分界数），这正是引入无理数的原因.`,
  links: { prereq: ['D1.1.2', 'T1.1.1'], related: ['T1.1.1'], problems: ['H1.1.2', 'H1.1.1'] },
},

{ id: 'E1.1.1', kind: 'ex', section: 's1.1', order: 50,
  label: '例 1.1.1', title: 'sup(0,1) = 1：验证上确界', source: '讲义 p.4',
  problem: String.raw`<p>设 \(X=(0,1)\), 则 \(\sup X=1\).</p>`,
  solution: String.raw`<p>这是因为: 首先, \(1\) 是 \(X\) 的上界; 其次, 对任意 \(0&lt;x&lt;1\), 取 \(y=\frac{x+1}{2}\), 则 \(y\in X\) 且 \(x&lt;y\), 因此 \(x\) 不是 \(X\) 的上界. 故 \(1\) 是 \(X\) 的最小上界, 即上确界.</p>`,
  solutionSrc: 'textbook',
  idea: [
    String.raw`验证上确界 = 验证两要素：是上界 + 任何更小的数都不是上界（这里对每个 \(x&lt;1\) 找到 \(y=\frac{x+1}{2}\in X\) 夹在中间）.`,
  ],
  techniques: ['tech-supinf'],
  links: { uses: ['D1.1.2', 'T1.1.1'], related: [], problems: [] },
},

{ id: 'E1.1.2', kind: 'ex', section: 's1.1', order: 60,
  label: '例 1.1.2', title: '√2 的存在性（确界原理的应用）★', source: '讲义 p.5',
  problem: String.raw`<p>利用确界原理, 我们来证明存在实数 \(\gamma&gt;0\) 满足 \(\gamma^2=2\).</p>`,
  solution: String.raw`<p>定义集合</p>
\[ A=\{x\in\mathbb{R}\mid x^2&lt;2\}. \]
<p>显然 \(A\) 非空 (例如 \(1\in A\)) 且有上界 \(2\), 故由确界原理可知 \(A\) 存在上确界 \(\alpha\), 满足 \(1&lt;\alpha&lt;2\).</p>
<p>我们断言 \(\alpha^2=2\), 为此我们先来证明 \(\alpha^2\ge 2\). 假设 \(\alpha^2&lt;2\), 由于 \(\alpha\) 是 \(A\) 的上界, 故只要能找到 \(0&lt;w&lt;1\) 使得 \((\alpha+w)^2&lt;2\) 即导出矛盾. 这样的 \(w\) 必满足条件</p>
\[ (\alpha+w)^2=\alpha^2+w^2+2w\alpha&lt;\alpha^2+w\alpha+2w\alpha=\alpha^2+3w\alpha. \]
<p>因此, 如果取</p>
\[ w=\frac{2-\alpha^2}{3\alpha}, \]
<p>则 \(0&lt;w&lt;1\) 且 \((\alpha+w)^2&lt;2\). 由此我们证明了 \(\alpha^2\ge 2\).</p>
<p>下面我们来证明 \(\alpha^2\le 2\). 假如 \(\alpha^2&gt;2\), 由于 \(\alpha\) 是 \(A\) 的上确界, 我们只要找到 \(0&lt;u&lt;\alpha\) 使得 \((\alpha-u)^2&gt;2\) 即导出矛盾. 由于</p>
\[ (\alpha-u)^2=\alpha^2-2\alpha u+u^2&gt;\alpha^2-2\alpha u, \]
<p>故只要取 \(u=\frac{\alpha^2-2}{2\alpha}\), 我们就有 \(0&lt;u&lt;\alpha\) 并且 \((\alpha-u)^2&gt;2\). 由此我们证明了 \(\alpha^2\le 2\).</p>
<p>综上所述, 如果取 \(\gamma=\alpha\), 则有 \(\gamma^2=2\).</p>`,
  solutionSrc: 'textbook',
  idea: [
    String.raw`这是「确界原理两步法」的原型：<b>构造集合 → 取上确界 → 双向扰动排除</b>.`,
    String.raw`第一步（防偏小）：若 \(\alpha^2&lt;2\)，则 \(\alpha+w\in A\) 比 \(\alpha\) 还大，与「\(\alpha\) 是上界」矛盾。\(w\) 的取法是把 \((\alpha+w)^2\) 展开后丢掉 \(w^2\) 解出的.`,
    String.raw`第二步（防偏大）：若 \(\alpha^2&gt;2\)，则 \(\alpha-u\) 是比 \(\alpha\) 更小的上界，与「\(\alpha\) 是最小上界」矛盾。两步合起来得到 \(\alpha^2=2\).`,
  ],
  techniques: ['tech-supinf', 'tech-contradiction'],
  star: true,
  starWhy: '完整示范「构造集合→取确界→双向扰动」的存在性证明范式，是 n 次算术根、零点定理等一切后续存在性证明的原型。',
  uses: ['T1.1.1', 'D1.1.2'],
  links: { uses: ['T1.1.1', 'D1.1.2'], related: ['D1.1.3'], problems: ['H1.1.3', 'H1.1.4', 'H1.1.6', 'H1.1.7'] },
},

{ id: 'D1.1.3', kind: 'def', section: 's1.1', order: 70,
  label: '定义 1.1.3', title: '无理数的最佳逼近', source: '讲义 p.5',
  body: String.raw`<p class="note">讲义背景（p.5）：实数的完备性或连续性是建立实数集上的极限理论的基础. 基于这一性质, 我们可以在实数与数轴之间建立一个一一对应关系, 并将实数表示为有限或无限小数; 利用有理数列逼近一个无理数可以有不同的方式, 例如我们可以用连分数来构造一个有理数列来逼近一个无理数, 其中每一项均为该无理数的一个最佳逼近 (或称丢番图逼近).</p>
<p>称既约分数 \(\dfrac pq\) (\(p\) 为整数, \(q\) 为正整数) 为无理数 \(\alpha\) 的一个<b>最佳逼近</b>, 如果对任意小于等于 \(q\) 的正整数 \(q'\) 以及任意满足条件 \(\dfrac pq\ne\dfrac{p'}{q'}\) 的整数 \(p'\) 成立不等式</p>
\[ \left|\alpha-\frac pq\right|&lt;\left|\alpha-\frac{p'}{q'}\right|. \]`,
  insight: String.raw`这一要求的直观含义：分母不超过 \(q\) 的分数中，\(p/q\) 离 \(\alpha\) 最近。例如通过 \(\sqrt2\) 的连分数表示可得其最佳逼近 \(\frac11,\frac32,\frac75,\frac{17}{12},\cdots\)；利用 \(\pi\) 的连分数表示可以得到它的最佳逼近 \(\frac33,\frac{22}{7}\) (约率), \(\frac{333}{106},\frac{355}{113}\) (密率/祖率), \(\cdots\)`,
  links: { prereq: ['D1.1.2'], related: [], problems: ['H1.1.9'] },
},

/* ---------- 作业 §1.1（讲义 p.6） ---------- */

{ id: 'H1.1.1', kind: 'hw', section: 's1.1', order: 110,
  label: '作业 1.1 · 题 1', title: '有理数的稠密性', source: '讲义 p.6 作业 1',
  problem: String.raw`<p>设 \(x,y\in\mathbb{R}\), \(x&lt;y\). 试证明存在有理数 \(r\) 使得 \(x&lt;r&lt;y\).</p>`,
  solution: String.raw`<p>由阿基米德公理（取 \(a=1,\ b=\frac{1}{y-x}\)）, 存在自然数 \(n\) 使得 \(n&gt;\frac{1}{y-x}\), 即 \(\frac1n&lt;y-x\). 令 \(m=[nx]+1\), 其中 \([\,\cdot\,]\) 表示取整, 则 \(nx&lt;m\le nx+1\), 于是</p>
\[ x&lt;\frac mn\le x+\frac1n&lt;y. \]
<p>故 \(r=\frac mn\in\mathbb{Q}\) 满足 \(x&lt;r&lt;y\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`先用 Archimedes 性质把「间隙 \(y-x\)」缩小到 \(\frac1n\) 以下，再用取整 \(m=[nx]+1\) 在 \((x,y]\) 中打一个网格点.`,
  ],
  techniques: ['tech-archimedean'],
  uses: ['T1.1.2'],
  links: { uses: ['T1.1.2', 'D1.1.2'], related: [], problems: [] },
},

{ id: 'H1.1.2', kind: 'hw', section: 's1.1', order: 120,
  label: '作业 1.1 · 题 2', title: '分割给出的实数：x = sup A = inf B', source: '讲义 p.6 作业 2',
  problem: String.raw`<p>设 \(x\in\mathbb{R}\) 由戴德金分割 \((A,B)\) 给出, 试证明 \(x=\sup A=\inf B\).</p>`,
  solution: String.raw`<p>按定义, 分割 \((A,B)\) 满足 \(A,B\neq\varnothing\), \(A\cap B=\varnothing\), \(\mathbb{Q}=A\cup B\), 且对任意 \(a\in A\), \(b\in B\) 均有 \(a&lt;b\), 并且 \(A\) 中没有最大元.</p>
<p><b>\(x=\sup A\).</b> 由实数在戴德金分割模型中的序关系，每个 \(a\in A\) 都满足 \(a&lt;x\)，故 \(x\) 是 \(A\) 的上界. 对任意实数 \(y&lt;x\)，由有理数的稠密性取 \(r\in\mathbb{Q}\) 使 \(y&lt;r&lt;x\). 由 \(r&lt;x\) 知 \(r\in A\)，而 \(r&gt;y\)，故 \(y\) 不是 \(A\) 的上界. 因而 \(x\) 是最小上界，即 \(x=\sup A\).</p>
<p><b>\(x=\inf B\).</b> 每个 \(b\in B\) 都满足 \(b&gt;x\)，故 \(x\) 是 \(B\) 的下界. 对任意 \(y&gt;x\)，取有理数 \(r\) 使 \(x&lt;r&lt;y\)，则 \(r\in B\) 且 \(r&lt;y\)，故 \(y\) 不是 \(B\) 的下界. 因而 \(x=\inf B\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`把「\(r&lt;x\iff r\in A\)」这条分割的对应关系与稠密性（作业 1）结合：任何比 \(x\) 小的 \(y\) 与 \(x\) 之间都夹着 \(A\) 中的有理数，这正是「更小的数不是上界」.`,
  ],
  techniques: ['tech-supinf', 'tech-archimedean'],
  uses: ['T1.1.1', 'D1.1.2'],
  links: { uses: ['T1.1.1', 'D1.1.2', 'H1.1.1'], related: ['T1.1.2'], problems: [] },
},

{ id: 'H1.1.3', kind: 'hw', section: 's1.1', order: 130,
  label: '作业 1.1 · 题 3', title: 'sup A = sup A₁：√2 的分割表示', source: '讲义 p.6 作业 3',
  problem: String.raw`<p>定义集合 \(A=\{x\in\mathbb{R}\mid x^2&lt;2\}\), \(A_1=\{r\in\mathbb{Q}\mid r\le 0\ \text{或者}\ r&gt;0\ \text{且}\ r^2&lt;2\}\), \(B_1=\mathbb{Q}\setminus A_1\). 试证明 \(\sup A=\sup A_1\), 并由此说明由戴德金分割 \((A_1,B_1)\) 给出的实数即为 \(\sqrt2\).</p>`,
  solution: String.raw`<p><b>\(A_1\subset A\)</b>：若 \(r\in A_1\) 且 \(r&gt;0\), 则 \(r^2&lt;2\), 故 \(r\in A\); 若 \(r\le 0\), 则 \(r^2\le 0&lt;2\), 也有 \(r\in A\). 因此 \(\sup A_1\le\sup A\).</p>
<p><b>反向</b>：对任意 \(x\in A\)（即 \(x^2&lt;2\)）, 若 \(x&lt;0\) 则取 \(r=0\in A_1\) 有 \(x&lt;r\); 若 \(x\ge 0\), 由作业 1 的稠密性取有理数 \(r\) 使 \(x&lt;r&lt;\sqrt2\)（这里 \(\sqrt2\) 为例 1.1.2 中构造的正实数 \(\gamma\), 满足 \(\gamma^2=2\)）, 则 \(r&gt;0\) 且 \(r^2&lt;2\), 故 \(r\in A_1\). 于是 \(A\) 中任何元素都小于某个 \(A_1\) 中的元素, 特别地 \(\sup A\le\sup A_1\). 结合两方向得 \(\sup A=\sup A_1\).</p>
<p>由例 1.1.2, \(\sup A=\gamma\) 满足 \(\gamma^2=2\), 即 \(\gamma=\sqrt2\). 又 \((A_1,B_1)\) 是 \(\mathbb{Q}\) 的一个戴德金分割且 \(A_1\) 无最大元（若 \(r\in A_1\), 取更大的有理数仍在 \(A_1\) 中）, 而由作业 2, 分割给出的实数等于 \(\sup A_1=\sqrt2\). 故由 \((A_1,B_1)\) 给出的实数即为 \(\sqrt2\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`「实数集合的上确界」与「有理数集合的上确界」通过稠密性连接：\(A\) 中的每个 \(x\) 附近都能找到 \(A_1\) 中的有理数，故两者上确界相同.`,
  ],
  techniques: ['tech-supinf', 'tech-archimedean'],
  uses: ['E1.1.2', 'H1.1.1', 'H1.1.2'],
  links: { uses: ['T1.1.1', 'E1.1.2', 'H1.1.1', 'H1.1.2'], related: [], problems: [] },
},

{ id: 'H1.1.4', kind: 'hw', section: 's1.1', order: 140,
  label: '作业 1.1 · 题 4', title: 'n 次算术根的存在性 ★', source: '讲义 p.6 作业 4',
  problem: String.raw`<p>证明对任意给定的正实数 \(\alpha\) 以及自然数 \(n\), 存在正实数 \(\gamma\) 使得 \(\gamma^n=\alpha\). 我们记此实数 \(\gamma\) 为 \(\sqrt[n]{\alpha}\) 或者 \(\alpha^{1/n}\).</p>`,
  solution: String.raw`<p>仿照例 1.1.2 的两步法. 定义 \(A=\{x\in\mathbb{R}\mid x&gt;0,\ x^n&lt;\alpha\}\).</p>
<p><b>\(A\) 非空有上界</b>：若 \(\alpha&gt;1\), 则 \(1\in A\) 且 \(A\) 以 \(\alpha\) 为上界（\(x\in A\) 时若 \(x\ge 1\) 则 \(x^n\ge x\), 故 \(x&lt;\alpha\)）; 若 \(\alpha\le 1\), 则 \(\frac{\alpha}{2}\in A\) 且 \(A\) 以 \(1\) 为上界（\(x^n&lt;\alpha\le 1\) 推出 \(x&lt;1\)）. 由确界原理, \(A\) 有上确界 \(\gamma&gt;0\).</p>
<p><b>排除 \(\gamma^n&lt;\alpha\)</b>：由二项式展开, 对 \(0&lt;w&lt;1\),</p>
\[ (\gamma+w)^n=\gamma^n+n\gamma^{n-1}w+\binom n2\gamma^{n-2}w^2+\cdots\ \le\ \gamma^n+w\,n(\gamma+1)^{n-1}, \]
<p>其中用了 \(w^k\le w\ (k\ge 1)\) 与二项式各项的粗估计. 令 \(w_0=\dfrac{\alpha-\gamma^n}{2\,n(\gamma+1)^{n-1}}&gt;0\), 取 \(w=\min\{w_0,\frac12\}\), 则 \(0&lt;w&lt;1\) 且 \((\gamma+w)^n\le\gamma^n+\frac{\alpha-\gamma^n}{2}&lt;\alpha\), 即 \(\gamma+w\in A\), 与 \(\gamma\) 是上界矛盾.</p>
<p><b>排除 \(\gamma^n&gt;\alpha\)</b>：由 Bernoulli 不等式, 对 \(0&lt;u&lt;\gamma\) 有 \((\gamma-u)^n=\gamma^n\left(1-\frac u\gamma\right)^n\ge\gamma^n\left(1-\frac{nu}{\gamma}\right)=\gamma^n-n\gamma^{n-1}u\). 取 \(u=\dfrac{\gamma^n-\alpha}{2\,n\gamma^{n-1}}\), 则 \(0&lt;u&lt;\gamma\)（因 \(u&lt;\dfrac{\gamma^n}{2n\gamma^{n-1}}=\dfrac{\gamma}{2n}&lt;\gamma\)）且</p>
\[ (\gamma-u)^n\ge\gamma^n-n\gamma^{n-1}u=\gamma^n-\frac{\gamma^n-\alpha}{2}&gt;\alpha, \]
<p>故对任意 \(x\in A\) 有 \(x^n&lt;\alpha&lt;(\gamma-u)^n\), 由作业 5(a) 得 \(x&lt;\gamma-u\), 即 \(\gamma-u\) 是比 \(\gamma\) 更小的上界, 与 \(\gamma\) 是上确界矛盾.</p>
<p>综上 \(\gamma^n=\alpha\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`例 1.1.2 的推广：扰动量 \(w,u\) 的分母换成二项式展开的主项 \(n(\gamma+1)^{n-1}\) 与 \(n\gamma^{n-1}\)；「偏小」方向用上界估计，「偏大」方向用 Bernoulli 不等式的下界估计.`,
  ],
  techniques: ['tech-supinf', 'tech-contradiction', 'tech-bernoulli'],
  star: true,
  starWhy: '把例 1.1.2 的两步法从 n=2 推广到任意 n，训练二项式展开与 Bernoulli 不等式作为扰动估计工具。',
  uses: ['T1.1.1', 'E1.1.2'],
  links: { uses: ['T1.1.1', 'E1.1.2', 'H1.1.5'], related: [], problems: [] },
},

{ id: 'H1.1.5', kind: 'hw', section: 's1.1', order: 150,
  label: '作业 1.1 · 题 5', title: '幂与根式的保序性', source: '讲义 p.6 作业 5',
  problem: String.raw`<p>给定正实数 \(x,y\) 以及 \(n\in\mathbb{N}\).</p>
<p>(a) 试证明 \(x&lt;y\) 当且仅当 \(x^n&lt;y^n\).</p>
<p>(b) 试证明 \(x&lt;y\) 当且仅当 \(x^{1/n}&lt;y^{1/n}\).</p>`,
  solution: String.raw`<p>(a) 「⇒」：由实数序与乘法的相容性（\(0&lt;x\le y\) 且 \(y&gt;0\) 时 \(x\cdot x\le y\cdot x&lt;y\cdot y\) 逐次递推）可得 \(x^n\le y^n\); 当 \(x&lt;y\) 时逐次使用严格不等式得 \(x^n&lt;y^n\). 「⇐」：逆否命题——若 \(x\ge y\) 则由已证方向得 \(x^n\ge y^n\), 故 \(x^n&lt;y^n\) 推出 \(x&lt;y\).</p>
<p>(b) 由作业 4, \(x^{1/n},y^{1/n}\) 存在且为正实数. 在 (a) 中以 \(x^{1/n},y^{1/n}\) 代替 \(x,y\):</p>
\[ x^{1/n}&lt;y^{1/n}\iff\left(x^{1/n}\right)^n&lt;\left(y^{1/n}\right)^n\iff x&lt;y. \qquad\blacksquare \]`,
  solutionSrc: 'own',
  idea: [
    String.raw`(b) 是 (a) 的直接「换元」：把 (a) 用在根式上。这也说明根式运算是保序的.`,
  ],
  techniques: ['tech-var-subst'],
  uses: ['H1.1.4'],
  links: { uses: ['H1.1.4'], related: [], problems: [] },
},

{ id: 'H1.1.6', kind: 'hw', section: 's1.1', order: 160,
  label: '作业 1.1 · 题 6', title: '∛2 与 √2 + √3 是无理数', source: '讲义 p.6 作业 6',
  problem: String.raw`<p>试证明 \(\sqrt[3]{2},\ \sqrt2+\sqrt3\) 均为无理数.</p>`,
  solution: String.raw`<p><b>\(\sqrt[3]{2}\)</b>：反证, 设 \(\sqrt[3]{2}=\frac pq\), \(p,q\) 为互质的自然数. 则 \(p^3=2q^3\), 故 \(2\mid p^3\), 从而 \(2\mid p\). 写 \(p=2p_1\), 代入得 \(8p_1^3=2q^3\), 即 \(q^3=4p_1^3\), 故 \(2\mid q^3\), 从而 \(2\mid q\). 这与 \(p,q\) 互质矛盾.</p>
<p><b>\(\sqrt2+\sqrt3\)</b>：反证, 设 \(r=\sqrt2+\sqrt3\in\mathbb{Q}\). 则 \(r^2=5+2\sqrt6\), 故 \(\sqrt6=\frac{r^2-5}{2}\in\mathbb{Q}\). 但 \(\sqrt6\) 是无理数：若 \(\sqrt6=\frac pq\)（互质）, 则 \(p^2=6q^2\), 故 \(2\mid p^2\) 得 \(2\mid p\); 写 \(p=2p_1\) 得 \(2p_1^2=3q^2\), 故 \(2\mid 3q^2\) 得 \(2\mid q\), 矛盾. 故 \(r\) 不能为有理数. \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`「整除性反证」三板斧：假设既约 → 奇偶（素数）整除分析 → 与互质矛盾；\(\sqrt2+\sqrt3\) 先平方把问题归结为 \(\sqrt6\) 的无理性.`,
  ],
  techniques: ['tech-contradiction'],
  uses: ['E1.1.2'],
  links: { uses: ['E1.1.2'], related: ['H1.1.7'], problems: [] },
},

{ id: 'H1.1.7', kind: 'hw', section: 's1.1', order: 170,
  label: '作业 1.1 · 题 7', title: '算术根：要么是自然数，要么是无理数', source: '讲义 p.6 作业 7',
  problem: String.raw`<p>设 \(n\in\mathbb{N}\). 试证明一个自然数的 \(n\) 次算术根要么是自然数, 要么是无理数.</p>`,
  solution: String.raw`<p>设 \(m\in\mathbb{N}\), \(\gamma=\sqrt[n]{m}\) 由作业 4 存在且为正实数. 反证, 设 \(\gamma=\frac pq\) 为既约分数（\(p,q\) 为自然数）. 则 \(\frac{p^n}{q^n}=m\), 即 \(p^n=mq^n\), 故 \(q^n\mid p^n\). 若 \(q&gt;1\), 取 \(q\) 的一个素因子 \(p_0\), 则 \(p_0\mid q^n\mid p^n\), 故 \(p_0\mid p\)（素数整除 \(n\) 次幂必整除底数）, 从而 \(p_0\mid p\) 与 \(p_0\mid q\) 同时成立, 与 \(p,q\) 互质矛盾. 故 \(q=1\), 即 \(\gamma=p\in\mathbb{N}\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`与题 6 同型：整除分析 + 互质矛盾。结论的重要性：数轴上有理点之外全是无理数，没有「第三类」数.`,
  ],
  techniques: ['tech-contradiction'],
  uses: ['H1.1.4'],
  links: { uses: ['H1.1.4', 'H1.1.6'], related: [], problems: [] },
},

{ id: 'H1.1.8', kind: 'hw', section: 's1.1', order: 180,
  label: '作业 1.1 · 题 8', title: '有理数 ⟺ 有限或无限循环小数', source: '讲义 p.6 作业 8',
  problem: String.raw`<p>试证明 \(x\in\mathbb{R}\) 为有理数当且仅当它可以表示为有限小数或无限循环小数.</p>`,
  solution: String.raw`<p><b>「⇒」</b>：设 \(x=\frac pq\)（\(q&gt;0\)）. 作带余除法逐位展开十进制小数：第 \(k\) 位后的余数 \(r_k\in\{0,1,\dots,q-1\}\). 若某步余数为 \(0\), 则展开终止, 得有限小数; 否则余数只有 \(q-1\) 种可能, 由抽屉原理, 前 \(q\) 个余数中必有两个相同, 设 \(r_i=r_j\ (i&lt;j)\), 则此后余数以周期 \(j-i\) 循环, 得无限循环小数.</p>
<p><b>「⇐」</b>：有限小数显然是有理数. 设无限循环小数从第 \(k+1\) 位起以长度 \(s\) 循环, 记循环块为整数 \(b\)（\(s\) 位）, 则</p>
\[ x=\frac{A}{10^k}+\frac{b}{10^{k+s}}\left(1+\frac1{10^{s}}+\frac1{10^{2s}}+\cdots\right)=\frac{A}{10^k}+\frac{b}{10^{k+s}}\cdot\frac{1}{1-10^{-s}}, \]
<p>其中 \(A\) 为前 \(k\) 位组成的整数, 右边是有理数的四则运算结果, 故 \(x\in\mathbb{Q}\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`两个方向分别用「余数抽屉原理」与「等比级数求和」——这是第一次见到把级数（定义 1.2.2 将正式定义）当工具用.`,
  ],
  techniques: ['tech-geometric'],
  uses: [],
  links: { uses: [], related: ['D1.2.2'], problems: [] },
},

{ id: 'H1.1.9', kind: 'hw', section: 's1.1', order: 190,
  label: '作业 1.1 · 题 9', title: '无理数有无穷多个 1/q² 级逼近 ★', source: '讲义 p.6 作业 9',
  problem: String.raw`<p>设 \(x\) 为一无理数. 试证明存在无穷多个有理数 \(\dfrac pq\), 其中 \(p\in\mathbb{Z}\), \(q\in\mathbb{N}\), 使得</p>
\[ \left|x-\frac pq\right|&lt;\frac{1}{q^2}. \]`,
  solution: String.raw`<p><b>Dirichlet 抽屉原理造一个逼近</b>：给定 \(N\in\mathbb{N}\), 考虑 \(N+1\) 个分数部分 \(\{0\},\{x\},\{2x\},\dots,\{Nx\}\in[0,1)\). 把 \([0,1)\) 等分为 \(N\) 个长 \(\frac1N\) 的小区间, 由抽屉原理存在 \(0\le k_1&lt;k_2\le N\) 使 \(\{k_1x\},\{k_2x\}\) 落入同一小区间, 即</p>
\[ |(k_2-k_1)x-([k_2x]-[k_1x])|&lt;\frac1N. \]
<p>记 \(q=k_2-k_1\in\{1,\dots,N\}\), \(p=[k_2x]-[k_1x]\in\mathbb{Z}\), 则 \(qx-p\neq 0\)（否则 \(x=\frac pq\) 为有理数, 矛盾）, 且</p>
\[ \left|x-\frac pq\right|=\frac{|qx-p|}{q}&lt;\frac{1}{qN}\le\frac{1}{q^2}, \]
<p>其中最后一步用了 \(q\le N\), 即 \(\frac1N\le\frac1q\). 故对每个 \(N\) 都存在满足要求的 \(\frac pq\).</p>
<p><b>无穷多个</b>：反证, 设满足要求的既约分数只有有限个, 记为 \(S\). 因 \(x\) 是无理数, 对每个 \(\frac pq\in S\) 有 \(|qx-p|&gt;0\), 故 \(\delta=\min_{\frac pq\in S}|qx-p|&gt;0\). 取 \(N&gt;\frac1{\delta}\), 由上面的构造得新的 \(\frac pq\)（可能属于 \(S\)）满足 \(|qx-p|&lt;\frac1N&lt;\delta\), 由 \(\delta\) 的取法它 \(\notin S\) 且仍满足不等式——矛盾. 故这样的有理数有无穷多个. \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`「抽屉原理 + 误差 1/N → 1/q²」是丢番图逼近的起点；无穷性用「取 δ 为有限解集的最小误差，再造更小的误差」这一压缩论证.`,
  ],
  techniques: ['tech-dense', 'tech-contradiction'],
  star: true,
  starWhy: '抽屉原理造逼近 + 压缩法证无穷多，是定义 1.1.3（最佳逼近）背后的经典技巧，连分数逼近的雏形。',
  uses: ['D1.1.3'],
  links: { uses: ['D1.1.3'], related: ['H1.1.1'], problems: [] },
},

{ id: 'B1.1.1', kind: 'bex', section: 's1.1', order: 300,
  label: '教材命题 1.3.1', title: 'Bernoulli 不等式：因式分解证法 ★', source: '《习题课讲义》p.20', sourcePages: [20], sourceBook: 'workbook',
  problem: String.raw`<p>设 \(h&gt;-1\), \(n\in\mathbb{N}_+\), 则成立不等式 \((1+h)^n\ge1+nh\), 其中当 \(n&gt;1\) 时等号成立的充分必要条件是 \(h=0\).</p>`,
  solution: String.raw`<p>证 由于 \(n=1\) 或 \(h=0\) 时不等式明显成立（且其中均成立等号），以下只需讨论 \(n&gt;1\) 和 \(h\ne0\) 的情况。</p><p>将 \((1+h)^n-1\) 作因式分解，就可以得到</p>\[(1+h)^n-1=h\left[1+(1+h)+(1+h)^2+\cdots+(1+h)^{n-1}\right].\tag{1.1}\]<p>当 \(h&gt;0\) 时，在右边方括号内从第二项起都大于 1，因此就有 \((1+h)^n-1&gt;nh\)。</p><p>在 \(-1&lt;h&lt;0\) 时在（1.1）右边方括号中从第二项起都小于 1，因此方括号中表达式之和小于 \(n\)。由于 \(h&lt;0\)，因此又得到 \((1+h)^n-1&gt;nh\)。 \(\square\)</p>`,
  solutionSrc: 'textbook',
  idea: [String.raw`不用归纳法，而把 \(a^n-1\) 因式分解；对 \(h\) 的正负分别估计括号中的和，负值情形还要注意乘以 \(h\) 后不等号反向。`],
  techniques: ['tech-bernoulli', 'tech-var-subst'], star: true,
  starWhy: '同一因式分解同时处理正负参数并给出等号条件，是 Bernoulli 不等式简洁且可迁移的证明。',
  uses: ['H1.1.4'],
  links: { uses: ['H1.1.4', 'E1.2.1', 'E1.2.2'], related: [], problems: [] },
},
]);
