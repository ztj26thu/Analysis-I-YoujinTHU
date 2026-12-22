/* 教材第 5 章：LaTeX 结构化正文；人工原页校订见独立覆盖层。 */
SF.node([
  {
    "id": "D5.1.1",
    "kind": "def",
    "section": "s5.1",
    "order": 10,
    "label": "定义 5.1.1",
    "title": "原函数",
    "source": "讲义 p.121",
    "sourcePages": [
      131
    ],
    "sourceFormat": "latex",
    "idea": [
      "先验证求导后是否回到被积函数，再注意同一区间上的积分常数；不要用分段区间上的一个常数代替各段独立常数。"
    ],
    "techniques": [
      "tech-antiderivative-check",
      "tech-lagrange"
    ],
    "links": {
      "prereq": [],
      "related": [
        "T5.1.1"
      ],
      "problems": [
        "E5.1.1",
        "E5.1.2",
        "H5.1"
      ]
    },
    "body": "<p>我们称\\(F(x)\\) 为定义在某一区间上的函数\\(f(x)\\) 的一个原函数, 如果\\(F(x)\\) 在此区间上可</p><p>微且成立\\(dF(x) = f(x) dx.\\)</p>"
  },
  {
    "id": "E5.1.1",
    "kind": "ex",
    "section": "s5.1",
    "order": 100,
    "label": "例 5.1.1",
    "title": "由原函数定义识别原函数",
    "source": "讲义 p.121",
    "sourcePages": [
      131
    ],
    "sourceFormat": "latex",
    "idea": [
      "先验证求导后是否回到被积函数，再注意同一区间上的积分常数；不要用分段区间上的一个常数代替各段独立常数。"
    ],
    "techniques": [
      "tech-antiderivative-check",
      "tech-lagrange"
    ],
    "links": {
      "uses": [
        "T5.1.1"
      ],
      "related": [
        "E5.1.2"
      ],
      "problems": [
        "H5.1"
      ]
    },
    "problem": "<p>函数\\(f(x) = x\\) 有原函数\\(F(x) =\\frac{1}{2}x^{2},\\) 或更一般地, 有原函数\\(F(x) =\\frac{1}{2}x^{2}+c,\\) 其中\\(c\\) 为任意</p><p>给定的一个常数. 又如函数\\(f(x) =\\frac{1}{1+x^{2}}\\) 有原函数\\(F(x) = \\arctan x, \\forall x \\in \\mathbb{R},\\) 或者\\(F(x) = arccot_{1x},\\)其中\\(x \\ne 0.\\)</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T5.1.1"
    ]
  },
  {
    "id": "T5.1.1",
    "kind": "thm",
    "section": "s5.1",
    "order": 20,
    "label": "定理 5.1.1",
    "title": "同一函数的原函数只差常数",
    "source": "讲义 p.121",
    "sourcePages": [
      131
    ],
    "sourceFormat": "checked",
    "idea": [
      "先验证求导后是否回到被积函数，再注意同一区间上的积分常数；不要用分段区间上的一个常数代替各段独立常数。"
    ],
    "techniques": [
      "tech-antiderivative-check",
      "tech-lagrange"
    ],
    "links": {
      "prereq": [
        "D5.1.1"
      ],
      "related": [],
      "problems": [
        "E5.1.1",
        "E5.1.2",
        "H5.1"
      ]
    },
    "body": "<p>设\\(F_{1}(x), F_{2}(x)\\) 为定义在某一区间上的函数\\(f(x)\\) 的两个原函数, 则\\(F_{1}(x) -F_{2}(x)\\) 为</p><p>此区间上的常值函数.</p>",
    "proof": "<p>因\\((F_1(x)-F_2(x))'=0\\) 在\\(f\\) 的定义区间上恒成立, 故由Lagrange 中值定理即知定理结论.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "E5.2.1",
    "kind": "ex",
    "section": "s5.2",
    "order": 100,
    "label": "例 5.2.1",
    "title": "log x 与 xeˣ：分部积分",
    "source": "讲义 p.123",
    "sourcePages": [
      133
    ],
    "sourceFormat": "latex",
    "idea": [
      "优先观察导数—函数配对；分部积分要选对 u 与 dv，递推或回环出现后移项求解，换元最后必须代回原变量。"
    ],
    "techniques": [
      "tech-parts",
      "tech-substitution"
    ],
    "links": {
      "uses": [],
      "related": [
        "E5.2.1",
        "E5.2.2",
        "E5.2.3"
      ],
      "problems": [
        "H5.2"
      ]
    },
    "problem": "<p>\\[\\int\\log x\\,dx=x\\log x-\\int x\\cdot\\frac{1}{x}\\,dx=x\\log x-x+c.\\]\\[\\int xe^x\\,dx=\\int x\\,de^x=xe^x-\\int e^x\\,dx=xe^x-e^x+c.\\]</p><p>一般地，我们可以用上述方法计算不定积分 \\(\\int x^n e^x\\,dx\\)（\\(n\\geqslant 1\\)）。</p>",
    "exampleContainsSolution": true,
    "uses": []
  },
  {
    "id": "E5.2.2",
    "kind": "ex",
    "section": "s5.2",
    "order": 110,
    "label": "例 5.2.2",
    "title": "eˣsin tx：分部积分回环",
    "source": "讲义 p.123",
    "sourcePages": [
      133
    ],
    "sourceFormat": "latex",
    "idea": [
      "优先观察导数—函数配对；分部积分要选对 u 与 dv，递推或回环出现后移项求解，换元最后必须代回原变量。"
    ],
    "techniques": [
      "tech-parts",
      "tech-substitution"
    ],
    "links": {
      "uses": [],
      "related": [
        "E5.2.1",
        "E5.2.2",
        "E5.2.3"
      ],
      "problems": [
        "H5.2"
      ]
    },
    "problem": "<p>我们看如下不定积分:</p><p>\\[\\begin{gathered}\\int e^{x} \\sin tx dx =\\int \\sin tx de^{x} = e^{x} \\sin tx\\int -\\int t \\cos txe^{x} dx\\\\= e^{x} \\sin tx -te^{x} \\cos tx +\\int \\\\= e^{x} \\sin tx -te^{x} \\cos tx -t^{2}e^{x} \\sin tx dx.\\end{gathered}\\]</p><p>\\(te^{x} dcos tx\\)由此我们得到\\[\\int e^{x} \\sin tx dx =\\frac{1}{1 + t^{2}} (e^{x} \\sin tx -te^{x} \\cos tx) + c.\\]</p>",
    "exampleContainsSolution": true,
    "uses": [],
    "star": true,
    "starWhy": "连续两次分部积分后原积分回环，移项即得结果，是分部积分最典型的封闭方程法。"
  },
  {
    "id": "E5.2.3",
    "kind": "ex",
    "section": "s5.2",
    "order": 120,
    "label": "例 5.2.3",
    "title": "sinⁿx：分部积分递推",
    "source": "讲义 p.123–124",
    "sourcePages": [
      133,
      134
    ],
    "sourceFormat": "latex",
    "idea": [
      "优先观察导数—函数配对；分部积分要选对 u 与 dv，递推或回环出现后移项求解，换元最后必须代回原变量。"
    ],
    "techniques": [
      "tech-parts",
      "tech-substitution"
    ],
    "links": {
      "uses": [],
      "related": [
        "E5.2.1",
        "E5.2.2",
        "E5.2.3"
      ],
      "problems": [
        "H5.2"
      ]
    },
    "problem": "<p>\\[\\begin{gathered}\\int \\sin ^{n} x dx = -\\int \\sin ^{n-1} x d \\cos x = -\\sin \\int ^{n-1} x \\cos x +\\int \\cos x d \\sin ^{n-1} x\\\\= -\\sin ^{n-1} x \\cos x + (n -1)\\int \\cos ^{2} x \\sin ^{n-2} x dx\\int \\\\= -\\sin ^{n-1} x \\cos x + (n -1)\\sin ^{n-2} x dx -(n -1)\\sin ^{n} x dx.\\end{gathered}\\]因此我们得到递归公式\\(\\int\\)\\[\\begin{gathered}\\sin ^{n} x dx = -\\frac{1}{n} \\sin ^{n-1} x \\cos x + \\frac{n -1}{n}\\int \\sin ^{n-2} x dx.\\\\\\int \\sin x dx = -\\cos x + c,\\int \\sin ^{2} x dx = -\\frac{1}{2} \\sin x \\cos x + \\frac{1}{2}x + c.\\\\\\int f \\circ \\varphi (t)\\varphi '(t) dt =\\int f \\circ \\varphi (t) d \\varphi (t) =\\int f(x) dx\\end{gathered}\\]特别地, 当\\(n = 1, 2\\) 时我们有</p><p>下面我们来看求不定积分的换元法, 它由如下公式给出:\\[= F(x)|_{x=\\varphi (t)} + c.\\]这里\\(F(x)\\) 是定义在区间\\(I_{x}\\) 上的函数\\(f(x)\\) 的一个原函数\\(, \\varphi (t)\\) 为定义在区间\\(I_{t}\\) 上的可微函数并且\\(I_{x}\\) 为其目标域.</p>",
    "exampleContainsSolution": true,
    "uses": [],
    "star": true,
    "starWhy": "把 Iₙ 降到 Iₙ₋₂，完整体现分部积分制造递推并保留边界项的思路。"
  },
  {
    "id": "E5.2.4",
    "kind": "ex",
    "section": "s5.2",
    "order": 130,
    "label": "例 5.2.4",
    "title": "常用换元与根式积分",
    "source": "讲义 p.124",
    "sourcePages": [
      134
    ],
    "sourceFormat": "checked",
    "idea": [
      "优先观察导数—函数配对；分部积分要选对 u 与 dv，递推或回环出现后移项求解，换元最后必须代回原变量。"
    ],
    "techniques": [
      "tech-parts",
      "tech-substitution"
    ],
    "links": {
      "uses": [],
      "related": [
        "E5.2.1",
        "E5.2.2",
        "E5.2.3"
      ],
      "problems": [
        "H5.2"
      ]
    },
    "problem": "<p>\\[\\begin{gathered}\\int\\frac1x\\log x\\,dx=\\int\\log x\\,d\\log x=\\frac12(\\log x)^2+c.\\\\[4pt]\\int\\frac{dx}{2x+3}=\\int\\frac{\\frac12d(2x+3)}{2x+3}=\\frac12\\log|2x+3|+c.\\\\[4pt]\\int\\frac{dx}{x^2+a^2}=\\int\\frac{dx}{a^2(1+\\frac{x^2}{a^2})}=\\int\\frac{d\\frac xa}{a(1+\\frac{x^2}{a^2})}=\\frac1a\\arctan\\frac xa+c.\\\\[4pt]\\int\\frac{dx}{\\sin x}=\\int\\frac{dx}{2\\sin\\frac x2\\cos\\frac x2}=\\int\\frac{d\\tan\\frac x2}{\\tan\\frac x2}=\\log\\left|\\tan\\frac x2\\right|+c.\\end{gathered}\\]\\[\\begin{aligned}\\int\\sqrt{a^2+x^2}\\,dx&=\\int\\sqrt{a^2+a^2\\sinh^2t}\\,d(a\\sinh t)\\\\&=\\int a^2\\cosh^2t\\,dt\\\\&=\\frac{a^2}{4}\\int(e^{2t}+2+e^{-2t})\\,dt\\\\&=\\frac{a^2}{4}\\left(\\frac12e^{2t}+2t-\\frac12e^{-2t}\\right)+c\\\\&=\\frac12a^2\\sinh t\\cosh t+\\frac12a^2t+c\\\\&=\\frac12x\\sqrt{a^2+x^2}+\\frac12a^2\\log(x+\\sqrt{a^2+x^2})+c.\\end{aligned}\\]</p>",
    "exampleContainsSolution": true,
    "uses": []
  },
  {
    "id": "E5.2.5",
    "kind": "ex",
    "section": "s5.2",
    "order": 140,
    "label": "例 5.2.5",
    "title": "配对积分 F±G",
    "source": "讲义 p.124–125",
    "sourcePages": [
      134,
      135
    ],
    "sourceFormat": "checked",
    "idea": [
      "优先观察导数—函数配对；分部积分要选对 u 与 dv，递推或回环出现后移项求解，换元最后必须代回原变量。"
    ],
    "techniques": [
      "tech-parts",
      "tech-substitution"
    ],
    "links": {
      "uses": [],
      "related": [
        "E5.2.1",
        "E5.2.2",
        "E5.2.3"
      ],
      "problems": [
        "H5.2"
      ]
    },
    "problem": "<p>设\\(a>2\\), 考虑不定积分\\[F=\\int\\frac{dx}{x^4+ax^2+1}=\\int\\frac{\\frac1{x^2}dx}{x^2+\\frac1{x^2}+a}\\]以及\\[G=\\int\\frac{x^2dx}{x^4+ax^2+1}=\\int\\frac{dx}{x^2+\\frac1{x^2}+a}.\\]我们有\\[G+F=\\int\\frac{(1+\\frac1{x^2})dx}{x^2+\\frac1{x^2}+a}=\\int\\frac{d(x-\\frac1x)}{x^2+\\frac1{x^2}+a}=\\frac1{\\sqrt{a+2}}\\arctan\\frac{x-\\frac1x}{\\sqrt{a+2}}+c_1,\\]\\[G-F=\\int\\frac{(1-\\frac1{x^2})dx}{x^2+\\frac1{x^2}+a}=\\int\\frac{d(x+\\frac1x)}{x^2+\\frac1{x^2}+a}=\\frac1{\\sqrt{a-2}}\\arctan\\frac{x+\\frac1x}{\\sqrt{a-2}}+c_2.\\]故有\\[\\int\\frac{dx}{x^4+ax^2+1}=\\frac1{2\\sqrt{a+2}}\\arctan\\frac{x-\\frac1x}{\\sqrt{a+2}}-\\frac1{2\\sqrt{a-2}}\\arctan\\frac{x+\\frac1x}{\\sqrt{a-2}}+c.\\]前面我们提及过, 任意定义在区间上的连续函数有原函数, 但反之则不一定. 例如考虑函数\\[F(x)=\\begin{cases}x^2\\sin\\frac1x,&x\\ne0,\\\\0,&x=0.\\end{cases}\\; F'(x)=\\begin{cases}2x\\sin\\frac1x-\\cos\\frac1x,&x\\ne0,\\\\0,&x=0.\\end{cases}\\]则函数\\(f(x)=F'(x)\\)有原函数\\(F(x)\\), 但是\\(f(x)\\)在\\(x_0=0\\)处不连续.</p>",
    "exampleContainsSolution": true,
    "uses": [],
    "star": true,
    "starWhy": "不单独硬算 F、G，而计算 F±G 使分子恰好成为二次结构的导数，是配对积分的代表题。"
  },
  {
    "id": "E5.3.1",
    "kind": "ex",
    "section": "s5.3",
    "order": 100,
    "label": "例 5.3.1",
    "title": "重实根的有理函数部分分式",
    "source": "讲义 p.127",
    "sourcePages": [
      137
    ],
    "sourceFormat": "checked",
    "problem": "<p>我们来看有理函数\\[R(x)=\\frac{x^2+x+1}{(x-1)^2(x-2)}\\]的不定积分, 为此我们先将其作部分分式分解\\[R(x)=\\frac{a_1}{(x-1)^2}+\\frac{a_2}{x-1}+\\frac{b}{x-2}.\\]其中\\[a_1=\\lim_{x\\to1}(x-1)^2R(x)=-3,\\; b=\\lim_{x\\to2}(x-2)R(x)=7.\\]\\[a_2=\\lim_{x\\to1}(x-1)\\left(R(x)-\\frac{a_1}{(x-1)^2}\\right)=-6.\\]因此我们有\\[\\begin{aligned}\\int R(x)dx&=-3\\int\\frac{dx}{(x-1)^2}-6\\int\\frac{dx}{x-1}+7\\int\\frac{dx}{x-2}\\\\\n&=\\frac3{x-1}-6\\log|x-1|+7\\log|x-2|+c.\\end{aligned}\\]</p>",
    "exampleContainsSolution": true,
    "idea": [
      "先用覆盖法求最高次重根项和单根项，再剥离已求项，逐次降低重根次数。"
    ],
    "techniques": [
      "tech-partial-fractions"
    ],
    "uses": [
      "T5.1.1"
    ],
    "links": {
      "uses": [
        "T5.1.1"
      ],
      "related": [
        "E5.3.2",
        "E5.3.3"
      ],
      "problems": [
        "H5.3"
      ]
    }
  },
  {
    "id": "E5.3.2",
    "kind": "ex",
    "section": "s5.3",
    "order": 110,
    "label": "例 5.3.2",
    "title": "二次不可约重因式的部分分式",
    "source": "讲义 p.127",
    "sourcePages": [
      137
    ],
    "sourceFormat": "checked",
    "problem": "<p>我们再来看有理函数\\[R(x)=\\frac1{(x^2+1)^2(x-1)}\\]的不定积分, 为此我们先将其作部分分式分解\\[R(x)=\\frac{a_1x+b_1}{(x^2+1)^2}+\\frac{a_2x+b_2}{x^2+1}+\\frac{a_3}{x-1}.\\]由关系式\\[\\frac{a_1i+b_1}{(2i)^2}=\\lim_{x\\to i}(x-i)^2R(x)=\\frac1{(2i)^2(i-1)},\\; a_3=\\lim_{x\\to1}(x-1)R(x)=\\frac14\\]可知\\[a_1=b_1=-\\frac12,\\; a_3=\\frac14.\\]又由\\[\\begin{aligned}\\frac{a_2i+b_2}{2i}&=\\lim_{x\\to i}(x-i)\\left(R(x)-\\frac{a_1x+b_1}{(x^2+1)^2}\\right)=\\lim_{x\\to i}(x-i)\\frac{x^2+1}{2(x^2+1)^2(x-1)}\\\\\n&=\\lim_{x\\to i}\\frac1{2(x+i)(x-1)}=\\frac1{2(2i)(i-1)}\\end{aligned}\\]可知\\[a_2=b_2=-\\frac14.\\]因此我们有\\[\\int R(x)dx=-\\frac{x-1}{4(x^2+1)}-\\frac12\\arctan x-\\frac18\\log(x^2+1)+\\frac14\\log|x-1|+c.\\]</p>",
    "exampleContainsSolution": true,
    "idea": [
      "在复根处取极限求二次重因式系数，再剥离已求项；最后分别处理对数、arctan 与有理项。"
    ],
    "techniques": [
      "tech-partial-fractions"
    ],
    "uses": [
      "T5.1.1"
    ],
    "links": {
      "uses": [
        "T5.1.1"
      ],
      "related": [
        "E5.3.1",
        "E5.3.3"
      ],
      "problems": [
        "H5.3"
      ]
    },
    "star": true,
    "starWhy": "用复根处的极限逐层确定二次重因式的部分分式系数，避免解大型线性方程组，是可迁移的覆盖法。"
  },
  {
    "id": "E5.3.3",
    "kind": "ex",
    "section": "s5.3",
    "order": 120,
    "label": "例 5.3.3",
    "title": "x⁴+1 的实因式分解与积分",
    "source": "讲义 p.128",
    "sourcePages": [
      138
    ],
    "sourceFormat": "checked",
    "problem": "<p>\\[\\begin{aligned}\\int\\frac{dx}{x^4+1}&=\\int\\frac{dx}{(x^2+\\sqrt2x+1)(x^2-\\sqrt2x+1)}\\\\\n&=\\int\\left(\\frac{x+\\sqrt2}{2\\sqrt2(x^2+\\sqrt2x+1)}-\\frac{x-\\sqrt2}{2\\sqrt2(x^2-\\sqrt2x+1)}\\right)dx\\\\\n&=\\int\\left(\\frac{x+\\frac{\\sqrt2}2+\\frac{\\sqrt2}2}{2\\sqrt2\\left[\\left(x+\\frac{\\sqrt2}2\\right)^2+\\frac12\\right]}-\\frac{x-\\frac{\\sqrt2}2-\\frac{\\sqrt2}2}{2\\sqrt2\\left[\\left(x-\\frac{\\sqrt2}2\\right)^2+\\frac12\\right]}\\right)dx\\\\\n&=\\frac1{4\\sqrt2}\\log(x^2+\\sqrt2x+1)-\\frac1{4\\sqrt2}\\log(x^2-\\sqrt2x+1)\\\\\n&\\;+\\frac{\\sqrt2}4\\arctan(\\sqrt2x+1)+\\frac{\\sqrt2}4\\arctan(\\sqrt2x-1)+c.\\end{aligned}\\]</p>",
    "exampleContainsSolution": true,
    "idea": [
      "先在实数范围分解 x⁴+1，再把一次分子拆成分母导数与常数，分别得到对数和 arctan。"
    ],
    "techniques": [
      "tech-partial-fractions"
    ],
    "uses": [
      "T5.1.1"
    ],
    "links": {
      "uses": [
        "T5.1.1"
      ],
      "related": [
        "E5.3.1",
        "E5.3.2"
      ],
      "problems": [
        "H5.3"
      ]
    }
  },
  {
    "id": "E5.4.1",
    "kind": "ex",
    "section": "s5.4",
    "order": 100,
    "label": "例 5.4.1",
    "title": "三角有理式的换元",
    "source": "讲义 p.129",
    "sourcePages": [
      139
    ],
    "sourceFormat": "checked",
    "idea": [
      "根据被积函数的奇偶结构、根式形状选择三角换元、万能代换或 Euler 代换，目标是化为有理函数而不是机械使用同一公式。"
    ],
    "techniques": [
      "tech-rationalizing-subst",
      "tech-substitution"
    ],
    "links": {
      "uses": [],
      "related": [
        "E5.4.1",
        "E5.4.2",
        "E5.4.3"
      ],
      "problems": [
        "H5.4"
      ]
    },
    "problem": "<p>我们有如下不定积分的计算:\\[\\begin{aligned}\\int\\frac{\\sin^5x}{\\cos^4x}dx&=-\\int\\frac{\\sin^4x}{\\cos^4x}d\\cos x=-\\int\\frac{(1-y^2)^2}{y^4}dy\\\\&=-\\int\\left(\\frac1{y^4}-\\frac2{y^2}+1\\right)dy=\\frac1{3y^3}-\\frac2y-y+c\\\\&=\\frac1{3\\cos^3x}-\\frac2{\\cos x}-\\cos x+c.\\end{aligned}\\]\\[\\begin{aligned}\\int\\frac{dx}{(\\sin x+\\cos x)^2}&=\\int\\frac{d\\tan x}{(1+\\tan x)^2}=\\int\\frac{dy}{(1+y)^2}\\\\&=-\\frac1{1+y}+c=-\\frac{\\cos x}{\\sin x+\\cos x}+c.\\end{aligned}\\]\\[\\begin{aligned}\\int\\frac{dx}{2+\\cos x}&=\\int\\frac1{2+\\frac{1-t^2}{1+t^2}}\\frac2{1+t^2}dt=\\int\\frac2{3+t^2}dt\\\\&=\\frac2{\\sqrt3}\\arctan\\frac t{\\sqrt3}+c=\\frac2{\\sqrt3}\\arctan\\left(\\frac1{\\sqrt3}\\tan\\frac x2\\right)+c.\\end{aligned}\\]</p>",
    "exampleContainsSolution": true,
    "uses": []
  },
  {
    "id": "E5.4.2",
    "kind": "ex",
    "section": "s5.4",
    "order": 110,
    "label": "例 5.4.2",
    "title": "分式根式的有理化",
    "source": "讲义 p.129–130",
    "sourcePages": [
      139,
      140
    ],
    "sourceFormat": "checked",
    "idea": [
      "根据被积函数的奇偶结构、根式形状选择三角换元、万能代换或 Euler 代换，目标是化为有理函数而不是机械使用同一公式。"
    ],
    "techniques": [
      "tech-rationalizing-subst",
      "tech-substitution"
    ],
    "links": {
      "uses": [],
      "related": [
        "E5.4.1",
        "E5.4.2",
        "E5.4.3"
      ],
      "problems": [
        "H5.4"
      ]
    },
    "problem": "<p>\\[\\begin{aligned}\\int\\sqrt{\\frac{x-1}{x+1}}dx&=\\int t\\cdot\\frac{4t}{(t^2-1)^2}dt=\\int\\left(\\frac1{t-1}+\\frac1{t+1}\\right)^2dt\\\\&=\\int\\left(\\frac1{(t-1)^2}+\\frac1{t-1}-\\frac1{t+1}+\\frac1{(t+1)^2}\\right)dt\\\\&=-\\frac1{t-1}-\\frac1{t+1}-\\log\\frac{t+1}{t-1}+c\\\\&=-\\frac{2t}{t^2-1}-\\log\\frac{t+1}{t-1}+c\\\\&=\\sqrt{x^2-1}-\\log(x+\\sqrt{x^2-1})+c.\\end{aligned}\\]</p><ol class=\"tex-enumerate\" start=\"3\"><li><p>形如\\(\\int R(x,\\sqrt{ax^2+bx+c})dx\\)的不定积分. 为计算这类不定积分, 一个通常的做法是首先将\\(x\\)以及\\(\\sqrt{ax^2+bx+c}\\)表示为一个变量\\(t\\)的有理函数, 也即给出二次曲线\\(y^2=ax^2+bx+c\\)的有理参数化. 为此目的, 我们先取定曲线上一点\\((x_0,y_0)\\), 则过此点的斜率为\\(t\\)的直线方程为\\[y=y_0+t(x-x_0).\\]它与二次曲线的交点满足方程\\[(y_0+t(x-x_0))^2=ax^2+bx+c.\\]利用条件\\(y_0^2=ax_0^2+bx_0+c\\)可知上述直线和二次曲线的除了\\((x_0,y_0)\\)外的另一交点\\((x,y)\\)满足方程\\[2y_0t+t^2(x-x_0)=a(x+x_0)+b,\\]因此\\[x=\\frac{x_0t^2-2y_0t+ax_0+b}{t^2-a},\\; y=y_0+t(x-x_0).\\]特别地, 如果\\(c>0\\), 则我们可以取\\((x_0,y_0)=(0,\\sqrt c)\\), 则上述直线方程为\\[y=\\sqrt c+tx,\\]故此时我们有二次曲线的有理参数化\\[x=\\frac{b-2\\sqrt ct}{t^2-a},\\; y=\\sqrt c+\\frac{(b-2\\sqrt ct)t}{t^2-a}.\\]如果\\(a>0\\), 我们也可以用直线\\(y=t-\\sqrt ax\\)与二次曲线\\(y^2=ax^2+bx+c\\)的交来给出二次曲线的有理参数化. 由交点满足的方程\\[t^2-2\\sqrt atx+ax^2=ax^2+bx+c\\]我们得到\\[x=\\frac{t^2-c}{2\\sqrt at+b},\\; y=t-\\frac{\\sqrt a(t^2-c)}{2\\sqrt at+b}.\\]</p></li></ol>",
    "exampleContainsSolution": true,
    "uses": []
  },
  {
    "id": "E5.4.3",
    "kind": "ex",
    "section": "s5.4",
    "order": 120,
    "label": "例 5.4.3",
    "title": "Euler 代换计算根式积分",
    "source": "讲义 p.130–132",
    "sourcePages": [
      140,
      141,
      142
    ],
    "sourceFormat": "checked",
    "idea": [
      "根据被积函数的奇偶结构、根式形状选择三角换元、万能代换或 Euler 代换，目标是化为有理函数而不是机械使用同一公式。"
    ],
    "techniques": [
      "tech-rationalizing-subst",
      "tech-substitution"
    ],
    "links": {
      "uses": [],
      "related": [
        "E5.4.1",
        "E5.4.2",
        "E5.4.3"
      ],
      "problems": [
        "H5.4"
      ]
    },
    "problem": "<p>我们用上面的方法来计算如下不定积分:\\[\\begin{aligned}\\int\\frac{dx}{x+\\sqrt{x^2-x+1}}&=\\int\\frac1{\\frac{t^2-1}{2t-1}+t-\\frac{t^2-1}{2t-1}}\\cdot\\frac{2t^2-2t+2}{(2t-1)^2}dt\\\\&=\\int\\frac{2t^2-2t+2}{t(2t-1)^2}dt=\\int\\left(\\frac2t+\\frac3{(2t-1)^2}-\\frac3{2t-1}\\right)dt\\\\&=2\\log|t|-\\frac32\\log|2t-1|-\\frac32\\cdot\\frac1{2t-1}+c.\\end{aligned}\\]然后再将\\[t=\\sqrt ax+\\sqrt{ax^2+bx+c}=x+\\sqrt{x^2-x+1}\\]代入上式即可.</p><p>综上所述, 对形如\\(\\int R(x,\\sqrt{ax^2+bx+c})dx\\)的不定积分(其中\\(R(x,y)\\)为一有理函数), 我们可以通过如下的方式来给出二次曲线\\(y^2=ax^2+bx+c\\)的有理参数化, 从而将原不定积分化为有理函数的不定积分:</p><p>(i) 如果\\(c>0\\), 则可设\\(y=\\sqrt c+tx\\);</p><p>(ii) 如果\\(a>0\\), 则可设\\(y=t-\\sqrt ax\\);</p><p>(iii) 如果\\(ax^2+bx+c=a(x-\\lambda_1)(x-\\lambda_2)\\), 则可设\\(y=(x-\\lambda_1)t\\).</p><p>我们也可以将\\(\\int R(x,\\sqrt{ax^2+bx+c})dx\\)通过简单的变量代换化为如下的标准型\\[(1)\\ \\int R(x,\\sqrt{x^2+1})dx,\\;(2)\\ \\int R(x,\\sqrt{x^2-1})dx,\\;(3)\\ \\int R(x,\\sqrt{1-x^2})dx,\\]其中\\(R(u,v)\\)仍然为有理函数. 对第一种情形, 令\\(x=\\tan t\\)可将其化为三角有理函数的不定积分, 即\\[\\int R(x,\\sqrt{x^2+1})dx=\\int R\\left(\\tan t,\\frac1{\\cos^2t}\\right)\\frac{dt}{\\cos^2t}.\\]对第二种情形, 令\\(t^2=\\frac{x-1}{x+1}\\)可将其化为有理函数的不定积分, 即\\[\\int R(x,\\sqrt{x^2-1})dx=-\\int R\\left(\\frac{1+t^2}{1-t^2},\\frac{2t}{1-t^2}\\right)\\frac{4t\\,dt}{(1-t^2)^2}.\\]对第三种情形, 令\\(x=\\sin t\\)可将其化为三角有理函数的不定积分, 即\\[\\int R(x,\\sqrt{1-x^2})dx=\\int R(\\sin t,\\cos t)\\cos t\\,dt.\\]一般地, 我们可以考虑不定积分\\(\\int R(x,y)dx\\), 其中\\(R(x,y)\\)为一有理函数, \\(y\\)和\\(x\\)之间的关系由一个代数方程\\[f(x,y)=P_0(x)y^n+P_1(x)y^{n-1}+\\cdots+P_n(x)=0\\]给出, 这里\\(P_k(x)\\)为多项式, 这样确定的函数\\(y=y(x)\\)称为代数函数. 对于一般的代数函数以及有理函数\\(R(x,y)\\), 上述形式的积分一般不能用初等函数表示. 特别地, 我们称如下形式的不定积分\\[\\int R(x,\\sqrt{a_0x^3+a_1x^2+a_2x+a_3})dx,\\]\\[\\int R(x,\\sqrt{b_0x^4+b_1x^3+b_2x^2+b_3x+b_4})dx\\]所对应的定积分为椭圆积分, 经过有理变换它们可以化为如下三种不定积分的计算:\\[\\begin{gathered}I_1=\\int\\frac1{\\sqrt{(1-x^2)(1-k^2x^2)}}dx,\\; I_2=\\int\\frac{x^2}{\\sqrt{(1-x^2)(1-k^2x^2)}}dx,\\\\I_3=\\int\\frac1{(1+hx^2)\\sqrt{(1-x^2)(1-k^2x^2)}}dx.\\end{gathered}\\]这里\\(k,h\\)为参数, \\(0<k<1\\). 它们分别对应于第一、第二和第三类椭圆积分. 这类积分出现于计算椭圆和双纽线的弧长以及单摆的周期等, 有关这类积分所定义的函数(称为椭圆函数)的性质的研究是19世纪数学研究中最引人入胜的一部分, 开创这一研究的数学家包括Giulio Fagnano (意大利, 1682—1766), Euler, Gauss, Legendre, Abel, Jacobi等, 而Abel (1802—1829)和Jacobi (1804—1851)是人们公认的椭圆函数理论的创始人. 例如, 取上述第一类不定积分的代表函数\\(I_1(x)\\)使得\\(I_1(0)=0\\), 记\\(I_1(x)=\\operatorname{sn}^{-1}x\\), 则我们得到椭圆函数\\(\\operatorname{sn}u\\). 它具有类似于三角函数的加法性质, 是周期函数, 并且当将其延拓到复平面后成为具有双周期的函数. Riemann进一步发展了Abel和Jacobi的工作, 他将\\(R(x,y)\\)看作是由方程\\(f(x,y)=0\\)所确定的代数曲线(Riemann曲面)上的单值函数, 通过对Riemann曲面上的微分形式的积分来研究由形如\\(\\int R(x,y)dx\\)的积分(称为Abel积分)所给出的函数的性质.</p>",
    "exampleContainsSolution": true,
    "uses": []
  },
  {
    "id": "H5.2",
    "kind": "hw",
    "section": "s5.2",
    "order": 500,
    "label": "作业 5.2（整组）",
    "title": "分部积分、换元与递推",
    "source": "讲义 p.125 作业",
    "sourcePages": [
      135
    ],
    "sourceFormat": "checked",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>求下列不定积分:\\[\\begin{gathered}(1)\\ \\int\\log(x+\\sqrt{1+x^2})dx;\\;(2)\\ \\int\\sqrt x\\log^2x\\,dx;\\;(3)\\ \\int\\frac{x}{\\cos^2x}dx;\\\\(4)\\ \\int\\frac{\\arctan x}{x^2}dx;\\;(5)\\ \\int\\sin\\log x\\,dx.\\end{gathered}\\]</p></li><li><p>求下列不定积分:\\[\\begin{gathered}(1)\\ \\int\\sin^4x\\,dx;\\;(2)\\ \\int\\frac{\\cos x+\\sin x}{\\sqrt[3]{\\sin x-\\cos x}}dx;\\;(3)\\ \\int\\frac{dx}{2-\\sin^2x};\\\\(4)\\ \\int\\frac{x\\,dx}{\\sqrt{1+x^2+(1+x^2)^{3/2}}};\\;(5)\\ \\int e^{\\sqrt x}dx;\\;(6)\\ \\int\\frac{dx}{x\\sqrt{x^2+1}};\\\\(7)\\ \\int\\frac{x^2}{\\sqrt{x^2+a^2}}dx;\\;(8)\\ \\int\\frac{\\cos x\\sin x}{1+\\sin^4x}dx.\\end{gathered}\\]</p></li><li><p>试给出不定积分\\[\\int\\log^nx\\,dx,\\; n\\in\\mathbb N\\]的递推公式.</p></li><li><p>用换元\\(x=a\\sinh t\\)或\\(x=a\\cosh t\\)解以下各题:\\[(1)\\ \\int(x^2+a^2)^{-3/2}dx;\\;(2)\\ \\int\\frac{x^2}{\\sqrt{x^2-a^2}}dx;\\;(3)\\ \\int\\sqrt{x^2-a^2}dx.\\]</p></li><li><p>求下列不定积分:\\[(1)\\ \\int\\left(1-\\frac2x\\right)^2e^x dx;\\;(2)\\ \\int\\frac{xe^x}{(1+x)^2}dx.\\]</p></li><li><p>求函数\\(f\\)使得\\[(1)\\ f'(x^2)=\\frac1x,\\; x>0;\\;(2)\\ f'(\\sin^2x)=\\cos^2x.\\]</p></li></ol>",
    "idea": [
      "优先观察导数—函数配对；分部积分要选对 u 与 dv，递推或回环出现后移项求解，换元最后必须代回原变量。"
    ],
    "techniques": [
      "tech-parts",
      "tech-substitution"
    ],
    "uses": [],
    "links": {
      "uses": [],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H5.3",
    "kind": "hw",
    "section": "s5.3",
    "order": 500,
    "label": "作业 5.3（整组）",
    "title": "部分分式与有理函数积分",
    "source": "讲义 p.128 作业",
    "sourcePages": [
      138
    ],
    "sourceFormat": "checked",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>求下列不定积分:\\[\\begin{gathered}(1)\\ \\int\\frac{dx}{(x+1)(x+2)^2(x+3)^3};\\;(2)\\ \\int\\frac{dx}{(x^2+9)^3};\\\\(3)\\ \\int\\frac{1+x^2}{1+x^4}dx;\\;(4)\\ \\int\\frac{dx}{x^4(1+x^2)}.\\end{gathered}\\]</p></li></ol>",
    "idea": [
      "先做多项式除法与实因式分解，再按重根设置部分分式；二次不可约因式配方后分别处理分子中的导数项和常数项。"
    ],
    "techniques": [
      "tech-partial-fractions",
      "tech-parts"
    ],
    "uses": [],
    "links": {
      "uses": [],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H5.4",
    "kind": "hw",
    "section": "s5.4",
    "order": 500,
    "label": "作业 5.4（整组）",
    "title": "三角与根式函数的有理化",
    "source": "讲义 p.132 作业",
    "sourcePages": [
      142
    ],
    "sourceFormat": "checked",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>试计算下列积分\\[\\begin{gathered}(1)\\ \\int\\frac{dx}{\\cos^4x+\\sin^4x};\\;(2)\\ \\int\\frac{dx}{\\cos^4x\\sin^4x};\\;(3)\\ \\int\\frac{\\sin x}{\\cos^3x+\\sin^3x}dx;\\\\(4)\\ \\int\\sqrt{\\tan x}dx;\\;(5)\\ \\int\\frac{dx}{1+\\epsilon\\cos x},\\;\\epsilon>1.\\end{gathered}\\]</p></li><li><p>试求如下积分:\\[\\begin{gathered}(1)\\ \\int\\frac{dx}{1+\\sqrt[3]{1+x}};\\;(2)\\ \\int\\frac{x}{\\sqrt{x+1}+\\sqrt[3]{x+1}}dx;\\;(3)\\ \\int\\frac{x^3}{\\sqrt{1+2x^2}}dx;\\\\(4)\\ \\int\\frac{dx}{(x+a)^m(x+b)^n},\\; m,n\\in\\mathbb N;\\;(5)\\ \\int\\frac{dx}{(1+x^n)\\sqrt[n]{1+x^n}},\\; n\\in\\mathbb N.\\end{gathered}\\]</p></li></ol>",
    "idea": [
      "根据被积函数的奇偶结构、根式形状选择三角换元、万能代换或 Euler 代换，目标是化为有理函数而不是机械使用同一公式。"
    ],
    "techniques": [
      "tech-rationalizing-subst",
      "tech-substitution"
    ],
    "uses": [],
    "links": {
      "uses": [],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "E5.1.2",
    "kind": "ex",
    "section": "s5.1",
    "order": 110,
    "label": "例 5.1.2",
    "title": "基本不定积分计算",
    "source": "讲义 p.122",
    "sourcePages": [
      132
    ],
    "sourceFormat": "checked",
    "problem": "<p>我们有如下的不定积分计算:\\[\\int\\left(\\frac{1-x}{x}\\right)^2dx=\\int\\left(\\frac{1}{x^2}-\\frac{2}{x}+1\\right)dx=-\\frac{1}{x}-2\\log|x|+x+c.\\]\\[\\int\\cosh x\\,dx=\\frac12\\int(e^x+e^{-x})dx=\\frac12(e^x-e^{-x})+c=\\sinh x+c.\\]\\[\\int\\cos^2x\\,dx=\\int\\frac{1+\\cos2x}{2}dx=\\frac12x+\\frac14\\sin2x+c.\\]注5.1.1. 我们对初等函数求导, 得到的导函数也是初等函数. 然而初等函数的不定积分往往不能表示为初等函数. 例如不定积分\\[\\int\\frac{\\sin x}{x}dx,\\; \\int\\frac{dx}{\\log x},\\; \\int e^{x^2}dx,\\; \\int\\frac{e^x}{x}dx\\]都不能用初等函数表示.</p>",
    "exampleContainsSolution": true,
    "idea": [
      "先验证求导后是否回到被积函数，再注意同一区间上的积分常数；不要用分段区间上的一个常数代替各段独立常数。"
    ],
    "techniques": [
      "tech-antiderivative-check",
      "tech-lagrange"
    ],
    "uses": [
      "D5.1.1",
      "T5.1.1"
    ],
    "links": {
      "uses": [
        "D5.1.1",
        "T5.1.1"
      ],
      "related": [
        "E5.1.1"
      ],
      "problems": [
        "H5.1"
      ]
    }
  },
  {
    "id": "H5.1",
    "kind": "hw",
    "section": "s5.1",
    "order": 500,
    "label": "作业 5.1（整组）",
    "title": "基本积分公式与原函数",
    "source": "讲义 p.122 作业",
    "sourcePages": [
      132
    ],
    "sourceFormat": "checked",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>求下列不定积分:\\[\\begin{gathered}\n(1)\\ \\int\\frac{2^{x+1}-5^{x-1}}{10^x}dx;\\;\n(2)\\ \\int\\sqrt{1-\\sin2x}\\,dx;\\;\n(3)\\ \\int\\frac{dx}{(x+a)(x+b)};\\\\\n(4)\\ \\int\\frac{x^5}{1+x}dx;\\;\n(5)\\ \\int\\frac{dx}{\\cos^2x\\sin^2x};\\;\n(6)\\ \\int\\frac{x^4}{1+x^2}dx.\n\\end{gathered}\\]</p></li></ol>",
    "idea": [
      "先验证求导后是否回到被积函数，再注意同一区间上的积分常数；不要用分段区间上的一个常数代替各段独立常数。"
    ],
    "techniques": [
      "tech-antiderivative-check",
      "tech-lagrange"
    ],
    "uses": [
      "D5.1.1",
      "T5.1.1"
    ],
    "links": {
      "uses": [
        "D5.1.1",
        "T5.1.1"
      ],
      "related": [
        "E5.1.2"
      ],
      "problems": []
    }
  }
]);
