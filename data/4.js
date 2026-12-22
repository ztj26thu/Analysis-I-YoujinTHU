/* 教材第 4 章：LaTeX 结构化正文；人工原页校订见独立覆盖层。 */
SF.node([
  {
    "id": "T4.1.1",
    "kind": "thm",
    "section": "s4.1",
    "order": 10,
    "label": "定理 4.1.1",
    "title": "带 Peano 余项的 Taylor 公式",
    "source": "讲义 p.109–110",
    "sourcePages": [
      119,
      120
    ],
    "sourceFormat": "checked",
    "idea": [
      "先确定展开点与所需阶数，再写出 Taylor 主部；运算时只保留会影响目标阶数的项，并用 o 记号统一吸收更高阶余项。"
    ],
    "techniques": [
      "tech-taylor-main",
      "tech-oO"
    ],
    "links": {
      "prereq": [],
      "related": [
        "P4.1.2"
      ],
      "problems": [
        "E4.1.1",
        "E4.1.2",
        "E4.1.3",
        "E4.1.4",
        "E4.1.5",
        "H4.1"
      ]
    },
    "body": "<p>设函数\\(f\\)为定义在\\([a,b]\\)上的函数, 在\\(x_0\\in[a,b]\\)处有直到\\(n\\)阶的导数, 则当\\(x\\to x_0\\)时\\(f\\)在\\(x_0\\)处有如下带有Peano余项的Taylor公式:\\[f(x)=P_n(x_0;x)+o((x-x_0)^n).\\tag{4.1.1}\\]</p>",
    "proof": "<p>当\\(n=1\\)时由\\(f\\)在\\(x_0\\)处的可微性即知定理结论. 现假定当\\(n\\leqslant k\\)时定理结论成立, 并设\\(f\\)在\\(x_0\\)处有直到\\(k+1\\)阶的导数. 记\\[g(x)=f(x)-P_{k+1}(x_0;x).\\]则\\(g'(x)\\)在\\(x_0\\)的某一邻域\\(U_{[a,b]}(x_0,\\delta)\\)上有定义, 在\\(x_0\\)处有直到\\(k\\)阶的导数, 并且\\[g'(x_0)=\\cdots=(g')^{(k)}(x_0)=0.\\]由归纳假设我们知道当\\(x\\to x_0\\)时\\(g'(x)\\)有表达式\\[g'(x)=o((x-x_0)^k).\\]因此由Lagrange中值定理可知当\\(x\\to x_0\\)时\\[g(x)=g'(\\xi)(x-x_0)=o((\\xi-x_0)^k)(x-x_0)=o((x-x_0)^{k+1}).\\]这里\\(\\xi\\)位于\\(x_0\\)与\\(x\\)之间. 定理证毕.</p><p>当\\(x_0=0\\)时, (4.1.1)称为\\(f\\)的\\(n\\)次Maclaurin展开式. 利用上述定理我们可以完成定理3.5.4的证明.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "E4.1.1",
    "kind": "ex",
    "section": "s4.1",
    "order": 100,
    "label": "例 4.1.1",
    "title": "tan x 的三阶 Maclaurin 展开",
    "source": "讲义 p.110",
    "sourcePages": [
      120
    ],
    "sourceFormat": "latex",
    "idea": [
      "先确定展开点与所需阶数，再写出 Taylor 主部；运算时只保留会影响目标阶数的项，并用 o 记号统一吸收更高阶余项。"
    ],
    "techniques": [
      "tech-taylor-main",
      "tech-oO"
    ],
    "links": {
      "uses": [
        "P4.1.2"
      ],
      "related": [
        "E4.1.1",
        "E4.1.2",
        "E4.1.3"
      ],
      "problems": [
        "H4.1"
      ]
    },
    "problem": "<p>设\\(f(x) = \\tan x,\\) 则\\(f(0) = 0, f'(0) = 1, f''(0) = 0, f'''(0) = 2,\\) 因此我们有\\(\\tan x\\) 的3 阶</p><p>Maclaurin 展开式\\[\\tan x = x + \\frac{1}{3}x^{3} + o(x^{3}).\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P4.1.2"
    ]
  },
  {
    "id": "E4.1.2",
    "kind": "ex",
    "section": "s4.1",
    "order": 110,
    "label": "例 4.1.2",
    "title": "五个基本 Maclaurin 展开式",
    "source": "讲义 p.110",
    "sourcePages": [
      120
    ],
    "sourceFormat": "latex",
    "idea": [
      "先确定展开点与所需阶数，再写出 Taylor 主部；运算时只保留会影响目标阶数的项，并用 o 记号统一吸收更高阶余项。"
    ],
    "techniques": [
      "tech-taylor-main",
      "tech-oO"
    ],
    "links": {
      "uses": [
        "P4.1.2"
      ],
      "related": [
        "E4.1.1",
        "E4.1.2",
        "E4.1.3"
      ],
      "problems": [
        "H4.1"
      ]
    },
    "problem": "<p>我们有如下的Maclaurin 展开式:</p><p>\\[\\begin{gathered}e^{x} =\\sum ^{n}_{k=0}\\frac{x^{k}}{k!} + o(x^{n}),\\\\\\sin x =\\sum ^{n}_{k=0}\\frac{(-1)^{k}}{(2k + 1)!}x^{2k+1} + o(x^{2n+2}),\\\\\\cos x =\\sum ^{n}_{k=0}\\frac{(-1)^{k}}{(2k)!}x^{2k} + o(x^{2n+1}),\\\\(1 + x)^{\\alpha } =\\sum ^{n}_{k=0}(\\alpha k)x^{k} + o(x^{n}),\\\\\\log (1 + x) =\\sum ^{n}_{k=1}\\frac{(-1)^{(k-1)}}{k}x^{k} + o(x^{n}).\\end{gathered}\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P4.1.2"
    ]
  },
  {
    "id": "E4.1.3",
    "kind": "ex",
    "section": "s4.1",
    "order": 120,
    "label": "例 4.1.3",
    "title": "用展开式计算极限",
    "source": "讲义 p.110",
    "sourcePages": [
      120
    ],
    "sourceFormat": "latex",
    "idea": [
      "先确定展开点与所需阶数，再写出 Taylor 主部；运算时只保留会影响目标阶数的项，并用 o 记号统一吸收更高阶余项。"
    ],
    "techniques": [
      "tech-taylor-main",
      "tech-oO"
    ],
    "links": {
      "uses": [
        "P4.1.2"
      ],
      "related": [
        "E4.1.1",
        "E4.1.2",
        "E4.1.3"
      ],
      "problems": [
        "H4.1"
      ]
    },
    "problem": "<p>我们有如下的极限计算:</p><p>\\[\\begin{gathered}\\lim _{x\\to 0}\\frac{\\sin x -\\log (1 + x)}{x^{2}}=\\\\\\lim _{x\\to 0}\\frac{x -\\frac{x^{3}}{3}+ o(x^{3}) -(x -\\frac{x^{2}}{2}+ o(x^{2}))}{x^{2}}= \\frac{1}{2}.\\end{gathered}\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P4.1.2"
    ]
  },
  {
    "id": "E4.1.4",
    "kind": "ex",
    "section": "s4.1",
    "order": 130,
    "label": "例 4.1.4",
    "title": "分式函数的四阶展开",
    "source": "讲义 p.110–111",
    "sourcePages": [
      120,
      121
    ],
    "sourceFormat": "latex",
    "idea": [
      "先确定展开点与所需阶数，再写出 Taylor 主部；运算时只保留会影响目标阶数的项，并用 o 记号统一吸收更高阶余项。"
    ],
    "techniques": [
      "tech-taylor-main",
      "tech-oO"
    ],
    "links": {
      "uses": [
        "P4.1.2"
      ],
      "related": [
        "E4.1.1",
        "E4.1.2",
        "E4.1.3"
      ],
      "problems": [
        "H4.1"
      ]
    },
    "problem": "<p>设\\(f(x) =\\frac{1+x+x^{2}}{1-x+x^{2}} ,\\) 则我们有其4 阶Maclaurin 展开</p><p>\\[\\begin{gathered}f(x) = 1 + \\frac{2x(1 + x)}{1 + x^{3}}= 1 + 2x(1 + x)(1 -x^{3} + x^{6} + o(x^{6}))\\\\= 1 + 2x + 2x^{2} -2x^{4} + o(x^{4}).\\end{gathered}\\]</p><p>如果我们已知函数\\(f(x)\\) 在\\(x_{0}\\) 处是\\(n\\) 阶可导的, 并且\\[\\begin{gathered}f(x) = a_{0} + a_{1}(x -x_{0}) + \\cdots + a_{n}(x -x_{0})^{n} + o((x -x_{0})^{n}),\\\\x \\to x_{0},\\end{gathered}\\]则利用\\(f(x)\\) 在\\(x_{0}\\) 处带Peano 余项的Taylor 公式(4.1.1) 可知\\[a_{k} =\\frac{1}{k!}f^{(k)}(x_{0}),k = 0, 1, \\cdots , n,\\]也即多项式\\(a_{0} + a_{1}(x -x_{0}) + \\cdots + a_{n}(x -x_{0})^{n}\\) 就是\\(f(x)\\) 在\\(x_{0}\\) 处的\\(n\\) 次Taylor 多项式.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P4.1.2"
    ]
  },
  {
    "id": "E4.1.5",
    "kind": "ex",
    "section": "s4.1",
    "order": 140,
    "label": "例 4.1.5",
    "title": "log cos x 的六阶展开",
    "source": "讲义 p.111",
    "sourcePages": [
      121
    ],
    "sourceFormat": "checked",
    "idea": [
      "先确定展开点与所需阶数，再写出 Taylor 主部；运算时只保留会影响目标阶数的项，并用 o 记号统一吸收更高阶余项。"
    ],
    "techniques": [
      "tech-taylor-main",
      "tech-oO"
    ],
    "links": {
      "uses": [
        "P4.1.2"
      ],
      "related": [
        "E4.1.1",
        "E4.1.2",
        "E4.1.3"
      ],
      "problems": [
        "H4.1"
      ]
    },
    "problem": "<p>我们来给出\\(f(x)=\\log\\cos x\\)的6阶Maclaurin展开式:\\[\\begin{aligned}f(x)&=\\log\\left(1-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\frac{x^6}{6!}+o(x^7)\\right)\\\\&=-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\frac{x^6}{6!}+o(x^7)-\\frac12\\left(-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\frac{x^6}{6!}+o(x^7)\\right)^2\\\\&\\;+\\frac13\\left(-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\frac{x^6}{6!}+o(x^7)\\right)^3+o(x^6)\\\\&=-\\frac12x^2-\\frac1{12}x^4-\\frac{x^6}{45}+o(x^6).\\end{aligned}\\]这里我们用了等式\\[o\\left(\\left(-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\frac{x^6}{6!}+o(x^7)\\right)^3\\right)=o(x^6).\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P4.1.2"
    ],
    "star": true,
    "starWhy": "复合展开中只保留到 x⁶，并用 o 规则控制三次幂余项，是 Taylor 主部运算的代表题。"
  },
  {
    "id": "E4.1.6",
    "kind": "ex",
    "section": "s4.1",
    "order": 150,
    "label": "例 4.1.6",
    "title": "Bernoulli 数与幂和",
    "source": "讲义 p.111–112",
    "sourcePages": [
      121,
      122
    ],
    "sourceFormat": "checked",
    "idea": [
      "先确定展开点与所需阶数，再写出 Taylor 主部；运算时只保留会影响目标阶数的项，并用 o 记号统一吸收更高阶余项。"
    ],
    "techniques": [
      "tech-taylor-main",
      "tech-oO"
    ],
    "links": {
      "uses": [
        "P4.1.2"
      ],
      "related": [
        "E4.1.1",
        "E4.1.2",
        "E4.1.3"
      ],
      "problems": [
        "H4.1"
      ]
    },
    "problem": "<p>考虑和式\\(S_m(n)=1^m+2^m+\\cdots+(n-1)^m\\), \\(m,n\\in\\mathbb N\\). 为此我们利用\\(e^{kx}\\)的Maclaurin展开\\[e^{kx}=1+kx+\\frac{k^2x^2}{2!}+\\cdots+\\frac{k^Nx^N}{N!}+o(x^N).\\]由此我们得到\\[\\begin{aligned}&1+e^x+e^{2x}+\\cdots+e^{(n-1)x}\\\\&=1+\\sum_{m=0}^N\\frac{x^m}{m!}\\left(1^m+2^m+\\cdots+(n-1)^m\\right)+o(x^N)\\\\&=1+\\sum_{m=0}^N\\frac{x^m}{m!}S_m(n)+o(x^N).\\tag{4.1.2}\\end{aligned}\\]另一方面, 上面的和式可以表示为\\[\\frac{e^{nx}-1}{e^x-1}=\\frac{e^{nx}-1}{x}\\frac{x}{e^x-1}.\\tag{4.1.3}\\]我们记函数\\(f(x)=\\frac{x}{e^x-1}\\)的Maclaurin展开式为\\[f(x)=\\sum_{k=0}^{\\ell}\\frac{B_k}{k!}x^k+o(x^\\ell),\\; \\ell\\geqslant1.\\tag{4.1.4}\\]利用恒等式\\[(e^x-1)f(x)=x\\]我们得到\\[B_0\\frac1{(k+1)!}+B_1\\frac1{k!}+\\frac{B_2}{2!}\\frac1{(k-1)!}+\\cdots+\\frac{B_k}{k!}\\frac1{1!}=0,\\; k\\geqslant1,\\]也即\\[B_k=-\\frac1{k+1}\\sum_{i=0}^{k-1}\\binom{k+1}{i}B_i.\\]利用上式以及初始值\\(B_0=1\\)我们可以递归地计算\\(B_k\\)的值\\(B_1=-\\frac12,B_2=\\frac16,B_3=0,\\ldots\\). 这些数以Jacob Bernoulli (1654—1705)命名, 称为Bernoulli数. 利用(4.1.2)—(4.1.4)我们得到\\[\\begin{aligned}&1+\\sum_{m=0}^N\\frac{x^m}{m!}S_m(n)+o(x^N)\\\\&=\\left(\\sum_{j=1}^{N+1}\\frac{n^jx^{j-1}}{j!}+o(x^N)\\right)\\left(\\sum_{k=0}^N\\frac{B_k}{k!}x^k+o(x^N)\\right).\\end{aligned}\\]比较上式两边\\(x^m\\)的系数我们得到Bernoulli给出的关于\\(S_m(n)\\)的如下公式:\\[\\begin{gathered}S_0(n)=n-1,\\\\S_m(n)=\\frac1{m+1}\\sum_{l=0}^m\\binom{m+1}{l}n^{m+1-l}B_l,\\; m\\geqslant1.\\end{gathered}\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P4.1.2"
    ],
    "star": true,
    "starWhy": "生成函数把幂和、指数展开与 Bernoulli 数递推连成一体，体现比较系数法的结构力量。"
  },
  {
    "id": "E4.1.7",
    "kind": "ex",
    "section": "s4.1",
    "order": 160,
    "label": "例 4.1.7",
    "title": "x cot x 与 tan x 的展开",
    "source": "讲义 p.112",
    "sourcePages": [
      122
    ],
    "sourceFormat": "checked",
    "idea": [
      "先确定展开点与所需阶数，再写出 Taylor 主部；运算时只保留会影响目标阶数的项，并用 o 记号统一吸收更高阶余项。"
    ],
    "techniques": [
      "tech-taylor-main",
      "tech-oO"
    ],
    "links": {
      "uses": [
        "P4.1.2"
      ],
      "related": [
        "E4.1.1",
        "E4.1.2",
        "E4.1.3"
      ],
      "problems": [
        "H4.1"
      ]
    },
    "problem": "<p>我们可以用如下方式给出\\(f(x)=x\\cot x\\)的Maclaurin展开式.\\[\\begin{aligned}f(x)&=ix\\frac{e^{ix}+e^{-ix}}{e^{ix}-e^{-ix}}=ix+\\frac{2ix}{e^{2ix}-1}\\\\&=ix+\\sum_{k=0}^{2\\ell}\\frac{B_k}{k!}(2ix)^k+o(x^{2\\ell})\\\\&=ix+B_0+2ixB_1+\\sum_{k=1}^{\\ell}\\frac{B_{2k}}{(2k)!}(2ix)^{2k}+o(x^{2\\ell})\\\\&=1+\\sum_{k=1}^{\\ell}(-1)^k\\frac{2^{2k}B_{2k}}{(2k)!}x^{2k}+o(x^{2\\ell}).\\end{aligned}\\]由此我们也可以给出\\(\\tan x\\)的Maclaurin展开式\\[\\begin{aligned}\\tan x&=\\frac{\\sin x}{\\cos x}=\\frac{\\sin x}{\\cos x}-\\frac{\\cos x}{\\sin x}+\\frac{\\cos x}{\\sin x}=\\cot x-2\\cot(2x)\\\\&=\\frac1x\\left(x\\cot x-2x\\cot(2x)\\right)\\\\&=\\sum_{k=1}^n(-1)^k(1-2^{2k})\\frac{2^{2k}B_{2k}}{(2k)!}x^{2k-1}+o(x^{2n-1}).\\end{aligned}\\]现设\\(f\\)在\\(x_0\\)处有\\(n\\)阶导数, 并且当\\(x\\to x_0\\)时\\[f'(x)=b_0+b_1(x-x_0)+\\cdots+b_{n-1}(x-x_0)^{n-1}+o((x-x_0)^{n-1}).\\]则我们有\\[b_0=f'(x_0),\\; b_1=(f')'(x_0)=f''(x_0),\\;\\ldots,\\; b_{n-1}=\\frac1{(n-1)!}f^{(n)}(x_0).\\]因此, \\(f\\)在\\(x_0\\)处有Taylor展开式\\[f(x)=f(x_0)+b_0(x-x_0)+\\frac{b_1}{2}(x-x_0)^2+\\cdots+\\frac{b_{n-1}}{n}(x-x_0)^n+o((x-x_0)^n).\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P4.1.2"
    ]
  },
  {
    "id": "E4.1.8",
    "kind": "ex",
    "section": "s4.1",
    "order": 170,
    "label": "例 4.1.8",
    "title": "arctan x 的展开",
    "source": "讲义 p.112–113",
    "sourcePages": [
      122,
      123
    ],
    "sourceFormat": "latex",
    "idea": [
      "先确定展开点与所需阶数，再写出 Taylor 主部；运算时只保留会影响目标阶数的项，并用 o 记号统一吸收更高阶余项。"
    ],
    "techniques": [
      "tech-taylor-main",
      "tech-oO"
    ],
    "links": {
      "uses": [
        "P4.1.2"
      ],
      "related": [
        "E4.1.1",
        "E4.1.2",
        "E4.1.3"
      ],
      "problems": [
        "H4.1"
      ]
    },
    "problem": "<p>设\\(f(x) = \\arctan x,\\) 则当\\(x \\to 0\\) 时我们有</p><p>\\[f'(x) =\\frac{1}{1 + x^{2}} = 1 -x^{2} + x^{4} + \\cdots + (-1)^{n}x^{2n} + o(x^{2n}),\\]</p><p>由此我们得到\\[\\begin{gathered}\\arctan x = x -\\frac{x^{3}}{3}+ \\frac{x^{5}}{5}+ \\cdots +\\\\(-1)^{n}\\frac{x^{2n+1}}{2n + 1} + o(x^{2n+1}).\\end{gathered}\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P4.1.2"
    ]
  },
  {
    "id": "P4.1.2",
    "kind": "prop",
    "section": "s4.1",
    "order": 20,
    "label": "命题 4.1.2",
    "title": "Taylor 多项式的最佳局部逼近",
    "source": "讲义 p.113",
    "sourcePages": [
      123
    ],
    "sourceFormat": "checked",
    "idea": [
      "先确定展开点与所需阶数，再写出 Taylor 主部；运算时只保留会影响目标阶数的项，并用 o 记号统一吸收更高阶余项。"
    ],
    "techniques": [
      "tech-taylor-main",
      "tech-oO"
    ],
    "links": {
      "prereq": [
        "T4.1.1"
      ],
      "related": [],
      "problems": [
        "E4.1.1",
        "E4.1.2",
        "E4.1.3",
        "E4.1.4",
        "E4.1.5",
        "H4.1"
      ]
    },
    "body": "<p>设函数\\(f\\) 在\\(x_{0}\\) 处有\\(n\\) 阶导数\\(, P_{n}(x_{0}; x)\\) 为其在\\(x_{0}\\) 处的\\(n\\) 次Taylor 多项式. 则对任</p><p>意次数不超过\\(n\\) 的多项式\\(Q_{n}(x),\\) 如果\\(Q_{n}(x) \\ne P_{n}(x_{0}; x),\\) 则必存在\\(\\delta > 0\\) 使得当\\(0 < |x -x_{0}| < \\delta\\)时成立\\[|f(x) -P_{n}(x_{0}; x)| < |f(x) -Q_{n}(x)| .\\]</p>",
    "proof": "<p>我们记\\[Q_n(x)=a_0+a_1(x-x_0)+\\frac{a_2}{2!}(x-x_0)^2+\\cdots+\\frac{a_n}{n!}(x-x_0)^n.\\]则由条件\\(Q_n(x)\\ne P_n(x_0;x)\\)可知存在\\(0\\leqslant k\\leqslant n\\)使得\\[a_0=f(x_0),\\ldots,a_{k-1}=f^{(k-1)}(x_0),\\; a_k\\ne f^{(k)}(x_0).\\]故由命题假设可知\\[f(x)-Q_n(x)=(f^{(k)}(x_0)-a_k)\\frac{(x-x_0)^k}{k!}+o((x-x_0)^k).\\]因此当\\(x\\to x_0\\)时\\[\\frac{|f(x)-P_n(x_0;x)|}{|f(x)-Q_n(x)|}=\\frac{o((x-x_0)^n)}{(x-x_0)^k[\\frac1{k!}(f^{(k)}(x_0)-a_k)+o(1)]}=o(1),\\]故命题结论成立.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T4.2.1",
    "kind": "thm",
    "section": "s4.2",
    "order": 10,
    "label": "定理 4.2.1",
    "title": "带 Lagrange 与 Cauchy 余项的 Taylor 公式",
    "source": "讲义 p.114",
    "sourcePages": [
      124
    ],
    "sourceFormat": "checked",
    "idea": [
      "把余项看成辅助函数端点差，选择 ψ(t) 后用 Cauchy 中值定理；估计误差时按区间和参数范围选择 Lagrange 或 Cauchy 余项。"
    ],
    "techniques": [
      "tech-taylor-remainder",
      "tech-cauchy-mvt"
    ],
    "links": {
      "prereq": [],
      "related": [
        "D4.2.1"
      ],
      "problems": [
        "E4.2.1",
        "E4.2.2",
        "E4.2.3",
        "E4.2.4",
        "H4.2"
      ]
    },
    "body": "<p>设\\(f\\in C^n([x_0,x])\\)且在\\((x_0,x)\\)上有\\(n+1\\)阶导数, 则\\(f\\)有如下的Taylor展开式:\\[f(x)=\\sum_{k=0}^n\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1},\\tag{4.2.1}\\]其中\\(\\xi\\in(x_0,x)\\).</p>",
    "proof": "<p>由定理条件以及Cauchy中值定理可知\\[\\begin{aligned}&\\frac{f(x)-\\sum_{k=0}^n\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k}{(x-x_0)^{n+1}}=\\frac{f'(\\xi_1)-\\sum_{k=0}^{n-1}\\frac{f^{(k+1)}(x_0)}{k!}(\\xi_1-x_0)^k}{(n+1)(\\xi_1-x_0)^n}\\\\&=\\frac{f''(\\xi_2)-\\sum_{k=0}^{n-2}\\frac{f^{(k+2)}(x_0)}{k!}(\\xi_2-x_0)^k}{(n+1)n(\\xi_2-x_0)^{n-1}}=\\cdots=\\frac{f^{(n)}(\\xi_n)-f^{(n)}(x_0)}{(n+1)!(\\xi_n-x_0)}\\\\&=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}.\\end{aligned}\\]其中\\(\\xi_1\\in(x_0,x)\\), \\(\\xi_k\\in(x_0,\\xi_{k-1})\\), \\(1<k\\leqslant n\\), \\(\\xi\\in(x_0,\\xi_n)\\). 定理得证.</p><p>我们称(4.2.1)式为\\(f\\)在\\(x_0\\)处的带Lagrange余项的\\(n\\)次Taylor展开式. 我们也可以用如下的方式证明上面的定理. 定义\\([x_0,x]\\)上的函数\\(\\varphi(t)\\)使得\\[\\varphi(t)=f(x)-\\sum_{k=0}^n\\frac{f^{(k)}(t)}{k!}(x-t)^k.\\]此函数有性质\\[\\varphi(x)=0,\\;\\varphi'(t)=-\\frac1{n!}f^{(n+1)}(t)(x-t)^n.\\]任意给定某一在\\([x_0,x]\\)上连续, 在\\((x_0,x)\\)上可微的函数\\(\\psi(t)\\). 假设\\(\\psi'(t)\\)在\\((x_0,x)\\)上处处非零, 则由Cauchy中值定理可知\\[\\frac{\\varphi(x)-\\varphi(x_0)}{\\psi(x)-\\psi(x_0)}=\\frac{\\varphi'(\\xi)}{\\psi'(\\xi)}=-\\frac1{n!}\\frac{f^{(n+1)}(\\xi)(x-\\xi)^n}{\\psi'(\\xi)}.\\]由此我们得到\\[f(x)=\\sum_{k=0}^n\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+\\frac{\\psi(x)-\\psi(x_0)}{n!\\psi'(\\xi)}f^{(n+1)}(\\xi)(x-\\xi)^n.\\]特别地, 如果取\\(\\psi(t)=(x-t)^{n+1}\\), 则我们得到带Lagrange余项的Taylor公式(4.2.1), 而如果取\\(\\psi(t)=x-t\\), 则我们得到如下带Cauchy余项的Taylor公式\\[f(x)=\\sum_{k=0}^n\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+\\frac{f^{(n+1)}(\\xi)}{n!}(x-x_0)(x-\\xi)^n,\\tag{4.2.2}\\]其中\\(\\xi\\in(x_0,x)\\).</p><p>注4.2.1. 如果\\(f\\in C^n([x,x_0])\\)且在\\((x,x_0)\\)上有\\(n+1\\)阶导数, 则\\(f\\)也有Taylor展开式(4.2.1)以及(4.2.2), 此时\\(\\xi\\in(x,x_0)\\).</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "E4.2.1",
    "kind": "ex",
    "section": "s4.2",
    "order": 100,
    "label": "例 4.2.1",
    "title": "指数与三角函数的 Taylor 级数",
    "source": "讲义 p.115",
    "sourcePages": [
      125
    ],
    "sourceFormat": "latex",
    "idea": [
      "把余项看成辅助函数端点差，选择 ψ(t) 后用 Cauchy 中值定理；估计误差时按区间和参数范围选择 Lagrange 或 Cauchy 余项。"
    ],
    "techniques": [
      "tech-taylor-remainder",
      "tech-cauchy-mvt"
    ],
    "links": {
      "uses": [
        "D4.2.1"
      ],
      "related": [
        "E4.2.1",
        "E4.2.2",
        "E4.2.3"
      ],
      "problems": [
        "H4.2"
      ]
    },
    "problem": "<p>我们有指数函数的Taylor 展开式</p><p>\\[e^{x} =\\sum ^{n}_{k=0}\\frac{x^{k}}{k!} +\\frac{e^{\\theta x}}{(n + 1)!}x^{n+1},0 < \\theta < 1.\\]由于对任意\\(x \\in \\mathbb{R}\\) 我们有\\(e^{\\theta x} \\leqslant e^{|x|},\\) 以及\\[\\lim _{n\\to \\infty }\\frac{|x|^{n+1}}{(n + 1)!} = 0,\\]因此指数函数有如下的幂级数展开式:\\[e^{x} =\\sum ^{\\infty }_{k=0}\\frac{x^{k}}{k!},x \\in \\mathbb{R}.\\]上述幂级数称为\\(e^{x}\\) 在\\(x_{0} = 0\\) 处的Taylor 级数. 类似的, 我们有\\[\\begin{gathered}\\sin x =\\sum ^{n}_{k=0}(-1)^{k}\\frac{x^{2k+1}}{(2k + 1)!} + (-1)^{n+1}\\frac{\\cos (\\theta _{1}x)}{(2n + 3)!}x^{2n+3}\\\\=\\sum ^{\\infty }_{k=0}(-1)^{k}\\frac{x^{2k+1}}{(2k + 1)!}.\\\\\\cos x =\\sum ^{n}_{k=0}(-1)^{k}\\frac{x^{2k}}{(2k)!} + (-1)^{n+1}\\frac{\\cos (\\theta _{2}x)}{(2n + 2)!}x^{2n+2}\\\\=\\sum ^{\\infty }_{k=0}(-1)^{k}\\frac{x^{2k}}{(2k)!}.\\end{gathered}\\]其中\\(0 < \\theta _{1}, \\theta _{2} < 1.\\)</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D4.2.1"
    ]
  },
  {
    "id": "E4.2.2",
    "kind": "ex",
    "section": "s4.2",
    "order": 110,
    "label": "例 4.2.2",
    "title": "对数函数的两种余项",
    "source": "讲义 p.115–116",
    "sourcePages": [
      125,
      126
    ],
    "sourceFormat": "latex",
    "idea": [
      "把余项看成辅助函数端点差，选择 ψ(t) 后用 Cauchy 中值定理；估计误差时按区间和参数范围选择 Lagrange 或 Cauchy 余项。"
    ],
    "techniques": [
      "tech-taylor-remainder",
      "tech-cauchy-mvt"
    ],
    "links": {
      "uses": [
        "D4.2.1"
      ],
      "related": [
        "E4.2.1",
        "E4.2.2",
        "E4.2.3"
      ],
      "problems": [
        "H4.2"
      ]
    },
    "problem": "<p>对数函数有如下的带Lagrange 余项和带Cauchy 余项的Taylor 展开式:</p><p>\\[\\begin{gathered}\\log (1 + x) =\\sum ^{n}_{k=1}(-1)^{k-1}\\frac{x^{k}}{k}+ (-1)^{n}\\frac{x^{n+1}}{(n + 1)(1 + \\theta _{1}x)^{n+1}}\\\\=\\sum ^{n}_{k=1}(-1)^{k-1}\\frac{x^{k}}{k}+ (-1)^{n}\\frac{(1 -\\theta _{2})^{n}x^{n+1}}{(1 + \\theta _{2}x)^{n+1}},\\end{gathered}\\]其中\\(0 < \\theta _{1}, \\theta _{2} < 1.\\) 由于当\\(|x| < 1\\) 时成立\\[|\\frac{(1 -\\theta _{2})^{n}x^{n+1}}{(1 + \\theta _{2}x)^{n+1}}| \\leqslant |\\frac{(1 -\\theta _{2})^{n}x^{n+1}}{(1 -\\theta _{2} |x|)^{n+1}}| \\leqslant |\\frac{x|^{n+1}}{1 -|x|} \\to 0 (n \\to \\infty ),\\]因此我们有\\[\\log (1 + x) =\\sum ^{\\infty }_{k=1}(-1)^{k-1}\\frac{x^{k}}{k},\\forall x \\in (-1, 1).\\]利用习题1.6(4) 的结论可知上式当\\(x = 1\\) 时也成立, 也即\\[\\log 2 =\\sum ^{\\infty }_{k=1}(-1)^{k-1}\\frac{1}{k}.\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D4.2.1"
    ]
  },
  {
    "id": "E4.2.3",
    "kind": "ex",
    "section": "s4.2",
    "order": 120,
    "label": "例 4.2.3",
    "title": "幂函数的 Taylor 展开",
    "source": "讲义 p.116",
    "sourcePages": [
      126
    ],
    "sourceFormat": "latex",
    "idea": [
      "把余项看成辅助函数端点差，选择 ψ(t) 后用 Cauchy 中值定理；估计误差时按区间和参数范围选择 Lagrange 或 Cauchy 余项。"
    ],
    "techniques": [
      "tech-taylor-remainder",
      "tech-cauchy-mvt"
    ],
    "links": {
      "uses": [
        "D4.2.1"
      ],
      "related": [
        "E4.2.1",
        "E4.2.2",
        "E4.2.3"
      ],
      "problems": [
        "H4.2"
      ]
    },
    "problem": "<p>我们有幂函数的带Lagrange 余项和带Cauchy 余项的Taylor 展开式:</p><p>\\[\\begin{gathered}(1 + x)^{\\alpha } =\\sum ^{n}_{k=0}((\\alpha k))x^{k} +(n + 1\\alpha )(x^{n+1}(1 +) \\theta _{1}x)^{\\alpha -n-1}\\\\=\\sum ^{n}_{k=0}\\alpha kx^{k} + (n + 1)n + 1\\alpha x^{n+1}(1 + \\theta _{2}x)^{\\alpha -n-1}(1 -\\theta _{2})^{n},\\end{gathered}\\]其中\\(x > -1, \\alpha \\ne 0, 0 < \\theta _{1}, \\theta _{2} < 1.\\) 利用Cauchy 余项的性质可知, 当\\(||x| < 1\\) 时我们有\\[|(n + 1)x^{n+1}(1 + \\theta _{2}x)^{\\alpha -n-1}(1 -\\theta _{2})^{n}\\]\\[(n + 1\\alpha )\\]\\[\\begin{gathered}\\leqslant |(n + 1)((n + 1\\alpha )||||)||||(\\frac{1 -\\theta _{2}}{1 + \\theta _{2}x})^{n}(1 + \\theta _{2}x)^{\\alpha -1} |x|^{n+1}\\\\\\alpha _{\\alpha -1} |_{n+1}\\\\(1 + \\theta _{2}x)x|\\to 0 (n \\to \\infty )\\\\n + 1\\end{gathered}\\]\\[\\leqslant |(n + 1)\\]可知\\[(1 + x)^{\\alpha } =\\sum ^{\\infty }_{k=0}(\\alpha k)x^{k},\\forall x \\in (-1, 1).\\]由后面我们要给出的关于无穷级数的收敛性判别法可知, 当\\(\\alpha > 0\\) 时上面的Taylor 展开式在\\([-1, 1]\\)上成立, 当\\(-1 < \\alpha < 0\\) 以及\\(\\alpha \\leqslant -1\\) 时上式分别只在\\((-1, 1]\\) 以及\\((-1, 1)\\) 上成立.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D4.2.1"
    ]
  },
  {
    "id": "D4.2.1",
    "kind": "def",
    "section": "s4.2",
    "order": 20,
    "label": "定义 4.2.1",
    "title": "Taylor 级数",
    "source": "讲义 p.116",
    "sourcePages": [
      126
    ],
    "sourceFormat": "latex",
    "idea": [
      "把余项看成辅助函数端点差，选择 ψ(t) 后用 Cauchy 中值定理；估计误差时按区间和参数范围选择 Lagrange 或 Cauchy 余项。"
    ],
    "techniques": [
      "tech-taylor-remainder",
      "tech-cauchy-mvt"
    ],
    "links": {
      "prereq": [
        "T4.2.1"
      ],
      "related": [],
      "problems": [
        "E4.2.1",
        "E4.2.2",
        "E4.2.3",
        "E4.2.4",
        "H4.2"
      ]
    },
    "body": "<p>如果函数\\(f\\) 在\\(x_{0}\\) 处有任意阶导数, 则幂级数</p><p>\\[\\sum ^{\\infty }_{n=0}\\frac{f^{(n)}(x_{0})}{n!}(x -x_{0})^{n}\\]称为\\(f\\) 在\\(x_{0}\\) 处的Taylor 级数.</p><p>一般地, Taylor 级数在\\(x_{0}\\) 附近并不一定收敛到\\(f(x)\\) 本身. 例如函数\\[(\\begin{gathered}e^{-^{x}12} ,x \\ne 0,\\\\f(x) =\\\\0,x = 0\\end{gathered}\\]在\\(x_{0} = 0\\) 处有任意阶导数, 但是其Taylor 级数的每一项都为零.</p><p>由带Lagrange 余项的Taylor 公式可知, 如果\\(f\\) 在\\((x_{0} -\\delta , x_{0} + \\delta )\\) 上有任意阶导数, 并且存在\\(M > 0\\) 使得\\(|f^{(n)}(x)| \\leqslant M\\) 对任意\\(x \\in (x_{0} -\\delta , x_{0} + \\delta )\\) 以及\\(n \\in \\mathbb{N}\\) 成立, 则我们有\\[\\begin{gathered}f(x) =\\sum ^{\\infty }_{n=0}\\frac{f^{(n)}(x_{0})}{n!}(x -x_{0})^{n},\\\\\\forall x \\in (x_{0} -\\delta , x_{0} + \\delta ).\\end{gathered}\\]</p>"
  },
  {
    "id": "E4.2.4",
    "kind": "ex",
    "section": "s4.2",
    "order": 130,
    "label": "例 4.2.4",
    "title": "Taylor 公式证明二阶中值等式",
    "source": "讲义 p.116–117",
    "sourcePages": [
      126,
      127
    ],
    "sourceFormat": "checked",
    "idea": [
      "把余项看成辅助函数端点差，选择 ψ(t) 后用 Cauchy 中值定理；估计误差时按区间和参数范围选择 Lagrange 或 Cauchy 余项。"
    ],
    "techniques": [
      "tech-taylor-remainder",
      "tech-cauchy-mvt"
    ],
    "links": {
      "uses": [
        "D4.2.1"
      ],
      "related": [
        "E4.2.1",
        "E4.2.2",
        "E4.2.3"
      ],
      "problems": [
        "H4.2"
      ]
    },
    "problem": "<p>在例3.4.2中我们对在\\([a,b]\\)上连续可微, 在\\((a,b)\\)上有2阶导数并且满足条件\\[f(a)=f(b)=0\\tag{4.2.3}\\]的函数\\(f\\)证明了对任意给定的\\(x\\in(a,b)\\), 存在\\(\\xi\\in(a,b)\\)使得\\[f(x)=\\frac12f''(\\xi)(x-a)(x-b).\\]我们也可以用带Lagrange余项的Taylor公式证明这一结论. 为此对任意给定的\\(x\\in(a,b)\\), 我们考虑\\(f\\)在\\(x\\)处的Taylor展开式\\[\\begin{gathered}0=f(a)=f(x)+f'(x)(a-x)+\\frac12f''(\\xi)(a-x)^2,\\; \\xi\\in(a,x),\\\\0=f(b)=f(x)+f'(x)(b-x)+\\frac12f''(\\eta)(b-x)^2,\\; \\eta\\in(x,b).\\end{gathered}\\]由此我们得到\\[\\begin{aligned}f(x)&=\\frac{(x-a)(x-b)}2\\left(\\frac{b-x}{b-a}f''(\\eta)+\\frac{x-a}{b-a}f''(\\xi)\\right)\\\\&=\\frac{(x-a)(x-b)}2f''(\\zeta).\\end{aligned}\\]上面我们用到了\\(f''(x)\\)的介值性质, 其中\\(\\zeta\\in[\\xi,\\eta]\\). 如果我们不假设条件(4.2.3)成立, 则上式可以修改为\\[f(x)-f(a)-\\frac{f(b)-f(a)}{b-a}(x-a)=\\frac{(x-a)(x-b)}2f''(\\zeta).\\]如果假设\\(|f''(x)|\\leqslant M,\\forall x\\in(a,b)\\), 则我们有\\[\\left|f(x)-f(a)-\\frac{f(b)-f(a)}{b-a}(x-a)\\right|\\leqslant\\frac18M(b-a)^2,\\;\\forall x\\in[a,b].\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D4.2.1"
    ],
    "star": true,
    "starWhy": "在两个端点分别展开并消去一阶导数，再用 Darboux 介值性合并两个中值点，技巧迁移价值很高。"
  },
  {
    "id": "H4.1",
    "kind": "hw",
    "section": "s4.1",
    "order": 500,
    "label": "作业 4.1（整组）",
    "title": "Peano 余项展开与极限",
    "source": "讲义 p.113–114 作业",
    "sourcePages": [
      123,
      124
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>试给出以下函数\\(f(x)\\) 的五次Maclaurin 展开式:\\[(1) f(x) = e^{2x-x^{2}};(2) f(x) =\\frac{1}{\\sqrt {1 -x^{2}}} .\\]</p></li><li><p>计算下列极限：\\[\\begin{gathered}(1) \\lim _{x\\to 0}\\frac{e^{\\alpha x} -e^{\\beta x}}{\\sin \\alpha x -\\sin \\beta x},\\\\\\alpha \\ne \\beta ;(2) \\lim _{x\\to 0}\\frac{a^{x} + a^{-x} -2}{x^{2}}, a > 0.\\end{gathered}\\]</p></li><li><p>设函数\\(f\\) 在点\\(x_{0}\\) 附近可以表示为\\[f(x) =\\sum ^{n}_{k=0}a_{k} (x -x_{0})^{k} + o ((x -x_{0})^{n}) ,\\]</p><p>问是否必定有\\[a_{k} = \\frac{f^{(k)} (x_{0})}{k!},k = 0, 1, \\cdots , n.\\]</p></li><li><p>设\\(\\alpha > -1.\\) 试计算极限\\[\\begin{gathered}\\lim _{n\\to \\infty } (1 +\\frac{1}{n^{\\alpha +2}}) (1 +\\\\\\frac{2}{n^{\\alpha +2}})\\cdots [1 +\\frac{n}{n^{\\alpha +2}}] ^{n^{\\alpha }}.\\end{gathered}\\]</p></li><li><p>试给出定理3.5.4 的证明.</p></li></ol>",
    "idea": [
      "先确定展开点与所需阶数，再写出 Taylor 主部；运算时只保留会影响目标阶数的项，并用 o 记号统一吸收更高阶余项。"
    ],
    "techniques": [
      "tech-taylor-main",
      "tech-oO"
    ],
    "uses": [],
    "links": {
      "uses": [
        "T4.1.1",
        "P4.1.2"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H4.2",
    "kind": "hw",
    "section": "s4.2",
    "order": 500,
    "label": "作业 4.2（整组）",
    "title": "Lagrange/Cauchy 余项与中值问题",
    "source": "讲义 p.117–120 作业",
    "sourcePages": [
      127,
      128,
      129,
      130
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>将多项式\\(1 + 2x + 3x^{2} + 4x^{3} + 5x^{4}\\) 按\\(x + 1\\) 的幂展开.</p></li><li><p>按指定的次数写出函数\\(f\\) 在指定点\\(x_{0}\\) 处的Taylor 多项式:</p><p>\\((1) f(x) = e^{x}, x_{0} = 1,\\) 写到\\(n\\) 次;</p><p>\\((2) f(x) = \\log x, x_{0} = 2,\\) 写到\\(n\\) 次;</p><p>\\((3) f(x) =\\frac{x}{1+x^{2}} , x_{0} = 0,\\) 写到\\(2n + 1\\) 次.</p></li><li><p>设函数\\(f\\) 和\\(g\\) 在\\((-1, 1)\\) 上有任意阶导数, 并且\\[|f^{(n)}(x) -g^{(n)}(x)| \\leqslant n!|x|,|x| < 1, n = 0, 1, 2, \\cdots .\\]</p><p>求证\\(: f = g.\\)</p></li><li><p>试证明, 当\\(x > 0\\) 时对任何\\(n \\in \\mathbb{N}^{∗}\\)成立不等式\\[\\begin{gathered}x -\\frac{x^{2}}{2}+ \\frac{x^{3}}{3}-\\cdots -\\frac{x^{2n}}{2n}< \\log (1 +\\\\x) < x -\\frac{x^{2}}{2}+ \\frac{x^{3}}{3}-\\cdots +\\frac{x^{2n-1}}{2n -1}.\\end{gathered}\\]</p></li><li><p>设函数\\(f\\) 在点\\(x_{0}\\) 处有\\(n + 1\\) 阶导数, 且\\(f^{(n+1)}(x_{0}) = 0.\\) 将\\(f\\) 在\\(x_{0}\\) 处按如下Taylor 公式展</p><p>开:\\[\\begin{gathered}f (x_{0} + h) = f (x_{0}) + f' (x_{0}) h + \\cdots +\\\\\\frac{h^{n}}{n!}f^{(n)} (x_{0} + \\theta _{n}h) ,\\end{gathered}\\]</p><p>其中\\(\\theta _{n} \\in (0, 1).\\) 试证明\\[\\lim _{h\\to 0}\\theta _{n} =\\frac{1}{n + 1}.\\]</p></li><li><p>设\\(f\\) 在区间\\([a, b]\\) 上有二阶导数, 且\\(f'(a) = f'(b) = 0.\\) 求证: 存在\\(c \\in (a, b),\\) 使得\\[|f''(c)| \\geqslant \\frac{4}{(b -a)^{2}} |f(b) -f(a)|.\\]</p></li><li><p>设\\(f(x)\\) 在\\((x_{0} -\\delta , x_{0} + \\delta )\\) 上有\\(n\\) 阶导数\\(, f^{(n)}\\) 在\\(x_{0}\\) 处连续,\\[\\begin{gathered}f'' (x_{0}) = f''' (x_{0}) = \\cdots = f^{(n-1)} (x_{0}) = 0,\\\\f^{(n)} (x_{0}) \\ne 0,\\end{gathered}\\]</p><p>并且当\\(0 < |h| < \\delta\\) 时\\[f (x_{0} + h) -f (x_{0}) = hf' (x_{0} + h\\theta (h)) ,0 < \\theta < 1.\\]</p><p>试证明\\[\\lim _{h\\to 0}\\theta (h) =\\frac{1}{n^{1/(n-1)}} .\\]</p></li><li><p>设\\(P_{n}(x) = 1 +\\frac{x}{1!} +\\frac{x^{2}}{2!} + \\cdots +\\frac{x^{n}}{n!}, n \\in \\mathbb{N}.\\)</p><p>(1) 证明: 当\\(n\\) 为偶数时\\(, P_{n}(x) > 0;\\)</p><p>(2) 证明: 当\\(n\\) 为奇数时\\(, P_{n}(x)\\) 有唯一的实零点;</p><p>(3) 记\\(P_{2n+1}(x)\\) 的实零点为\\(x_{n},\\) 求证: 数列\\(\\{x_{n}\\}\\) 严格递减地趋于\\(-\\infty .\\)</p></li><li><p>设函数\\(f(x)\\) 在\\(\\mathbb{R}\\) 上二阶可导. 令\\[M_{k} = \\sup _{x\\in \\mathbb{R}}|f^{(k)}(x)| < +\\infty ,k = 0, 1, 2.\\]</p><p>试证明\\[M_{1}^{2} \\leqslant 2M_{0}M_{2}.\\]</p></li><li><p>关于函数列以及函数项级数的补充习题. 首先我们给出几个定义:</p><p>(i) 我们称定义在\\(D \\subset \\mathbb{R}\\) 上的函数列\\(\\{f_{n}(x)\\}\\) 在\\(D\\) 上逐点收敛到函数\\(f : D \\to \\mathbb{R},\\) 如果\\[\\lim _{n\\to \\infty }f_{n}(x) = f(x),\\forall x \\in D.\\]</p><p>(ii) 我们称定义在\\(D \\subset \\mathbb{R}\\) 上的函数列\\(\\{f_{n}(x)\\}\\) 在\\(D\\) 上一致收敛到函数\\(f : D \\to \\mathbb{R},\\) 如果对任</p><p>意给定的\\(\\varepsilon > 0,\\) 存在\\(N \\in \\mathbb{N},\\) 使得当\\(n > N\\) 时成立\\[|f_{n}(x) -f(x)| < \\varepsilon ,\\forall x \\in D.\\]</p><p>(iii) 我们称定义在\\(D \\subset \\mathbb{R}\\) 上的函数项级数\\(\\sum ^{\\infty }_{n=1} a_{n}(x)\\) 在\\(D\\) 上逐点(一致) 收敛到定义在\\(D\\)</p><p>上的函数\\(S(x),\\) 如果它的部分和\\[S_{n}(x) =\\sum ^{n}_{k=1}a_{k}(x),n \\in \\mathbb{N}\\]</p><p>构成的函数列\\(\\{S_{n}(x)\\}\\) 在\\(D\\) 上逐点(一致) 收敛到函数\\(S(x).\\) 此时称\\(S(x)\\) 为上述函数项</p><p>级数的和函数, 记为\\[S(x) =\\sum ^{\\infty }_{n=1}a_{n}(x).\\]</p><p>基于以上定义, 让我们来完成如下习题, 其中的函数列的定义域为\\(D \\subset \\mathbb{R}.\\)</p><p>(a) 试证明Cauchy 收敛准则: 函数列\\(\\{f_{n}(x)\\}\\) 在\\(D\\) 上一致收敛的充要条件是对任意给定的</p><p>\\(\\varepsilon > 0,\\) 存在\\(N \\in \\mathbb{N},\\) 使得当\\(n > N\\) 时成立不等式\\[|f_{n+p}(x) -f_{n}(x)| < \\varepsilon ,\\forall x \\in D, \\forall p \\in \\mathbb{N}.\\]</p><p>(b) 假设函数列\\(\\{F_{n}(x)\\}\\) 在\\(D\\) 上一致收敛到函数\\(F(x),\\) 并且对\\(D\\) 的某一极限点\\(x_{0}\\) 以及对任</p><p>意给定的\\(n \\in \\mathbb{N}\\) 存在极限\\[\\lim _{D\\ni x\\to x_{0}}F_{n}(x) = G_{n},\\]</p><p>试证明数列\\(\\{G_{n}\\}\\) 收敛, 并且由如下极限过程给出的图表可交换:\\[F_{n}(x)^{x\\to x^{0}}G_{n}\\]\\[{}_{n\\to \\infty n\\to \\infty }\\]</p><p>一致收敛\\[F(x)_{x\\to x_{0}}/ G\\]</p><p>也即成立关系\\[\\begin{gathered}\\lim _{x\\to x_{0}}[\\lim _{n\\to \\infty }F_{n}(x)]=\\\\\\lim _{n\\to \\infty }(\\lim _{x\\to x_{0}}F_{n}(x))= G.\\end{gathered}\\]</p><p>(c) 设函数列\\(\\{f_{n}(x)\\}\\) 在\\(D \\subset \\mathbb{R}\\) 上一致收敛到\\(f : D \\to \\mathbb{R},\\) 并且对任意\\(n \\in \\mathbb{N}\\) 有\\(f_{n} \\in C(D),\\)</p><p>试证明\\(f \\in C(D).\\)</p><p>(d) 设\\(\\sum ^{\\infty }_{n=1} M_{n}\\) 为一收敛的正项级数, 而定义在\\(D\\) 上的函数项级数\\(\\sum ^{\\infty }_{n=1} a_{n}(x)\\) 满足条件\\[|a_{n}(x)| \\leqslant M_{n},\\forall n \\in \\mathbb{N}.\\]</p><p>试证明\\(\\sum ^{\\infty }_{n=1} a_{n}(x)\\) 在\\(D\\) 上一致收敛.</p><p>(e) 设定义在\\(D = [a, b]\\) 上的函数列\\(\\{f_{n}(x)\\}\\) 满足条件</p><p>1) 对任意\\(n \\geqslant 1, f_{n}(x)\\) 在\\([a, b]\\) 上可微, 且存在\\(x_{0} \\in [a, b]\\) 使得\\(\\{f_{n}(x_{0})\\}\\) 收敛.</p><p>2) 函数列\\(\\{f_{n}'(x)\\}\\) 在\\([a, b]\\) 上一致收敛到定义在\\([a, b]\\) 上的某一函数\\(g(x).\\)</p><p>试证明\\(\\{f_{n}(x)\\}\\) 在\\([a, b]\\) 上一致收敛到某一可微函数\\(f(x),\\) 并且\\(f'(x) = g(x).\\)</p><p>(f) 设定义在集合\\(D\\) 上的函数项级数\\(\\sum ^{\\infty }_{n=1} a_{n}(x)b_{n}(x)\\) 满足条件</p><p>(1) 函数列\\(\\{b_{n}(x)\\}\\) 对每一固定的\\(x \\in D\\) 单调且在\\(D\\) 上一致趋于零\\(, \\sum ^{\\infty }_{n=1} a_{n}(x)\\) 的部分</p><p>和构成的函数列在\\(D\\) 上一致有界; 或者</p><p>(2) 函数列\\(\\{b_{n}(x)\\}\\) 对每一固定的\\(x \\in D\\) 单调且在\\(D\\) 上一致有界\\(, \\sum ^{\\infty }_{n=1} a_{n}(x)\\) 在\\(D\\) 上</p><p>一致收敛.</p><p>试证明\\(\\sum ^{\\infty }_{n=1} a_{n}(x)b_{n}(x)\\) 在\\(D\\) 上一致收敛. 这一结论称为关于函数项级数一致收敛性的</p><p>Dirichlet 和Abel 判别法.</p></li><li><p>对于幂级数\\(\\sum ^{\\infty }_{n=0} a_{n}(x -x_{0})^{n}\\) 我们定义其收敛半径\\[R =\\frac{1}{\\lim \\sqrt {|a_{n}|}^{n}}_{n\\to \\infty }.\\]</p><p>假设\\(R > 0,\\)</p><p>(a) 试证明此幂级数在\\(D = (x_{0} -R, x_{0} + R)\\) 上逐点收敛, 并且在\\((x_{0} -R, x_{0} + R)\\) 的任一闭</p><p>子区间\\([a, b]\\) 上一致收敛.</p><p>(b) 记\\(f(x)\\) 为上述幂级数在\\(D\\) 上的和函数, 试证明\\(f \\in C^{\\infty }(D),\\) 并且\\[\\begin{gathered}f^{(k)}(x) =_{n}\\sum ^{\\infty }_{=k}n((n -1) \\cdots ) (n -k + 1)a_{n}(x -x_{0})^{n-k+1}\\\\=\\sum ^{\\infty }_{n=0}k!n +k ka_{n+k}(x -x_{0})^{n}.\\end{gathered}\\]</p><p>(c) 假设上述幂级数在\\(x_{1} = x_{0} -R (\\)或者\\(x_{2} = x_{0} + R)\\) 处收敛, 试利用10 (c, f) 的结论证明</p><p>它在\\([x_{1}, x_{0}] (\\)或者\\([x_{0}, x])\\) 上一致收敛, 并且</p><p>\\(\\lim _{x\\to x^{+}1}f(x) =^{2}\\sum ^{\\infty }_{n=0}(-1)^{n}a_{n}R^{n}[\\)或者\\(\\lim _{x\\to x^{-}2}f(x) =\\sum ^{\\infty }_{n=0}a_{n}R^{n}].\\)</p></li></ol>",
    "idea": [
      "把余项看成辅助函数端点差，选择 ψ(t) 后用 Cauchy 中值定理；估计误差时按区间和参数范围选择 Lagrange 或 Cauchy 余项。"
    ],
    "techniques": [
      "tech-taylor-remainder",
      "tech-cauchy-mvt"
    ],
    "uses": [],
    "links": {
      "uses": [
        "T4.2.1",
        "D4.2.1"
      ],
      "related": [],
      "problems": []
    }
  }
]);
