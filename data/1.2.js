/* =============== 1.2 数列及其敛散性（讲义 p.6–9） =============== */
/* 严谨表述与证明均逐字照录讲义《数学分析-I》第一章 §1.2。 */

SF.node([

{ id: 'D1.2.1', kind: 'def', section: 's1.2', order: 10,
  label: '定义 1.2.1', title: '数列极限的 ε–N 定义', source: '讲义 p.6–7',
  body: String.raw`<p class="note">数列是指实数序列, 它们由从自然数集 \(\mathbb{N}\) 到实数集 \(\mathbb{R}\) 的映射给出. 给定一个映射 \(f:\mathbb{N}\to\mathbb{R},\ n\mapsto f(n):=a_n\), 我们就有一个数列 \(a_1,a_2,\dots,a_n,\dots\), 一般地我们记这样一个数列为 \(\{a_n\}\), 其中 \(a_n\) 称为这一数列的<b>通项</b>.</p>
<p>给定数列 \(\{a_n\}\), 我们称 \(a\in\mathbb{R}\) 为此数列的<b>极限</b>, 如果对任意给定的 \(\varepsilon&gt;0\), 存在 \(N\in\mathbb{N}\), 使得当 \(n&gt;N\) 时总有 \(|a_n-a|&lt;\varepsilon\). 此时我们记</p>
\[ \lim_{n\to\infty}a_n=a\quad\text{或}\quad a_n\to a\ (n\to\infty). \]
<p>我们也称数列 \(\{a_n\}\) 为<b>收敛数列</b>, 并称其收敛于 \(a\). 反之, 如果 \(\{a_n\}\) 不收敛于任何实数, 则称 \(\{a_n\}\) 为<b>发散数列</b>.</p>
<p class="note">虽然古希腊数学家在利用穷竭法求物体的表面积和体积时就已经用到了数列的极限, 但数列极限的上述严格定义到了 19 世纪才由 Bolzano 以及 Weierstrass 给出.</p>`,
  idea: [
    String.raw`ε–N 定义是一个「∀–∃–∀」结构：对任意 \(\varepsilon&gt;0\)（无论多小），存在 \(N\)（可与 \(\varepsilon\) 有关），使得对所有 \(n&gt;N\) 都成立。几何意义：落在 \(a\) 的任何 ε-邻域之外至多只有有限项。`,
  ],
  links: { prereq: ['D1.1.1'], related: ['D1.2.2', 'T1.3.1', 'T1.3.3', 'T1.3.4'], problems: ['E1.2.1', 'E1.2.2', 'E1.2.3', 'H1.2.1', 'H1.2.2', 'H1.2.5'] },
},

{ id: 'E1.2.1', kind: 'ex', section: 's1.2', order: 20,
  label: '例 1.2.1', title: '用定义证明三个极限', source: '讲义 p.7',
  problem: String.raw`<p>试证明</p>
\[ (1)\ \lim_{n\to\infty}\frac1n=0;\qquad (2)\ \lim_{n\to\infty}\frac{n^2}{2n^2+1}=\frac12;\qquad (3)\ \lim_{n\to\infty}\frac{1}{q^n}=0,\ |q|&gt;1. \]`,
  solution: String.raw`<p>证明: (1) 对任意给定的 \(\varepsilon&gt;0\), 我们取 \(N=[1/\varepsilon]\), 则易知当 \(n&gt;N\) 时成立 \(|1/n-0|&lt;\varepsilon\), 因此有 \(\lim\limits_{n\to\infty}1/n=0\).</p>
<p>(2) 对任意给定的 \(\varepsilon&gt;0\), 我们取 \(N=[1/\varepsilon]\), 则当 \(n&gt;N\) 时成立</p>
\[ \left|\frac{n^2}{2n^2+1}-\frac12\right|=\frac{1}{2(2n^2+1)}&lt;\frac1n&lt;\varepsilon, \]
<p>因此所证结论成立.</p>
<p>(3) 不妨设 \(q&gt;1\), 记 \(q=1+\alpha\), 则 \(\alpha&gt;0\). 由于</p>
\[ \left|\frac{1}{q^n}-0\right|=\frac{1}{(1+\alpha)^n}=\frac{1}{1+n\alpha+\cdots+\alpha^n}&lt;\frac{1}{n\alpha}, \]
<p>因此对任意给定的 \(\varepsilon&gt;0\), 只要取 \(N=[1/(\alpha\varepsilon)]\), 则当 \(n&gt;N\) 时, 就有 \(\left|\frac{1}{q^n}-0\right|&lt;\varepsilon\), 由此得到所证结论.</p>`,
  solutionSrc: 'textbook',
  idea: [
    String.raw`三问是 ε–N 证明的三个基本型：直接反解（1）；先放大再反解（2）；用二项式展开放大（3）——分母只保留一次项 \(n\alpha\)，这正是「适当放大法」.`,
  ],
  techniques: ['tech-epsN', 'tech-amp', 'tech-bernoulli'],
  uses: ['D1.2.1'],
  links: { uses: ['D1.2.1'], related: [], problems: ['H1.2.1'] },
},

{ id: 'E1.2.2', kind: 'ex', section: 's1.2', order: 30,
  label: '例 1.2.2', title: 'n^(1/n) → 1：反解不等式定 N ★', source: '讲义 p.7',
  problem: String.raw`<p>试证明 \(\lim\limits_{n\to\infty}n^{1/n}=1\).</p>`,
  solution: String.raw`<p>证明: 对任意给定的 \(\varepsilon&gt;0\), 我们只要找到 \(N\in\mathbb{N}\) 使得当 \(n&gt;N\) 时成立</p>
\[ 0&lt;n^{1/n}-1&lt;\varepsilon. \tag{1.2.1} \]
<p>而此条件等价于 \(n^{1/n}&lt;1+\varepsilon\), 也即 \(n&lt;(1+\varepsilon)^n\). 我们可以将其进一步改写为 \(\frac{n}{(1+\varepsilon)^n}&lt;1\). 由于</p>
\[ \frac{n}{(1+\varepsilon)^n}&lt;\frac{n}{\binom n2\varepsilon^2}=\frac{2}{(n-1)\varepsilon^2}, \]
<p>故只要取 \(N=1+\left[\frac{2}{\varepsilon^2}\right]\), 那么当 \(n&gt;N\) 时不等式 (1.2.1) 总成立, 因此所证结论成立.</p>`,
  solutionSrc: 'textbook',
  idea: [
    String.raw`技巧：不直接估计 \(n^{1/n}-1\)，而是把目标不等式「等价变形」成容易解的形式 \(n&lt;(1+\varepsilon)^n\)，再用二项式展开的下界（只保留 \(k=2\) 项）反解出 \(N\).`,
    String.raw`这里 \(\binom n2\varepsilon^2\) 的出现是因为 \((1+\varepsilon)^n\ge\binom n2\varepsilon^2\)（其余项非负），这与例 1.2.1(3) 中保留 \(n\alpha\) 项是同一个手法.`,
  ],
  techniques: ['tech-epsN', 'tech-amp', 'tech-bernoulli'],
  star: true,
  starWhy: '示范「等价变形 + 二项式放缩反解 N」：n^{1/n}→1 的 ε–N 证明是放大法最漂亮的入门例子，结论本身也是例 1.3.3、例 1.3.4 的基石。',
  uses: ['D1.2.1'],
  links: { uses: ['D1.2.1'], related: ['E1.3.3', 'E1.3.4', 'E1.3.6'], problems: [] },
},

{ id: 'E1.2.3', kind: 'ex', section: 's1.2', order: 40,
  label: '例 1.2.3', title: '{(−1)ⁿ} 发散：定义的否定', source: '讲义 p.8',
  problem: String.raw`<p>试证明数列 \(\{(-1)^n\}\) 是发散的.</p>`,
  solution: String.raw`<p>证明: 设 \(a\ge 0\). 则对任意给定的 \(0&lt;\varepsilon&lt;1\), 不论 \(n\in\mathbb{N}\) 有多大, 我们总有 \(\left|(-1)^{2n+1}-a\right|=1+a&gt;\varepsilon\). 故此数列不收敛于 \(a\). 同理它不收敛于任何的负数, 因此所证结论成立.</p>
<p class="note">我们可以这样表述 \(a\in\mathbb{R}\) 不是数列 \(\{a_n\}\) 的极限的充要条件: 如果存在 \(\varepsilon&gt;0\), 使得对任意给定的 \(N\in\mathbb{N}\), 存在 \(n&gt;N\) 满足不等式 \(|a_n-a|\ge\varepsilon\).</p>`,
  solutionSrc: 'textbook',
  idea: [
    String.raw`「不收敛于 a」的否定式：∃ε₀>0, ∀N, ∃n>N 使 |aₙ−a|≥ε₀。这里取奇数项（恒为 −1）与 \(\varepsilon_0=1\) 实现否定；对每个候选 a 分别处理.`,
  ],
  techniques: ['tech-negation'],
  uses: ['D1.2.1'],
  links: { uses: ['D1.2.1'], related: ['H1.2.5'], problems: [] },
},

{ id: 'E1.2.4', kind: 'ex', section: 's1.2', order: 50,
  label: '例 1.2.4', title: '芝诺的悖论：无穷段时间之和', source: '讲义 p.8',
  problem: String.raw`<p>(芝诺的悖论). 阿基里斯和乌龟在时刻 \(t_0\) 分别从相距 \(\ell\) 的 \(A\) 点和 \(B\) 点出发, 沿着 \(AB\) 方向赛跑, 阿基里斯的速度 \(v_1\) 远大于乌龟的速度 \(v_2\). 当阿基里斯到达 \(B\) 点时, 乌龟已经前进了一段距离, 到达了前方的 \(C\) 点. 当阿基里斯追到 \(C\) 点时, 乌龟又前进了一段距离, 到达了前方的 \(D\) 点; 如此不断重复. 芝诺 (Zeno, 约公元前 5 世纪古希腊哲学家) 由此提出悖论: 阿基里斯似乎永远无法追上乌龟.</p>`,
  solution: String.raw`<p>实际上, 整个追赶过程所用的时间可以表示为</p>
\[ \Delta t=\frac{\ell}{v_1}+\frac{\ell}{v_1}\cdot\frac{v_2}{v_1}+\frac{\ell}{v_1}\cdot\left(\frac{v_2}{v_1}\right)^2+\cdots, \]
<p>这是无穷多段时间的和, 该求和过程其实是一个极限过程. 令</p>
\[ a_n=\frac{\ell}{v_1}\cdot\left(\frac{v_2}{v_1}\right)^{n-1},\qquad S_n=\sum_{k=1}^{n}a_k=\frac{\ell}{v_1-v_2}\left(1-\left(\frac{v_2}{v_1}\right)^n\right),\ n\ge1, \]
<p>那么求上述无穷多段时间的和的过程可以理解为求数列 \(\{S_n\}\) 的极限. 由于</p>
\[ \lim_{n\to\infty}S_n=\frac{\ell}{v_1-v_2}, \]
<p>因此阿基里斯在时刻 \(t=t_0+\frac{\ell}{v_1-v_2}\) 就追上了乌龟, 这当然是正确的: 在时间段 \([t_0,t]\) 内阿基里斯和乌龟跑过的距离分别为</p>
\[ (t-t_0)v_1=\ell+\frac{\ell v_2}{v_1-v_2},\qquad (t-t_0)v_2=\frac{\ell v_2}{v_1-v_2}, \]
<p>此时阿基里斯恰好比乌龟多跑了初始距离 \(\ell\), 从而成功追上. 芝诺悖论的产生, 是由于他将一个有限的时间段分割成了无穷多个小区间, 并错误地认为无穷多个时间段之和必为无穷, 混淆了过程的无限步骤与总时间的无限长度.</p>`,
  solutionSrc: 'textbook',
  idea: [
    String.raw`无穷多个正数之和可以有限——关键在于通项按等比衰减（\(|q|&lt;1\) 时等比级数求和）。部分和数列 \(\{S_n\}\) 单调递增有上界 \(\frac{\ell}{v_1-v_2}\).`,
  ],
  techniques: ['tech-geometric', 'tech-series'],
  uses: ['D1.2.1'],
  links: { uses: ['D1.2.1'], related: ['D1.2.2'], problems: ['H1.2.1'] },
},

{ id: 'D1.2.2', kind: 'def', section: 's1.2', order: 60,
  label: '定义 1.2.2', title: '无穷级数与部分和', source: '讲义 p.8',
  body: String.raw`<p class="note">上述例子中出现的形式和 \(a_1+a_2+\cdots\) 称为一个无穷级数或简称其为级数, 通常记之为 \(\sum\limits_{n=1}^{\infty}a_n\), 而 \(S_n=\sum\limits_{k=1}^{n}a_k\) 称为此级数的第 \(n\) 个部分和.</p>
<p>一般地, 我们有如下定义.</p>
<p>我们将一个由数列 \(\{a_n\}\) 定义的形式和 \(\sum\limits_{n=1}^{\infty}a_n\) 称为一个<b>无穷级数</b>. 称该无穷级数是<b>收敛的</b>, 如果它的部分和 \(S_n=\sum\limits_{k=1}^{n}a_k\) 给出的数列 \(\{S_n\}\) 是收敛的. 如果 \(\lim\limits_{n\to\infty}S_n=S\), 则称该无穷级数的和为 \(S\), 并记作</p>
\[ \sum_{n=1}^{\infty}a_n=S. \]`,
  idea: [
    String.raw`级数收敛 = 部分和数列收敛：数列极限的全部工具（四则运算、夹挤、单调有界、Cauchy 准则）都可以搬到级数上.`,
  ],
  links: { prereq: ['D1.2.1'], related: [], problems: ['E1.2.4', 'H1.2.1'] },
},

/* ---------- 作业 §1.2（讲义 p.9） ---------- */

{ id: 'H1.2.1', kind: 'hw', section: 's1.2', order: 110,
  label: '作业 1.2 · 题 1', title: '用定义证明六个极限', source: '讲义 p.9 作业 1',
  problem: String.raw`<p>试利用数列极限的定义证明如下结论:</p>
<p>(a) \(\lim\limits_{n\to\infty}\left(\sqrt{n+1}-\sqrt n\right)=0\);&nbsp;&nbsp;&nbsp;(b) \(\lim\limits_{n\to\infty}\dfrac{n!}{n^n}=0\);&nbsp;&nbsp;&nbsp;(c) \(\lim\limits_{n\to\infty}\dfrac{n^2}{2^n}=0\);</p>
<p>(d) \(\lim\limits_{n\to\infty}\dfrac{1+2+\cdots+n}{n^2}=\dfrac12\);&nbsp;&nbsp;&nbsp;(e) \(\lim\limits_{n\to\infty}\dfrac{3^n}{n!}=0\);&nbsp;&nbsp;&nbsp;(f) \(\sum\limits_{n=1}^{\infty}\dfrac{1}{n(n+1)}=1\).</p>`,
  solution: String.raw`<p>(a) 有理化: \(0&lt;\sqrt{n+1}-\sqrt n=\dfrac{1}{\sqrt{n+1}+\sqrt n}&lt;\dfrac{1}{2\sqrt n}&lt;\dfrac1{\sqrt n}\). 对任意 \(\varepsilon&gt;0\) 取 \(N=\left[\frac{1}{\varepsilon^2}\right]\), 则 \(n&gt;N\) 时 \(\left|\sqrt{n+1}-\sqrt n-0\right|&lt;\varepsilon\).</p>
<p>(b) \(0&lt;\dfrac{n!}{n^n}=\dfrac1n\cdot\dfrac2n\cdots\dfrac nn\le\dfrac1n\). 取 \(N=\left[\frac1\varepsilon\right]\) 即可.</p>
<p>(c) 该极限为 \(0\). 由二项式展开, 当 \(n\ge3\) 时 \(2^n=(1+1)^n\ge\binom n3=\dfrac{n(n-1)(n-2)}{6}\); 当 \(n\ge4\) 时进一步有 \(\binom n3\ge\dfrac{n}{6}\cdot\dfrac n2\cdot\dfrac n2=\dfrac{n^3}{24}\). 故 \(\dfrac{n^2}{2^n}\le\dfrac{24}{n}\). 取 \(N=\max\{4,\left[\frac{24}{\varepsilon}\right]\}\) 即得 \(\left|\frac{n^2}{2^n}-0\right|&lt;\varepsilon\).</p>
<p>(d) \(\left|\dfrac{1+2+\cdots+n}{n^2}-\dfrac12\right|=\left|\dfrac{n(n+1)}{2n^2}-\dfrac12\right|=\dfrac{1}{2n}\). 取 \(N=\left[\frac{1}{2\varepsilon}\right]\) 即可.</p>
<p>(e) \(0&lt;\dfrac{3^n}{n!}=\dfrac31\cdot\dfrac32\cdot\underbrace{\dfrac34\cdot\dfrac35\cdots\dfrac3n}_{n-3\ \text{个}}\le\dfrac92\left(\dfrac34\right)^{n-3}\), 其中用了每个 \(\frac{3}{k}\le\frac34\ (k\ge4)\). 又由 Bernoulli 不等式 \(\left(\frac43\right)^{n-3}\ge1+\frac{n-3}{3}&gt;\frac{n-3}{3}\), 故 \(\left(\frac34\right)^{n-3}&lt;\frac{3}{n-3}\). 于是 \(\frac{3^n}{n!}&lt;\frac{27}{2(n-3)}\). 取 \(N=\left[\frac{27}{2\varepsilon}\right]+3\) 即可.</p>
<p>(f) 裂项: \(\dfrac{1}{k(k+1)}=\dfrac1k-\dfrac{1}{k+1}\), 故部分和 \(S_n=\sum\limits_{k=1}^n\left(\dfrac1k-\dfrac{1}{k+1}\right)=1-\dfrac{1}{n+1}\). 于是 \(\left|S_n-1\right|=\dfrac{1}{n+1}\). 取 \(N=\left[\frac1\varepsilon\right]\) 即得 \(n&gt;N\) 时 \(|S_n-1|&lt;\varepsilon\), 故 \(\sum\limits_{n=1}^{\infty}\frac{1}{n(n+1)}=1\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`六个小题覆盖 ε–N 证明的常用武器：有理化 (a)、逐项放缩成 1/n (b)、二项式下界放缩 (c)、直接算 (d)、几何衰减控制 (e)、裂项求和 (f).`,
  ],
  techniques: ['tech-epsN', 'tech-amp', 'tech-bernoulli', 'tech-telescope', 'tech-geometric'],
  uses: ['D1.2.1', 'D1.2.2'],
  links: { uses: ['D1.2.1', 'D1.2.2', 'E1.2.1', 'E1.2.2'], related: [], problems: [] },
},

{ id: 'H1.2.2', kind: 'hw', section: 's1.2', order: 120,
  label: '作业 1.2 · 题 2', title: '|aₙ| → |a| 与逆命题的反例', source: '讲义 p.9 作业 2',
  problem: String.raw`<p>设 \(\lim\limits_{n\to\infty}a_n=a\), 求证 \(\lim\limits_{n\to\infty}|a_n|=|a|\). 举例说明这个命题的逆命题不成立.</p>`,
  solution: String.raw`<p>由绝对值的三角不等式, \(\left||a_n|-|a|\right|\le|a_n-a|\). 对任意给定的 \(\varepsilon&gt;0\), 由 \(\lim a_n=a\) 存在 \(N\in\mathbb{N}\) 使得 \(n&gt;N\) 时 \(|a_n-a|&lt;\varepsilon\), 此时 \(\left||a_n|-|a|\right|\le|a_n-a|&lt;\varepsilon\), 故 \(\lim|a_n|=|a|\).</p>
<p>逆命题不成立: 取 \(a_n=(-1)^n\), 则 \(|a_n|=1\to1\), 但 \(\{a_n\}\) 发散（例 1.2.3）, 故由 \(|a_n|\to1\) 推不出 \(a_n\to1\) 或 \(a_n\to-1\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [String.raw`三角不等式 \(\big||x|-|y|\big|\le|x-y|\) 是处理绝对值的标准起手式；反例选 \((-1)^n\).`],
  techniques: ['tech-negation'],
  uses: ['D1.2.1', 'E1.2.3'],
  links: { uses: ['D1.2.1', 'E1.2.3'], related: [], problems: [] },
},

{ id: 'H1.2.3', kind: 'hw', section: 's1.2', order: 130,
  label: '作业 1.2 · 题 3', title: '无穷小 × 有界 = 无穷小', source: '讲义 p.9 作业 3',
  problem: String.raw`<p>设数列 \(\{a_n\}\) 收敛于 \(0\), 数列 \(\{b_n\}\) 有界, 即存在常数 \(M&gt;0\) 使得 \(|b_n|\le M\) 对任意 \(n\in\mathbb{N}\) 成立. 试证明 \(\lim\limits_{n\to\infty}a_nb_n=0\).</p>`,
  solution: String.raw`<p>对任意给定的 \(\varepsilon&gt;0\). 由 \(\lim a_n=0\), 存在 \(N\in\mathbb{N}\) 使得当 \(n&gt;N\) 时 \(|a_n|&lt;\frac{\varepsilon}{M}\). 于是当 \(n&gt;N\) 时</p>
\[ |a_nb_n-0|\le M|a_n|&lt;M\cdot\frac{\varepsilon}{M}=\varepsilon. \]
<p>故 \(\lim\limits_{n\to\infty}a_nb_n=0\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`把「不听话的因子」\(b_n\) 换成它的界 \(M\)——有界量乘无穷小仍是无穷小，这是处理振荡因子的万能钥匙（比较例 1.5.2、例 1.6.x 中的用法）.`,
  ],
  techniques: ['tech-bounded-times'],
  uses: ['D1.2.1', 'D1.3.1'],
  links: { uses: ['D1.2.1', 'D1.3.1'], related: [], problems: [] },
},

{ id: 'H1.2.4', kind: 'hw', section: 's1.2', order: 140,
  label: '作业 1.2 · 题 4', title: 'k 次根的连续取极限', source: '讲义 p.9 作业 4',
  problem: String.raw`<p>设数列 \(\{a_n\}\) 收敛于 \(a\) 并且其通项 \(a_n\) 非负, 试证对任意给定的自然数 \(k\) 成立 \(\lim\limits_{n\to\infty}\sqrt[k]{a_n}=\sqrt[k]{a}\).</p>`,
  solution: String.raw`<p><b>情形 \(a&gt;0\)</b>：由 \(a_n\to a&gt;0\), 存在 \(N_0\) 使得 \(n&gt;N_0\) 时 \(a_n&gt;\frac a2&gt;0\). 对 \(n&gt;N_0\) 用因式分解</p>
\[ \left|\sqrt[k]{a_n}-\sqrt[k]{a}\right|=\frac{|a_n-a|}{\sqrt[k]{a_n^{k-1}}+\sqrt[k]{a_n^{k-2}a}+\cdots+\sqrt[k]{a^{k-1}}}. \]
<p>当 \(n&gt;N_0\) 时分母每项 \(\ge\sqrt[k]{\left(\frac a2\right)^{k-1}}\), 故分母 \(\ge k\sqrt[k]{\left(\frac a2\right)^{k-1}}=:c&gt;0\). 于是 \(\left|\sqrt[k]{a_n}-\sqrt[k]{a}\right|\le\frac{|a_n-a|}{c}\to0\). 对任意 \(\varepsilon&gt;0\), 取 \(N=\max\{N_0,N_1\}\), 其中 \(N_1\) 使 \(n&gt;N_1\) 时 \(|a_n-a|&lt;c\varepsilon\), 则 \(n&gt;N\) 时 \(\left|\sqrt[k]{a_n}-\sqrt[k]{a}\right|&lt;\varepsilon\).</p>
<p><b>情形 \(a=0\)</b>：对任意 \(\varepsilon&gt;0\), 由 \(a_n\to0\) 取 \(N\) 使 \(n&gt;N\) 时 \(0\le a_n&lt;\varepsilon^k\), 则 \(\sqrt[k]{a_n}&lt;\varepsilon\). 故 \(\sqrt[k]{a_n}\to0=\sqrt[k]{a}\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`差 \(x^k-y^k\) 的因式分解给出「商式估计」：分母有正下界时，分子的极限自动传给分式。这是把极限通过连续函数（这里是 \(k\) 次根）传递的基本手法.`,
  ],
  techniques: ['tech-amp'],
  uses: ['D1.2.1', 'H1.1.4'],
  links: { uses: ['D1.2.1', 'H1.1.4'], related: [], problems: [] },
},

{ id: 'H1.2.5', kind: 'hw', section: 's1.2', order: 150,
  label: '作业 1.2 · 题 5', title: '{(−1)ⁿ + 2/n} 发散', source: '讲义 p.9 作业 5',
  problem: String.raw`<p>试证明数列 \(\left\{(-1)^n+\frac2n\right\}\) 发散.</p>`,
  solution: String.raw`<p>记 \(a_n=(-1)^n+\frac2n\). 偶子列 \(a_{2n}=1+\frac1n\to1\); 奇子列 \(a_{2n+1}=-1+\frac{2}{2n+1}\to-1\). 两个子列收敛于不同的极限, 故 \(\{a_n\}\) 发散（若 \(a_n\to a\), 则由定理 1.3.2 两个子列都必须收敛于 \(a\), 矛盾）. \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [String.raw`子列判别法：找到极限不同的两个子列即发散。这是 \((-1)^n\) 型数列的标准处理方式.`],
  techniques: ['tech-subseq'],
  uses: ['D1.2.1', 'T1.3.2'],
  links: { uses: ['D1.2.1', 'T1.3.2'], related: ['E1.2.3'], problems: [] },
},

{ id: 'H1.2.6', kind: 'hw', section: 's1.2', order: 160,
  label: '作业 1.2 · 题 6', title: 'max{a₁,…,aₙ}/n → 0 ★', source: '讲义 p.9 作业 6',
  problem: String.raw`<p>设数列 \(\{a_n\}\) 满足条件 \(\lim\limits_{n\to\infty}\dfrac{a_n}{n}=0\), 试证明</p>
\[ \lim_{n\to\infty}\frac{\max\{a_1,a_2,\dots,a_n\}}{n}=0. \]`,
  solution: String.raw`<p>对任意 \(\varepsilon&gt;0\)，取 \(N_1\) 使 \(k&gt;N_1\) 时 \(|a_k|/k&lt;\varepsilon/2\). 令 \(M=\max\{a_1,\ldots,a_{N_1}\}\). 当 \(n&gt;N_1\) 时，尾部每项均满足 \(|a_k|&lt;\varepsilon k/2\le\varepsilon n/2\)，因此尾部最大值也落在 \((-\varepsilon n/2,\varepsilon n/2)\) 内.</p><p>而 \(\max\{a_1,\ldots,a_n\}=\max\{M,\max_{N_1&lt;k\le n}a_k\}\)，且固定数 \(M/n\to0\). 再取 \(N_2\) 使 \(n&gt;N_2\) 时 \(|M|/n&lt;\varepsilon/2\)，则当 \(n&gt;\max\{N_1,N_2\}\) 时</p>\[\left|\frac{\max\{a_1,\ldots,a_n\}}{n}\right|\le\max\left\{\frac{|M|}{n},\frac{\varepsilon}{2}\right\}&lt;\varepsilon.\]<p>故所求极限为 \(0\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`「固定头部 + 控制尾部」：有限多早期项除以趋于无穷的 \(n\) 自动变小，尾部项用条件逐项控制。这与例 1.3.2、例 1.3.4 中「固定 \(N_1\) 再取 \(N_2\)」是同一技巧.`,
  ],
  techniques: ['tech-amp'],
  star: true,
  starWhy: '「早期项冻结、尾部项控制」的两段式估计是极限证明中最高频的技巧之一（例 1.3.2、例 1.3.4、Toeplitz 定理同型）。',
  uses: ['D1.2.1', 'E1.3.2'],
  links: { uses: ['D1.2.1', 'E1.3.2'], related: [], problems: [] },
},
]);
