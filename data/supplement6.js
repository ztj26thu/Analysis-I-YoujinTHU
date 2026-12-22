/* 《习题课讲义》第 6 章对应应用：LaTeX 校订稿原题与原解。 */
SF.node([
  {
    "id": "B10.1.1",
    "kind": "bex",
    "section": "s6.b",
    "order": 10,
    "label": "《习题课讲义》例题 10.1.1",
    "title": "由 Darboux 和判断可积性",
    "source": "《习题课讲义》物理页 p.319–320",
    "sourceBook": "workbook",
    "sourcePages": [
      319,
      320
    ],
    "sourceFormat": "latex",
    "problem": "<p>证明函数\\[f(x)=\\begin{cases}\\dfrac1x-\\left[\\dfrac1x\\right],&x\\in(0,1],\\\\[5pt]0,&x=0\\end{cases}\\]</p><p>在\\([0,1]\\)上可积。</p>",
    "idea": [
      "把可积性翻译为 Darboux 上下和或分割细度的统一估计。"
    ],
    "techniques": [
      "tech-darboux-sums",
      "tech-partition"
    ],
    "uses": [
      "D6.1.1",
      "T6.5.1"
    ],
    "links": {
      "uses": [
        "D6.1.1",
        "T6.5.1"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>分析</strong>  虽然\\(f\\)在\\([0,1]\\)内有无限个间断点，然而由于这些间断点可以看成为收敛于0的数列，因此可用总长度任意小的有限个区间把所有间断点覆盖住，这就是下列证明的要点。</p><p><strong>证</strong>  对给定的\\(\\varepsilon,\\eta>0\\)取\\(n\\)充分大，使得\\[\\delta=\\frac1{n+\\dfrac12}<\\frac{\\varepsilon}{2}.\\]将区间\\([0,1]\\)分成\\([0,\\delta)\\)和\\([\\delta,1]\\)。\\(f\\)在\\([\\delta,1]\\)内的所有间断点是\\(\\{1/i\\mid i=2,\\cdots,n\\}\\)。用包含于\\((\\delta,1]\\)中的\\(n-1\\)个互不相交的开区间覆盖这些间断点，并要求这些开区间的总长度小于\\(\\varepsilon/2\\)（见图10.2）。从\\([0,1]\\)中挖掉这些子区间与\\([0,\\delta)\\)，剩余的部分是\\(n\\)个闭子区间。因为\\(f\\)在这些闭子区间上一致连续，因此我们能够将这些子区间细分为更小的子区间，使\\(f\\)在每个子区间上的振幅都小于\\(\\eta\\)。上面所有子区间的端点构成\\([0,1]\\)的一个分划。其中振幅不小于\\(\\eta\\)的子区间的长度之和小于\\(\\varepsilon\\)，由可积的第三充分必要条件可知\\(f\\in R[a,b]\\)。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B10.2.1",
    "kind": "bex",
    "section": "s6.b",
    "order": 20,
    "label": "《习题课讲义》例题 10.2.1",
    "title": "正积分给出正函数值子区间",
    "source": "《习题课讲义》物理页 p.324–325",
    "sourceBook": "workbook",
    "sourcePages": [
      324,
      325
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\in R[a,b]\\)，且\\(I=\\displaystyle\\int_a^bf(x)\\,\\mathrm dx>0\\)，则有子区间\\([c,d]\\subset[a,b]\\)和\\(\\mu>0\\)，使在区间\\([c,d]\\)上成立\\(f(x)\\geqslant\\mu\\)。</p>",
    "idea": [
      "从被积函数符号、最大值或连续性取得局部估计，再乘以区间长度。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-intermediate-value"
    ],
    "uses": [
      "T6.2.5",
      "T6.2.6"
    ],
    "links": {
      "uses": [
        "T6.2.5",
        "T6.2.6"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>证1</strong>  从积分定义可知，存在\\([a,b]\\)的一个分划\\(P=\\{x_0,x_1,\\cdots,x_n\\}\\)，使得对从属于\\(P\\)的任何介点集\\(\\xi\\)，成立\\[\\sum_{i=1}^nf(\\xi_i)\\Delta x_i>\\frac I2>0.\\]记\\(m_i=\\displaystyle\\inf_{x\\in[x_{i-1},x_i]}f(x),i=1,2,\\cdots,n\\)，并对于上面的和式取下确界，就得到\\[\\sum_{i=1}^nm_i\\Delta x_i\\geqslant\\frac I2>0.\\]显然在和式中至少有一项大于0。设这一项是第\\(k\\)项，则就可取\\(\\mu=m_k,[c,d]=[x_{k-1},x_k]\\)。\\(\\square\\)</p><p><strong>证2</strong>  用反证法。若结论不成立，则（由对偶法则）对于每个\\(\\mu>0\\)和每个子区间\\([c,d]\\)，存在\\(\\xi\\in[c,d]\\)，满足\\(f(\\xi)<\\mu\\)。在\\(f\\)的Riemann和式中对于任何分划都取满足这个要求的介点集，这样就得到\\(\\displaystyle\\int_a^bf(x)\\,\\mathrm dx\\leqslant\\mu(b-a)\\)。由于\\(\\mu>0\\)是任意的，因此只能得到\\(\\displaystyle\\int_a^bf(x)\\,\\mathrm dx\\leqslant0\\)，与条件矛盾。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B10.2.4",
    "kind": "bex",
    "section": "s6.b",
    "order": 30,
    "label": "《习题课讲义》例题 10.2.4",
    "title": "sinⁿx 积分极限",
    "source": "《习题课讲义》物理页 p.327–329",
    "sourceBook": "workbook",
    "sourcePages": [
      327,
      328,
      329
    ],
    "sourceFormat": "latex",
    "problem": "<p>证明：\\(\\displaystyle\\lim_{n\\to\\infty}\\int_0^{\\pi/2}\\sin^nx\\,\\mathrm dx=0\\)。</p><p>由于本题的积分是定积分的重要结果（见例题10.4.9），因此可将本题变为普通的数列极限问题，而且还可以引用2.3.2小节的练习题8。但这种方法过分地依赖于定积分计算，积不出怎么办？所以我们下面要介绍新的方法。</p>",
    "idea": [
      "在零附近划分小区间与尾部，分别用连续性和 sin x 的界控制。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-intermediate-value"
    ],
    "uses": [
      "T6.2.5",
      "T6.2.6"
    ],
    "links": {
      "uses": [
        "T6.2.5",
        "T6.2.6"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<strong>分析</strong>  首先是从几何上作观察。在图10.3中作出了\\(n=1,4,20,100,500\\)时的函数\\(\\sin^nx\\)的几何图像。<aside class=\"source-figure-note\"><strong>图10.3</strong>　此图为 TikZ 矢量原图；请点击本页右上方“教材原页核对”查看完整图形。</aside>从图中可以看出，由于\\(\\sin\\dfrac\\pi2=1\\)，因此对每个\\(n\\)，当\\(x\\)与\\(\\dfrac\\pi2\\)充分接近时，函数值\\(\\sin^nx\\)一定接近1。另一方面，对于固定的\\(x\\)值，只要\\(x\\)小于\\(\\dfrac\\pi2\\)，则当\\(n\\)增加时函数值\\(\\sin^nx\\)就很快趋于0。这就是下面的“分而治之”方法的几何背景。<p><strong>证</strong>  按照数列极限的\\(\\varepsilon-N\\)定义写出证明。</p><p>对于给定的\\(\\varepsilon>0\\)，不妨设\\(\\varepsilon<\\pi\\)，可以将积分分拆如下（参看图10.3）：\\[\\begin{aligned}\n0\\leqslant\\int_0^{\\pi/2}\\sin^nx\\,\\mathrm dx\n&=\\int_0^{(\\pi-\\varepsilon)/2}\\sin^nx\\,\\mathrm dx+\\int_{(\\pi-\\varepsilon)/2}^{\\pi/2}\\sin^nx\\,\\mathrm dx\\\\\n&\\leqslant\\frac\\pi2\\sin^n\\frac{\\pi-\\varepsilon}{2}+\\frac{\\varepsilon}{2}.\n\\end{aligned}\\tag{10.8}\\]由\\(0<\\sin\\dfrac{\\pi-\\varepsilon}{2}<1\\)，可见\\(\\displaystyle\\lim_{n\\to\\infty}\\sin^n\\frac{\\pi-\\varepsilon}{2}=0\\)。从而对上述\\(\\varepsilon,\\exists N\\)，使\\(n>N\\)时，成立\\[0<\\frac\\pi2\\sin^n\\frac{\\pi-\\varepsilon}{2}<\\frac{\\varepsilon}{2}.\\]因此\\(n>N\\)时，就有\\(0\\leqslant\\displaystyle\\int_0^{\\pi/2}\\sin^nx\\,\\mathrm dx<\\varepsilon\\)。\\(\\square\\)</p><p><strong>注1</strong>  利用上、下极限工具（见\\S3.6），还可将证明写得简洁一些。在(10.8)的不等式中直接令\\(n\\to\\infty\\)，就得到\\[0\\leqslant\\varliminf_{n\\to\\infty}\\int_0^{\\pi/2}\\sin^nx\\,\\mathrm dx\\leqslant\\varlimsup_{n\\to\\infty}\\int_0^{\\pi/2}\\sin^nx\\,\\mathrm dx\\leqslant\\frac{\\varepsilon}{2}.\\]利用\\(\\varepsilon>0\\)的任意性，可见上、下极限相等且为0。</p><p><strong>注2</strong>  在分拆积分时可以采取动态方法，例如在[41]中按照区间\\[\\left[0,\\frac\\pi2-\\frac1{\\sqrt[3]n}\\right]\\quad\\text{和}\\quad\\left[\\frac\\pi2-\\frac1{\\sqrt[3]n},\\frac\\pi2\\right]\\]拆成两个积分，然后分别证明它们（作为数列）当\\(n\\to\\infty\\)时的极限都是0。读者可以一试。</p><p><strong>注3</strong>  本题的常见错误如下：</p><p><strong>证</strong>  由积分第一中值定理，\\(\\exists\\xi\\in\\left(0,\\dfrac\\pi2\\right)\\)，使得\\[\\int_0^{\\pi/2}\\sin^nx\\,\\mathrm dx=\\sin^n\\xi\\int_0^{\\pi/2}\\mathrm dx=\\frac\\pi2\\sin^n\\xi.\\]不难看出一定有\\(0<\\sin\\xi<1\\)成立，因此得到\\[\\lim_{n\\to\\infty}\\int_0^{\\pi/2}\\sin^nx\\,\\mathrm dx=\\lim_{n\\to\\infty}\\frac\\pi2\\sin^n\\xi=0.\\qquad\\square\\]</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B10.2.5",
    "kind": "bex",
    "section": "s6.b",
    "order": 40,
    "label": "《习题课讲义》例题 10.2.5",
    "title": "非负连续函数积分的 n 次根",
    "source": "《习题课讲义》物理页 p.329–330",
    "sourceBook": "workbook",
    "sourcePages": [
      329,
      330
    ],
    "sourceFormat": "latex",
    "problem": "<p>设非负函数\\(f\\in C[a,b]\\)，证明：\\[\\lim_{n\\to\\infty}\\left(\\int_a^bf^n(x)\\,\\mathrm dx\\right)^{\\frac1n}=\\max\\{f(x)\\mid x\\in[a,b]\\}.\\tag{10.9}\\]</p>",
    "idea": [
      "最大值附近取下界、全区间取上界，再对两端同时开 n 次根。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-intermediate-value"
    ],
    "uses": [
      "T6.2.5",
      "T6.2.6"
    ],
    "links": {
      "uses": [
        "T6.2.5",
        "T6.2.6"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>分析</strong>  设\\(M=\\max\\{f(x)\\mid x\\in[a,b]\\}\\)。由于\\(M=0\\)时等式显然成立，因此只要考虑\\(M>0\\)。利用熟知的极限\\(\\displaystyle\\lim_{n\\to\\infty}\\sqrt[n]a=1\\)（\\(a>0\\)），可见若存在区间\\([\\alpha,\\beta]\\subseteq[a,b]\\)，使在这个区间上有\\[f(x)\\geqslant M,\\tag{10.10}\\]那么由\\[\\left(\\int_a^bf^n(x)\\,\\mathrm dx\\right)^{\\frac1n}\\geqslant\\left(\\int_\\alpha^\\beta f^n(x)\\,\\mathrm dx\\right)^{\\frac1n}\\geqslant M(\\beta-\\alpha)^{\\frac1n}\\to M\\ (n\\to\\infty),\\]问题便解决了。但\\(M\\)是函数\\(f\\)的最大值，因此一般来说(10.10)不可能成立。现在我们退而求其次，对\\(0<\\varepsilon<M\\)，将(10.10)中的\\(M\\)改为\\(M-\\varepsilon\\)则不难实现。下面就是将这个证法写出来而已。</p><p><strong>证</strong>  如果\\(f(x)\\equiv0\\)，则所证等式显然成立。否则，设\\(M=\\max\\{f(x)\\mid x\\in[a,b]\\}\\)，则\\(M>0\\)。</p><p>对\\(0<\\varepsilon<M,\\exists[\\alpha,\\beta]\\subseteq[a,b]\\)，使得\\[M-\\varepsilon\\leqslant f(x)\\leqslant M,\\qquad x\\in[\\alpha,\\beta].\\]于是有\\[\\left(\\int_a^bf^n(x)\\,\\mathrm dx\\right)^{\\frac1n}\\geqslant\\left(\\int_\\alpha^\\beta f^n(x)\\,\\mathrm dx\\right)^{\\frac1n}\\geqslant(M-\\varepsilon)(\\beta-\\alpha)^{\\frac1n}.\\]对于不等式\\[M(b-a)^{\\frac1n}\\geqslant\\left(\\int_a^bf^n(x)\\,\\mathrm dx\\right)^{\\frac1n}\\geqslant(M-\\varepsilon)(\\beta-\\alpha)^{\\frac1n},\\]利用上、下极限工具就得到\\[M\\geqslant\\varlimsup_{n\\to\\infty}\\left(\\int_a^bf^n(x)\\,\\mathrm dx\\right)^{\\frac1n}\\geqslant\\varliminf_{n\\to\\infty}\\left(\\int_a^bf^n(x)\\,\\mathrm dx\\right)^{\\frac1n}\\geqslant M-\\varepsilon.\\]从\\(\\varepsilon\\)的任意性可见上、下极限相等且等于\\(M\\)。\\(\\square\\)</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "最大值附近的局部下界与全区间上界形成夹逼，是积分极值估计的范例。"
  },
  {
    "id": "B10.2.6",
    "kind": "bex",
    "section": "s6.b",
    "order": 50,
    "label": "《习题课讲义》例题 10.2.6",
    "title": "Riemann 引理",
    "source": "《习题课讲义》物理页 p.330",
    "sourceBook": "workbook",
    "sourcePages": [
      330
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\in R[a,b]\\)，则\\[\\lim_{p\\to+\\infty}\\int_a^bf(x)\\sin px\\,\\mathrm dx=0,\\qquad\\lim_{p\\to+\\infty}\\int_a^bf(x)\\cos px\\,\\mathrm dx=0.\\]这个结论可以推广为</p>",
    "idea": [
      "先用阶梯函数或连续函数逼近可积函数，再对振荡积分分段估计。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-intermediate-value"
    ],
    "uses": [
      "T6.2.5",
      "T6.2.6"
    ],
    "links": {
      "uses": [
        "T6.2.5",
        "T6.2.6"
      ],
      "related": [],
      "problems": []
    },
    "star": true,
    "starWhy": "先逼近可积函数再估计振荡积分，展示‘简单函数证明—逼近推广’。"
  },
  {
    "id": "B10.3.2",
    "kind": "bex",
    "section": "s6.b",
    "order": 60,
    "label": "《习题课讲义》例题 10.3.2",
    "title": "连续点处的变限积分求导",
    "source": "《习题课讲义》物理页 p.333",
    "sourceBook": "workbook",
    "sourcePages": [
      333
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\in R[A,B]\\)，\\(a,b\\in(A,B)\\)是\\(f\\)的两个连续点，证明：\\[\\lim_{h\\to0}\\int_a^b\\frac{f(x+h)-f(x)}h\\,\\mathrm dx=f(b)-f(a).\\]</p>",
    "idea": [
      "对增量积分拆出 f(x₀)，余项用连续性在小区间内统一控制。"
    ],
    "techniques": [
      "tech-ftc",
      "tech-lagrange"
    ],
    "uses": [
      "T6.3.1",
      "T6.3.2",
      "T6.3.3"
    ],
    "links": {
      "uses": [
        "T6.3.1",
        "T6.3.2",
        "T6.3.3"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>证</strong>  要点是利用变量代换改变积分限，然后利用命题10.3.2计算如下：\\[\\begin{aligned}\n\\lim_{h\\to0}\\int_a^b\\frac{f(x+h)-f(x)}h\\,\\mathrm dx\n&=\\lim_{h\\to0}\\frac1h\\left(\\int_a^bf(x+h)\\,\\mathrm dx-\\int_a^bf(x)\\,\\mathrm dx\\right)\\\\\n&=\\lim_{h\\to0}\\frac1h\\left(\\int_{a+h}^{b+h}f(x)\\,\\mathrm dx-\\int_a^bf(x)\\,\\mathrm dx\\right)\\\\\n&=\\lim_{h\\to0}\\frac1h\\left(\\int_b^{b+h}f(x)\\,\\mathrm dx-\\int_a^{a+h}f(x)\\,\\mathrm dx\\right)\\\\\n&=f(b)-f(a).\\qquad\\square\n\\end{aligned}\\]</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B10.3.3",
    "kind": "bex",
    "section": "s6.b",
    "order": 70,
    "label": "《习题课讲义》例题 10.3.3",
    "title": "变限积分与函数方程",
    "source": "《习题课讲义》物理页 p.333–335",
    "sourceBook": "workbook",
    "sourcePages": [
      333,
      334,
      335
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\in C[a,b]\\)，且满足条件\\[\\int_a^bx^kf(x)\\,\\mathrm dx=0\\quad(k=0,1,\\cdots,n),\\]证明：函数\\(f\\)在\\((a,b)\\)内至少有\\(n+1\\)个不同的零点。</p>",
    "idea": [
      "写出差商，使用变限积分的连续性与连续点求导定理。"
    ],
    "techniques": [
      "tech-ftc",
      "tech-lagrange"
    ],
    "uses": [
      "T6.3.1",
      "T6.3.2",
      "T6.3.3"
    ],
    "links": {
      "uses": [
        "T6.3.1",
        "T6.3.2",
        "T6.3.3"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>证1</strong>  用数学归纳法。对于\\(n=0\\)，从\\(\\displaystyle\\int_a^bf(x)\\,\\mathrm dx=0\\)和\\(f\\in C[a,b]\\)可见\\(f\\)在\\((a,b)\\)上或变号，或恒等于0，因此至少有一个零点。</p><p>设对于\\(n\\)的结论已成立，我们讨论\\(n+1\\)的情况。引入辅助函数\\[F(x)=\\int_a^xf(t)\\,\\mathrm dt,\\]</p><p>这时\\(F(a)=0\\)。从\\(f\\)满足的条件\\(\\displaystyle\\int_a^bf(x)\\,\\mathrm dx=0\\)得到\\(F(b)=0\\)。又从分部积分可见对\\(k\\geqslant1\\)有\\[\\begin{aligned}\n\\int_a^bx^kf(x)\\,\\mathrm dx&=\\int_a^bx^k\\,\\mathrm dF(x)=x^kF(x)\\Big|_a^b-\\int_a^bkx^{k-1}F(x)\\,\\mathrm dx\\\\\n&=-\\int_a^bkx^{k-1}F(x)\\,\\mathrm dx,\n\\end{aligned}\\]因此有\\[\\int_a^bx^kf(x)\\,\\mathrm dx=0\\Longrightarrow\\int_a^bx^{k-1}F(x)\\,\\mathrm dx=0,\\quad k=1,\\cdots,n+1.\\]根据归纳假设，\\(F\\)在\\((a,b)\\)内至少有\\(n+1\\)个零点。将它们记为\\(x_1<x_2<\\cdots<x_{n+1}\\)。由于\\(a\\)和\\(b\\)又都是\\(F\\)的零点，改记\\(a=x_0,b=x_{n+2}\\)，并对\\([x_i,x_{i+1}],i=0,1,\\cdots,n+1\\)，用\\(n+2\\)次Rolle定理，就得到所要求的\\(n+2\\)个零点。\\(\\square\\)</p><p>下面再给出不利用变限积分的一个证明。</p><p><strong>证2</strong>  用反证法。设有一个\\(f\\)满足所有题设条件，但其零点个数不超过\\(n\\)。</p><p>这时\\(f\\)在\\([a,b]\\)内的任何闭子区间上不会恒等于0，因此从条件\\(\\displaystyle\\int_a^bf(x)\\,\\mathrm dx=0\\)可见\\(f\\)在区间\\([a,b]\\)上一定变号。</p><p>利用\\(f\\)的所有零点或其中的一部分，可以作出区间\\([a,b]\\)的一个分划\\[P=\\{x_0,x_1,\\cdots,x_k\\},\\]其中\\(x_0=a,x_k=b\\)，中间的\\(k-1\\)个分点都是\\(f\\)的零点，\\(f\\)在每个子区间上不变号，而在相邻的子区间上\\(f\\)的符号相反。</p><p>由反证法前提可见\\(k-1\\leqslant n\\)。</p><p>对于分划\\(P\\)可以构造辅助多项式\\[g(x)=(x-x_1)(x-x_2)\\cdots(x-x_{k-1}).\\]\\(g\\)关于分划\\(P\\)具有与\\(f\\)相同的性质：即在每个子区间上不变号，而在相邻的子区间上符号相反。这样就知道\\(f\\cdot g\\)在整个区间\\([a,b]\\)上不变号，因此\\[\\int_a^bf(x)g(x)\\,\\mathrm dx>0\\ (<0).\\]另一方面，由于\\(g\\)是次数不超过\\(n\\)的多项式，从题设条件可见上述积分应当等于0，从而引出矛盾。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B10.4.1",
    "kind": "bex",
    "section": "s6.b",
    "order": 80,
    "label": "《习题课讲义》例题 10.4.1",
    "title": "分部积分计算对数三角积分",
    "source": "《习题课讲义》物理页 p.337–338",
    "sourceBook": "workbook",
    "sourcePages": [
      337,
      338
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算\\(I=\\displaystyle\\int_0^{\\pi/2}\\sin x\\ln\\sin x\\,\\mathrm dx\\)。</p>",
    "idea": [
      "定积分换元要同步改变上下限；优先考虑对称、再现或递推。"
    ],
    "techniques": [
      "tech-definite-subst",
      "tech-parts"
    ],
    "uses": [
      "T6.4.1",
      "T6.4.3",
      "T6.4.5"
    ],
    "links": {
      "uses": [
        "T6.4.1",
        "T6.4.3",
        "T6.4.5"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解1</strong>  被积函数在\\(x=0\\)时没有定义，但是从\\(\\sin x\\sim x\\)（\\(x\\to0^+\\)）和\\(x\\ln x\\to0\\)（\\(x\\to0^+\\)）可以知道被积函数在\\(x=0\\)右侧有界。</p><p>如果如下分部积分，则有\\[I=\\int_0^{\\pi/2}\\ln\\sin x\\,\\mathrm d(-\\cos x)=-\\cos x\\ln\\sin x\\Big|_{0^+}^{\\pi/2}+\\int_0^{\\pi/2}\\cos x\\,\\mathrm d\\ln\\sin x.\\]由于右边第一项为无穷大，因此不能解决问题。克服这个困难的方法也很简单，只要将上面的\\(\\mathrm d(-\\cos x)\\)改为\\(\\mathrm d(1-\\cos x)\\)即可。利用\\(1-\\cos x\\sim\\dfrac12x^2\\)（\\(x\\to0\\)），就可计算如下：\\[\\begin{aligned}\nI&=\\int_0^{\\pi/2}\\ln\\sin x\\,\\mathrm d(1-\\cos x)\\\\\n&=(1-\\cos x)\\ln\\sin x\\Big|_{0^+}^{\\pi/2}-\\int_0^{\\pi/2}(1-\\cos x)\\,\\mathrm d(\\ln\\sin x)\\\\\n&=-\\int_0^{\\pi/2}(1-\\cos x)\\frac{\\cos x}{\\sin x}\\,\\mathrm dx=-\\int_0^{\\pi/2}\\frac{\\sin x\\cos x}{1+\\cos x}\\,\\mathrm dx\\\\\n&=\\int_0^{\\pi/2}\\left(-\\sin x+\\frac{\\sin x}{1+\\cos x}\\right)\\mathrm dx\\\\\n&=[\\cos x-\\ln(1+\\cos x)]\\Big|_0^{\\pi/2}=\\ln2-1.\\qquad\\square\n\\end{aligned}\\]<strong>解2</strong>  从作代换\\(x=2t\\)开始可计算如下</p><p>\\[\\begin{aligned}\n&\\int_0^{\\pi/2}\\sin x\\ln\\sin x\\,\\mathrm dx\\\\\n={}&\\int_0^{\\pi/4}2\\sin2t\\ln\\sin2t\\,\\mathrm dt\\\\\n={}&2\\ln2\\int_0^{\\pi/4}\\sin2t\\,\\mathrm dt+\\int_0^{\\pi/4}2\\sin2t\\ln\\sin t\\,\\mathrm dt+\\int_0^{\\pi/4}2\\sin2t\\ln\\cos t\\,\\mathrm dt\n\\end{aligned}\\]（对第一个积分作代换\\(2t=x\\)，对最后一个积分作代换\\(s=\\dfrac\\pi2-t\\)）\\[=\\ln2+\\int_0^{\\pi/4}2\\sin2t\\ln\\sin t\\,\\mathrm dt+\\int_{\\pi/4}^{\\pi/2}2\\sin2s\\ln\\sin s\\,\\mathrm ds\\]（利用定积分与积分变量无关的特点合并两个积分）\\[=\\ln2+\\int_0^{\\pi/2}4\\sin t\\cos t\\ln\\sin t\\,\\mathrm dt\\]（对积分再作代换\\(\\sin t=u\\)）\\[\\begin{aligned}\n&=\\ln2+\\int_0^14u\\ln u\\,\\mathrm du\\\\\n&=\\ln2+2u^2\\ln u\\Big|_{0^+}^1-\\int_0^12u\\,\\mathrm du=\\ln2-1.\\qquad\\square\n\\end{aligned}\\]<strong>注1</strong>  本题解1中处理分部积分的方法具有普遍意义，因此要再强调一下。具体来说，由于两个不同的原函数之间只差一个常值函数，因此在分部积分公式(10.11)中左边的\\(u(x)\\,\\mathrm dv(x)\\)可改为\\(u(x)\\,\\mathrm d(v(x)+c)\\)，其中\\(c\\)待定。利用这一点灵活性可以解决不少问题。</p><p><strong>注2</strong>  有的文献将本题与广义积分中的Euler积分\\(\\displaystyle\\int_0^{\\pi/2}\\ln\\sin x\\,\\mathrm dx\\)（见例题12.3.4）相联系。实际上本题是常义积分，且有初等原函数，这与Euler积分的情况并不相同。但是本题的解2确实与例题12.3.4的解2中的方法类似。</p><p>下面是一个简单的题，但其中还是有不少知识点需要注意。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B10.4.4",
    "kind": "bex",
    "section": "s6.b",
    "order": 90,
    "label": "《习题课讲义》例题 10.4.4",
    "title": "振荡变限积分在零点的导数",
    "source": "《习题课讲义》物理页 p.340",
    "sourceBook": "workbook",
    "sourcePages": [
      340
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(F(x)=\\displaystyle\\int_0^x\\sin\\frac1t\\,\\mathrm dt\\)，求\\(F'(0)\\)。</p>",
    "idea": [
      "差商中先处理振荡主部，再利用有界性和积分估计证明导数。"
    ],
    "techniques": [
      "tech-definite-subst",
      "tech-parts"
    ],
    "uses": [
      "T6.4.1",
      "T6.4.3",
      "T6.4.5"
    ],
    "links": {
      "uses": [
        "T6.4.1",
        "T6.4.3",
        "T6.4.5"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  由于\\(x=0\\)是被积函数的第二类间断点，不能用对变动上限求导的方法来求\\(F'(0)\\)，而只能按照定义来计算导数。根据定义\\(F(0)=0\\)，而当\\(x\\ne0\\)时，由分部积分公式可以得到\\[\\begin{aligned}\nF(x)&=\\int_0^xt^2\\,\\mathrm d\\cos\\frac1t=t^2\\cos\\frac1t\\Big|_0^x-\\int_0^x\\cos\\frac1t\\,\\mathrm d(t^2)\\\\\n&=x^2\\cos\\frac1x-\\int_0^x2t\\cos\\frac1t\\,\\mathrm dt.\n\\end{aligned}\\tag{10.14}\\]按照导数的定义计算极限：\\[F'(0)=\\lim_{x\\to0}\\frac{F(x)-F(0)}x=\\lim_{x\\to0^+}x\\cos\\frac1x-\\lim_{x\\to0^+}\\frac{\\displaystyle\\int_0^x2t\\cos\\frac1t\\,\\mathrm dt}{x}.\\]右边的第一项极限明显为0。第二项是\\(\\dfrac00\\)的不定式，用L'Hospital法则就得到结果是0。因此\\(F'(0)=0\\)。\\(\\square\\)</p><p><strong>注</strong>  \\(F'(0)\\)的计算也可以如下进行：虽然函数\\(2t\\cos\\dfrac1t\\)在\\(t=0\\)没有定义，但是可以补充定义在该点的函数值为0。这时(10.14)中最后一个积分的被积函数在\\(t=0\\)连续，从而可以直接用命题10.3.2。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B10.4.6",
    "kind": "bex",
    "section": "s6.b",
    "order": 100,
    "label": "《习题课讲义》例题 10.4.6",
    "title": "区间再现计算 x sin x 积分",
    "source": "《习题课讲义》物理页 p.341–342",
    "sourceBook": "workbook",
    "sourcePages": [
      341,
      342
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算\\(I=\\displaystyle\\int_0^\\pi\\frac{x\\sin x}{1+\\cos^2x}\\,\\mathrm dx\\)。</p>",
    "idea": [
      "作 x↦π−x，将原积分与再现积分相加，消去分子中的 x。"
    ],
    "techniques": [
      "tech-definite-subst",
      "tech-parts"
    ],
    "uses": [
      "T6.4.1",
      "T6.4.3",
      "T6.4.5"
    ],
    "links": {
      "uses": [
        "T6.4.1",
        "T6.4.3",
        "T6.4.5"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解1</strong>  用命题10.4.6先计算\\[\\frac{x\\sin x}{1+\\cos^2x}+\\frac{(\\pi-x)\\sin(\\pi-x)}{1+\\cos^2(\\pi-x)}=\\frac{\\pi\\sin x}{1+\\cos^2x},\\]因此就有\\[I=\\int_0^{\\pi/2}\\frac{\\pi\\sin x}{1+\\cos^2x}\\,\\mathrm dx=-\\pi\\arctan(\\cos x)\\Big|_0^{\\pi/2}=\\frac{\\pi^2}{4}.\\qquad\\square\\]<strong>解2</strong>  本题中所利用的对称性可以如下理解：由于被积函数\\(f\\)中除去因子\\(x\\)后的部分关于直线\\(x=\\dfrac\\pi2\\)为偶函数，而因子\\(x\\)关于点\\(\\left(\\dfrac\\pi2,\\dfrac\\pi2\\right)\\)是奇函数，因此如</p><p>果将因子\\(x\\)换为\\(x-\\dfrac\\pi2\\)，整个被积函数就是关于区间中点的奇函数。从命题10.4.5知其积分为0，因此也可如下计算：\\[\\begin{aligned}\nI&=\\int_0^\\pi\\frac{\\left(x-\\dfrac\\pi2\\right)\\sin x}{1+\\cos^2x}\\,\\mathrm dx+\\frac\\pi2\\int_0^\\pi\\frac{\\sin x}{1+\\cos^2x}\\,\\mathrm dx\\\\\n&=\\pi\\int_0^{\\pi/2}\\frac{\\sin x}{1+\\cos^2x}\\,\\mathrm dx=-\\pi\\arctan(\\cos x)\\Big|_0^{\\pi/2}=\\frac{\\pi^2}{4}.\\qquad\\square\n\\end{aligned}\\]</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "区间再现后相加消去 x，体现定积分对称性优于直接求原函数。"
  },
  {
    "id": "B10.4.7",
    "kind": "bex",
    "section": "s6.b",
    "order": 110,
    "label": "《习题课讲义》例题 10.4.7",
    "title": "区间再现计算对数积分",
    "source": "《习题课讲义》物理页 p.342",
    "sourceBook": "workbook",
    "sourcePages": [
      342
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算\\(I=\\displaystyle\\int_0^1\\frac{\\ln(1+x)}{1+x^2}\\,\\mathrm dx\\)。</p>",
    "idea": [
      "用 x↦1/x 或区间再现制造同一积分，再利用对称性求值。"
    ],
    "techniques": [
      "tech-definite-subst",
      "tech-parts"
    ],
    "uses": [
      "T6.4.1",
      "T6.4.3",
      "T6.4.5"
    ],
    "links": {
      "uses": [
        "T6.4.1",
        "T6.4.3",
        "T6.4.5"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  作代换\\(x=\\tan t,\\mathrm dx=\\sec^2t\\,\\mathrm dt\\)，就得到\\[I=\\int_0^1\\frac{\\ln(1+x)}{1+x^2}\\,\\mathrm dx=\\int_0^{\\pi/4}\\ln(1+\\tan t)\\,\\mathrm dt.\\tag{10.15}\\]用命题10.4.6计算上式的最后一个积分。先计算\\[\\begin{aligned}\n\\ln(1+\\tan t)+\\ln\\left[1+\\tan\\left(\\frac\\pi4-t\\right)\\right]\n&=\\ln(1+\\tan t)+\\ln\\left(1+\\frac{1-\\tan t}{1+\\tan t}\\right)\\\\\n&=\\ln(1+\\tan t)+\\ln\\frac2{1+\\tan t}=\\ln2,\n\\end{aligned}\\]然后就得到\\[I=\\int_0^{\\pi/8}\\ln2\\,\\mathrm dx=\\frac\\pi8\\ln2.\\qquad\\square\\]</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B10.4.9",
    "kind": "bex",
    "section": "s6.b",
    "order": 120,
    "label": "《习题课讲义》例题 10.4.9",
    "title": "Wallis 积分递推",
    "source": "《习题课讲义》物理页 p.343",
    "sourceBook": "workbook",
    "sourcePages": [
      343
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算\\(I_n=\\displaystyle\\int_0^{\\pi/2}\\sin^nx\\,\\mathrm dx=\\int_0^{\\pi/2}\\cos^nx\\,\\mathrm dx\\)。</p>",
    "idea": [
      "分部积分把 Iₙ 降到 Iₙ₋₂，按奇偶分别写出边界值。"
    ],
    "techniques": [
      "tech-parts-recurrence",
      "tech-parts"
    ],
    "uses": [
      "T6.4.1",
      "T6.4.3",
      "T6.4.5"
    ],
    "links": {
      "uses": [
        "T6.4.1",
        "T6.4.3",
        "T6.4.5"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  两个积分相等可以由换元\\(t=\\dfrac\\pi2-x\\)得到。由定积分的分部积分法，\\[\\begin{aligned}\nI_n&=\\int_0^{\\pi/2}\\sin^{n-1}x\\,\\mathrm d(-\\cos x)=-\\sin^{n-1}x\\cos x\\Big|_0^{\\pi/2}+\\int_0^{\\pi/2}\\cos x\\,\\mathrm d(\\sin^{n-1}x)\\\\\n&=(n-1)\\int_0^{\\pi/2}\\sin^{n-2}x\\cos^2x\\,\\mathrm dx=(n-1)I_{n-2}-(n-1)I_n,\n\\end{aligned}\\]移项后得递推公式：\\[I_n=\\frac{n-1}{n}I_{n-2}\\quad(n\\geqslant2).\\]重复使用上述公式，由于\\[I_0=\\int_0^{\\pi/2}\\mathrm dx=\\frac\\pi2,\\qquad I_1=\\int_0^{\\pi/2}\\sin x\\,\\mathrm dx=1,\\]就得到\\[I_n=\\begin{cases}\\dfrac{(n-1)!!}{n!!},&n\\text{为奇数},\\\\[7pt]\\dfrac{(n-1)!!}{n!!}\\cdot\\dfrac\\pi2,&n\\text{为偶数}.\\end{cases}\\tag{10.16}\\]\\(\\square\\)</p><p><strong>注</strong>  请初学者注意，在定积分的计算中，公式(10.16)经常有用，因此需要记住这个公式并能熟练应用。此外，\\(I_n\\)在\\(n\\)为奇数和偶数时的表达式不同是今后导出Wallis公式（命题11.4.1）的关键。</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "Wallis 积分递推是分部积分、奇偶分类与边界初值的综合代表。"
  },
  {
    "id": "B10.5.2",
    "kind": "bex",
    "section": "s6.b",
    "order": 130,
    "label": "《习题课讲义》例题 10.5.2",
    "title": "周期函数积分的平移不变性",
    "source": "《习题课讲义》物理页 p.348–349",
    "sourceBook": "workbook",
    "sourcePages": [
      348,
      349
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\)是周期为\\(T\\)的可积函数，证明：对于任意实数\\(a\\)，成立\\[\\int_a^{a+T}f(x)\\,\\mathrm dx=\\int_0^Tf(x)\\,\\mathrm dx.\\]</p>",
    "idea": [
      "利用周期或对称结构移动积分区间，再合并相同被积式。"
    ],
    "techniques": [
      "tech-classical-integrals",
      "tech-definite-subst"
    ],
    "uses": [
      "T6.4.3",
      "T6.4.4"
    ],
    "links": {
      "uses": [
        "T6.4.3",
        "T6.4.4"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>证</strong>  定义函数\\(F(a)=\\displaystyle\\int_a^{a+T}f(x)\\,\\mathrm dx,a\\in(-\\infty,+\\infty)\\)。则\\[F'(a)=\\left(\\int_0^{a+T}f(x)\\,\\mathrm dx-\\int_0^af(x)\\,\\mathrm dx\\right)'=f(a+T)-f(a)=0.\\]因此\\(F(a)\\equiv C\\)（\\(C\\)为常数），又\\(C=F(0)=\\displaystyle\\int_0^Tf(x)\\,\\mathrm dx\\)，所以\\[\\int_a^{a+T}f(x)\\,\\mathrm dx=C=\\int_0^Tf(x)\\,\\mathrm dx.\\qquad\\square\\]</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B11.2.1",
    "kind": "bex",
    "section": "s6.b",
    "order": 140,
    "label": "《习题课讲义》例题 11.2.1",
    "title": "Hadamard 积分不等式",
    "source": "《习题课讲义》物理页 p.361–362",
    "sourceBook": "workbook",
    "sourcePages": [
      361,
      362
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\)是\\((a,b)\\)上的下凸函数，则对每一对\\(x_1,x_2\\in(a,b),x_1<x_2\\)，有\\[f\\left(\\frac{x_1+x_2}2\\right)\\leqslant\\frac1{x_2-x_1}\\int_{x_1}^{x_2}f(t)\\,\\mathrm dt\\leqslant\\frac{f(x_1)+f(x_2)}2.\\tag{11.7}\\]从图11.4上可以看出Hadamard不等式具有明显的几何意义。由于\\(f\\)是\\([a,b]\\)上的下凸函数，曲线段\\(y=f(x)\\ (x_1\\leqslant x\\leqslant x_2)\\)位于曲线过点\\(\\left(\\frac12(x_1+x_2),f\\left(\\frac12(x_1+x_2)\\right)\\right)\\)的切线段上方\\footnote见命题8.4.5。若\\(f\\)于该点不可导，则用8.4.2小节的题11中的支撑线代替切线。，并位于连接点\\((x_1,f(x_1))\\)与点\\((x_2,f(x_2))\\)</p>的直线段下方，因此曲线段\\(y=f(x)\\ (x_1\\leqslant x\\leqslant x_2)\\)与直线\\(x=x_1,x=x_2\\)及\\(x\\)轴围成的曲边梯形面积应在上述两直线段分别与直线\\(x=x_1,x=x_2\\)及\\(x\\)轴围成的两个梯形的面积之间。<aside class=\"source-figure-note\"><strong>图11.4</strong>　此图为 TikZ 矢量原图；请点击本页右上方“教材原页核对”查看完整图形。</aside>",
    "idea": [
      "把点态凸性或导数估计积分，保持不等号方向并检查等号条件。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-jensen"
    ],
    "uses": [
      "T6.2.5",
      "T6.2.6"
    ],
    "links": {
      "uses": [
        "T6.2.5",
        "T6.2.6"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>证</strong>  从命题8.4.2知道\\(f\\)连续，因此可积性没有问题。注意到点\\(\\frac12(x_1+x_2)\\)不仅是\\(x_1\\)和\\(x_2\\)的中点，同时也是\\(x_1+\\lambda(x_2-x_1)\\)和\\(x_2-\\lambda(x_2-x_1)\\)的中点，其中\\(\\lambda\\in[0,1]\\)。利用\\(f\\)为下凸函数，则就有不等式\\[\\frac12[f(x_1+\\lambda(x_2-x_1))+f(x_2-\\lambda(x_2-x_1))]\\geqslant f\\left(\\frac{x_1+x_2}2\\right).\\tag{11.8}\\]将上式两边对\\(\\lambda\\)从0到1积分，经计算后就可以得到\\[\\frac1{x_2-x_1}\\int_{x_1}^{x_2}f(t)\\,\\mathrm dt\\geqslant f\\left(\\frac{x_1+x_2}2\\right).\\tag{11.9}\\]另一方面，由\\(f\\)是下凸函数又可得到\\[\\begin{aligned}\n\\frac1{x_2-x_1}\\int_{x_1}^{x_2}f(t)\\,\\mathrm dt\n&=\\int_0^1f(\\lambda x_2+(1-\\lambda)x_1)\\,\\mathrm d\\lambda\\\\\n&\\leqslant\\int_0^1[\\lambda f(x_2)+(1-\\lambda)f(x_1)]\\,\\mathrm d\\lambda\\\\\n&=\\frac{f(x_1)+f(x_2)}2.\\hfill\\square\n\\end{aligned}\\]<strong>注</strong>  Hadamard不等式(11.7)含有左边和右边的两个不等式。可以证明，其中每一个不等式都是函数下凸的充分必要条件。还可以证明，若其中任何一个不等式对所有\\(x_1,x_2\\in(a,b)\\)成立等号，则\\(f\\)只能是线性函数（留作本章第二组参考题7）。</p><p>第二个重要的凸函数不等式可以从命题8.4.7（Jensen不等式）取极限得到：</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B11.2.3",
    "kind": "bex",
    "section": "s6.b",
    "order": 150,
    "label": "《习题课讲义》例题 11.2.3",
    "title": "用积分估计导函数",
    "source": "《习题课讲义》物理页 p.365",
    "sourceBook": "workbook",
    "sourcePages": [
      365
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\in C^1[a,b]\\)，且\\(f(a)=0\\)，证明：\\[\\int_a^bf^2(x)\\,\\mathrm dx\\leqslant\\frac{(b-a)^2}{2}\\int_a^b(f'(x))^2\\,\\mathrm dx.\\]</p>",
    "idea": [
      "把点态凸性或导数估计积分，保持不等号方向并检查等号条件。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-jensen"
    ],
    "uses": [
      "T6.2.5",
      "T6.2.6"
    ],
    "links": {
      "uses": [
        "T6.2.5",
        "T6.2.6"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>证</strong>  利用条件\\(f(a)=0\\)可以写出\\[f(x)=\\int_a^xf'(t)\\,\\mathrm dt,\\]然后用Schwarz不等式作如下估计：\\[f^2(x)=\\left(\\int_a^xf'(t)\\,\\mathrm dt\\right)^2\\leqslant\\left(\\int_a^x(f'(x))^2\\,\\mathrm dx\\right)(x-a)\\leqslant(x-a)\\int_a^b(f'(x))^2\\,\\mathrm dx,\\]再将两边对\\(x\\)从\\(a\\)到\\(b\\)积分就得到所求的结果。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B11.3.1",
    "kind": "bex",
    "section": "s6.b",
    "order": 160,
    "label": "《习题课讲义》例题 11.3.1",
    "title": "sin x/x 的积分估计",
    "source": "《习题课讲义》物理页 p.371–372",
    "sourceBook": "workbook",
    "sourcePages": [
      371,
      372
    ],
    "sourceFormat": "latex",
    "problem": "<p>估计积分\\(I=\\displaystyle\\int_a^b\\frac{\\sin x}{x}\\,\\mathrm dx\\)的值，其中\\(0<a<b\\)。</p>",
    "idea": [
      "按振荡符号分段，用第二中值定理或分部积分获得量级估计。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-parts"
    ],
    "uses": [
      "T6.2.5",
      "T6.2.8"
    ],
    "links": {
      "uses": [
        "T6.2.5",
        "T6.2.8"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  如果利用\\(|\\sin x|\\leqslant|x|\\)，则只能得到\\[|I|\\leqslant b-a.\\tag{11.17}\\]这个估计在\\(b-a\\)较大时当然很差。</p><p>利用积分第一中值定理，由于因子\\(1/x\\)不变号，就得到\\[|I|=\\left|\\sin\\xi\\int_a^b\\frac{\\mathrm dx}{x}\\right|\\leqslant\\int_a^b\\frac{\\mathrm dx}{x}\n=\\ln\\frac ba=\\ln\\left(1+\\frac{b-a}{a}\\right)<\\frac ba-1.\\tag{11.18}\\]如果\\(a>1\\)，则这个估计比(11.17)要好。但是对于\\(b-a\\)很大的情况仍然不好。</p><p>利用积分第二中值定理和因子\\(1/x\\)单调非负，就有\\[|I|=\\left|\\frac1a\\int_a^\\xi\\sin x\\,\\mathrm dx\\right|\\leqslant\\frac1a|\\cos\\xi-\\cos a|\\leqslant\\frac2a.\\tag{11.19}\\]如果\\(a>1\\)，则对于\\(b-a\\)很大的情况这个估计明显比前两个要好。观察该被积函数的特性（其图像见图4.2(a)），当积分区间较大时，必须将\\(\\sin x\\)所起的正负抵消的作用考虑进去，而不能如前两个估计那样只利用\\(|\\sin x|\\leqslant|x|\\)和\\(|\\sin x|\\leqslant1\\)。这就是估计(11.19)优于它们的理由所在。</p><p>估计(11.19)与区间右端无关。下面一个估计则对任何\\(0\\leqslant a<b\\)都成立：\\[\\left|\\int_a^b\\frac{\\sin x}{x}\\,\\mathrm dx\\right|<3.\\tag{11.20}\\]这里不妨设\\(0\\leqslant a<1<b\\)，否则下面的估计更为简单。这时将积分拆开，并利用(11.17)和(11.19)就得到\\[|I|\\leqslant\\left|\\int_a^1\\frac{\\sin x}{x}\\,\\mathrm dx\\right|+\\left|\\int_1^b\\frac{\\sin x}{x}\\,\\mathrm dx\\right|<1+2=3.\\tag{11.21}\\]\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B11.3.2",
    "kind": "bex",
    "section": "s6.b",
    "order": 170,
    "label": "《习题课讲义》例题 11.3.2",
    "title": "振荡积分的符号与估计",
    "source": "《习题课讲义》物理页 p.372–373",
    "sourceBook": "workbook",
    "sourcePages": [
      372,
      373
    ],
    "sourceFormat": "latex",
    "problem": "<p>估计定积分\\(I=\\displaystyle\\int_{100\\pi}^{200\\pi}\\frac{\\sin x}{x}\\,\\mathrm dx\\)的值。</p>",
    "idea": [
      "按振荡符号分段，用第二中值定理或分部积分获得量级估计。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-parts"
    ],
    "uses": [
      "T6.2.5",
      "T6.2.8"
    ],
    "links": {
      "uses": [
        "T6.2.5",
        "T6.2.8"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解1</strong>  将积分区间按\\(\\pi\\)的整倍数拆开，就不难证明\\(I>0\\)（细节从略）。又利用上面已有的估计式(11.19)，就得到[27]中的答案：\\[I=\\frac{\\theta}{50\\pi},\\qquad0<\\theta\\leqslant1.\\hfill\\square\\]<strong>解2</strong>  利用被积函数的分母大于\\(100\\pi\\)，而如下分部积分后会变得更大，就有\\[\\begin{aligned}\nI&=\\left.\\left(-\\frac{\\cos x}{x}-\\frac{\\sin x}{x^2}\\right)\\right|_{100\\pi}^{200\\pi}\n-2\\int_{100\\pi}^{200\\pi}\\frac{\\sin x}{x^3}\\,\\mathrm dx\\\\\n&=\\frac1{200\\pi}-2\\int_{100\\pi}^{200\\pi}\\frac{\\sin x}{x^3}\\,\\mathrm dx.\n\\end{aligned}\\]对于右边的积分用积分第二中值定理估计，就有\\[\\left|I-\\frac1{200\\pi}\\right|\\leqslant\\frac2{10^6\\pi^3}\\left|\\int_{100\\pi}^{\\xi}\\sin x\\,\\mathrm dx\\right|\n\\leqslant\\frac4{10^6\\pi^3}\\approx0.129\\times10^{-6}.\\]也就是说积分\\(I\\approx\\dfrac1{200\\pi}\\approx0.00159\\)。\\(\\square\\)</p><p><strong>注</strong>  用Mathematica计算得到\\(I\\approx0.00159149\\)。实际上，如果对上面的最后一个积分再用分部积分和第二中值定理，则可以得到更为精确的近似值。</p><p>各种不等式在估计中都可能有用。其中Cauchy不等式与Schwarz不等式更是常用的工具。例如，椭圆\\(\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}=1\\ (a,b>0)\\)的周长为\\[s=4\\int_0^{\\pi/2}\\sqrt{a^2\\sin^2t+b^2\\cos^2t}\\,\\mathrm dt,\\]</p><p>其中被积函数的原函数不是初等函数，因此不可能用Newton-Leibniz公式来计算（可参看[50]中的138—142页）。下面我们分别用Schwarz不等式和Cauchy不等式来估计这个积分的上界和下界。它们的平均值即是在某些数学手册中关于椭圆周长的近似公式之一。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B11.4.1",
    "kind": "bex",
    "section": "s6.b",
    "order": 180,
    "label": "《习题课讲义》例题 11.4.1",
    "title": "把离散和化为 Riemann 和",
    "source": "《习题课讲义》物理页 p.378",
    "sourceBook": "workbook",
    "sourcePages": [
      378
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算数列\\(\\{a_n\\}\\)的极限，其中通项为\\[a_n=\\frac1{n+1}+\\frac1{n+2}+\\cdots+\\frac1{2n}.\\]</p>",
    "idea": [
      "抽出 1/n 作为分割长度，把剩余因子识别为标记点函数值。"
    ],
    "techniques": [
      "tech-riemann-sum",
      "tech-classical-integrals"
    ],
    "uses": [
      "D6.1.1",
      "T6.1.1"
    ],
    "links": {
      "uses": [
        "D6.1.1",
        "T6.1.1"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  这里用定积分方法的计算非常简单：\\[\\begin{aligned}\n\\lim_{n\\to\\infty}a_n&=\\lim_{n\\to\\infty}\\frac1n\\left(\\frac1{1+\\frac1n}+\\frac1{1+\\frac2n}+\\cdots+\\frac1{1+\\frac nn}\\right)\\\\\n&=\\int_0^1\\frac{\\mathrm dx}{1+x}=\\ln2.\\hfill\\square\n\\end{aligned}\\]<strong>注</strong>  在过去对于本题已经有了两个解法。这就是例题2.5.4，其中以Euler常数的命题2.5.6为工具，以及2.8.3小节中巧用夹逼定理的方法。本节的解法虽然需要积分学的知识，但思路要简明得多。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B11.4.2",
    "kind": "bex",
    "section": "s6.b",
    "order": 190,
    "label": "《习题课讲义》例题 11.4.2",
    "title": "n 次根阶乘：对数化和积分",
    "source": "《习题课讲义》物理页 p.378–379",
    "sourceBook": "workbook",
    "sourcePages": [
      378,
      379
    ],
    "sourceFormat": "latex",
    "problem": "<p>证明：\\(\\displaystyle\\lim_{n\\to\\infty}\\frac{\\sqrt[n]{n!}}{n}=\\frac1{\\mathrm e}\\)。</p>",
    "idea": [
      "取对数把阶乘变为和，再识别 [0,1] 上 log x 的反常积分。"
    ],
    "techniques": [
      "tech-riemann-sum",
      "tech-improper-limit"
    ],
    "uses": [
      "D6.1.1",
      "T6.1.1"
    ],
    "links": {
      "uses": [
        "D6.1.1",
        "T6.1.1"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>证1</strong>  取对数后就不难写成积分和式：\\[\\ln\\frac{\\sqrt[n]{n!}}{n}=\\frac1n\\ln(n!)-\\ln n=\\frac1n\\sum_{k=1}^n\\ln k-\\frac1n\\sum_{k=1}^n\\ln n=\\frac1n\\sum_{k=1}^n\\ln\\left(\\frac kn\\right).\\]令\\(n\\to\\infty\\)，注意到上式右端的极限为\\(\\displaystyle\\int_0^1\\ln x\\,\\mathrm dx=-1\\)，便得到\\[\\lim_{n\\to\\infty}\\frac{\\sqrt[n]{n!}}{n}=\\frac1{\\mathrm e}.\\hfill\\square\\]<strong>注</strong>  这个题在过去已有几种解法（见例题2.5.3）。这里的方法从思路上是清楚的，但是函数\\(\\ln x\\)在\\(x=0\\)右侧邻近无界，因此所涉及的积分是第十二章中的广义积分。而用和式取极限计算广义积分是要另行讨论的问题（见例题12.1.1）。</p><p>不用积分和式的方法，也可以用积分估计证明如下。</p><p><strong>证2</strong>  由于对数函数单调增加，因而成立不等式\\[\\sum_{k=1}^{n-1}\\ln k<\\int_1^n\\ln x\\,\\mathrm dx<\\sum_{k=2}^n\\ln k,\\]</p><p>这就是\\[\\ln(n-1)!<\\left.(x\\ln x-x)\\right|_1^n=n\\ln n-n+1<\\ln n!,\\]整理后得到关于\\(n!\\)的双边不等式：\\[\\mathrm e\\left(\\frac n{\\mathrm e}\\right)^n<n!<n\\mathrm e\\left(\\frac n{\\mathrm e}\\right)^n.\\]开\\(n\\)次根后取极限，利用\\(\\displaystyle\\lim_{n\\to\\infty}\\sqrt[n]{\\mathrm e}=1,\\lim_{n\\to\\infty}\\sqrt[n]{n}=1\\)，即可达到目的。\\(\\square\\)</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "对数化把阶乘转为 Riemann 和，连接离散渐近与反常积分。"
  },
  {
    "id": "B11.4.3",
    "kind": "bex",
    "section": "s6.b",
    "order": 200,
    "label": "《习题课讲义》例题 11.4.3",
    "title": "Riemann 和综合极限",
    "source": "《习题课讲义》物理页 p.379",
    "sourceBook": "workbook",
    "sourcePages": [
      379
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算极限\\[\\lim_{n\\to\\infty}\\left[\\left(1+\\frac1n\\right)\\sin\\frac{\\pi}{n^2}+\\left(1+\\frac2n\\right)\\sin\\frac{2\\pi}{n^2}+\\cdots+\\left(1+\\frac nn\\right)\\sin\\frac{n\\pi}{n^2}\\right].\\]</p>",
    "idea": [
      "抽出分割长度并识别标记点，再使用 Riemann 和或经典积分公式。"
    ],
    "techniques": [
      "tech-riemann-sum",
      "tech-classical-integrals"
    ],
    "uses": [
      "D6.1.1",
      "T6.1.1"
    ],
    "links": {
      "uses": [
        "D6.1.1",
        "T6.1.1"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  记表达式为\\(a_n\\)。由Taylor公式，我们有\\[\\sin\\frac{k\\pi}{n^2}=\\frac{k\\pi}{n^2}+o\\left(\\left(\\frac{k}{n^2}\\right)^2\\right)=\\frac{k\\pi}{n^2}+o\\left(\\frac1{n^2}\\right),\\quad k=1,2,\\cdots,n.\\]因此可计算如下：\\[\\begin{aligned}\n\\lim_{n\\to\\infty}a_n&=\\lim_{n\\to\\infty}\\left[\\sum_{k=1}^n\\left(1+\\frac kn\\right)\\cdot\\frac{k\\pi}{n^2}+o\\left(\\frac1n\\right)\\right]\\\\\n&=\\lim_{n\\to\\infty}\\sum_{k=1}^n\\frac\\pi n\\cdot\\frac kn\\cdot\\left(1+\\frac kn\\right)\\\\\n&=\\int_0^1\\pi x(1+x)\\,\\mathrm dx=\\frac56\\pi.\\hfill\\square\n\\end{aligned}\\]</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B12.2.1",
    "kind": "bex",
    "section": "s6.b",
    "order": 210,
    "label": "《习题课讲义》例题 12.2.1",
    "title": "由收敛控制被积函数",
    "source": "《习题课讲义》物理页 p.396–397",
    "sourceBook": "workbook",
    "sourcePages": [
      396,
      397
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\)在\\([a,+\\infty)\\ (a>1)\\)上内闭可积，且已知广义积分\\[\\int_a^{+\\infty}xf(x)\\,\\mathrm dx\\]收敛，证明：广义积分\\(\\displaystyle\\int_a^{+\\infty}f(x)\\,\\mathrm dx\\)也收敛。</p>",
    "idea": [
      "先定位奇点和渐近主部，再分别使用比较、Dirichlet 或 Abel 判别。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "uses": [
      "D6.7.1",
      "P6.8.2",
      "T6.8.1",
      "T6.8.2"
    ],
    "links": {
      "uses": [
        "D6.7.1",
        "P6.8.2",
        "T6.8.1",
        "T6.8.2"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>证</strong>  如果\\(f\\)非负，则可以写出不等式\\[0\\leqslant\\int_a^Af(x)\\,\\mathrm dx\\leqslant\\int_a^Ax f(x)\\,\\mathrm dx,\\]其中两个积分作为变上限\\(A\\)的函数都是单调增加函数。由于右边在\\(A\\to+\\infty\\)时存在极限，中间的积分作为\\(A\\in[a,+\\infty)\\)的函数就是有上界的单调增加函数，因此当\\(A\\to+\\infty\\)时也有极限。这就证明了\\(f\\)在区间\\([a,+\\infty)\\)上的广义积分收敛。对于\\(f\\)非正情况的讨论是类似的。这就是比较判别法。</p><p>但是当\\(f\\)为变号函数时，上面的比较方法不能直接使用\\footnote如果\\(f\\)绝对可积，则比较方法还可以用。。这时需要两个新的工具：(1) 广义积分的Cauchy收敛准则，(2) 积分第二中值定理。</p><p>任取\\(a<A<A'\\)，对于积分\\[\\left|\\int_A^{A'}f(x)\\,\\mathrm dx\\right|=\\left|\\int_A^{A'}xf(x)\\cdot\\frac1x\\,\\mathrm dx\\right|,\\]利用右边积分号下第二个因子\\(1/x\\)单调且非负，就有\\(\\xi\\in(A,A')\\)，使得成立\\[\\left|\\int_A^{A'}f(x)\\,\\mathrm dx\\right|=\\left|\\frac1A\\int_A^\\xi xf(x)\\,\\mathrm dx\\right|,\\]然后利用条件就可以使得左边的积分当\\(A,A'\\)充分大时小于事先给定的\\(\\varepsilon>0\\)，因此\\(f\\)在\\([a,+\\infty)\\)上广义可积。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B12.2.3",
    "kind": "bex",
    "section": "s6.b",
    "order": 220,
    "label": "《习题课讲义》例题 12.2.3",
    "title": "sin x/xᵖ：绝对与条件收敛",
    "source": "《习题课讲义》物理页 p.401",
    "sourceBook": "workbook",
    "sourcePages": [
      401
    ],
    "sourceFormat": "latex",
    "problem": "<p>讨论广义积分\\(\\displaystyle\\int_0^{+\\infty}\\frac{\\sin x}{x^p}\\,\\mathrm dx\\ (p>0)\\)的敛散性，对于收敛的情况还要判别是条件收敛还是绝对收敛。</p>",
    "idea": [
      "分段讨论 x=0 与无穷远；无穷远处用 Dirichlet，绝对值用比较。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "uses": [
      "D6.7.1",
      "P6.8.2",
      "T6.8.1",
      "T6.8.2"
    ],
    "links": {
      "uses": [
        "D6.7.1",
        "P6.8.2",
        "T6.8.1",
        "T6.8.2"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  (1) 当\\(0<p\\leqslant1\\)时，由\\(0\\leqslant\\displaystyle\\lim_{x\\to0^+}\\frac{\\sin x}{x^p}\\leqslant1\\)知\\(x=0\\)不是瑕点。</p><p>因为\\(\\left|\\displaystyle\\int_0^A\\sin x\\,\\mathrm dx\\right|\\leqslant2\\)对每个有限的\\(A\\)成立，\\(\\dfrac1{x^p}\\)在\\([0,+\\infty)\\)上单调减少且\\(\\displaystyle\\lim_{x\\to+\\infty}\\frac1{x^p}=0\\)，由Dirichlet判别法知道原广义积分收敛。</p><p>下面讨论其绝对收敛性。如果\\(\\displaystyle\\int_0^{+\\infty}\\frac{|\\sin x|}{x^p}\\,\\mathrm dx\\)收敛，则\\(\\displaystyle\\int_1^{+\\infty}\\frac{|\\sin x|}{x^p}\\,\\mathrm dx\\)也收敛。但从\\[\\frac{|\\sin x|}{x^p}\\geqslant\\frac{\\sin^2x}{x^p}=\\frac12\\left(\\frac1{x^p}-\\frac{\\cos2x}{x^p}\\right),\\]而且\\(\\displaystyle\\int_1^{+\\infty}\\frac1{x^p}\\,\\mathrm dx\\)发散，\\(\\displaystyle\\int_1^{+\\infty}\\frac{\\cos2x}{x^p}\\,\\mathrm dx\\)收敛，可见\\(\\displaystyle\\int_1^{+\\infty}\\frac{|\\sin x|}{x^p}\\,\\mathrm dx\\)发散，从而积分\\(\\displaystyle\\int_0^{+\\infty}\\frac{|\\sin x|}{x^p}\\,\\mathrm dx\\)也发散。因此原广义积分在\\(0<p\\leqslant1\\)时条件收敛。</p><p>(2) 当\\(p>1\\)时，\\(x=0\\)是瑕点。分解\\[\\int_0^{+\\infty}\\frac{\\sin x}{x^p}\\,\\mathrm dx=\\left(\\int_0^1+\\int_1^{+\\infty}\\right)\\frac{\\sin x}{x^p}\\,\\mathrm dx=I_1+I_2.\\]对\\(I_2\\)，由\\(\\left|\\dfrac{\\sin x}{x^p}\\right|\\leqslant\\dfrac1{x^p}\\)及\\(\\displaystyle\\int_1^{+\\infty}\\frac{\\mathrm dx}{x^p}\\)收敛，知\\(I_2\\)绝对收敛。</p><p>对\\(I_1\\)，由\\(\\dfrac{\\sin x}{x^p}\\sim x^{1-p}\\ (x\\to0^+)\\)知\\(I_1\\)在\\(1-p>-1\\)，即\\(1<p<2\\)时绝对收敛，在\\(1-p\\leqslant-1\\)，即\\(p\\geqslant2\\)时发散。</p><p>因此，原广义积分在\\(1<p<2\\)时绝对收敛，在\\(p\\geqslant2\\)时发散。\\(\\square\\)</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "同一积分按参数分别讨论普通瑕点、绝对收敛与条件收敛，判别链完整。"
  },
  {
    "id": "B12.2.5",
    "kind": "bex",
    "section": "s6.b",
    "order": 230,
    "label": "《习题课讲义》例题 12.2.5",
    "title": "非负振荡分母积分敛散性",
    "source": "《习题课讲义》物理页 p.403–404",
    "sourceBook": "workbook",
    "sourcePages": [
      403,
      404
    ],
    "sourceFormat": "latex",
    "problem": "<p>判别广义积分\\(\\displaystyle\\int_0^{+\\infty}\\frac{x\\,\\mathrm dx}{1+x^6\\sin^2x}\\)的敛散性。</p>",
    "idea": [
      "在 sin x 的零点邻域作下界估计，与发散的调和型积分比较。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "uses": [
      "D6.7.1",
      "P6.8.2",
      "T6.8.1",
      "T6.8.2"
    ],
    "links": {
      "uses": [
        "D6.7.1",
        "P6.8.2",
        "T6.8.1",
        "T6.8.2"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<strong>解</strong>  由于被积函数在\\(x>0\\)时大于0，因此只需要研究变上限积分\\[F(A)=\\int_0^A\\frac{x\\,\\mathrm dx}{1+x^6\\sin^2x}\\]在\\([0,\\infty)\\)上的有界性。若有界则收敛，否则即发散。又因\\(F\\)单调增加，因此只要观察\\(F\\)在趋于无穷大的一个点列\\(\\{A_n\\}\\)上的函数值序列是否有界即可。<aside class=\"source-figure-note\"><strong>图12.1</strong>　此图为 TikZ 矢量原图；请点击本页右上方“教材原页核对”查看完整图形。</aside>取\\(A_n=n\\pi,n\\in\\mathbf N_+\\)，则可分解积分为\\[\\int_0^{n\\pi}\\frac{x\\,\\mathrm dx}{1+x^6\\sin^2x}=\\sum_{k=1}^nu_k,\\quad\\text{其中 }u_k=\\int_{(k-1)\\pi}^{k\\pi}\\frac{x\\,\\mathrm dx}{1+x^6\\sin^2x}.\\]对于\\(u_k\\)可估计如下（\\(k\\geqslant2\\)），其中对于区间\\(\\left[0,\\frac\\pi2\\right]\\)上的\\(\\sin x\\)应用Jordan不等式\\(\\sin x\\geqslant2x/\\pi\\)（例题8.5.6）：\\[\\begin{aligned}\nu_k&\\leqslant k\\pi\\int_{(k-1)\\pi}^{k\\pi}\\frac{\\mathrm dx}{1+(k-1)^6\\pi^6\\sin^2x}\n=k\\pi\\int_0^\\pi\\frac{\\mathrm dx}{1+(k-1)^6\\pi^6\\sin^2x}\\\\\n&=2k\\pi\\int_0^{\\pi/2}\\frac{\\mathrm dx}{1+(k-1)^6\\pi^6\\sin^2x}\n\\leqslant2k\\pi\\int_0^{\\pi/2}\\frac{\\mathrm dx}{1+4(k-1)^6\\pi^4x^2}\\\\\n&=\\frac{k}{\\pi(k-1)^3}\\int_0^{(k-1)^3\\pi^3}\\frac{\\mathrm dt}{1+t^2}\\sim\\frac1{2k^2}\\quad(k\\to\\infty).\n\\end{aligned}\\]由于\\[1+\\frac1{2^2}+\\cdots+\\frac1{n^2}<1+\\frac1{1\\cdot2}+\\cdots+\\frac1{(n-1)n}<2\\]<p>与\\(n\\)无关，可见函数值序列\\(\\{F(n\\pi)\\}\\)有界，从而函数\\(F(A)\\)在\\(0\\leqslant A<+\\infty\\)上有界，因此本题的广义积分收敛。\\(\\square\\)</p><p><strong>注</strong>  如图12.1所示，这个收敛积分的被积函数满足等式\\(f(k\\pi)=k\\pi\\)。这表明函数图像与第一象限的角平分线\\(y=x\\)有无穷多个交点。交点的坐标是\\((k\\pi,k\\pi)\\)，\\(k\\)取所有非负整数。但是当\\(x\\ne k\\pi\\)时函数值\\(f(x)\\)就急剧下降，当\\(x>\\pi\\)时函数图像在图12.1上已经很难与\\(x\\)轴区分开。由这个例子可见，无穷限广义积分\\(\\displaystyle\\int_a^{+\\infty}f(x)\\,\\mathrm dx\\)收敛时，其被积函数的极限\\(f(+\\infty)\\)不仅可以不存在，而且可以有\\(\\displaystyle\\varlimsup_{x\\to+\\infty}f(x)=+\\infty\\)（这里的上极限是\\S3.6中的相应概念在连续情况的推广）。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B12.3.1",
    "kind": "bex",
    "section": "s6.b",
    "order": 240,
    "label": "《习题课讲义》例题 12.3.1",
    "title": "ln x/(1+x²)：对称性计算",
    "source": "《习题课讲义》物理页 p.405–406",
    "sourceBook": "workbook",
    "sourcePages": [
      405,
      406
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算广义积分\\(I=\\displaystyle\\int_0^{+\\infty}\\frac{\\ln x}{1+x^2}\\,\\mathrm dx\\)。</p>",
    "idea": [
      "先说明收敛，再用 x↦1/x 得到 I=−I，从而求值。"
    ],
    "techniques": [
      "tech-classical-integrals",
      "tech-improper-limit"
    ],
    "uses": [
      "D6.7.1",
      "T6.4.3"
    ],
    "links": {
      "uses": [
        "D6.7.1",
        "T6.4.3"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  这时的积分以\\(0\\)和\\(+\\infty\\)为奇点，容易验证其收敛性。因此可以将积分拆开成两个积分：\\[\\int_0^{+\\infty}\\frac{\\ln x}{1+x^2}\\,\\mathrm dx=\\int_0^1\\frac{\\ln x}{1+x^2}\\,\\mathrm dx+\\int_1^{+\\infty}\\frac{\\ln x}{1+x^2}\\,\\mathrm dx,\\]然后对上式右边的第二个积分作倒代换，就得到\\[\\int_1^{+\\infty}\\frac{\\ln x}{1+x^2}\\,\\mathrm dx=-\\int_0^1\\frac{\\ln x}{1+x^2}\\,\\mathrm dx,\\]因此原广义积分等于\\(0\\)。\\(\\square\\)</p><p><strong>注</strong>  以上计算的实质是什么？试作代换\\(x=\\tan t\\)，就得到\\[I=\\int_0^{\\pi/2}\\ln\\tan t\\,\\mathrm dt.\\]由于\\[\\ln\\tan\\left(\\frac\\pi2-t\\right)=\\ln\\cot t=-\\ln\\tan t,\\]因此被积函数\\(\\ln\\tan t\\)在区间\\((0,\\pi/2)\\)上关于区间中点为奇函数。如果与命题10.4.5作比较，可见积分等于\\(0\\)的原因在于对称性。关于命题10.4.5在广义积分情况的推广留作为12.3.3小节的练习题1。</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "倒代换制造 I=−I，前提检查与对称性求值都十分典型。"
  },
  {
    "id": "B12.3.4",
    "kind": "bex",
    "section": "s6.b",
    "order": 250,
    "label": "《习题课讲义》例题 12.3.4",
    "title": "Euler 对数正弦积分",
    "source": "《习题课讲义》物理页 p.407–408",
    "sourceBook": "workbook",
    "sourcePages": [
      407,
      408
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算积分\\(I=\\displaystyle\\int_0^{\\pi/2}\\ln\\sin x\\,\\mathrm dx\\)。</p>",
    "idea": [
      "用 sin x 的对称性与倍角公式制造回环，分别处理奇异端点。"
    ],
    "techniques": [
      "tech-classical-integrals",
      "tech-improper-limit"
    ],
    "uses": [
      "D6.7.1",
      "T6.4.3",
      "E6.8.4"
    ],
    "links": {
      "uses": [
        "D6.7.1",
        "T6.4.3",
        "E6.8.4"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解1</strong>  这是无界积分，瑕点为\\(x=0\\)。利用Cauchy判别法，容易验证其收敛性。应用命题10.4.6在无界积分情况的推广就容易计算如下：\\[\\begin{aligned}\nI&=\\int_0^{\\pi/4}(\\ln\\sin x+\\ln\\cos x)\\,\\mathrm dx=\\int_0^{\\pi/4}(\\ln\\sin2x-\\ln2)\\,\\mathrm dx\\\\\n&=\\frac12\\int_0^{\\pi/2}\\ln\\sin y\\,\\mathrm dy-\\frac\\pi4\\ln2=\\frac12I-\\frac\\pi4\\ln2,\n\\end{aligned}\\]所以\\(I=-\\dfrac\\pi2\\ln2\\)。\\(\\square\\)</p><p><strong>解2</strong>  先作代换\\(x=2t\\)，得到\\[I=\\int_0^{\\pi/4}2\\ln\\sin2t\\,\\mathrm dt=\\frac\\pi2\\ln2+\\int_0^{\\pi/4}2\\ln\\sin t\\,\\mathrm dt+\\int_0^{\\pi/4}2\\ln\\cos t\\,\\mathrm dt,\\]对右边最后一个积分用代换\\(t=\\pi/2-u\\)，得到\\[\\begin{aligned}\nI&=\\frac\\pi2\\ln2+\\int_0^{\\pi/4}2\\ln\\sin t\\,\\mathrm dt+\\int_{\\pi/4}^{\\pi/2}2\\ln\\sin u\\,\\mathrm du\\\\\n&=\\frac\\pi2\\ln2+\\int_0^{\\pi/2}2\\ln\\sin t\\,\\mathrm dt=\\frac\\pi2\\ln2+2I,\n\\end{aligned}\\]所以\\(I=-\\dfrac\\pi2\\ln2\\)。\\(\\square\\)</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "对称与倍角公式制造积分回环，是经典反常积分技巧的代表。"
  },
  {
    "id": "B12.3.6",
    "kind": "bex",
    "section": "s6.b",
    "order": 260,
    "label": "《习题课讲义》例题 12.3.6",
    "title": "Dirichlet 积分",
    "source": "《习题课讲义》物理页 p.409",
    "sourceBook": "workbook",
    "sourcePages": [
      409
    ],
    "sourceFormat": "latex",
    "problem": "<p>证明：积分\\(\\displaystyle\\int_0^{+\\infty}\\frac{\\sin x}x\\,\\mathrm dx=\\frac\\pi2\\)。</p>",
    "idea": [
      "先证明条件收敛，再通过参数积分或复用 Dirichlet 核求值。"
    ],
    "techniques": [
      "tech-classical-integrals",
      "tech-improper-limit"
    ],
    "uses": [
      "D6.7.1",
      "T6.4.3",
      "X6.9.1"
    ],
    "links": {
      "uses": [
        "D6.7.1",
        "T6.4.3",
        "X6.9.1"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  从例题12.2.3已知这个广义积分为条件收敛。为了计算它的值，要利用在例题10.4.3中已经得到的结果（也有称为Dirichlet积分的）：\\[\\int_0^\\pi\\frac{\\sin\\left(n+\\frac12\\right)x}{2\\sin\\frac x2}\\,\\mathrm dx=\\frac\\pi2.\\]先观察将其分母换为\\(x\\)所产生的影响。用L'Hospital法则，有\\[f(x)=\\frac1x-\\frac1{2\\sin\\frac x2}=O(x)\\quad(x\\to0),\\]因此\\(f\\)在\\([0,\\pi]\\)上常义可积。应用Riemann引理（例题10.2.6），有\\[\\lim_{n\\to\\infty}\\int_0^\\pi f(x)\\sin\\left(n+\\frac12\\right)x\\,\\mathrm dx=0,\\]并且得到\\[\\lim_{n\\to\\infty}\\int_0^\\pi\\frac{\\sin\\left(n+\\frac12\\right)x}{x}\\,\\mathrm dx=\\lim_{n\\to\\infty}\\int_0^\\pi\\frac{\\sin\\left(n+\\frac12\\right)x}{2\\sin\\frac x2}\\,\\mathrm dx=\\frac\\pi2.\\]最后在利用代换得到的等式\\[\\int_0^\\pi\\frac{\\sin\\left(n+\\frac12\\right)x}{x}\\,\\mathrm dx=\\int_0^{\\left(n+\\frac12\\right)\\pi}\\frac{\\sin t}{t}\\,\\mathrm dt\\]的两边令\\(n\\to\\infty\\)，就得到所要的结果。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B12.3.7",
    "kind": "bex",
    "section": "s6.b",
    "order": 270,
    "label": "《习题课讲义》例题 12.3.7",
    "title": "Euler–Poisson 积分",
    "source": "《习题课讲义》物理页 p.409–410",
    "sourceBook": "workbook",
    "sourcePages": [
      409,
      410
    ],
    "sourceFormat": "latex",
    "problem": "<p>证明：积分\\(\\displaystyle\\int_0^{+\\infty}\\mathrm e^{-t^2}\\,\\mathrm dt=\\frac{\\sqrt\\pi}{2}\\)。</p>",
    "idea": [
      "将一维积分平方写成二重积分，再换极坐标；说明极限交换合法。"
    ],
    "techniques": [
      "tech-classical-integrals",
      "tech-improper-limit"
    ],
    "uses": [
      "D6.7.1",
      "T6.4.3",
      "X6.9.2"
    ],
    "links": {
      "uses": [
        "D6.7.1",
        "T6.4.3",
        "X6.9.2"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  积分的收敛性是明显的。利用对于每个\\(t\\)，数列\\(\\displaystyle\\left\\{\\left(1-\\frac{t^2}{n}\\right)^n\\right\\}\\)的极限是\\(\\mathrm e^{-t^2}\\)，我们研究积分</p><p>\\[I_n=\\int_0^{\\sqrt n}\\left(1-\\frac{t^2}{n}\\right)^n\\,\\mathrm dt.\\]作代换\\(t=\\sqrt n\\sin x\\)，就有\\[I_n=\\sqrt n\\int_0^{\\pi/2}\\cos^{2n+1}x\\,\\mathrm dx=\\sqrt n\\cdot\\frac{(2n)!!}{(2n+1)!!}\\to\\frac{\\sqrt\\pi}{2}\\quad(n\\to\\infty).\\]这里利用了例题10.4.9和Wallis公式(11.29)。由于右边的极限值已经是概率积分的数值，而且又有\\[\\int_0^{+\\infty}\\mathrm e^{-t^2}\\,\\mathrm dt=\\lim_{n\\to\\infty}\\int_0^{\\sqrt n}\\mathrm e^{-t^2}\\,\\mathrm dt,\\]因此只需要再证明\\[\\lim_{n\\to\\infty}\\int_0^{\\sqrt n}\\left[\\mathrm e^{-t^2}-\\left(1-\\frac{t^2}{n}\\right)^n\\right]\\mathrm dt=0.\\]利用关于指数函数的一个不等式（见例题8.5.4）：当\\(a\\geqslant1\\)时在区间\\([0,a]\\)上成立\\[0\\leqslant\\mathrm e^{-x}-\\left(1-\\frac xa\\right)^a\\leqslant\\frac{x^2}{a}\\mathrm e^{-x},\\tag{12.7}\\]在其中令\\(x=t^2,a=n\\)，就得到估计式\\[0\\leqslant\\int_0^{\\sqrt n}\\left[\\mathrm e^{-t^2}-\\left(1-\\frac{t^2}{n}\\right)^n\\right]\\mathrm dt\\leqslant\\frac{\\displaystyle\\int_0^{\\sqrt n}t^4\\mathrm e^{-t^2}\\,\\mathrm dt}{n}.\\]由于当\\(n\\to\\infty\\)时右边分子上的广义积分收敛，因此右边极限为\\(0\\)。\\(\\square\\)</p><p><strong>注</strong>  计算概率积分的方法很多。比较传统的方法有：(1) 从简单不等式\\[1-x^2\\leqslant\\mathrm e^{-x^2}\\leqslant\\frac1{1+x^2}\\quad(x\\geqslant0)\\tag{12.8}\\]出发，用夹逼方法，见[14]第二卷492小节（留作为第二组参考题1）；(2) 二重广义积分方法，见[14]第三卷617小节与本书下册例题22.4.1；(3) 含参积分中交换积分次序的方法，见[14]第二卷522小节；(4) 对广义积分取极限的方法，见本书下册例题16.1.2。上面所用的方法见《美国数学月刊》(1956)第63卷35—37页。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B12.4.1",
    "kind": "bex",
    "section": "s6.b",
    "order": 280,
    "label": "《习题课讲义》例题 12.4.1",
    "title": "反常积分收敛与末端极限",
    "source": "《习题课讲义》物理页 p.412–413",
    "sourceBook": "workbook",
    "sourcePages": [
      412,
      413
    ],
    "sourceFormat": "latex",
    "problem": "<p>设无穷限广义积分\\(\\displaystyle\\int_a^{+\\infty}f(x)\\,\\mathrm dx\\)收敛，且\\(\\displaystyle\\lim_{x\\to+\\infty}f(x)\\)有意义，则它一定等于\\(0\\)。</p>",
    "idea": [
      "把收敛写成尾积分趋零，再结合一致连续或单调性控制函数值。"
    ],
    "techniques": [
      "tech-improper-limit",
      "tech-integral-estimate"
    ],
    "uses": [
      "D6.7.1",
      "P6.7.1"
    ],
    "links": {
      "uses": [
        "D6.7.1",
        "P6.7.1"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>证</strong>  若\\(f(+\\infty)\\)为有限正数或正无穷大，则都存在\\(x_0>a\\)和\\(c>0\\)，使得当\\(x>x_0\\)时成立\\(f(x)>c\\)。因此对于\\(A>x_0\\)，有\\[\\begin{aligned}\n\\int_a^Af(x)\\,\\mathrm dx&=\\int_a^{x_0}f(x)\\,\\mathrm dx+\\int_{x_0}^Af(x)\\,\\mathrm dx\\\\\n&>\\int_a^{x_0}f(x)\\,\\mathrm dx+c(A-x_0)\\to+\\infty\\quad(A\\to+\\infty).\n\\end{aligned}\\]这与无穷限积分收敛的条件矛盾，可见\\(f(+\\infty)\\)不可能是有限正数或正无穷大。同样地可以证明\\(f(+\\infty)\\)也不可能是负数或负无穷大，因此得到\\(f(+\\infty)=0\\)。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  }
]);
