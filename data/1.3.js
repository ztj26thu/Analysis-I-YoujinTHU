/* =============== 1.3 收敛数列的性质（讲义 p.9–14） =============== */
/* 严谨表述与证明均逐字照录讲义《数学分析-I》第一章 §1.3。 */

SF.node([

{ id: 'D1.3.1', kind: 'def', section: 's1.3', order: 10,
  label: '定义 1.3.1', title: '有界数列', source: '讲义 p.9',
  body: String.raw`<p>我们称数列 \(\{a_n\}\) 是<b>有界的</b>, 如果存在 \(M&gt;0\) 使得对任意 \(n\in\mathbb{N}\) 成立 \(|a_n|\le M\).</p>`,
  links: { prereq: ['D1.2.1'], related: ['T1.3.1'], problems: ['H1.2.3'] },
},

{ id: 'T1.3.1', kind: 'thm', section: 's1.3', order: 20,
  label: '定理 1.3.1', title: '极限的唯一性与收敛数列的有界性', source: '讲义 p.9',
  body: String.raw`<p>(1) 收敛数列的极限是唯一的. (2) 收敛数列必有界.</p>`,
  proof: String.raw`<p>证明. (1) 给定收敛数列 \(\{a_n\}\), 如果存在 \(a\ne b\in\mathbb{R}\) 使得 \(\lim\limits_{n\to\infty}a_n=a\) 以及 \(\lim\limits_{n\to\infty}a_n=b\). 记 \(\varepsilon=\frac12|a-b|\), 则由数列极限的定义可知存在 \(N\in\mathbb{N}\) 使得当 \(n&gt;N\) 时成立</p>
\[ |a_n-a|&lt;\varepsilon,\quad |a_n-b|&lt;\varepsilon. \]
<p>故由三角不等式得到</p>
\[ |a-b|\le|a-a_n|+|a_n-b|&lt;\varepsilon+\varepsilon=2\varepsilon=|a-b|,\quad\forall n&gt;N, \]
<p>由此导致矛盾, 因此收敛数列的极限是唯一的.</p>
<p>(2) 假定 \(\{a_n\}\) 收敛于 \(a\). 取定 \(\varepsilon=1\), 则由数列极限的定义可知, 存在 \(N\in\mathbb{N}\) 使得当 \(n&gt;N\) 时成立</p>
\[ a-\varepsilon&lt;a_n&lt;a+\varepsilon. \]
<p>由此可知</p>
\[ |a_k|\le\max\{|a_1|,\dots,|a_N|,|a|+1\},\quad\forall k\in\mathbb{N}. \]
<p>故数列 \(\{a_n\}\) 有界. \(\qquad\blacksquare\)</p>`,
  idea: [
    String.raw`(1) 的技巧：两个候选极限之间用「ε 取半」制造矛盾——取 \(\varepsilon=\frac12|a-b|\) 使两个 ε-邻域不相交.`,
    String.raw`(2) 的技巧：尾部项被 \(a\pm1\) 控制，早期有限项直接取最大值——「有限项取 max、无限项用 ε 控制」的雏形.`,
  ],
  techniques: ['tech-contradiction', 'tech-amp'],
  uses: ['D1.2.1'],
  links: { uses: ['D1.2.1', 'D1.3.1'], related: ['T1.3.3', 'P1.4.1'], problems: [] },
},

{ id: 'D1.3.2', kind: 'def', section: 's1.3', order: 30,
  label: '定义 1.3.2', title: '子列', source: '讲义 p.9',
  body: String.raw`<p>我们称数列 \(\{b_n\}\) 为数列 \(\{a_n\}\) 的一个<b>子列</b>, 如果存在某一严格单调递增的自然数序列 \(\{k_n\}\) (即 \(k_m&lt;k_n\), 如果 \(m&lt;n\)) 使得对任意 \(n\in\mathbb{N}\) 成立 \(b_n=a_{k_n}\). 我们通常也将 \(\{b_n\}\) 记为 \(\{a_{k_n}\}\).</p>`,
  links: { prereq: ['D1.2.1'], related: ['T1.3.2', 'T1.7.3'], problems: ['H1.3.4', 'H1.3.5', 'H1.2.5'] },
},

{ id: 'T1.3.2', kind: 'thm', section: 's1.3', order: 40,
  label: '定理 1.3.2', title: '子列继承极限', source: '讲义 p.10',
  body: String.raw`<p>设数列 \(\{a_n\}\) 收敛于 \(a\), 则 \(\{a_n\}\) 的任一子列也收敛于 \(a\).</p>`,
  proof: String.raw`<p>证明. 设 \(\{a_{k_n}\}\) 为 \(\{a_n\}\) 的一个子列. 由假设可知, 对任意给定的 \(\varepsilon&gt;0\), 存在 \(N\in\mathbb{N}\) 使得当 \(n&gt;N\) 时成立</p>
\[ |a_n-a|&lt;\varepsilon. \]
<p>由于当 \(n&gt;N\) 时, \(k_n\ge n&gt;N\), 故此时我们也有</p>
\[ |a_{k_n}-a|&lt;\varepsilon. \]
<p>因此 \(\lim\limits_{n\to\infty}a_{k_n}=a\). 定理得证. \(\qquad\blacksquare\)</p>`,
  idea: [
    String.raw`关键一步：\(k_n\ge n\)（严格递增的自然数序列的通性）。逆否命题是发散判别法——两个子列极限不同 ⇒ 发散.`,
  ],
  techniques: ['tech-subseq'],
  uses: ['D1.3.2', 'D1.2.1'],
  links: { uses: ['D1.3.2', 'D1.2.1'], related: ['T1.7.3'], problems: ['H1.2.5', 'H1.3.4', 'H1.3.5'] },
},

{ id: 'T1.3.3', kind: 'thm', section: 's1.3', order: 50,
  label: '定理 1.3.3', title: '极限的四则运算', source: '讲义 p.10',
  body: String.raw`<p>设数列 \(\{a_n\}\), \(\{b_n\}\) 分别收敛于 \(a\), \(b\), 则我们有</p>
\[ (1)\ \lim_{n\to\infty}(a_n+b_n)=a+b,\qquad (2)\ \lim_{n\to\infty}a_nb_n=ab, \]
\[ (3)\ \lim_{n\to\infty}\frac{a_n}{b_n}=\frac ab,\ \text{这里假定}\ b_n\ne0,\ b\ne0. \]`,
  proof: String.raw`<p>证明. 利用数列极限的定义以及收敛数列的有界性我们很容易证明性质 (1), (2). 下面我们来给出性质 (3) 的证明, 为此我们只要证明 \(\lim\limits_{n\to\infty}\frac{1}{b_n}=\frac1b\). 由 \(\lim\limits_{n\to\infty}b_n=b\ne0\) 可知, 存在 \(N_1\in\mathbb{N}\) 使得</p>
\[ |b_n|&gt;\frac12|b|,\quad\forall n&gt;N_1. \]
<p>又由 \(\lim\limits_{n\to\infty}b_n=b\) 可知, 对任意给定的 \(\varepsilon&gt;0\), 存在 \(N_2\in\mathbb{N}\) 使得</p>
\[ |b_n-b|&lt;\frac12|b|^2\varepsilon,\quad\forall n&gt;N_2. \]
<p>现取 \(N=\max\{N_1,N_2\}\), 则有</p>
\[ \left|\frac{1}{b_n}-\frac1b\right|=\frac{|b_n-b|}{|b_nb|}&lt;\varepsilon,\quad\forall n&gt;N. \]
<p>因此性质 (3) 成立. \(\qquad\blacksquare\)</p>`,
  idea: [
    String.raw`只证 (3) 的核心（倒数运算）：先由 \(b\ne0\) 得到「分母有正下界」\(|b_n|&gt;\frac{|b|}{2}\)，再把差式改写成商 \(\frac{|b_n-b|}{|b_nb|}\) 并把 ε 预算定为 \(\frac12|b|^2\varepsilon\).`,
    String.raw`「先证倒数、再由乘法得商」与「ε 取 \(\frac12|b|^2\varepsilon\)」是可复用的套路；\(\frac12|b|^2\varepsilon\) 中多出来的 \(|b|^2\) 正是为了抵消分母中的 \(|b_nb|\).`,
  ],
  techniques: ['tech-epsN', 'tech-amp'],
  uses: ['T1.3.1', 'D1.2.1'],
  links: { uses: ['T1.3.1', 'D1.2.1'], related: ['E1.3.1', 'E1.4.1'], problems: [] },
},

{ id: 'E1.3.1', kind: 'ex', section: 's1.3', order: 60,
  label: '例 1.3.1', title: '四则运算拆分极限', source: '讲义 p.10',
  problem: String.raw`<p>我们有如下的极限关系</p>
\[ \lim_{n\to\infty}\frac{n^2+2}{n^{2+1/n}+1}=\lim_{n\to\infty}\frac{1+2/n^2}{n^{1/n}+1/n^2}=\frac{\lim\limits_{n\to\infty}(1+2/n^2)}{\lim\limits_{n\to\infty}(n^{1/n}+1/n^2)}=\frac{1+0}{1+0}=1. \]`,
  solution: String.raw`<p>第一个等号是分子分母同除以 \(n^2\); 第二个等号使用定理 1.3.3 的除法性质（分母的极限 \(1+0=1\ne0\)）; 第三个等号分别使用加法性质与例 1.2.2 的结论 \(\lim n^{1/n}=1\).</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`用四则运算前必须检查「分母极限非零」；化成「已知极限的组合」是四则运算法则的标准用法.`,
  ],
  techniques: [],
  uses: ['T1.3.3', 'E1.2.2'],
  links: { uses: ['T1.3.3', 'E1.2.2'], related: [], problems: [] },
},

{ id: 'E1.3.2', kind: 'ex', section: 's1.3', order: 70,
  label: '例 1.3.2', title: '算术平均: (a₁+⋯+aₙ)/n → a ★', source: '讲义 p.10–11',
  problem: String.raw`<p>设 \(\lim\limits_{n\to\infty}a_n=a\), 试证明</p>
\[ \lim_{n\to\infty}\frac{a_1+\cdots+a_n}{n}=a. \]`,
  solution: String.raw`<p>证明. 如记 \(b_n=a_n-a\), 则 \(\lim\limits_{n\to\infty}b_n=0\). 我们只要证明</p>
\[ \lim_{n\to\infty}\frac{b_1+\cdots+b_n}{n}=0. \]
<p>对任意给定的 \(\varepsilon&gt;0\), 由于 \(\lim\limits_{n\to\infty}b_n=0\), 必存在 \(N_1\in\mathbb{N}\) 使得当 \(n&gt;N_1\) 时成立</p>
\[ |b_n|&lt;\frac12\varepsilon. \]
<p>此时,</p>
\[ \left|\frac{b_1+\cdots+b_n}{n}\right|\le\left|\frac{b_1+\cdots+b_{N_1}}{n}\right|+\left|\frac{b_{N_1+1}+\cdots+b_n}{n}\right|&lt;\left|\frac{b_1+\cdots+b_{N_1}}{n}\right|+\frac12\varepsilon. \]
<p>对上述固定的 \(N_1\), 我们取 \(N_2\in\mathbb{N}\) 使得</p>
\[ \left|\frac{b_1+\cdots+b_{N_1}}{N_2}\right|&lt;\frac12\varepsilon. \]
<p>则当 \(n&gt;\max\{N_1,N_2\}\) 时总有</p>
\[ \left|\frac{b_1+\cdots+b_n}{n}\right|&lt;\frac12\varepsilon+\frac12\varepsilon=\varepsilon, \]
<p>因此所证结论成立. \(\qquad\blacksquare\)</p>`,
  solutionSrc: 'textbook',
  idea: [
    String.raw`「头尾分拆」的完整模板：先平移（\(b_n=a_n-a\)）化归为极限 0；尾部 \(N_1\) 项之后每项 \(&lt;\frac\varepsilon2\)；头部 \(N_1\) 项之和是固定数，除以足够大的 \(n\) 自动变小.`,
    String.raw`这个证明几乎原封不动地给出 Toeplitz 定理、Stolz 定理特例等一整族结论——务必把它背下来.`,
  ],
  techniques: ['tech-amp'],
  star: true,
  starWhy: '「固定头部项 + 尾部 ε/2 控制」是极限证明中最重要的可复用套路，Cesàro 平均、Toeplitz 定理、例 1.3.4 全是它的变形。',
  uses: ['D1.2.1', 'T1.3.3'],
  links: { uses: ['D1.2.1', 'T1.3.3'], related: ['E1.3.4', 'H1.2.6', 'H1.3.9'], problems: ['H1.3.5'] },
},

{ id: 'T1.3.4', kind: 'thm', section: 's1.3', order: 80,
  label: '定理 1.3.4', title: '夹挤原理', source: '讲义 p.11',
  body: String.raw`<p>设数列 \(\{a_n\}\), \(\{b_n\}\), \(\{c_n\}\) 满足条件</p>
<p>(1) 当 \(n\) 充分大时成立 \(a_n\le b_n\le c_n\).</p>
<p>(2) \(\lim\limits_{n\to\infty}a_n=\lim\limits_{n\to\infty}c_n=\alpha\).</p>
<p>则我们有 \(\lim\limits_{n\to\infty}b_n=\alpha\).</p>`,
  proof: String.raw`<p>证明. 由定理条件可知, 对任意给定的 \(\varepsilon&gt;0\), 存在 \(N\in\mathbb{N}\) 使得当 \(n&gt;N\) 时成立</p>
\[ |a_n-\alpha|&lt;\varepsilon,\quad |c_n-\alpha|&lt;\varepsilon. \]
<p>不妨假定定理条件 (1) 对任意 \(n\) 成立, 则我们得到</p>
\[ -\varepsilon&lt;a_n-\alpha\le b_n-\alpha\le c_n-\alpha&lt;\varepsilon,\quad\forall n&gt;N, \]
<p>故定理结论成立. \(\qquad\blacksquare\)</p>`,
  idea: [
    String.raw`两端被夹、中间继承极限。使用前先「猜」出极限值 α；条件 (1) 只需充分大时成立，证明中「不妨假定对任意 n 成立」正是为此.`,
  ],
  techniques: ['tech-squeeze'],
  uses: ['D1.2.1'],
  links: { uses: ['D1.2.1'], related: ['E1.3.3', 'E1.3.6', 'P1.6.1'], problems: ['H1.3.1', 'H1.3.3'] },
},

{ id: 'E1.3.3', kind: 'ex', section: 's1.3', order: 90,
  label: '例 1.3.3', title: 'a^(1/n) → 1', source: '讲义 p.11',
  problem: String.raw`<p>设 \(a&gt;0\), 则我们有 \(\lim\limits_{n\to\infty}a^{1/n}=1\).</p>`,
  solution: String.raw`<p>证明. 先假设 \(a\ge1\), 则当 \(n&gt;[a]\) 时我们有 \(1^{1/n}\le a^{1/n}\le n^{1/n}\). 由于 \(\lim\limits_{n\to\infty}1^{1/n}=\lim\limits_{n\to\infty}n^{1/n}=1\), 故由夹挤原理可知 \(\lim\limits_{n\to\infty}a^{1/n}=1\).</p>
<p>现假设 \(0&lt;a&lt;1\), 则我们有 \(\lim\limits_{n\to\infty}\left(\frac1a\right)^{1/n}=1\), 因此</p>
\[ \lim_{n\to\infty}a^{1/n}=\lim_{n\to\infty}\frac{1}{(1/a)^{1/n}}=1, \]
<p>故所证结论成立. \(\qquad\blacksquare\)</p>`,
  solutionSrc: 'textbook',
  idea: [
    String.raw`分情况 + 夹挤：\(a\ge1\) 时夹在 \(1^{1/n}\) 与 \(n^{1/n}\) 之间（用到例 1.2.2）；\(0&lt;a&lt;1\) 时取倒数化归为前一情形——「取倒数化归」的小型示范.`,
  ],
  techniques: ['tech-squeeze', 'tech-var-subst'],
  uses: ['D1.2.1', 'E1.2.2', 'T1.3.4'],
  links: { uses: ['D1.2.1', 'E1.2.2', 'T1.3.4'], related: ['E1.3.4', 'E1.5.2'], problems: [] },
},

{ id: 'E1.3.4', kind: 'ex', section: 's1.3', order: 100,
  label: '例 1.3.4', title: '几何平均: (a₁⋯aₙ)^(1/n) → a ★', source: '讲义 p.12',
  problem: String.raw`<p>设 \(a_n&gt;0\ (n\in\mathbb{N})\), 并且 \(\lim\limits_{n\to\infty}a_n=a\), 则我们有</p>
\[ \lim_{n\to\infty}(a_1\cdots a_n)^{1/n}=a. \]`,
  solution: String.raw`<p>证明. 利用几何平均-算术平均不等式, 夹挤原理以及例 1.3.2 即可证明. 我们也可以利用极限的定义直接证明. 为此先假设 \(a&gt;0\), 则对任意给定的 \(0&lt;\varepsilon&lt;a\), 存在 \(N_1\in\mathbb{N}\), 使得当 \(n&gt;N_1\) 时有 \(a-\frac12\varepsilon&lt;a_n&lt;a+\frac12\varepsilon\). 此时我们也有</p>
\[ (a_1\cdots a_n)^{1/n}=(a_1\cdots a_{N_1})^{1/n}(a_{N_1+1}\cdots a_n)^{1/n} \]
\[ &lt;(a_1\cdots a_{N_1})^{1/n}\left(a+\frac12\varepsilon\right)^{(n-N_1)/n} =(a_1\cdots a_{N_1})^{1/n}\frac{a+\frac12\varepsilon}{\left(\left(a+\frac12\varepsilon\right)^{N_1}\right)^{1/n}}. \]
<p>由于对固定的 \(N_1\) 我们有</p>
\[ \lim_{n\to\infty}\left((a_1\cdots a_{N_1})^{1/n}\frac{a+\frac12\varepsilon}{\left(\left(a+\frac12\varepsilon\right)^{N_1}\right)^{1/n}}\right)=a+\frac12\varepsilon \]
<p>因此存在 \(N_2\in\mathbb{N}\) 使得当 \(n&gt;\max\{N_1,N_2\}\) 时有</p>
\[ (a_1\cdots a_n)^{1/n}&lt;a+\frac12\varepsilon+\frac12\varepsilon=a+\varepsilon. \]
<p>同理, 存在 \(N_3\in\mathbb{N}\) 使得当 \(n&gt;\max\{N_1,N_3\}\) 时有</p>
\[ a-\varepsilon=a-\frac12\varepsilon-\frac12\varepsilon&lt;(a_1\cdots a_n)^{1/n}. \]
<p>因此当 \(n&gt;\max\{N_1,N_2,N_3\}\) 时成立</p>
\[ \left|(a_1\cdots a_n)^{1/n}-a\right|&lt;\varepsilon. \]
<p>故 \(\lim\limits_{n\to\infty}(a_1\cdots a_n)^{1/n}=a\). 当 \(a=0\) 时, 我们可以类似地证明这一结论. \(\qquad\blacksquare\)</p>`,
  solutionSrc: 'textbook',
  idea: [
    String.raw`把 \(n\) 个因子劈成「头部 \(N_1\) 个 + 尾部 \(n-N_1\) 个」：尾部每个因子 \(\le a+\frac12\varepsilon\)，头部的 \(n\) 次根随 \(n\to\infty\) 趋于 1（例 1.2.2）。两次「半 ε 预算」得到上下夹逼.`,
    String.raw`一句话解法（教材首句）：AM–GM 给出 \((a_1\cdots a_n)^{1/n}\le\frac{a_1+\cdots+a_n}{n}\to a\)（例 1.3.2），反向用 AM–GM 于 \(\{1/a_n\}\)（\(a&gt;0\) 时）或直接估计（\(a=0\) 时）即得夹挤.`,
  ],
  techniques: ['tech-amgm', 'tech-squeeze', 'tech-amp'],
  star: true,
  starWhy: '「头尾分拆 + n 次根归一」的双重 ε 预算综合演练，是例 1.3.2 技巧的进阶版，也预告了 Stolz 定理的使用场景。',
  uses: ['E1.2.2', 'E1.3.2', 'T1.3.4'],
  links: { uses: ['D1.2.1', 'E1.2.2', 'E1.3.2', 'T1.3.4'], related: [], problems: ['H1.3.3'] },
},

{ id: 'E1.3.5', kind: 'ex', section: 's1.3', order: 110,
  label: '例 1.3.5', title: '(1!+2!+⋯+n!)/n! → 1', source: '讲义 p.12',
  problem: String.raw`<p>我们来看具有通项 \(a_n=\dfrac{1!+2!+\cdots+n!}{n!}\) 的数列 \(\{a_n\}\). 由于</p>
\[ 1\le a_n\le\frac{(n-2)(n-2)!+(n-1)!+n!}{n!}\le\frac{2(n-1)!+n!}{n!}=1+\frac2n, \]
<p>故由 \(\lim\limits_{n\to\infty}\left(1+\frac2n\right)=1\) 即知 \(\lim\limits_{n\to\infty}a_n=1\).</p>`,
  solution: String.raw`<p>这是夹挤原理的示范：下界 \(1\) 来自 \(n!/n!=1\); 第一个上界把前 \(n-2\) 个因子 \(k!\ (k\le n-2)\) 都放大成 \((n-2)!\), 第二个上界用 \((n-2)(n-2)!&lt;(n-1)!\)（因 \(n-2&lt;n-1\)）进一步化简.</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`「同类项合并」式放缩：\(n-2\) 个不超过 \((n-2)!\) 的项合并成 \((n-2)\cdot(n-2)!\)，再与 \((n-1)!\) 比较.`,
  ],
  techniques: ['tech-squeeze', 'tech-amp'],
  uses: ['T1.3.4'],
  links: { uses: ['D1.2.1', 'T1.3.4'], related: [], problems: [] },
},

{ id: 'E1.3.6', kind: 'ex', section: 's1.3', order: 120,
  label: '例 1.3.6', title: '(√(n²+n) − n)^(1/n) → 1', source: '讲义 p.12',
  problem: String.raw`<p>我们有如下极限:</p>
\[ \lim_{n\to\infty}\left(\sqrt{n^2+n}-n\right)^{1/n} =\lim_{n\to\infty}\left(\frac{n}{\sqrt{n^2+n}+n}\right)^{1/n} =\lim_{n\to\infty}\left(\frac{1}{1+\sqrt{1+1/n}}\right)^{1/n}=1. \]
<p>上面的最后一个等式成立是由于</p>
\[ \left(\frac13\right)^{1/n}\le\left(\frac{1}{1+\sqrt{1+1/n}}\right)^{1/n}\le1. \]`,
  solution: String.raw`<p>前两个等号是有理化与约去 \(n\)：\(\sqrt{n^2+n}-n=\frac{n}{\sqrt{n^2+n}+n}=\frac{1}{\sqrt{1+1/n}+1}\). 对最后一个等号：底数 \(\frac{1}{1+\sqrt{1+1/n}}\) 落在 \(\frac13\) 与 \(1\) 之间（因 \(1&lt;\sqrt{1+1/n}\le\sqrt2&lt;2\), 故 \(\frac13&lt;\frac{1}{1+\sqrt{1+1/n}}&lt;1\)）, 故 \(n\) 次根后两端分别 \(\to1\) 与 \(=1\), 由夹挤原理即得极限为 \(1\).</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`「先化简通项、再找 1/3 这类粗下界」：底数被夹在常数与 1 之间，\(n\) 次根把常数压到 1——这是处理 \(n\) 次根型极限的固定套路（对比例 1.5.2）.`,
  ],
  techniques: ['tech-squeeze'],
  uses: ['T1.3.4'],
  links: { uses: ['D1.2.1', 'T1.3.4'], related: ['E1.5.2'], problems: [] },
},

{ id: 'P1.3.5', kind: 'prop', section: 's1.3', order: 130,
  label: '命题 1.3.5', title: '极限的保序性', source: '讲义 p.13',
  body: String.raw`<p>给定数列的极限还有如下结论.</p>
<p>(1) 设 \(\lim\limits_{n\to\infty}a_n=a\), 且 \(a&lt;b\), 则当 \(n\) 充分大时有 \(a_n&lt;b\).</p>
<p>(2) 设 \(\lim\limits_{n\to\infty}a_n=a\), \(\lim\limits_{n\to\infty}b_n=b\) 且 \(a&lt;b\), 则当 \(n\) 充分大时有 \(a_n&lt;b_n\).</p>
<p>(3) 设 \(\lim\limits_{n\to\infty}a_n=a\), \(\lim\limits_{n\to\infty}b_n=b\) 且当 \(n\) 充分大时有 \(a_n&lt;b_n\), 或者 \(a_n\le b_n\), 则 \(a\le b\).</p>`,
  proof: String.raw`<p>证明（本游戏补注）. (1) 取 \(\varepsilon=b-a&gt;0\), 存在 \(N\) 使 \(n&gt;N\) 时 \(|a_n-a|&lt;\frac{\varepsilon}{2}\), 故 \(a_n&lt;a+\frac{\varepsilon}{2}=\frac{a+b}{2}&lt;b\).</p>
<p>(2) 由 (1) 分别对 \(a_n&lt;\frac{a+b}{2}\) 与 \(b_n&gt;\frac{a+b}{2}\) 取 \(N_1,N_2\), 则 \(n&gt;\max\{N_1,N_2\}\) 时 \(a_n&lt;\frac{a+b}{2}&lt;b_n\).</p>
<p>(3) 反证：若 \(a&gt;b\), 由 (2)（把 \(\{a_n\},\{b_n\}\) 角色互换）当 \(n\) 充分大时 \(b_n&lt;a_n\), 与「充分大时 \(a_n\le b_n\)」矛盾. 注意结论中的等号不可改为严格不等号（如 \(a_n=\frac1n&gt;0=b\) 但 \(a=b=0\)）. \(\blacksquare\)</p>`,
  proofSrc: 'own',
  idea: [
    String.raw`(3) 的严格不等号在取极限后「塌缩」成等号——极限保序只保留 ≤；这正是后面命题 1.6.1（比较判别 e）的引擎.`,
  ],
  techniques: ['tech-negation', 'tech-contradiction'],
  uses: ['D1.2.1'],
  links: { uses: ['D1.2.1', 'T1.3.4'], related: ['P1.6.1'], problems: [] },
},

/* ---------- 作业 §1.3（讲义 p.13–14） ---------- */

{ id: 'H1.3.1', kind: 'hw', section: 's1.3', order: 210,
  label: '作业 1.3 · 题 1', title: '八个极限：夹挤与四则运算', source: '讲义 p.13 作业 1',
  problem: String.raw`<p>试求下列极限:</p>
<p>(1) \(\lim\limits_{n\to\infty}\sqrt n\left(\sqrt{n+1}-\sqrt n\right)\);&nbsp;&nbsp;&nbsp;(2) \(\lim\limits_{n\to\infty}\left(n^3-n+1\right)^{\frac1n}\);</p>
<p>(3) \(\lim\limits_{n\to\infty}\left(\dfrac{1}{(n+1)^2}+\dfrac{1}{(n+2)^2}+\cdots+\dfrac{1}{(2n)^2}\right)\);</p>
<p>(4)</p>
\[ \lim\limits_{n\to\infty}\left(1-\dfrac{1}{1+2}\right)\left(1-\dfrac{1}{1+2+3}\right)\cdots\left(1-\dfrac{1}{1+2+\cdots+n}\right). \]
<p>(5) \(\lim\limits_{n\to\infty}\dfrac1n\left|1-2+3-4+\cdots+(-1)^{n-1}n\right|\);</p>
<p>(6) \(\lim\limits_{n\to\infty}\dfrac1n\left(1+\dfrac12+\dfrac13+\cdots+\dfrac1n\right)\);&nbsp;&nbsp;&nbsp;(7) \(\lim\limits_{n\to\infty}\left(1+\dfrac12+\cdots+\dfrac1n\right)^{\frac1n}\);</p>
<p>(8) \(\lim\limits_{n\to\infty}\left(a_1^n+a_2^n+\cdots+a_p^n\right)^{\frac1n}\), 其中 \(a_1,a_2,\dots,a_p\) 为给定的正实数.</p>`,
  solution: String.raw`<p>(1) 有理化: \(\sqrt n(\sqrt{n+1}-\sqrt n)=\dfrac{\sqrt n}{\sqrt{n+1}+\sqrt n}=\dfrac{1}{\sqrt{1+1/n}+1}\to\dfrac12\).</p>
<p>(2) 夹挤: \(n^3-n+1\le n^3\), 且当 \(n\ge2\) 时 \(n^3-n+1\ge\frac{n^3}{2}\)（因 \(n^3-n\ge\frac{n^3}{2}\)）, 故 \(\left(\frac n2\right)^{1/n}\le\left(n^3-n+1\right)^{1/n}\le n^{3/n}\). 由例 1.3.3 与 \(\lim n^{1/n}=1\)（例 1.2.2）得两端均 \(\to1\), 故极限为 \(1\).</p>
<p>(3) 夹挤: \(0&lt;\sum\limits_{k=n+1}^{2n}\dfrac{1}{k^2}\le n\cdot\dfrac{1}{(n+1)^2}\le\dfrac1n\to0\), 故极限为 \(0\).</p>
<p>(4) 裂项: 注意题目首因子是 \(1-\frac{1}{1+2}\), 即第 \(j\) 个因子 \((j=1,\dots,n-1)\) 为 \(1-\dfrac{1}{1+2+\cdots+(j+1)}\). 由 \(1+2+\cdots+(j+1)=\frac{(j+1)(j+2)}{2}\), 得第 \(j\) 个因子</p>
\[ 1-\frac{2}{(j+1)(j+2)}=\frac{(j+1)(j+2)-2}{(j+1)(j+2)}=\frac{j(j+3)}{(j+1)(j+2)}=\frac{j}{j+1}\cdot\frac{j+3}{j+2}. \]
<p>故乘积</p>
\[ \left(\prod\limits_{j=1}^{n-1}\dfrac{j}{j+1}\right)\left(\prod\limits_{j=1}^{n-1}\dfrac{j+3}{j+2}\right)=\dfrac1n\cdot\dfrac{4\cdot5\cdots(n+2)}{3\cdot4\cdots(n+1)}=\dfrac1n\cdot\dfrac{n+2}{3}=\dfrac{n+2}{3n}\to\dfrac13. \]
<p>极限为 \(\dfrac13\).</p>
<p>(5) 交错和: \(1-2+3-4+\cdots+(-1)^{n-1}n=\begin{cases}-\frac n2,&amp;n\ \text{偶}\\ \frac{n+1}{2},&amp;n\ \text{奇}\end{cases}\), 绝对值除以 \(n\): 偶时 \(\frac12\), 奇时 \(\frac{n+1}{2n}\to\frac12\). 故极限为 \(\frac12\).</p>
<p>(6) 分块估计调和和 \(H_n=1+\frac12+\cdots+\frac1n\): 前 \(\lfloor\sqrt n\rfloor\) 项每项 \(\le1\), 合计 \(\le\sqrt n\); 其余项 \(k&gt;\sqrt n\) 每项 \(&lt;\frac{1}{\sqrt n}\), 合计 \(\le n\cdot\frac{1}{\sqrt n}=\sqrt n\). 故 \(H_n\le2\sqrt n\), 于是</p>
\[ 0&lt;\frac1n\left(1+\frac12+\cdots+\frac1n\right)=\frac{H_n}{n}\le\frac{2}{\sqrt n}\to0, \]
<p>由夹挤原理极限为 \(0\).</p>
<p>(7) \(1\le H_n^{1/n}\le n^{1/n}\to1\), 由夹挤原理极限为 \(1\)（这里用到例 1.2.2）.</p>
<p>(8) 设 \(M=\max\{a_1,\dots,a_p\}\), 则 \(M\le\left(a_1^n+\cdots+a_p^n\right)^{1/n}\le\left(pM^n\right)^{1/n}=p^{1/n}M\to M\). 由夹挤原理, 极限为 \(M\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`(2)(7)(8) 是「n 次根压平」三兄弟：夹在常数（或慢变因子 \(p^{1/n}\)）与 \(n^{C/n}\) 之间；(4) 是裂项乘积的教科书案例；(6) 的 \(2\sqrt n\) 估计是「分块计费」的初等版本.`,
  ],
  techniques: ['tech-squeeze', 'tech-telescope', 'tech-var-subst'],
  uses: ['T1.3.4', 'E1.2.2', 'E1.3.3'],
  links: { uses: ['T1.3.4', 'E1.2.2', 'E1.3.3'], related: [], problems: [] },
},

{ id: 'H1.3.2', kind: 'hw', section: 's1.3', order: 220,
  label: '作业 1.3 · 题 2', title: '[naₙ]/n → a', source: '讲义 p.13 作业 2',
  problem: String.raw`<p>设 \(\lim\limits_{n\to\infty}a_n=a\), 试证明</p>
\[ \lim_{n\to\infty}\frac{[na_n]}{n}=a. \]
<p class="note">这里 \([x]\) 表示不超过 \(x\) 的最大整数.</p>`,
  solution: String.raw`<p>由取整的性质 \(na_n-1&lt;[na_n]\le na_n\), 同除以 \(n\):</p>
\[ a_n-\frac1n&lt;\frac{[na_n]}{n}\le a_n. \]
<p>两端 \(\to a\)（\(a_n\to a\), \(\frac1n\to0\)）, 由夹挤原理得 \(\frac{[na_n]}{n}\to a\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [String.raw`取整的标准不等式 \(x-1&lt;[x]\le x\) 一用，立即化为夹挤。与作业 1.2 题 6、Toeplitz 定理同属「扰动小量」族.`],
  techniques: ['tech-squeeze'],
  uses: ['T1.3.4'],
  links: { uses: ['D1.2.1', 'T1.3.4'], related: [], problems: [] },
},

{ id: 'H1.3.3', kind: 'hw', section: 's1.3', order: 230,
  label: '作业 1.3 · 题 3', title: '(a₁⋯aₙ)^(1/n) 推出 (a₁ⁿ+⋯)^(1/n) 与 (n!)^(1/n)', source: '讲义 p.13 作业 3',
  problem: String.raw`<p>设 \(a_n&gt;0\ (n\in\mathbb{N})\), 并且 \(\lim\limits_{n\to\infty}\dfrac{a_{n+1}}{a_n}=a\), 试证明 \(\lim\limits_{n\to\infty}\sqrt[n]{a_n}=a\), 并利用此结论求极限 \(\lim\limits_{n\to\infty}(n!)^{-1/n}\).</p>`,
  solution: String.raw`<p><b>第一步（几何平均版）</b>：由例 1.3.4, \(\sqrt[n]{a_n}=\sqrt[n]{\frac{a_1}{a_0}\cdot\frac{a_2}{a_1}\cdots\frac{a_n}{a_{n-1}}}\)（约定 \(a_0=a_1\), 即首因子为 1）. 记 \(b_1=1\), \(b_k=\frac{a_k}{a_{k-1}}\ (k\ge2)\), 则 \(b_k\to a\) 且 \(b_k&gt;0\), 故由例 1.3.4 得 \(\sqrt[n]{b_1b_2\cdots b_n}=\sqrt[n]{a_n}\to a\).</p>
<p><b>第二步（应用到 \(n!\)）</b>：取 \(a_n=\dfrac{n^n}{n!}\), 则 \(\dfrac{a_{n+1}}{a_n}=\dfrac{(n+1)^{n+1}}{(n+1)!}\cdot\dfrac{n!}{n^n}=\left(1+\dfrac1n\right)^n\to e\). 由第一步结论, \(\sqrt[n]{a_n}=\sqrt[n]{\dfrac{n^n}{n!}}=\dfrac{n}{(n!)^{1/n}}\to e\), 即 \(\dfrac{(n!)^{1/n}}{n}\to\dfrac1e\). 于是</p>
\[ (n!)^{-1/n}=\frac{1}{(n!)^{1/n}}=\frac1n\cdot\frac{1}{(n!)^{1/n}/n}\longrightarrow 0\cdot e=0. \]
<p>故 \(\lim\limits_{n\to\infty}(n!)^{-1/n}=0\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`「比值→根值」的经典迁移：把 \(a_n\) 写成相邻比值的乘积再用例 1.3.4。求 \((n!)^{-1/n}\) 时构造 \(a_n=\frac{n^n}{n!}\) 使比值恰为 \((1+\frac1n)^n\).`,
  ],
  techniques: ['tech-var-subst', 'tech-amgm'],
  uses: ['E1.3.4'],
  links: { uses: ['D1.2.1', 'E1.3.4'], related: ['E1.6.1'], problems: [] },
},

{ id: 'H1.3.4', kind: 'hw', section: 's1.3', order: 240,
  label: '作业 1.3 · 题 4', title: '两个子列覆盖全体指标 ⇒ 收敛', source: '讲义 p.13 作业 4',
  problem: String.raw`<p>设数列 \(\{a_n\}\) 的两个子列 \(\{a_{k_n}\}\) 及 \(\{a_{\ell_n}\}\) 都收敛到 \(a\). 记</p>
\[ A=\{k_n\mid n\in\mathbb{N}\},\quad B=\{\ell_n\mid n\in\mathbb{N}\}. \]
<p>试证明如果 \(\mathbb{N}=A\cup B\), 则 \(\{a_n\}\) 也收敛到 \(a\).</p>`,
  solution: String.raw`<p>对任意给定的 \(\varepsilon&gt;0\). 由 \(a_{k_n}\to a\), 存在 \(N_1\) 使 \(n&gt;N_1\) 时 \(|a_{k_n}-a|&lt;\varepsilon\), 即对所有指标 \(k\in A\) 且 \(k&gt;k_{N_1}\) 成立（因 \(k_n\) 递增, \(n&gt;N_1\iff k_n&gt;k_{N_1}\)）\( |a_k-a|&lt;\varepsilon\). 同理存在 \(N_2\) 使 \(m&gt;\ell_{N_2}\), \(m\in B\) 时 \(|a_m-a|&lt;\varepsilon\).</p>
<p>取 \(N=\max\{k_{N_1},\ell_{N_2}\}\). 对任意 \(m&gt;N\), 因 \(\mathbb{N}=A\cup B\), \(m\in A\) 或 \(m\in B\); 两种情形下都有 \(m&gt;k_{N_1}\)（或 \(m&gt;\ell_{N_2}\)）且 \(m&gt;N_1\)（或 \(m&gt;N_2\)）, 故 \(|a_m-a|&lt;\varepsilon\). 因此 \(a_n\to a\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`「覆盖 ⇒ 收敛」是子列技巧的定量版：两个子列的收敛半径按各自指标拼接。奇偶子列（作业 1.2 题 5 的逆问题）即本题特例.`,
  ],
  techniques: ['tech-subseq'],
  uses: ['T1.3.2', 'D1.3.2'],
  links: { uses: ['D1.3.2', 'T1.3.2'], related: ['H1.3.5'], problems: [] },
},

{ id: 'H1.3.5', kind: 'hw', section: 's1.3', order: 250,
  label: '作业 1.3 · 题 5', title: '奇偶子列平均: (a₁+⋯+aₙ)/n → (a+b)/2', source: '讲义 p.13 作业 5',
  problem: String.raw`<p>设数列 \(\{a_n\}\) 的两个子列 \(\{a_{2n-1}\},\{a_{2n}\}\) 分别收敛于 \(a,b\), 试证明</p>
\[ \lim_{n\to\infty}\frac{a_1+a_2+\cdots+a_n}{n}=\frac{a+b}{2}. \]`,
  solution: String.raw`<p>记奇子列和 \(O_m=\sum_{k=1}^{m}a_{2k-1}\)，偶子列和 \(E_m=\sum_{k=1}^{m}a_{2k}\). 由例 1.3.2，\(O_m/m\to a\)，\(E_m/m\to b\).</p><p>当 \(n=2m\) 时，</p>\[\frac{a_1+\cdots+a_{2m}}{2m}=\frac12\left(\frac{O_m}{m}+\frac{E_m}{m}\right)\to\frac{a+b}{2}.\]<p>当 \(n=2m+1\) 时，</p>\[\frac{a_1+\cdots+a_{2m+1}}{2m+1}=\frac{m+1}{2m+1}\frac{O_{m+1}}{m+1}+\frac{m}{2m+1}\frac{E_m}{m}\to\frac{a+b}{2}.\]<p>奇偶两个子列覆盖全体指标，故原数列收敛于 \((a+b)/2\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`两层嵌套：对奇、偶子列各用一次 Cesàro 平均（例 1.3.2），再加权合并。「权重趋于 ½」的计算是关键.`,
  ],
  techniques: ['tech-amp', 'tech-subseq'],
  uses: ['E1.3.2', 'T1.3.2', 'H1.3.4'],
  links: { uses: ['E1.3.2', 'T1.3.2', 'H1.3.4'], related: [], problems: [] },
},

{ id: 'H1.3.6', kind: 'hw', section: 's1.3', order: 260,
  label: '作业 1.3 · 题 6', title: '卷积平均: (a₁bₙ+⋯+aₙb₁)/n → ab', source: '讲义 p.13 作业 6',
  problem: String.raw`<p>设 \(\lim\limits_{n\to\infty}a_n=a\), \(\lim\limits_{n\to\infty}b_n=b\). 试证明</p>
\[ \lim_{n\to\infty}\frac{a_1b_n+a_2b_{n-1}+\cdots+a_nb_1}{n}=ab. \]`,
  solution: String.raw`<p>令 \(c_j=b_j-b\)，则 \(c_j\to0\)，且</p>\[\frac1n\sum_{k=1}^{n}a_kb_{n+1-k}=b\frac{a_1+\cdots+a_n}{n}+\frac1n\sum_{j=1}^{n}a_{n+1-j}c_j.\]<p>第一项由例 1.3.2 趋于 \(ab\). 由定理 1.3.1，存在 \(M&gt;0\) 使 \(|a_k|\le M\). 对任意 \(\varepsilon&gt;0\)，取 \(N_1\) 使 \(j&gt;N_1\) 时 \(|c_j|&lt;\varepsilon/(2M)\). 将第二项按 \(j\le N_1\) 与 \(j&gt;N_1\) 分拆：第一部分绝对值不超过 \(\frac Mn\sum_{j=1}^{N_1}|c_j|\)，固定 \(N_1\) 后随 \(n\to\infty\) 趋于 0；第二部分不超过</p>\[\frac1n\sum_{j=N_1+1}^{n}M\frac{\varepsilon}{2M}\le\frac{\varepsilon}{2}.\]<p>再取 \(N_2\) 使第一部分小于 \(\varepsilon/2\)，即知第二项趋于 0，故原式趋于 \(ab\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`「减常数 + 有界 × 无穷小 + 配对指标」三连：把卷积和拆成「b 乘平均」与「a 有界乘 c 无穷小」。本题是 Toeplitz 求和法的引子.`,
  ],
  techniques: ['tech-bounded-times', 'tech-amp'],
  uses: ['E1.3.2', 'T1.3.1'],
  links: { uses: ['E1.3.2', 'T1.3.1', 'H1.3.9'], related: [], problems: [] },
},

{ id: 'H1.3.7', kind: 'hw', section: 's1.3', order: 270,
  label: '作业 1.3 · 题 7', title: 'Σ(√(1+k/n²) − 1) → 1/4', source: '讲义 p.13 作业 7',
  problem: String.raw`<p>试证明</p>
\[ \lim_{n\to\infty}\sum_{k=1}^{n}\left(\sqrt{1+\frac{k}{n^2}}-1\right)=\frac14. \]`,
  solution: String.raw`<p>由 \(\sqrt{1+x}-1=\dfrac{x}{\sqrt{1+x}+1}\), 得每项</p>
\[ \frac{k}{n^2\left(\sqrt{1+\frac{k}{n^2}}+1\right)}. \]
<p>因 \(0\le\frac{k}{n^2}\le\frac1n\), 分母介于 \(2\) 与 \(2+\frac1n\) 之间. 故</p>
\[ \sum_{k=1}^{n}\frac{k}{n^2\left(2+\frac1n\right)}\le S_n\le\sum_{k=1}^{n}\frac{k}{2n^2} =\frac{n(n+1)}{2}\cdot\frac{1}{2n^2}=\frac{n+1}{4n}\to\frac14, \]
<p>左端 \(=\dfrac{n(n+1)/2}{n^2(2+\frac1n)}=\dfrac{n+1}{2n(2+\frac1n)}\to\dfrac14\). 由夹挤原理, \(S_n\to\frac14\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`「有理化 + 夹挤」：每项同时上下夹（分母的常数控制），和式主体 \(\sum k/n^2\) 用求和公式。这是「Riemann 和雏形」——第六章积分的萌芽.`,
  ],
  techniques: ['tech-squeeze', 'tech-amp'],
  uses: ['T1.3.4'],
  links: { uses: ['D1.2.1', 'T1.3.4'], related: [], problems: [] },
},

{ id: 'H1.3.8', kind: 'hw', section: 's1.3', order: 280,
  label: '作业 1.3 · 题 8', title: 'max/min 与极限可交换', source: '讲义 p.14 作业 8',
  problem: String.raw`<p>设数列 \(\{a_n\},\{b_n\}\) 分别收敛于 \(a,b\). 记</p>
\[ c_n=\max\{a_n,b_n\},\quad d_n=\min\{a_n,b_n\}. \]
<p>试证明</p>
\[ \lim_{n\to\infty}c_n=\max\{a,b\},\qquad \lim_{n\to\infty}d_n=\min\{a,b\}. \]`,
  solution: String.raw`<p>利用恒等式 \(\max\{x,y\}=\frac{x+y+|x-y|}{2}\), \(\min\{x,y\}=\frac{x+y-|x-y|}{2}\). 由四则运算法则（定理 1.3.3）与作业 1.2 题 2（\(|a_n|\to|a|\), 从而 \(|a_n-b_n|\to|a-b|\)）,</p>
\[ c_n=\frac{a_n+b_n+|a_n-b_n|}{2}\to\frac{a+b+|a-b|}{2}=\max\{a,b\}, \]
<p>同理 \(d_n\to\min\{a,b\}\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [String.raw`把 max/min 写成代数式是化掉「分段讨论」的利器；配合 \(|x|\) 的连续取极限（作业 1.2 题 2）一次搞定.`],
  techniques: ['tech-var-subst'],
  uses: ['T1.3.3'],
  links: { uses: ['T1.3.3', 'H1.2.2'], related: [], problems: [] },
},

{ id: 'H1.3.9', kind: 'hw', section: 's1.3', order: 290,
  label: '作业 1.3 · 题 9', title: 'Toeplitz 定理 ★', source: '讲义 p.14 作业 9',
  problem: String.raw`<p>Toeplitz 定理: 设实数 \(c_{n,k}\ (1\le k\le n,\ n\ge1)\) 满足条件</p>
<p>(a) 对任一固定的 \(k\ge1\), 成立 \(\lim\limits_{n\to\infty}c_{n,k}=0\).</p>
<p>(b) \(\lim\limits_{n\to\infty}\sum\limits_{k=1}^{n}c_{n,k}=1\).</p>
<p>(c) 存在 \(M&gt;0\) 使得 \(\sum\limits_{k=1}^{n}|c_{n,k}|\le M\) 对任意 \(n\in\mathbb{N}\) 成立.</p>
<p>试证明对收敛数列 \(\{a_n\}\), 由通项 \(b_n=\sum\limits_{k=1}^{n}c_{n,k}a_k\) 定义的数列 \(\{b_n\}\) 也收敛, 且 \(\lim\limits_{n\to\infty}b_n=\lim\limits_{n\to\infty}a_n\).</p>`,
  solution: String.raw`<p>设 \(a_n\to a\)，记 \(d_k=a_k-a\to0\)，\(U_n=\sum_{k=1}^{n}c_{n,k}\). 则</p>\[b_n-a=\sum_{k=1}^{n}c_{n,k}d_k+a(U_n-1)=:T_n+a(U_n-1).\]<p>对任意 \(\varepsilon&gt;0\)，取 \(N_1\) 使 \(k&gt;N_1\) 时 \(|d_k|&lt;\varepsilon/(3M)\). 由条件 (c)，当 \(n&gt;N_1\) 时</p>\[\left|\sum_{k=N_1+1}^{n}c_{n,k}d_k\right|\le\frac{\varepsilon}{3M}\sum_{k=N_1+1}^{n}|c_{n,k}|\le\frac{\varepsilon}{3}.\]<p>固定 \(N_1\) 后，由条件 (a)，头部 \(\sum_{k=1}^{N_1}c_{n,k}d_k\to0\)，故存在 \(N_2\) 使其绝对值小于 \(\varepsilon/3\). 又由条件 (b)，存在 \(N_3\) 使 \(n&gt;N_3\) 时 \(|a(U_n-1)|&lt;\varepsilon/3\). 于是当 \(n&gt;\max\{N_1,N_2,N_3\}\) 时，\(|b_n-a|&lt;\varepsilon\). 故 \(b_n\to a\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`Toeplitz 定理是「加权平均保极限」的总定理：条件 (a) 旧权重消失、(b) 权重和归一、(c) 权重绝对和一致有界。证明骨架 = 例 1.3.2 的头尾分拆 + 减常数改写。 Cesàro 平均（\(c_{n,k}=\frac1n\)）、卷积平均（题 6）都是特例.`,
  ],
  techniques: ['tech-amp', 'tech-bounded-times'],
  star: true,
  starWhy: 'Toeplitz 定理把「平均保极限」一族结论统一，其证明是「三条件拆分 + 头尾分拆」的集大成者；题 10 直接用它秒杀两道经典题。',
  uses: ['E1.3.2', 'T1.3.1'],
  links: { uses: ['E1.3.2', 'T1.3.1', 'H1.3.6', 'H1.3.10'], related: [], problems: ['H1.3.10'] },
},

{ id: 'H1.3.10', kind: 'hw', section: 's1.3', order: 300,
  label: '作业 1.3 · 题 10', title: '用 Toeplitz 定理求两极限', source: '讲义 p.14 作业 10',
  problem: String.raw`<p>设 \(\lim\limits_{n\to\infty}a_n=a\), \(\lim\limits_{n\to\infty}b_n=b\). 试利用 Toeplitz 定理证明</p>
<p>(1) \(\lim\limits_{n\to\infty}\dfrac{na_1+(n-1)a_2+\cdots+1\cdot a_n}{n^2}=\dfrac a2\);&nbsp;&nbsp;&nbsp;(2) \(\lim\limits_{n\to\infty}\dfrac{a_1b_n+a_2b_{n-1}+\cdots+a_nb_1}{n}=ab\).</p>`,
  solution: String.raw`<p>(1) 权重 \(c_{n,k}=\dfrac{n+1-k}{n^2}\ (1\le k\le n)\). 验证三条件：</p>
<p>(a) 固定 \(k\): \(c_{n,k}=\dfrac{n+1-k}{n^2}\le\dfrac{n}{n^2}=\dfrac1n\to0\).</p>
<p>(b) \(\sum\limits_{k=1}^{n}c_{n,k}=\dfrac{1+2+\cdots+n}{n^2}=\dfrac{n(n+1)}{2n^2}\to\dfrac12\). 注意这里和为 \(\frac12\ne1\)——Toeplitz 结论相应改为 \(b_n\to\frac a2\)：重复 Toeplitz 证明（作业 1.3 题 9），第二项系数变为 \(a\left(\sum c_{n,k}-\frac12\right)\to0\), 故 \(b_n\to\frac a2\). 或等价地令 \(\tilde c_{n,k}=\frac{2c_{n,k}}{1}\) 后其和 \(\to1\), 故 \(2b_n\to a\). 故 \(\dfrac{na_1+\cdots+a_n}{n^2}\to\dfrac a2\).</p>
<p>(2) 把 \(c_{n,k}=\dfrac1n\) 的 Toeplitz 形式用在数列 \(a_k\) 上只能得 \(\frac{a_1+\cdots+a_n}{n}\to a\), 故本题需把权重换成 \(c_{n,k}^{(n)}=\dfrac{b_{n+1-k}}{n}\ (1\le k\le n)\)（\(b\) 的下标随 \(n\) 平移）, 此时</p>
<p>\(\dfrac{a_1b_n+a_2b_{n-1}+\cdots+a_nb_1}{n}=\sum\limits_{k=1}^{n}c_{n,k}^{(n)}a_k\). 逐条验证 Toeplitz 证明所需的三个条件：</p>
<p>(a) 固定 \(k\): \(\left|c_{n,k}^{(n)}\right|\le\dfrac{\sup|b|}{n}\to0\)（收敛数列有界, 定理 1.3.1）; 更准确地 \(c_{n,k}^{(n)}\to 0\).</p>
<p>(b) \(\sum\limits_{k=1}^{n}c_{n,k}^{(n)}=\dfrac{b_1+\cdots+b_n}{n}\to b\)（例 1.3.2）.</p>
<p>(c) \(\sum\limits_{k=1}^{n}\left|c_{n,k}^{(n)}\right|\le M_b\)（\(|b_n|\le M_b\) 为 \(\{b_n\}\) 的界）.</p>
<p>按 Toeplitz 定理证明的同样步骤（减去常数 \(b\cdot\sum c_{n,k}^{(n)}\) 后头尾分拆）即得 \(\sum\limits_{k=1}^{n}c_{n,k}^{(n)}a_k\to a\cdot b\). 故 \(\dfrac{a_1b_n+\cdots+a_nb_1}{n}\to ab\). \(\blacksquare\)</p>`,
  solutionSrc: 'own',
  idea: [
    String.raw`Toeplitz 定理是「权重模板」：先写出 \(c_{n,k}\)，再逐一验证三条件。(1) 的权重和是 ½ 而非 1，说明定理的「归一」条件可以放宽为「和收敛于 L」，结论相应乘 L.`,
  ],
  techniques: ['tech-amp'],
  uses: ['H1.3.9', 'H1.3.6'],
  links: { uses: ['H1.3.9', 'H1.3.6'], related: [], problems: [] },
},
]);
