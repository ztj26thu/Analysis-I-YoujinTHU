/* 教材第 3 章：LaTeX 结构化正文；人工原页校订见独立覆盖层。 */
SF.node([
  {
    "id": "D3.1.1",
    "kind": "def",
    "section": "s3.1",
    "order": 10,
    "label": "定义 3.1.1",
    "title": "可微：线性主部加高阶无穷小",
    "source": "讲义 p.78",
    "sourcePages": [
      88
    ],
    "sourceFormat": "checked",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "prereq": [],
      "related": [
        "D3.1.2"
      ],
      "problems": [
        "E3.1.1",
        "E3.1.2",
        "E3.1.3",
        "E3.1.4"
      ]
    },
    "body": "<p>设 \\(f\\) 为定义在 \\(X\\subset\\mathbb R\\) 上的函数。称 \\(f\\) 在 \\(X\\) 的一个极限点 \\(x_0\\in X\\) 处是可微的，如果</p>\\[f(x_0+h)-f(x_0)=A(x_0)h+\\alpha(x_0;h),\\tag{3.1.1}\\]<p>其中 \\(h\\mapsto A(x_0)h\\) 为 \\(\\mathbb R\\) 上的一个线性函数，</p>\\[\\alpha(x_0;h)=o(h),\\; h\\to0,\\ x_0+h\\in X.\\]<p>我们分别称 \\(\\Delta x_0=(x_0+h)-x_0=h\\) 和 \\(\\Delta f(x_0,h)=f(x_0+h)-f(x_0)\\) 为自变量的增量和函数的增量。由上述定义可知，若函数在其定义域内某点处的增量可以表示为自变量增量的线性函数与自变量的增量的高阶无穷小量之和，则该函数在该点处可微。</p>"
  },
  {
    "id": "D3.1.2",
    "kind": "def",
    "section": "s3.1",
    "order": 20,
    "label": "定义 3.1.2",
    "title": "微分",
    "source": "讲义 p.78",
    "sourcePages": [
      88
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "prereq": [
        "D3.1.1"
      ],
      "related": [
        "D3.1.3"
      ],
      "problems": [
        "E3.1.1",
        "E3.1.2",
        "E3.1.3",
        "E3.1.4"
      ]
    },
    "body": "<p>定义3.1.1 中给出的\\(\\mathbb{R}\\) 上的线性函数\\(h \\mapsto A(x_{0})h\\) 称为函数\\(f\\) 在\\(x_{0}\\) 处的微分(diﬀer-</p><p>ential), 记之为\\(df(x_{0}): \\mathbb{R} \\to \\mathbb{R}.\\) 于是可将(3.1.1) 表示为</p><p>\\(f(x_{0} + h) -f(x_{0}) = df(x_{0})(h) + o(h),\\)当\\(h \\to 0, x_{0} + h \\in X\\) 时\\(.(3.1.2)\\)</p><p>特别地, 若取\\(f(x) = x,\\) 则对任意\\(x_{0} \\in \\mathbb{R}\\) 有\\(df(x_{0})(h) = h.\\) 由于这一线性函数的取值不依赖于\\(x_{0},\\) 故我们往往记之为\\[dx: \\mathbb{R} \\to \\mathbb{R},h \\mapsto h.\\]</p><p>现设\\(f\\) 在\\(x_{0}\\) 处可微，则根据上面的定义我们有\\[A(x_{0})  = \\lim _{h\\to 0}\\frac{f(x_{0} + h) -f(x_{0})}{h}.\\]</p>"
  },
  {
    "id": "D3.1.3",
    "kind": "def",
    "section": "s3.1",
    "order": 30,
    "label": "定义 3.1.3",
    "title": "导数",
    "source": "讲义 p.78–79",
    "sourcePages": [
      88,
      89
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "prereq": [
        "D3.1.2"
      ],
      "related": [
        "D3.1.4"
      ],
      "problems": [
        "E3.1.1",
        "E3.1.2",
        "E3.1.3",
        "E3.1.4"
      ]
    },
    "body": "<p>称\\(A(x_{0})\\) 为函数\\(f\\) 在\\(x_{0}\\) 处的导数, 记作\\(f'(x_{0}).\\)</p><p>如果函数\\(f\\) 在\\(x_{0}\\) 处可微, 则我们也称其在\\(x_{0}\\) 处可导. 利用上述定义, 我们可以将函数\\(f\\) 在\\(x_{0}\\)处的微分\\(df(x_{0})\\) 表示为\\[df(x_{0}) = f'(x_{0}) dx.\\]于是可得\\[f'(x_{0}) = \\frac{df(x_{0})(h)}{dx(h)},\\]这意味着\\(f\\) 在\\(x_{0}\\) 处的导数可以表示为两个关于\\(h\\) 的线性函数之比在\\(h\\) 上的取值, 且该比值与\\(h\\) 无关. 因此我们常将\\(f'(x_{0})\\) 记作\\[\\begin{gathered}df|\\\\f'(x_{0}) = _{x_{0}}f'(x_{0}) = \\frac{df}{dx}(x_{0}).\\end{gathered}\\]</p><p>或</p><p>\\(dx\\)并称\\(f'(x_{0})\\) 为\\(f\\) 在\\(x_{0}\\) 处的微商. 有时我们也记\\(f'(x_{0})\\) 为\\(f˙(x_{0}).\\)</p><p>函数的导数具有如下的几何意义. 设函数\\(f\\) 的定义域为区间\\((a, b).\\) 取\\(x_{0} \\in (a, b)\\) 及满足条件\\(x_{0} + h \\in (a, b)\\) 的实数\\(h,\\) 则比值\\[\\frac{f(x_{0} + h) -f(x_{0})}{h}\\]表示函数\\(f\\) 的图像\\(\\Gamma _{f}\\) 上过两点\\((x_{0}, f(x_{0})), (x_{0} + h, f(x_{0}) + h)\\) 的割线的斜率. 当\\(h \\to 0\\) 时, 该割线趋近于\\(\\Gamma _{f}\\) 在\\((x_{0}, f(x_{0}))\\) 处的切线.</p>"
  },
  {
    "id": "D3.1.4",
    "kind": "def",
    "section": "s3.1",
    "order": 40,
    "label": "定义 3.1.4",
    "title": "切线",
    "source": "讲义 p.79",
    "sourcePages": [
      89
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "prereq": [
        "D3.1.3"
      ],
      "related": [
        "D3.1.5"
      ],
      "problems": [
        "E3.1.1",
        "E3.1.2",
        "E3.1.3",
        "E3.1.4"
      ]
    },
    "body": "<p>若函数\\(f\\) 在\\(x_{0}\\) 处可导，则称直线</p><p>\\[y = f'(x_{0})(x -x_{0}) + f(x_{0})\\]为函数\\(f\\) 的图像\\(\\Gamma _{f}\\) 在点\\((x_{0}, f(x_{0}))\\) 处的切线. 该切线的斜率为\\(f'(x_{0}).\\)</p>"
  },
  {
    "id": "D3.1.5",
    "kind": "def",
    "section": "s3.1",
    "order": 50,
    "label": "定义 3.1.5",
    "title": "区间上的可微与 C¹",
    "source": "讲义 p.79",
    "sourcePages": [
      89
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "prereq": [
        "D3.1.4"
      ],
      "related": [
        "D3.1.6"
      ],
      "problems": [
        "E3.1.1",
        "E3.1.2",
        "E3.1.3",
        "E3.1.4"
      ]
    },
    "body": "<p>设\\(X \\subset \\mathbb{R}\\) 为一区间. 若函数\\(f : X \\to \\mathbb{R}\\) 在\\(X\\) 的每一点处可微, 则称\\(f\\) 在\\(X\\) 上可微</p><p>(或称可导).</p>"
  },
  {
    "id": "E3.1.1",
    "kind": "ex",
    "section": "s3.1",
    "order": 100,
    "label": "例 3.1.1",
    "title": "1. 给定常数 c, 考虑常值函数 f (x) ≡ c, 则 f",
    "source": "讲义 p.79",
    "sourcePages": [
      89
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "uses": [
        "D3.1.6"
      ],
      "related": [
        "E3.1.1",
        "E3.1.2",
        "E3.1.3"
      ],
      "problems": []
    },
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>给定常数\\(c,\\) 考虑常值函数\\(f(x) \\equiv c,\\) 则\\(f'(x) \\equiv 0.\\)</p></li><li><p>给定自然数\\(n,\\) 考虑函数\\(f(x) = x^{n},\\) 则易知\\(f'(x) = nx^{n-1}.\\)</p></li><li><p>设\\(f(x) = \\sin x,\\) 则由\\[f(x + h) -f(x) = 2 \\sin \\frac{h}{2} \\cos (x + \\frac{h}{2})\\]</p><p>可知\\(f'(x) = \\cos x.\\) 同理\\(\\cos '(x) = -\\sin x.\\)</p></li><li><p>设\\(f(x) = e^{x},\\) 则\\(f'(x) = f(x) = e^{x}.\\) 这是因为\\[\\lim _{h\\to 0}\\frac{e^{x+h} -e^{x}}{h}= e \\lim ^{x}_{h\\to 0}\\frac{e^{h} -1}{h}= e^{x}.\\]</p></li><li><p>设\\(f(x) = \\log x, x > 0,\\) 则\\(f'(x) =\\frac{1}{x}.\\) 这是因为\\[\\begin{gathered}\\lim _{h\\to 0}\\frac{\\log (x + h) -\\log x}{h}= \\lim _{h\\to 0}\\frac{\\log (1 +\\frac{h}{x})}{h}= \\frac{1}{x}.\\\\f(x) =(x0,^{2} \\sin \\frac{1}{x},xx \\ne 0 = 0,.\\end{gathered}\\]</p></li></ol>",
    "exampleContainsSolution": true,
    "uses": [
      "D3.1.6"
    ]
  },
  {
    "id": "E3.1.2",
    "kind": "ex",
    "section": "s3.1",
    "order": 110,
    "label": "例 3.1.2",
    "title": "考虑函数",
    "source": "讲义 p.79",
    "sourcePages": [
      89
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "uses": [
        "D3.1.6"
      ],
      "related": [
        "E3.1.1",
        "E3.1.2",
        "E3.1.3"
      ],
      "problems": []
    },
    "problem": "<p>考虑函数</p><p>则\\[\\begin{gathered}f'(0) = \\lim _{h\\to 0}\\frac{h^{2} \\sin \\frac{1}{h}}{h}=\\\\\\lim _{h\\to 0}h \\sin \\frac{1}{h} = 0.\\end{gathered}\\]故\\(f\\) 的图像在\\((0, 0)\\) 处的切线为\\(x-\\)轴, 与\\(f\\) 的图像在\\((0, 0)\\) 点附近有无穷多交点.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D3.1.6"
    ]
  },
  {
    "id": "E3.1.3",
    "kind": "ex",
    "section": "s3.1",
    "order": 120,
    "label": "例 3.1.3",
    "title": "设 f (x) = |x|, 则 f 在 x = 0 处不可导.",
    "source": "讲义 p.79",
    "sourcePages": [
      89
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "uses": [
        "D3.1.6"
      ],
      "related": [
        "E3.1.1",
        "E3.1.2",
        "E3.1.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(f(x) = |x|,\\) 则\\(f\\) 在\\(x = 0\\) 处不可导. 这是因为</p><p>\\[\\lim _{h\\to 0^{-}}\\frac{f(h) -0}{h}= -1,\\lim _{h\\to 0^{+}}\\frac{f(h) -0}{h}= 1.\\]但是, 这一函数在\\(x = 0\\) 处存在由如下定义给出的左导数和右导数.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D3.1.6"
    ]
  },
  {
    "id": "D3.1.6",
    "kind": "def",
    "section": "s3.1",
    "order": 60,
    "label": "定义 3.1.6",
    "title": "左导数与右导数",
    "source": "讲义 p.79–80",
    "sourcePages": [
      89,
      90
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "prereq": [
        "D3.1.5"
      ],
      "related": [],
      "problems": [
        "E3.1.1",
        "E3.1.2",
        "E3.1.3",
        "E3.1.4"
      ]
    },
    "body": "<p>设函数\\(f\\) 在点\\(x\\) 的某个邻域\\((x -\\delta , x]\\) 上有定义. 若左极限</p><p>\\[\\lim _{h\\to 0^{-}}\\frac{f(x + h) -f(x)}{h}\\]存在, 则称该极限值为\\(f\\) 在\\(x\\) 处的左导数, 记作\\(f_{-}'(x).\\) 类似地, 若\\(f\\) 在\\(x\\) 的某个邻域\\([x, x + \\delta )\\) 上有定义, 且右极限\\[\\begin{gathered}\\lim _{h\\to 0^{+}}\\frac{f(x + h) -f(x)}{h}\\\\_{+}'(x).\\end{gathered}\\]存在, 则称之为\\(f\\) 在\\(x\\) 处的右导数, 记作\\(f\\)</p>"
  },
  {
    "id": "E3.1.4",
    "kind": "ex",
    "section": "s3.1",
    "order": 130,
    "label": "例 3.1.4",
    "title": "设定义在 (−1, 1) 上的函数 f 满足条件 f (0) =",
    "source": "讲义 p.80",
    "sourcePages": [
      90
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "uses": [
        "D3.1.6"
      ],
      "related": [
        "E3.1.1",
        "E3.1.2",
        "E3.1.3"
      ],
      "problems": []
    },
    "problem": "<p>设定义在\\((-1, 1)\\) 上的函数\\(f\\) 满足条件\\(f(0) = 0\\) 且在\\(x_{0} = 0\\) 处可导. 令\\(y_{n} =\\sum ^{n}_{k=1}f(\\frac{k}{n^{2}} ),\\)</p><p>则我们有\\[\\lim _{n\\to \\infty }y_{n} = \\frac{1}{2}f'(0).\\]事实上, 由\\(f\\) 在\\(x_{0} = 0\\) 处的可微性可知\\[f(x) = f(0) + f'(0)x + \\alpha (x)x,\\]这里\\(\\alpha (x) = o(1) (x \\to 0).\\) 故\\[\\begin{gathered}y_{n} =(\\sum ^{n}_{k=1}\\frac{k}{n^{2}})f'(0) +\\\\\\sum ^{n}_{k=1}\\alpha (\\frac{k}{n^{2}})\\frac{k}{n^{2}} .\\end{gathered}\\]对于任意\\(\\varepsilon > 0,\\) 由\\(\\alpha (x) = o(1) (x \\to 0)\\) 可知存在\\(\\delta > 0\\) 使得当\\(0 < |x| < \\delta\\) 时\\(|\\alpha (x)| < \\varepsilon .\\) 则当\\(n > N = [1/\\delta ] + 1\\) 时成立\\[|\\alpha (\\frac{k}{n^{2}})|||| < \\varepsilon ,k = 1, \\cdots , n.\\]故此时我们有\\[|\\sum ^{n}_{k=1}\\alpha (\\frac{k}{n^{2}})\\frac{k}{n^{2}}| < \\varepsilon \\sum ^{n}_{k=1}\\frac{k}{n^{2}} = \\frac{n(n + 1)}{2n^{2}}\\varepsilon < \\varepsilon .\\]因此\\[\\lim _{n\\to \\infty }\\sum ^{n}_{k=1}\\alpha (\\frac{k}{n^{2}})\\frac{k}{n^{2}} = 0,\\]于是我们有\\(\\lim _{n\\to \\infty }y_{n} =\\frac{1}{2}f'(0).\\)</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D3.1.6"
    ],
    "star": true,
    "starWhy": "把 n 个点的可微余项统一估计，再与 k/n² 的求和公式合并，展示线性主部处理离散和。"
  },
  {
    "id": "T3.2.1",
    "kind": "thm",
    "section": "s3.2",
    "order": 10,
    "label": "定理 3.2.1",
    "title": "可导必连续",
    "source": "讲义 p.81",
    "sourcePages": [
      91
    ],
    "sourceFormat": "latex",
    "idea": [
      "把 f(x)-f(x₀) 写成差商乘 (x-x₀)。可导使差商在局部有界，而 x-x₀→0，所以乘积趋于 0。"
    ],
    "techniques": [
      "tech-bounded-times"
    ],
    "links": {
      "prereq": [],
      "related": [
        "T3.2.2"
      ],
      "problems": [
        "E3.2.1",
        "E3.2.2",
        "E3.2.3",
        "E3.2.4"
      ]
    },
    "body": "<p>设\\(f : X \\to \\mathbb{R}\\) 在\\(x_{0} \\in X\\) 处可导, 则\\(f\\) 在\\(x_{0}\\) 处连续.</p>",
    "proof": "<p>由\\(f\\) 在\\(x_{0}\\) 处的可导性可知当\\(x \\to x_{0}\\) 时成立\\[f(x) -f(x_{0}) = f'(x_{0})(x -x_{0}) + o(x -x_{0}).\\]因此\\(\\lim _{x\\to x_{0}}f(x) = f(x_{0}),\\) 即\\(f\\) 在\\(x\\) 处连续.</p><p>利用上一节函数导数的定义我们容易证明如下的定理.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T3.2.2",
    "kind": "thm",
    "section": "s3.2",
    "order": 20,
    "label": "定理 3.2.2",
    "title": "导数的四则运算法则",
    "source": "讲义 p.81",
    "sourcePages": [
      91
    ],
    "sourceFormat": "latex",
    "idea": [
      "和差直接拆差商；乘积采用“加一项减一项”，把 fg 的增量拆成两个各含单函数增量的项；商先证倒数再与乘积合并。"
    ],
    "techniques": [
      "tech-add-subtract"
    ],
    "links": {
      "prereq": [
        "T3.2.1"
      ],
      "related": [
        "T3.2.3"
      ],
      "problems": [
        "E3.2.1",
        "E3.2.2",
        "E3.2.3",
        "E3.2.4"
      ]
    },
    "body": "<p>设函数\\(f, g : X \\to \\mathbb{R}\\) 在\\(x \\in X\\) 处可导, 则我们有</p><p>\\(1. f + g\\) 在\\(x\\) 处可导, 并且\\[(f + g)'(x) = f'(x) + g'(x).\\]\\(2. f \\cdot g\\) 在\\(x\\) 处可导, 并且成立如下的Leibniz 公式\\[(f \\cdot g)'(x) = f'(x)g(x) + f(x)g'(x).\\]</p><ol class=\"tex-enumerate\" start=\"3\"><li><p>如果\\(g(x) \\ne 0,\\) 则\\[(\\frac{f}{g})'(x) = \\frac{f'(x)g(x) -f(x)g'(x)}{g^{2}(x)}.\\]</p></li></ol>",
    "proof": "<p>和差的公式由差商的线性运算直接得到。对乘积，在差商中加一项减一项：</p>\\[\\frac{f(x+h)g(x+h)-f(x)g(x)}h=\\frac{f(x+h)-f(x)}h g(x+h)+f(x)\\frac{g(x+h)-g(x)}h.\\]<p>令 h→0，利用 g 可导故连续，即得 (fg)′=f′g+fg′。</p><p>对商，先写</p>\\[\\frac{1/g(x+h)-1/g(x)}h=-\\frac1{g(x+h)g(x)}\\frac{g(x+h)-g(x)}h\\to-\\frac{g′(x)}{g(x)^2},\\]<p>再将 f/g 看成 f·(1/g) 并用乘积公式，得到 (f/g)′=(f′g-fg′)/g²。</p>",
    "proofSrc": "own"
  },
  {
    "id": "E3.2.1",
    "kind": "ex",
    "section": "s3.2",
    "order": 100,
    "label": "例 3.2.1",
    "title": "设 f (x) =",
    "source": "讲义 p.81",
    "sourcePages": [
      91
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "uses": [
        "T3.2.4"
      ],
      "related": [
        "E3.2.1",
        "E3.2.2",
        "E3.2.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(f(x) =\\sum ^{n}_{k=0}a_{k}x^{k},\\) 其中\\(a_{0}, \\cdots , a_{n}\\) 为常数, 则</p><p>\\[f'(x) =\\sum ^{n}_{k=1}ka_{k}x^{k-1}.\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.2.4"
    ]
  },
  {
    "id": "E3.2.2",
    "kind": "ex",
    "section": "s3.2",
    "order": 110,
    "label": "例 3.2.2",
    "title": "正切函数和余切函数",
    "source": "讲义 p.81–82",
    "sourcePages": [
      91,
      92
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "uses": [
        "T3.2.4"
      ],
      "related": [
        "E3.2.1",
        "E3.2.2",
        "E3.2.3"
      ],
      "problems": []
    },
    "problem": "<p>正切函数和余切函数</p><p>\\[\\tan x = \\frac{\\sin x}{\\cos x},\\cot x = \\frac{\\cos x}{\\sin x}\\]的导数有表达式\\[\\tan ' x =\\frac{1}{\\cos ^{2} x},\\cot ' x = -\\frac{1}{\\sin ^{2} x}.\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.2.4"
    ]
  },
  {
    "id": "E3.2.3",
    "kind": "ex",
    "section": "s3.2",
    "order": 120,
    "label": "例 3.2.3",
    "title": "双曲正弦和双曲余弦函数",
    "source": "讲义 p.82",
    "sourcePages": [
      92
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "uses": [
        "T3.2.4"
      ],
      "related": [
        "E3.2.1",
        "E3.2.2",
        "E3.2.3"
      ],
      "problems": []
    },
    "problem": "<p>双曲正弦和双曲余弦函数</p><p>\\[\\sinh x = \\frac{1}{2}(e^{x} -e^{-x}),\\cosh x = \\frac{1}{2}(e^{x} + e^{-x}),x \\in \\mathbb{R}\\]满足性质\\(\\cosh ^{2} x -\\sinh ^{2} x = 1,\\) 它们的导数有表达式\\[\\sinh ' x = \\cosh x,\\cosh ' x = \\sinh x.\\]我们也有双曲正切和双曲余切函数\\[\\tanh x = \\frac{\\sinh x}{\\cosh x},coth x = \\frac{\\cosh x}{\\sinh x}\\]以及它们的导函数\\[\\tanh ' x =\\frac{1}{\\cosh ^{2} x},coth' x = -\\frac{1}{\\sinh ^{2} x}.\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.2.4"
    ]
  },
  {
    "id": "T3.2.3",
    "kind": "thm",
    "section": "s3.2",
    "order": 30,
    "label": "定理 3.2.3（复合函数求导法则）",
    "title": "复合函数求导：链式法则",
    "source": "讲义 p.82",
    "sourcePages": [
      92
    ],
    "sourceFormat": "latex",
    "idea": [
      "令 Δy=f(x)-f(x₀)，用可微的线性主部分别展开内外层。关键余项是 o(Δy)，而 Δy=O(Δx)，所以合成后仍是 o(Δx)。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "prereq": [
        "T3.2.2"
      ],
      "related": [
        "T3.2.4"
      ],
      "problems": [
        "E3.2.1",
        "E3.2.2",
        "E3.2.3",
        "E3.2.4"
      ]
    },
    "body": "<p>设函数\\(f : X \\to Y (X, Y \\subset \\mathbb{R})\\) 在\\(x \\in X\\) 处可导\\(, g: Y \\to \\mathbb{R}\\) 在</p><p>\\(y = f(x)\\) 处可导. 则\\(g \\circ f : X \\to \\mathbb{R}\\) 在\\(x\\) 处可导, 并且</p><p>\\((g \\circ f)'(x) = g'(f(x))f'(x),\\) 或等价地\\(, d(g \\circ f)(x) = dg(f(x)) \\circ df(x).\\)</p>",
    "proof": "<p>由\\(f, g\\) 分别在\\(x\\) 及\\(y = f(x)\\) 处的可导性可知</p><p>\\(f(x + h) -f(x) = f'(x)h + o(h),\\)当\\(h \\to 0, x + h \\in X\\) 时\\(,\\)</p><p>\\(g(y + s) -g(y) = g'(y)s + \\gamma (s)s,\\)当\\(s \\to 0, y + s \\in Y\\) 时\\(.\\)这里\\(\\gamma (s)\\) 定义在\\[\\{s \\in U(0, \\delta ) | y + s \\in Y \\}\\]上\\((\\delta\\) 为某一正实数), 且具有性质\\(\\lim _{s\\to 0}\\gamma (s) = 0\\) 以及\\(\\gamma (0) = 0.\\)</p><p>为了证明定理, 我们需要证明</p><p>\\(g(f(x + h) -g(f(x)) = g'(y)f'(x)h + o(h),\\)当\\(h \\to 0, x + h \\in X\\) 时\\(.\\)事实上, 记\\(s = f(x + h) -f(x),\\) 则上式左边等于\\[g(y + s) -g(y) = g'(y)s + o(s)\\]\\[= g'(y)(f(x + h) -f(x)) + o(f(x + h) -f(x))\\]\\[= g'(y)(f'(x)h + o(h)) + \\gamma (f(x + h) -f(x))(f'(x)h + o(h))\\]\\[= g'(y)f'(x)h + o(h).\\]因此定理结论成立.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "E3.2.4",
    "kind": "ex",
    "section": "s3.2",
    "order": 130,
    "label": "例 3.2.4",
    "title": "设 f (x) = xα , α ∈ R, x > 0. 则",
    "source": "讲义 p.82–83",
    "sourcePages": [
      92,
      93
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "uses": [
        "T3.2.4"
      ],
      "related": [
        "E3.2.1",
        "E3.2.2",
        "E3.2.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(f(x) = x^{\\alpha }, \\alpha \\in \\mathbb{R}, x > 0.\\) 则</p><p>\\[f(x) = e^{\\alpha \\log x} = \\varphi \\circ \\psi (x),\\]其中\\(\\psi (x) = \\alpha \\log x, \\varphi (y) = e^{y}.\\) 则我们有\\[f'(x) = \\varphi '(y)\\psi '(x) = e^{\\psi (x)}\\frac{\\alpha }{x} = \\alpha x^{\\alpha -1}.\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.2.4"
    ]
  },
  {
    "id": "E3.2.5",
    "kind": "ex",
    "section": "s3.2",
    "order": 140,
    "label": "例 3.2.5",
    "title": "设 f (x) = log |x| , x ≠ 0. 则当 x ",
    "source": "讲义 p.83",
    "sourcePages": [
      93
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "uses": [
        "T3.2.4"
      ],
      "related": [
        "E3.2.1",
        "E3.2.2",
        "E3.2.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(f(x) = \\log |x| , x = 0.\\) 则当\\(x > 0\\) 时我们有\\(f(x) = \\log x,\\) 故\\(f'(x) =\\frac{1}{x}.\\) 当\\(x < 0\\) 时</p><p>\\(f(x) = \\log (-x),\\) 故\\(f'(x) =\\frac{1}{-x} \\cdot (-1) =\\frac{1}{x},\\) 因此对任意\\(x \\ne 0\\) 我们有\\(f'(x) =\\frac{1}{x}.\\)</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.2.4"
    ]
  },
  {
    "id": "E3.2.6",
    "kind": "ex",
    "section": "s3.2",
    "order": 150,
    "label": "例 3.2.6",
    "title": "设 f (x) 在 x 处可微且 f (x) ≠ 0. 则 g(",
    "source": "讲义 p.83",
    "sourcePages": [
      93
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "uses": [
        "T3.2.4"
      ],
      "related": [
        "E3.2.1",
        "E3.2.2",
        "E3.2.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(f(x)\\) 在\\(x\\) 处可微且\\(f(x) \\ne 0.\\) 则\\(g(x) = \\log |f(x)|\\) 在\\(x\\) 附近有定义, 且\\(g'(x) =\\frac{f'(x)}{f(x)}.\\)</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.2.4"
    ]
  },
  {
    "id": "T3.2.4",
    "kind": "thm",
    "section": "s3.2",
    "order": 40,
    "label": "定理 3.2.4",
    "title": "反函数求导法则",
    "source": "讲义 p.83",
    "sourcePages": [
      93
    ],
    "sourceFormat": "latex",
    "idea": [
      "把反函数差商写成原函数差商的倒数；逆函数连续保证 y→y₀ 时 x→x₀。f′(x₀)≠0 是分母非零及局部单调的关键。"
    ],
    "techniques": [
      "tech-inverse-derivative"
    ],
    "links": {
      "prereq": [
        "T3.2.3"
      ],
      "related": [],
      "problems": [
        "E3.2.1",
        "E3.2.2",
        "E3.2.3",
        "E3.2.4"
      ]
    },
    "body": "<p>设函数\\(f : X \\to Y\\) 在\\(x_{0} \\in X\\) 处可导\\(, f'(x_{0}) = 0,\\) 其逆函数\\(f^{-1} : Y \\to X\\) 存在且在</p><p>\\(y_{0} = f(x_{0})\\) 处连续. 则\\(f^{-1}\\) 在\\(y_{0}\\) 处可导, 且\\[(f^{-1})'(y_{0}) =\\frac{1}{f'(x_{0})}.\\]</p>",
    "proof": "<p>由\\(f^{-1}\\) 在\\(y_{0}\\) 处的连续性可知\\[\\lim _{y\\to y_{0}}f^{-1}(y) = f^{-1}(y_{0}),\\]并且由\\(f\\) 是一一映射的性质可知当\\(y = y_{0}\\) 时\\(f^{-1}(y) = f^{-1}(y_{0}).\\) 利用\\(f\\) 在\\(x_{0}\\) 处的可导性以及\\(f'(x_{0}) \\ne 0\\) 的条件我们得到\\[\\begin{gathered}\\lim _{y\\to y_{0}}\\frac{f^{-1}(y) -f^{-1}(y_{0})}{y -y_{0}}= \\lim _{y\\to y_{0}}\\frac{x -x_{0}}{f(x) -f(x_{0})}()\\\\= \\lim _{y\\to y_{0}}\\frac{1}{\\frac{f(x)-f(x_{0})}{x-x_{0}}}= \\lim _{x\\to x_{0}}\\frac{1}{\\frac{f(x)-f(x_{0})}{x-x_{0}}}\\\\=\\frac{1}{f'(x_{0})}.\\end{gathered}\\]</p><p>其中\\(x = f^{-1}(y)\\)定理证毕.\\[\\begin{gathered}(-\\frac{\\pi }{2},\\frac{\\pi }{2})\\\\\\arcsin ' y =\\frac{1}{\\cos x} =\\frac{1}{\\sqrt {1 -y^{2}}}.\\end{gathered}\\]</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "E3.2.7",
    "kind": "ex",
    "section": "s3.2",
    "order": 160,
    "label": "例 3.2.7",
    "title": "正弦函数 sin x, x ∈ − π2 , π2 有反函数 a",
    "source": "讲义 p.83",
    "sourcePages": [
      93
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "uses": [
        "T3.2.4"
      ],
      "related": [
        "E3.2.1",
        "E3.2.2",
        "E3.2.3"
      ],
      "problems": []
    },
    "problem": "<p>正弦函数\\(\\sin x, x \\in\\)有反函数\\(\\arcsin y, y \\in (-1, 1).\\) 它的导数有表达式</p><p>同样, 余弦函数\\(\\cos x, x \\in (0, \\pi )\\) 的反函数\\(\\arccos y\\) 的导数为\\[\\arccos ' y = -\\frac{1}{\\sqrt {1 -y^{2}}}.\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.2.4"
    ]
  },
  {
    "id": "E3.2.8",
    "kind": "ex",
    "section": "s3.2",
    "order": 170,
    "label": "例 3.2.8",
    "title": "正切函数 tan x 以及余切函数 cot x 的反函数的导数有",
    "source": "讲义 p.83",
    "sourcePages": [
      93
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "uses": [
        "T3.2.4"
      ],
      "related": [
        "E3.2.1",
        "E3.2.2",
        "E3.2.3"
      ],
      "problems": []
    },
    "problem": "<p>正切函数\\(\\tan x\\) 以及余切函数\\(\\cot x\\) 的反函数的导数有如下公式给出</p><p>\\[\\arctan ' x =\\frac{1}{1 + x^{2}} ,arccot' x = -\\frac{1}{1 + x^{2}} .\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.2.4"
    ]
  },
  {
    "id": "E3.2.9",
    "kind": "ex",
    "section": "s3.2",
    "order": 180,
    "label": "例 3.2.9",
    "title": "反双曲函数及其导数",
    "source": "讲义 p.83–84",
    "sourcePages": [
      93,
      94
    ],
    "sourceFormat": "checked",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "links": {
      "uses": [
        "T3.2.4"
      ],
      "related": [
        "E3.2.1",
        "E3.2.2",
        "E3.2.3"
      ],
      "problems": []
    },
    "problem": "<p>双曲函数的反函数及其导数有如下表示:\\[\\begin{gathered}\\operatorname{arsinh}x=\\log(x+\\sqrt{1+x^2}),\\;\\operatorname{arsinh}'x=\\frac1{\\sqrt{1+x^2}},\\; x\\in\\mathbb R;\\\\\\operatorname{arcosh}x=\\log(x\\pm\\sqrt{x^2-1}),\\;\\operatorname{arcosh}'x=\\pm\\frac1{\\sqrt{x^2-1}},\\; x>1;\\\\\\operatorname{artanh}x=\\frac12\\log\\frac{1+x}{1-x},\\;\\operatorname{artanh}'x=\\frac1{1-x^2},\\;|x|<1;\\\\\\operatorname{arcoth}x=\\frac12\\log\\frac{x+1}{x-1},\\;\\operatorname{arcoth}'x=\\frac1{1-x^2},\\;|x|>1.\\end{gathered}\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.2.4"
    ]
  },
  {
    "id": "D3.3.1",
    "kind": "def",
    "section": "s3.3",
    "order": 10,
    "label": "定义 3.3.1",
    "title": "高阶导数与 Cⁿ",
    "source": "讲义 p.85–86",
    "sourcePages": [
      95,
      96
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-leibniz"
    ],
    "links": {
      "prereq": [],
      "related": [
        "T3.3.1"
      ],
      "problems": [
        "E3.3.1",
        "E3.3.2",
        "E3.3.3"
      ]
    },
    "body": "<p>若函数\\(f\\) 在其定义域\\(X\\) 的每一点处可导, 并且其导函数\\(f'(x)\\) 在\\(X\\) 上连续, 则称\\(f(x)\\)</p><p>是\\(X\\) 上的连续可微函数. 记\\(X\\) 上全体连续可微函数所构成的集合为\\(C^{1}(X).\\) 一般地, 若函数\\(f(x)\\)在\\(X\\) 上每一点处有直到\\(n\\) 阶的导数, 且\\(f^{(n)}(x)\\) 在\\(X\\) 上连续, 则称\\(f(x)\\) 是\\(X\\) 上的\\(n\\) 阶连续可微函数, 记为\\(f \\in C^{n}(X).\\) 称\\(f\\) 是\\(X\\) 上的光滑函数, 如果\\[\\setminus ^{\\infty }\\]\\[f \\in C^{\\infty }(X) =C^{n}(X).\\]\\[{}_{n=1}\\]注3.3.1. 设\\(f\\) 在\\(x \\in X\\) 的邻域\\(U_{X}(x, \\delta )\\) 上可导, 则它在\\(U_{X}(x, \\delta )\\) 的每一点处可微, 由此我们得到映射\\[df : U_{X}(x, \\delta ) \\to L(\\mathbb{R}, \\mathbb{R}),\\]其中\\(L(\\mathbb{R}, \\mathbb{R})\\) 为由\\(\\mathbb{R}\\) 上的所有线性函数构成的\\(\\mathbb{R}\\) 上的线性空间. 我们称\\(df\\) 在\\(x \\in U_{X}(x, \\delta )\\) 处是可微的, 如果存在线性映射\\[B(x): \\mathbb{R} \\to L(\\mathbb{R}, \\mathbb{R})\\]使得当\\(h \\to 0, x + h \\in X\\) 时\\[df(x + h) -df(x) = B(x)(h) + o(h).\\tag{3.3.1}\\]</p><p>此时, 我们称\\(f\\) 在\\(x\\) 处是2 阶可微的, 记\\(B(x)\\) 为\\(d^{2}f(x),\\) 并称之为\\(f\\) 在\\(x\\) 处的2 阶微分. 作为\\(\\mathbb{R}\\)上的线性函数\\(, B(x)(h), o(h)\\) 在\\(k \\in \\mathbb{R}\\) 上的作用可以表示为\\[B(x)(h)(k) = \\alpha (x; h)k,o(h)(k) = \\beta (x; h)k,\\]这里\\(\\alpha (x; h), \\beta (x; h) \\in \\mathbb{R}.\\) 由于\\(B(x)\\) 是线性映射, 故\\(\\alpha (x; h)\\) 可以表示为\\[\\alpha (x; h) = \\gamma (x)h;\\]又由于\\(o(h)\\) 是比\\(h\\) 更高阶的无穷小量, 故\\(\\beta (x; h)\\) 满足条件\\[\\lim _{h\\to 0}\\frac{\\beta (x; h)}{h}= 0.\\]将(3.3.1)两边的线性函数作用在任意的\\(k \\in \\mathbb{R}\\) 上, 我们得到\\[f'(x + h)k -f'(x)k = \\gamma (x)hk + \\beta (x; h)k,\\]从而\\[\\gamma (x) = \\lim _{h\\to 0}\\frac{f'(x + h) -f'(x)}{h}.\\]由此可知, 函数\\(f\\) 在\\(x\\) 处2 阶可导等价于它在\\(x\\) 处2 阶可微, 此时我们有\\[d^{2}f(x)(h)(k) = f''(x)hk.\\]我们将由\\(d^{2}f(x)\\) 给出的双线性函数记为\\[d^{2}f(x): \\mathbb{R}^{2} \\to \\mathbb{R},(h, k) \\mapsto d^{2}f(x)(h, k) = f''(x) dx(h) dx(k).\\]一般地, 我们可以引入函数\\(f\\) 在\\(x\\) 处\\(n\\) 阶可微的概念, 并将\\(n\\) 阶微分记为\\(d^{n}f(x).\\) 它是一个\\(n\\) 重线性函数, 可以表示为\\[\\begin{gathered}d^{n}f(x): \\mathbb{R}^{n} \\to \\mathbb{R},d^{n}f(x)(h_{1}, \\cdots , h_{n}) =\\\\f^{(n)}(x)h_{1} \\cdots h_{n} = f^{(n)}(x) dx(h_{1}) \\cdots dx(h_{n}).\\end{gathered}\\]基于上述\\(d^{n}f(x)\\) 的表示, 我们有时会将\\(f\\) 的\\(n\\) 阶导数记为\\[f^{(n)}(x) = \\frac{d^{n}f}{dx^{n}} (x).\\]</p>"
  },
  {
    "id": "E3.3.1",
    "kind": "ex",
    "section": "s3.3",
    "order": 100,
    "label": "例 3.3.1",
    "title": "常见函数的高阶导数",
    "source": "讲义 p.86–87",
    "sourcePages": [
      96,
      97
    ],
    "sourceFormat": "checked",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-leibniz"
    ],
    "links": {
      "uses": [
        "T3.3.1"
      ],
      "related": [
        "E3.3.1",
        "E3.3.2",
        "E3.3.3"
      ],
      "problems": []
    },
    "problem": "<p>以下是一些常见函数的高阶导数示例:\\[\\begin{gathered}f(x)=x^\\alpha,\\; f^{(n)}(x)=\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)x^{\\alpha-n},\\\\f(x)=e^x,\\; f^{(n)}(x)=e^x,\\\\f(x)=\\log x,\\; f^{(n)}(x)=\\frac{(-1)^{n-1}(n-1)!}{x^n},\\\\f(x)=\\sin x,\\; f^{(n)}(x)=\\sin\\left(x+\\frac n2\\pi\\right),\\\\f(x)=\\cos x,\\; f^{(n)}(x)=\\cos\\left(x+\\frac n2\\pi\\right),\\\\f(x)=\\arctan x,\\; f'(x)=\\frac1{1+x^2},\\; f''(x)=-\\frac{2x}{(1+x^2)^2}.\\end{gathered}\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.3.1"
    ]
  },
  {
    "id": "E3.3.2",
    "kind": "ex",
    "section": "s3.3",
    "order": 110,
    "label": "例 3.3.2",
    "title": "我们前面提到的牛顿方程 F⃗ = m⃗a 现在可以表示为",
    "source": "讲义 p.87",
    "sourcePages": [
      97
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-leibniz"
    ],
    "links": {
      "uses": [
        "T3.3.1"
      ],
      "related": [
        "E3.3.1",
        "E3.3.2",
        "E3.3.3"
      ],
      "problems": []
    },
    "problem": "<p>我们前面提到的牛顿方程\\(F = ma\\) 现在可以表示为</p><p>\\[F(r, t) = m\\frac{d_{2}r}{dt^{2}} .\\]例如, 质点的自由落体运动满足方程\\[m\\frac{d^{2}z}{dt^{2}} = -\\frac{GMm}{(z + R)^{2}} ,\\]这里\\(G\\) 是万有引力常数\\(, M, m\\) 分别为地球和质点的质量\\(, R\\) 为地球的半径\\(, z(t)\\) 为质点在\\(t\\) 时刻离地面的高度. 记\\(g =\\frac{GM}{R^{2}},\\) 并注意到当质点离地面的高度远小于地球半径时, 可对上述Newton 方程作如下近似:\\[\\begin{gathered}\\frac{d^{2}z}{dt^{2}} = -g,\\\\z(t) = -\\frac{1}{2}gt^{2} -v(0)t + z(0),\\end{gathered}\\]该方程的解可以表示为其中\\(v(0)\\) 和\\(z(0)\\) 分别为质点的初速度和初始高度.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.3.1"
    ]
  },
  {
    "id": "T3.3.1",
    "kind": "thm",
    "section": "s3.3",
    "order": 20,
    "label": "定理 3.3.1（Leibniz）",
    "title": "Leibniz 公式",
    "source": "讲义 p.87",
    "sourcePages": [
      97
    ],
    "sourceFormat": "latex",
    "idea": [
      "对 n 归纳，把 n+1 阶导数写成 n 阶 Leibniz 展开各项再求导，再用 Pascal 恒等式 C(n,k-1)+C(n,k)=C(n+1,k) 合并同类项。"
    ],
    "techniques": [
      "tech-induction",
      "tech-leibniz"
    ],
    "links": {
      "prereq": [
        "D3.3.1"
      ],
      "related": [],
      "problems": [
        "E3.3.1",
        "E3.3.2",
        "E3.3.3"
      ]
    },
    "body": "<p>设定义在\\(X\\) 上的函数\\(f, g\\) 在\\(x \\in X\\) 处有\\(n\\) 阶导数, 则</p><p>\\[(fg)^{(n)}(x) =\\sum ^{n}_{k=0}(nk)f^{(k)}(x)g^{(n-k)}(x).\\]</p>",
    "proof": "<p>我们用归纳法证明. 当\\(n = 1\\) 时结论显然成立. 现假设上述公式对\\(n\\) 阶导数成立, 考虑\\(n + 1\\)阶导数:\\[\\begin{gathered}(fg)^{(n+1)} =\\sum ^{n}_{k=0}(nk)f^{(k+1)}g^{(n-k)} +\\sum ^{n}_{k=0}(nk)f^{(k)}g^{(n+1-k)}\\\\=\\sum ^{n+1}_{k=1}(k -n1)f^{(}((^{k)}g^{(n+1-})^{k)} +(\\sum ^{n}_{k=0}))(nk)f^{(k)}g^{(n+1-k)}\\\\\\sum ^{n}_{k=1}k -n1n\\end{gathered}\\]\\[\\begin{gathered}= f^{(n+1)}g ++f^{(k)}g^{(n+1-k)} + fg^{(n+1)}\\\\\\sum ()k\\\\^{n+1}n + 1_{(k)}\\\\=fg^{(n+1-k)}.\\\\_{k=0}k\\end{gathered}\\]由数学归纳法, 定理证毕.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "E3.3.3",
    "kind": "ex",
    "section": "s3.3",
    "order": 120,
    "label": "例 3.3.3",
    "title": "我们来求 f (x) = arctan x 在 x = 0 处的",
    "source": "讲义 p.87–88",
    "sourcePages": [
      97,
      98
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-leibniz"
    ],
    "links": {
      "uses": [
        "T3.3.1"
      ],
      "related": [
        "E3.3.1",
        "E3.3.2",
        "E3.3.3"
      ],
      "problems": []
    },
    "problem": "<p>我们来求\\(f(x) = \\arctan x\\) 在\\(x = 0\\) 处的\\(n\\) 阶导数\\(f^{(n)}(0),\\) 为此对恒等式</p><p>\\[(1 + x^{2})f'(x) = 1\\]两边同时求\\(n\\) 阶导数, 利用Leibniz 公式, 得到\\[(1 + x^{2})f^{(n+1)}(x) + 2xnf^{(n)}(x) + 2 \\cdot \\frac{n(n -1)}{2}f^{(n-1)}(x) = 0.\\]将\\(x = 0\\) 代入, 得递推关系\\[f^{(n+1)}(0) + n(n -1)f^{(n-1)}(0) = 0.\\]已知\\(f(0) = 0, f''(0) = 0,\\) 利用递推式可得\\[f^{(2n+1)}(0) = (-1)^{n}(2n)!,f^{(2n)}(0) = 0.\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.3.1"
    ]
  },
  {
    "id": "D3.4.1",
    "kind": "def",
    "section": "s3.4",
    "order": 10,
    "label": "定义 3.4.1",
    "title": "极大值、极小值与极值",
    "source": "讲义 p.88–89",
    "sourcePages": [
      98,
      99
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-rolle"
    ],
    "links": {
      "prereq": [],
      "related": [
        "T3.4.1"
      ],
      "problems": [
        "E3.4.1",
        "E3.4.2",
        "E3.4.3",
        "E3.4.4"
      ]
    },
    "body": "<p>给定函数\\(f : X \\to \\mathbb{R}\\) 以及\\(x_{0} \\in X.\\) 若存在\\(\\delta > 0,\\) 使得</p><p>\\[f(x) \\leqslant f(x_{0}),\\forall x \\in U_{X}(x_{0}, \\delta ),\\tag{3.4.1}\\]</p><p>则称\\(x_{0}\\) 为\\(f\\) 的一个极大值点, 并称\\(f(x_{0})\\) 为\\(f\\) 的一个极大值. 若将上述不等号改成严格小于号, 即\\[f(x) < f(x_{0}),\\forall x \\in U_{X}(x_{0}, \\delta ) \\setminus \\{x_{0}\\},\\]则称\\(x_{0}\\) 为\\(f\\) 的严格极大值点\\(, f(x_{0})\\) 为\\(f\\) 的严格极大值. 类似地, 可定义极小值点与极小值, 以及严格极小值点与严格极小值. 极大值点与极小值点统称为极值点, 极大值与极小值统称为极值.</p>"
  },
  {
    "id": "T3.4.1",
    "kind": "thm",
    "section": "s3.4",
    "order": 20,
    "label": "定理 3.4.1（Fermat）",
    "title": "Fermat 定理",
    "source": "讲义 p.89",
    "sourcePages": [
      99
    ],
    "sourceFormat": "checked",
    "idea": [
      "可微展开为 f(x₀+h)-f(x₀)=(f′(x₀)+o(1))h。若导数非零，右端随 h 变号；极值要求左端局部不变号，产生矛盾。"
    ],
    "techniques": [
      "tech-linear-main",
      "tech-sign"
    ],
    "links": {
      "prereq": [
        "D3.1.1",
        "D3.4.1"
      ],
      "related": [
        "T3.4.2",
        "T3.4.7"
      ],
      "problems": [
        "E3.4.1",
        "E3.4.2",
        "E3.4.3",
        "E3.4.4"
      ]
    },
    "body": "<p>设函数 \\(f:(a,b)\\to\\mathbb R\\) 在其极值点 \\(x_0\\) 处可导，则必有 \\(f'(x_0)=0\\)。</p>",
    "proof": "<p>由于 \\(f\\) 在 \\(x_0\\) 处可导，故当 \\(h\\to0\\) 且 \\(x_0+h\\in(a,b)\\) 时，有</p>\\[f(x_0+h)-f(x_0)=f'(x_0)h+o(h)=(f'(x_0)+o(1))h.\\]<p>若 \\(f'(x_0)\\ne0\\)，则当 \\(h\\) 充分小时，\\(f'(x_0)+o(1)\\) 与 \\(f'(x_0)\\) 同号，故上式右边随 \\(h\\) 的符号改变而变号。另一方面，由于 \\(x_0\\) 是 \\(f\\) 的极值点，故当 \\(h\\) 充分小时，上式左边不变号，这与右边随 \\(h\\) 变号矛盾。因此必有 \\(f'(x_0)=0\\)。定理证毕。</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "D3.4.2",
    "kind": "def",
    "section": "s3.4",
    "order": 30,
    "label": "定义 3.4.2",
    "title": "驻点",
    "source": "讲义 p.89",
    "sourcePages": [
      99
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-rolle"
    ],
    "links": {
      "prereq": [
        "T3.4.1"
      ],
      "related": [
        "T3.4.2"
      ],
      "problems": [
        "E3.4.1",
        "E3.4.2",
        "E3.4.3",
        "E3.4.4"
      ]
    },
    "body": "<p>设函数\\(f : X \\to \\mathbb{R}\\) 在\\(x_{0}\\) 处可导. 若\\(f'(x_{0}) = 0,\\) 则称\\(x_{0}\\) 为\\(f\\) 的一个驻点.</p><p>注3.4.1. 驻点不一定是极值点, 例如\\(x_{0} = 0\\) 是函数\\(f(x) = x^{3}\\) 的驻点, 但不是极值点.</p>"
  },
  {
    "id": "T3.4.2",
    "kind": "thm",
    "section": "s3.4",
    "order": 40,
    "label": "定理 3.4.2（Rolle）",
    "title": "Rolle 定理",
    "source": "讲义 p.89",
    "sourcePages": [
      99
    ],
    "sourceFormat": "checked",
    "idea": [
      "非常值函数在端点等值时，最大或最小至少有一个不能在两端取得。闭区间最值定理给出内部极值点，再用 Fermat 得导数为零。"
    ],
    "techniques": [
      "tech-extreme-value",
      "tech-fermat"
    ],
    "links": {
      "prereq": [
        "T2.8.6",
        "T3.4.1"
      ],
      "related": [
        "T3.4.3",
        "T3.4.6"
      ],
      "problems": [
        "E3.4.1",
        "E3.4.2",
        "E3.4.3",
        "E3.4.4"
      ]
    },
    "body": "<p>设函数 \\(f\\) 在 \\([a,b]\\) 上连续，在 \\((a,b)\\) 上可导，并且 \\(f(a)=f(b)\\)，则存在 \\(x_0\\in(a,b)\\) 使得 \\(f'(x_0)=0\\)。</p>",
    "proof": "<p>不仿设 \\(f\\) 不是常值函数。由 \\(f(a)=f(b)\\) 可知，连续函数 \\(f\\) 必定在 \\((a,b)\\) 中的某点 \\(x_0\\) 处取到最大或最小值。由此可知 \\(x_0\\) 为 \\(f\\) 的一个极值点，故由 Fermat 定理得知 \\(f'(x_0)=0\\)。定理证毕。</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T3.4.3",
    "kind": "thm",
    "section": "s3.4",
    "order": 50,
    "label": "定理 3.4.3（Lagrange 中值定理）",
    "title": "Lagrange 中值定理",
    "source": "讲义 p.89",
    "sourcePages": [
      99
    ],
    "sourceFormat": "checked",
    "idea": [
      "减去连接两端点的割线，构造 F(x)=f(x)-[f(a)+斜率·(x-a)]。辅助函数端点同值为零，Rolle 的零点正是切线平行于割线的位置。"
    ],
    "techniques": [
      "tech-aux-function",
      "tech-rolle"
    ],
    "links": {
      "prereq": [
        "T3.4.2"
      ],
      "related": [
        "C3.4.4",
        "C3.4.5",
        "T3.7.2"
      ],
      "problems": [
        "E3.4.1",
        "E3.4.2",
        "E3.4.3",
        "E3.4.4"
      ]
    },
    "body": "<p>设函数 \\(f\\) 在 \\([a,b]\\) 上连续，在 \\((a,b)\\) 上可导，则存在 \\(x_0\\in(a,b)\\) 使得</p>\\[f(b)-f(a)=f'(x_0)(b-a).\\]",
    "proof": "<p>利用过平面上 \\((a,f(a))\\)，\\((b,f(b))\\) 两点的直线方程</p>\\[y=f(a)+\\frac{f(b)-f(a)}{b-a}(x-a),\\]<p>我们来定义辅助函数 \\(F:[a,b]\\to\\mathbb R\\) 使得</p>\\[F(x)=f(x)-\\left(f(a)+\\frac{f(b)-f(a)}{b-a}(x-a)\\right).\\]<p>则 \\(F\\) 在 \\([a,b]\\) 上连续，在 \\((a,b)\\) 上可导，并且 \\(F(a)=F(b)=0\\)，故由 Rolle 定理可知存在 \\(x_0\\in(a,b)\\) 使得 \\(F'(x_0)=0\\)，即</p>\\[f(b)-f(a)=f'(x_0)(b-a).\\]<p>定理证毕。</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "E3.4.1",
    "kind": "ex",
    "section": "s3.4",
    "order": 100,
    "label": "例 3.4.1",
    "title": "设 f 在 (a, b) 上可导且 f ′ 有界, 则 f 在 ",
    "source": "讲义 p.89–90",
    "sourcePages": [
      99,
      100
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-rolle"
    ],
    "links": {
      "uses": [
        "T3.4.8"
      ],
      "related": [
        "E3.4.1",
        "E3.4.2",
        "E3.4.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(f\\) 在\\((a, b)\\) 上可导且\\(f'\\) 有界, 则\\(f\\) 在\\((a, b)\\) 上一致连续.</p><p>证明. 由Lagrange 中值定理可知, 对任意给定的\\(x, y \\in (a, b),\\) 存在\\(\\xi \\in (a, b)\\) 使得\\[f(y) -f(x) = f'(\\xi )(y -x).\\]因此\\[|f(y) -f(x)| \\leqslant M |y -x| ,\\forall x, y \\in (a, b),\\]其中\\(M\\) 为\\(|f'(x)|\\) 的上界. 故\\(f\\) 在\\((a, b)\\) 上一致连续.</p><p>利用Lagrange 中值定理, 我们也容易得到如下推论.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.4.8"
    ]
  },
  {
    "id": "C3.4.4",
    "kind": "cor",
    "section": "s3.4",
    "order": 60,
    "label": "推论 3.4.4",
    "title": "导数非负则函数单调",
    "source": "讲义 p.90",
    "sourcePages": [
      100
    ],
    "sourceFormat": "latex",
    "idea": [
      "任取 x<y，对 [x,y] 用 Lagrange 中值定理，把 f(y)-f(x) 写成 f′(ξ)(y-x)，由导数符号直接得到函数值大小。"
    ],
    "techniques": [
      "tech-lagrange"
    ],
    "links": {
      "prereq": [
        "T3.4.3"
      ],
      "related": [
        "C3.4.5"
      ],
      "problems": [
        "E3.4.1",
        "E3.4.2",
        "E3.4.3",
        "E3.4.4"
      ]
    },
    "body": "<p>设\\(f\\) 在\\((a, b)\\) 上可导, 且对任意\\(x \\in (a, b)\\) 有\\(f'(x) \\geqslant 0,\\) 则\\(f\\) 在\\((a, b)\\) 上单调递增.</p>",
    "proof": "<p>任取 x<y（均在 (a,b) 内）。f 在 [x,y] 上连续、在 (x,y) 上可导，由 Lagrange 中值定理，存在 ξ∈(x,y) 使 f(y)-f(x)=f′(ξ)(y-x)≥0。因此 f(y)≥f(x)，即 f 在 (a,b) 上单调递增。</p>",
    "proofSrc": "own"
  },
  {
    "id": "C3.4.5",
    "kind": "cor",
    "section": "s3.4",
    "order": 70,
    "label": "推论 3.4.5",
    "title": "导数恒零等价于常值函数",
    "source": "讲义 p.90",
    "sourcePages": [
      100
    ],
    "sourceFormat": "latex",
    "idea": [
      "必要性直接求导；充分性用 Lagrange 中值定理证明任意两点函数值差为零。核心是把局部导数信息提升为区间整体结论。"
    ],
    "techniques": [
      "tech-lagrange"
    ],
    "links": {
      "prereq": [
        "C3.4.4"
      ],
      "related": [
        "T3.4.6"
      ],
      "problems": [
        "E3.4.1",
        "E3.4.2",
        "E3.4.3",
        "E3.4.4"
      ]
    },
    "body": "<p>设\\(f\\) 在\\((a, b)\\) 上可导, 则\\(f\\) 为\\((a, b)\\) 上的常值函数的充要条件是\\(f'(x) = 0, \\forall x \\in (a, b).\\)</p><p>由上述推论可知, 两个定义在\\((a, b)\\) 上的可微函数只差一个常数的充要条件是它们的导函数相等.</p>",
    "proof": "<p>若 f 为常值函数，则各点差商恒为零，所以 f′≡0。反之，若 f′≡0，任取 x,y∈(a,b)，由 Lagrange 中值定理，存在介于 x,y 之间的 ξ，使 f(y)-f(x)=f′(ξ)(y-x)=0。因此任意两点函数值相同，f 为常值函数。</p>",
    "proofSrc": "own"
  },
  {
    "id": "T3.4.6",
    "kind": "thm",
    "section": "s3.4",
    "order": 80,
    "label": "定理 3.4.6（Cauchy 中值定理）",
    "title": "Cauchy 中值定理",
    "source": "讲义 p.90",
    "sourcePages": [
      100
    ],
    "sourceFormat": "checked",
    "idea": [
      "构造 F=f·(g(b)-g(a))-g·(f(b)-f(a))，端点值相等。Rolle 给出 F′(ξ)=0，即使 g(b)=g(a) 也无需单独排除。"
    ],
    "techniques": [
      "tech-aux-function",
      "tech-rolle"
    ],
    "links": {
      "prereq": [
        "T3.4.2"
      ],
      "related": [
        "T3.6.1"
      ],
      "problems": [
        "E3.4.1",
        "E3.4.2",
        "E3.4.3",
        "E3.4.4"
      ]
    },
    "body": "<p>设函数 \\(f,g\\) 在 \\([a,b]\\) 上连续，在 \\((a,b)\\) 上可微，则存在 \\(\\xi\\in(a,b)\\) 使得</p>\\[f'(\\xi)(g(b)-g(a))=g'(\\xi)(f(b)-f(a)).\\]",
    "proof": "<p>我们考虑 \\((a,b)\\) 上的函数</p>\\[F(x)=f(x)(g(b)-g(a))-g(x)(f(b)-f(a)).\\]<p>则我们有 \\(F(a)=F(b)\\)，故利用 Rolle 定理可知存在 \\(\\xi\\in(a,b)\\) 使得 \\(F'(\\xi)=0\\)，此即所要证明之等式。定理证毕。</p><p><b>注 3.4.2.</b> 在上面的 Cauchy 中值定理中，如果 \\(g'(x)\\ne0\\)，\\(\\forall x\\in(a,b)\\)，则必有 \\(g(a)\\ne g(b)\\)。此时我们有</p>\\[\\frac{f(b)-f(a)}{g(b)-g(a)}=\\frac{f'(\\xi)}{g'(\\xi)}.\\]",
    "proofSrc": "textbook"
  },
  {
    "id": "E3.4.2",
    "kind": "ex",
    "section": "s3.4",
    "order": 110,
    "label": "例 3.4.2",
    "title": "设 f 在 [a, b] 上连续, 在 (a, b) 上 2 阶",
    "source": "讲义 p.90–91",
    "sourcePages": [
      100,
      101
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-rolle"
    ],
    "links": {
      "uses": [
        "T3.4.8"
      ],
      "related": [
        "E3.4.1",
        "E3.4.2",
        "E3.4.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(f\\) 在\\([a, b]\\) 上连续, 在\\((a, b)\\) 上2 阶可导, 且\\(f(a) = f(b) = 0.\\) 则对任意给定的\\(x \\in (a, b),\\)</p><p>存在\\(\\xi \\in (a, b)\\) 使得\\[f(x) = \\frac{1}{2}f''(\\xi )(x -a)(x -b).\\]证明. 对于固定的\\(x \\in (a, b),\\) 我们定义\\([a, b]\\) 上的函数\\(F\\) 使得\\[F(t) = f(t) -\\frac{f(x)}{(x -a)(x -b)}(t -a)(t -b).\\]则由题设条件可知\\(F(a) = F(b) = 0.\\) 由于\\(F(x) = 0,\\) 故由Rolle 定理可知存在\\(\\xi _{1} \\in (a, x), \\xi _{2} \\in (x, b)\\)使得\\[F'(\\xi _{1}) = F'(\\xi _{2}) = 0.\\]又由于\\(F'\\) 在\\([\\xi _{1}, \\xi _{2}]\\) 上连续, 在\\((\\xi _{1}, \\xi _{2})\\) 上可微, 故再次利用Rolle 定理得知存在\\(\\xi \\in (\\xi _{1}, \\xi _{2})\\) 使得\\(F''(\\xi ) = 0,\\) 也即\\[f''(\\xi ) =\\frac{2f(x)}{(x -a)(x -b)}.\\]定理证毕.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.4.8"
    ],
    "star": true,
    "starWhy": "固定 x 构造带参数辅助函数，并连续两次使用 Rolle，是高阶中值等式的代表模型。"
  },
  {
    "id": "E3.4.3",
    "kind": "ex",
    "section": "s3.4",
    "order": 120,
    "label": "例 3.4.3",
    "title": "设 f (x) = ax2 + bx + c, 则有",
    "source": "讲义 p.91",
    "sourcePages": [
      101
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-rolle"
    ],
    "links": {
      "uses": [
        "T3.4.8"
      ],
      "related": [
        "E3.4.1",
        "E3.4.2",
        "E3.4.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(f(x) = ax^{2} + bx + c,\\) 则有</p><p>\\[f(x + h) -f(x) = f'(\\xi )h = (2a\\xi + b)h,\\]因此\\(\\xi = x +\\frac{h}{2}.\\)</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.4.8"
    ]
  },
  {
    "id": "E3.4.4",
    "kind": "ex",
    "section": "s3.4",
    "order": 130,
    "label": "例 3.4.4",
    "title": "Lagrange 中值点的渐近位置",
    "source": "讲义 p.91",
    "sourcePages": [
      101
    ],
    "sourceFormat": "checked",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-rolle"
    ],
    "links": {
      "uses": [
        "T3.4.8"
      ],
      "related": [
        "E3.4.1",
        "E3.4.2",
        "E3.4.3"
      ],
      "problems": []
    },
    "problem": "<p>设定义在\\(a\\)的某一邻域\\(U\\)上的函数\\(f\\)在\\(a\\)处有2阶导数并且\\(f''(a)\\ne0\\). 则当\\(h\\)充分小时成立\\[f(a+h)-f(a)=f'(a+\\theta(h)h)h,\\]其中\\(\\theta(h)\\)为定义在\\(h_0=0\\)的某一邻域上的函数, 满足\\(\\lim_{h\\to0}\\theta(h)=\\frac12\\).</p><p>证明. 由Lagrange中值定理可知当\\(h\\)充分小时成立\\[f(a+h)-f(a)=f'(a+\\theta(h)h)h,\\qquad0<\\theta(h)<1.\\]由此我们得到\\[\\frac{f(a+h)-f(a)-f'(a)h}{h^2}=\\theta(h)\\frac{f'(a+\\theta(h)h)-f'(a)}{\\theta(h)h}.\\]而上式左边可以表示为\\[\\frac{F(h)-F(0)}{h^2},\\]其中\\(F(h)=f(a+h)-f'(a)h\\). 利用Cauchy中值定理我们得到\\[\\frac{F(h)-F(0)}{h^2}=\\frac{f'(a+\\eta(h))-f'(a)}{2\\eta(h)},\\]其中\\(\\eta(h)\\)介于\\(0\\)和\\(h\\)之间. 由此我们得到\\[\\frac{f'(a+\\eta(h))-f'(a)}{2\\eta(h)}=\\theta(h)\\frac{f'(a+\\theta(h)h)-f'(a)}{\\theta(h)h}.\\]在上式两边令\\(h\\to0\\)并利用题设条件\\(f''(a)\\ne0\\)我们得知\\[\\lim_{h\\to0}\\theta(h)=\\frac12.\\]结论得证.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.4.8"
    ],
    "star": true,
    "starWhy": "把中值点位置 θ(h) 单独写成极限，用 Cauchy 中值定理比较两个差商，技巧迁移价值很高。"
  },
  {
    "id": "T3.4.7",
    "kind": "thm",
    "section": "s3.4",
    "order": 90,
    "label": "定理 3.4.7（Darboux）",
    "title": "Darboux：导函数的介值性",
    "source": "讲义 p.91–92",
    "sourcePages": [
      101,
      102
    ],
    "sourceFormat": "checked",
    "idea": [
      "先把一般介值化为经过 0。若端点导数异号，比如左负右正，则左端右侧、右端左侧的函数值都更小，最小值必在内部，再由 Fermat 得零点。"
    ],
    "techniques": [
      "tech-darboux",
      "tech-extreme-value",
      "tech-fermat"
    ],
    "links": {
      "prereq": [
        "T3.4.1",
        "T2.8.2"
      ],
      "related": [
        "T3.6.1"
      ],
      "problems": [
        "E3.4.1",
        "E3.4.2",
        "E3.4.3",
        "E3.4.4"
      ]
    },
    "body": "<p>设 \\(f\\) 在 \\((a,b)\\) 上可微，则 \\(f'\\) 在 \\((a,b)\\) 上具有介值性质。</p>",
    "proof": "<p>任给 \\(x_1,x_2\\in(a,b)\\)，\\(x_1<x_2\\)，我们不妨假定 \\(f'(x_1)<0\\)，\\(f'(x_2)>0\\)。要证明定理成立，我们只要证明存在 \\(\\xi\\in(x_1,x_2)\\) 使得 \\(f'(\\xi)=0\\)。由 \\(f\\) 在 \\(x_1,x_2\\) 处的可微性可知，当 \\(h>0\\) 趋于零时我们有</p>\\[\\begin{aligned}f(x_1+h)-f(x_1)&=f'(x_1)h+o(h)=(f'(x_1)+o(1))h,\\\\f(x_2)-f(x_2-h)&=f'(x_2)h+o(h)=(f'(x_2)+o(1))h.\\end{aligned}\\]<p>由于 \\(f'(x_1)<0\\)，\\(f'(x_2)>0\\)，故存在 \\(\\delta>0\\) 使得</p>\\[\\begin{aligned}f(x)&<f(x_1),&\\forall x&\\in(x_1,x_1+\\delta),\\\\f(x)&<f(x_2),&\\forall x&\\in(x_2-\\delta,x_2).\\end{aligned}\\]<p>由此可知 \\(f\\) 在 \\((x_1,x_2)\\) 上取到其在 \\([x_1,x_2]\\) 上的最小值，记此最小值点为 \\(\\xi\\)，则由 Fermat 定理我们得到 \\(f'(\\xi)=0\\)。定理证毕。</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T3.4.8",
    "kind": "thm",
    "section": "s3.4",
    "order": 100,
    "label": "定理 3.4.8",
    "title": "端点导数与导函数极限",
    "source": "讲义 p.92",
    "sourcePages": [
      102
    ],
    "sourceFormat": "latex",
    "idea": [
      "在 [a,x] 上用 Lagrange，把右差商写成 f′(ξ)，其中 ξ 随 x→a+ 而趋于 a；再用导函数右极限。可导点处不必预设导函数连续。"
    ],
    "techniques": [
      "tech-lagrange"
    ],
    "links": {
      "prereq": [
        "T3.4.7"
      ],
      "related": [],
      "problems": [
        "E3.4.1",
        "E3.4.2",
        "E3.4.3",
        "E3.4.4"
      ]
    },
    "body": "<p>设\\(f\\) 在\\([a, b]\\) 上连续, 在\\((a, b)\\) 上可微, 且\\(f'\\) 在\\(a\\) 处有右极限. 则\\(f\\) 在\\(a\\) 处有右导数</p><p>并且\\[f_{+}'(a) = \\lim _{x\\to a^{+}}f'(x).\\]</p>",
    "proof": "<p>由Lagrange 中值定理可知, 对任意\\(x \\in (a, b)\\) 成立\\[f(x) -f(a) = f'(\\xi )(x -a),\\xi \\in (a, x),\\]故有\\[\\begin{gathered}\\frac{f(x) -f(a)}{x -a}= f'(\\xi ).\\\\_{+}(a) = \\lim _{x\\to a^{+}}f'(x) = f'(a+).\\end{gathered}\\]令\\(x \\to a\\) 即知\\(f'\\)</p><p>由上述定理可知, 在\\((a, b)\\) 上的可微函数其导函数没有第一类间断点.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T3.5.1",
    "kind": "thm",
    "section": "s3.5",
    "order": 10,
    "label": "定理 3.5.1",
    "title": "可微函数单调性的充要条件",
    "source": "讲义 p.93",
    "sourcePages": [
      103
    ],
    "sourceFormat": "latex",
    "idea": [
      "必要性对单调差商取极限；充分性用 Lagrange。严格单调版本要注意：f′≥0 且不在任何子区间恒零，不能简单误写成处处 f′>0。"
    ],
    "techniques": [
      "tech-lagrange",
      "tech-sign"
    ],
    "links": {
      "prereq": [],
      "related": [
        "T3.5.2"
      ],
      "problems": [
        "E3.5.1",
        "E3.5.2",
        "E3.5.3",
        "E3.5.4"
      ]
    },
    "body": "<p>设\\(f\\) 在\\((a, b)\\) 上可微, 则\\(f\\) 在\\((a, b)\\) 上单调递增的充要条件是对任意\\(x \\in (a, b)\\) 成立</p><p>\\(f'(x) \\geqslant 0;\\) 而\\(f\\) 在\\((a, b)\\) 上严格单调递增的充要条件是对任意\\(x \\in (a, b)\\) 成立\\(f'(x) \\geqslant 0,\\) 并且\\(f'(x)\\)在\\((a, b)\\) 的任一子区间上不恒为零.</p>",
    "proof": "<p>利用Lagrange 中值定理.</p>",
    "proofSrc": "textbook",
    "proofExtra": "<p>展开如下：必要性由单调函数的差商定号，再令差商趋于导数。充分性任取 x<y，由 Lagrange 中值定理得 f(y)-f(x)=f′(ξ)(y-x)≥0。若 f 不严格递增，则存在 x<y 使 f(x)=f(y)；已证的单调性表明 f 在 [x,y] 上恒常，从而 f′ 在该子区间恒零，与附加条件矛盾。反之，若某子区间 f′≡0，则 f 在其上恒常，不可能严格递增。</p>"
  },
  {
    "id": "E3.5.1",
    "kind": "ex",
    "section": "s3.5",
    "order": 100,
    "label": "例 3.5.1",
    "title": "设 f (x) = x − sin x, 则 f ′ (x) =",
    "source": "讲义 p.93–94",
    "sourcePages": [
      103,
      104
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-monotonicity"
    ],
    "links": {
      "uses": [
        "T3.5.4"
      ],
      "related": [
        "E3.5.1",
        "E3.5.2",
        "E3.5.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(f(x) = x -\\sin x,\\) 则\\(f'(x) = 1 -\\cos x\\) 除了在\\(x = 2k\\pi\\) 处取值为零以外大于零, 故\\(f\\) 严</p><p>格单调递增. 由于\\(f(0) = 0,\\) 故当\\(x > 0\\) 时我们有\\(f(x) > 0,\\) 也即\\(x > \\sin x.\\)</p><p>我们再来看函数\\[g(x) =(1\\frac{\\sin x}{x},,x0 < x = 0 \\leqslant .\\frac{\\pi }{2},\\]当\\(x \\in (0,\\frac{\\pi }{2})\\) 时,\\[g'(x) = \\frac{x \\cos x -\\sin x}{x^{2}}= \\frac{(x -\\tan x) \\cos x}{x^{2}}.\\]由于\\((x -\\tan x)' = 1 -1/ \\cos ^{2} x < 0,\\) 故由\\(\\tan 0 = 0\\) 可知当\\(x \\in (0,\\frac{\\pi }{2})\\) 时\\(x -\\tan x < 0,\\) 从而\\(g'(x) < 0,\\) 因此\\(g(x)\\) 在\\((0,\\frac{\\pi }{2})\\) 上是严格单调递减的. 由此利用\\(g(_{\\pi 2} ) =\\frac{2}{\\pi }\\) 我们得到不等式\\[\\frac{\\sin x}{x}> \\frac{2}{\\pi },x \\in [0, \\frac{\\pi }{2}].\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.5.4"
    ]
  },
  {
    "id": "E3.5.2",
    "kind": "ex",
    "section": "s3.5",
    "order": 110,
    "label": "例 3.5.2",
    "title": "考虑多项式",
    "source": "讲义 p.94",
    "sourcePages": [
      104
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-monotonicity"
    ],
    "links": {
      "uses": [
        "T3.5.4"
      ],
      "related": [
        "E3.5.1",
        "E3.5.2",
        "E3.5.3"
      ],
      "problems": []
    },
    "problem": "<p>考虑多项式\\[p(x)=x^5-2x^3-1.\\]则 \\(p(x)\\) 只有一个正根。事实上，由\\[p'(x)=x^2(5x^2-6)\\]可知，当 \\(x\\in[0,\\sqrt{6/5}]\\) 时 \\(p(x)\\) 严格单调递减，而当 \\(x>\\sqrt{6/5}\\) 时 \\(p(x)\\) 严格单调递增。又由于\\[p(0)=-1,\\; \\lim_{x\\to+\\infty}p(x)=+\\infty,\\]故 \\(p(x)\\) 有且只有一个正根。</p><p>下面我们来研究函数的极值性质.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.5.4"
    ]
  },
  {
    "id": "T3.5.2",
    "kind": "thm",
    "section": "s3.5",
    "order": 20,
    "label": "定理 3.5.2（必要条件）",
    "title": "极值的必要条件",
    "source": "讲义 p.94",
    "sourcePages": [
      104
    ],
    "sourceFormat": "latex",
    "idea": [
      "内部极值且可导时直接调用 Fermat；端点或不可导点不在结论范围内，因此求极值候选点时必须另列。"
    ],
    "techniques": [
      "tech-fermat"
    ],
    "links": {
      "prereq": [
        "T3.5.1"
      ],
      "related": [
        "T3.5.3"
      ],
      "problems": [
        "E3.5.1",
        "E3.5.2",
        "E3.5.3",
        "E3.5.4"
      ]
    },
    "body": "<p>设\\(f\\) 为定义在\\(U(x_{0}, \\delta )\\) 上的函数, 其中\\(\\delta > 0.\\) 则\\(x_{0}\\) 为\\(f\\) 的极值点的必要</p><p>条件是: 要么\\(f\\) 在\\(x_{0}\\) 处不可微, 要么\\(f\\) 在\\(x_{0}\\) 处可微且\\(f'(x_{0}) = 0.\\)</p><p>上述必要条件不一定是充分的, 例如函数\\[(\\begin{gathered}x,x \\geqslant 0,\\\\f(x) =\\end{gathered}\\]\\[3x,x < 0\\]在\\(x_{0} = 0\\) 处不可微, 但\\(x_{0}\\) 不是\\(f\\) 的极值点. 又如函数\\(f(x) = x^{3}\\) 在\\(x_{0} = 0\\) 处可微且\\(f'(x_{0}) = 0,\\)但\\(x_{0}\\) 也不是\\(f\\) 的极值点.</p>",
    "proof": "<p>若 f 在 x₀ 不可微，则结论的第一种情形成立。若 f 在 x₀ 可微且 x₀ 为极值点，由于 x₀ 是所给邻域的内点，Fermat 定理给出 f′(x₀)=0，第二种情形成立。</p>",
    "proofSrc": "own"
  },
  {
    "id": "T3.5.3",
    "kind": "thm",
    "section": "s3.5",
    "order": 30,
    "label": "定理 3.5.3（充分条件）",
    "title": "一阶导数判极值",
    "source": "讲义 p.94",
    "sourcePages": [
      104
    ],
    "sourceFormat": "latex",
    "idea": [
      "比较 x₀ 左右导数符号，用局部单调性判断函数值与 f(x₀) 的大小；左增右减为极大，左减右增为极小。"
    ],
    "techniques": [
      "tech-monotonicity"
    ],
    "links": {
      "prereq": [
        "T3.5.2"
      ],
      "related": [
        "T3.5.4"
      ],
      "problems": [
        "E3.5.1",
        "E3.5.2",
        "E3.5.3",
        "E3.5.4"
      ]
    },
    "body": "<p>设\\(f\\) 在\\(\\mathring U(x_{0}, \\delta )\\) 上可微, 且在\\(x_{0}\\) 处连续, 其中\\(\\delta > 0.\\) 则我们有如下结论:</p><ol class=\"tex-enumerate\" start=\"1\"><li><p>如果当\\(x \\in (x_{0} -\\delta , x_{0})\\) 时\\(f'(x) > 0 (\\)或\\(f'(x) < 0),\\) 而当\\(x \\in (x_{0}, x_{0} + \\delta )\\) 时\\(f'(x) < 0 (\\)或</p><p>\\(f'(x) > 0),\\) 则\\(x_{0}\\) 是\\(f\\) 的一个严格极大(或严格极小) 值点.</p></li><li><p>如果当\\(x \\in \\mathring U(x_{0}, \\delta )\\) 时\\(f'(x) > 0 (\\)或\\(f'(x) < 0),\\) 则\\(x_{0}\\) 不是\\(f\\) 的极值点.</p></li></ol>",
    "proof": "<p>利用推论3.4.4 即可.</p><p>上述充分条件不一定是必要的, 如函数\\[f(x) =(20x,^{2} + x^{2} \\sin \\frac{1}{x},xx \\ne 0 = 0,.\\]则\\(x_{0} = 0\\) 是\\(f\\) 的一个严格极小值点, 但它不满足上面定理的充分条件.</p>",
    "proofSrc": "textbook",
    "proofExtra": "<p>展开如下：若左侧 f′>0、右侧 f′<0，分别在左右小区间用 Lagrange 中值定理，得左侧 f(x)<f(x₀)、右侧 f(x)<f(x₀)，故 x₀ 为严格极大值点；导数符号相反时同理得严格极小。若去心邻域内 f′ 始终同号，则函数在左右两侧具有同一严格单调方向，跨越 x₀ 时函数值严格增加或严格减少，因而不是极值点。</p>"
  },
  {
    "id": "T3.5.4",
    "kind": "thm",
    "section": "s3.5",
    "order": 40,
    "label": "定理 3.5.4（用高阶导数表示极值存在的充分条件）",
    "title": "高阶导数判极值",
    "source": "讲义 p.94–95",
    "sourcePages": [
      104,
      105
    ],
    "sourceFormat": "latex",
    "idea": [
      "用首个非零高阶导数分离局部主部。偶数阶由首个非零导数符号判极值，奇数阶两侧增量异号，不是极值。"
    ],
    "techniques": [
      "tech-leading-term"
    ],
    "links": {
      "prereq": [
        "T3.5.3"
      ],
      "related": [],
      "problems": [
        "E3.5.1",
        "E3.5.2",
        "E3.5.3",
        "E3.5.4"
      ]
    },
    "body": "<p>设函数\\(f : U(x_{0}, \\delta ) \\to \\mathbb{R}\\) 在\\(x_{0}\\) 处有直到\\(n \\in \\mathbb{N}\\)</p><p>阶的导数, 并且\\[f'(x_{0}) = \\cdots = f^{(n-1)}(x_{0}) = 0, f^{(n)}(x_{0}) \\ne 0.\\]则我们有如下结论:</p><ol class=\"tex-enumerate\" start=\"1\"><li><p>当\\(n\\) 为奇数时\\(x_{0}\\) 不是\\(f\\) 的极值点.</p></li><li><p>当\\(n\\) 为偶数时, 如果\\(f^{(n)}(x_{0}) > 0,\\) 则\\(f\\) 在\\(x_{0}\\) 处取到严格极小值; 而如果\\(f^{(n)}(x_{0}) < 0,\\) 则\\(f\\)</p><p>在\\(x_{0}\\) 处取到严格极大值.</p></li></ol>",
    "proof": "<p>我们只对\\(n = 2\\) 的情形证明, 当\\(n \\geqslant 3\\) 时定理的证明可用后面我们要讲的定理4.1.1 来同理给出. 由\\(f''(x_{0})\\) 的存在性可知当\\(x \\to x_{0}\\) 时\\[f'(x) -f'(x_{0}) = (f''(x_{0}) + o(1))(x -x_{0}).\\]故如果\\(f''(x_{0}) > 0,\\) 则存在\\(0 < \\delta ' < \\delta\\) 使得当\\(x \\in (x_{0} -\\delta ', x_{0})\\) 时\\(f'(x) < 0,\\) 而当\\(x \\in (x_{0}, x_{0} + \\delta ')\\)时\\(f'(x) > 0,\\) 故此时\\(x_{0}\\) 是\\(f\\) 的一个严格极小值点. 同理可知当\\(f''(x_{0}) < 0\\) 时\\(x_{0}\\) 是\\(f\\) 的一个严格极大值点.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "E3.5.3",
    "kind": "ex",
    "section": "s3.5",
    "order": 120,
    "label": "例 3.5.3",
    "title": "考虑函数 f (x) = (1 + x)α − 1 − αx, ",
    "source": "讲义 p.95",
    "sourcePages": [
      105
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-monotonicity"
    ],
    "links": {
      "uses": [
        "T3.5.4"
      ],
      "related": [
        "E3.5.1",
        "E3.5.2",
        "E3.5.3"
      ],
      "problems": []
    },
    "problem": "<p>考虑函数\\(f(x) = (1 + x)^{\\alpha } -1 -\\alpha x,\\) 其中\\(0 < \\alpha < 1, x > -1.\\) 由</p><p>\\[f'(x) = \\alpha (1 + x)^{\\alpha -1} -\\alpha ,f''(x) = \\alpha (\\alpha -1)(1 + x)^{\\alpha -2}\\]可知\\(f''(x) < 0,\\) 故\\(f'(x)\\) 严格单调递减. 由于\\(f'(0) = 0,\\) 因此当\\(-1 < x < 0\\) 时\\(f'(x) > 0,\\) 而当\\(x > 0\\) 时\\(f'(x) < 0,\\) 因此\\(x_{0} = 0\\) 是\\(f\\) 的最大值点. 因此我们有不等式\\[(1 + x)^{\\alpha } \\leqslant 1 + \\alpha x,x > -1.\\tag{3.5.1}\\]上式只有当\\(x = 0\\) 时才成立等式. 同理可证当\\(\\alpha < 0\\) 或\\(\\alpha > 1\\) 时上式中的不等号要改成大于等于.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.5.4"
    ]
  },
  {
    "id": "E3.5.4",
    "kind": "ex",
    "section": "s3.5",
    "order": 130,
    "label": "例 3.5.4（Young 不等式）",
    "title": "设 a, b > 0, p, q ≠ 0, 1 并且",
    "source": "讲义 p.95",
    "sourcePages": [
      105
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-monotonicity"
    ],
    "links": {
      "uses": [
        "T3.5.4"
      ],
      "related": [
        "E3.5.1",
        "E3.5.2",
        "E3.5.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(a, b > 0, p, q = 0, 1\\) 并且</p><p>\\[\\begin{gathered}11\\\\+ = 1.\\\\p q\\end{gathered}\\tag{3.5.2}\\]则我们有如下的Young 不等式</p><ol class=\"tex-enumerate\" start=\"1\"><li><p>如果\\(p > 1,\\) 则\\[\\begin{gathered}a^{p1} b^{q1} \\leqslant a+ b.\\\\p q\\end{gathered}\\tag{3.5.3}\\]</p></li><li><p>如果\\(p < 1,\\) 则\\[\\begin{gathered}a^{p1} b^{q1} \\geqslant a+ b.\\\\p q\\end{gathered}\\tag{3.5.4}\\]上式只在\\(a = b\\) 时才成立等式.证明. 先设\\(p > 1.\\) 记\\(x =\\frac{a}{b} -1,\\) 则由上述例子中的不等式(3.5.1) 可知\\[(1 + x)^{p1} \\leqslant 1 + \\frac{1}{p}x,\\]且上式只当\\(x = 0\\) 是才成立等式. 由此利用条件(3.5.2) 即知不等式(3.5.3) 成立.</p></li></ol>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.5.4"
    ],
    "star": true,
    "starWhy": "把 Young 不等式化成单变量函数的极值问题，是“齐次化—固定一个变量—求导”的范例。"
  },
  {
    "id": "E3.5.5",
    "kind": "ex",
    "section": "s3.5",
    "order": 140,
    "label": "例 3.5.5（Hölder）",
    "title": "设 ai , bi ≥ 0, i = 1, . . . , n,",
    "source": "讲义 p.95–96",
    "sourcePages": [
      105,
      106
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-monotonicity"
    ],
    "links": {
      "uses": [
        "T3.5.4"
      ],
      "related": [
        "E3.5.1",
        "E3.5.2",
        "E3.5.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(a_{i}, b_{i} \\geqslant 0, i = 1, \\cdots , n, p, q = 0, 1\\) 且满足条件(3.5.2). 则我们有如下的Hölder</p><p>不等式:\\[\\begin{gathered}\\sum ^{n}_{i=1}a_{i}b_{i} \\leqslant (\\sum ^{n}_{i=1}a^{p}_{i})^{p1}(\\sum ^{n}_{i=1}b^{q}_{i})^{q1},p > 1,\\\\\\sum ^{n}_{i=1}a_{i}b_{i} \\geqslant (\\sum ^{n}_{i=1}a^{p}_{i})^{p1}(\\sum ^{n}_{i=1}b^{q}_{i})^{q1},p < 1.\\end{gathered}\\]</p><p>(3.5.5)</p><p>(3.5.6)</p><p>证明. 对任一给定的\\(i \\in \\{1, \\cdots , n\\},\\) 我们在上面的Young 不等式中取\\[a = \\frac{a^{p}_{i}}{A},b = \\frac{b^{q}_{i}}{B},\\]这里\\(A = \\sum ^{n}_{i=1} a^{p}_{i} , B = \\sum ^{n}_{i=1} b^{q}_{i} ,\\) 并且我们不妨假定它们非零. 则当\\(p > 1\\) 时我们有\\[\\frac{a_{i}}{A^{1/p}}\\frac{b_{i}}{B^{1/q}} \\leqslant \\frac{a^{p}_{i}}{pA} +\\frac{b^{q}_{i}}{qB}.\\]将上式两边对\\(i\\) 从\\(1\\) 到\\(n\\) 求和即得不等式\\((3.5.5). p < 1\\) 时的情形同理可证.</p><p>上述Hölder 不等式当且仅当条件\\[Ba^{p}_{i} = Ab^{q}_{i} ,i = 1, \\cdots , n\\]满足时才成立等式.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.5.4"
    ],
    "star": true,
    "starWhy": "由 Young 不等式经归一化和求和得到 Hölder，展示从点式估计到整体不等式的桥梁。"
  },
  {
    "id": "E3.5.6",
    "kind": "ex",
    "section": "s3.5",
    "order": 150,
    "label": "例 3.5.6（Minkowski 不等式）",
    "title": "Minkowski 不等式",
    "source": "讲义 p.96",
    "sourcePages": [
      106
    ],
    "sourceFormat": "checked",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-monotonicity"
    ],
    "links": {
      "uses": [
        "T3.5.4"
      ],
      "related": [
        "E3.5.1",
        "E3.5.2",
        "E3.5.3"
      ],
      "problems": []
    },
    "problem": "<p>(Minkowski不等式). 设\\(a_i,b_i\\geqslant0,i=1,\\ldots,n,p>1\\). 则我们有如下的Minkowski不等式:\\[\\left(\\sum_{i=1}^n(a_i+b_i)^p\\right)^{1/p}\\leqslant\\left(\\sum_{i=1}^na_i^p\\right)^{1/p}+\\left(\\sum_{i=1}^nb_i^p\\right)^{1/p},\\]其中等号成立当且仅当存在\\(\\lambda\\geqslant0\\)使得\\((a_1,\\ldots,a_n)=\\lambda(b_1,\\ldots,b_n)\\).</p><p>证明. 利用Hölder不等式我们有\\[\\begin{gathered}\\sum_{i=1}^n(a_i+b_i)^p=\\sum_{i=1}^na_i(a_i+b_i)^{p-1}+\\sum_{i=1}^nb_i(a_i+b_i)^{p-1}\\\\\\leqslant\\left(\\sum_{i=1}^na_i^p\\right)^{1/p}\\left(\\sum_{i=1}^n(a_i+b_i)^{(p-1)q}\\right)^{1/q}+\\left(\\sum_{i=1}^nb_i^p\\right)^{1/p}\\left(\\sum_{i=1}^n(a_i+b_i)^{(p-1)q}\\right)^{1/q}\\\\=\\left(\\left(\\sum_{i=1}^na_i^p\\right)^{1/p}+\\left(\\sum_{i=1}^nb_i^p\\right)^{1/p}\\right)\\left(\\sum_{i=1}^n(a_i+b_i)^p\\right)^{1/q},\\end{gathered}\\]由此我们得到Minkowski不等式.</p><p>我们注意到, 在上面的Minkowski不等式中如果\\(p<1\\), 则不等号要反向.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.5.4"
    ],
    "star": true,
    "starWhy": "用 Hölder 控制交叉项后提取公共幂次，体现不等式证明中的结构化归。"
  },
  {
    "id": "T3.6.1",
    "kind": "thm",
    "section": "s3.6",
    "order": 10,
    "label": "定理 3.6.1（L’Hôspital 法则）",
    "title": "L’Hôspital 法则",
    "source": "讲义 p.98–99",
    "sourcePages": [
      108,
      109
    ],
    "sourceFormat": "checked",
    "idea": [
      "0/0 型先连续补端点，再用 Cauchy 中值定理把函数比化为导数比。* /∞ 型固定 y 作差，再令 x 靠近端点；无穷端点用 t=-1/x 化归。"
    ],
    "techniques": [
      "tech-cauchy-mvt",
      "tech-lhopital",
      "tech-var-subst"
    ],
    "links": {
      "prereq": [
        "T3.4.6",
        "T3.4.7"
      ],
      "related": [
        "P2.6.1"
      ],
      "problems": [
        "E3.6.1",
        "E3.6.2",
        "E3.6.3"
      ]
    },
    "body": "<p>设 \\(f,g\\) 在 \\((a,b)\\) 上可微，且</p>\\[g'(x)\\ne0,\\;\\lim_{x\\to a^+}\\frac{f'(x)}{g'(x)}=A,\\tag{3.6.1}\\]<p>这里 \\(-\\infty\\le a<b\\le+\\infty\\)，\\(-\\infty\\le A\\le+\\infty\\)。如果</p>\\[\\text{1) }\\lim_{x\\to a^+}f(x)=\\lim_{x\\to a^+}g(x)=0\\;\\text{或者}\\; \\text{2) }\\lim_{x\\to a^+}g(x)=\\infty,\\]<p>则我们有</p>\\[\\lim_{x\\to a^+}\\frac{f(x)}{g(x)}=A.\\tag{3.6.2}\\]",
    "proof": "<p>由于 \\(g'(x)\\ne0\\)，故由 \\(g'(x)\\) 满足介值性质可知 \\(g\\) 在 \\((a,b)\\) 上严格单调。因此如需要的话我们可重新取充分靠近 \\(a\\) 的点 \\(b\\) 使得 \\(g\\) 在 \\((a,b)\\) 上没有零点，且在 \\((a,b]\\) 上连续。我们分情况证明定理结论。</p><p>1. 设 \\(a,b\\) 有限，且 \\(\\lim\\limits_{x\\to a^+}f(x)=\\lim\\limits_{x\\to a^+}g(x)=0\\)。补充定义 \\(f(a)=g(a)=0\\)，则 \\(f,g\\) 在 \\([a,b]\\) 上连续，在 \\((a,b)\\) 上可微，故由 Cauchy 中值定理可知对任意给定的 \\(x\\in(a,b)\\)，存在 \\(\\xi\\in(a,b)\\) 使得</p>\\[\\frac{f(x)-f(a)}{g(x)-g(a)}=\\frac{f'(\\xi)}{g'(\\xi)}.\\]<p>在上式两边令 \\(x\\to a^+\\) 即知 (3.6.2) 成立。</p><p>2. 设 \\(a,b\\) 有限，但 \\(\\lim\\limits_{x\\to a^+}g(x)=\\infty\\)。我们也假定 \\(A\\) 有限。由条件 (3.6.1) 可知，对任意给定的 \\(\\varepsilon>0\\)，存在 \\(\\delta>0\\) 使得当 \\(x,y\\in(a,a+\\delta)\\) 时成立</p>\\[A-\\varepsilon<\\frac{f(x)-f(y)}{g(x)-g(y)}=\\frac{f'(\\xi)}{g'(\\xi)}<A+\\varepsilon,\\]<p>这里 \\(x\\ne y\\)，\\(\\xi\\) 介于 \\(x,y\\) 之间。故有</p>\\[A-\\varepsilon<\\frac{\\dfrac{f(x)}{g(x)}-\\dfrac{f(y)}{g(x)}}{1-\\dfrac{g(y)}{g(x)}}<A+\\varepsilon.\\]<p>由此我们得到</p>\\[A-\\varepsilon\\le\\varliminf_{x\\to a^+}\\frac{f(x)}{g(x)}\\le\\varlimsup_{x\\to a^+}\\frac{f(x)}{g(x)}\\le A+\\varepsilon.\\]<p>由 \\(\\varepsilon\\) 的任意性即知 (3.6.2) 成立。当 \\(A=-\\infty\\) 或 \\(A=+\\infty\\) 时我们可类似地证明定理结论。</p><p>3. 设 \\(a=-\\infty\\)。我们不妨设 \\(b<0\\)。令 \\(t=-\\dfrac1x\\)，则对定义在 \\((0,-\\dfrac1b)\\) 上的函数 \\(f(-\\dfrac1t)\\) 以及 \\(g(-\\dfrac1t)\\) 利用上面已经得到的结论我们有</p>\\[\\lim_{x\\to a^+}\\frac{f(x)}{g(x)}=\\lim_{t\\to0^+}\\frac{f(-\\frac1t)}{g(-\\frac1t)}=\\lim_{t\\to0^+}\\frac{f'(-\\frac1t)}{g'(-\\frac1t)}=A.\\]<p>定理证毕。</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "E3.6.1",
    "kind": "ex",
    "section": "s3.6",
    "order": 100,
    "label": "例 3.6.1",
    "title": "利用 L’Hôspital 法则我们有如下的极限运算.",
    "source": "讲义 p.99",
    "sourcePages": [
      109
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-lhopital"
    ],
    "links": {
      "uses": [
        "T3.6.1"
      ],
      "related": [
        "E3.6.1",
        "E3.6.2",
        "E3.6.3"
      ],
      "problems": []
    },
    "problem": "<p>利用L’Hôspital 法则我们有如下的极限运算.</p><p>\\[\\begin{gathered}1) \\lim _{x\\to 0}\\frac{\\sin x}{x}= \\lim _{x\\to 0}\\frac{\\cos x}{1}= 1.\\\\2) \\lim _{x\\to 0}\\frac{e^{x^{2}}-\\cos x}{\\sin ^{2} x}= \\lim _{x\\to 0}\\frac{2xe^{x^{2}}+ \\sin x}{2 \\sin x \\cos x}= \\frac{3}{2}.\\end{gathered}\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.6.1"
    ]
  },
  {
    "id": "E3.6.2",
    "kind": "ex",
    "section": "s3.6",
    "order": 110,
    "label": "例 3.6.2",
    "title": "设 a > 1, 则我们有",
    "source": "讲义 p.99",
    "sourcePages": [
      109
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-lhopital"
    ],
    "links": {
      "uses": [
        "T3.6.1"
      ],
      "related": [
        "E3.6.1",
        "E3.6.2",
        "E3.6.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(a > 1,\\) 则我们有</p><p>\\[\\begin{gathered}\\lim _{x\\to +\\infty }\\frac{x^{\\alpha }}{a^{x}} =\\\\\\lim _{x\\to +\\infty }\\frac{\\alpha x^{\\alpha -1}}{a^{x} \\log a} =\\\\\\lim _{x\\to +\\infty }\\frac{\\alpha (\\alpha -1) \\cdots (\\alpha -n + 1)x^{\\alpha -n}}{a^{x}(\\log a)^{n}}= 0.\\end{gathered}\\]这里我们取\\(n\\) 使得\\(n > \\alpha .\\)</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.6.1"
    ]
  },
  {
    "id": "E3.6.3",
    "kind": "ex",
    "section": "s3.6",
    "order": 120,
    "label": "例 3.6.3",
    "title": "log x",
    "source": "讲义 p.99",
    "sourcePages": [
      109
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-lhopital"
    ],
    "links": {
      "uses": [
        "T3.6.1"
      ],
      "related": [
        "E3.6.1",
        "E3.6.2",
        "E3.6.3"
      ],
      "problems": []
    },
    "problem": "<p>\\[\\begin{gathered}1) \\lim _{x\\to +\\infty }\\frac{\\log x}{x^{\\alpha }}=\\lim _{x\\to +\\infty }\\frac{1}{\\alpha x^{\\alpha }} = 0,\\\\2) \\lim _{x\\to 0^{+}}x^{\\alpha } \\log x =\\lim _{x\\to +\\infty }\\frac{-\\log x}{x^{\\alpha }}= 0,()\\\\3) \\lim _{x\\to 0^{+}}\\frac{e -(1 + x)^{x1}}{x}= \\lim _{x\\to 0^{+}}(-1)(1 + x)^{x1}-\\frac{\\log (1 + x)}{x^{2}}+\\frac{1}{x(1 + x)}\\\\= -e \\lim _{x\\to 0^{+}}\\frac{\\frac{x}{1+x} -\\log (1 + x)}{x^{2}}= -e \\lim _{x\\to 0^{+}}\\frac{\\frac{1}{(1+x)^{2}} -\\frac{1}{1+x}}{2x}= \\frac{1}{2}e.\\end{gathered}\\]</p><p>这里\\(\\alpha > 0.\\)</p><p>这里\\(\\alpha > 0, .\\)</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.6.1"
    ]
  },
  {
    "id": "D3.7.1",
    "kind": "def",
    "section": "s3.7",
    "order": 10,
    "label": "定义 3.7.1",
    "title": "凸函数、严格凸函数与凹函数",
    "source": "讲义 p.100",
    "sourcePages": [
      110
    ],
    "sourceFormat": "checked",
    "idea": [
      "把凸性改写成三条割线斜率递增。这个代数变形是后续证明连续、单侧可导、导数单调与切线估计的共同入口。"
    ],
    "techniques": [
      "tech-three-slopes"
    ],
    "links": {
      "prereq": [
        "D2.3.1"
      ],
      "related": [
        "T3.7.1",
        "T3.7.2",
        "T3.7.4",
        "T3.7.5"
      ],
      "problems": [
        "E3.7.1",
        "E3.7.2",
        "E3.7.3",
        "E3.7.4"
      ]
    },
    "body": "<p>称函数 \\(f:(a,b)\\to\\mathbb R\\) 为一凸函数，如果对任意 \\(x_1,x_2\\in(a,b)\\) 以及 \\(\\lambda\\in(0,1)\\) 成立如下不等式：</p>\\[f(\\lambda x_1+(1-\\lambda)x_2)\\le\\lambda f(x_1)+(1-\\lambda)f(x_2).\\tag{3.7.1}\\]<p>而如果对任意 \\(x_1,x_2\\in(a,b)\\)，\\(x_1\\ne x_2\\) 以及 \\(\\lambda\\in(0,1)\\)，上述不等式严格成立，则称 \\(f\\) 是严格凸的。如果 \\(-f\\) 为凸函数（或严格凸函数），则称 \\(f\\) 为凹函数（或严格凹函数）。</p><p>记 \\(x=\\lambda x_1+(1-\\lambda)x_2\\)。我们不妨设 \\(x_1<x_2\\)，则 \\(x\\in(x_1,x_2)\\) 并且</p>\\[\\lambda=\\frac{x_2-x}{x_2-x_1},\\qquad1-\\lambda=\\frac{x-x_1}{x_2-x_1}.\\]<p>因此上面的不等式可以表示为</p>\\[\\begin{aligned}f(x)&\\le\\frac{x_2-x}{x_2-x_1}f(x_1)+\\frac{x-x_1}{x_2-x_1}f(x_2)\\\\&=f(x_1)+\\frac{f(x_2)-f(x_1)}{x_2-x_1}(x-x_1),\\end{aligned}\\]<p>它也有如下的等价表示：</p>\\[\\frac{f(x)-f(x_1)}{x-x_1}\\le\\frac{f(x_2)-f(x_1)}{x_2-x_1},\\]<p>或者</p>\\[\\frac{f(x_2)-f(x_1)}{x_2-x_1}\\le\\frac{f(x_2)-f(x)}{x_2-x},\\]<p>或者</p>\\[\\frac{f(x)-f(x_1)}{x-x_1}\\le\\frac{f(x_2)-f(x)}{x_2-x}.\\]"
  },
  {
    "id": "T3.7.1",
    "kind": "thm",
    "section": "s3.7",
    "order": 20,
    "label": "定理 3.7.1",
    "title": "凸函数必连续",
    "source": "讲义 p.100–101",
    "sourcePages": [
      110,
      111
    ],
    "sourceFormat": "latex",
    "idea": [
      "固定 x₀ 左右各一点，用三条割线斜率关系把 f(x) 夹在两条经过 (x₀,f(x₀)) 的直线之间；x→x₀ 时上下界同趋于 f(x₀)。"
    ],
    "techniques": [
      "tech-three-slopes",
      "tech-squeeze"
    ],
    "links": {
      "prereq": [
        "D3.7.1"
      ],
      "related": [
        "T3.7.2"
      ],
      "problems": [
        "E3.7.1",
        "E3.7.2",
        "E3.7.3",
        "E3.7.4"
      ]
    },
    "body": "<p>区间\\((a, b)\\) 上的凸函数一定是连续的.</p>",
    "proof": "<p>设\\(f\\) 是\\((a, b)\\) 上的一个凸函数\\(, x_{0} \\in (a, b).\\) 则对任意\\(a < x_{1} < x_{0} < x < x_{2} < b,\\) 由\\(f\\) 的凸性可知\\[\\begin{gathered}f(x_{0}) + \\frac{f(x_{0}) -f(x_{1})}{x_{0} -x_{1}}(x -x_{0}) \\leqslant f(x) \\leqslant f(x_{0}) +\\\\\\frac{f(x_{2}) -f(x_{0})}{x_{2} -x_{0}}(x -x_{0}).\\end{gathered}\\]</p><p>\\[{}_{y}\\]\\inputfigures/figure-p111图3.2: 凸函数的连续性证明示意图由此我们得到\\[f(x^{0}) \\leqslant _{x}\\frac{\\lim }{\\to x^{+}0}f(x) \\leqslant \\lim _{x\\to x^{+}0}f(x) \\leqslant f(x^{0}).\\]因此\\(\\lim _{x\\to x^{+}0}f(x) = f(x_{0}).\\) 同理可证\\(\\lim _{x\\to x^{-}0}f(x) = f(x_{0}),\\) 我们证明了\\(f\\) 在\\(x\\) 处连续. 定理证毕.</p><p>现设\\(f\\) 为\\((a, b)\\) 上的一个凸函数. 任意取定\\(x_{0} \\in (a, b),\\) 我们定义函数\\[g(x) = \\frac{f(x) -f(x_{0})}{x -x_{0}},x \\in (x_{0}, b).\\]则由\\(f\\) 为凸函数的条件可知\\(g(x)\\) 是单调递增函数, 且有下界\\[\\frac{f(x_{0}) -f(x_{1})}{x_{0} -x_{1}},\\]这里\\(x_{1} \\in (a, x_{0})\\) 为任意取定的一点. 因此\\(g(x)\\) 在\\(x_{0}\\) 处有右极限, 也即\\(f(x)\\) 在\\(x_{0}\\) 处有右导数\\(f_{+}'(x_{0}).\\) 同理可知\\(f(x)\\) 在\\(x_{0}\\) 处也有左导数\\(f_{'-}(x_{0}),\\) 并且我们有不等式\\[\\begin{gathered}f_{+}'(x_{1}) \\leqslant f_{'-}(x_{2}) \\leqslant f_{'+}(x_{2}),\\forall x_{1}, x_{2} \\in (a, b),\\\\x_{1} < x_{2}.\\end{gathered}\\]</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T3.7.2",
    "kind": "thm",
    "section": "s3.7",
    "order": 30,
    "label": "定理 3.7.2",
    "title": "凸性等价于导数单调",
    "source": "讲义 p.101–102",
    "sourcePages": [
      111,
      112
    ],
    "sourceFormat": "latex",
    "idea": [
      "必要性对割线斜率不等式取左右极限；充分性在 x₁,x,x₂ 两个小区间分别用 Lagrange，再利用 f′ 单调比较两个差商。"
    ],
    "techniques": [
      "tech-three-slopes",
      "tech-lagrange"
    ],
    "links": {
      "prereq": [
        "D3.7.1",
        "T3.4.3"
      ],
      "related": [
        "C3.7.3",
        "T3.7.4"
      ],
      "problems": [
        "E3.7.1",
        "E3.7.2",
        "E3.7.3",
        "E3.7.4"
      ]
    },
    "body": "<p>定义在\\((a, b)\\) 上的可微函数\\(f\\) 是凸函数(严格凸函数) 的充要条件是\\(f'\\) 在\\((a, b)\\) 上单</p><p>调(严格单调) 递增.</p>",
    "proof": "<p>假设\\(f\\) 为凸函数, 则由不等式\\[\\frac{f(x) -f(x_{1})}{x -x_{1}}\\leqslant \\frac{f(x_{2}) -f(x_{1})}{x_{2} -x_{1}}\\leqslant \\frac{f(x_{2}) -f(x)}{x_{2} -x},\\forall x \\in (x_{1}, x_{2}) \\subset (a, b)\\]可知\\[f'(x_{1}) \\leqslant \\frac{f(x_{2}) -f(x_{1})}{x_{2} -x_{1}}\\leqslant f'(x_{2}).\\]故\\(f'\\) 是单调递增的. 如果\\(f\\) 是严格凸的, 则由Lagrange 中值定理可知对任意\\(x \\in (x_{1}, x_{2}) \\subset (a, b)\\)成立不等式\\[\\begin{gathered}f'(x_{1}) \\leqslant f'(\\xi ) = \\frac{f(x) -f(x_{1})}{x -x_{1}}< \\frac{f(x_{2}) -f(x_{1})}{x_{2} -x_{1}}\\\\< \\frac{f(x_{2}) -f(x)}{x_{2} -x}= f'(\\eta ) \\leqslant f'(x_{2}),\\end{gathered}\\]</p><p>\\[{}_{y}\\]\\inputfigures/figure-p112图3.3: 凸函数的图像上的点与其切线的关系示意图这里\\(\\xi \\in (x_{1}, x), \\eta \\in (x, x_{2}).\\) 因此\\(f'\\) 严格单调递增.</p><p>反之, 如果\\(f'\\) 单调递增, 则由Lagrange 中值定理可知对任意\\(x \\in (x_{1}, x_{2}) \\subset (a, b)\\) 成立\\[\\frac{f(x) -f(x_{1})}{x -x_{1}}= f'(\\xi ) \\leqslant f'(\\eta ) = \\frac{f(x_{2}) -f(x)}{x_{2} -x},\\]故\\(f\\) 为凸函数. 同理可证, 如\\(f'\\) 严格单调递增, 则\\(f\\) 严格凸. 定理证毕.</p><p>利用上述定理我们得到如下推论.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "C3.7.3",
    "kind": "cor",
    "section": "s3.7",
    "order": 40,
    "label": "推论 3.7.3",
    "title": "二阶导数判凸性",
    "source": "讲义 p.102",
    "sourcePages": [
      112
    ],
    "sourceFormat": "latex",
    "idea": [
      "把 f″ 的符号先转化为 f′ 的单调性，再调用凸性判定。严格凸需要排除 f′ 在子区间恒常，即排除 f″ 在该子区间恒零。"
    ],
    "techniques": [
      "tech-convexity-second"
    ],
    "links": {
      "prereq": [
        "T3.7.2"
      ],
      "related": [
        "T3.7.4"
      ],
      "problems": [
        "E3.7.1",
        "E3.7.2",
        "E3.7.3",
        "E3.7.4"
      ]
    },
    "body": "<p>设\\(f\\) 在\\((a, b)\\) 上有2 阶导数, 则\\(f\\) 为凸函数的充要条件是\\(f''(x) \\geqslant 0;\\) 而\\(f\\) 为严格凸</p><p>函数的充要条件是\\(f''(x) \\geqslant 0,\\) 并且在\\((a, b)\\) 的任意子区间上\\(f''\\) 不恒为零.</p>",
    "proof": "<p>由定理 3.5.1，f″≥0 当且仅当 f′ 单调递增；再由定理 3.7.2，这当且仅当 f 为凸函数。严格凸当且仅当 f′ 严格递增；同一单调性定理说明，这等价于 f″≥0 且 f″ 在 (a,b) 的任一子区间上不恒为零。</p>",
    "proofSrc": "own"
  },
  {
    "id": "E3.7.1",
    "kind": "ex",
    "section": "s3.7",
    "order": 100,
    "label": "例 3.7.1",
    "title": "考虑幂函数 f (x) = xα , x > 0. 由 f ′′",
    "source": "讲义 p.102",
    "sourcePages": [
      112
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-three-slopes"
    ],
    "links": {
      "uses": [
        "T3.7.5"
      ],
      "related": [
        "E3.7.1",
        "E3.7.2",
        "E3.7.3"
      ],
      "problems": []
    },
    "problem": "<p>考虑幂函数\\(f(x) = x^{\\alpha }, x > 0.\\) 由\\(f''(x) = \\alpha (\\alpha -1)x^{\\alpha -2}\\) 可知, 如果\\(\\alpha < 0\\) 或者\\(\\alpha > 1,\\)</p><p>则\\(f\\) 为严格凸函数, 而如果\\(0 < \\alpha < 1,\\) 则\\(f\\) 为严格凹函数.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.7.5"
    ]
  },
  {
    "id": "E3.7.2",
    "kind": "ex",
    "section": "s3.7",
    "order": 110,
    "label": "例 3.7.2",
    "title": "考虑指数函数 f (x) = ex . 则由 f ′′ (x) ",
    "source": "讲义 p.102",
    "sourcePages": [
      112
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-three-slopes"
    ],
    "links": {
      "uses": [
        "T3.7.5"
      ],
      "related": [
        "E3.7.1",
        "E3.7.2",
        "E3.7.3"
      ],
      "problems": []
    },
    "problem": "<p>考虑指数函数\\(f(x) = e^{x}.\\) 则由\\(f''(x) = e^{x}\\) 可知\\(f\\) 为严格凸函数. 而其反函数\\(\\log x\\) 则为</p><p>严格凹函数.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.7.5"
    ]
  },
  {
    "id": "T3.7.4",
    "kind": "thm",
    "section": "s3.7",
    "order": 50,
    "label": "定理 3.7.4",
    "title": "凸函数的切线刻画",
    "source": "讲义 p.102–103",
    "sourcePages": [
      112,
      113
    ],
    "sourceFormat": "latex",
    "idea": [
      "比较 f 与切线，差值经 Lagrange 写成 (f′(ξ)-f′(x₀))(x-x₀)，由 f′ 单调定号；反向由切线不等式推出割线斜率关系。"
    ],
    "techniques": [
      "tech-lagrange",
      "tech-tangent-line"
    ],
    "links": {
      "prereq": [
        "C3.7.3"
      ],
      "related": [
        "T3.7.5"
      ],
      "problems": [
        "E3.7.1",
        "E3.7.2",
        "E3.7.3",
        "E3.7.4"
      ]
    },
    "body": "<p>定义在\\((a, b)\\) 上的可微函数\\(f\\) 是凸函数的充要条件是其图像上的点都不位于图像的任</p><p>意切线的下方; 而\\(f\\) 是严格凸的当且仅当其图像上的点除了切点以外都位于其任一切线的上方.</p>",
    "proof": "<p>设\\(f\\) 为\\((a, b)\\) 上的凸函数\\(, x_{0}, x \\in (a, b)\\) 且\\(x_{0} = x.\\) 则过\\(f\\) 的图像上的点\\((x_{0}, f(x_{0}))\\) 的切线方程为\\[y = f(x_{0}) + f'(x_{0})(x -x_{0}).\\]因此\\[f(x) -y = f(x) -f(x_{0}) -f'(x_{0})(x -x_{0}) = (f'(\\xi ) -f'(x_{0}))(x -x_{0}),\\]其中\\(\\xi \\in (x_{0}, x)\\) 或\\(\\xi \\in (x, x_{0}).\\) 故由\\(f'(x)\\) 的单调递增性可知\\(f(x) \\geqslant y.\\) 如果\\(f\\) 是严格凸的, 则当\\(\\xi \\in (x_{0}, x)\\) 时\\(f'(\\xi ) > f'(x_{0}),\\) 而当\\(\\xi \\in (x, x_{0})\\) 时\\(f'(\\xi ) < f'(x_{0}),\\) 故此时有\\(f(x) > y.\\)</p><p>反之, 由\\[f(x) -y = f(x) -f(x_{0}) -f'(x_{0})(x -x_{0})\\]</p><p>可知\\[\\frac{f(x) -f(x_{0})}{x -x_{0}}\\frac{f(x) -f(x_{0})}{x -x_{0}}\\]</p><p>\\(\\leqslant f'(x_{0}),\\) 如\\(x < x_{0};\\geqslant f'(x_{0}),\\) 如\\(x > x_{0}.\\)因此对任意\\(x \\in (x_{1}, x_{2}) \\subset (a, b),\\) 成立不等式\\[\\frac{f(x) -f(x_{1})}{x -x_{1}}\\leqslant \\frac{f(x_{2}) -f(x)}{x_{2} -x}.\\]故\\(f\\) 为凸函数. 对严格凸的情形同理可证. 定理证毕.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T3.7.5",
    "kind": "thm",
    "section": "s3.7",
    "order": 60,
    "label": "定理 3.7.5（Jensen 不等式）",
    "title": "Jensen 不等式",
    "source": "讲义 p.103",
    "sourcePages": [
      113
    ],
    "sourceFormat": "checked",
    "idea": [
      "从二元凸性归纳到 n 元：把前 k-1 项权重归一化为 μᵢ=λᵢ/λ，先用二元凸性，再对归一化后的凸组合使用归纳假设。"
    ],
    "techniques": [
      "tech-induction",
      "tech-jensen"
    ],
    "links": {
      "prereq": [
        "D3.7.1"
      ],
      "related": [
        "E3.7.3",
        "E3.7.4",
        "E3.7.5"
      ],
      "problems": [
        "E3.7.1",
        "E3.7.2",
        "E3.7.3",
        "E3.7.4"
      ]
    },
    "body": "<p>设 \\(f\\) 为 \\((a,b)\\) 上的凸函数，则对任意 \\(x_1,\\ldots,x_n\\in(a,b)\\) 以及满足条件 \\(\\lambda_1+\\cdots+\\lambda_n=1\\) 的非负实数 \\(\\lambda_1,\\ldots,\\lambda_n\\) 成立不等式</p>\\[f(\\lambda_1x_1+\\cdots+\\lambda_nx_n)\\le\\lambda_1f(x_1)+\\cdots+\\lambda_nf(x_n).\\tag{3.7.2}\\]",
    "proof": "<p>我们用归纳法来证明此定理。当 \\(n=1\\) 时 (3.7.2) 显然成立，现对任意给定的 \\(k\\ge2\\) 假设当 \\(n\\le k-1\\) 时结论也成立。任给满足条件 \\(\\lambda_1+\\cdots+\\lambda_k=1\\) 的非负实数 \\(\\lambda_1,\\ldots,\\lambda_k\\)，不仿假设 \\(\\lambda_k\\ne1\\)。由归纳假设可知</p>\\[\\begin{aligned}f(\\lambda_1x_1+\\cdots+\\lambda_kx_k)&=f\\left(\\lambda\\sum_{i=1}^{k-1}\\mu_ix_i+\\lambda_kx_k\\right)\\le\\lambda f\\left(\\sum_{i=1}^{k-1}\\mu_ix_i\\right)+\\lambda_kf(x_k)\\\\&\\le\\sum_{i=1}^{k-1}\\lambda_if(x_i)+\\lambda_kf(x_k)=\\sum_{i=1}^k\\lambda_if(x_i),\\end{aligned}\\]<p>这里 \\(\\lambda=\\sum\\limits_{i=1}^{k-1}\\lambda_i\\)，\\(\\mu_i=\\dfrac{\\lambda_i}{\\lambda}\\)。定理证毕。</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "E3.7.3",
    "kind": "ex",
    "section": "s3.7",
    "order": 120,
    "label": "例 3.7.3",
    "title": "由于 f (x) = log x 为严格凹函数, 故取 x0 =",
    "source": "讲义 p.103",
    "sourcePages": [
      113
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-three-slopes"
    ],
    "links": {
      "uses": [
        "T3.7.5"
      ],
      "related": [
        "E3.7.1",
        "E3.7.2",
        "E3.7.3"
      ],
      "problems": []
    },
    "problem": "<p>由于\\(f(x) = \\log x\\) 为严格凹函数, 故取\\(x_{0} = 1\\) 我们得到</p><p>\\[\\log x \\leqslant f(x_{0}) + f'(x_{0})(x -x_{0}) = x -1,\\forall x > 0.\\]上式中的等号仅当\\(x = 1\\) 时成立. 另一方面, 利用Jensen 不等式我们得到\\[\\begin{gathered}\\log (\\lambda _{1}x_{1} + \\cdots +\\\\\\lambda _{n}x_{n}) \\geqslant \\lambda _{1} \\log x_{1} + \\cdots +\\\\\\lambda _{n} \\log x_{n}.\\end{gathered}\\]其中\\(\\lambda _{i} > 0, x_{i} > 0, \\lambda _{1} + \\cdots + \\lambda _{n} = 1.\\) 因此我们有如下的Young 不等式\\[\\begin{gathered}x^{\\lambda }_{1}{}^{1}\\cdots x^{\\lambda }_{n^{n}} \\leqslant \\lambda _{1}x_{1} +\\\\\\cdots + \\lambda _{n}x_{n}.\\end{gathered}\\]上式中的等号仅当\\(x_{1} = \\cdots = x_{n}\\) 时成立.\\[\\begin{gathered}(x +\\frac{1}{x}()^{\\alpha }) ()\\\\f'(x) = \\alpha )1 -\\frac{1}{x^{2}}(x + \\frac{1}{x})^{\\alpha -1},()\\# ()\\\\f''(x) = \\alpha (\\alpha -1)1 -\\frac{1}{x^{2}}^{2}+\\frac{2}{x^{3}}x + \\frac{1}{x}x + \\frac{1}{x}^{\\alpha -2}> 0,\\end{gathered}\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.7.5"
    ],
    "star": true,
    "starWhy": "同一凸性分别给出切线估计与 Jensen 加权不等式，适合对照两种凸性工具的选择。"
  },
  {
    "id": "E3.7.4",
    "kind": "ex",
    "section": "s3.7",
    "order": 130,
    "label": "例 3.7.4",
    "title": "设 f (x) = x + x1",
    "source": "讲义 p.103–104",
    "sourcePages": [
      113,
      114
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-three-slopes"
    ],
    "links": {
      "uses": [
        "T3.7.5"
      ],
      "related": [
        "E3.7.1",
        "E3.7.2",
        "E3.7.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(f(x) =,\\) 其中\\(\\alpha > 1, x > 0.\\) 则我们有</p><p>因此\\(f\\) 为严格凸函数, 故对任意满足条件\\(\\sum ^{n}_{i=1}x_{i} = 1\\) 的正实数\\(x_{1}, \\cdots , x_{n}\\) 我们有不等式\\[\\frac{1}{n}\\sum ^{n}_{i=1}x_{i} +\\frac{n}{\\sum ^{n}_{i=1} x_{i}})^{\\alpha }\\leqslant \\frac{1}{n}\\sum ^{n}_{i=1}(x_{i} +\\frac{1}{x_{i}})^{\\alpha },\\]也即\\[(n + \\frac{1}{n})^{\\alpha }\\leqslant \\frac{1}{n}\\sum ^{n}_{i=1}(x_{i} +\\frac{1}{x_{i}})^{\\alpha }.\\]上式等号仅当\\(x_{1} = \\cdots = x_{n}\\) 时成立.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.7.5"
    ]
  },
  {
    "id": "E3.7.5",
    "kind": "ex",
    "section": "s3.7",
    "order": 140,
    "label": "例 3.7.5",
    "title": "设 f (x) = xp , p > 1. 则 f 为严格凸函数",
    "source": "讲义 p.104–105",
    "sourcePages": [
      114,
      115
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-three-slopes"
    ],
    "links": {
      "uses": [
        "T3.7.5"
      ],
      "related": [
        "E3.7.1",
        "E3.7.2",
        "E3.7.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(f(x) = x^{p}, p > 1.\\) 则\\(f\\) 为严格凸函数, 故对任意满足条件\\(\\sum ^{n}_{i=1} \\lambda _{i} = 1\\) 的正实数</p><p>\\(\\lambda _{1}, \\cdots , \\lambda _{n}\\) 以及正实数\\(x_{1}, \\cdots , x_{n}\\) 我们有不等式\\[(\\sum ^{n}_{i=1}\\lambda _{i}x_{i})^{p}\\leqslant \\sum ^{n}_{i=1}\\lambda _{i}x^{p}_{i} ,\\]上式只有当\\(x_{1} = \\cdots = x_{n}\\) 是才成立等式.</p><p>现设\\(a_{i}, b_{i}, p, q\\) 满足例3.5.5 的条件, 取\\[\\begin{gathered}\\lambda _{i} =\\frac{b^{q}_{i}}{\\sum ^{n}_{k=1} b_{qk}},x_{i} =\\\\\\frac{a\\sum ^{n}_{{}^{i}_{k=1}} b^{q}_{k}}{b^{q}_{i}{}^{-1}},i = 1, \\cdots , n.\\end{gathered}\\]则由上述不等式我们得到\\[(\\sum ^{n}_{i=1}a_{i}b_{i})^{p}\\leqslant \\sum ^{n}_{i=1}\\frac{b^{q}_{i}}{\\sum ^{n}_{k=1} b_{qk}}\\frac{a (\\sum ^{pn}_{ik=1} b^{q}_{k})^{p}}{b^{q}_{i}}=(\\sum ^{n}_{i=1}a^{p}_{i}) \\sum ^{n}_{i=1}b^{q}_{i})^{p-1}.\\]由此即得Hölder 不等式(3.5.5).注3.7.1. 设\\(f\\) 为\\((a, b)\\) 上的凸函数.如果\\(f\\) 在\\((a, b)\\) 上不是单调递增或单调递减的, 则必存在\\(c \\in (a, b)\\) 使得\\(f\\) 在\\((a, c]\\) 上单调递减, 在\\([c, b)\\) 上单调递增. 因此\\(\\lim _{x\\to a^{+}}f(x)\\) 以及\\(\\lim _{x\\to b^{-}}f(x)\\) 存在(可能为无穷), 由此可知如果\\(f\\) 为\\((a, b)\\) 上的有界凸函数, 则它是一致连续的.注3.7.2. 定义在\\((a, b)\\) 上的凸函数至多在可数多个点处不可微. 这是因为对任意\\(a < x_{1} < x_{2} < b\\)我们有不等式\\[f_{-}'(x_{1}) \\leqslant f_{'+}(x_{1}) \\leqslant f_{'-}(x_{2}) \\leqslant f_{'+}(x_{2}).\\]注3.7.3. 定义在\\((a, b)\\) 上的凸函数在每一点处的左导数给出的函数\\(f_{-}'(x)\\) 是左连续的, 而右导数给出的函数\\(f_{+}'(x)\\) 是右连续的. 事实上, 对任意给定的\\(x_{0} \\in (a, b)\\) 以及\\(x_{0} < y < x,\\) 由凸函数的连续性以及\\[f_{+}'(y) \\leqslant \\frac{f(x) -f(y)}{x -y}\\]可知\\[\\begin{gathered}\\lim _{y\\to x^{+}0}f_{+}'(y) \\leqslant \\lim _{y\\to x^{+}0}\\frac{f(x) -f(y)}{x -y}=\\\\\\frac{f(x) -f(x_{0})}{x -x_{0}},\\end{gathered}\\]在上式中令\\(x \\to x^{+}_{0}\\) 我们得到\\[\\lim _{y\\to x^{+}0}f_{+}'(y) \\leqslant f_{'+}(x_{0}).\\]</p><p>而我们已知\\(f_{+}'(x)\\) 是单调递增的, 故\\[\\lim _{y\\to x^{+}0}f_{+}'(y) \\geqslant f_{'+}(x_{0}),\\]从而我们有\\[\\lim _{y\\to x^{+}0}f_{+}'(y) = f_{'+}(x_{0}),\\]故\\(f_{+}'(x)\\) 是右连续的. 同理可证\\(f_{'-}(x)\\) 是左连续的. 由此我们也知道定义在\\((a, b)\\) 上的可微的凸函数一定是连续可微的.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T3.7.5"
    ]
  },
  {
    "id": "D3.8.1",
    "kind": "def",
    "section": "s3.8",
    "order": 10,
    "label": "定义 3.8.1",
    "title": "斜渐近线与水平渐近线",
    "source": "讲义 p.106",
    "sourcePages": [
      116
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-curve-sketch"
    ],
    "links": {
      "prereq": [],
      "related": [
        "D3.8.2"
      ],
      "problems": [
        "E3.8.1",
        "E3.8.2",
        "E3.8.3"
      ]
    },
    "body": "<p>我们称直线\\(y = kx + c\\) 为函数\\(f : (a, b) \\to \\mathbb{R}\\) 的图像当\\(x \\to -\\infty (\\)或\\(x \\to +\\infty )\\) 时的渐</p><p>近线, 如果当\\(x \\to -\\infty (\\)或\\(x \\to +\\infty )\\) 时\\[f(x) = kx + c + o(1).\\]这里\\(a = -\\infty (\\)或\\(b = +\\infty ).\\) 我们也简称此直线为\\(f\\) 的一条渐近线.</p>"
  },
  {
    "id": "E3.8.1",
    "kind": "ex",
    "section": "s3.8",
    "order": 100,
    "label": "例 3.8.1",
    "title": "设 f (x) = ex . 则当 x → −∞ 时 f (x)",
    "source": "讲义 p.106",
    "sourcePages": [
      116
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-curve-sketch"
    ],
    "links": {
      "uses": [
        "D3.8.2"
      ],
      "related": [
        "E3.8.1",
        "E3.8.2",
        "E3.8.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(f(x) = e^{x}.\\) 则当\\(x \\to -\\infty\\)时\\(f(x) = o(1),\\) 故直线\\(y = 0\\) 是\\(f\\) 的一条渐近线.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D3.8.2"
    ]
  },
  {
    "id": "D3.8.2",
    "kind": "def",
    "section": "s3.8",
    "order": 20,
    "label": "定义 3.8.2",
    "title": "竖直渐近线",
    "source": "讲义 p.106",
    "sourcePages": [
      116
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-curve-sketch"
    ],
    "links": {
      "prereq": [
        "D3.8.1"
      ],
      "related": [],
      "problems": [
        "E3.8.1",
        "E3.8.2",
        "E3.8.3"
      ]
    },
    "body": "<p>如果函数\\(f : (a, b) \\to \\mathbb{R}\\) 满足条件\\(\\lim _{x\\to a^{+}}f(x) = \\pm \\infty\\)或者\\(\\lim _{x\\to b^{-}}f(x) = \\pm \\infty ,\\) 则称\\(x = a\\)</p><p>或者\\(x = b\\) 为\\(f\\) 的一条(竖直) 渐近线.</p>"
  },
  {
    "id": "E3.8.2",
    "kind": "ex",
    "section": "s3.8",
    "order": 110,
    "label": "例 3.8.2",
    "title": "作函数 f (x) = x 3 e−x , x > 0 的草图.",
    "source": "讲义 p.106–107",
    "sourcePages": [
      116,
      117
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-curve-sketch"
    ],
    "links": {
      "uses": [
        "D3.8.2"
      ],
      "related": [
        "E3.8.1",
        "E3.8.2",
        "E3.8.3"
      ],
      "problems": []
    },
    "problem": "<p>作函数 \\(f(x)=x^{2/3}e^{-x}\\)（\\(x>0\\)）的草图。为此，我们注意到 \\(f\\) 的如下性质：</p><p>\\[\\begin{gathered}\n1)\\ \\lim_{x\\to 0^+}f(x)=0,\\;\n2)\\ \\lim_{x\\to+\\infty}f(x)=0,\\\\\n3)\\ f'(x)=x^{-1/3}e^{-x}\\left(\\frac{2}{3}-x\\right),\\\\\n4)\\ f''(x)=x^{-4/3}e^{-x}\\left(x-\\frac{2-\\sqrt{6}}{3}\\right)\n\\left(x-\\frac{2+\\sqrt{6}}{3}\\right).\n\\end{gathered}\\]故 \\(x_0=\\frac{2}{3}\\) 为 \\(f\\) 唯一的驻点，它也是 \\(f\\) 的最大值点。\\(f\\) 在 \\((0,\\frac{2}{3})\\) 上单调递增，在 \\((\\frac{2}{3},+\\infty)\\) 上单调递减。</p><p>我们也知道 \\(f''(x)\\) 在 \\((0,\\frac{2+\\sqrt{6}}{3})\\) 上恒小于零，在 \\((\\frac{2+\\sqrt{6}}{3},+\\infty)\\) 上恒大于零。故 \\(f\\) 在 \\((0,\\frac{2+\\sqrt{6}}{3})\\) 上为凹函数，而在 \\((\\frac{2+\\sqrt{6}}{3},+\\infty)\\) 上为凸函数。\\(f''\\) 在 \\(x_1=\\frac{2+\\sqrt{6}}{3}\\) 处取值为零，\\(f\\) 的图像在此点处改变了凹凸性，这样的点称为 \\(f\\) 的一个拐点。</p><p>知道了\\(f\\) 的上述性质后我们就可以画出\\(f\\) 的草图了.</p><p>\\inputfigures/figure-p117图3.5: 函数f(x) = x + arctan x2, x \\(\\in\\)R 的图像</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D3.8.2"
    ]
  },
  {
    "id": "E3.8.3",
    "kind": "ex",
    "section": "s3.8",
    "order": 120,
    "label": "例 3.8.3",
    "title": "设 f (x) = x + arctan x2 , x ∈ R.",
    "source": "讲义 p.107",
    "sourcePages": [
      117
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-curve-sketch"
    ],
    "links": {
      "uses": [
        "D3.8.2"
      ],
      "related": [
        "E3.8.1",
        "E3.8.2",
        "E3.8.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(f(x) = x + \\arctan x^{2}, x \\in \\mathbb{R}.\\) 则我们有</p><p>\\[\\begin{gathered}f'(x) = 1 +\\frac{2x}{1 + x^{4}} = \\frac{x^{4} + 2x + 1}{1 + x^{4}},\\\\f''(x) =\\frac{2}{1 + x^{4}} -\\frac{8x^{4}}{(1 + x^{4})^{2}} =\\frac{2 -6x^{4}}{(1 + x^{4})^{2}} .\\end{gathered}\\]记\\(g(x) = x^{4} + 2x + 1,\\) 则\\(g(x)\\) 有零点\\(x_{1} = -1.\\) 因\\(g'(x) = 4x^{3} + 2,\\) 故\\(g(x)\\) 在\\((-\\frac{1}{\\sqrt {2}_{3}}, 0)\\) 上有另一零点\\(x_{2}.\\) 由此我们得知\\(f\\) 有极大值点\\(x_{1} = -1\\) 以及极小值点\\(x_{2} \\in (-\\frac{1}{\\sqrt {2}_{3}}, 0).\\) 当\\(x \\in (-\\infty , -1)\\) 以及\\(x \\in (x_{2}, +\\infty )\\) 时\\(f\\) 严格单调递增, 当\\(x \\in (-1, x_{2})\\) 时\\(f\\) 严格单调递减.</p><p>我们也知道\\(f\\) 有拐点\\(x_{0} = -\\frac{1}{\\sqrt {3}_{4}}, x_{3} =\\frac{1}{\\sqrt {3}_{4}},\\) 以及渐近线\\(y = x +\\frac{\\pi }{2}.\\)</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D3.8.2"
    ]
  },
  {
    "id": "H3.1",
    "kind": "hw",
    "section": "s3.1",
    "order": 500,
    "label": "作业 3.1（整组）",
    "title": "差商、对称导数与可微定义",
    "source": "讲义 p.80 作业",
    "sourcePages": [
      90
    ],
    "sourceFormat": "checked",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>设\\(f\\)在\\(x=0\\)处可导, \\(a_n<0,b_n>0\\), 并且\\(\\lim_{n\\to\\infty}a_n=\\lim_{n\\to\\infty}b_n=0\\). 试证明\\[\\lim_{n\\to\\infty}\\frac{f(b_n)-f(a_n)}{b_n-a_n}=f'(0).\\]试利用这一结论证明, 如果\\(f\\)为偶函数, 则\\(f'(0)=0\\).</p></li><li><p>设函数\\(f\\)在\\(x_0\\)处可导. 试证明\\[\\lim_{h\\to0}\\frac{f(x_0+h)-f(x_0-h)}{2h}=f'(x_0).\\]举例说明即使上式左边的极限存在且有限, \\(f\\)在\\(x_0\\)处也可能不可导.</p></li><li><p>试证明, 抛物线\\(y=x^2\\)上的两点\\((x_1,x_1^2)\\)和\\((x_2,x_2^2)\\)处的切线互相垂直的充分条件是, \\(x_1\\)和\\(x_2\\)满足关系\\(4x_1x_2+1=0\\).</p></li><li><p>设函数\\(f\\)在\\(x=a\\)处可导, 且\\(f(a)\\ne0\\). 试求极限\\[\\lim_{n\\to\\infty}\\left(\\frac{f(a+\\frac1n)}{f(a)}\\right)^n.\\]</p></li><li><p>定义函数\\[f(x)=\\begin{cases}0,&x=0,\\\\x^\\alpha\\sin\\frac1x,&x\\ne0.\\end{cases}\\]试证明当\\(\\alpha>1\\)时\\(f'(0)\\)存在; 而当\\(\\alpha\\leqslant1\\)时\\(f\\)在\\(x=0\\)处不可导.</p></li><li><p>试证明Riemann函数\\(R(x)\\)处处不可导.</p></li></ol>",
    "idea": [
      "对称差商拆成两个普通差商；反向不成立，绝对值函数是最直接的反例。"
    ],
    "techniques": [
      "tech-linear-main",
      "tech-add-subtract"
    ],
    "uses": [],
    "links": {
      "uses": [
        "D3.1.1",
        "D3.1.2",
        "D3.1.3",
        "D3.1.4"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H3.2",
    "kind": "hw",
    "section": "s3.2",
    "order": 500,
    "label": "作业 3.2（整组）",
    "title": "求导法则与函数方程",
    "source": "讲义 p.84 作业",
    "sourcePages": [
      94
    ],
    "sourceFormat": "checked",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>试求如下函数的导函数.\\[\\begin{gathered}(1)\\ y=a^x+\\log_ax,\\ a>0,a\\ne1.\\;(2)\\ y=\\sqrt[3]x\\cos x^2.\\\\(3)\\ y=\\frac{ax+b}{cx+d},\\ a\\ne0.\\;(4)\\ y=x\\log x.\\\\(5)\\ y=e^x\\tan x.\\;(6)\\ y=\\arcsin x+x^2\\arctan x.\\\\(7)\\ y=\\frac{x\\log x}{1+x^2}.\\;(8)\\ y=\\frac{\\cos x-\\sin x}{\\cos x+\\sin x}.\\\\(9)\\ y=\\arctan(1+x^2).\\;(10)\\ y=\\sqrt{x+\\sqrt{x+\\sqrt x}}.\\\\(11)\\ y=a^{\\sin x}.\\;(12)\\ y=x^x.\\\\(13)\\ y=\\frac{\\arcsin x}{\\sqrt{1-x^2}}.\\;(14)\\ y=e^{\\cosh x}.\\end{gathered}\\]</p></li><li><p>利用\\(1+x+\\cdots+x^n\\)的求和公式, 求出下列各式的和.\\[(1)\\ 1+2x+\\cdots+nx^{n-1}.\\]\\[(2)\\ 1^2+2^2x+3^2x^2+\\cdots+n^2x^{n-1}.\\]</p></li><li><p>证明组合恒等式:\\[\\begin{gathered}(1)\\ \\sum_{k=1}^nk\\binom nk=n2^{n-1},\\; n\\in\\mathbb N.\\\\(2)\\ \\sum_{k=1}^nk^2\\binom nk=n(n+1)2^{n-2},\\; n\\in\\mathbb N.\\end{gathered}\\]</p></li><li><p>若\\(f\\)是一个可导的周期函数, 试证: \\(f'\\)也是周期函数.</p></li><li><p>试证明:</p><p>(1) 若\\(f\\)是可导的奇函数, 则\\(f'\\)是偶函数,</p><p>(2) 若\\(f\\)是可导的偶函数, 则\\(f'\\)是奇函数,</p><p>并且对以上命题给出几何解释.</p></li><li><p>设\\(f\\)是一个三次多项式, 且\\(f(a)=f(b)=0\\). 试证明: 函数\\(f\\)在\\([a,b]\\)上不变号的充分必要条件是\\(f'(a)f'(b)\\leqslant0\\).</p></li><li><p>设函数\\(f\\)在\\([a,b]\\)上连续, \\(f(a)=f(b)=0\\), 且\\[f_+'(a)f_-'(b)>0\\]证明: \\(f\\)在\\((a,b)\\)内至少有一个零点.</p></li><li><p>试证明双曲线\\(xy=a>0\\)在各点处的切线与两坐标轴所围成的三角形的面积为常数.</p></li><li><p>定义映射\\(\\varphi,\\psi:\\mathbb N\\to\\mathbb N\\)使得\\[\\varphi(n)=n-1+[\\sqrt n],\\;\\psi(n)=n(n+3),\\]则容易知道\\(\\varphi(\\mathbb N)\\cap\\psi(\\mathbb N)=\\varnothing,\\varphi(\\mathbb N)\\cup\\psi(\\mathbb N)=\\mathbb N\\). 设数列\\(\\{a_n\\}\\)与\\(\\{b_n\\}\\)由如下的通项给出:\\[a_n=\\frac1{n+1},\\; b_n=\\frac12+\\frac1{n+3}.\\]定义函数\\(f:(-1,1)\\to\\mathbb R\\)使得\\[f(x)=\\begin{cases}a_{\\varphi(n)},&\\text{存在 }n\\in\\mathbb N\\text{ 使得 }x=a_n,\\\\a_{\\psi(n)},&\\text{存在 }n\\in\\mathbb N\\text{ 使得 }x=b_n,\\\\x,&\\text{不存在 }n\\in\\mathbb N\\text{ 使得 }x=a_n\\text{ 或者 }x=b_n.\\end{cases}\\]</p></li></ol><ol class=\"tex-enumerate\" start=\"1\"><li><p>试问\\(f\\)在\\(x_0=0\\)处是否可导? 如果可导, 则求出其导数.</p></li><li><p>记\\(X=(-1,1),Y=f(X)\\). 试问是否存在反函数\\(f^{-1}:Y\\to X\\)? 如果存在, \\(f^{-1}\\)是否在\\(y_0=f(x_0)\\)处连续并说明理由?</p></li></ol>",
    "idea": [
      "复杂函数先分层写清复合结构；周期、奇偶等性质对恒等式两边求导，而不是只对某个点计算。"
    ],
    "techniques": [
      "tech-chain-rule",
      "tech-add-subtract"
    ],
    "uses": [],
    "links": {
      "uses": [
        "T3.2.1",
        "T3.2.2",
        "T3.2.3",
        "T3.2.4"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H3.3",
    "kind": "hw",
    "section": "s3.3",
    "order": 500,
    "label": "作业 3.3（整组）",
    "title": "高阶导数、Leibniz 与光滑拼接",
    "source": "讲义 p.88 作业",
    "sourcePages": [
      98
    ],
    "sourceFormat": "checked",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>试求下列函数\\(f\\) 在\\(x_{0}\\) 处的2 阶导数:\\[\\begin{gathered}(1) f(x) = e^{2x-1}, x_{0} = 0;(2) f(x) = \\arctan x, x_{0} = 1);(3) f(x) = \\sin ^{2} x, x_{0} =\\\\\\frac{\\pi }{2}.\\end{gathered}\\]</p></li><li><p>设函数 \\(f\\) 在 \\((-\\infty,x_0]\\) 上有二阶导数。令\\[g(x)=\\begin{cases}\nf(x),&x\\leqslant x_0,\\\\\na(x-x_0)^2+b(x-x_0)+c,&x>x_0.\n\\end{cases}\\]试问当 \\(a,b,c\\) 取何值时，函数 \\(g\\) 在 \\(\\mathbb{R}\\) 上有二阶导数？</p></li><li><p>试证明如下恒等式：\\[\\begin{gathered}\n(1)\\ (e^x\\sin x)^{(n)}=2^{n/2}e^x\\sin\\left(x+\\frac{\\pi}{4}n\\right),\n\\; x\\in\\mathbb{R},\\ n\\geqslant 1,\\\\\n(2)\\ \\sum_{k=0}^{n}\\binom{n}{k}\\sin\\left(x+\\frac{\\pi}{2}k\\right)\n=2^{n/2}\\sin\\left(x+\\frac{\\pi}{4}n\\right),\n\\; x\\in\\mathbb{R},\\ n\\geqslant 1,\\\\\n(3)\\ (x^n\\log x)^{(n)}=n!\\left(\\log x+1+\\frac{1}{2}+\\cdots+\\frac{1}{n}\\right),\n\\; x>0,\\ n\\geqslant 1,\\\\\n(4)\\ \\sum_{k=1}^{n}(-1)^{k+1}\\frac{1}{k}\\binom{n}{k}\n=1+\\frac{1}{2}+\\cdots+\\frac{1}{n},\\; n\\geqslant 1.\n\\end{gathered}\\]</p></li><li><p>设 \\(f(x)=\\sqrt{x^2-1}\\)（\\(x>1\\)）。试证明 \\(f^{(2n)}(x)<0\\)，\\(f^{(2n-1)}(x)>0\\)，这里 \\(n\\geqslant 1\\)。</p></li><li><p>设非零实数 \\(\\lambda_1,\\ldots,\\lambda_n\\) 满足条件\\[\\lambda ^{k}_{1} + \\cdots + \\lambda ^{k}_{n} > 0,\\forall k \\in \\mathbb{N}.\\]</p><p>记\\(\\delta = \\min \\{1/|\\lambda _{i}| | i = 1, \\cdots , n\\},\\) 则函数\\[f(x) =\\frac{1}{(1 -\\lambda _{1}x)(1 -\\lambda _{2}x) \\cdots (1 -\\lambda _{n}x)}\\]</p><p>在\\(I = (-\\delta , \\delta )\\) 上有定义. 试证明\\(f^{(k)}(0) > 0, \\forall k \\in \\mathbb{N}.\\)</p></li><li><p>定义函数\\(f\\) 使得\\[f(x)=\\begin{cases}e^{-1/x^2},&x\\ne0,\\\\0,&x=0.\\end{cases}\\]</p><p>试证明\\(f \\in C^{\\infty }(\\mathbb{R}).\\)</p></li></ol>",
    "idea": [
      "乘积高阶导数优先 Leibniz；分段函数在接点要依次匹配函数值及所需阶数的左右导数。"
    ],
    "techniques": [
      "tech-leibniz",
      "tech-induction"
    ],
    "uses": [],
    "links": {
      "uses": [
        "D3.3.1",
        "T3.3.1"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H3.4",
    "kind": "hw",
    "section": "s3.4",
    "order": 500,
    "label": "作业 3.4（整组）",
    "title": "中值定理与导函数性质",
    "source": "讲义 p.92 作业",
    "sourcePages": [
      102
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>试证明对任意的实数\\(c,\\) 方程\\(x^{3} -3x + c = 0\\) 在\\([0, 1]\\) 上无相异的根.</p></li><li><p>试证明如下方程有唯一的实根:\\[(a) x^{15} + 3x^{3} -6 = 0,(b) 3^{x} + 4^{x} = 5^{x}.\\]</p></li><li><p>设函数\\(f\\) 在\\((a, b)\\) 上可导, 且\\(f(a+) = f(b-)\\) 是有限数或为\\(\\pm \\infty .\\) 试证明存在\\(\\xi \\in (a, b),\\) 使得\\[f'(\\xi ) = 0.\\]</p></li><li><p>设\\(f, g\\) 在\\([a, b]\\) 上连续, 在\\((a, b)\\) 上可微, 并且\\(f(a) = f(b) = 0.\\) 试证明存在\\(x \\in (a, b)\\) 使得\\[g'(x)f(x) + f'(x) = 0.\\]</p></li><li><p>设常数\\(a_{0}, a_{1}, a_{2}, \\cdots , a_{n}\\) 满足条件\\[\\frac{a_{0}}{n + 1} + \\frac{a_{1}}{n}+ \\cdots + \\frac{a_{n-1}}{2}+ a_{n} = 0.\\]</p><p>试证明多项式\\(a_{0}x^{n} + a_{1}x^{n-1} + \\cdots + a_{n-1}x + a_{n}\\) 在\\((0, 1)\\) 内至少有一个根.</p></li><li><p>设次数\\(n \\geqslant 2\\) 的实系数多项式\\(P(x)\\) 的所有根都是实数, 试证明\\(P'(x)\\) 的所有根也都是实数.</p></li><li><p>设\\(f \\in C^{1}([a, b])\\) 且在\\((a, b)\\) 上2 阶可导, 又设\\(f(a) = f'(a) = f(b) = 0.\\) 试证明存在\\(x_{1} \\in (a, b)\\)</p><p>使得\\(f''(x_{1}) = 0.\\)</p></li><li><p>试证明下列不等式.\\[\\begin{gathered}b -ab\\\\(1) < \\log < \\frac{b -a}{a},0 < a < b;\\\\(2)\\frac{\\begin{gathered}ba\\\\b -a\\end{gathered}}{\\sqrt {1 + b^{2}}\\sqrt {1 + a^{2}}} < \\arctan b -\\arctan a < b -a,0 < a < b.\\end{gathered}\\]</p></li><li><p>设\\(f\\) 既不是常值函数也不是线性函数, 且在\\([a, b]\\) 上连续, 在\\((a, b)\\) 上可导. 试证明存在\\(x_{1}, x_{2} \\in\\)</p><p>\\((a, b)\\) 使得\\[|f'(x_{1})| < \\frac{f(b) -f(a)}{b -a}< f'(x_{2}).\\]</p></li><li><p>试证明函数\\(f(x) = \\log (1 + x), g(x) = \\log (1 + x^{2}), h(x) = \\arctan x\\) 在\\([0, +\\infty )\\) 上一致连续.</p></li><li><p>设\\(f : [a, b] \\to \\mathbb{R}\\) 在\\((a, b)\\) 上可微\\(, b -a > 4.\\) 试证明存在\\(x_{0} \\in (a, b)\\) 使得\\[f'(x_{0}) < 1 + f^{2}(x_{0}).\\]</p></li><li><p>设函数\\(f\\) 在区间\\([a, b]\\) 上可导, 且\\(ab > 0.\\) 试证明存在\\(\\xi \\in (a, b)\\) 使得\\[\\frac{af(b) -bf(a)}{a -b}= f(\\xi ) -\\xi f'(\\xi ).\\]</p></li><li><p>如果二阶可导的函数\\(f\\) 是微分方程\\(y'' + y = 0\\) 的一个解, 证明\\(: f^{2} + (f')^{2}\\) 是一个常值函数.</p></li><li><p>试证明微分方䅣\\(y'' + y = 0\\) 的解都具有形式\\[y(x) = \\lambda \\cos x + \\mu \\sin x,\\]</p><p>这里\\(\\lambda\\) 与\\(\\mu\\) 为常数.</p></li><li><p>设\\(f\\) 在\\((-r, r)\\) 上有\\(n\\) 阶导数, 并且\\[\\lim _{x\\to 0}f^{(n)}(x) = l.\\]</p><p>试证明\\(f^{(n)}(0) = l.\\)</p></li></ol>",
    "idea": [
      "先找要证明等式所对应的辅助函数；出现二阶导数或两个中值点时，考虑重复使用 Rolle。"
    ],
    "techniques": [
      "tech-rolle",
      "tech-aux-function",
      "tech-darboux"
    ],
    "uses": [],
    "links": {
      "uses": [
        "D3.4.1",
        "T3.4.1",
        "D3.4.2",
        "T3.4.2"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H3.5",
    "kind": "hw",
    "section": "s3.5",
    "order": 500,
    "label": "作业 3.5（整组）",
    "title": "单调、极值与经典不等式",
    "source": "讲义 p.96–97 作业",
    "sourcePages": [
      106,
      107
    ],
    "sourceFormat": "checked",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>研究下列函数在指定区间内的增减性.\\[f(x)=\\arctan x-x,\\; x\\in\\mathbb R.\\]</p></li><li><p>设\\(x>0\\), 试证明如下不等式.\\[x-\\frac{x^3}6<\\sin x<x;\\;\\log(1+x)>\\frac{\\arctan x}{1+x}.\\]</p></li><li><p>试证明如下不等式.\\[\\begin{gathered}(1)\\ (x^\\alpha+y^\\alpha)^{1/\\alpha}>(x^\\beta+y^\\beta)^{1/\\beta},\\; x,y>0,\\ \\beta>\\alpha>0;\\\\(2)\\ \\left(\\frac{1+x}2\\right)^p+\\left(\\frac{1-x}2\\right)^p\\leqslant\\frac12(1+x^p),\\; p\\geqslant2,\\ x\\in(0,1).\\end{gathered}\\]</p></li><li><p>设函数\\(f\\)在\\([0,1]\\)上有三阶导函数, \\(f(0)=f(1)=0\\), 并设\\(F(x)=x^2f(x)\\). 试证明存在\\(\\xi\\in(0,1)\\)使得\\(F'''(\\xi)=0\\).</p></li><li><p>设函数\\(f\\)在区间\\([0,\\infty)\\)上可导, \\(f(0)=0\\)且\\(f'\\)严格单调递增. 试证明\\(\\frac{f(x)}x\\)在\\((0,\\infty)\\)也严格单调递增.</p></li><li><p>设函数\\(f(x)\\)在\\(\\mathbb R\\)上有界且\\(f''(x)\\geqslant0\\), 证明\\(f(x)\\)为常值函数.</p></li><li><p>设函数\\(f\\)和\\(g\\)在区间\\([a,+\\infty)\\)上连续, 并且当\\(x>a\\)时\\(|f'(x)|\\leqslant g'(x)\\). 试证明当\\(x\\geqslant a\\)时\\[|f(x)-f(a)|\\leqslant g(x)-g(a).\\]</p></li><li><p>试证明当\\(x>0\\)且\\(x\\ne1\\)时成立如下不等式:\\[(1-x)(x^2e^{1/x}-e^x)>0.\\]</p></li><li><p>求下列函数的最大值和最小值:\\[\\begin{gathered}(1)\\ f(x)=x\\log x,\\; x>0;\\\\(2)\\ f(x)=x^2-3x+2,\\; x\\in\\mathbb R;\\\\(3)\\ f(x)=|x^2-3x+2|,\\;|x|\\leqslant10.\\end{gathered}\\]</p></li><li><p>对某量做了\\(n\\)次测量, 得到\\(n\\)个数据\\(x_1,x_2,\\cdots,x_n\\), 试求出一数\\(x^*\\)使得函数\\[\\sum_{i=1}^n(x-x_i)^2\\]在\\(x^*\\)处取得最小值.</p></li><li><p>求出使得不等式\\(a^x\\geqslant x^a\\)成立的一切正实数\\(a\\).</p></li><li><p>考虑微分方程\\[\\begin{cases}y''+p(x)y'+q(x)y=r(x),&x\\in(a,b),\\\\y(a)=A,\\\\y(b)=B,\\end{cases}\\]其中\\(A,B\\)为常数, \\(p(x),q(x),r(x)\\)为定义在\\((a,b)\\)上的函数, \\(q(x)<0\\). 试证明, 如果这个方程存在定义在\\([a,b]\\)上的连续的解, 则这样的解必定是唯一的.</p></li></ol>",
    "idea": [
      "证明不等式可移项构造单变量函数，求导找最小值；齐次条件常先归一化以减少变量。"
    ],
    "techniques": [
      "tech-monotonicity",
      "tech-leading-term"
    ],
    "uses": [],
    "links": {
      "uses": [
        "T3.5.1",
        "T3.5.2",
        "T3.5.3",
        "T3.5.4"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H3.6",
    "kind": "hw",
    "section": "s3.6",
    "order": 500,
    "label": "作业 3.6（整组）",
    "title": "L’Hôspital 法则的条件与极限计算",
    "source": "讲义 p.99 作业",
    "sourcePages": [
      109
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>计算极限\\[\\begin{gathered}(1) \\lim _{x\\to 1}x(^{1-1x} ;(2) \\lim _{x\\to \\infty })[\\cos \\frac{a}{x}]^{x};(3) \\lim _{x\\to 1}(\\frac{1}{\\log x} -\\frac{1}{x -1});\\\\(4) \\lim _{x\\to \\infty }\\frac{2}{\\pi } \\arctan x^{x};(5) \\lim _{x\\to 0}\\frac{1 -\\frac{x^{2}}{2}-\\cos x}{\\log (1 + x^{2}) -x^{2}} .\\end{gathered}\\]</p></li><li><p>设\\(f\\) 在\\(x\\) 处有二阶导数, 求证\\[f''(x) = \\lim _{h=0}\\frac{f(x + h) + f(x -h) -2f(x)}{h^{2}}.\\]</p></li><li><p>设\\(f(x)\\) 在\\(x = 0\\) 的某一邻域\\(U\\) 内有二阶连续导数且\\(f(0) = 0.\\) 定义\\(g(0) = f'(0),\\) 且当\\(x \\ne 0\\)</p><p>时\\(g(x) = f(x)/x.\\) 试证明\\(g\\) 在此邻域内有连续的导函数.</p></li><li><p>设\\(f\\) 在\\((a, +\\infty )\\) 上可导, 并且\\[\\lim _{x\\to \\infty }(f(x) + xf'(x) \\log x) = l,\\]</p><p>试证明\\(\\lim ^{x\\to \\infty }f(x) = l.\\)</p></li><li><p>设\\(f(x)\\) 在\\((a, \\infty )\\) 上有二阶导数, 并且\\[\\lim _{x\\to \\infty }(f(x) + 2f'(x) + f''(x)) = l,\\]</p><p>试证明\\[\\lim _{x\\to \\infty }f(x) = l,\\]</p><p>并且\\[\\lim _{x\\to \\infty }f'(x) = \\lim _{x\\to \\infty }f''(x) = 0.\\]</p><p>\\[{}_{y}\\]\\inputfigures/figure-p110图3.1: 三条割线的斜率关系示意图</p></li></ol>",
    "idea": [
      "每次使用前检查 0/0 或 * /∞ 条件及分母导数非零；幂指型先取对数，必要时结合等价量而非机械连求导。"
    ],
    "techniques": [
      "tech-lhopital",
      "tech-equivalent"
    ],
    "uses": [],
    "links": {
      "uses": [
        "T3.6.1"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H3.7",
    "kind": "hw",
    "section": "s3.7",
    "order": 500,
    "label": "作业 3.7（整组）",
    "title": "凸性、Jensen 与不等式",
    "source": "讲义 p.105 作业",
    "sourcePages": [
      115
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>判断函数\\[f(x) = x \\log x,x > 0.\\]</p><p>的凸性并证明如下不等式:\\[x \\log x + y \\log y \\geqslant (x + y) \\log \\frac{x + y}{2},x, y > 0.\\]</p></li><li><p>试利用Jensen 不等式证明如下不等式.\\[\\begin{gathered}(1)\\frac{n^{2}}{x \\cdots + x}\\leqslant \\frac{1}{x_{1}}+ \\cdots +\\frac{1}{x_{n}}.\\\\(2)\\frac{\\begin{gathered}{}_{1} +_{n}\\\\1\\end{gathered}}{\\frac{\\lambda }{x_{1}}^{1}+ \\cdots +\\frac{\\lambda }{x_{n}}^{n}}\\leqslant x^{\\lambda }_{1}{}^{1}\\cdots x^{\\lambda }_{n^{n}} \\leqslant \\lambda _{1}x_{1} + \\cdots + \\lambda _{n}x_{n}.\\end{gathered}\\]</p><p>这里\\(x_{i}, \\lambda _{i} > 0, i = 1, \\cdots , n,\\) 并且\\(\\lambda _{1} + \\cdots + \\lambda _{n} = 1.\\)</p></li><li><p>试证明同一区间上的两凸函数之和仍为凸函数.</p></li><li><p>设\\(f : [a, b] \\to \\mathbb{R}\\) 为凸函数. 如果有\\(c \\in (a, b)\\) 使得\\(f(a) = f(c) = f(b),\\) 求证\\(f\\) 为常值函数.</p></li><li><p>设\\(a < b < c < d.\\) 试证明若\\(f\\) 在\\([a, c]\\) 上及\\([b, d]\\) 上为凸函数, 那么\\(f\\) 在\\([a, d]\\) 上也是凸函数.</p></li><li><p>设函数\\(f\\) 在\\([a, b]\\) 上连续, 在\\((a, b)\\) 上二次可导\\(, f(a) = f(b) = 0,\\) 且存在\\(c \\in (a, b)\\) 使得</p><p>\\(f(c) > 0.\\) 试证明存在\\(\\xi \\in (a, b)\\) 使得\\(f''(\\xi ) < 0.\\)</p></li><li><p>设\\(n\\) 阶方阵\\(A = (a_{ij})\\) 的矩阵元都为正实数，并且其各行各列的和为1; 又设\\(x\\) 为一个\\(n\\) 维列</p><p>向量, 其分量均为正实数; 令\\(y = Ax,\\) 并记\\(x\\) 与\\(y\\) 的分量为\\(x_{1}, \\cdots , x_{n}\\) 及\\(y_{1}, \\cdots , y_{n}.\\) 试证明\\[y_{1} \\cdots y_{n} \\geqslant x_{1} \\cdots x_{n}.\\]</p></li><li><p>设\\(f(x)\\) 为一个定义在\\((a, b)\\) 上的凸函数\\(, a < x_{1} < x_{2} < b.\\) 试证明\\[f_{+}'(x_{1}) \\leqslant f_{'-}(x_{2}) \\leqslant f_{'+}(x_{2}).\\]</p></li><li><p>试证明注3.7.1 中给出的结论.</p><p>\\[123_{2}456\\]\\inputfigures/figure-p116图3.4: 函数 \\(f(x)=x^{2/3}e^{-x}\\)（\\(x>0\\)）的图像</p></li></ol>",
    "idea": [
      "识别凸函数后选择二阶导数、割线斜率、切线或 Jensen；等号条件必须同步检查严格凸性。"
    ],
    "techniques": [
      "tech-three-slopes",
      "tech-jensen"
    ],
    "uses": [],
    "links": {
      "uses": [
        "D3.7.1",
        "T3.7.1",
        "T3.7.2",
        "C3.7.3"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H3.8",
    "kind": "hw",
    "section": "s3.8",
    "order": 500,
    "label": "作业 3.8（整组）",
    "title": "函数作图综合",
    "source": "讲义 p.107 作业",
    "sourcePages": [
      117
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>画出下列函数的图像.\\[(1) f(x) = x^{2}e^{-x};(2) f(x) = \\frac{x}{2} + arccot x;(3) f(x) =\\frac{x^{4}}{(1 + x)^{3}} .\\]</p></li></ol>",
    "idea": [
      "按定义域、对称性、截距、单调与极值、凸性与拐点、渐近线的顺序汇总；最后用关键点符号表检查图形。"
    ],
    "techniques": [
      "tech-curve-sketch"
    ],
    "uses": [],
    "links": {
      "uses": [
        "D3.8.1",
        "D3.8.2"
      ],
      "related": [],
      "problems": []
    }
  }
]);
