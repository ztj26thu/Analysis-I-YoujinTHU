/* =============== 1.4 数列极限概念的推广（讲义 p.14–15） =============== */
/* 严谨表述与证明均逐字照录讲义《数学分析-I》第一章 §1.4。 */

SF.node([

{ id: 'D1.4.1', kind: 'def', section: 's1.4', order: 10,
  label: '定义 1.4.1', title: '趋于正、负无穷大与无穷大', source: '讲义 p.14',
  body: String.raw`<p>给定数列 \(\{a_n\}\). 如果对任意给定的 \(A&gt;0\), 存在 \(N\in\mathbb{N}\) 使得当 \(n&gt;N\) 时总有 \(a_n&gt;A\), 则称 \(\{a_n\}\) <b>趋于正无穷大</b>, 记为 \(\lim\limits_{n\to\infty}a_n=+\infty\).</p>
<p>我们可类似地定义数列 \(\{a_n\}\) 趋于负无穷大, 即 \(\lim\limits_{n\to\infty}a_n=-\infty\) 的概念. 注意, 对趋于正 (或负) 无穷大的数列, 我们仍称其为<b>发散的</b>. 如果 \(\lim\limits_{n\to\infty}|a_n|=+\infty\), 则称 \(\{a_n\}\) <b>趋于无穷大</b>, 记为 \(\lim\limits_{n\to\infty}a_n=\infty\).</p>`,
  idea: [
    String.raw`把 ε–N 中的「ε 变小」换成「A 变大」，就得到无穷大量的定义。注意术语：趋于无穷大的数列仍是发散数列（没有实数极限）。`,
  ],
  links: { prereq: ['D1.2.1'], related: ['P1.4.1'], problems: ['H1.4.1', 'E1.4.1'] },
},

{ id: 'P1.4.1', kind: 'prop', section: 's1.4', order: 20,
  label: '命题 1.4.1', title: '无穷大量的三条运算法则', source: '讲义 p.14',
  body: String.raw`<p>给定数列 \(\{a_n\}\) 以及 \(\{b_n\}\).</p>
<p>1) 如果 \(\lim\limits_{n\to\infty}a_n=\infty\) 且 \(a_n\neq0\), 则 \(\lim\limits_{n\to\infty}1/a_n=0\).</p>
<p>2) 如果 \(\lim\limits_{n\to\infty}a_n=0\) 且 \(a_n\neq0\), 则 \(\lim\limits_{n\to\infty}1/a_n=\infty\).</p>
<p>3) 如果 \(\lim\limits_{n\to\infty}a_n=+\infty\) 且 \(\lim\limits_{n\to\infty}b_n=b&gt;0\), 则 \(\lim\limits_{n\to\infty}a_nb_n=+\infty\).</p>`,
  proof: String.raw`<p>证明（本游戏补注）. 1) 对任意 \(\varepsilon&gt;0\), 取 \(A=\frac1\varepsilon\), 存在 \(N\) 使 \(n&gt;N\) 时 \(|a_n|&gt;A=\frac1\varepsilon\), 故 \(\left|\frac1{a_n}\right|&lt;\varepsilon\).</p>
<p>2) 对任意 \(A&gt;0\), 取 \(\varepsilon=\frac1A\), 存在 \(N\) 使 \(n&gt;N\) 时 \(0&lt;|a_n|&lt;\varepsilon=\frac1A\), 故 \(\left|\frac1{a_n}\right|&gt;A\).</p>
<p>3) 对任意 \(A&gt;0\): 先取 \(N_1\) 使 \(n&gt;N_1\) 时 \(b_n&gt;\frac b2&gt;0\); 再取 \(N_2\) 使 \(n&gt;N_2\) 时 \(a_n&gt;\frac{2A}{b}\). 则 \(n&gt;\max\{N_1,N_2\}\) 时 \(a_nb_n&gt;\frac{2A}{b}\cdot\frac b2=A\). \(\blacksquare\)</p>`,
  proofSrc: 'own',
  idea: [
    String.raw`1) 与 2) 互为逆否——「无穷大与无穷小互为倒数」；3) 的证明把「A 的预算」分摊给两个因子（一半给 b 的下界、一半给 aₙ）。`,
  ],
  techniques: ['tech-to-zero'],
  uses: ['D1.4.1', 'D1.2.1'],
  links: { uses: ['D1.4.1', 'D1.2.1'], related: ['E1.4.1'], problems: ['H1.4.1'] },
},

{ id: 'E1.4.1', kind: 'ex', section: 's1.4', order: 30,
  label: '例 1.4.1', title: '(n³+2n−5)/(n+1) → +∞', source: '讲义 p.14',
  problem: String.raw`<p>利用上述命题的性质 (3) 我们有</p>
\[ \lim_{n\to\infty}\frac{n^3+2n-5}{n+1}=\lim_{n\to\infty}n^2\cdot\frac{1+2/n^2-5/n^3}{1+1/n}=+\infty. \]`,
  solution: String.raw`<p>分解: \(\dfrac{n^3+2n-5}{n+1}=n^2\cdot\dfrac{1+2/n^2-5/n^3}{1+1/n}\). 第二个因子 \(\to\frac{1+0-0}{1+0}=1&gt;0\)（四则运算法则, 定理 1.3.3）, 而 \(n^2\to+\infty\), 由命题 1.4.1 之 3) 得乘积 \(\to+\infty\).</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`处理 \(\frac\infty\infty\) 型未定式：提取最高阶项 \(n^2\)，把剩余部分化为极限 1 的因子，再用无穷大量的运算法则.`,
  ],
  techniques: ['tech-to-zero'],
  uses: ['P1.4.1', 'T1.3.3'],
  links: { uses: ['P1.4.1', 'T1.3.3'], related: [], problems: ['H1.4.1'] },
},

/* ---------- 作业 §1.4（讲义 p.14） ---------- */

{ id: 'H1.4.1', kind: 'hw', section: 's1.4', order: 110,
  label: '作业 1.4 · 题 1', title: '用定义证明三个 +∞ 极限', source: '讲义 p.14 作业 1',
  problem: String.raw`<p>试证明</p>
<p>(1) \(\lim\limits_{n\to\infty}\left(n^8-6n^7+2\right)=+\infty\);</p>
<p>(2) \(\lim\limits_{n\to\infty}\left(\dfrac{1}{\sqrt{n+1}}+\dfrac{1}{\sqrt{n+2}}+\cdots+\dfrac{1}{\sqrt{n+n}}\right)=+\infty\);</p>
<p>(3) \(\lim\limits_{n\to\infty}\left(1+\dfrac12+\cdots+\dfrac1n\right)=+\infty\).</p>`,
  solution: String.raw`<p>(1) 当 \(n\ge12\) 时 \(n-6\ge\frac n2\), 故 \(n^8-6n^7+2=n^7(n-6)+2\ge\frac{n^8}{2}+2&gt;\frac{n^8}{2}\). 对任意 \(A&gt;0\), 取 \(N=\max\{12,\left[(2A)^{1/8}\right]+1\}\), 则 \(n&gt;N\) 时 \(n^8-6n^7+2&gt;\frac{n^8}{2}&gt;A\).</p>
<p>(2) 每项 \(\dfrac{1}{\sqrt{n+k}}\ge\dfrac{1}{\sqrt{2n}}\ (1\le k\le n)\), 故 \(n\) 项之和 \(\ge\dfrac{n}{\sqrt{2n}}=\sqrt{\dfrac n2}\). 对任意 \(A&gt;0\), 取 \(N=\left[2A^2\right]+1\), 则 \(n&gt;N\) 时和 \(&gt;A\).</p>
<p>(3) 调和级数发散的「对分块」论证：记 \(H_n=1+\frac12+\cdots+\frac1n\). 对任意 \(m\), \(H_{2m}-H_m=\sum\limits_{k=m+1}^{2m}\frac1k\ge m\cdot\frac{1}{2m}=\frac12\). 于是 \(H_{2^j}\ge H_1+\frac j2=1+\frac j2\). 对任意 \(A&gt;0\), 取 \(j\) 使 \(1+\frac j2&gt;A\), 令 \(N=2^j\), 则 \(n&gt;N\) 时 \(H_n\ge H_{2^j}&gt;A\). 故 \(H_n\to+\infty\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`(3) 的「倍增分块」是调和级数发散的标准初等证明——每翻一倍指标，和至少增加 ½。它与 Cauchy 准则的逆用（§1.7）呼应.`,
  ],
  techniques: ['tech-amp', 'tech-cauchy-neg'],
  uses: ['D1.4.1'],
  links: { uses: ['D1.4.1', 'D1.2.1'], related: [], problems: [] },
},
]);
