/* 教材第 6 章：LaTeX 结构化正文；人工原页校订见独立覆盖层。 */
SF.node([
  {
    "id": "D6.1.1",
    "kind": "def",
    "section": "s6.1",
    "order": 10,
    "label": "定义 6.1.1",
    "title": "Riemann 积分与 Riemann 和",
    "source": "讲义 p.133–134",
    "sourcePages": [
      143,
      144
    ],
    "sourceFormat": "checked",
    "idea": [
      "把积分定义翻译为对分割细度的统一控制；计算数列和时先抽出 Δxᵢ，再识别标记点函数与积分区间。"
    ],
    "techniques": [
      "tech-riemann-sum",
      "tech-eps-delta"
    ],
    "links": {
      "prereq": [],
      "related": [
        "T6.1.1"
      ],
      "problems": [
        "E6.1.1",
        "E6.1.2",
        "E6.1.3",
        "E6.1.4",
        "H6.1"
      ]
    },
    "body": "<p>设\\(f\\)是定义在\\([a,b]\\)上的函数, 如果存在实数\\(I\\), 使得对任意给定的\\(\\varepsilon>0\\), 存在\\(\\delta>0\\), 只要\\([a,b]\\)的带标记点的分割\\[P:a=x_0<x_1<\\cdots<x_n=b,\\;\\xi_i\\in[x_{i-1},x_i],\\; i=1,\\ldots,n\\tag{6.1.1}\\]满足条件\\(\\lVert P\\rVert=\\max_{1\\leqslant i\\leqslant n}|x_i-x_{i-1}|<\\delta\\), 就有\\[\\left|\\sum_{i=1}^nf(\\xi_i)(x_i-x_{i-1})-I\\right|<\\varepsilon,\\tag{6.1.2}\\]则称\\(f\\)在\\([a,b]\\)上(Riemann)可积, 并且称\\(I\\)为\\(f\\)在\\([a,b]\\)上的(Riemann)积分, 记为\\[I=\\int_a^bf(x)\\,dx.\\tag{6.1.3}\\]我们往往将\\([a,b]\\)的一个带有标记点的分割(6.1.1)记为\\((P,\\xi)\\), 其中\\(\\xi=\\{\\xi_1,\\ldots,\\xi_n\\}\\), 也将(6.1.2)式中的\\(x_i-x_{i-1}\\)记为\\(\\Delta x_i\\). 我们称\\(S(P,\\xi)=\\sum_{i=1}^nf(\\xi_i)\\Delta x_i\\)为\\(f\\)在\\([a,b]\\)上相应于带标记点的分割\\((P,\\xi)\\)的Riemann和.</p><p>在积分记号(6.1.3)中, \\(a,b\\)分别称为积分的下限和上限, \\(f\\)称为被积函数, \\(f(x)\\,dx\\)称为积分表达式, 其中的变量\\(x\\)可以用任一其它字母来代替, 例如我们可以将\\(\\int_a^bf(x)\\,dx\\)表示为\\(\\int_a^bf(y)\\,dy,\\int_a^bf(t)\\,dt\\)等.</p>"
  },
  {
    "id": "E6.1.1",
    "kind": "ex",
    "section": "s6.1",
    "order": 100,
    "label": "例 6.1.1",
    "title": "由 Riemann 和计算 x 的积分",
    "source": "讲义 p.134",
    "sourcePages": [
      144
    ],
    "sourceFormat": "latex",
    "idea": [
      "把积分定义翻译为对分割细度的统一控制；计算数列和时先抽出 Δxᵢ，再识别标记点函数与积分区间。"
    ],
    "techniques": [
      "tech-riemann-sum",
      "tech-eps-delta"
    ],
    "links": {
      "uses": [
        "T6.1.1"
      ],
      "related": [
        "E6.1.1",
        "E6.1.2",
        "E6.1.3"
      ],
      "problems": [
        "H6.1"
      ]
    },
    "problem": "<p>根据积分的定义我们显然有\\(\\int _{a}^{b} 1 dx = b -a.\\) 下面我们来看函数\\(f(x) = x\\) 的积分\\(\\int _{a}^{b} x dx.\\)</p><p>对应于分割\\((P, \\xi ),\\) 函数\\(f\\) 有Riemann 和\\[S(P, \\xi ) =\\sum ^{n}_{i=1}\\xi _{i}\\Delta x_{i}.\\]如果选取\\(\\xi _{i} =\\frac{x_{i}-1+x_{i}}{2},\\) 则有\\[\\begin{gathered}S(P, \\xi ) = \\frac{1}{2}\\sum ^{n}_{i=1}(x_{i} -x_{i-1})(x_{i-1} + x_{i}) =\\\\\\frac{1}{2}(b^{2} -a^{2}).\\end{gathered}\\]而对任意取定的标记点\\(\\eta _{i} \\in [x_{i-1}, x_{i}], i = 1, \\cdots , n\\) 我们有\\[\\begin{gathered}|S(P, \\eta ) -\\frac{1}{2}(b^{2} -a^{2})| \\leqslant \\sum ^{n}_{i=1}|\\eta _{i} -\\frac{x_{i-1} + x_{i}}{2}| \\Delta x_{i}\\\\\\leqslant \\lVert P\\rVert \\sum ^{n}_{i=1}\\Delta x_{i} = (b -a)\\lVert P\\rVert .\\end{gathered}\\]上式当\\(\\lVert P\\rVert \\to 0\\) 时趋于零, 故\\[\\int _{a}^{b}x dx = \\frac{1}{2}(b^{2} -a^{2}).\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T6.1.1"
    ],
    "star": true,
    "starWhy": "特殊标记点给出望远镜和，再用任意标记点与特殊和的距离估计回到积分定义。"
  },
  {
    "id": "E6.1.2",
    "kind": "ex",
    "section": "s6.1",
    "order": 110,
    "label": "例 6.1.2",
    "title": "Dirichlet 函数不可积",
    "source": "讲义 p.134–135",
    "sourcePages": [
      144,
      145
    ],
    "sourceFormat": "checked",
    "idea": [
      "把积分定义翻译为对分割细度的统一控制；计算数列和时先抽出 Δxᵢ，再识别标记点函数与积分区间。"
    ],
    "techniques": [
      "tech-riemann-sum",
      "tech-eps-delta"
    ],
    "links": {
      "uses": [
        "T6.1.1"
      ],
      "related": [
        "E6.1.1",
        "E6.1.2",
        "E6.1.3"
      ],
      "problems": [
        "H6.1"
      ]
    },
    "problem": "<p>根据上述定义易知, Dirichlet函数\\[D(x)=\\begin{cases}1,&x\\in\\mathbb Q,\\\\0,&x\\in\\mathbb R\\setminus\\mathbb Q\\end{cases}\\]在任意区间\\([a,b]\\)上不可积.</p><p>后面我们将证明\\([a,b]\\)上的任一连续函数或单调有界函数都是Riemann可积的. 更一般地, 我们有Lebesgue判别法: 定义在\\([a,b]\\)上的有界函数\\(f\\)在\\([a,b]\\)上可积的充要条件是\\(f\\)在\\([a,b]\\)上几乎处处连续.</p><p>记\\([a,b]\\)上的可积函数全体构成的集合为\\(\\mathcal R([a,b])\\). 用后面我们要讲的可积性判别法可知, 如果\\(f,g\\in\\mathcal R([a,b])\\), 则</p><p>(1) \\(\\alpha f+\\beta g\\in\\mathcal R([a,b])\\), \\(\\forall\\alpha,\\beta\\in\\mathbb R\\).</p><p>(2) \\(|f|\\in\\mathcal R([a,b])\\).</p><p>(3) 如果\\([c,d]\\subset[a,b]\\), 则\\(f|_{[c,d]}\\in\\mathcal R([c,d])\\).</p><p>(4) \\(f\\cdot g\\in\\mathcal R([a,b])\\).</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T6.1.1"
    ]
  },
  {
    "id": "T6.1.1",
    "kind": "thm",
    "section": "s6.1",
    "order": 20,
    "label": "定理 6.1.1（Newton-Leibniz 公式）",
    "title": "Newton–Leibniz 公式",
    "source": "讲义 p.135",
    "sourcePages": [
      145
    ],
    "sourceFormat": "checked",
    "idea": [
      "把积分定义翻译为对分割细度的统一控制；计算数列和时先抽出 Δxᵢ，再识别标记点函数与积分区间。"
    ],
    "techniques": [
      "tech-riemann-sum",
      "tech-eps-delta"
    ],
    "links": {
      "prereq": [
        "D6.1.1"
      ],
      "related": [],
      "problems": [
        "E6.1.1",
        "E6.1.2",
        "E6.1.3",
        "E6.1.4",
        "H6.1"
      ]
    },
    "body": "<p>设\\(f \\in R([a, b]), F \\in C([a, b])\\) 在\\((a, b)\\) 上可微且</p><p>\\[F'(x) = f(x),\\forall x \\in (a, b),\\]则我们有\\[\\int _{a}^{b}f(x) dx = F(b) -F(a).\\]</p>",
    "proof": "<p>对\\([a,b]\\)的任意分割\\[P:a=x_0<x_1<\\cdots<x_n=b,\\]利用Lagrange中值定理我们得到\\[F(b)-F(a)=\\sum_{i=1}^n(F(x_i)-F(x_{i-1}))=\\sum_{i=1}^nF'(\\xi_i)\\Delta x_i=\\sum_{i=1}^nf(\\xi_i)\\Delta x_i,\\]其中\\(\\xi_i\\in(x_{i-1},x_i)\\). 当\\(\\lVert P\\rVert\\to0\\)时上式右端有极限\\(\\int_a^bf(x)\\,dx\\), 因此定理得证.</p><p>我们往往记\\[F(x)\\big|_a^b:=F(b)-F(a).\\]</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "E6.1.3",
    "kind": "ex",
    "section": "s6.1",
    "order": 120,
    "label": "例 6.1.3",
    "title": "Newton–Leibniz 公式直接计算",
    "source": "讲义 p.135",
    "sourcePages": [
      145
    ],
    "sourceFormat": "latex",
    "idea": [
      "把积分定义翻译为对分割细度的统一控制；计算数列和时先抽出 Δxᵢ，再识别标记点函数与积分区间。"
    ],
    "techniques": [
      "tech-riemann-sum",
      "tech-eps-delta"
    ],
    "links": {
      "uses": [
        "T6.1.1"
      ],
      "related": [
        "E6.1.1",
        "E6.1.2",
        "E6.1.3"
      ],
      "problems": [
        "H6.1"
      ]
    },
    "problem": "<p>例\\(6.1.3.|\\)</p><p>\\[\\begin{gathered}\\int _{a}^{b}x dx = \\frac{1}{2}x^{2b}_{a}= \\frac{1}{2}(b^{2} -a^{2}).\\\\\\int _{a}^{b}e^{x} dx = e^{x}|^{b}_{a} = e^{b} -e^{a}.\\end{gathered}\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T6.1.1"
    ]
  },
  {
    "id": "E6.1.4",
    "kind": "ex",
    "section": "s6.1",
    "order": 130,
    "label": "例 6.1.4",
    "title": "把数列和识别为 Riemann 和",
    "source": "讲义 p.135",
    "sourcePages": [
      145
    ],
    "sourceFormat": "latex",
    "idea": [
      "把积分定义翻译为对分割细度的统一控制；计算数列和时先抽出 Δxᵢ，再识别标记点函数与积分区间。"
    ],
    "techniques": [
      "tech-riemann-sum",
      "tech-eps-delta"
    ],
    "links": {
      "uses": [
        "T6.1.1"
      ],
      "related": [
        "E6.1.1",
        "E6.1.2",
        "E6.1.3"
      ],
      "problems": [
        "H6.1"
      ]
    },
    "problem": "<p>我们有如下的极限:</p><p>\\[\\begin{gathered}\\lim _{n\\to \\infty }\\int (\\frac{1}{n + 1} + \\cdots +\\frac{1}{n + n})= \\lim _{n\\to \\infty }(\\frac{\\frac{1}{n}}{1 +\\frac{1}{n}}+ \\cdots +\\frac{\\frac{1}{n}}{1 +\\frac{n}{n}})\\\\=_{0}^{1}\\frac{1}{1 + x} dx = \\log (1 + x)|^{1}_{0} = \\log 2.\\end{gathered}\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T6.1.1"
    ],
    "star": true,
    "starWhy": "从离散和抽取 1/n 并识别 Riemann 和，是积分定义连接数列极限的标准模型。"
  },
  {
    "id": "T6.2.1",
    "kind": "thm",
    "section": "s6.2",
    "order": 10,
    "label": "定理 6.2.1",
    "title": "可积函数必有界",
    "source": "讲义 p.136",
    "sourcePages": [
      146
    ],
    "sourceFormat": "latex",
    "idea": [
      "先比较被积函数或使用 Riemann 和，再取极限；中值定理把积分转为某点函数值，估计时要同步处理区间长度。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-intermediate-value"
    ],
    "links": {
      "prereq": [],
      "related": [
        "T6.2.2"
      ],
      "problems": [
        "E6.2.1",
        "E6.2.2",
        "H6.2"
      ]
    },
    "body": "<p>设\\(f \\in R([a, b]),\\) 则\\(f\\) 在\\([a, b]\\) 上有界.</p>",
    "proof": "<p>取\\(\\varepsilon = 1,\\) 则存在\\([a, b]\\) 的分割\\[P : a = x_{0} < x_{1} < \\cdots < x_{n} = b\\]使得对其上的任意标记点\\(\\xi _{i} \\in [x_{i-}, x]\\) 成立不等式\\[{}^{1}|\\sum ^{n}_{i=1}{}^{i}f(\\xi _{i})\\Delta x_{i} -I| < \\varepsilon = 1,\\]其中\\(I =\\int _{a}^{b} f(x) dx.\\) 由\\(\\xi _{i}\\) 的任意性可知\\(f\\) 在\\([x_{i-1}, x_{i}]\\) 上必有界, 因此它在\\([a, b]\\) 上也有界. 定理证毕.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T6.2.2",
    "kind": "thm",
    "section": "s6.2",
    "order": 20,
    "label": "定理 6.2.2",
    "title": "积分的线性",
    "source": "讲义 p.136–137",
    "sourcePages": [
      146,
      147
    ],
    "sourceFormat": "latex",
    "idea": [
      "先比较被积函数或使用 Riemann 和，再取极限；中值定理把积分转为某点函数值，估计时要同步处理区间长度。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-intermediate-value"
    ],
    "links": {
      "prereq": [
        "T6.2.1"
      ],
      "related": [
        "T6.2.3"
      ],
      "problems": [
        "E6.2.1",
        "E6.2.2",
        "H6.2"
      ]
    },
    "body": "<p>设\\(f, g \\in R([a, b]),\\) 则对任意\\(\\alpha , \\beta \\in \\mathbb{R}\\) 我们有\\(\\alpha f + \\beta g \\in R([a, b]),\\) 并且</p><p>\\[\\begin{gathered}\\int _{a}^{b}(\\alpha f(x) + \\beta g(x)) dx = \\alpha \\int _{a}^{b}f(x) dx +\\\\\\beta \\int _{a}^{b}g(x) dx.\\end{gathered}\\]</p>",
    "proof": "<p>因对\\([a, b]\\) 的任一带标记点的分割\\((P, \\xi )\\) 我们有\\[\\begin{gathered}\\sum ^{n}_{i=1}(\\alpha f(\\xi _{i}) + \\beta g(\\xi _{i}))\\Delta x_{i} =\\\\\\alpha \\sum ^{n}_{i=1}f(\\xi _{i})\\Delta x_{i} +\\\\\\beta \\sum ^{n}_{i=1}g(\\xi _{i})\\Delta x_{i},\\end{gathered}\\]由定理条件可知当\\(\\lVert P\\rVert \\to 0\\) 时上式右端趋于\\[\\alpha \\int _{a}^{b}f(x) dx + \\beta \\int _{a}^{b}g(x) dx,\\]由此即知定理成立.</p><p>由上述定理可知映射\\[\\int _{a}^{b}\\cdot dx: R([a, b]) \\to \\mathbb{R}\\]为一线性算子(通常称之为泛函).</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T6.2.3",
    "kind": "thm",
    "section": "s6.2",
    "order": 30,
    "label": "定理 6.2.3",
    "title": "积分对区间的可加性",
    "source": "讲义 p.137",
    "sourcePages": [
      147
    ],
    "sourceFormat": "latex",
    "idea": [
      "先比较被积函数或使用 Riemann 和，再取极限；中值定理把积分转为某点函数值，估计时要同步处理区间长度。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-intermediate-value"
    ],
    "links": {
      "prereq": [
        "T6.2.2"
      ],
      "related": [
        "D6.2.1"
      ],
      "problems": [
        "E6.2.1",
        "E6.2.2",
        "H6.2"
      ]
    },
    "body": "<p>设\\(f \\in R([a, b]), c \\in (a, b).\\) 则\\(f|_{[a,c]} \\in R([a, c]), f|_{[c,b]} \\in R([c, b]),\\) 并且</p><p>\\[\\int _{a}^{b}f(x) dx =\\int _{a}^{c}f(x) dx +\\int _{c}^{b}f(x) dx.\\tag{6.2.1}\\]</p>",
    "proof": "<p>函数\\(f\\) 在\\([a, c]\\) 以及\\([c, b]\\) 上的可积性我们留到以后再来证明, 我们只证明等式(6.2.1). 考虑\\([a, b]\\) 的分割\\((P, \\xi )\\) 使得\\(c\\) 是一个分割点. 由此分割我们分别得到\\([a, c]\\) 以及\\([c, b]\\) 的分割\\((P_{1}, \\zeta ),\\)\\((P_{2}, \\eta ),\\) 它们具有性质\\(P = P_{1} \\cup P_{2}, \\xi = \\zeta \\cup \\eta ,\\) 并且当\\(\\lVert P\\rVert \\to 0\\) 时我们有\\(\\lVert P_{1}\\rVert , \\lVert P_{2}\\rVert \\to 0.\\) 因此我们有\\[\\begin{gathered}\\lim _{\\lVert P\\rVert \\to 0}\\sum ^{N(P)}_{i=1}f(\\xi _{i})\\Delta x_{i} =\\int ^{\\lVert P_{1}\\rVert \\to 0}\\lim \\sum ^{N(P_{1})}_{i=1}f(\\int ^{i}\\zeta )\\Delta x_{i} +\\lim _{\\lVert P_{2}\\rVert \\to 0}\\sum ^{N(P_{2})}_{i=1}f(\\eta _{i})\\Delta x_{i+N(P_{1})}\\\\=_{a}^{c}f(x) dx +_{c}^{b}f(x) dx.\\end{gathered}\\]这里\\(N(P)\\) 为构成分割\\(P\\) 的小区间个数\\(, \\zeta _{1} = \\xi _{1}, \\cdots , \\zeta _{N(P_{1})} = \\xi _{N(P_{1})}, \\eta _{1} = \\xi _{N(P_{1})+1}, \\cdots , \\eta _{N(P_{2})} =\\)\\(\\xi _{N(P)}.\\) 定理得证.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "D6.2.1",
    "kind": "def",
    "section": "s6.2",
    "order": 40,
    "label": "定义 6.2.1",
    "title": "反向积分与同点积分",
    "source": "讲义 p.137",
    "sourcePages": [
      147
    ],
    "sourceFormat": "checked",
    "idea": [
      "先比较被积函数或使用 Riemann 和，再取极限；中值定理把积分转为某点函数值，估计时要同步处理区间长度。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-intermediate-value"
    ],
    "links": {
      "prereq": [
        "T6.2.3"
      ],
      "related": [
        "T6.2.4"
      ],
      "problems": [
        "E6.2.1",
        "E6.2.2",
        "H6.2"
      ]
    },
    "body": "<p>设\\(f\\in\\mathcal R([a,b])\\). 我们记\\[\\int_b^af(x)dx:=-\\int_a^bf(x)dx,\\;\\int_a^af(x)dx:=0.\\]由定理6.2.3以及定义6.2.1可知, 如\\(f\\in\\mathcal R([a,b])\\), 则对任意\\(x_1,x_2,x_3\\in[a,b]\\), 成立等式\\[\\int_{x_1}^{x_3}f(x)dx=\\int_{x_1}^{x_2}f(x)dx+\\int_{x_2}^{x_3}f(x)dx.\\]另外, 在上一节的Newton-Leibniz公式中, 条件\\(F'(x)=f(x)\\)只需要求在\\((a,b)\\)上除了有限个点外成立即可.</p>"
  },
  {
    "id": "T6.2.4",
    "kind": "thm",
    "section": "s6.2",
    "order": 50,
    "label": "定理 6.2.4",
    "title": "绝对值可积与三角不等式",
    "source": "讲义 p.137–138",
    "sourcePages": [
      147,
      148
    ],
    "sourceFormat": "latex",
    "idea": [
      "先比较被积函数或使用 Riemann 和，再取极限；中值定理把积分转为某点函数值，估计时要同步处理区间长度。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-intermediate-value"
    ],
    "links": {
      "prereq": [
        "D6.2.1"
      ],
      "related": [
        "T6.2.5"
      ],
      "problems": [
        "E6.2.1",
        "E6.2.2",
        "H6.2"
      ]
    },
    "body": "<p>设\\(f \\in R([a, b]),\\) 则\\(|f| \\in R([a, b]),\\) 并且</p><p>\\[|\\int _{a}^{b}f(x) dx| \\leqslant \\int _{a}^{b}|f(x)| dx.\\]</p>",
    "proof": "<p>关于\\(|f|\\) 的可积性我们到后面再来证明. 由于对\\([a, b]\\) 的任意分割\\((P, \\xi )\\) 成立不等式\\[|\\sum ^{n}_{i=1}f(\\xi _{i})\\Delta x_{i}| \\leqslant \\sum ^{n}_{i=1}|f(\\xi _{i})| \\Delta x_{i},\\]故利用\\(f\\) 以及\\(|f|\\) 的可积性, 令\\(\\lVert P\\rVert \\to 0\\) 即得定理结论.</p><p>利用积分的定义我们也容易证明如下的定理.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T6.2.5",
    "kind": "thm",
    "section": "s6.2",
    "order": 60,
    "label": "定理 6.2.5（积分的单调性）",
    "title": "积分的单调性",
    "source": "讲义 p.138",
    "sourcePages": [
      148
    ],
    "sourceFormat": "latex",
    "idea": [
      "先比较被积函数或使用 Riemann 和，再取极限；中值定理把积分转为某点函数值，估计时要同步处理区间长度。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-intermediate-value"
    ],
    "links": {
      "prereq": [
        "T6.2.4"
      ],
      "related": [
        "T6.2.6"
      ],
      "problems": [
        "E6.2.1",
        "E6.2.2",
        "H6.2"
      ]
    },
    "body": "<p>设\\(f, g \\in R([a, b])\\) 且\\(f(x) \\leqslant g(x), \\forall x \\in [a, b].\\) 则</p><p>\\[\\int _{a}^{b}f(x) dx \\leqslant \\int _{a}^{b}g(x) dx.\\]特别地, 若\\(m \\leqslant f(x) \\leqslant M, \\forall x \\in [a, b],\\) 则我们有\\[m(b -a) \\leqslant \\int _{a}^{b}f(x) dx \\leqslant M(b -a).\\]</p>",
    "proofNote": "讲义在本条位置未独立展开完整证明；本页保留这一范围，不把证明思路冒充教材原证。可结合关联原理与《习题课讲义》对应命题继续核对。",
    "proofSrc": "omitted"
  },
  {
    "id": "T6.2.6",
    "kind": "thm",
    "section": "s6.2",
    "order": 70,
    "label": "定理 6.2.6（积分第一中值定理）",
    "title": "积分第一中值定理",
    "source": "讲义 p.138",
    "sourcePages": [
      148
    ],
    "sourceFormat": "latex",
    "idea": [
      "先比较被积函数或使用 Riemann 和，再取极限；中值定理把积分转为某点函数值，估计时要同步处理区间长度。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-intermediate-value"
    ],
    "links": {
      "prereq": [
        "T6.2.5"
      ],
      "related": [
        "T6.2.7"
      ],
      "problems": [
        "E6.2.1",
        "E6.2.2",
        "H6.2"
      ]
    },
    "body": "<p>设\\(f \\in C([a, b]),\\) 则存在\\(\\xi \\in (a, b)\\) 使得</p><p>\\[\\int _{a}^{b}f(x) dx = f(\\xi )(b -a).\\tag{6.2.2}\\]</p>",
    "proof": "<p>设\\(m, M\\) 分别为\\(f\\) 在\\([a, b]\\) 上的最小和最大值, 则由上述定理可知\\[m \\leqslant \\gamma =\\frac{1}{b -a}\\int _{a}^{b}f(x) dx \\leqslant M.\\]如果\\(m < \\gamma < M,\\) 则由连续函数的介值定理可知, 存在\\(\\xi \\in (a, b)\\) 使得(6.2.2) 成立. 如果\\(\\gamma = m\\) 或者\\(\\gamma = M,\\) 则此时\\(f(x) -\\gamma\\) 分别为非负和非正的连续函数, 且\\[\\int _{a}^{b}(f(x) -\\gamma ) dx = 0,\\]由此可知\\(f(x) \\equiv \\gamma ,\\) 即此时\\(f\\) 为一常值函数, 定理结论显然成立. 定理证毕.</p><p>更一般地, 我们不难证明如下定理.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T6.2.7",
    "kind": "thm",
    "section": "s6.2",
    "order": 80,
    "label": "定理 6.2.7",
    "title": "加权积分第一中值定理",
    "source": "讲义 p.138",
    "sourcePages": [
      148
    ],
    "sourceFormat": "latex",
    "idea": [
      "先比较被积函数或使用 Riemann 和，再取极限；中值定理把积分转为某点函数值，估计时要同步处理区间长度。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-intermediate-value"
    ],
    "links": {
      "prereq": [
        "T6.2.6"
      ],
      "related": [
        "T6.2.8"
      ],
      "problems": [
        "E6.2.1",
        "E6.2.2",
        "H6.2"
      ]
    },
    "body": "<p>设\\(f \\in C([a, b]), g \\in R([a, b]),\\) 且\\(g(x)\\) 在\\([a, b]\\) 上不变号. 则存在\\(\\xi \\in (a, b)\\) 使得</p><p>\\[\\int _{a}^{b}(f \\cdot g)(x) dx = f(\\xi )\\int _{a}^{b}g(x) dx.\\]</p><p>在后面当我们对函数可积性有更多了解后可以证明如下定理.</p>",
    "proofNote": "讲义在本条位置未独立展开完整证明；本页保留这一范围，不把证明思路冒充教材原证。可结合关联原理与《习题课讲义》对应命题继续核对。",
    "proofSrc": "omitted"
  },
  {
    "id": "T6.2.8",
    "kind": "thm",
    "section": "s6.2",
    "order": 90,
    "label": "定理 6.2.8（积分第二中值定理）",
    "title": "积分第二中值定理",
    "source": "讲义 p.138",
    "sourcePages": [
      148
    ],
    "sourceFormat": "latex",
    "idea": [
      "先比较被积函数或使用 Riemann 和，再取极限；中值定理把积分转为某点函数值，估计时要同步处理区间长度。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-intermediate-value"
    ],
    "links": {
      "prereq": [
        "T6.2.7"
      ],
      "related": [
        "T6.2.9"
      ],
      "problems": [
        "E6.2.1",
        "E6.2.2",
        "H6.2"
      ]
    },
    "body": "<p>设\\(f \\in R([a, b]), g\\) 为\\([a, b]\\) 上的单调函数. 则存在\\(\\xi \\in [a, b]\\) 使得</p><p>\\[\\int _{a}^{b}(f \\cdot g)(x) dx = g(a)\\int _{a}^{\\xi }f(x) dx + g(b)\\int _{\\xi }^{b}f(x) dx.\\]</p>",
    "proofNote": "讲义在本条位置未独立展开完整证明；本页保留这一范围，不把证明思路冒充教材原证。可结合关联原理与《习题课讲义》对应命题继续核对。",
    "proofSrc": "omitted"
  },
  {
    "id": "E6.2.1",
    "kind": "ex",
    "section": "s6.2",
    "order": 100,
    "label": "例 6.2.1",
    "title": "积分中值定理求极限",
    "source": "讲义 p.138–139",
    "sourcePages": [
      148,
      149
    ],
    "sourceFormat": "latex",
    "idea": [
      "先比较被积函数或使用 Riemann 和，再取极限；中值定理把积分转为某点函数值，估计时要同步处理区间长度。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-intermediate-value"
    ],
    "links": {
      "uses": [
        "T6.2.9"
      ],
      "related": [
        "E6.2.1",
        "E6.2.2"
      ],
      "problems": [
        "H6.2"
      ]
    },
    "problem": "<p>利用积分中值定理我们得到</p><p>\\[\\begin{gathered}\\lim _{x\\to +\\infty }\\int _{x}^{x+1}\\frac{\\sin t}{t}dt =\\\\\\lim _{x\\to +\\infty }\\frac{\\sin \\xi (x)}{\\xi (x)}= 0.\\end{gathered}\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T6.2.9"
    ]
  },
  {
    "id": "E6.2.2",
    "kind": "ex",
    "section": "s6.2",
    "order": 110,
    "label": "例 6.2.2",
    "title": "积分的 n 次根与最大值",
    "source": "讲义 p.139–140",
    "sourcePages": [
      149,
      150
    ],
    "sourceFormat": "checked",
    "idea": [
      "先比较被积函数或使用 Riemann 和，再取极限；中值定理把积分转为某点函数值，估计时要同步处理区间长度。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-intermediate-value"
    ],
    "links": {
      "uses": [
        "T6.2.9"
      ],
      "related": [
        "E6.2.1",
        "E6.2.2"
      ],
      "problems": [
        "H6.2"
      ]
    },
    "problem": "<p>设\\(f\\)为\\([a,b]\\)上的非负连续函数, 则\\[\\lim_{n\\to\\infty}\\left(\\int_a^bf^n(x)dx\\right)^{\\frac1n}=\\max_{a\\leqslant x\\leqslant b}f(x).\\]事实上, 如果记上式右端为\\(M\\), 则对任意给定的\\(\\varepsilon>0\\), 存在\\([c,d]\\subset[a,b]\\)使得在\\([c,d]\\)上成立\\[M-\\varepsilon<f(x)\\leqslant M.\\]不妨假设\\(M>0\\), 则有\\[(b-a)^{\\frac1n}M\\geqslant\\left(\\int_a^bf^n(x)dx\\right)^{\\frac1n}\\geqslant\\left(\\int_c^df^n(x)dx\\right)^{\\frac1n}\\geqslant(d-c)^{\\frac1n}(M-\\varepsilon).\\]故\\[M\\geqslant\\varlimsup_{n\\to\\infty}\\left(\\int_a^bf^n(x)dx\\right)^{\\frac1n}\\geqslant\\varliminf_{n\\to\\infty}\\left(\\int_a^bf^n(x)dx\\right)^{\\frac1n}\\geqslant M-\\varepsilon,\\]从而由\\(\\varepsilon\\)的任意性即知结论.</p><p>注6.2.1. 设\\(f_n\\in\\mathcal R([a,b])\\), \\(\\lim_{n\\to\\infty}f_n(x)=f(x),\\forall x\\in[a,b]\\). 一般情形下函数\\(f\\)并不一定可积, 而且即使\\(f\\)可积也不一定成立等式\\[\\lim_{n\\to\\infty}\\int_a^bf_n(x)dx=\\int_a^b\\lim_{n\\to\\infty}f_n(x)dx.\\tag{6.2.3}\\]例如, 假定\\(r_1,r_2,\\ldots\\)是\\([0,1]\\)上的所有有理数的一个排列, 定义函数\\[f_n(x)=\\begin{cases}1,&x=r_1,\\ldots,r_n,\\\\0,&x\\in[0,1]\\setminus\\{r_1,\\ldots,r_n\\},\\end{cases}\\]则\\(f_n\\in\\mathcal R([0,1])\\), 且\\(\\{f_n(x)\\}\\)收敛到函数\\[f(x)=\\begin{cases}1,&x\\in[0,1]\\cap\\mathbb Q,\\\\0,&x\\in[0,1]\\setminus\\mathbb Q,\\end{cases}\\]而\\(f\\notin\\mathcal R([0,1])\\). 又譬如令\\[f_n(x)=\\begin{cases}n,&0<x<\\frac1n,\\\\0,&\\frac1n\\leqslant x\\leqslant1,\\ x=0.\\end{cases}\\]则有\\[\\lim_{n\\to\\infty}\\int_0^1f_n(x)dx=1,\\]而\\(f(x)\\equiv0\\), 故等式(6.2.3)不成立.</p><p>如果我们假定\\(\\{f_n(x)\\}\\)在\\([a,b]\\)上一致收敛到\\(f(x)\\), 则可以证明\\(f\\in\\mathcal R([a,b])\\)并且等式(6.2.3)成立. 更一般地, 我们有如下定理.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T6.2.9"
    ],
    "star": true,
    "starWhy": "最大值附近取一个小区间作下界，全区间作上界，再以 n 次根夹逼，是积分极值估计的范例。"
  },
  {
    "id": "T6.2.9",
    "kind": "thm",
    "section": "s6.2",
    "order": 100,
    "label": "定理 6.2.9（Arzelà’s bounded convergence theorem）",
    "title": "Arzelà 有界收敛定理",
    "source": "讲义 p.140",
    "sourcePages": [
      150
    ],
    "sourceFormat": "latex",
    "idea": [
      "先比较被积函数或使用 Riemann 和，再取极限；中值定理把积分转为某点函数值，估计时要同步处理区间长度。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-intermediate-value"
    ],
    "links": {
      "prereq": [
        "T6.2.8"
      ],
      "related": [],
      "problems": [
        "E6.2.1",
        "E6.2.2",
        "H6.2"
      ]
    },
    "body": "<p>设定义在\\([a, b]\\) 上的函数列\\(\\{f_{n}(x)\\}\\) 收敛于</p><p>\\(f(x),\\) 并且\\(f(x), f_{n}(x) (n \\geqslant 1)\\) 在\\([a, b]\\) 上Riemann 可积\\(, \\{f_{n}(x)\\}\\) 在\\([a, b]\\) 上一致有界, 则有\\[\\lim _{n\\to \\infty }\\int _{a}^{b}f_{n}(x) dx =\\int _{a}^{b}f(x) dx.\\]</p><p>上述定理的一个证明见Nadish de Silva, The American Mathematical Monthly 117 (2010),918–920.</p>",
    "proofNote": "讲义在本条位置未独立展开完整证明；本页保留这一范围，不把证明思路冒充教材原证。可结合关联原理与《习题课讲义》对应命题继续核对。",
    "proofSrc": "omitted"
  },
  {
    "id": "T6.3.1",
    "kind": "thm",
    "section": "s6.3",
    "order": 10,
    "label": "定理 6.3.1",
    "title": "变限积分的连续性",
    "source": "讲义 p.141",
    "sourcePages": [
      151
    ],
    "sourceFormat": "latex",
    "idea": [
      "对变上限增量使用积分中值定理或分段估计；使用 Newton–Leibniz 公式前必须核对原函数连续及导数条件。"
    ],
    "techniques": [
      "tech-ftc",
      "tech-lagrange"
    ],
    "links": {
      "prereq": [],
      "related": [
        "T6.3.2"
      ],
      "problems": [
        "E6.3.1",
        "E6.3.2",
        "E6.3.3"
      ]
    },
    "body": "<p>设\\(f \\in R([a, b]),\\) 则</p><p>\\[F(x) =\\int _{a}^{x}f(t) dt\\]在\\([a, b]\\) 上有定义且连续.</p>",
    "proof": "<p>在6.1 节我们已经提及, 如果\\(f \\in R([a, b]),\\) 则对任意\\([c, d] \\subset [a, b], f|_{[c,d]} \\in R([c, d]),\\) 因此\\(F\\)在\\([a, b]\\) 上有定义.</p><p>对任意\\(x, x + h \\in [a, b],\\) 我们有\\[|F(x + h) -F(x)| =|\\int _{a}^{x+h}f(t) dt -\\int _{a}^{x}f(t) dt| =|\\int _{x}^{x+h}f(t) dt|\\]</p><p>\\(\\leqslant \\sup _{x,x+h]}\\) 或\\({}_{[x+h,x]}|f(\\xi )| |h| .\\)\\[{}_{\\xi \\in [}\\]利用\\(f\\) 的有界性即知\\(F\\) 在\\(x\\) 处的连续性. 定理得证.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T6.3.2",
    "kind": "thm",
    "section": "s6.3",
    "order": 20,
    "label": "定理 6.3.2",
    "title": "连续点处变限积分可导",
    "source": "讲义 p.141",
    "sourcePages": [
      151
    ],
    "sourceFormat": "checked",
    "idea": [
      "对变上限增量使用积分中值定理或分段估计；使用 Newton–Leibniz 公式前必须核对原函数连续及导数条件。"
    ],
    "techniques": [
      "tech-ftc",
      "tech-lagrange"
    ],
    "links": {
      "prereq": [
        "T6.3.1"
      ],
      "related": [
        "T6.3.3"
      ],
      "problems": [
        "E6.3.1",
        "E6.3.2",
        "E6.3.3"
      ]
    },
    "body": "<p>设\\(f\\in\\mathcal R([a,b])\\)且\\(f\\)在\\(x_0\\in[a,b]\\)处连续, 则定理6.3.1中定义的函数\\(F(x)\\)在\\(x_0\\)处可微, 并且\\(F'(x_0)=f(x_0)\\).</p>",
    "proof": "<p>设\\(x_0+h\\in[a,b]\\), 则\\[F(x_0+h)-F(x_0)=\\int_{x_0}^{x_0+h}f(t)dt.\\]由于\\(f\\)在\\(x_0\\)处连续, 故对任意给定的\\(\\varepsilon>0\\), 存在\\(\\delta>0\\), 使得当\\(|t-x_0|<\\delta\\)且\\(t\\in[a,b]\\)时成立不等式\\(|f(t)-f(x_0)|<\\varepsilon\\). 因此当\\(0<|h|<\\delta\\)且\\(x_0+h\\in[a,b]\\)时我们有\\[\\int_{x_0}^{x_0+h}(f(x_0)-\\varepsilon)dt\\leqslant F(x_0+h)-F(x_0)\\leqslant\\int_{x_0}^{x_0+h}(f(x_0)+\\varepsilon)dt,\\]从而\\[\\left|\\frac{F(x_0+h)-F(x_0)}h-f(x_0)\\right|\\leqslant\\varepsilon.\\]故\\(F\\)在\\(x_0\\)处可微且\\(F'(x_0)=f(x_0)\\). 定理证毕.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T6.3.3",
    "kind": "thm",
    "section": "s6.3",
    "order": 30,
    "label": "定理 6.3.3",
    "title": "连续函数必有原函数",
    "source": "讲义 p.141–142",
    "sourcePages": [
      151,
      152
    ],
    "sourceFormat": "latex",
    "idea": [
      "对变上限增量使用积分中值定理或分段估计；使用 Newton–Leibniz 公式前必须核对原函数连续及导数条件。"
    ],
    "techniques": [
      "tech-ftc",
      "tech-lagrange"
    ],
    "links": {
      "prereq": [
        "T6.3.2"
      ],
      "related": [],
      "problems": [
        "E6.3.1",
        "E6.3.2",
        "E6.3.3"
      ]
    },
    "body": "<p>设\\(f \\in C([a, b]),\\) 则\\(f\\) 在\\([a, b]\\) 上有原函数\\(F(x) =\\int _{a}^{x} f(t) dt,\\) 也即</p><p>\\[ddx\\int _{a}^{x}f(t) dt = f(x),\\forall x \\in [a, b].\\]注6.3.1. 如果\\(f\\) 在\\([a, b]\\) 上只有有限多个间断点, 则\\(f \\in R([a, b]),\\) 函数\\(F(x) =\\int _{a}^{x} f(t) dt\\) 在\\([a, b]\\)上连续, 在\\([a, b]\\) 上除了\\(f\\) 的有限个间断点外可微并且\\(F'(x) = f(x).\\) 我们称在\\([a, b]\\) 上除了有限多个点外可微且成立\\(F'(x) = f(x)\\) 的连续函数为\\(f\\) 的一个广义原函数. 易知, 如果\\(F(x)\\) 是\\([a, b]\\) 上的可积函数\\(f\\) 的一个广义原函数, 则仍然成立Newton-Leibniz 公式\\[\\int _{a}^{x}f(t) dt = F(x) -F(a).\\]</p><p>注6.3.2. 在上一章我们将求一个函数的原函数称为求其不定积分, 相应的, 我们将求一个可积函数的Riemann 积分称为求其定积分. 这一概念与上面的Newton-Leibniz 公式相吻合.</p>",
    "proofNote": "讲义在本条位置未独立展开完整证明；本页保留这一范围，不把证明思路冒充教材原证。可结合关联原理与《习题课讲义》对应命题继续核对。",
    "proofSrc": "omitted"
  },
  {
    "id": "E6.3.1",
    "kind": "ex",
    "section": "s6.3",
    "order": 100,
    "label": "例 6.3.1",
    "title": "设为可微函数则由复合函数求导法则可知",
    "source": "讲义 p.142",
    "sourcePages": [
      152
    ],
    "sourceFormat": "latex",
    "idea": [
      "对变上限增量使用积分中值定理或分段估计；使用 Newton–Leibniz 公式前必须核对原函数连续及导数条件。"
    ],
    "techniques": [
      "tech-ftc",
      "tech-lagrange"
    ],
    "links": {
      "uses": [
        "T6.3.3"
      ],
      "related": [
        "E6.3.1",
        "E6.3.2",
        "E6.3.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(f \\in C([a, b]), \\psi : [\\alpha , \\beta ] \\to [a, b]\\) 为可微函数\\(, F(x) =\\int _{a}^{\\psi (x)}f(t) dt, G(x) =\\int _{\\psi (x)}^{b} f(t) dt.\\)</p><p>则由复合函数求导法则可知\\[F'(x) = f \\circ \\psi (x)\\psi '(x),G'(x) = -f \\circ \\psi (x)\\psi '(x).\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T6.3.3"
    ]
  },
  {
    "id": "E6.3.2",
    "kind": "ex",
    "section": "s6.3",
    "order": 110,
    "label": "例 6.3.2",
    "title": "变限积分与 L’Hospital 法则求极限",
    "source": "讲义 p.142",
    "sourcePages": [
      152
    ],
    "sourceFormat": "checked",
    "idea": [
      "对变上限增量使用积分中值定理或分段估计；使用 Newton–Leibniz 公式前必须核对原函数连续及导数条件。"
    ],
    "techniques": [
      "tech-ftc",
      "tech-lagrange"
    ],
    "links": {
      "uses": [
        "T6.3.3"
      ],
      "related": [
        "E6.3.1",
        "E6.3.2",
        "E6.3.3"
      ],
      "problems": []
    },
    "problem": "<p>我们有如下极限:\\[\\lim_{x\\to\\infty}\\frac{\\int_0^xt^2e^{t^2}dt}{xe^{x^2}}=\\lim_{x\\to\\infty}\\frac{x^2e^{x^2}}{2x^2e^{x^2}+e^{x^2}}=\\frac12.\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T6.3.3"
    ]
  },
  {
    "id": "E6.3.3",
    "kind": "ex",
    "section": "s6.3",
    "order": 120,
    "label": "例 6.3.3",
    "title": "单调函数加权的积分不等式",
    "source": "讲义 p.142–144",
    "sourcePages": [
      152,
      153,
      154
    ],
    "sourceFormat": "checked",
    "idea": [
      "对变上限增量使用积分中值定理或分段估计；使用 Newton–Leibniz 公式前必须核对原函数连续及导数条件。"
    ],
    "techniques": [
      "tech-ftc",
      "tech-lagrange"
    ],
    "links": {
      "uses": [
        "T6.3.3"
      ],
      "related": [
        "E6.3.1",
        "E6.3.2",
        "E6.3.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(f\\)为\\([a,b]\\)上单调递增的连续函数. 试证明\\[\\int_a^bxf(x)dx\\geqslant\\frac{a+b}2\\int_a^bf(x)dx.\\]证明. 我们考虑辅助函数\\[F(t)=\\int_a^txf(x)dx-\\frac{a+t}2\\int_a^tf(x)dx.\\]则由\\(f\\)的连续性可知\\(F\\)为\\([a,b]\\)上的可微函数, 并且\\[F'(t)=tf(t)-\\frac12\\int_a^tf(x)dx-\\frac{a+t}2f(t).\\]由于\\(f\\)单调递增, 故\\[F'(t)\\geqslant tf(t)-\\frac{t-a}2f(t)-\\frac{a+t}2f(t)=0,\\]因此\\(F\\)也是单调递增的, 从而由\\(F(a)=0\\)得到所要证明的结论.</p><p>我们也可以这样来给出上述不等式的证明. 沿用上面的记号, 并利用积分中值定理我们得到\\[\\begin{aligned}F(b)&=\\int_a^{\\frac{a+b}2}\\left(x-\\frac{a+b}2\\right)f(x)dx+\\int_{\\frac{a+b}2}^b\\left(x-\\frac{a+b}2\\right)f(x)dx\\\\&=f(\\xi_1)\\int_a^{\\frac{a+b}2}\\left(x-\\frac{a+b}2\\right)dx+f(\\xi_2)\\int_{\\frac{a+b}2}^b\\left(x-\\frac{a+b}2\\right)dx\\\\&=\\frac{(b-a)^2}8(f(\\xi_2)-f(\\xi_1))\\geqslant0.\\end{aligned}\\]这里\\(\\xi_1\\in[a,\\frac{a+b}2]\\), \\(\\xi_2\\in[\\frac{a+b}2,b]\\).</p><p>以上的证明过程中我们用到了\\(f\\)的连续性. 利用下一节的积分变量代换公式我们可以只假定\\(f\\)的单调递增性即可.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T6.3.3"
    ]
  },
  {
    "id": "T6.4.1",
    "kind": "thm",
    "section": "s6.4",
    "order": 10,
    "label": "定理 6.4.1",
    "title": "定积分的分部积分",
    "source": "讲义 p.144",
    "sourcePages": [
      154
    ],
    "sourceFormat": "latex",
    "idea": [
      "定积分换元要同时变换被积式与上下限；对称性、区间再现和递推通常比直接求原函数更短。"
    ],
    "techniques": [
      "tech-definite-subst",
      "tech-parts"
    ],
    "links": {
      "prereq": [],
      "related": [
        "T6.4.2"
      ],
      "problems": [
        "E6.4.1",
        "E6.4.2",
        "E6.4.3",
        "E6.4.4",
        "E6.4.5"
      ]
    },
    "body": "<p>设\\(f, g \\in C([a, b]),\\) 则有</p><p>\\[\\int ^{1}_{a}{}^{b}f(x)g'(x) dx = f(x)g(x)|^{b}_{a} -\\int _{a}^{b}f'(x)g(x) dx.\\]</p>",
    "proof": "<p>利用Leibniz 法则\\((fg)' = f'g + fg'\\) 以及Newton-Leibniz 公式即可.注6.4.1. 上面定理中关于\\(f', g'\\) 的连续性条件可以减弱为\\(f', g' \\in R([a, b]).\\)</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "E6.4.1",
    "kind": "ex",
    "section": "s6.4",
    "order": 100,
    "label": "例 6.4.1",
    "title": "分部积分计算定积分",
    "source": "讲义 p.144",
    "sourcePages": [
      154
    ],
    "sourceFormat": "checked",
    "idea": [
      "定积分换元要同时变换被积式与上下限；对称性、区间再现和递推通常比直接求原函数更短。"
    ],
    "techniques": [
      "tech-definite-subst",
      "tech-parts"
    ],
    "links": {
      "uses": [
        "T6.4.5"
      ],
      "related": [
        "E6.4.1",
        "E6.4.2",
        "E6.4.3"
      ],
      "problems": []
    },
    "problem": "<p>我们有\\[\\begin{aligned}\\int_1^2x\\log x\\,dx&=\\frac12\\int_1^2\\log x\\,dx^2=\\left.\\frac12x^2\\log x\\right|_1^2-\\frac12\\int_1^2x\\,dx\\\\&=2\\log2-\\frac34.\\end{aligned}\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T6.4.5"
    ]
  },
  {
    "id": "E6.4.2",
    "kind": "ex",
    "section": "s6.4",
    "order": 110,
    "label": "例 6.4.2",
    "title": "cosⁿx 的定积分递推",
    "source": "讲义 p.144",
    "sourcePages": [
      154
    ],
    "sourceFormat": "checked",
    "idea": [
      "定积分换元要同时变换被积式与上下限；对称性、区间再现和递推通常比直接求原函数更短。"
    ],
    "techniques": [
      "tech-definite-subst",
      "tech-parts"
    ],
    "links": {
      "uses": [
        "T6.4.5"
      ],
      "related": [
        "E6.4.1",
        "E6.4.2",
        "E6.4.3"
      ],
      "problems": []
    },
    "problem": "<p>记\\(I_n=\\int_0^{\\pi/2}\\cos^nx\\,dx\\), 则有\\[\\begin{aligned}\\int_0^{\\pi/2}\\cos^{n-1}x\\,d\\sin x&=\\left.\\cos^{n-1}x\\sin x\\right|_0^{\\pi/2}+\\int_0^{\\pi/2}(n-1)\\sin^2x\\cos^{n-2}x\\,dx\\\\&=(n-1)I_{n-2}-(n-1)I_n,\\end{aligned}\\]因此我们得到\\[I_n=\\frac{n-1}nI_{n-2}=\\begin{cases}\\dfrac{(2m)!!}{(2m+1)!!},&n=2m+1,\\\\[4pt]\\dfrac\\pi2\\dfrac{(2m-1)!!}{(2m)!!},&n=2m.\\end{cases}\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T6.4.5"
    ]
  },
  {
    "id": "T6.4.2",
    "kind": "thm",
    "section": "s6.4",
    "order": 20,
    "label": "定理 6.4.2",
    "title": "带积分余项的 Taylor 公式",
    "source": "讲义 p.144–145",
    "sourcePages": [
      154,
      155
    ],
    "sourceFormat": "checked",
    "idea": [
      "定积分换元要同时变换被积式与上下限；对称性、区间再现和递推通常比直接求原函数更短。"
    ],
    "techniques": [
      "tech-definite-subst",
      "tech-parts"
    ],
    "links": {
      "prereq": [
        "T6.4.1"
      ],
      "related": [
        "T6.4.3"
      ],
      "problems": [
        "E6.4.1",
        "E6.4.2",
        "E6.4.3",
        "E6.4.4",
        "E6.4.5"
      ]
    },
    "body": "<p>设\\(f\\in C^{(n+1)}([a,x])\\), 则成立如下Taylor公式:\\[f(x)=\\sum_{k=0}^n\\frac{f^{(k)}(a)}{k!}(x-a)^k+\\frac1{n!}\\int_a^xf^{(n+1)}(t)(x-t)^ndt.\\tag{6.4.1}\\]</p>",
    "proof": "<p>利用Newton-Leibniz公式以及分部积分法我们有\\[\\begin{aligned}f(x)&=f(a)+\\int_a^xf'(t)dt=f(a)+\\int_a^xf'(t)d(t-x)\\\\&=f(a)+\\left.f'(t)(t-x)\\right|_a^x-\\int_a^x(t-x)f''(t)dt\\\\&=f(a)+f'(a)(x-a)-\\frac12\\int_a^xf''(t)d(t-x)^2\\\\&=f(a)+f'(a)(x-a)-\\left.\\frac12(t-x)^2f''(t)\\right|_a^x+\\frac12\\int_a^x(t-x)^2f'''(t)dt\\\\&=f(a)+f'(a)(x-a)+\\frac12f''(a)(x-a)^2+\\frac12\\int_a^x(t-x)^2f'''(t)dt\\\\&=\\sum_{k=0}^n\\frac{f^{(k)}(a)}{k!}(x-a)^k+\\frac1{n!}\\int_a^xf^{(n+1)}(t)(x-t)^ndt.\\end{aligned}\\]定理证毕.</p><p>注6.4.2. 上面的定理中\\(f^{(n+1)}\\)的连续性条件可以减弱为\\(f^{(n+1)}\\)的可积性.</p><p>注6.4.3. 由于\\((x-t)^k\\)在\\([a,x]\\)上不变号, 故由积分第一中值定理可知(6.4.1)右端第二项(即Taylor公式的余项)可以表示为\\[\\begin{aligned}r_n(a,x)&=\\frac1{n!}f^{(n+1)}(\\xi)(x-\\xi)^k\\int_a^x(x-t)^{n-k}dt\\\\&=\\frac1{n!}f^{(n+1)}(\\xi)(x-\\xi)^k\\cdot\\frac1{n-k+1}(x-a)^{n-k+1}.\\end{aligned}\\]当\\(k=0\\)时我们得到了Lagrange余项, 而当\\(k=n\\)时我们得到了Cauchy余项. 上面的推导过程中假定了\\(f^{(n+1)}\\)在\\([a,x]\\)上连续, 而实际上带有Lagrange余项或Cauchy余项的Taylor公式只要求\\(f^{(n)}\\)在\\([a,x]\\)上连续, 在\\((a,x)\\)上可微(见定理4.2.1).</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T6.4.3",
    "kind": "thm",
    "section": "s6.4",
    "order": 30,
    "label": "定理 6.4.3",
    "title": "连续函数的定积分换元公式",
    "source": "讲义 p.145",
    "sourcePages": [
      155
    ],
    "sourceFormat": "latex",
    "idea": [
      "定积分换元要同时变换被积式与上下限；对称性、区间再现和递推通常比直接求原函数更短。"
    ],
    "techniques": [
      "tech-definite-subst",
      "tech-parts"
    ],
    "links": {
      "prereq": [
        "T6.4.2"
      ],
      "related": [
        "T6.4.4"
      ],
      "problems": [
        "E6.4.1",
        "E6.4.2",
        "E6.4.3",
        "E6.4.4",
        "E6.4.5"
      ]
    },
    "body": "<p>设\\(f \\in C([a, b]), \\varphi : [\\alpha , \\beta ] \\to [a, b]\\) 为一可微函数且\\(\\varphi ' \\in R[\\alpha , \\beta ], \\varphi (\\alpha ) = a, \\varphi (\\beta ) = b.\\)</p><p>则我们有定积分换元公式\\[\\int _{a}^{b}f(x) dx =\\int _{\\alpha }^{\\beta }f(\\varphi (t))\\varphi '(t) dt.\\]</p><p>上述换元公式中关于\\(f\\) 的连续性的假定可以减弱. 事实上, 可以证明上述定理对一般的\\([a, b]\\) 上的Riemann 可积函数\\(f\\) 都成立. 要证明这样推广的定理并不容易, 因为对于一个\\([a, b]\\) 上的可积函数\\(f\\) 来说, 即使\\(\\varphi : [\\alpha , \\beta ] \\to [a, b]\\) 是光滑的\\(, f \\circ \\varphi\\) 也不一定是\\([\\alpha , \\beta ]\\) 上的可积函数(见Gelbaum&amp;Olmsted, Counterexamples in Analysis, 1965). 但在我们推广的定理的假设下\\(, f(\\varphi (t))\\varphi '(t)\\) 在\\([\\alpha , \\beta ]\\)上的可积性确实可以证明是成立的. 上述定理最一般性的推广有如下表述:</p>",
    "proofNote": "讲义在本条位置未独立展开完整证明；本页保留这一范围，不把证明思路冒充教材原证。可结合关联原理与《习题课讲义》对应命题继续核对。",
    "proofSrc": "omitted"
  },
  {
    "id": "T6.4.4",
    "kind": "thm",
    "section": "s6.4",
    "order": 40,
    "label": "定理 6.4.4",
    "title": "一般 Riemann 可积函数的换元公式",
    "source": "讲义 p.145–146",
    "sourcePages": [
      155,
      156
    ],
    "sourceFormat": "latex",
    "idea": [
      "定积分换元要同时变换被积式与上下限；对称性、区间再现和递推通常比直接求原函数更短。"
    ],
    "techniques": [
      "tech-definite-subst",
      "tech-parts"
    ],
    "links": {
      "prereq": [
        "T6.4.3"
      ],
      "related": [
        "T6.4.5"
      ],
      "problems": [
        "E6.4.1",
        "E6.4.2",
        "E6.4.3",
        "E6.4.4",
        "E6.4.5"
      ]
    },
    "body": "<p>设\\(\\psi \\in R([\\alpha , \\beta ]), c \\in \\mathbb{R}, \\varphi (t) = c +\\int _{\\alpha }^{t} \\psi (s) ds.\\) 又设\\(f \\in R([\\varphi ([\\alpha , \\beta ])]),\\) 则\\((f \\circ \\varphi )\\psi \\in\\)</p><p>\\(R([\\alpha , \\beta ])\\) 并且成立积分换元公式\\[\\begin{gathered}\\int _{\\varphi }^{\\varphi }{}_{(\\alpha }^{(\\beta }{}_{)}{}^{)}f(x) dx =\\\\\\int _{\\alpha }^{\\beta }f(\\varphi (t))\\psi (t) dt.\\end{gathered}\\]</p><p>这一定理的证明见H. Kestelman, The Mathematical Gazette 45 (1961), 17–23. 下面我们考虑\\(\\varphi\\) 满足更强条件情形的换元公式并证明之.</p>",
    "proofNote": "讲义在本条位置未独立展开完整证明；本页保留这一范围，不把证明思路冒充教材原证。可结合关联原理与《习题课讲义》对应命题继续核对。",
    "proofSrc": "omitted"
  },
  {
    "id": "T6.4.5",
    "kind": "thm",
    "section": "s6.4",
    "order": 50,
    "label": "定理 6.4.5",
    "title": "严格单调连续可微换元的 Riemann 和证明",
    "source": "讲义 p.146–147",
    "sourcePages": [
      156,
      157
    ],
    "sourceFormat": "latex",
    "idea": [
      "定积分换元要同时变换被积式与上下限；对称性、区间再现和递推通常比直接求原函数更短。"
    ],
    "techniques": [
      "tech-definite-subst",
      "tech-parts"
    ],
    "links": {
      "prereq": [
        "T6.4.4"
      ],
      "related": [],
      "problems": [
        "E6.4.1",
        "E6.4.2",
        "E6.4.3",
        "E6.4.4",
        "E6.4.5"
      ]
    },
    "body": "<p>设\\(\\varphi : [\\alpha , \\beta ] \\to [a, b]\\) 连续可微且严格单调. 则对任意\\(f \\in R([a, b]),\\) 我们有\\(f \\circ \\varphi \\cdot \\varphi ' \\in\\)</p><p>\\(R([\\alpha , \\beta ])\\) 以及积分换元公式\\[\\begin{gathered}\\int _{\\varphi }^{\\varphi }{}_{(\\alpha }^{(\\beta }{}_{)}{}^{)}f(x) dx =\\\\\\int _{\\alpha }^{\\beta }f(\\varphi (t))\\varphi '(t) dt.\\end{gathered}\\]</p>",
    "proof": "<p>不妨假定\\(\\varphi (\\alpha ) = a, \\varphi (\\beta ) = b.\\) 给定\\([\\alpha , \\beta ]\\) 的一个带标记点的分割\\[\\begin{gathered}(P_{t}, \\xi ): \\alpha = t_{0} < t_{1} < \\cdots < t_{n} = \\beta ,\\\\\\xi _{i} \\in [t_{i-1}, t_{i}], 1 \\leqslant i \\leqslant n,\\end{gathered}\\]则映射\\(\\varphi : [\\alpha , \\beta ] \\to [a, b]\\) 给出了\\([a, b]\\) 的一个带标记点的分割\\((P_{x}, \\eta ):\\)\\[a = x_{0} < x_{1} < \\cdots < x_{n} = b,\\]\\[\\begin{gathered}x_{i} = \\varphi (t_{i}), \\eta _{i} = \\varphi (\\xi _{i}) \\in [x_{i-1}, x_{i}],\\\\1 \\leqslant i \\leqslant n.\\end{gathered}\\]相应的Riemann 和有性质\\[\\begin{gathered}\\sum ^{n}_{i=1}f(\\eta _{i})\\Delta x_{i} =\\sum ^{n}_{i=1}f(\\eta _{i})(\\varphi (t_{i}) -\\varphi (t_{i-1}))\\\\=\\sum ^{n}_{i=1}f(\\eta _{i})\\varphi '(\\zeta _{i})\\Delta t_{i} =\\sum ^{n}_{i=1}f(\\varphi (\\xi _{i}))\\varphi '(\\zeta _{i})\\Delta t_{i}\\\\=\\sum ^{n}_{i=1}f(\\varphi (\\xi _{i}))\\varphi '(\\xi _{i})\\Delta t_{i} + \\gamma (P_{t}, \\xi ).(6.4.2)\\end{gathered}\\]这里\\[\\gamma (P_{t}, \\xi ) =\\sum ^{n}_{i=1}f(\\varphi (\\xi _{i}))(\\varphi '(\\zeta _{i}) -\\varphi '(\\xi _{i}))\\Delta t_{i}.\\]由于\\(f \\in R([a, b]),\\) 故\\(f\\) 有界, 设\\(|f(x)| < M.\\) 又因为\\(\\varphi '\\) 连续, 故它在\\([\\alpha , \\beta ]\\) 上一致连续, 从而我们有\\[\\lim _{\\lVert P_{t}\\rVert \\to 01\\leqslant i\\leqslant n}\\max \\{|\\varphi '(\\zeta _{i}) -\\varphi '(\\xi _{i})|\\} = 0.\\]因此\\[\\lim _{\\lVert P_{t}\\rVert \\to 0}|\\gamma (P_{t}, \\xi )| \\leqslant M\\lim _{\\lVert P_{t}\\rVert \\to 01\\leqslant i\\leqslant n}\\max \\{|\\varphi '(\\zeta _{i}) -\\varphi '(\\xi _{i})|\\} \\cdot \\sum ^{n}_{i=1}\\Delta t_{i} = 0.\\tag{6.4.3}\\]又因为\\(\\varphi\\) 在\\([\\alpha , \\beta ]\\) 上一致连续, 故当\\(\\lVert P_{t}\\rVert \\to 0\\) 时\\(, \\lVert P\\rVert \\to 0,\\) 因此由\\(f\\) 的可积性我们得到\\[\\begin{gathered}\\lim _{\\lVert P_{t}\\rVert \\to 0}\\sum ^{n}_{i=1}f(\\eta _{i})\\Delta x_{i} =\\\\\\lim _{\\lVert P_{x}\\rVert \\to 0}\\sum ^{n}_{i=1}{}^{x}f(\\eta _{i})\\Delta x_{i} =\\\\\\int _{a}^{b}f(x) dx.\\end{gathered}\\]故利用关系式(6.4.2) 以及(6.4.3) 可知极限\\[\\lim _{\\lVert P_{t}\\rVert \\to 0}\\sum ^{n}_{i=1}f(\\varphi (\\xi _{i}))\\varphi '(\\xi _{i})\\Delta t_{i}\\]存在且等于\\(\\int _{a}^{b} f(x) dx.\\) 因此由\\(f \\circ \\varphi \\cdot \\varphi '\\) 在\\([\\alpha , \\beta ]\\) 上的积分的定义即知定理结论.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "E6.4.3",
    "kind": "ex",
    "section": "s6.4",
    "order": 120,
    "label": "例 6.4.3",
    "title": "三角换元计算半圆面积",
    "source": "讲义 p.147",
    "sourcePages": [
      157
    ],
    "sourceFormat": "checked",
    "idea": [
      "定积分换元要同时变换被积式与上下限；对称性、区间再现和递推通常比直接求原函数更短。"
    ],
    "techniques": [
      "tech-definite-subst",
      "tech-parts"
    ],
    "links": {
      "uses": [
        "T6.4.5"
      ],
      "related": [
        "E6.4.1",
        "E6.4.2",
        "E6.4.3"
      ],
      "problems": []
    },
    "problem": "<p>\\[\\begin{aligned}\\int_{-1}^1\\sqrt{1-x^2}dx&=\\int_{-\\pi/2}^{\\pi/2}\\sqrt{1-\\sin^2t}\\,d\\sin t=\\int_{-\\pi/2}^{\\pi/2}\\cos t\\cos t\\,dt\\\\&=\\int_{-\\pi/2}^{\\pi/2}\\frac12(1+\\cos2t)dt=\\frac\\pi2.\\end{aligned}\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T6.4.5"
    ]
  },
  {
    "id": "E6.4.4",
    "kind": "ex",
    "section": "s6.4",
    "order": 130,
    "label": "例 6.4.4",
    "title": "三角函数乘积的积分",
    "source": "讲义 p.147",
    "sourcePages": [
      157
    ],
    "sourceFormat": "checked",
    "idea": [
      "定积分换元要同时变换被积式与上下限；对称性、区间再现和递推通常比直接求原函数更短。"
    ],
    "techniques": [
      "tech-definite-subst",
      "tech-parts"
    ],
    "links": {
      "uses": [
        "T6.4.5"
      ],
      "related": [
        "E6.4.1",
        "E6.4.2",
        "E6.4.3"
      ],
      "problems": []
    },
    "problem": "<p>记\\(I_{m,n}=\\int_{-\\pi}^{\\pi}\\sin mx\\cos nx\\,dx\\), \\(m,n\\in\\mathbb N\\). 先设\\(m\\ne n\\), 则\\[\\begin{aligned}I_{m,n}&=\\frac12\\int_{-\\pi}^{\\pi}(\\sin(m+n)x+\\sin(m-n)x)dx\\\\&=-\\left.\\frac{\\cos(m+n)x}{2(m+n)}\\right|_{-\\pi}^{\\pi}-\\left.\\frac{\\cos(m-n)x}{2(m-n)}\\right|_{-\\pi}^{\\pi}=0.\\end{aligned}\\]而当\\(m=n\\)时, 我们有\\[I_{m,m}=\\frac12\\int_{-\\pi}^{\\pi}\\sin2mx\\,dx=-\\left.\\frac{\\cos2mx}{4m}\\right|_{-\\pi}^{\\pi}=0.\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T6.4.5"
    ]
  },
  {
    "id": "E6.4.5",
    "kind": "ex",
    "section": "s6.4",
    "order": 140,
    "label": "例 6.4.5",
    "title": "区间再现计算 log(1+tan x)",
    "source": "讲义 p.147",
    "sourcePages": [
      157
    ],
    "sourceFormat": "checked",
    "idea": [
      "定积分换元要同时变换被积式与上下限；对称性、区间再现和递推通常比直接求原函数更短。"
    ],
    "techniques": [
      "tech-definite-subst",
      "tech-parts"
    ],
    "links": {
      "uses": [
        "T6.4.5"
      ],
      "related": [
        "E6.4.1",
        "E6.4.2",
        "E6.4.3"
      ],
      "problems": []
    },
    "problem": "<p>我们有\\[\\begin{aligned}I&=\\int_0^{\\pi/4}\\log(1+\\tan x)dx=\\int_{\\pi/4}^0\\log\\left(1+\\tan\\left(\\frac\\pi4-t\\right)\\right)d\\left(\\frac\\pi4-t\\right)\\\\&=\\int_0^{\\pi/4}\\log\\left(1+\\tan\\left(\\frac\\pi4-t\\right)\\right)dt=\\int_0^{\\pi/4}\\log\\left(\\frac2{1+\\tan t}\\right)dt\\\\&=\\frac\\pi4\\log2-I.\\end{aligned}\\]因此我们有\\(I=\\frac\\pi8\\log2\\). 利用同样的方法可以计算积分\\[\\int_0^\\pi\\frac{x\\sin x}{1+\\cos^2x}dx\\;(\\text{令 }t=\\pi-x),\\;\\int_0^1\\frac{\\log(1+x)}{1+x^2}dx\\;\\left(\\text{令 }t=\\arctan x\\text{ 或 }x=\\frac{1-y}{1+y}\\right).\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T6.4.5"
    ]
  },
  {
    "id": "E6.4.6",
    "kind": "ex",
    "section": "s6.4",
    "order": 150,
    "label": "例 6.4.6",
    "title": "周期函数在任意周期区间上的积分",
    "source": "讲义 p.147",
    "sourcePages": [
      157
    ],
    "sourceFormat": "checked",
    "idea": [
      "定积分换元要同时变换被积式与上下限；对称性、区间再现和递推通常比直接求原函数更短。"
    ],
    "techniques": [
      "tech-definite-subst",
      "tech-parts"
    ],
    "links": {
      "uses": [
        "T6.4.5"
      ],
      "related": [
        "E6.4.1",
        "E6.4.2",
        "E6.4.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(f\\)为\\(\\mathbb R\\)上周期为\\(T\\)的函数且在\\([0,T]\\)上可积, 则对任意\\(a\\in\\mathbb R\\)成立等式\\[\\int_a^{a+T}f(x)dx=\\int_0^Tf(x)dx.\\]证明. 由后面要讲的Lebesgue可积性判别法可知\\(f\\)在任意有限闭区间上可积. 利用积分换元法我们有\\[\\begin{aligned}\\int_a^{a+T}f(x)dx&=\\int_a^0f(x)dx+\\int_0^Tf(x)dx+\\int_T^{a+T}f(x)dx\\\\&=-\\int_0^af(x)dx+\\int_0^Tf(x)dx+\\int_0^af(x+T)d(x+T)\\\\&=\\int_0^Tf(x)dx.\\end{aligned}\\]等式得证.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T6.4.5"
    ]
  },
  {
    "id": "E6.4.7",
    "kind": "ex",
    "section": "s6.4",
    "order": 160,
    "label": "例 6.4.7",
    "title": "设为大于1的自然数,试求原稿物理页158解.由于是周期为1的",
    "source": "讲义 p.147–148",
    "sourcePages": [
      157,
      158
    ],
    "sourceFormat": "latex",
    "idea": [
      "定积分换元要同时变换被积式与上下限；对称性、区间再现和递推通常比直接求原函数更短。"
    ],
    "techniques": [
      "tech-definite-subst",
      "tech-parts"
    ],
    "links": {
      "uses": [
        "T6.4.5"
      ],
      "related": [
        "E6.4.1",
        "E6.4.2",
        "E6.4.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(n\\) 为大于1 的自然数, 试求\\(\\int _{0}^{n} (x -[x]) dx.\\)</p><p>\\[\\begin{gathered}\\int _{0}^{n}(x-[x])\\,\\mathrm{d}x=n\\int _{0}^{1}(x-[x])\\,\\mathrm{d}x=n\\int _{0}^{1}x\\,\\mathrm{d}x=\\\\\\frac{n}{2}.\\end{gathered}\\]解. 由于\\(x -[x]\\) 是周期为1 的函数, 故\\((x -[x]) dx, k \\geqslant 1.\\) 从而我们有我们注意到上述被积函数有第一类间断点, 故它没有原函数.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T6.4.5"
    ]
  },
  {
    "id": "E6.4.8",
    "kind": "ex",
    "section": "s6.4",
    "order": 170,
    "label": "例 6.4.8",
    "title": "Poisson 积分的倍角递推",
    "source": "讲义 p.148–149",
    "sourcePages": [
      158,
      159
    ],
    "sourceFormat": "checked",
    "idea": [
      "定积分换元要同时变换被积式与上下限；对称性、区间再现和递推通常比直接求原函数更短。"
    ],
    "techniques": [
      "tech-definite-subst",
      "tech-parts"
    ],
    "links": {
      "uses": [
        "T6.4.5"
      ],
      "related": [
        "E6.4.1",
        "E6.4.2",
        "E6.4.3"
      ],
      "problems": []
    },
    "problem": "<p>考虑Poisson积分\\(I(r)=\\int_0^\\pi\\log(1-2r\\cos x+r^2)dx\\), \\(|r|\\ne1\\). 通过换元\\(x\\to t=\\pi-x\\)可知\\(I(-r)=I(r)\\). 故\\[\\begin{aligned}2I(r)&=I(r)+I(-r)=\\int_0^\\pi\\log(1-2r\\cos x+r^2)(1+2r\\cos x+r^2)dx\\\\&=\\int_0^\\pi\\log(1-2r^2\\cos2x+r^4)dx=I(r^2)\\end{aligned}\\]故\\(I(r)=\\frac1{2^n}I(r^{2^n})\\), \\(n\\geqslant1\\).</p><p>i) 当\\(|r|<1\\)时我们有\\[2\\pi\\log(1-|r|)\\leqslant I(r)\\leqslant2\\pi\\log(1+|r|),\\]故\\(\\lim_{r\\to0}I(r)=0\\). 因此由\\(I(r)=\\lim_{n\\to\\infty}\\frac1{2^n}I(r^{2^n})=0\\).</p><p>ii) 当\\(|r|>1\\)时,\\[I(r)=\\int_0^\\pi\\left(\\log r^2+\\log\\left(1-\\frac2r\\cos x+\\frac1{r^2}\\right)\\right)dx=2\\pi\\log|r|.\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T6.4.5"
    ]
  },
  {
    "id": "T6.5.1",
    "kind": "thm",
    "section": "s6.5",
    "order": 10,
    "label": "定理 6.5.1",
    "title": "Darboux 和与可积的充要条件",
    "source": "讲义 p.149–150",
    "sourcePages": [
      159,
      160
    ],
    "sourceFormat": "latex",
    "idea": [
      "从上下和夹逼可积性；把大振幅区间与小区间分开，分别用总长度小和振幅小控制 Darboux 和差。"
    ],
    "techniques": [
      "tech-darboux-sums",
      "tech-partition"
    ],
    "links": {
      "prereq": [],
      "related": [
        "C6.5.1"
      ],
      "problems": [
        "H6.5"
      ]
    },
    "body": "<p>设\\(f\\) 为\\([a, b]\\) 上的有界函数, 如果对任意给定的\\(\\varepsilon > 0,\\) 存在\\(\\delta > 0\\) 使得对\\([a, b]\\) 的任意</p><p>宽度小于\\(\\delta\\) 的分割\\[P : a = x_{0} < x_{1} < \\cdots < x_{n} = b\\]总有\\[\\sum ^{n}_{i=1}\\omega (f; \\Delta _{i})\\Delta x_{i} < \\varepsilon ,\\]其中\\(\\Delta _{i} = [x_{i-1}, x_{i}], \\Delta x_{i} = x_{i} -x_{i-1},\\) 则\\(f \\in R([a, b]).\\)</p>",
    "proof": "<p>对于\\([a, b]\\) 的带标记点的分割\\((P, \\xi ),\\) 记其相应的Riemann 和为\\(S(P, \\xi )\\) 或\\(S(f; P, \\xi ).\\) 我们要证明对任意给定的\\(\\varepsilon > 0,\\) 存在\\(\\delta > 0\\) 使得对于\\([a, b]\\) 的任意带标记点的分割\\((P, \\xi )\\) 以及\\((P', \\xi '),\\) 只要\\(\\lVert P\\rVert , \\lVert P'\\rVert < \\delta\\) 就有\\[|S(P, \\xi ) -S(P', \\xi ')| < \\varepsilon .\\]由此利用Cauchy 判别法容易知道极限\\(\\lim _{\\lVert P\\rVert \\to 0}S(P, \\xi )\\) 存在, 也即\\(f \\in R([a, b]).\\)</p><p>为证明上述性质, 我们对\\([a, b]\\) 的任意给定的分割\\[P : a = x_{0} < x_{1} < \\cdots < x_{n} = b\\]考虑其任意的加细分割\\[P˜ : a = x_{0} = x_{1,0} < x_{11} < \\cdots < x_{1m_{1}} = x_{1}\\]\\[\\begin{gathered}= x_{2,0} < x_{21} < \\cdots < x_{2m_{2}} = x_{2} =\\\\x_{3,0} < \\cdots < x_{nm_{n}} = b,\\end{gathered}\\]则对\\(P\\) 以及\\(P˜\\) 的任意标记点\\(\\xi , \\xi ˜,\\) 相应的Riemann 和有性质\\[\\begin{gathered}|S( ˜P, ˜\\xi ) -S(P, \\xi )| =|\\sum ^{n}_{i=1}\\sum ^{m_{i}}_{j=1}f(\\xi ˜_{ij})\\Delta x_{ij} -\\sum ^{n}_{i=1}f(\\xi _{i})\\Delta x_{i}|\\\\=|\\sum ^{n}_{i=1}\\sum ^{m_{i}}_{j=1}[f(\\xi ˜_{ij}) -f(\\xi _{i})]\\Delta x_{ij}|\\\\\\leqslant \\sum ^{n}_{i=1}\\omega (f; \\Delta _{i})\\Delta x_{i}.\\end{gathered}\\]由此利用定理条件可知, 对任意给定的\\(\\varepsilon > 0,\\) 存在\\(\\delta > 0,\\) 使得当\\([a, b]\\) 的分割\\(P\\) 的宽度小于\\(\\delta\\) 时,对\\(P\\) 的任意加细\\(P˜\\) 我们有\\[|S( ˜P, ˜\\xi ) -S(P, \\xi )| < \\frac{1}{2}\\varepsilon .\\]故当\\([a, b]\\) 的分割\\(P, P'\\) 的宽度都小于\\(\\delta\\) 时, 如取\\(P˜ = P \\cup P',\\) 则有\\(|\\)\\[\\begin{gathered}|S(P, \\xi ) -S(P', \\xi ')| \\leqslant |S(P, \\xi ) -S( ˜P, ˜\\xi )| +|S( ˜P, ˜\\xi ) -S(P', \\xi ')\\\\< \\frac{1}{2}\\varepsilon + \\frac{1}{2}\\varepsilon = \\varepsilon .\\end{gathered}\\]定理证毕.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "C6.5.1",
    "kind": "cor",
    "section": "s6.5",
    "order": 20,
    "label": "推论 6.5.1",
    "title": "连续函数可积",
    "source": "讲义 p.150",
    "sourcePages": [
      160
    ],
    "sourceFormat": "latex",
    "idea": [
      "从上下和夹逼可积性；把大振幅区间与小区间分开，分别用总长度小和振幅小控制 Darboux 和差。"
    ],
    "techniques": [
      "tech-darboux-sums",
      "tech-partition"
    ],
    "links": {
      "prereq": [
        "T6.5.1"
      ],
      "related": [
        "C6.5.2"
      ],
      "problems": [
        "H6.5"
      ]
    },
    "body": "<p>如\\(f \\in C([a, b]),\\) 则\\(f \\in R([a, b]).\\)</p>",
    "proof": "<p>对任意给定的\\(\\varepsilon > 0,\\) 由\\(f\\) 在\\([a, b]\\) 上的一致连续性可知存在\\(\\delta > 0\\) 使得当\\(x_{1}, x_{2} \\in [a, b]\\) 且\\(|x_{1} -x_{2}| < \\delta\\) 时有\\[\\omega (f; [x_{1}, x_{2}]) <\\frac{\\varepsilon }{b -a}.\\]由此可知, 对\\([a, b]\\) 的任意分割\\[P : a = x_{0} < x_{1} < \\cdots < x_{n} = b,\\]只要\\(\\lVert P\\rVert < \\delta ,\\) 就有\\[\\sum ^{n}_{i=1}\\omega (f; \\Delta _{i})\\Delta x_{i} <\\frac{\\varepsilon }{b -a}\\sum ^{n}_{i=1}\\Delta x_{i} = \\varepsilon .\\]故由上述定理可知推论结论成立.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "C6.5.2",
    "kind": "cor",
    "section": "s6.5",
    "order": 30,
    "label": "推论 6.5.2",
    "title": "单调有界函数可积",
    "source": "讲义 p.150–151",
    "sourcePages": [
      160,
      161
    ],
    "sourceFormat": "latex",
    "idea": [
      "从上下和夹逼可积性；把大振幅区间与小区间分开，分别用总长度小和振幅小控制 Darboux 和差。"
    ],
    "techniques": [
      "tech-darboux-sums",
      "tech-partition"
    ],
    "links": {
      "prereq": [
        "C6.5.1"
      ],
      "related": [
        "C6.5.3"
      ],
      "problems": [
        "H6.5"
      ]
    },
    "body": "<p>设\\(f\\) 为\\([a, b]\\) 上的有界函数, 且在\\([a, b]\\) 上除了有限个点外连续, 则\\(f \\in R([a, b]).\\)</p>",
    "proof": "<p>记\\(\\omega (f; [a, b]) = M,\\) 设\\(f\\) 在\\([a, b]\\) 上有间断点\\(y_{1}, \\cdots , y_{k}.\\) 对任意给定的\\(\\varepsilon > 0,\\) 取\\(\\delta _{1} =\\frac{\\varepsilon }{8kM}.\\)作\\(y_{i}\\) 的邻域\\(I_{i} = (y_{i} -\\delta _{1}, y_{i} + \\delta _{1}),\\) 则\\(I = [a, b] \\setminus \\cup ^{k}_{i=1}I_{i}\\) 为有限多个区间的并, 故\\(f\\) 在\\(I\\) 上一致连续. 因此对上述\\(\\varepsilon ,\\) 存在\\(\\delta _{2} > 0,\\) 使得对\\(I\\) 中的任一子区间\\(\\Delta\\)只要其长度小于\\(\\delta _{2}\\) 就有\\[\\omega (f; \\Delta ) <\\frac{\\varepsilon }{2(b -a)}.\\]</p><p>现设\\(P\\) 为\\([a, b]\\) 的一个分割\\(, \\lVert P\\rVert < \\delta = \\min (\\delta _{1}, \\delta _{2}),\\) 则\\[\\begin{gathered}\\sum ^{n}_{i=1}\\omega (f; \\Delta _{i})\\Delta x_{i} =\\\\_{\\Delta }\\sum_{i\\subset I}^{o}mega (f; \\Delta _{i})\\Delta x_{i} +\\\\_{\\Delta _{i}\\cap }\\sum _{(\\cup I_{j})\\ne \\varnothing }\\omega (f; \\Delta _{i})\\Delta x_{i}\\end{gathered}\\]\\[\\begin{gathered}<\\frac{\\varepsilon }{2(b -a)}\\sum ^{n}_{i=1}\\Delta x_{i} + M \\cdot k \\cdot (2\\delta _{1} +\\\\2\\delta )\\end{gathered}\\]\\[< \\frac{1}{2}\\varepsilon + M \\cdot k \\cdot 4\\delta _{1} = \\varepsilon .\\]因此\\(f \\in R([a, b]).\\) 推论得证.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "C6.5.3",
    "kind": "cor",
    "section": "s6.5",
    "order": 40,
    "label": "推论 6.5.3",
    "title": "有限个间断点的有界函数可积",
    "source": "讲义 p.151",
    "sourcePages": [
      161
    ],
    "sourceFormat": "latex",
    "idea": [
      "从上下和夹逼可积性；把大振幅区间与小区间分开，分别用总长度小和振幅小控制 Darboux 和差。"
    ],
    "techniques": [
      "tech-darboux-sums",
      "tech-partition"
    ],
    "links": {
      "prereq": [
        "C6.5.2"
      ],
      "related": [
        "D6.5.1"
      ],
      "problems": [
        "H6.5"
      ]
    },
    "body": "<p>闭区间上的单调函数在此区间上可积.</p>",
    "proof": "<p>由于\\(f\\) 单调, 故\\(\\omega (f; [a, b]) = |f(b) -f(a)|.\\) 不妨设\\(f(a) = f(b).\\) 对任意给定的\\(\\varepsilon > 0,\\) 取\\(\\delta = \\varepsilon / |f(b) -f(a)|,\\) 则对\\([a, b]\\) 的任意分割\\(P,\\) 只要\\(\\lVert P\\rVert < \\delta\\) 就有\\[\\sum ^{n}_{i=1}\\omega (f; \\Delta _{i})\\Delta x_{i} \\leqslant \\delta \\sum ^{n}_{i=1}\\omega (f; \\Delta _{i}) = \\delta \\omega (f; [a, b]) = \\varepsilon .\\]因此\\(f \\in R([a, b]).\\)</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "D6.5.1",
    "kind": "def",
    "section": "s6.5",
    "order": 50,
    "label": "定义 6.5.1",
    "title": "零测集",
    "source": "讲义 p.151",
    "sourcePages": [
      161
    ],
    "sourceFormat": "latex",
    "idea": [
      "从上下和夹逼可积性；把大振幅区间与小区间分开，分别用总长度小和振幅小控制 Darboux 和差。"
    ],
    "techniques": [
      "tech-darboux-sums",
      "tech-partition"
    ],
    "links": {
      "prereq": [
        "C6.5.3"
      ],
      "related": [
        "L6.5.1"
      ],
      "problems": [
        "H6.5"
      ]
    },
    "body": "<p>设\\(f : [a, b] \\to \\mathbb{R}\\) 有界\\(, P\\) 是\\([a, b]\\) 的一个分割. 记</p><p>\\[m_{i} = \\inf _{x\\in \\Delta _{i}}f(x),M_{i} = \\sup _{x\\in \\Delta _{i}}f(x).\\]我们分别称\\[S(f; P) =\\sum ^{n}_{i=1}m_{i}\\Delta x_{i},S¯(f; P) =\\sum ^{n}_{i=1}M_{i}\\Delta x_{i}\\]为\\(f\\) 在\\([a, b]\\) 上关于分割\\(P\\) 的Darboux 下和与Darboux 上和.</p><p>由上述定义可知, 对\\([a, b]\\) 的任意带标记点的分割\\((P, \\xi )\\) 总有\\[S(f; P) \\leqslant S(f; P, \\xi ) \\leqslant S¯(f; P).\\]</p>"
  },
  {
    "id": "L6.5.1",
    "kind": "lem",
    "section": "s6.5",
    "order": 60,
    "label": "引理 6.5.1",
    "title": "零测集的闭子集与可数并",
    "source": "讲义 p.151–152",
    "sourcePages": [
      161,
      162
    ],
    "sourceFormat": "latex",
    "idea": [
      "从上下和夹逼可积性；把大振幅区间与小区间分开，分别用总长度小和振幅小控制 Darboux 和差。"
    ],
    "techniques": [
      "tech-darboux-sums",
      "tech-partition"
    ],
    "links": {
      "prereq": [
        "D6.5.1"
      ],
      "related": [
        "D6.5.2"
      ],
      "problems": [
        "H6.5"
      ]
    },
    "body": "<p>我们有</p><p>\\[S(f; P) = \\inf _{\\xi }S(f; P, \\xi ),S¯(f; P) = \\sup _{\\xi }S(f; P, \\xi ).\\]</p>",
    "proof": "<p>对任意给定的\\(\\varepsilon > 0,\\) 由\\(m_{i}\\) 的定义可知存在分割\\(P\\) 的标记点\\(\\xi = (\\xi _{1}, \\cdots , \\xi _{n})\\) 使得\\[f(\\xi _{i}) < m_{i} +\\frac{\\varepsilon }{b -a}.\\]</p><p>因此我们得到\\[S(f; P, \\xi ) < S(f; P) + \\varepsilon .\\]由此关系式以及\\(S(f; P) \\leqslant S(f; P, \\xi )\\) 既知\\(S(f; P) = \\inf ^{\\xi } S(f; P, \\xi ).\\)</p><p>同理可证\\(S¯(f; P) = \\sup ^{\\xi } S(f; P, \\xi ).\\)</p><p>对\\([a, b]\\) 的任意两个分割\\(P, P',\\) 易知成立如下不等式:\\[S(f; P) \\leqslant S(f; P \\cup P') \\leqslant S¯(f; P \\cup P') \\leqslant S¯(f; P').\\]故集合</p><p>\\(\\{S(f; P) | P\\) 为\\([a, b]\\) 的分割\\(\\},\\{S ¯(f; P) | P\\) 为\\([a, b]\\) 的分割\\(\\}\\)分别有上界与下界, 因此我们可以定义\\[I = \\sup _{P}S(f; P),I¯ = \\inf _{P}S¯(f; P).\\]</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "D6.5.2",
    "kind": "def",
    "section": "s6.5",
    "order": 70,
    "label": "定义 6.5.2",
    "title": "振幅与振幅和",
    "source": "讲义 p.152",
    "sourcePages": [
      162
    ],
    "sourceFormat": "latex",
    "idea": [
      "从上下和夹逼可积性；把大振幅区间与小区间分开，分别用总长度小和振幅小控制 Darboux 和差。"
    ],
    "techniques": [
      "tech-darboux-sums",
      "tech-partition"
    ],
    "links": {
      "prereq": [
        "L6.5.1"
      ],
      "related": [
        "T6.5.2"
      ],
      "problems": [
        "H6.5"
      ]
    },
    "body": "<p>定义\\(6.5.2. I\\) 和\\(I¯\\) 分别称为\\(f\\) 的下积分与上积分, 我们也往往将它们分别记为</p><p>\\[\\int _{a}^{b}f(x) dx,\\int _{a}^{b}f(x) dx.\\]</p>"
  },
  {
    "id": "T6.5.2",
    "kind": "thm",
    "section": "s6.5",
    "order": 80,
    "label": "定理 6.5.2",
    "title": "用振幅和判别可积性",
    "source": "讲义 p.152–153",
    "sourcePages": [
      162,
      163
    ],
    "sourceFormat": "latex",
    "idea": [
      "从上下和夹逼可积性；把大振幅区间与小区间分开，分别用总长度小和振幅小控制 Darboux 和差。"
    ],
    "techniques": [
      "tech-darboux-sums",
      "tech-partition"
    ],
    "links": {
      "prereq": [
        "D6.5.2"
      ],
      "related": [
        "T6.5.3"
      ],
      "problems": [
        "H6.5"
      ]
    },
    "body": "<p>我们有关系</p><p>\\[\\begin{gathered}I =\\lim _{\\lVert P\\rVert \\to 0}S(f; P),I¯ =\\\\\\lim _{\\lVert P\\rVert \\to 0}S¯(f; P).\\end{gathered}\\]</p>",
    "proof": "<p>为得到定理的第一个等式, 我们要证明对任意给定的\\(\\varepsilon > 0,\\) 存在\\(\\delta > 0\\) 使得当\\(\\lVert P\\rVert < \\delta\\) 时\\[I -\\varepsilon \\leqslant S(f; P) \\leqslant I.\\]由下积分\\(I\\) 的定义我们知道, 对任意给定的\\(\\varepsilon > 0,\\) 存在\\([a, b]\\) 的分割\\(P_{0},\\) 使得\\[I -\\frac{\\varepsilon }{2} < S(f; P_{0}).\\]设\\(P_{0}\\) 有\\(k\\) 个分割点(不计端点\\(a, b),\\) 则对\\([a, b]\\) 的任意分割\\(P\\) 我们有\\[S(f; P \\cup P_{0}) -S(f; P) \\leqslant k\\omega (f; [a, b]) \\cdot \\lVert P\\rVert ,\\]因此\\[\\begin{gathered}S(f; P) \\geqslant S(f; P \\cup P_{0}) -kM\\lVert P\\rVert \\geqslant S(f; P_{0}) -kM\\lVert P\\rVert \\\\> I -_{\\varepsilon }\\frac{\\varepsilon }{2} -kM\\lVert P\\rVert .\\end{gathered}\\]这里\\(M = \\omega (f; [a, b]).\\) 现取\\(\\delta =_{2kM} ,\\) 则当\\(\\lVert P\\rVert < \\delta\\) 时, 我们有\\[I \\geqslant S(f; P) > I -\\varepsilon ,\\]由此可知\\[\\lim _{\\lVert P\\rVert \\to 0}S(f; P) = I.\\]同理可证\\[\\lim _{\\lVert P\\rVert \\to 0}S¯(f; P) = I.¯\\]定理证毕.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T6.5.3",
    "kind": "thm",
    "section": "s6.5",
    "order": 90,
    "label": "定理 6.5.3（Darboux）",
    "title": "Darboux 定理",
    "source": "讲义 p.153",
    "sourcePages": [
      163
    ],
    "sourceFormat": "latex",
    "idea": [
      "从上下和夹逼可积性；把大振幅区间与小区间分开，分别用总长度小和振幅小控制 Darboux 和差。"
    ],
    "techniques": [
      "tech-darboux-sums",
      "tech-partition"
    ],
    "links": {
      "prereq": [
        "T6.5.2"
      ],
      "related": [
        "C6.5.4"
      ],
      "problems": [
        "H6.5"
      ]
    },
    "body": "<p>有界函数\\(f : [a, b] \\to \\mathbb{R}\\) 在\\([a, b]\\) 上可积的充要条件是\\(I = I¯.\\)</p>",
    "proof": "<p>对\\([a, b]\\) 的任意分割\\((P, \\xi ),\\) 我们有\\[S(f; P) \\leqslant S(f; P, \\xi ) \\leqslant S¯(f; P).\\]因此, 如果\\(I = I¯,\\) 则\\[\\lim _{\\lVert P\\rVert \\to 0}S(f; P, \\xi ) = I = I,¯\\]故\\(f \\in R([a, b]).\\)</p><p>反之, 假设\\(f \\in R([a, b]),\\) 我们来证明\\(I = \\lim ^{\\lVert P\\rVert \\to 0} S(f; P, \\xi ).\\) 对任意给定的\\(\\varepsilon > 0,\\) 由\\(S(f; P)\\)的定义可知, 对\\([a, b]\\) 的任意分割\\(P,\\) 总存在标记点\\(\\xi '\\) 使得\\[S(f; P, \\xi ') < S(f; P) + \\varepsilon ,\\]故\\[\\lim _{\\lVert P\\rVert \\to 0}S(f; P, \\xi ') \\leqslant I + \\varepsilon ,\\]因此由\\[I \\leqslant \\lim _{\\lVert P\\rVert \\to 0}S(f; P, \\xi ')\\]可知\\[\\begin{gathered}\\lim _{\\lVert P\\rVert \\to 0}S(f; P, \\xi ') =\\\\\\lim _{\\lVert P\\rVert \\to 0}S(f; P, \\xi ) = I.\\end{gathered}\\]同理可证\\[\\lim _{\\lVert P\\rVert \\to 0}S(f; P, \\xi ) = I,¯\\]因此我们得到\\(I = I¯.\\) 定理证毕.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "C6.5.4",
    "kind": "cor",
    "section": "s6.5",
    "order": 100,
    "label": "推论 6.5.4",
    "title": "Darboux 上下积分相等",
    "source": "讲义 p.153",
    "sourcePages": [
      163
    ],
    "sourceFormat": "latex",
    "idea": [
      "从上下和夹逼可积性；把大振幅区间与小区间分开，分别用总长度小和振幅小控制 Darboux 和差。"
    ],
    "techniques": [
      "tech-darboux-sums",
      "tech-partition"
    ],
    "links": {
      "prereq": [
        "T6.5.3"
      ],
      "related": [],
      "problems": [
        "H6.5"
      ]
    },
    "body": "<p>有界函数\\(f : [a, b] \\to \\mathbb{R}\\) 在\\([a, b]\\) 上可积当且仅当</p><p>\\[\\begin{gathered}\\lim _{\\lVert P\\rVert \\to 0}\\sum ^{n}_{i=1}\\omega (f; \\Delta _{i})\\Delta x_{i} =\\\\0.\\end{gathered}\\]</p>",
    "proofNote": "讲义在本条位置未独立展开完整证明；本页保留这一范围，不把证明思路冒充教材原证。可结合关联原理与《习题课讲义》对应命题继续核对。",
    "proofSrc": "omitted"
  },
  {
    "id": "D6.6.1",
    "kind": "def",
    "section": "s6.6",
    "order": 10,
    "label": "定义 6.6.1",
    "title": "Lebesgue 零测集",
    "source": "讲义 p.154",
    "sourcePages": [
      164
    ],
    "sourceFormat": "checked",
    "idea": [
      "用振幅刻画连续点，再用零测集覆盖间断点；Riemann–Lebesgue 引理先用阶梯函数，再以可积性逼近。"
    ],
    "techniques": [
      "tech-lebesgue-criterion",
      "tech-approximation"
    ],
    "links": {
      "prereq": [],
      "related": [
        "L6.6.1"
      ],
      "problems": [
        "E6.6.1",
        "H6.6"
      ]
    },
    "body": "<p>称\\(A\\subset\\mathbb R\\)为一(Lebesgue)零测集, 如果对任意给定的\\(\\varepsilon>0\\), 存在至多可数个开区间\\(\\{I_n\\}_{n\\geqslant1}\\)使得\\[\\bigcup_{n\\geqslant1}I_n\\supset A\\]并且\\(\\sum_{n\\geqslant1}|I_n|<\\varepsilon\\).</p>"
  },
  {
    "id": "E6.6.1",
    "kind": "ex",
    "section": "s6.6",
    "order": 100,
    "label": "例 6.6.1",
    "title": "零测集的例子",
    "source": "讲义 p.154",
    "sourcePages": [
      164
    ],
    "sourceFormat": "latex",
    "idea": [
      "用振幅刻画连续点，再用零测集覆盖间断点；Riemann–Lebesgue 引理先用阶梯函数，再以可积性逼近。"
    ],
    "techniques": [
      "tech-lebesgue-criterion",
      "tech-approximation"
    ],
    "links": {
      "uses": [
        "T6.6.3"
      ],
      "related": [
        "E6.6.1"
      ],
      "problems": [
        "H6.6"
      ]
    },
    "problem": "<p>任一有限点集、可数点集是零测集; 至多可数个零测集的并集是零测集; 区间\\([a, b]\\) 不是零</p><p>测集, 其中\\(a \\ne b.\\)</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T6.6.3"
    ]
  },
  {
    "id": "L6.6.1",
    "kind": "lem",
    "section": "s6.6",
    "order": 20,
    "label": "引理 6.6.1",
    "title": "连续点与振幅",
    "source": "讲义 p.154",
    "sourcePages": [
      164
    ],
    "sourceFormat": "latex",
    "idea": [
      "用振幅刻画连续点，再用零测集覆盖间断点；Riemann–Lebesgue 引理先用阶梯函数，再以可积性逼近。"
    ],
    "techniques": [
      "tech-lebesgue-criterion",
      "tech-approximation"
    ],
    "links": {
      "prereq": [
        "D6.6.1"
      ],
      "related": [
        "T6.6.1"
      ],
      "problems": [
        "E6.6.1",
        "H6.6"
      ]
    },
    "body": "<p>定义在\\(\\Omega \\subset \\mathbb{R}\\) 上的函数\\(f\\) 在\\(x \\in \\Omega\\)处连续当且仅当\\(\\omega (f; x) = 0.\\) 其中\\(f\\) 在\\(x\\) 处的振</p><p>幅\\(\\omega (f; x)\\) 由(2.7.2) 定义, 也即\\[\\omega (f; x) = \\lim _{r\\to 0^{+}}\\omega (f; U_{\\Omega }(x, r)).\\]</p>",
    "proof": "<p>如果\\(f\\) 在\\(x\\) 处连续, 则对任意给定的\\(\\varepsilon > 0,\\) 存在\\(\\delta > 0\\) 使得当\\(y \\in U_{\\Omega }(x, \\delta )\\) 时\\(, |f(y) -f(x)| <\\)\\(\\frac{1}{2}\\varepsilon .\\) 由此可知\\(\\omega (f; U_{\\Omega }(x, \\delta )) \\leqslant \\varepsilon ,\\) 故\\(\\omega (f; x) = 0.\\)</p><p>反之, 如\\(\\omega (f; x) = 0,\\) 则对任意给定的\\(\\varepsilon > 0,\\) 存在\\(\\delta > 0,\\) 使得当\\(0 < r < \\delta\\) 时成立\\[\\omega (f; U_{\\Omega }(x, r)) < \\varepsilon ,\\]故当\\(y \\in U_{\\Omega }(x, r)\\) 时总有\\[|f(x) -f(y)| < \\varepsilon ,\\]从而\\(f\\) 在\\(x\\) 处连续.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T6.6.1",
    "kind": "thm",
    "section": "s6.6",
    "order": 30,
    "label": "定理 6.6.1（Lebesgue）",
    "title": "Lebesgue 可积性判别法",
    "source": "讲义 p.154–156",
    "sourcePages": [
      164,
      165,
      166
    ],
    "sourceFormat": "latex",
    "idea": [
      "用振幅刻画连续点，再用零测集覆盖间断点；Riemann–Lebesgue 引理先用阶梯函数，再以可积性逼近。"
    ],
    "techniques": [
      "tech-lebesgue-criterion",
      "tech-approximation"
    ],
    "links": {
      "prereq": [
        "L6.6.1"
      ],
      "related": [
        "T6.6.2"
      ],
      "problems": [
        "E6.6.1",
        "H6.6"
      ]
    },
    "body": "<p>设\\(f\\) 为\\([a, b]\\) 上的有界函数, 则\\(f \\in R([a, b])\\) 当且仅当\\(f\\) 在\\([a, b]\\) 上几乎处</p><p>处连续, 即\\(f\\) 在\\([a, b]\\) 上的不连续点构成的集合为零测集.</p>",
    "proof": "<p>设\\(M\\) 为\\(|f|\\) 在\\([a, b]\\) 上的一个上界. 我们先来证明充分性. 记\\(D(f)\\) 为\\(f\\) 在\\([a, b]\\) 上的不连续点构成的集合, 由于其为零测集, 故对任意给定的\\(\\varepsilon > 0,\\) 存在\\(D(f)\\) 的一个开覆盖\\(\\{U_{i}\\}_{i\\in \\Gamma }\\) 使得\\[\\sum _{i\\in \\Gamma }|U_{i}| <\\frac{\\varepsilon }{4M}.\\]</p><p>这里\\(\\Gamma\\) 为一有限或可数的指标集\\(, U_{i}\\) 为开区间. 另一方面, 对任意给定的\\(x \\in [a, b] \\setminus D(f),\\) 由上述引理可知存在\\(x\\) 的邻域\\(V_{x} = (x -\\delta (x), x + \\delta (x))\\) 使得\\[\\omega (f; V_{x}) <\\frac{\\varepsilon }{2(b -a)}.\\]由此我们得到两个开集簇\\[A_{1} = \\{V_{x} | x \\in [a, b] \\setminus D(f)\\},A_{2} = \\{U_{i} | i \\in \\Gamma \\},\\]它们构成了\\([a, b]\\) 的一个开覆盖, 故存在Lebesgue 数\\(\\delta > 0\\) 使得对\\([a, b]\\) 中的任一子区间\\(\\Delta ,\\) 只要其宽度\\(|\\Delta |\\) 小于\\(\\delta ,\\) 就有\\(A_{1}\\) 或\\(A_{2}\\) 中的开区间包含\\(\\Delta .\\)</p><p>现对\\([a, b]\\) 的任一宽度小于\\(\\delta\\) 的分割\\[P : a = x_{0} < x_{1} < \\cdots < x_{n} = b,\\]我们有\\[\\begin{gathered}\\sum ^{n}_{i=1}\\omega (f; \\Delta _{i})\\Delta x_{i} =\\\\_{\\Delta _{i}\\subset }\\sum _{V_{x}\\in A_{1}}\\omega (f; \\Delta _{i})\\Delta x_{i} +\\\\_{\\Delta _{i}\\subset }\\sum _{U_{j}\\in A_{2}}\\omega (f; \\Delta _{i})\\Delta x_{i}\\end{gathered}\\]\\[\\leqslant \\frac{\\varepsilon }{2(b -a)}(b -a) + 2M\\frac{\\varepsilon }{4M} = \\varepsilon .\\]因此由定理6.5.1 可知\\(f \\in R([a, b]).\\)</p><p>下面我们来证明必要性. 对任意给定的\\(f \\in R([a, b]),\\) 我们要证明\\(D(f)\\) 是零测集. 记\\[D_{\\delta }(f) = \\{x \\in [a, b] | \\omega (f; x) \\geqslant \\delta \\},\\]则我们有\\[D(f) =_{n}\\bigcup _{\\geqslant 1}D_{1/n}(f).\\]因此, 为证明\\(D(f)\\) 为一零测集, 我们只要对任意\\(\\delta > 0\\) 证明\\(D_{\\delta }(f)\\) 为一零测集.</p><p>现设\\(\\delta > 0,\\) 则对任意给定的\\(\\varepsilon > 0,\\) 由\\(f\\) 的可积性可知存在\\([a, b]\\) 的一个分割\\[P : a = x_{0} < x_{1} < \\cdots < x_{n} = b\\]使得\\[\\sum ^{n}_{i=1}\\omega (f; \\Delta _{i})\\Delta x_{i} < \\frac{1}{2}\\delta \\varepsilon .\\]故有\\[{}_{\\omega (f}\\sum _{;\\Delta _{i})\\geqslant \\delta }\\Delta x_{i} \\leqslant \\frac{1}{\\delta }_{\\omega (f}\\sum _{;\\Delta _{i})\\geqslant \\delta }\\omega (f; \\Delta _{i})\\Delta x_{i} \\leqslant \\frac{1}{\\delta }\\sum ^{n}_{i=1}\\omega (f; \\Delta _{i})\\Delta x_{i} < \\frac{1}{2}\\varepsilon .\\]对任意\\(y \\in D_{\\delta }(f),\\) 如果\\(y\\) 不是任一\\(\\Delta _{i}\\) 的端点, 则必存在某一\\(1 \\leqslant j \\leqslant n\\) 使得\\(y \\in (x_{j-1}, x_{j}).\\) 此时\\[\\omega (f; \\Delta _{j}) \\geqslant \\omega (f; y) \\geqslant \\delta ,\\]故\\(y \\in \\int _{\\omega (f;\\Delta _{i})\\geqslant \\delta } \\Delta _{i},\\) 因此\\[D_{\\delta }(f) \\subset ()_{\\omega (f;\\Delta }\\bigcup _{i)\\geqslant \\delta }\\Delta _{i}||\\cup \\{x_{i} | i = 0, 1, \\cdots , n\\}.\\]</p><p>由于\\(\\sum _{\\omega (f;\\Delta _{i})\\geqslant \\delta } \\Delta x_{i} \\leqslant \\frac{1}{2}\\varepsilon ,\\) 故必存在有限个开区间\\(I_{1}, \\cdots , I_{m}\\) 覆盖\\(D_{\\delta }(f)\\) 并且\\[\\sum ^{m}_{i=1}|I_{i}| < \\varepsilon .\\]因此\\(D_{\\delta }(f)\\) 为零测集, 从而\\(D(f)\\) 也是零测集. 定理证毕.</p><p>利用上述Lebesgue 定理可知函数的如下性质:</p><ol class=\"tex-enumerate\" start=\"1\"><li><p>如\\(f \\in R([a, b]),\\) 则\\(|f| \\in R([a, b]),\\) 并且\\(|\\int _{a}^{b} f(x) dx| \\leqslant \\int _{a}^{b} |f(x)| dx.\\)</p></li><li><p>如\\(f \\in R([a, b]),\\) 则对任意\\(c \\in (a, b)\\) 我们有\\(f|_{[a,c]} \\in R[a, c], f|_{[c,b]} \\in R[c, b],\\) 并且\\[\\int _{a}^{b}f(x) dx =\\int _{a}^{c}f(x) dx +\\int _{c}^{b}f(x) dx.\\]</p></li><li><p>如果\\(f, g \\in R([a, b]),\\) 则\\(f \\cdot g \\in R([a, b]).\\)</p></li></ol>",
    "proofSrc": "textbook"
  },
  {
    "id": "T6.6.2",
    "kind": "thm",
    "section": "s6.6",
    "order": 40,
    "label": "定理 6.6.2（积分第二中值定理）",
    "title": "积分第二中值定理",
    "source": "讲义 p.156–157",
    "sourcePages": [
      166,
      167
    ],
    "sourceFormat": "latex",
    "idea": [
      "用振幅刻画连续点，再用零测集覆盖间断点；Riemann–Lebesgue 引理先用阶梯函数，再以可积性逼近。"
    ],
    "techniques": [
      "tech-lebesgue-criterion",
      "tech-approximation"
    ],
    "links": {
      "prereq": [
        "T6.6.1"
      ],
      "related": [
        "T6.6.3"
      ],
      "problems": [
        "E6.6.1",
        "H6.6"
      ]
    },
    "body": "<p>设\\(f \\in R([a, b]), g\\) 为\\([a, b]\\) 上的单调函数. 则存在\\(\\xi \\in [a, b]\\) 使得</p><p>\\[\\int _{a}^{b}f(x)g(x) dx = g(a)\\int _{a}^{\\xi }f(x) dx + g(b)\\int _{\\xi }^{b}f(x) dx.\\]</p>",
    "proof": "<p>不妨假设\\(g\\) 单调递增. 定义函数\\(G: [a, b] \\to \\mathbb{R}\\) 使得\\(G(x) = g(b) -g(x),\\) 则\\(g\\) 单调递减且\\(G(a) \\geqslant 0, G(b) = 0.\\) 为证明定理, 我们需要证明存在\\(\\xi \\in [a, b]\\) 使得\\[\\int _{a}^{b}f(x)G(x) dx = G(a)\\int _{a}^{\\xi }f(x) dx.\\tag{6.6.1}\\]记\\(F(x) =\\int _{a}^{x} f(t) dt, m = \\min _{x\\in [a,b]} F(x), M = \\max _{x\\in [a,b]} F(x).\\) 由于\\(F\\) 连续, 故为证明等式(6.6.1)我们只要证明不等式\\[mG(a) \\leqslant \\int _{a}^{b}f(x)G(x) dx \\leqslant MG(a).(6.6.2)\\]为此, 我们考虑\\([a, b]\\) 的分割\\[P : a = x_{0} < x_{1} < \\cdots < x_{n} = b,\\]则等式(6.6.1) 左端的有如下表示:\\[\\begin{gathered}\\int _{a}^{b}f(x)G(x) dx =\\sum ^{n}_{i=1}\\int _{x_{i}}^{x_{-}i}{}_{1}f(x)G(x) dx\\\\=\\sum ^{n}_{i=1}\\int _{x_{i}}^{x_{-}i}{}_{1}f(x)G(x_{i-1}) dx +\\sum ^{n}_{i=1}\\int _{x_{i}}^{x_{-}i}{}_{1}f(x)(G(x) -G(x_{i-1})) dx.(6.6.3)\\end{gathered}\\]上式右端第一项可以表示为\\[\\begin{gathered}\\sum ^{n}_{i=1}\\int _{x_{i}}^{x_{-}i}{}_{1}f(x)G(x_{i-1}) dx =\\sum ^{n}_{i=1}G(x_{i-1})(F(x_{i}) -F(x_{i-1}))\\\\=\\sum ^{n}_{i=1}F(x_{i})(G(x_{i-1}) -G(x_{i})).\\end{gathered}\\]</p><p>由于\\(G\\) 单调递减且\\(G(b) = 0,\\) 故有\\[mG(a) \\leqslant \\sum ^{n}_{i=1}\\int _{x_{i}}^{x_{-}i}{}_{1}f(x)G(x_{i-1}) dx \\leqslant MG(a).\\]而另一方面, 等式(6.6.3) 右端的第二项有性质\\[|\\sum ^{n}_{i=1}\\int _{x_{i}}^{x_{-}i}{}_{1}f(x)(G(x) -G(x_{i-1})) dx|\\]\\[\\sum ^{n}_{i=1}\\]</p><p>\\(\\omega (G; \\Delta _{i})\\Delta x_{i} \\to 0 (\\)当\\(\\lVert P\\rVert \\to 0\\)时\\(),\\)\\[\\leqslant \\sup _{x\\in [a,b]}|f(x)|\\]因此不等式(6.6.2) 成立, 故定理得证.</p><p>用与证明上面定理类似的方法我们可以来证明Riemann-Lebesgue 引理.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T6.6.3",
    "kind": "thm",
    "section": "s6.6",
    "order": 50,
    "label": "定理 6.6.3（Riemann-Lebesgue 引理）",
    "title": "Riemann–Lebesgue 引理",
    "source": "讲义 p.157–158",
    "sourcePages": [
      167,
      168
    ],
    "sourceFormat": "latex",
    "idea": [
      "用振幅刻画连续点，再用零测集覆盖间断点；Riemann–Lebesgue 引理先用阶梯函数，再以可积性逼近。"
    ],
    "techniques": [
      "tech-lebesgue-criterion",
      "tech-approximation"
    ],
    "links": {
      "prereq": [
        "T6.6.2"
      ],
      "related": [],
      "problems": [
        "E6.6.1",
        "H6.6"
      ]
    },
    "body": "<p>设\\(f \\in R([a, b]),\\) 则</p><p>\\[\\begin{gathered}\\lim _{|\\lambda |\\to +\\infty }\\int _{a}^{b}f(x) \\cos \\lambda x dx =\\\\\\lim _{|\\lambda |\\to +\\infty }\\int _{a}^{b}f(x) \\sin \\lambda x dx = 0.\\end{gathered}\\]</p>",
    "proof": "<p>设\\(|f|\\) 有上界\\(M.\\) 对\\([a, b]\\) 的任意分割\\[P : a = x_{0} < x_{1} < \\cdots < x_{n} = b,\\]我们有\\[\\begin{gathered}I =\\int _{a}^{b}f(x) \\cos \\lambda x dx =\\sum ^{n}_{i=1}\\int _{x_{i}}^{x_{-}i}{}_{1}f(x) \\cos \\lambda x dx\\\\=\\sum ^{n}_{i=1}\\int _{x_{i}}^{x_{-}i}{}_{1}f(x_{i-1}) \\cos \\lambda x dx +\\sum ^{n}_{i=1}\\int _{x_{i}}^{x_{-}i}{}_{1}(f(x) -f(x_{i-1})) \\cos \\lambda x dx,\\end{gathered}\\]由此可知\\[|I| \\leqslant M\\frac{2n}{|\\lambda |} +\\sum ^{n}_{i=1}\\omega (f; \\Delta _{i})\\Delta x_{i}.\\]由\\(f\\) 的可积性我们知道, 对任意给定的\\(\\varepsilon > 0,\\) 总存在\\([a, b]\\) 分割\\(P\\) 使得\\[\\sum ^{n}_{i=1}\\omega (f; \\Delta _{i})\\Delta x_{i} < \\frac{\\varepsilon }{2}.\\]固定此分割\\(P,\\) 取\\(\\lambda _{0} =\\frac{4nM}{\\varepsilon },\\) 则当\\(|\\lambda | > \\lambda _{0}\\) 时我们有\\[\\begin{gathered}|I| \\leqslant \\frac{\\varepsilon }{2} + \\frac{\\varepsilon }{2} = \\varepsilon .\\\\\\lim _{|\\lambda |\\to +\\infty }\\int _{a}^{b}f(x) \\cos \\lambda x dx = 0.\\end{gathered}\\]因此我们有同理可证\\[\\lim _{|\\lambda |\\to +\\infty }\\int _{a}^{b}f(x) \\sin \\lambda x dx = 0.\\]定理证毕.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "D6.7.1",
    "kind": "def",
    "section": "s6.7",
    "order": 10,
    "label": "定义 6.7.1",
    "title": "无穷限反常积分",
    "source": "讲义 p.158",
    "sourcePages": [
      168
    ],
    "sourceFormat": "checked",
    "idea": [
      "先把反常积分写成正常积分的极限，明确奇点位置，再分别计算两端或各段的极限。"
    ],
    "techniques": [
      "tech-improper-limit",
      "tech-ftc"
    ],
    "links": {
      "prereq": [],
      "related": [
        "D6.7.2"
      ],
      "problems": [
        "E6.7.1",
        "E6.7.2",
        "H6.7"
      ]
    },
    "body": "<p>如果极限\\[\\lim_{b\\to+\\infty}\\int_a^bf(x)dx\\tag{6.7.1}\\]存在, 则称此极限为函数\\(f\\)在\\([a,+\\infty)\\)上的反常积分, 记之为\\(\\int_a^{+\\infty}f(x)dx\\).</p><p>注6.7.1. 即使上面的极限(6.7.1)不存在, 我们也通常使用符号\\(\\int_a^{+\\infty}f(x)dx\\), 并称之为\\(f\\)在\\([a,+\\infty)\\)上的反常积分(或广义积分). 如果极限(6.7.1)存在, 则称此反常积分收敛, 反之则称其为发散的. 我们也用同样的方式定义反常积分\\(\\int_{-\\infty}^af(x)dx\\)及其收敛性.</p>"
  },
  {
    "id": "E6.7.1",
    "kind": "ex",
    "section": "s6.7",
    "order": 100,
    "label": "例 6.7.1",
    "title": "无穷限积分计算",
    "source": "讲义 p.158",
    "sourcePages": [
      168
    ],
    "sourceFormat": "latex",
    "idea": [
      "先把反常积分写成正常积分的极限，明确奇点位置，再分别计算两端或各段的极限。"
    ],
    "techniques": [
      "tech-improper-limit",
      "tech-ftc"
    ],
    "links": {
      "uses": [
        "P6.7.1"
      ],
      "related": [
        "E6.7.1",
        "E6.7.2"
      ],
      "problems": [
        "H6.7"
      ]
    },
    "problem": "<p>考虑反常积分\\({}_{x} , p \\in \\mathbb{R}.\\) 因为</p><p>\\(dx\\)故此反常积分当\\(p > 1\\) 时收敛, 而当\\(p \\leqslant 1\\) 时发散.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P6.7.1"
    ]
  },
  {
    "id": "D6.7.2",
    "kind": "def",
    "section": "s6.7",
    "order": 20,
    "label": "定义 6.7.2",
    "title": "瑕积分",
    "source": "讲义 p.158–159",
    "sourcePages": [
      168,
      169
    ],
    "sourceFormat": "checked",
    "idea": [
      "先把反常积分写成正常积分的极限，明确奇点位置，再分别计算两端或各段的极限。"
    ],
    "techniques": [
      "tech-improper-limit",
      "tech-ftc"
    ],
    "links": {
      "prereq": [
        "D6.7.1"
      ],
      "related": [
        "P6.7.1"
      ],
      "problems": [
        "E6.7.1",
        "E6.7.2",
        "H6.7"
      ]
    },
    "body": "<p>设函数\\(f:[a,\\beta)\\to\\mathbb R\\)在任一闭区间\\([a,b]\\subset[a,\\beta)\\)上可积, 如果极限\\[\\lim_{b\\to\\beta^-}\\int_a^bf(x)dx\\tag{6.7.2}\\]存在, 则称反常积分(或瑕积分)\\(\\int_a^\\beta f(x)dx\\)收敛, 反之则称其为发散的. 这里\\(\\beta\\)称为此反常积分的瑕点.</p><p>我们同样可以定义反常积分\\(\\int_\\alpha^bf(x)dx\\)的敛散性, 这里我们假定\\(f\\)在\\((\\alpha,b]\\)上有定义, 在任一区间\\([a,b]\\subset(\\alpha,b]\\)上可积.</p><p>注6.7.2. 如果函数\\(f:[a,\\beta)\\to\\mathbb R\\)在任一闭区间\\([a,b]\\subset[a,\\beta)\\)上可积, 且在\\(\\beta\\)的某一邻域\\((\\beta-\\delta,\\beta)\\)内有界, 则我们可以补充定义\\(f\\)在\\(\\beta\\)处的取值(任意取定一实数), 使得\\(f\\)成为\\([a,\\beta]\\)上的有界函数. 由Lebesgue定理可知\\(f\\)在\\([a,\\beta]\\)上可积, 并且由于\\(F(x)=\\int_a^xf(t)dt\\)连续, 故我们有\\[\\lim_{b\\to\\beta^-}\\int_a^bf(x)dx=\\int_a^\\beta f(x)dx,\\]其中上式右端的积分理解为\\(f\\)在\\([a,\\beta]\\)上的通常的Riemann积分.</p>"
  },
  {
    "id": "E6.7.2",
    "kind": "ex",
    "section": "s6.7",
    "order": 110,
    "label": "例 6.7.2",
    "title": "瑕积分计算",
    "source": "讲义 p.159",
    "sourcePages": [
      169
    ],
    "sourceFormat": "checked",
    "idea": [
      "先把反常积分写成正常积分的极限，明确奇点位置，再分别计算两端或各段的极限。"
    ],
    "techniques": [
      "tech-improper-limit",
      "tech-ftc"
    ],
    "links": {
      "uses": [
        "P6.7.1"
      ],
      "related": [
        "E6.7.1",
        "E6.7.2"
      ],
      "problems": [
        "H6.7"
      ]
    },
    "problem": "<p>考虑积分\\(\\int_0^1\\frac1{x^p}dx\\). 因\\[\\int_a^1\\frac{dx}{x^p}=\\begin{cases}\\left.\\frac1{1-p}x^{1-p}\\right|_a^1,&p\\ne1,\\\\\\left.\\log x\\right|_a^1,&p=1,\\end{cases}\\]故此反常积分当\\(p<1\\)时收敛, 而当\\(p\\geqslant1\\)时发散.</p><p>上面考虑的反常积分可统一记为\\(\\int_a^\\omega f(x)dx\\), 这里\\(\\omega=\\beta\\)(有限)或\\(\\omega=+\\infty\\), 以及\\(\\int_\\omega^bf(x)dx\\), 这里\\(\\omega=\\alpha\\)(有限)或\\(\\omega=-\\infty\\). 有时我们也将反常积分\\(\\int_\\omega^bf(x)dx\\)记为\\(-\\int_b^\\omega f(x)dx\\).</p><p>如果函数\\(f:[a,\\omega)\\cup(\\omega,b]\\to\\mathbb R\\)在任意区间\\([a,c]\\subset[a,\\omega)\\)以及\\([c,b]\\subset(\\omega,b]\\)上可积, 则我们可同时考虑反常积分\\[\\int_a^\\omega f(x)dx,\\;\\int_\\omega^bf(x)dx,\\]如果它们都收敛, 则称反常积分\\(\\int_a^bf(x)dx\\)收敛, 反之, 如果上面的两个反常积分中至少有一个发散, 则称反常积分\\(\\int_a^bf(x)dx\\)是发散的.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P6.7.1"
    ]
  },
  {
    "id": "P6.7.1",
    "kind": "prop",
    "section": "s6.7",
    "order": 30,
    "label": "命题 6.7.1",
    "title": "反常积分的线性、区间可加与换元",
    "source": "讲义 p.159–160",
    "sourcePages": [
      169,
      170
    ],
    "sourceFormat": "checked",
    "idea": [
      "先把反常积分写成正常积分的极限，明确奇点位置，再分别计算两端或各段的极限。"
    ],
    "techniques": [
      "tech-improper-limit",
      "tech-ftc"
    ],
    "links": {
      "prereq": [
        "D6.7.2"
      ],
      "related": [],
      "problems": [
        "E6.7.1",
        "E6.7.2",
        "H6.7"
      ]
    },
    "body": "<p>设\\(f,g:[a,\\omega)\\to\\mathbb R\\)在任意闭区间\\([a,b]\\subset[a,\\omega)\\)上可积, 并且反常积分\\(\\int_a^\\omega f(x)dx\\)及\\(\\int_a^\\omega g(x)dx\\)收敛, 则</p><p>1) 对任意\\(\\alpha,\\beta\\in\\mathbb R\\), 反常积分\\(\\int_a^\\omega(\\alpha f(x)+\\beta g(x))dx\\)收敛并且等于\\[\\alpha\\int_a^\\omega f(x)dx+\\beta\\int_a^\\omega g(x)dx.\\]</p><p>2) 如果\\(c\\in(a,\\omega)\\), 则\\[\\int_a^\\omega f(x)dx=\\int_a^cf(x)dx+\\int_c^\\omega f(x)dx.\\]</p><p>3) 如果\\(\\varphi:[\\alpha,\\gamma)\\to[a,\\omega)\\)连续可微, 严格单调且\\[\\varphi(\\alpha)=a,\\;\\lim_{\\beta\\to\\gamma^-}\\varphi(\\beta)=\\omega,\\]则函数\\(f\\circ\\varphi\\cdot\\varphi'\\)在\\([\\alpha,\\gamma)\\)上的反常积分收敛且\\[\\int_a^\\omega f(x)dx=\\int_\\alpha^\\gamma f(\\varphi(t))\\varphi'(t)dt.\\]</p><p>注6.7.3. 上述命题中性质3可不要求\\(\\varphi\\)是严格单调的, 见定理6.4.4.</p><p>对于反常积分我们也可以作分部积分\\[\\int_a^\\omega f(x)g'(x)dx=\\left.f(x)g(x)\\right|_a^\\omega-\\int_a^\\omega f'(x)g(x)dx,\\]这里我们要求\\(f,g\\in C^1[a,\\omega)\\), \\(f\\cdot g'\\)及\\(f'\\cdot g\\)在\\([a,\\omega)\\)上的反常积分以及极限\\[\\left.f(x)g(x)\\right|_a^\\omega=\\lim_{x\\to\\omega^-}(f(x)g(x)-f(a)g(a))\\]中有两者收敛.</p><p>注6.7.4. 如\\(f:[a,\\omega)\\to\\mathbb R\\)在任意区间\\([a,b]\\subset[a,\\omega)\\)上可积, 在\\([a,\\omega)\\)上有原函数\\(F\\), 则\\(\\int_a^\\omega f(x)dx\\)收敛当且仅当\\(\\lim_{x\\to\\omega^-}F(x)=:F(\\omega)\\)存在, 此时我们有\\[\\int_a^\\omega f(x)dx=F(\\omega)-F(a).\\]</p>",
    "proofNote": "讲义在本条位置未独立展开完整证明；本页保留这一范围，不把证明思路冒充教材原证。可结合关联原理与《习题课讲义》对应命题继续核对。",
    "proofSrc": "omitted"
  },
  {
    "id": "P6.8.1",
    "kind": "prop",
    "section": "s6.8",
    "order": 10,
    "label": "命题 6.8.1（Cauchy 判别法）",
    "title": "反常积分的 Cauchy 收敛原理",
    "source": "讲义 p.160",
    "sourcePages": [
      170
    ],
    "sourceFormat": "checked",
    "idea": [
      "先找奇点与渐近主部，非负函数用比较判别；振荡因子考虑 Dirichlet/Abel，并将绝对收敛与条件收敛分开。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "links": {
      "prereq": [],
      "related": [
        "D6.8.1"
      ],
      "problems": [
        "E6.8.1",
        "E6.8.2",
        "E6.8.3",
        "E6.8.4",
        "E6.8.5",
        "H6.8"
      ]
    },
    "body": "<p>设\\(f:[a,\\omega)\\to\\mathbb R\\)在任意区间\\([a,b]\\subset[a,\\omega)\\)上可积, 则\\(\\int_a^\\omega f(x)dx\\)收敛当且仅当对任意给定的\\(\\varepsilon>0\\), 存在\\(b\\in[a,\\omega)\\), 使得对任意\\(b_1,b_2\\in(b,\\omega)\\)成立\\[\\left|\\int_{b_1}^{b_2}f(x)dx\\right|<\\varepsilon.\\]</p>",
    "proofNote": "讲义在本条位置未独立展开完整证明；本页保留这一范围，不把证明思路冒充教材原证。可结合关联原理与《习题课讲义》对应命题继续核对。",
    "proofSrc": "omitted"
  },
  {
    "id": "D6.8.1",
    "kind": "def",
    "section": "s6.8",
    "order": 20,
    "label": "定义 6.8.1",
    "title": "绝对收敛与条件收敛",
    "source": "讲义 p.160",
    "sourcePages": [
      170
    ],
    "sourceFormat": "latex",
    "idea": [
      "先找奇点与渐近主部，非负函数用比较判别；振荡因子考虑 Dirichlet/Abel，并将绝对收敛与条件收敛分开。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "links": {
      "prereq": [
        "P6.8.1"
      ],
      "related": [
        "P6.8.2"
      ],
      "problems": [
        "E6.8.1",
        "E6.8.2",
        "E6.8.3",
        "E6.8.4",
        "E6.8.5",
        "H6.8"
      ]
    },
    "body": "<p>称反常积分\\(\\int _{a}^{\\omega } f(x) dx\\) 为绝对收敛的, 如果\\(\\int _{a}^{\\omega } |f(x)| dx\\) 收敛.</p><p>利用Cauchy 判别法我们很容易得到如下命题.</p>"
  },
  {
    "id": "P6.8.2",
    "kind": "prop",
    "section": "s6.8",
    "order": 30,
    "label": "命题 6.8.2",
    "title": "绝对收敛必收敛",
    "source": "讲义 p.160–161",
    "sourcePages": [
      170,
      171
    ],
    "sourceFormat": "latex",
    "idea": [
      "先找奇点与渐近主部，非负函数用比较判别；振荡因子考虑 Dirichlet/Abel，并将绝对收敛与条件收敛分开。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "links": {
      "prereq": [
        "D6.8.1"
      ],
      "related": [
        "C6.8.1"
      ],
      "problems": [
        "E6.8.1",
        "E6.8.2",
        "E6.8.3",
        "E6.8.4",
        "E6.8.5",
        "H6.8"
      ]
    },
    "body": "<p>如果反常积分\\(\\int _{a}^{\\omega } f(x) dx\\) 绝对收敛, 则它必收敛.</p><p>反常积分的绝对收敛性归结为非负函数的反常积分的收敛性, 而对非负函数我们有如下命题.</p><p>仅当函数\\[F(x) =\\int _{a}^{x}f(x) dx,x \\in [a, \\omega )\\]有界.</p>",
    "proof": "<p>利用\\(F\\) 的单调性即知.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "C6.8.1",
    "kind": "cor",
    "section": "s6.8",
    "order": 40,
    "label": "推论 6.8.4",
    "title": "非负单调函数的级数与积分同敛散",
    "source": "讲义 p.161",
    "sourcePages": [
      171
    ],
    "sourceFormat": "latex",
    "idea": [
      "先找奇点与渐近主部，非负函数用比较判别；振荡因子考虑 Dirichlet/Abel，并将绝对收敛与条件收敛分开。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "links": {
      "prereq": [
        "P6.8.2"
      ],
      "related": [
        "P6.8.3"
      ],
      "problems": [
        "E6.8.1",
        "E6.8.2",
        "E6.8.3",
        "E6.8.4",
        "E6.8.5",
        "H6.8"
      ]
    },
    "body": "<p>设\\(f\\) 为\\([1, +\\infty )\\) 上的非负单调递减函数, 则无穷级数\\(\\sum ^{+\\infty }_{n=1} f(n)\\) 与反常积分\\(\\int _{1}^{+\\infty }f(x) dx\\)</p><p>同敛散.</p>",
    "proof": "<p>记\\(S_{n} = \\sum ^{n}_{k=1} f(k),\\) 则由不等式\\[f(n + 1) \\leqslant \\int _{n}^{n+1}f(x) dx \\leqslant f(n)\\]可知\\[S_{n+1} -S_{1} \\leqslant \\int _{1}^{n+1}f(x) dx \\leqslant S_{n},\\]故单调递增数列\\(\\{S_{n}\\}\\) 有界当且仅当\\(\\int _{1}^{n} f(x) dx\\) 有界. 推论得证.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "E6.8.1",
    "kind": "ex",
    "section": "s6.8",
    "order": 100,
    "label": "例 6.8.1",
    "title": "p 级数与 p 积分同敛散",
    "source": "讲义 p.161",
    "sourcePages": [
      171
    ],
    "sourceFormat": "latex",
    "idea": [
      "先找奇点与渐近主部，非负函数用比较判别；振荡因子考虑 Dirichlet/Abel，并将绝对收敛与条件收敛分开。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "links": {
      "uses": [
        "D6.8.3"
      ],
      "related": [
        "E6.8.1",
        "E6.8.2",
        "E6.8.3"
      ],
      "problems": [
        "H6.8"
      ]
    },
    "problem": "<p>当\\(\\alpha > 0\\) 时级数\\(\\sum ^{\\infty }_{n=1}\\frac{1}{n^{\\alpha }}\\) 的敛散性与反常积分\\(\\int _{1}^{\\infty }\\frac{1}{x^{\\alpha }} dx\\) 的敛散性相同, 故当\\(\\alpha > 1\\) 时</p><p>级数收敛, 而当\\(\\alpha \\leqslant 1\\) 时级数发散.</p><p>由命题6.8.3 我们易知如下命题.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D6.8.3"
    ]
  },
  {
    "id": "P6.8.3",
    "kind": "prop",
    "section": "s6.8",
    "order": 50,
    "label": "命题 6.8.5",
    "title": "非负函数反常积分的分段级数判别",
    "source": "讲义 p.161",
    "sourcePages": [
      171
    ],
    "sourceFormat": "latex",
    "idea": [
      "先找奇点与渐近主部，非负函数用比较判别；振荡因子考虑 Dirichlet/Abel，并将绝对收敛与条件收敛分开。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "links": {
      "prereq": [
        "C6.8.1"
      ],
      "related": [
        "T6.8.1"
      ],
      "problems": [
        "E6.8.1",
        "E6.8.2",
        "E6.8.3",
        "E6.8.4",
        "E6.8.5",
        "H6.8"
      ]
    },
    "body": "<p>设非负函数\\(f : [a, +\\infty ) \\to \\mathbb{R}\\) 在任意区间\\([a, b] \\subset [a, +\\infty )\\) 上可积. 如果存在趋于\\(+\\infty\\)</p><p>的单调递增数列\\(\\{\\alpha _{n}\\}(\\alpha _{1} = a),\\) 使得\\[\\sum ^{\\infty }_{n=1}\\int _{\\alpha }^{\\alpha _{n}n+1}f(x) dx\\]收敛, 则广义积分\\(\\int _{a}^{+\\infty }f(x) dx\\) 收敛且\\[\\int _{a}^{+\\infty }f(x) dx =\\sum ^{\\infty }_{n=1}\\int _{\\alpha }^{\\alpha _{n}n+1}f(x) dx.\\]</p>",
    "proofNote": "讲义在本条位置未独立展开完整证明；本页保留这一范围，不把证明思路冒充教材原证。可结合关联原理与《习题课讲义》对应命题继续核对。",
    "proofSrc": "omitted"
  },
  {
    "id": "E6.8.2",
    "kind": "ex",
    "section": "s6.8",
    "order": 110,
    "label": "例 6.8.2",
    "title": "分段估计判别振荡分母积分",
    "source": "讲义 p.161–162",
    "sourcePages": [
      171,
      172
    ],
    "sourceFormat": "checked",
    "idea": [
      "先找奇点与渐近主部，非负函数用比较判别；振荡因子考虑 Dirichlet/Abel，并将绝对收敛与条件收敛分开。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "links": {
      "uses": [
        "D6.8.3"
      ],
      "related": [
        "E6.8.1",
        "E6.8.2",
        "E6.8.3"
      ],
      "problems": [
        "H6.8"
      ]
    },
    "problem": "<p>反常积分\\(\\int_0^{+\\infty}\\frac{x\\,dx}{1+x^5\\sin^2x}\\)收敛. 为证明这一结论, 我们只要证明级数\\[\\sum_{n=1}^\\infty\\int_{n\\pi}^{(n+1)\\pi}\\frac{x\\,dx}{1+x^5\\sin^2x}\\]收敛. 事实上,\\[\\begin{aligned}&\\int_{n\\pi}^{(n+1)\\pi}\\frac{x\\,dx}{1+x^5\\sin^2x}\\leqslant(n+1)\\pi\\int_{n\\pi}^{(n+1)\\pi}\\frac{dx}{1+x^5\\sin^2x}\\\\&=(n+1)\\pi\\int_{n\\pi}^{(n+1)\\pi}\\frac{dx}{\\cos^2x+(x^5+1)\\sin^2x}\\\\&\\leqslant(n+1)\\pi\\int_{n\\pi}^{(n+1)\\pi}\\frac{dx}{\\cos^2x+(n\\pi)^5\\sin^2x}\\\\&=2(n+1)\\pi\\int_0^{\\pi/2}\\frac{dx}{\\cos^2x+(n\\pi)^5\\sin^2x}\\\\&=2(n+1)\\pi(n\\pi)^{-5/2}\\int_0^{\\pi/2}\\frac{d((n\\pi)^{5/2}\\tan x)}{1+(n\\pi)^5\\tan^2x}\\\\&=2\\pi^{-3/2}\\frac{n+1}{n^{5/2}}\\int_0^{+\\infty}\\frac{dt}{1+t^2}\\\\&\\leqslant\\frac{2\\pi^{-1/2}}{n^{3/2}}.\\end{aligned}\\]故结论成立.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D6.8.3"
    ]
  },
  {
    "id": "T6.8.1",
    "kind": "thm",
    "section": "s6.8",
    "order": 60,
    "label": "定理 6.8.6（比较判别法）",
    "title": "反常积分的比较判别法",
    "source": "讲义 p.162",
    "sourcePages": [
      172
    ],
    "sourceFormat": "checked",
    "idea": [
      "先找奇点与渐近主部，非负函数用比较判别；振荡因子考虑 Dirichlet/Abel，并将绝对收敛与条件收敛分开。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "links": {
      "prereq": [
        "P6.8.3"
      ],
      "related": [
        "D6.8.2"
      ],
      "problems": [
        "E6.8.1",
        "E6.8.2",
        "E6.8.3",
        "E6.8.4",
        "E6.8.5",
        "H6.8"
      ]
    },
    "body": "<p>设函数\\(f,g:[a,\\omega)\\to\\mathbb R\\)在任意区间\\([a,b]\\subset[a,\\omega)\\)上可积, 且\\[0\\leqslant f(x)\\leqslant g(x),\\;\\forall x\\in[a,\\omega).\\]则当\\(\\int_a^\\omega g(x)dx\\)收敛时反常积分\\(\\int_a^\\omega f(x)dx\\)也收敛且\\[\\int_a^\\omega f(x)dx\\leqslant\\int_a^\\omega g(x)dx.\\]反之, 如果反常积分\\(\\int_a^\\omega f(x)dx\\)发散, 则\\(\\int_a^\\omega g(x)dx\\)也发散.</p>",
    "proof": "<p>利用命题6.8.3即可证明此定理.</p><p>与上述比较判别法类似, 如果\\(f,g:[a,\\omega)\\to\\mathbb R\\)在任意区间\\([a,\\beta]\\subset[a,\\omega)\\)上可积, 且存在\\(c_1,c_2>0\\)使得在\\(\\omega\\)的某一邻域内成立不等式\\[0\\leqslant c_1f(x)\\leqslant g(x)\\leqslant c_2f(x),\\]则反常积分\\(\\int_a^\\omega f(x)dx\\)与\\(\\int_a^\\omega g(x)dx\\)同敛散.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "E6.8.3",
    "kind": "ex",
    "section": "s6.8",
    "order": 120,
    "label": "例 6.8.3",
    "title": "比较判别法判断反常积分",
    "source": "讲义 p.162",
    "sourcePages": [
      172
    ],
    "sourceFormat": "latex",
    "idea": [
      "先找奇点与渐近主部，非负函数用比较判别；振荡因子考虑 Dirichlet/Abel，并将绝对收敛与条件收敛分开。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "links": {
      "uses": [
        "D6.8.3"
      ],
      "related": [
        "E6.8.1",
        "E6.8.2",
        "E6.8.3"
      ],
      "problems": [
        "H6.8"
      ]
    },
    "problem": "<p>广义积分</p><p>\\({}_{1+x^{5}}\\) 收敛;</p><p>\\({}_{\\sin x}\\) 发散;</p><p>\\(e^{-x} dx\\) 收敛.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D6.8.3"
    ]
  },
  {
    "id": "E6.8.4",
    "kind": "ex",
    "section": "s6.8",
    "order": 130,
    "label": "例 6.8.4",
    "title": "Euler 对数正弦积分",
    "source": "讲义 p.162–163",
    "sourcePages": [
      172,
      173
    ],
    "sourceFormat": "checked",
    "idea": [
      "先找奇点与渐近主部，非负函数用比较判别；振荡因子考虑 Dirichlet/Abel，并将绝对收敛与条件收敛分开。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "links": {
      "uses": [
        "D6.8.3"
      ],
      "related": [
        "E6.8.1",
        "E6.8.2",
        "E6.8.3"
      ],
      "problems": [
        "H6.8"
      ]
    },
    "problem": "<p>反常积分\\(\\int_0^{\\pi/2}\\log\\sin x\\,dx\\)收敛, 这是因为当\\(x\\to0^+\\)时\\(|\\log\\sin x|\\sim|\\log x|<\\frac1{\\sqrt x}\\). 事实上, 如果我们记此积分值为\\(I\\), 则有\\[\\begin{aligned}I&=\\frac12\\int_0^\\pi\\log\\sin x\\,dx=\\frac12\\int_0^{\\pi/2}\\log\\sin2x\\,d2x\\\\&=\\int_0^{\\pi/2}\\log2\\,dx+\\int_0^{\\pi/2}\\log\\sin x\\,dx+\\int_0^{\\pi/2}\\log\\cos x\\,dx\\\\&=\\frac\\pi2\\log2+2I,\\end{aligned}\\]因此\\(I=-\\frac\\pi2\\log2\\). 此积分称为Euler积分.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D6.8.3"
    ]
  },
  {
    "id": "D6.8.2",
    "kind": "def",
    "section": "s6.8",
    "order": 70,
    "label": "定义 6.8.2",
    "title": "条件收敛",
    "source": "讲义 p.163",
    "sourcePages": [
      173
    ],
    "sourceFormat": "checked",
    "idea": [
      "先找奇点与渐近主部，非负函数用比较判别；振荡因子考虑 Dirichlet/Abel，并将绝对收敛与条件收敛分开。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "links": {
      "prereq": [
        "T6.8.1"
      ],
      "related": [
        "T6.8.2"
      ],
      "problems": [
        "E6.8.1",
        "E6.8.2",
        "E6.8.3",
        "E6.8.4",
        "E6.8.5",
        "H6.8"
      ]
    },
    "body": "<p>一个收敛的反常积分如果不绝对收敛, 则称其为条件收敛的.</p>"
  },
  {
    "id": "E6.8.5",
    "kind": "ex",
    "section": "s6.8",
    "order": 140,
    "label": "例 6.8.5",
    "title": "sin x/x 的条件收敛",
    "source": "讲义 p.163",
    "sourcePages": [
      173
    ],
    "sourceFormat": "checked",
    "idea": [
      "先找奇点与渐近主部，非负函数用比较判别；振荡因子考虑 Dirichlet/Abel，并将绝对收敛与条件收敛分开。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "links": {
      "uses": [
        "D6.8.3"
      ],
      "related": [
        "E6.8.1",
        "E6.8.2",
        "E6.8.3"
      ],
      "problems": [
        "H6.8"
      ]
    },
    "problem": "<p>反常积分\\(\\int_{\\pi/2}^{+\\infty}\\frac{\\sin x}xdx\\)是条件收敛的. 这是因为\\[\\int_{\\pi/2}^{+\\infty}\\frac{\\sin x}xdx=-\\left.\\frac1x\\cos x\\right|_{\\pi/2}^{+\\infty}-\\int_{\\pi/2}^{+\\infty}\\frac{\\cos x}{x^2}dx,\\]而\\(\\int_{\\pi/2}^{+\\infty}\\frac{\\cos x}{x^2}dx\\)绝对收敛, 故原反常积分收敛. 但是\\[\\int_{\\pi/2}^{+\\infty}\\frac{|\\sin x|}xdx\\geqslant\\int_{\\pi/2}^{+\\infty}\\frac{\\sin^2x}xdx=\\int_{\\pi/2}^{+\\infty}\\frac{1-\\cos2x}{2x}dx,\\]由于\\(\\int_{\\pi/2}^{+\\infty}\\frac{dx}x\\)发散, 而\\(\\int_{\\pi/2}^{+\\infty}\\frac{\\cos2x}xdx\\)收敛, 故\\(\\int_{\\pi/2}^{+\\infty}\\frac{|\\sin x|}xdx\\)发散.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D6.8.3"
    ]
  },
  {
    "id": "T6.8.2",
    "kind": "thm",
    "section": "s6.8",
    "order": 80,
    "label": "定理 6.8.7（Abel 与 Dirichlet 判别法）",
    "title": "反常积分的 Abel 与 Dirichlet 判别法",
    "source": "讲义 p.163",
    "sourcePages": [
      173
    ],
    "sourceFormat": "checked",
    "idea": [
      "先找奇点与渐近主部，非负函数用比较判别；振荡因子考虑 Dirichlet/Abel，并将绝对收敛与条件收敛分开。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "links": {
      "prereq": [
        "D6.8.2"
      ],
      "related": [
        "D6.8.3"
      ],
      "problems": [
        "E6.8.1",
        "E6.8.2",
        "E6.8.3",
        "E6.8.4",
        "E6.8.5",
        "H6.8"
      ]
    },
    "body": "<p>设函数\\(f,g:[a,\\omega)\\to\\mathbb R\\)在任意区间\\([a,b]\\subset[a,\\omega)\\)上可积且\\(g\\)在\\([a,\\omega)\\)上单调, 则如果如下两个条件</p><p>1) \\(\\int_a^\\omega f(x)dx\\)收敛且\\(g\\)在\\([a,\\omega)\\)上有界,</p><p>2) \\(F(x)=\\int_a^xf(t)dt\\)在\\([a,\\omega)\\)上有界, 且\\(\\lim_{x\\to\\omega^-}g(x)=0\\)</p><p>之一成立, 则\\(\\int_a^\\omega f(x)g(x)dx\\)收敛. 相应于上述定理中的条件1)和条件2)给出的反常积分的收敛性判别法分别称为Abel判别法与Dirichlet判别法.</p>",
    "proof": "<p>利用第二积分中值定理可知, 对任意给定的\\(b_1,b_2\\in[a,\\omega)\\), \\(b_1<b_2\\), 存在\\(\\xi\\in[b_1,b_2]\\)使得\\[\\int_{b_1}^{b_2}f(x)g(x)dx=g(b_1)\\int_{b_1}^\\xi f(x)dx+g(b_2)\\int_\\xi^{b_2}f(x)dx,\\]因此利用Cauchy判别法即知定理结论.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "E6.8.6",
    "kind": "ex",
    "section": "s6.8",
    "order": 150,
    "label": "例 6.8.6",
    "title": "Dirichlet 判别法判断 sin x/xᵅ",
    "source": "讲义 p.163",
    "sourcePages": [
      173
    ],
    "sourceFormat": "checked",
    "idea": [
      "先找奇点与渐近主部，非负函数用比较判别；振荡因子考虑 Dirichlet/Abel，并将绝对收敛与条件收敛分开。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "links": {
      "uses": [
        "D6.8.3"
      ],
      "related": [
        "E6.8.1",
        "E6.8.2",
        "E6.8.3"
      ],
      "problems": [
        "H6.8"
      ]
    },
    "problem": "<p>反常积分\\(\\int_{\\pi/2}^{+\\infty}\\frac{\\sin x}{x^\\alpha}dx\\)当\\(\\alpha>0\\)时收敛, 当\\(\\alpha\\leqslant0\\)时发散. 这是因为当\\(\\alpha>0\\)时, \\(\\frac1{x^\\alpha}\\)单调且\\(\\lim_{x\\to+\\infty}\\frac1{x^\\alpha}=0\\), 而\\(\\int_{\\pi/2}^x\\sin t\\,dt\\)有界.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D6.8.3"
    ]
  },
  {
    "id": "D6.8.3",
    "kind": "def",
    "section": "s6.8",
    "order": 90,
    "label": "定义 6.8.3",
    "title": "多个奇点或无穷端点的反常积分",
    "source": "讲义 p.163",
    "sourcePages": [
      173
    ],
    "sourceFormat": "checked",
    "idea": [
      "先找奇点与渐近主部，非负函数用比较判别；振荡因子考虑 Dirichlet/Abel，并将绝对收敛与条件收敛分开。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "links": {
      "prereq": [
        "T6.8.2"
      ],
      "related": [],
      "problems": [
        "E6.8.1",
        "E6.8.2",
        "E6.8.3",
        "E6.8.4",
        "E6.8.5",
        "H6.8"
      ]
    },
    "body": "<p>如果下式右端的两个反常积分都收敛, 则称反常积分\\(\\int_{\\omega_1}^{\\omega_2}f(x)dx\\)收敛.\\[\\int_{\\omega_1}^{\\omega_2}f(x)dx=\\int_{\\omega_1}^cf(x)dx+\\int_c^{\\omega_2}f(x)dx,\\]这里\\(c\\in(\\omega_1,\\omega_2)\\)为任意取定的点. 易知上述定义与\\(c\\)的取值无关.</p>"
  },
  {
    "id": "E6.8.7",
    "kind": "ex",
    "section": "s6.8",
    "order": 160,
    "label": "例 6.8.7",
    "title": "多个瑕点与无穷端点的敛散性",
    "source": "讲义 p.163–164",
    "sourcePages": [
      173,
      174
    ],
    "sourceFormat": "checked",
    "idea": [
      "先找奇点与渐近主部，非负函数用比较判别；振荡因子考虑 Dirichlet/Abel，并将绝对收敛与条件收敛分开。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "links": {
      "uses": [
        "D6.8.3"
      ],
      "related": [
        "E6.8.1",
        "E6.8.2",
        "E6.8.3"
      ],
      "problems": [
        "H6.8"
      ]
    },
    "problem": "<p>反常积分\\(\\int_0^{+\\infty}\\frac{dx}{x^\\alpha}\\)对任意\\(\\alpha\\in\\mathbb R\\)是发散的, 而\\(\\int_0^{+\\infty}\\frac{\\sin x\\,dx}{x^\\alpha}\\)当\\(0<\\alpha<2\\)时是收敛的, 反常积分\\(\\int_{-1}^1\\frac{dx}{\\sqrt{1-x^2}}\\)收敛到\\(\\pi\\).</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D6.8.3"
    ]
  },
  {
    "id": "E6.8.8",
    "kind": "ex",
    "section": "s6.8",
    "order": 170,
    "label": "例 6.8.8",
    "title": "Beta 函数的定义域",
    "source": "讲义 p.164",
    "sourcePages": [
      174
    ],
    "sourceFormat": "checked",
    "idea": [
      "先找奇点与渐近主部，非负函数用比较判别；振荡因子考虑 Dirichlet/Abel，并将绝对收敛与条件收敛分开。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "links": {
      "uses": [
        "D6.8.3"
      ],
      "related": [
        "E6.8.1",
        "E6.8.2",
        "E6.8.3"
      ],
      "problems": [
        "H6.8"
      ]
    },
    "problem": "<p>考虑反常积分\\[B(p,q)=\\int_0^1x^{p-1}(1-x)^{q-1}dx.\\]它有瑕点\\(\\omega_1=0,\\omega_2=1\\). 当\\(x\\to0\\)时\\[x^{p-1}(1-x)^{q-1}\\sim x^{p-1},\\]故反常积分\\(\\int_0^cx^{p-1}(1-x)^{q-1}dx\\)当\\(p>0\\)时收敛. 同理可知反常积分\\(\\int_c^1x^{p-1}(1-x)^{q-1}dx\\)当\\(q>0\\)时收敛. 故函数\\(B(p,q)\\)的定义域是\\(p>0,q>0\\). 此函数称为Beta函数.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D6.8.3"
    ]
  },
  {
    "id": "E6.8.9",
    "kind": "ex",
    "section": "s6.8",
    "order": 180,
    "label": "例 6.8.9",
    "title": "Gamma 函数与 Cauchy 主值",
    "source": "讲义 p.164",
    "sourcePages": [
      174
    ],
    "sourceFormat": "checked",
    "idea": [
      "先找奇点与渐近主部，非负函数用比较判别；振荡因子考虑 Dirichlet/Abel，并将绝对收敛与条件收敛分开。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "links": {
      "uses": [
        "D6.8.3"
      ],
      "related": [
        "E6.8.1",
        "E6.8.2",
        "E6.8.3"
      ],
      "problems": [
        "H6.8"
      ]
    },
    "problem": "<p>考虑函数\\[\\Gamma(x)=\\int_0^{+\\infty}t^{x-1}e^{-t}dt.\\]在瑕点\\(\\omega_1=0\\)附近我们有\\(t^{x-1}e^{-t}\\sim t^{x-1}\\), 故\\(\\int_0^1t^{x-1}e^{-t}dt\\)当\\(x>0\\)时收敛. 而当\\(t\\)充分大时, \\(t^{x-1}e^{-t}<\\frac1{t^2}\\), 故\\(\\int_1^{+\\infty}t^{x-1}e^{-t}dt\\)收敛. 因此函数\\(\\Gamma(x)\\)当\\(x>0\\)时有定义, 称之为Gamma函数.</p><p>注6.8.1. 对于反常积分\\(\\int_{-\\omega}^\\omega f(x)dx\\), 这里\\(\\omega=+\\infty\\)或者\\(\\pm\\omega\\)为瑕点, 我们往往会考虑如下的极限\\[\\lim_{c\\to\\omega^-}\\int_{-c}^cf(x)dx.\\]如果此极限存在, 则称之为上述反常积分的Cauchy主值.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D6.8.3"
    ]
  },
  {
    "id": "L6.9.1",
    "kind": "lem",
    "section": "s6.9",
    "order": 10,
    "label": "引理 6.9.1（Wallis 公式）",
    "title": "Wallis 公式",
    "source": "讲义 p.166",
    "sourcePages": [
      176
    ],
    "sourceFormat": "checked",
    "idea": [
      "综合利用对称、递推、换元与参数积分；经典恒等式证明中先说明反常积分收敛，再交换允许的极限或积分步骤。"
    ],
    "techniques": [
      "tech-classical-integrals",
      "tech-definite-subst"
    ],
    "links": {
      "prereq": [
        "X6.9.1",
        "X6.9.2"
      ],
      "related": [
        "P6.9.1"
      ],
      "problems": [
        "H6.9"
      ]
    },
    "body": "<p>我们有如下极限关系:\\[\\lim_{n\\to\\infty}\\left(\\frac{(2n)!!}{(2n-1)!!}\\right)^2\\frac1{2n+1}=\\frac\\pi2.\\]</p>",
    "proof": "<p>由不等式\\[\\sin^{2n+1}x\\leqslant\\sin^{2n}x\\leqslant\\sin^{2n-1}x\\]可知\\[\\frac{(2n)!!}{(2n+1)!!}\\leqslant\\frac{(2n-1)!!}{(2n)!!}\\frac\\pi2\\leqslant\\frac{(2n-2)!!}{(2n-1)!!},\\]因此\\[\\left(\\frac{(2n)!!}{(2n-1)!!}\\right)^2\\frac1{2n+1}\\leqslant\\frac\\pi2\\leqslant\\left(\\frac{(2n)!!}{(2n-1)!!}\\right)^2\\frac1{2n}.\\]故Wallis公式成立.</p><p>注6.9.1. Wallis公式是如下\\(\\sin x\\)的无穷乘积表达式的特殊情形:\\[\\sin x=x\\prod_{n=1}^\\infty\\left(1-\\frac{x^2}{n^2\\pi^2}\\right).\\]</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "P6.9.1",
    "kind": "prop",
    "section": "s6.9",
    "order": 20,
    "label": "命题 6.9.2（Stirling 公式）",
    "title": "Stirling 公式",
    "source": "讲义 p.166–168",
    "sourcePages": [
      176,
      177,
      178
    ],
    "sourceFormat": "checked",
    "idea": [
      "综合利用对称、递推、换元与参数积分；经典恒等式证明中先说明反常积分收敛，再交换允许的极限或积分步骤。"
    ],
    "techniques": [
      "tech-classical-integrals",
      "tech-definite-subst"
    ],
    "links": {
      "prereq": [
        "L6.9.1"
      ],
      "related": [
        "L6.9.2"
      ],
      "problems": [
        "H6.9"
      ]
    },
    "body": "<p>我们有如下的渐近等价关系\\[n!\\sim\\sqrt{2\\pi n}\\left(\\frac ne\\right)^n,\\;\\text{当 }n\\to\\infty\\text{ 时}.\\tag{6.9.2}\\]</p>",
    "proof": "<p>记\\[a_n=\\frac{n!e^n}{n^{n+\\frac12}},\\; n\\geqslant1,\\]则有\\[\\frac{a_n^2}{a_{2n}}=\\frac{(2n)!!}{(2n-1)!!}\\frac{\\sqrt2}{\\sqrt n}.\\]利用Wallis公式我们得到\\[\\lim_{n\\to\\infty}\\frac{a_n^2}{a_{2n}}=\\sqrt{2\\pi}.\\]因此, 为证明Stirling公式我们只要证明数列\\(\\{a_n\\}\\)收敛. 为此我们利用区间\\([a,b]\\)上的凸函数\\(f\\)的如下性质:\\[f\\left(\\frac{a+b}2\\right)\\leqslant\\frac1{b-a}\\int_a^bf(x)dx\\leqslant\\frac{f(a)+f(b)}2.\\tag{6.9.3}\\]取\\(f(x)=\\frac1x\\), \\(a=n,b=n+1\\)我们得到\\[\\frac1{n+\\frac12}\\leqslant\\int_n^{n+1}\\frac1xdx\\leqslant\\frac12\\left(\\frac1n+\\frac1{n+1}\\right).\\]也即\\[1\\leqslant\\left(n+\\frac12\\right)\\log\\left(1+\\frac1n\\right)\\leqslant\\frac12\\left(\\frac1n+\\frac1{n+1}\\right)\\left(n+\\frac12\\right).\\]因此\\[0\\leqslant\\left(n+\\frac12\\right)\\log\\left(1+\\frac1n\\right)-1\\leqslant\\frac14\\left(\\frac1n-\\frac1{n+1}\\right),\\]从而我们得到\\[1\\leqslant\\left(1+\\frac1n\\right)^{n+\\frac12}e^{-1}\\leqslant e^{\\frac14(\\frac1n-\\frac1{n+1})}.\\]此即\\[1\\leqslant\\frac{a_n}{a_{n+1}}\\leqslant e^{\\frac14(\\frac1n-\\frac1{n+1})}.\\tag{6.9.4}\\]由此可知数列\\(\\{a_n\\}\\)单调递减. 因为\\(\\{a_n\\}\\)有下界0, 故收敛. 命题得证.</p><p>注6.9.2. 我们来证明(6.9.3)中的第一个不等式. 由凸函数的性质可知\\[\\begin{aligned}\\int_a^bf(x)dx&=\\int_a^{\\frac{a+b}2}f(x)dx+\\int_{\\frac{a+b}2}^bf(x)dx\\\\&=\\int_a^{\\frac{a+b}2}f(x)dx+\\int_a^{\\frac{a+b}2}f(a+b-x)dx\\\\&=\\int_a^{\\frac{a+b}2}(f(x)+f(a+b-x))dx\\\\&\\geqslant2\\int_a^{\\frac{a+b}2}f\\left(\\frac{a+b}2\\right)dx=(b-a)f\\left(\\frac{a+b}2\\right).\\end{aligned}\\]而对于(6.9.3)中的第二个不等式, 我们可以利用\\(f\\)的性质\\[f(x)\\leqslant f(a)+\\frac{f(b)-f(a)}{b-a}(x-a),\\;\\forall x\\in[a,b]\\]即可得到.</p><p>注6.9.3. 利用(6.9.4)我们得到\\[1\\leqslant\\frac{a_n}{a_{n+k}}\\leqslant e^{\\frac14(\\frac1n-\\frac1{n+k})},\\]在上式中令\\(k\\to\\infty\\)我们有\\[1\\leqslant\\frac{a_n}{\\sqrt{2\\pi}}\\leqslant e^{\\frac1{4n}}.\\]因此存在\\(0<\\theta_n<1\\)使得\\[a_n=\\sqrt{2\\pi}e^{\\frac{\\theta_n}{4n}},\\]从而命题6.9.2中的Stirling公式可以改进为\\[n!=\\sqrt{2\\pi n}\\left(\\frac ne\\right)^ne^{\\frac{\\theta_n}{4n}},\\qquad0<\\theta_n<1.\\]</p><p>注6.9.4. 我们也可以利用关系式\\[\\begin{aligned}&\\left(n+\\frac12\\right)\\log\\left(1+\\frac1n\\right)-1=\\left(n+\\frac12\\right)\\log\\frac{1+\\frac1{2n+1}}{1-\\frac1{2n+1}}-1\\\\&=\\sum_{k=1}^\\infty\\frac1{2k+1}\\left(\\frac1{2n+1}\\right)^{2k}<\\frac13\\sum_{k=1}^\\infty\\left(\\frac1{2n+1}\\right)^{2k}\\\\&=\\frac1{3(2n+1)^2}\\frac1{1-(\\frac1{2n+1})^2}=\\frac1{12}\\left(\\frac1n-\\frac1{n+1}\\right)\\end{aligned}\\]我们得到\\[1\\leqslant\\frac{a_n}{a_{n+k}}\\leqslant e^{\\frac1{12}(\\frac1n-\\frac1{n+k})},\\]因此, 对任一\\(n\\in\\mathbb N\\)存在\\(0<\\xi_n<1\\)使得\\[n!=\\sqrt{2\\pi n}\\left(\\frac ne\\right)^ne^{\\frac{\\xi_n}{12n}},\\qquad0<\\xi_n<1.\\tag{6.9.5}\\]</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "L6.9.2",
    "kind": "lem",
    "section": "s6.9",
    "order": 30,
    "label": "引理 6.9.3（Euler–Maclaurin 求和公式）",
    "title": "Euler–Maclaurin 求和公式的一阶形式",
    "source": "讲义 p.168–169",
    "sourcePages": [
      178,
      179
    ],
    "sourceFormat": "checked",
    "idea": [
      "综合利用对称、递推、换元与参数积分；经典恒等式证明中先说明反常积分收敛，再交换允许的极限或积分步骤。"
    ],
    "techniques": [
      "tech-classical-integrals",
      "tech-definite-subst"
    ],
    "links": {
      "prereq": [
        "P6.9.1"
      ],
      "related": [
        "L6.9.3"
      ],
      "problems": [
        "H6.9"
      ]
    },
    "body": "<p>设\\(f\\in C^1([1,+\\infty))\\), 则对任意\\(n\\in\\mathbb N\\)成立公式\\[\\sum_{k=1}^nf(k)=\\int_1^nf(x)dx+\\frac12(f(1)+f(n))+\\int_1^n\\left(x-[x]-\\frac12\\right)f'(x)dx.\\]</p>",
    "proof": "<p>利用分部积分法我们有\\[\\begin{aligned}\\int_{k-1}^kf(x)dx&=\\int_{k-1}^kf(x)d\\left(x-(k-1)-\\frac12\\right)\\\\&=\\frac12(f(k-1)+f(k))-\\int_{k-1}^k\\left(x-[x]-\\frac12\\right)f'(x)dx.\\end{aligned}\\]在上式中取\\(k=2,\\ldots,n\\)并相加即得引理结论.</p><p>在上面的引理中取\\(f(x)=\\log x\\), 我们得到\\[\\begin{aligned}\\log n!&=\\int_1^n\\log x\\,dx+\\frac12\\log n+\\int_1^n\\frac{x-[x]-\\frac12}xdx\\\\&=n\\log n-n+1+\\frac12\\log n+\\int_1^{+\\infty}\\frac{x-[x]-\\frac12}xdx+R_n\\\\&=\\left(n+\\frac12\\right)\\log n-n+C+R_n,\\end{aligned}\\tag{6.9.6}\\]其中\\[C=1+\\int_1^{+\\infty}\\frac{x-[x]-\\frac12}xdx,\\; R_n=-\\int_n^{+\\infty}\\frac{x-[x]-\\frac12}xdx.\\]如果记\\(P(x)=(x-[x])^2-(x-[x])+\\frac16\\), 则\\[R_n=-\\left.\\frac1{2x}P(x)\\right|_n^{+\\infty}-\\frac12\\int_n^{+\\infty}\\frac{P(x)}{x^2}dx=\\frac1{12n}-\\frac12\\int_n^{+\\infty}\\frac{P(x)}{x^2}dx.\\]容易知道\\(\\max|P(x)|=\\frac16\\), 且\\(\\int_n^\\infty\\frac{P(x)}{x^2}dx>0\\), 因此\\[-\\frac1{12n}<-\\frac12\\int_n^{+\\infty}\\frac{P(x)}{x^2}dx<0,\\]从而存在\\(\\xi_n\\in(0,1)\\)使得\\[R_n=\\frac{\\xi_n}{12n}.\\]为了确定上述常数\\(C\\), 我们将Wallis公式改写为\\[4n\\log2+4\\log n!-2\\log(2n)!-\\log(2n+1)\\to\\log\\frac\\pi2\\;(n\\to\\infty),\\tag{6.9.7}\\]利用(6.9.6)我们得到\\[\\begin{aligned}&4n\\log2+4\\left(n\\log n-n+\\frac12\\log n+C+R_n\\right)\\\\&-2\\left(2n\\log2n-2n+\\frac12\\log2n+C+R_{2n}\\right)-\\log(2n+1)\\\\&\\to\\log\\frac\\pi2\\;(n\\to\\infty),\\end{aligned}\\]此即\\[2C-2\\log2-\\log\\left(1+\\frac1{2n}\\right)+4R_n-2R_{2n}\\to\\log\\frac\\pi2\\;(n\\to\\infty),\\]故\\(C=\\log\\sqrt{2\\pi}\\). 因此由(6.9.6)我们得到推广的Stirling公式(6.9.5).</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "L6.9.3",
    "kind": "lem",
    "section": "s6.9",
    "order": 40,
    "label": "引理 6.9.4（Bernoulli 多项式）",
    "title": "Bernoulli 多项式的基本性质",
    "source": "讲义 p.169–170",
    "sourcePages": [
      179,
      180
    ],
    "sourceFormat": "checked",
    "idea": [
      "综合利用对称、递推、换元与参数积分；经典恒等式证明中先说明反常积分收敛，再交换允许的极限或积分步骤。"
    ],
    "techniques": [
      "tech-classical-integrals",
      "tech-definite-subst"
    ],
    "links": {
      "prereq": [
        "L6.9.2"
      ],
      "related": [
        "T6.9.1"
      ],
      "problems": [
        "H6.9"
      ]
    },
    "body": "<p>利用更一般的Euler-Maclaurin公式我们可以给出\\(n!\\)的更为精细的渐近表示, 为此我们先来引入如下的Bernoulli多项式:\\[B_n(x)=\\sum_{k=0}^n\\binom nkB_{n-k}x^k,\\; n\\geqslant0,\\]其中\\(B_k(k\\geqslant0)\\)为Bernoulli数, 见(4.1.4)式. 这些Bernoulli数和Bernoulli多项式有如下的生成函数表示:\\[\\frac t{e^t-1}=\\sum_{n=0}^\\infty\\frac{B_n}{n!}t^n,\\;\\frac{te^{tx}}{e^t-1}=\\sum_{n=0}^\\infty\\frac{B_n(x)}{n!}t^n.\\]例如\\[\\begin{gathered}B_0(x)=1,\\; B_1(x)=x-\\frac12,\\; B_2(x)=x^2-x+\\frac16,\\\\B_3(x)=x^3-\\frac32x^2+\\frac12x,\\; B_4(x)=x^4-2x^3+x^2-\\frac1{30},\\\\B_5(x)=x^5-\\frac52x^4+\\frac53x^3-\\frac16x.\\end{gathered}\\]容易证明如下引理.</p><p>Bernoulli多项式具有性质</p><ol class=\"tex-enumerate\" start=\"1\"><li><p>\\(B_1(0)=B_1=-\\frac12\\), \\(B_1(1)=-B_1=\\frac12\\), \\(B_n(0)=B_n(1)=B_n\\), \\(n\\geqslant2\\).</p></li><li><p>\\(B_n(1-x)=(-1)^nB_n(x)\\).</p></li><li><p>\\(B_n'(x)=nB_{n-1}(x)\\), \\(n\\geqslant1\\).</p></li><li><p>\\(\\int_0^1B_n(x)dx=0\\), \\(n\\geqslant1\\).</p><p>我们定义\\(\\mathbb R\\)上周期为1的函数\\[P_n(x)=B_n(x-[x]),\\; n\\geqslant0,\\ x\\in\\mathbb R.\\]当\\(n\\geqslant2\\)时\\(P_n\\in C^{(n-2)}(\\mathbb R)\\), 而当\\(n=1\\)时\\(P_1(x)\\)是分段线性函数, 在\\(x\\in\\mathbb Z\\)处有第一类间断点. 我们修改\\(P_1(x)\\)使得\\(P_1(x)=0,\\forall x\\in\\mathbb Z\\). 利用这些函数的Fourier级数展开式\\[P_{2r-1}(x)=(-1)^r2(2r-1)!\\sum_{k=1}^\\infty\\frac{\\sin(2\\pi kx)}{(2\\pi k)^{2r-1}},\\; P_{2r}(x)=(-1)^{r-1}2(2r)!\\sum_{k=1}^\\infty\\frac{\\cos(2\\pi kx)}{(2\\pi k)^{2r}},\\tag{6.9.8}\\]我们得到\\[|P_{2r}(x)|\\leqslant2(2r)!\\sum_{k=1}^\\infty\\frac1{(2\\pi k)^{2r}}=|P_{2r}(0)|=|B_{2r}|.\\]在\\(P_{2r}(x)\\)的Fourier展开时中取\\(x=0\\)我们也得到如下等式:\\[\\sum_{n=1}^\\infty\\frac1{n^{2k}}=(-1)^{k-1}\\frac{(2\\pi)^{2k}B_{2k}}{2(2k)!},\\; k\\geqslant1,\\tag{6.9.9}\\]特别的, 我们有\\[\\sum_{n=1}^\\infty\\frac1{n^2}=\\frac{\\pi^2}6,\\;\\sum_{n=1}^\\infty\\frac1{n^4}=\\frac{\\pi^4}{90}.\\]从等式(6.9.9)我们得到Bernoulli数的如下渐近性质\\[B_{2n}\\sim(-1)^{n-1}\\frac{2(2n)!}{(2\\pi)^{2n}},\\; n\\to\\infty.\\]由此我们也知道\\(\\lim_{n\\to\\infty}|B_{2n}|=+\\infty\\).</p></li></ol>",
    "proofNote": "讲义在本条位置未独立展开完整证明；本页保留这一范围，不把证明思路冒充教材原证。可结合关联原理与《习题课讲义》对应命题继续核对。",
    "proofSrc": "omitted"
  },
  {
    "id": "T6.9.1",
    "kind": "thm",
    "section": "s6.9",
    "order": 50,
    "label": "定理 6.9.5（Euler–Maclaurin 公式）",
    "title": "一般 Euler–Maclaurin 求和公式",
    "source": "讲义 p.170–172",
    "sourcePages": [
      180,
      181,
      182
    ],
    "sourceFormat": "checked",
    "idea": [
      "综合利用对称、递推、换元与参数积分；经典恒等式证明中先说明反常积分收敛，再交换允许的极限或积分步骤。"
    ],
    "techniques": [
      "tech-classical-integrals",
      "tech-definite-subst"
    ],
    "links": {
      "prereq": [
        "L6.9.3"
      ],
      "related": [],
      "problems": [
        "H6.9"
      ]
    },
    "body": "<p>设\\(r\\in\\mathbb N\\), \\(f\\in C^{2r}([a,+\\infty))\\), 则对任意整数\\(n>m\\geqslant a\\)成立如下Euler-Maclaurin公式:\\[\\begin{aligned}\\sum_{k=m}^nf(k)&=\\int_m^nf(x)dx+\\frac12(f(m)+f(n))\\\\&\\;+\\sum_{k=1}^r\\frac{B_{2k}}{(2k)!}\\left(f^{(2k-1)}(n)-f^{(2k-1)}(m)\\right)-\\frac1{(2r)!}\\int_m^nP_{2r}(x)f^{(2r)}(x)dx.\\end{aligned}\\tag{6.9.10}\\]</p>",
    "proof": "<p>对任一大于等于\\(m\\)的整数\\(k\\), 利用Bernoulli数的性质\\(B_{2\\ell+1}=0\\), \\(\\ell\\geqslant1\\)我们有\\[\\begin{aligned}\\int_k^{k+1}f(x)dx&=\\int_k^{k+1}f(x)dP_1(x)=\\left.f(x)P_1(x)\\right|_k^{k+1}-\\int_k^{k+1}f'(x)P_1(x)dx\\\\&=B_1(1)f(k+1)-B_1(0)f(k)-\\frac12\\int_k^{k+1}f'(x)dP_2(x)\\\\&=\\frac12(f(k+1)+f(k))-\\left.\\frac12f'(x)P_2(x)\\right|_k^{k+1}+\\frac12\\int_k^{k+1}f''(x)P_2(x)dx\\\\&=\\frac12(f(k+1)+f(k))-\\frac{B_2}2(f'(k+1)-f'(k))+\\frac1{3!}\\int_k^{k+1}f''(x)dP_3(x)\\\\&=\\frac12(f(k+1)+f(k))-\\frac{B_2}2(f'(k+1)-f'(k))-\\frac1{3!}\\int_k^{k+1}f^{(3)}(x)P_3(x)dx\\\\&=\\frac12(f(k+1)+f(k))-\\frac{B_2}2(f'(k+1)-f'(k))-\\frac1{4!}\\int_k^{k+1}f^{(3)}(x)dP_4(x)\\\\&=\\frac12(f(k+1)+f(k))-\\frac{B_2}2(f'(k+1)-f'(k))-\\frac{B_4}{4!}(f^{(3)}(k+1)-f^{(3)}(k))\\\\&\\;+\\frac1{4!}\\int_k^{k+1}f^{(4)}(x)P_4(x)dx\\\\&=\\frac12(f(k+1)+f(k))-\\sum_{\\ell=1}^r\\frac{B_{2\\ell}}{(2\\ell)!}(f^{(2\\ell-1)}(k+1)-f^{(2\\ell-1)}(k))\\\\&\\;+\\frac1{(2r)!}\\int_k^{k+1}f^{(2r)}(x)P_{2r}(x)dx.\\end{aligned}\\]将上式中的\\(k\\)取\\(m,m+1,\\ldots,n-1\\)并将所得等式相加即得(6.9.10)式, 定理得证.</p><p>在上述Euler-Maclaurin公式中取\\(f(x)=\\log x,m=1\\)我们得到\\[\\begin{aligned}\\log n!&=\\int_1^n\\log x\\,dx+\\frac12\\log n+\\sum_{k=1}^r\\frac{B_{2k}}{2k(2k-1)}\\left(\\frac1{n^{2k-1}}-1\\right)\\\\&\\;+\\frac1{2r}\\int_1^\\infty\\frac1{x^{2r}}P_{2r}(x)dx-\\frac1{2r}\\int_n^\\infty\\frac1{x^{2r}}P_{2r}(x)dx\\\\&=\\left(n+\\frac12\\right)\\log n-n+1+\\sum_{k=1}^r\\frac{B_{2k}}{2k(2k-1)}\\left(\\frac1{n^{2k-1}}-1\\right)\\\\&\\;+\\frac1{2r}\\int_1^\\infty\\frac1{x^{2r}}P_{2r}(x)dx-\\frac1{2r}\\int_n^\\infty\\frac1{x^{2r}}P_{2r}(x)dx\\\\&=\\left(n+\\frac12\\right)\\log n-n+\\sum_{k=1}^r\\frac{B_{2k}}{2k(2k-1)}\\frac1{n^{2k-1}}+C+R_{n,r},\\end{aligned}\\]这里\\[C=1-\\sum_{k=1}^r\\frac{B_{2k}}{2k(2k-1)}+\\frac1{2r}\\int_1^\\infty\\frac1{x^{2r}}P_{2r}(x)dx,\\; R_{n,r}=-\\frac1{2r}\\int_n^\\infty\\frac1{x^{2r}}P_{2r}(x)dx.\\]由于\\(P_{2r}(x)\\)是周期为1的函数, 且\\(\\int_0^1P_{2r}(x)dx=0\\), 故\\(\\int_1^xP_{2r}(t)dt\\)关于\\(x\\in[1,\\infty)\\)有界, 因此由Dirichlet判别法可知反常积分\\(\\int_1^\\infty\\frac1{x^{2r}}P_{2r}(x)dx\\)收敛, 从而\\[\\lim_{n\\to\\infty}R_{n,r}=0.\\]上述极限也可由关系式\\(|P_{2r}(x)|\\leqslant|B_{2r}|\\)给出. 利用上式以及(6.9.7)我们得到\\[\\begin{aligned}&4n\\log2+4\\left(\\left(n+\\frac12\\right)\\log n-n+\\sum_{k=1}^r\\frac{B_{2k}}{2k(2k-1)}\\frac1{n^{2k-1}}+C+R_{n,r}\\right)\\\\&-2\\left(\\left(2n+\\frac12\\right)\\log2n-2n+\\sum_{k=1}^r\\frac{B_{2k}}{2k(2k-1)}\\frac1{(2n)^{2k-1}}+C+R_{2n,r}\\right)\\\\&-\\log(2n+1)\\to\\log\\frac\\pi2\\;(n\\to\\infty),\\end{aligned}\\]由此给出\\(C=\\log\\sqrt{2\\pi}\\), 从而我们得到Stirling公式的推广\\[\\log n!=\\log\\sqrt{2\\pi n}\\left(\\frac ne\\right)^n+\\sum_{k=1}^r\\frac{B_{2k}}{2k(2k-1)}\\frac1{n^{2k-1}}+R_{n,r}.\\]特别的, 令\\(r=2\\)我们得到\\[\\log\\frac{n!}{\\sqrt{2\\pi n}(\\frac ne)^n}=\\frac1{12n}-\\frac1{360n^3}+R_{n,2},\\]其中\\[R_{n,2}=-\\frac14\\int_n^\\infty\\frac1{x^4}P_4(x)dx=-\\frac15\\int_n^\\infty\\frac1{x^5}P_5(x)dx.\\]记\\(\\mu=\\max_{x\\in[0,1]}|B_5(x)|\\), 则\\[\\left|\\int_n^\\infty\\frac1{x^5}P_5(x)dx\\right|<\\frac\\mu{n^4}=O\\left(\\frac1{n^4}\\right).\\]由此我们得到了\\(n!\\)当\\(n\\to\\infty\\)时的如下渐近展开式:\\[n!=\\sqrt{2\\pi n}\\left(\\frac ne\\right)^n\\left(1+\\frac1{12n}+\\frac1{288n^2}-\\frac{139}{51840n^3}+o\\left(\\frac1{n^3}\\right)\\right).\\]</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "H6.1",
    "kind": "hw",
    "section": "s6.1",
    "order": 500,
    "label": "作业 6.1（整组）",
    "title": "积分定义、Riemann 和与 Newton–Leibniz",
    "source": "讲义 p.135–136 作业",
    "sourcePages": [
      145,
      146
    ],
    "sourceFormat": "checked",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>利用积分的几何意义求下列定积分\\[\\int_a^b\\sqrt{(x-a)(b-x)}dx,\\; a<b.\\]</p></li><li><p>利用积分的定义计算\\(\\int_a^b\\frac{dx}{x^2}\\), 这里\\(0<a<b\\).</p></li><li><p>利用Newton-Leibniz公式计算积分\\[(1)\\ \\int_0^1\\frac{x^n}{1+x}dx,\\; n\\in\\mathbb N;\\;(2)\\ \\int_0^{\\pi/2}\\frac{dx}{1+\\epsilon\\cos x},\\quad0\\leqslant\\epsilon<1.\\]</p></li><li><p>求极限\\[\\lim_{n\\to\\infty}\\int_a^be^{-nx^2}dx,\\qquad0<a<b.\\]</p></li><li><p>证明下列不等式.\\[(1)\\ \\int_0^{2\\pi}|a\\cos x+b\\sin x|dx\\leqslant2\\pi\\sqrt{a^2+b^2};\\]\\[(2)\\ \\int_0^1x^m(1-x)^n dx\\leqslant\\frac{m^mn^n}{(m+n)^{m+n}},\\; m,n\\in\\mathbb N.\\]</p></li><li><p>求下列极限.\\[(1)\\ \\lim_{n\\to\\infty}\\frac1n\\sum_{k=1}^n\\sin\\frac{k\\pi}n;\\;(2)\\ \\lim_{n\\to\\infty}\\frac{1^p+2^p+\\cdots+n^p}{n^{p+1}},\\; p>0.\\]</p></li><li><p>设\\(a,b>0,f\\in C([-a,b])\\); 又设\\(f(x)>0\\)且\\(\\int_{-a}^bxf(x)dx=0\\). 试证明\\[\\int_{-a}^bx^2f(x)dx\\leqslant ab\\int_{-a}^bf(x)dx.\\]</p></li><li><p>试证明\\[(1)\\ \\int_0^1\\frac{(1+x)^4}{1+x^2}dx=\\frac{22}3-\\pi.\\;(2)\\ \\int_0^1\\frac{x^4(1-x)^4}{1+x^2}dx=\\frac{22}7-\\pi.\\]</p></li></ol>",
    "idea": [
      "把积分定义翻译为对分割细度的统一控制；计算数列和时先抽出 Δxᵢ，再识别标记点函数与积分区间。"
    ],
    "techniques": [
      "tech-riemann-sum",
      "tech-eps-delta"
    ],
    "uses": [],
    "links": {
      "uses": [
        "D6.1.1",
        "T6.1.1"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H6.2",
    "kind": "hw",
    "section": "s6.2",
    "order": 500,
    "label": "作业 6.2（整组）",
    "title": "积分估计与中值定理",
    "source": "讲义 p.140 作业",
    "sourcePages": [
      150
    ],
    "sourceFormat": "checked",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>设函数\\(f\\)与\\(g\\)在\\([a,b]\\)上连续, 并且\\(f(x)\\leqslant g(x)\\)对一切\\(x\\in[a,b]\\)成立, 又\\[\\int_a^bf(x)dx=\\int_a^bg(x)dx,\\]试证明\\(f=g\\).</p></li><li><p>设\\(f(x)\\)为定义在\\([a,b]\\)上的非负可积函数, \\(\\int_a^bf(x)dx>0\\). 试证明存在\\([c,d]\\subset[a,b]\\)以及\\(\\delta>0\\)使得对任意\\(x\\in[c,d]\\)成立\\(f(x)>\\delta\\).</p></li><li><p>试证明定理6.2.7.</p></li><li><p>设函数\\(f(x)\\)在\\([a,b]\\)上连续, 且\\(\\int_a^bf(x)g(x)dx=0\\)对一切连续函数\\(g(x)\\)成立, 试证明\\(f=0\\).</p></li><li><p>确定下列积分的正负号:\\[(1)\\ \\int_0^\\pi\\frac{\\sin x}xdx;\\;(2)\\ \\int_{1/2}^1e^x\\log^3x\\,dx.\\]</p></li><li><p>比较下列定积分的大小.\\[\\begin{gathered}(1)\\ \\int_0^1e^{-x}dx\\ \\text{和}\\ \\int_0^1e^{-x^2}dx;\\;(2)\\ \\int_{-1}^0e^{-x^2}dx\\ \\text{和}\\ \\int_0^1e^{-x^2}dx;\\\\(3)\\ \\int_0^1\\frac{\\sin x}{1+x}dx\\ \\text{和}\\ \\int_0^1\\frac{\\sin x}{1+x^2}dx;\\;(4)\\ \\int_0^{\\pi/2}\\frac{\\sin x}xdx\\ \\text{和}\\ \\int_0^{\\pi/2}\\frac{\\sin^2x}{x^2}dx.\\end{gathered}\\]</p></li><li><p>考虑积分\\(I=\\int_0^{\\pi/2}e^{-R\\sin x}dx\\). 试证明当\\(R>0\\)时\\(I<\\frac\\pi{2R}(1-e^{-R})\\); 当\\(R<0\\)时\\(I>\\frac\\pi{2R}(1-e^{-R})\\); 而当\\(R=0\\)时\\(I=\\frac\\pi2\\).</p></li><li><p>设\\(x_n\\in(0,1)\\)满足条件\\(\\int_0^1(1-x^2)^n dx=(1-x_n^2)^n\\). 试计算如下极限:\\[(1)\\ \\lim_{n\\to\\infty}\\int_0^1(1-x^2)^n dx,\\;(2)\\ \\lim_{n\\to\\infty}x_n.\\]</p></li><li><p>设\\(f\\in C([-1,1])\\), 试求极限\\[\\lim_{h\\to0^+}\\int_{-1}^1\\frac h{h^2+x^2}f(x)dx.\\]</p></li><li><p>设\\(f\\in C([0,1])\\), 试计算如下极限:\\[(1)\\ \\lim_{n\\to\\infty}\\int_0^1x^nf(x)dx,\\;(2)\\ \\lim_{n\\to\\infty}\\int_0^1nx^nf(x)dx.\\]</p></li></ol>",
    "idea": [
      "先比较被积函数或使用 Riemann 和，再取极限；中值定理把积分转为某点函数值，估计时要同步处理区间长度。"
    ],
    "techniques": [
      "tech-integral-estimate",
      "tech-intermediate-value"
    ],
    "uses": [],
    "links": {
      "uses": [
        "T6.2.1",
        "T6.2.2",
        "T6.2.3",
        "D6.2.1"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H6.5",
    "kind": "hw",
    "section": "s6.5",
    "order": 500,
    "label": "作业 6.5（整组）",
    "title": "Darboux 和与可积性",
    "source": "讲义 p.153–154 作业",
    "sourcePages": [
      163,
      164
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>设\\(p: [a, b] \\to \\mathbb{R}.\\) 如果有\\([a, b]\\) 的分割\\[a = x_{0} < x_{1} < \\cdots < x_{n} = b\\]</p><p>使得在每一个子区间\\((x_{i-1}, x_{1}) (i = 1, 2, \\cdots , n)\\) 上\\(, p\\) 为常值函数, 则称\\(p\\) 为\\([a, b]\\) 上的阶梯函</p><p>数. 现设\\(f \\in R([a, b]),\\) 试证明对任给的\\(\\varepsilon > 0,\\) 必存在\\([a, b]\\) 上的阶梯函数\\(p\\) 和\\(q,\\) 使得在\\([a, b]\\)</p><p>上有\\(p \\leqslant f \\leqslant q,\\) 并且\\[\\int _{a}^{b}(q(x) -p(x)) dx < \\varepsilon .\\]</p></li><li><p>设\\(f \\in R([a, b]).\\) 试证明对任给的\\(\\varepsilon > 0,\\) 必存在\\([a, b]\\) 上的连续函数\\(p\\) 和\\(q,\\) 使得在\\([a, b]\\) 上</p><p>\\(p(x) \\leqslant f(x) \\leqslant q(x),\\) 并且\\[\\int _{a}^{b}(q(x) -p(x)) dx < \\varepsilon .\\]</p></li><li><p>设函数\\(f\\) 在任一有限区间上可积, 且\\(f(x) = l.\\) 试证明\\[\\begin{gathered}\\lim _{x\\to +\\infty }\\int \\\\\\lim _{x\\to +\\infty }\\frac{1}{x}_{0}^{x}f(t) dt = l.\\end{gathered}\\]</p></li><li><p>设\\(\\varphi (t)\\) 在\\([0, a]\\) 上连续, 并且满足不等式\\[|\\varphi (t)| \\leqslant M + k\\int _{0}^{t}|\\varphi (\\tau )|d\\tau ,\\]</p><p>这里\\(M\\) 与\\(k\\) 为正常数. 求证:\\[|\\varphi (t)| \\leqslant Me^{kt},0 \\leqslant t \\leqslant a.\\]</p></li></ol>",
    "idea": [
      "从上下和夹逼可积性；把大振幅区间与小区间分开，分别用总长度小和振幅小控制 Darboux 和差。"
    ],
    "techniques": [
      "tech-darboux-sums",
      "tech-partition"
    ],
    "uses": [],
    "links": {
      "uses": [
        "T6.5.1",
        "C6.5.1",
        "C6.5.2",
        "C6.5.3"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H6.6",
    "kind": "hw",
    "section": "s6.6",
    "order": 500,
    "label": "作业 6.6（整组）",
    "title": "Lebesgue 判别与振荡积分",
    "source": "讲义 p.158 作业",
    "sourcePages": [
      168
    ],
    "sourceFormat": "checked",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>设\\(f\\)在\\([a,b]\\)上连续, \\(\\varphi\\)在\\([c,d]\\)上可积, 且\\(\\varphi([c,d])\\subset[a,b]\\). 证明: \\(f\\circ\\varphi\\)在\\([c,d]\\)上可积.</p></li><li><p>举例说明若把上题中的条件“\\(f\\)在\\([a,b]\\)上连续”减弱为“\\(f\\)在\\([a,b]\\)上可积”, 则结论不再成立.</p></li><li><p>设\\(f\\in\\mathcal R([a,b])\\). 如果对每个子区间\\((\\alpha,\\beta)\\subset[a,b]\\), 必存在\\(x_1,x_2\\in(\\alpha,\\beta)\\)使得\\(f(x_1)f(x_2)\\leqslant0\\), 试问\\(\\int_a^bf(x)dx\\)应取何值?</p></li><li><p>对\\(\\alpha\\in(0,1]\\), 定义\\[f_\\alpha(x)=\\begin{cases}\\left[\\frac\\alpha x\\right]-\\alpha\\left[\\frac1x\\right],&0<x\\leqslant1,\\\\0,&x=0.\\end{cases}\\]证明:\\[\\int_0^1f_\\alpha(x)dx=\\alpha\\ln\\alpha.\\]</p></li><li><p>设\\(f\\)在\\([a,b]\\)上非负且可积. 试证明\\(\\int_a^bf(x)dx=0\\)成立的充分必要条件是, \\(f\\)在连续点处必取零值.</p></li></ol>",
    "idea": [
      "用振幅刻画连续点，再用零测集覆盖间断点；Riemann–Lebesgue 引理先用阶梯函数，再以可积性逼近。"
    ],
    "techniques": [
      "tech-lebesgue-criterion",
      "tech-approximation"
    ],
    "uses": [],
    "links": {
      "uses": [
        "D6.6.1",
        "L6.6.1",
        "T6.6.1",
        "T6.6.2"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H6.7",
    "kind": "hw",
    "section": "s6.7",
    "order": 500,
    "label": "作业 6.7（整组）",
    "title": "反常积分的定义与计算",
    "source": "讲义 p.160 作业",
    "sourcePages": [
      170
    ],
    "sourceFormat": "checked",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>计算下列反常积分.\\[(1)\\ \\int_0^\\infty\\frac{dx}{(a^2+x^2)^n};\\;(2)\\ \\int_0^\\infty x^{2n+1}e^{-x^2}dx;\\;(3)\\ \\int_0^\\infty\\frac{1+x^2}{1+x^4}dx.\\]</p></li><li><p>计算下列反常积分.\\[(1)\\ \\int_{-1}^1\\frac{dx}{(2-x^2)\\sqrt{1-x^2}};\\;(2)\\ \\int_0^1\\frac{\\arcsin\\sqrt x}{\\sqrt{x(1-x)}}dx;\\;(3)\\ \\int_0^1\\log^nx\\,dx.\\]</p></li><li><p>试证明\\[\\int_0^xe^{xt-t^2}dt=e^{x^2/4}\\int_0^xe^{-t^2/4}dt.\\]</p></li><li><p>利用积分\\(\\int_0^{\\pi/2}\\log\\sin x\\,dx=-\\frac\\pi2\\log2\\)计算积分\\(\\int_0^{\\pi/2}x\\cot x\\,dx\\).</p></li></ol>",
    "idea": [
      "先把反常积分写成正常积分的极限，明确奇点位置，再分别计算两端或各段的极限。"
    ],
    "techniques": [
      "tech-improper-limit",
      "tech-ftc"
    ],
    "uses": [],
    "links": {
      "uses": [
        "D6.7.1",
        "D6.7.2",
        "P6.7.1"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H6.8",
    "kind": "hw",
    "section": "s6.8",
    "order": 500,
    "label": "作业 6.8（整组）",
    "title": "反常积分敛散性判别",
    "source": "讲义 p.164–165 作业",
    "sourcePages": [
      174,
      175
    ],
    "sourceFormat": "checked",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>判断反常积分\\(\\int_1^\\infty\\frac{(\\log x)^p}{1+x^2}dx\\), \\(p>0\\)的敛散性.</p></li><li><p>试证明当\\(\\alpha>4\\)时反常积分\\(\\int_0^\\infty\\frac{x\\,dx}{1+x^\\alpha\\cos^2x}\\)收敛.</p></li><li><p>试证明积分\\(\\int_a^\\infty f(x)dx\\)收敛于\\(I\\)的充分必要条件是, 对任一递增趋于\\(+\\infty\\)的数列\\(\\{A_n\\}(A_1=a)\\), 级数\\(\\sum_n^\\infty\\int_{A_n}^{A_{n+1}}f(x)dx\\)收敛于\\(I\\).</p></li><li><p>研究下列积分的绝对收敛性和条件收敛性.\\[\\int_2^{+\\infty}\\frac{\\sin x}{x\\log x}dx.\\]</p></li><li><p>设\\(f\\)为非负单调递减的函数, 且\\(\\int_a^{+\\infty}f(x)dx\\)收敛. 试证明当\\(x\\to+\\infty\\)时\\[f(x)=o\\left(\\frac1x\\right).\\]</p></li><li><p>设\\(f\\)在\\([a,+\\infty)\\)上单调递减趋于0. 试用Dirichlet判别法证明积分\\[\\int_a^{+\\infty}f(x)dx\\;\\text{和}\\;\\int_a^{+\\infty}f(x)\\sin^2x\\,dx\\]同敛散.</p></li><li><p>判断下列反常积分的敛散性:\\[(1)\\ \\int_2^{+\\infty}\\frac{dx}{x^p(\\log x)^q};\\;(2)\\ \\int_0^{+\\infty}\\sin x^\\alpha\\,dx,\\;\\alpha>1.\\]</p></li><li><p>判断下列反常积分的绝对收敛性和条件收敛性。\\[(1)\\ \\int_0^{+\\infty}x^p\\sin x^q\\,dx,\\; q\\ne0;\\;(2)\\ \\int_0^{+\\infty}\\frac{x^p\\sin x}{1+x^q}dx,\\; q\\geqslant0.\\]</p></li></ol>",
    "idea": [
      "先找奇点与渐近主部，非负函数用比较判别；振荡因子考虑 Dirichlet/Abel，并将绝对收敛与条件收敛分开。"
    ],
    "techniques": [
      "tech-comparison",
      "tech-dirichlet-abel"
    ],
    "uses": [],
    "links": {
      "uses": [
        "P6.8.1",
        "D6.8.1",
        "P6.8.2",
        "C6.8.1"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H6.9",
    "kind": "hw",
    "section": "s6.9",
    "order": 500,
    "label": "作业 6.9（整组）",
    "title": "经典反常积分综合",
    "source": "讲义 p.172–173 作业",
    "sourcePages": [
      182,
      183
    ],
    "sourceFormat": "checked",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>利用已知的积分值计算如下积分.\\[(1)\\ \\int_{-\\infty}^{+\\infty}e^{-(2x^2+x+2)}dx;\\;(2)\\ \\int_0^{+\\infty}\\frac{\\sin^3x}xdx.\\]</p></li><li><p>试证明如下等式.\\[(1)\\ \\Gamma(t)=2\\int_0^{+\\infty}x^{2t-1}e^{-x^2}dx,\\; t>0.\\]\\[(2)\\ \\Gamma(t)=a^t\\int_0^{+\\infty}x^{t-1}e^{-ax}dx,\\; t>0,\\ a>0.\\]\\[(3)\\ B(p,q)=2\\int_0^{\\pi/2}\\sin^{2p-1}\\theta\\cos^{2q-1}\\theta\\,d\\theta,\\; p>0,\\ q>0.\\]</p></li><li><p>试证明函数\\(P_n(x)\\)的Fourier展开式(6.9.8).</p></li><li><p>试证明\\[\\int_n^{+\\infty}\\frac{P_2(x)}{x^2}dx>0.\\]</p></li><li><p>在Euler-Maclaurin公式(6.9.10)中取\\(f(x)=x^p,p\\in\\mathbb N\\)以及\\(f(x)=\\frac1x\\), 试给出和式\\[\\sum_{k=1}^nk^p,\\;\\sum_{k=1}^n\\frac1k\\]当\\(n\\to+\\infty\\)时的渐近性质.</p></li></ol>",
    "idea": [
      "综合利用对称、递推、换元与参数积分；经典恒等式证明中先说明反常积分收敛，再交换允许的极限或积分步骤。"
    ],
    "techniques": [
      "tech-classical-integrals",
      "tech-definite-subst"
    ],
    "uses": [],
    "links": {
      "uses": [
        "L6.9.1",
        "P6.9.1",
        "L6.9.2",
        "L6.9.3"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "X6.9.1",
    "kind": "ex",
    "section": "s6.9",
    "order": 5,
    "label": "教材 6.9（经典计算 1）",
    "title": "Dirichlet 积分 sin x/x",
    "source": "讲义 p.165",
    "sourcePages": [
      175
    ],
    "sourceFormat": "checked",
    "problem": "<p>我们先来看Dirichlet积分\\[I=\\int_0^{+\\infty}\\frac{\\sin x}{x}dx.\\]由Dirichlet判别法可知它收敛, 因此我们可以通过如下极限来计算\\(I\\):\\[I=\\lim_{n\\to\\infty}\\int_0^{(n+\\frac12)\\pi}\\frac{\\sin x}{x}dx=\\lim_{n\\to\\infty}\\int_0^\\pi\\frac{\\sin(n+\\frac12)x}{x}dx.\\]由于当\\(x\\to0^+\\)时\\[\\frac1x-\\frac1{2\\sin\\frac12x}=O(x),\\]故利用Riemann-Lebesgue引理可知\\[\\lim_{n\\to\\infty}\\int_0^\\pi\\left(\\frac1x-\\frac1{2\\sin\\frac12x}\\right)\\sin(n+\\frac12)x\\,dx=0.\\]因此\\[\\begin{aligned}I&=\\lim_{n\\to\\infty}\\int_0^\\pi\\frac{\\sin(n+\\frac12)x}{x}dx=\\lim_{n\\to\\infty}\\int_0^\\pi\\frac{\\sin(n+\\frac12)x}{2\\sin\\frac12x}dx\\\\\n&=\\lim_{n\\to\\infty}\\int_0^\\pi\\left(\\frac12+\\sum_{k=1}^n\\cos kx\\right)dx=\\frac\\pi2.\\end{aligned}\\]</p>",
    "exampleContainsSolution": true,
    "idea": [
      "综合利用对称、递推、换元与参数积分；经典恒等式证明中先说明反常积分收敛，再交换允许的极限或积分步骤。"
    ],
    "techniques": [
      "tech-classical-integrals",
      "tech-definite-subst"
    ],
    "uses": [
      "T6.8.2",
      "T6.6.3"
    ],
    "links": {
      "uses": [
        "T6.8.2",
        "T6.6.3"
      ],
      "related": [
        "X6.9.2"
      ],
      "problems": [
        "H6.9"
      ]
    }
  },
  {
    "id": "X6.9.2",
    "kind": "ex",
    "section": "s6.9",
    "order": 8,
    "label": "教材 6.9（经典计算 2）",
    "title": "Euler–Poisson（Gauss）积分",
    "source": "讲义 p.165–166",
    "sourcePages": [
      175,
      176
    ],
    "sourceFormat": "checked",
    "problem": "<p>下面我们来看Euler-Poisson积分(也称Gauss积分)\\[I=\\int_0^{+\\infty}e^{-x^2}dx.\\]利用不等式\\[e^x>1+x\\]可知\\[1+x^2<e^{x^2}<\\frac1{1-x^2},\\]或等价的,\\[1-x^2<e^{-x^2}<\\frac1{1+x^2}.\\]从而我们有\\[\\int_0^1(1-x^2)^n dx<\\int_0^1e^{-nx^2}dx<\\int_0^{+\\infty}e^{-nx^2}dx<\\int_0^{+\\infty}\\frac1{(1+x^2)^n}dx.\\]也即\\[\\int_0^{\\pi/2}\\sin^{2n+1}x\\,dx<\\frac1{\\sqrt n}\\int_0^{+\\infty}e^{-x^2}dx<\\int_0^{\\pi/2}\\sin^{2n-2}x\\,dx.\\]由此我们得到\\[\\sqrt n\\frac{(2n)!!}{(2n+1)!!}<\\int_0^{+\\infty}e^{-x^2}dx<\\frac\\pi2\\sqrt n\\frac{(2n-3)!!}{(2n-2)!!}.\\tag{6.9.1}\\]利用下面的Wallis公式我们得到\\[\\int_0^{+\\infty}e^{-x^2}dx=\\frac{\\sqrt\\pi}{2}.\\]</p>",
    "exampleContainsSolution": true,
    "idea": [
      "综合利用对称、递推、换元与参数积分；经典恒等式证明中先说明反常积分收敛，再交换允许的极限或积分步骤。"
    ],
    "techniques": [
      "tech-classical-integrals",
      "tech-definite-subst"
    ],
    "uses": [
      "E6.4.2",
      "L6.9.1"
    ],
    "links": {
      "uses": [
        "E6.4.2",
        "L6.9.1"
      ],
      "related": [
        "X6.9.1",
        "L6.9.1"
      ],
      "problems": [
        "H6.9"
      ]
    }
  }
]);
