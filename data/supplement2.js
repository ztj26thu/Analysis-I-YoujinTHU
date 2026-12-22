/* 《习题课讲义》第四、五章：由本地 LaTeX 源码结构化转换。 */
SF.node([
  {
    "id": "B4.1.6",
    "kind": "bex",
    "section": "s2.b",
    "order": 10,
    "label": "《习题课讲义》例题 4.1.6",
    "title": "幂指函数极限与三种不定式",
    "source": "《习题课讲义》物理页 p.119",
    "sourceBook": "workbook",
    "sourcePages": [
      119
    ],
    "sourceFormat": "latex",
    "problem": "<p>若\\(\\displaystyle\\lim_{x\\to a}f(x)=A>0\\)，\\(\\displaystyle\\lim_{x\\to a}g(x)=B\\)，是否有\\(\\displaystyle\\lim_{x\\to a}f(x)^{g(x)}=A^B\\)成立？</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-heine",
      "tech-eps-delta"
    ],
    "uses": [
      "T2.4.1"
    ],
    "links": {
      "uses": [
        "T2.4.1"
      ],
      "related": [],
      "problems": [
        "H2.4"
      ]
    },
    "solution": "<p><strong>解</strong>  设已知\\(\\displaystyle\\lim_{x\\to a}\\ln x=\\ln a\\)（\\(a>0\\)）和\\(\\displaystyle\\lim_{x\\to b}\\mathrm e^x=\\mathrm e^b\\)成立（留作练习题7和8）。在这基础上，分析以下推导（其中将\\(\\mathrm e^u\\)写成\\(\\exp(u)\\)）：\\[\\begin{aligned}\n\\lim_{x\\to a}f(x)^{g(x)}&=\\lim_{x\\to a}\\exp[g(x)\\ln f(x)]=\\exp[\\lim_{x\\to a}(g(x)\\ln f(x))]\\\\\n&=\\exp[\\lim_{x\\to a}g(x)\\cdot\\lim_{x\\to a}\\ln f(x)]=\\exp(B\\ln A)=A^B.\n\\end{aligned}\\]可以看出其中只有\\[\\lim_{x\\to a}(g(x)\\ln f(x))=\\lim_{x\\to a}g(x)\\cdot\\lim_{x\\to a}\\ln f(x)\\tag{4.3}\\]这一步可能出问题。实际上，在以下三种情况时等式(4.3)不一定能够成立。这就是(1) \\(A=0,B=0\\)；(2) \\(A=+\\infty,B=0\\)；(3) \\(A=1,B=\\infty\\)。它们均使(4.3)的左方为\\(0\\cdot\\infty\\)的不定式，因此不能用普通的乘法运算法则得到等式(4.3)。按习惯将这三种情况分别称为\\(0^0,\\infty^0\\)和\\(1^\\infty\\)型的不定式。\\(\\square\\)</p><p><strong>注</strong>  从数列极限开始，除了常见的\\(\\dfrac00,\\dfrac\\infty\\infty,0\\cdot\\infty\\)和\\(\\infty-\\infty\\)外，还经常遇到这三种不定式。例如：\\(\\left\\{\\left(1+\\dfrac1n\\right)^n\\right\\}\\)是\\(1^\\infty\\)型不定式，\\(\\{\\sqrt[n]n\\}\\)是\\(\\infty^0\\)型不定式。如将后者取倒数，就是\\(0^0\\)型不定式。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B4.2.1",
    "kind": "bex",
    "section": "s2.b",
    "order": 20,
    "label": "《习题课讲义》例题 4.2.1",
    "title": "用两种方法证函数商的极限",
    "source": "《习题课讲义》物理页 p.122–123",
    "sourceBook": "workbook",
    "sourcePages": [
      122,
      123
    ],
    "sourceFormat": "latex",
    "problem": "<p>如果有\\(\\displaystyle\\lim_{x\\to a}f(x)=A\\)，\\(\\displaystyle\\lim_{x\\to a}g(x)=B\\)，且\\(B\\ne0\\)，则成立</p><p>\\[\\lim_{x\\to a}\\frac{f(x)}{g(x)}=\\frac{\\displaystyle\\lim_{x\\to a}f(x)}{\\displaystyle\\lim_{x\\to a}g(x)}=\\frac AB.\\]</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-heine",
      "tech-eps-delta"
    ],
    "uses": [
      "T2.4.1"
    ],
    "links": {
      "uses": [
        "T2.4.1"
      ],
      "related": [],
      "problems": [
        "H2.4"
      ]
    },
    "solution": "<p><strong>证</strong>  根据Heine原理的必要性，对任意数列\\(\\{a_n\\}\\)，只要满足条件\\(a_n\\ne a,\\forall n\\in\\mathbf N_+\\)和\\(\\displaystyle\\lim_{n\\to\\infty}a_n=a\\)，就有\\[\\lim_{n\\to\\infty}f(a_n)=A\\quad\\text{和}\\quad\\lim_{n\\to\\infty}g(a_n)=B.\\]应用关于收敛数列的除法运算法则，知道有\\[\\lim_{n\\to\\infty}\\frac{f(a_n)}{g(a_n)}=\\frac{\\displaystyle\\lim_{n\\to\\infty}f(a_n)}{\\displaystyle\\lim_{n\\to\\infty}g(a_n)}=\\frac AB.\\]再根据Heine原理的充分性，既然对满足上述条件的任意数列\\(\\{a_n\\}\\)有\\[\\lim_{n\\to\\infty}\\frac{f(a_n)}{g(a_n)}=\\frac AB,\\]那就得到\\[\\lim_{x\\to a}\\frac{f(x)}{g(x)}=\\frac AB\\left(=\\frac{\\displaystyle\\lim_{x\\to a}f(x)}{\\displaystyle\\lim_{x\\to a}g(x)}\\right).\\qquad\\square\\]</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B4.2.2",
    "kind": "bex",
    "section": "s2.b",
    "order": 30,
    "label": "《习题课讲义》例题 4.2.2",
    "title": "a sinx+b cosx 有极限的条件",
    "source": "《习题课讲义》物理页 p.124–125",
    "sourceBook": "workbook",
    "sourcePages": [
      124,
      125
    ],
    "sourceFormat": "latex",
    "problem": "<p>证明：如果存在极限\\(\\displaystyle\\lim_{x\\to+\\infty}(a\\sin x+b\\cos x)\\)，则只能是\\(a=b=0\\)。</p>",
    "idea": [
      "对 xₙ=nπ 用归结原理，先得 b=0；再取平移 π/2 的点列得 a=0。另一证法把线性组合写成一个正弦，直接利用振幅不消失。"
    ],
    "techniques": [
      "tech-heine",
      "tech-subseq"
    ],
    "uses": [
      "T2.4.1"
    ],
    "links": {
      "uses": [
        "T2.4.1"
      ],
      "related": [],
      "problems": [
        "H2.4"
      ]
    },
    "solution": "<p><strong>证1</strong>  记\\(f(x)=a\\sin x+b\\cos x\\)。令\\(x_n=n\\pi,n\\in\\mathbf N_+\\)，有\\(f(x_n)=b(-1)^n\\)。由归结原理，\\(\\{f(x_n)\\}\\)收敛，因此\\(b=0\\)。再令\\(x_n'=\\left(n+\\dfrac12\\right)\\pi,n\\in\\mathbf N_+\\)，就类似地可得到\\(a=0\\)。\\(\\square\\)</p><p><strong>证2</strong>  用反证法。若\\(a\\)和\\(b\\)不全为0，则可以将表达式改写如下：\\[a\\sin x+b\\cos x=\\sqrt{a^2+b^2}\\sin(x+\\varphi),\\]</p><p>其中\\(\\varphi\\)为某常数。取\\(x_n=2n\\pi+\\dfrac12\\pi-\\varphi\\)和\\(x_n'=2n\\pi-\\varphi\\)分别代入，并令\\(n\\to\\infty\\)，由Heine归结原理知两个极限存在且相等，由此得到\\(\\sqrt{a^2+b^2}=0\\)，引出矛盾。\\(\\square\\)</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "对 xₙ=nπ 用归结原理，先得 b=0；再取平移 π/2 的点列得 a=0。另一证法把线性组合写成一个正弦，直接利用振幅不消失。"
  },
  {
    "id": "B4.2.4",
    "kind": "bex",
    "section": "s2.b",
    "order": 40,
    "label": "《习题课讲义》例题 4.2.4",
    "title": "只用单调数列的 Heine 归结",
    "source": "《习题课讲义》物理页 p.125–126",
    "sourceBook": "workbook",
    "sourcePages": [
      125,
      126
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(A\\)为有限数。存在极限\\(\\displaystyle\\lim_{x\\to+\\infty}f(x)=A\\)的充分必要条件是：对每个严格单调增加的正无穷大数列\\(\\{x_n\\}\\)，都有\\(\\displaystyle\\lim_{n\\to\\infty}f(x_n)=A\\)。</p>",
    "idea": [
      "只验证单调点列仍足以否定函数极限：反例构造出的 xₙ 可改为单调趋近；关键是检查“所有”能否合法削弱为“所有单调”。"
    ],
    "techniques": [
      "tech-heine",
      "tech-eps-delta"
    ],
    "uses": [
      "T2.4.1"
    ],
    "links": {
      "uses": [
        "T2.4.1"
      ],
      "related": [],
      "problems": [
        "H2.4"
      ]
    },
    "solution": "<p><strong>证</strong>  先证必要性。既然\\(\\displaystyle\\lim_{x\\to+\\infty}f(x)=A\\)存在，因此对\\(\\varepsilon>0\\)，有\\(M>0\\)，当\\(x>M\\)时，成立\\(|f(x)-A|<\\varepsilon\\)。若\\(\\{x_n\\}\\)满足题设条件，有\\(\\displaystyle\\lim_{n\\to\\infty}x_n=+\\infty\\)，则对于上述\\(M>0\\)，存在\\(N\\)，当\\(n>N\\)时，成立\\(x_n>M\\)。因此就有\\(|f(x_n)-A|<\\varepsilon\\)。这就证明了数列\\(\\{f(x_n)\\}\\)收敛于\\(A\\)（这时\\(\\{x_n\\}\\)的严格单调增加不起作用）。</p><p>再证充分性。这时对每个满足题中所说条件的数列\\(\\{x_n\\}\\)（即\\(\\{x_n\\}\\)为严格单调增加的正无穷大量），成立\\(\\displaystyle\\lim_{n\\to\\infty}f(x_n)=A\\)。用反证法。如果结论\\(\\displaystyle\\lim_{x\\to+\\infty}f(x)=A\\)不真，则由对偶法则（见§1.4）知存在一个\\(\\varepsilon_0>0\\)，对于每一个\\(M>0\\)，存在\\(x\\)，同时满足条件\\(x>M\\)和\\(|f(x)-A|\\geqslant\\varepsilon_0\\)。</p><p>任取\\(M_1\\geqslant1\\)，得到\\(x_1>M_1\\)，满足\\(|f(x_1)-A|\\geqslant\\varepsilon_0\\)。然后取\\(M_2=\\max\\{2,x_1\\}\\)，得到\\(x_2>M_2\\)，满足\\(|f(x_2)-A|\\geqslant\\varepsilon_0\\)。归纳地进行下去，在有了\\(x_n\\)后取\\(M_{n+1}=\\max\\{n+1,x_n\\}\\)，得到\\(x_{n+1}>M_{n+1}\\)，满足\\(|f(x_{n+1})-A|\\geqslant\\varepsilon_0\\)。可以看出，这样取出的数列\\(\\{x_n\\}\\)是严格单调增加的正无穷大量。但对应的数列\\(\\{f(x_n)\\}\\)不会收敛于\\(A\\)。因此与定理的条件相矛盾。\\(\\square\\)</p><p><strong>思考题</strong>  Heine归结原理的推论在这里也成立。试证之。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B4.3.3",
    "kind": "bex",
    "section": "s2.b",
    "order": 50,
    "label": "《习题课讲义》例题 4.3.3",
    "title": "第二个重要极限的复合形式",
    "source": "《习题课讲义》物理页 p.130",
    "sourceBook": "workbook",
    "sourcePages": [
      130
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(\\displaystyle\\lim_{t\\to t_0}g(t)=0\\)，且\\(t\\ne t_0\\)时\\(g(t)\\ne0\\)，则\\(\\displaystyle\\lim_{t\\to t_0}\\frac{\\ln(1+g(t))}{g(t)}=1\\)。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-heine",
      "tech-eps-delta"
    ],
    "uses": [
      "T2.4.1"
    ],
    "links": {
      "uses": [
        "T2.4.1"
      ],
      "related": [],
      "problems": [
        "H2.4"
      ]
    }
  },
  {
    "id": "B4.3.4",
    "kind": "bex",
    "section": "s2.b",
    "order": 60,
    "label": "《习题课讲义》例题 4.3.4",
    "title": "幂指型极限：先取对数",
    "source": "《习题课讲义》物理页 p.130",
    "sourceBook": "workbook",
    "sourcePages": [
      130
    ],
    "sourceFormat": "latex",
    "problem": "<p>求\\(\\displaystyle\\lim_{x\\to0}(\\cos x)^{1/x^2}\\)。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-heine",
      "tech-eps-delta"
    ],
    "uses": [
      "T2.4.1"
    ],
    "links": {
      "uses": [
        "T2.4.1"
      ],
      "related": [],
      "problems": [
        "H2.4"
      ]
    },
    "solution": "<p><strong>解</strong>  首先看出这个问题是\\(1^\\infty\\)型的不定式，因此可以试用上述第二个重要极限。改写原问题如下：\\[\\begin{aligned}\n\\lim_{x\\to0}(\\cos x)^{1/x^2}\n&=\\lim_{x\\to0}\\left(1-2\\sin^2\\frac{x}{2}\\right)^{1/x^2}\\\\\n&=\\lim_{x\\to0}\\left(1-2\\sin^2\\frac{x}{2}\\right)^{\\frac1{-2\\sin^2(x/2)}\\cdot\\frac{-2\\sin^2(x/2)}{x^2}}.\n\\end{aligned}\\]由于\\(\\displaystyle\\lim_{x\\to0}\\frac{2\\sin^2(x/2)}{x^2}=\\lim_{x\\to0}\\left(\\frac{\\sin(x/2)}{x/2}\\right)^2\\cdot\\frac12=\\frac12\\)，因此答案是\\(\\mathrm e^{-1/2}\\)。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B4.4.3",
    "kind": "bex",
    "section": "s2.b",
    "order": 70,
    "label": "《习题课讲义》例题 4.4.3",
    "title": "没有阶的无穷小量",
    "source": "《习题课讲义》物理页 p.134",
    "sourceBook": "workbook",
    "sourcePages": [
      134
    ],
    "sourceFormat": "latex",
    "problem": "<p>证明：当\\(x\\to0\\)时无穷小量\\(x\\sin\\dfrac1x\\)没有阶。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-heine",
      "tech-eps-delta"
    ],
    "uses": [
      "T2.4.1"
    ],
    "links": {
      "uses": [
        "T2.4.1"
      ],
      "related": [],
      "problems": [
        "H2.4"
      ]
    },
    "solution": "<p><strong>证</strong>  这只要观察\\[\\lim_{x\\to0}\\frac{x\\sin\\dfrac1x}{x^\\alpha}\\]即可。如取\\(\\alpha\\geqslant1\\)，则上述极限不存在；但若取\\(\\alpha<1\\)，则上述极限为0，因此没有阶。但是也可以说它的阶比任何\\(\\alpha<1\\)高。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B4.4.5",
    "kind": "bex",
    "section": "s2.b",
    "order": 80,
    "label": "《习题课讲义》例题 4.4.5",
    "title": "等价量与主项相消",
    "source": "《习题课讲义》物理页 p.136–137",
    "sourceBook": "workbook",
    "sourcePages": [
      136,
      137
    ],
    "sourceFormat": "latex",
    "problem": "<p>求极限\\(\\displaystyle\\lim_{x\\to0}\\frac{\\sin x-\\tan x}{x^3}\\)。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-heine",
      "tech-eps-delta"
    ],
    "uses": [
      "T2.4.1"
    ],
    "links": {
      "uses": [
        "T2.4.1"
      ],
      "related": [],
      "problems": [
        "H2.4"
      ]
    },
    "solution": "<p><strong>解1</strong>  将表达式进行分解，利用已知极限即可如下计算：\\[\\lim_{x\\to0}\\frac{\\sin x-\\tan x}{x^3}=\\lim_{x\\to0}\\left(\\frac{\\sin x}{x}\\cdot\\frac1{\\cos x}\\cdot\\frac{\\cos x-1}{x^2}\\right)=-\\frac12.\\qquad\\square\\]</p><p><strong>解2</strong>  若用等价量代换法，则可写出\\(\\dfrac{\\sin x-\\tan x}{x^3}=\\dfrac{\\sin x(\\cos x-1)}{x^3\\cos x}\\)，然后利用当\\(x\\to0\\)时的等价关系\\(\\sin x\\sim x\\)，\\(1-\\cos x\\sim\\dfrac12x^2\\)和\\(\\cos x\\sim1\\)，将上面的表达式中的\\(\\sin x\\)换为\\(x\\)，\\(\\cos x\\)换为1，\\(\\cos x-1\\)换为\\(-\\dfrac12x^2\\)，就有\\[\\lim_{x\\to0}\\frac{\\sin x-\\tan x}{x^3}=\\lim_{x\\to0}\\frac{\\sin x(\\cos x-1)}{x^3\\cos x}=\\lim_{x\\to0}\\frac{x\\left(-\\frac12x^2\\right)}{x^3}=-\\frac12.\\qquad\\square\\]</p><p><strong>小结</strong>  一般的等价量代换法可以叙述如下：</p><p>设要求极限\\(\\displaystyle\\lim_{x\\to a}uv\\)，其中\\(u,v\\)是\\(x\\)的函数。如已知\\(u\\sim u_1\\ (x\\to a)\\)，则可以将上式中的因子\\(u\\)用\\(u_1\\)代替，写成公式就是\\[\\lim_{x\\to a}uv=\\lim_{x\\to a}\\left(\\frac{u}{u_1}\\right)u_1v=\\lim_{x\\to a}u_1v,\\tag{4.8}\\]</p><p>这就是说可以将\\(u\\)换成\\(u_1\\)（其中假定在\\(a\\)邻近\\(u_1\\ne0\\)）。当然这个做法可以反复使用，例如在例题4.4.5的解2中就代换了三个因子，使函数的表达式大大简化。</p>在这里要强调指出：在对于形式为\\(u+v\\)或\\((u+v)w\\)的函数求极限时，即使有\\(u\\sim u_1\\)也不能将\\(u\\)随便换成\\(u_1\\)。例如在例题4.4.5中，以下做法都是错误的：<ol class=\"tex-enumerate\" start=\"1\" style=\"list-style-type:decimal\"><li><p>利用\\(\\sin x\\sim\\tan x\\ (x\\to0)\\)得到\\(\\displaystyle\\lim_{x\\to0}\\frac{\\sin x-\\tan x}{x^3}=\\lim_{x\\to0}\\frac{\\sin x-\\sin x}{x^3}=0\\)。</p></li><li><p>利用\\(\\sin x\\sim x\\ (x\\to0)\\)得到\\(\\displaystyle\\lim_{x\\to0}\\frac{\\sin x-\\tan x}{x^3}=\\lim_{x\\to0}\\frac{x-\\tan x}{x^3}=-\\frac13\\)。</p></li><li><p>利用\\(\\tan x\\sim x\\ (x\\to0)\\)得到\\(\\displaystyle\\lim_{x\\to0}\\frac{\\sin x-\\tan x}{x^3}=\\lim_{x\\to0}\\frac{\\sin x-x}{x^3}=-\\frac16\\)。</p></li></ol>这三个例子中的最后一步都没有错（其中后两个数值\\(-\\dfrac13\\)和\\(-\\dfrac16\\)的计算在学了微分学后就可以得到），但答案都是错的。其原因是第一步的代换没有根据。<p>什么条件下才可以在和式中用等价量代换？</p><p>假定考虑的极限过程为\\(x\\to a\\)，则一个容易证明的充分条件就是\\[u\\sim u_1,\\quad v\\sim v_1,\\quad\\lim_{x\\to a}u+v\\ne0\\ \\Longrightarrow\\ u+v\\sim u_1+v_1.\\tag{4.9}\\]它清楚地表明，在和式中用等价量代换出错的根源就在于当时起作用的是更高阶的无穷小量。关于(4.9)的证明从略。这方面有许多研究，感兴趣的读者可以参考[57]以及其中所引的文献。</p><p>实际上等价量代换（在无穷小量的情况）的本质就是用较为简单的无穷小量代替比较复杂的无穷小量，而将两个无穷小量之间的差略去不计。当然，这时它们的差必须是更高阶的无穷小量。一种安全的做法就是保留高阶无穷小量，而不是简单的代换。从下一个例题中可以看到这是如何进行的。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B4.4.6",
    "kind": "bex",
    "section": "s2.b",
    "order": 90,
    "label": "《习题课讲义》例题 4.4.6",
    "title": "等价量代换的边界与细节",
    "source": "《习题课讲义》物理页 p.137–138",
    "sourceBook": "workbook",
    "sourcePages": [
      137,
      138
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f(x)=\\dfrac{m}{1-x^m}-\\dfrac{n}{1-x^n}\\)，\\(m,n\\in\\mathbf N_+\\)，求极限\\(\\displaystyle\\lim_{x\\to1}f(x)\\)。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-heine",
      "tech-eps-delta"
    ],
    "uses": [
      "T2.4.1"
    ],
    "links": {
      "uses": [
        "T2.4.1"
      ],
      "related": [],
      "problems": [
        "H2.4"
      ]
    },
    "solution": "<p><strong>解</strong>  令\\(y=x-1\\)，则\\(x\\to1\\Longleftrightarrow y\\to0\\)。计算如下：\\[\\begin{aligned}\nf(x)=f(1+y)&=\\frac{m}{1-(1+y)^m}-\\frac{n}{1-(1+y)^n}\\\\\n&=\\frac{m[1-(1+y)^n]-n[1-(1+y)^m]}{[(1+y)^m-1]\\cdot[(1+y)^n-1]}\\\\\n&=\\frac{n\\left[my+\\frac{m(m-1)}2y^2+o(y^2)\\right]-m\\left[ny+\\frac{n(n-1)}2y^2+o(y^2)\\right]}{nm(y+o(y))\\cdot(y+o(y))}\\\\\n&=\\frac{\\frac{mn}2(m-n)y^2+o(y^2)}{mn(y^2+o(y^2))}=\\frac12(m-n)+o(1)\\quad(y\\to0),\n\\end{aligned}\\]</p><p>其中的\\(o(y^2),o(y),o(1)\\)均是对\\(y\\to0\\)而言的，可见极限为\\(\\dfrac12(m-n)\\)。\\(\\square\\)</p><p><strong>注</strong>  以上所用的方法已经超出了等价量代换法的思想。一般称\\[(1+y)^n=1+ny+o(y)\\quad(y\\to0)\\]或\\[(1+y)^n=1+ny+\\frac{n(n-1)}2y^2+o(y^2)\\quad(y\\to0)\\]中的\\(o(y)\\)或\\(o(y^2)\\)为余项。在上一个例题中出现的各个余项是根据需要而分别选取的。在今后学了微分学中带Peano（佩亚诺）余项的Taylor公式后（见命题7.2.2），可以将这个例题中的方法发展成更一般的方法（见§8.1“函数极限的计算”）。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B5.1.1",
    "kind": "bex",
    "section": "s2.b",
    "order": 100,
    "label": "《习题课讲义》例题 5.1.1",
    "title": "由 f(x)=f(2x) 证常值",
    "source": "《习题课讲义》物理页 p.142",
    "sourceBook": "workbook",
    "sourcePages": [
      142
    ],
    "sourceFormat": "latex",
    "problem": "<p>设函数\\(f\\)在\\(x=0\\)处连续，对每一个\\(x\\in\\mathbf R\\)成立\\(f(x)=f(2x)\\)。证明：\\(f\\)是常值函数。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-continuity",
      "tech-density"
    ],
    "uses": [
      "D2.7.1"
    ],
    "links": {
      "uses": [
        "D2.7.1"
      ],
      "related": [],
      "problems": [
        "H2.8"
      ]
    },
    "solution": "<p><strong>证</strong>  任取一个\\(x\\in\\mathbf R\\)，则\\[f(x)=f\\left(2\\cdot\\frac x2\\right)=f\\left(\\frac x2\\right)=f\\left(\\frac{x}{2^2}\\right)=\\cdots=f\\left(\\frac{x}{2^n}\\right).\\]利用\\(f(x)\\)在\\(x=0\\)连续，因此（根据连续性的第二定义）\\[\\lim_{n\\to\\infty}f\\left(\\frac{x}{2^n}\\right)=f(0).\\]这样就知道对每一个\\(x\\in\\mathbf R\\)成立\\(f(x)=f(0)\\)。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B5.1.2",
    "kind": "bex",
    "section": "s2.b",
    "order": 110,
    "label": "《习题课讲义》例题 5.1.2",
    "title": "连续函数在有理点相等则恒等",
    "source": "《习题课讲义》物理页 p.142–143",
    "sourceBook": "workbook",
    "sourcePages": [
      142,
      143
    ],
    "sourceFormat": "latex",
    "problem": "<p>设函数\\(f,g\\)是\\((-\\infty,+\\infty)\\)上的连续函数，又在所有有理点上\\(f(x)=g(x)\\)，证明：\\(f(x)\\equiv g(x)\\)。</p>",
    "idea": [
      "固定实数 x，取有理数 qₙ→x。f(qₙ)=g(qₙ)，两边分别用连续性取极限。"
    ],
    "techniques": [
      "tech-continuity",
      "tech-density"
    ],
    "uses": [
      "D2.7.1"
    ],
    "links": {
      "uses": [
        "D2.7.1"
      ],
      "related": [],
      "problems": [
        "H2.8"
      ]
    },
    "solution": "<p><strong>证</strong>  只要对\\(\\mathbf R\\)中的每个无理数\\(x\\)证明\\(f(x)=g(x)\\)成立即可。取有理数列\\(\\{r_n\\}\\)，使\\(\\displaystyle\\lim_{n\\to\\infty}r_n=x\\)。例如，取无理数\\(x\\)的不足近似值\\(r_n=[10^nx]/10^n\\)，则有\\[r_n=\\frac{[10^nx]}{10^n}=\\frac{10^nx-\\theta_{x,n}}{10^n},\\]其中\\(0\\leqslant\\theta_{x,n}<1\\)。因此就有\\(r_n\\to x\\ (n\\to\\infty)\\)。</p><p>由于\\(f(r_n)=g(r_n)\\)，\\(n\\in\\mathbf N_+\\)，\\(f,g\\)在点\\(x\\)连续，利用连续性的第二定义，就有\\[f(x)=\\lim_{n\\to\\infty}f(r_n)=\\lim_{n\\to\\infty}g(r_n)=g(x).\\qquad\\square\\]</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "固定实数 x，取有理数 qₙ→x。f(qₙ)=g(qₙ)，两边分别用连续性取极限。"
  },
  {
    "id": "B5.1.3",
    "kind": "bex",
    "section": "s2.b",
    "order": 120,
    "label": "《习题课讲义》例题 5.1.3",
    "title": "Cauchy 函数方程的连续解",
    "source": "《习题课讲义》物理页 p.143–144",
    "sourceBook": "workbook",
    "sourcePages": [
      143,
      144
    ],
    "sourceFormat": "latex",
    "problem": "<p>设函数\\(f\\)在\\(x=0\\)处连续，且对一切\\(x,y\\)有\\(f(x+y)=f(x)+f(y)\\)。证明\\(f\\)在\\(\\mathbf R\\)上连续，且\\(f(x)=f(1)x\\)。</p>",
    "idea": [
      "先证 f(0)=0、奇性，再由归纳得整数倍关系，继而得到有理数上 f(q)=f(1)q，最后利用有理数稠密与连续延拓。"
    ],
    "techniques": [
      "tech-continuity",
      "tech-density"
    ],
    "uses": [
      "D2.7.1"
    ],
    "links": {
      "uses": [
        "D2.7.1"
      ],
      "related": [],
      "problems": [
        "H2.8"
      ]
    },
    "solution": "<p><strong>证</strong>  在方程\\(f(x+y)=f(x)+f(y)\\)中令\\(y=0\\)，可知\\(f(0)=0\\)。因此有\\[\\lim_{x\\to0}f(x)=0.\\]任取点\\(x_0\\in\\mathbf R\\)，将\\(x\\)写成\\(x=x_0+\\Delta x\\)，计算极限\\[\\begin{aligned}\n\\lim_{x\\to x_0}f(x)&=\\lim_{\\Delta x\\to0}f(x_0+\\Delta x)\\\\\n&=\\lim_{\\Delta x\\to0}[f(x_0)+f(\\Delta x)]\\\\\n&=f(x_0)+\\lim_{\\Delta x\\to0}f(\\Delta x)=f(x_0),\n\\end{aligned}\\]可见\\(f\\)处处连续。</p><p>由于\\(f(x)+f(-x)=f(x+(-x))=f(0)=0\\)，可见有\\(f(-x)=-f(x)\\)。因此只需讨论\\(x\\)为正数的情况。对正有理数\\(x=m/n\\)，其中\\(m,n\\in\\mathbf N_+\\)，用数学归纳法可以知道对正整数\\(m\\in\\mathbf N_+\\)成立\\[f(mx)=mf(x).\\]再从\\[f(x)=f\\left(n\\cdot\\frac xn\\right)=nf\\left(\\frac xn\\right)\\]得到\\(f\\left(\\dfrac xn\\right)=\\dfrac1nf(x)\\)。因此就有\\[f\\left(\\frac mnx\\right)=mf\\left(\\frac xn\\right)=\\frac mnf(x).\\]令\\(x=1\\)，代入得到\\[f\\left(\\frac mn\\right)=\\frac mnf(1).\\]因此，等式\\(f(x)=f(1)x\\)对一切有理数\\(x\\in\\mathbf Q\\)已成立。最后，利用例题5.1.2的结论，就知道\\(f(x)=f(1)x\\)对一切实数\\(x\\)成立。\\(\\square\\)</p><p><strong>注</strong>  本例与例题5.1.1都是函数方程问题（参见[14,44]）。但本例的结论和证明的方法具有较大的典型意义。函数方程方面的基本材料可以看[59]第一册的§1.10。在[66]的第48—50页有这方面的较新材料。此外，本题所求出的是该函数方程的连续解。实际上，这个函数方程还有不连续解。由以上证明可见，这个方程的解只要在一个点上连续，就处处连续。因此所说的不连续解一定是处处不连续的函数。有兴趣的读者可以参考[58]的第68—70页。</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "先证 f(0)=0、奇性，再由归纳得整数倍关系，继而得到有理数上 f(q)=f(1)q，最后利用有理数稠密与连续延拓。"
  },
  {
    "id": "B5.1.4",
    "kind": "bex",
    "section": "s2.b",
    "order": 130,
    "label": "《习题课讲义》例题 5.1.4",
    "title": "Riemann 函数的连续性",
    "source": "《习题课讲义》物理页 p.144–145",
    "sourceBook": "workbook",
    "sourcePages": [
      144,
      145
    ],
    "sourceFormat": "latex",
    "problem": "<p>Riemann函数的定义为\\[R(x)=\\begin{cases}\\dfrac1q,&x=\\dfrac pq,\\text{其中}p,q\\text{为互素整数},q>0,\\\\[4pt]0,&x\\text{为无理数}.\\end{cases}\\]确定\\(R\\)的间断点及其类型。（对于\\(x=0\\)，可写出\\(0=\\dfrac01\\)，因此取\\(R(0)=1\\)。）</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-continuity",
      "tech-density"
    ],
    "uses": [
      "D2.7.1"
    ],
    "links": {
      "uses": [
        "D2.7.1"
      ],
      "related": [],
      "problems": [
        "H2.8"
      ]
    },
    "solution": "<p><strong>解</strong>  以下主要是证明对每个\\(x_0\\in\\mathbf R\\)成立\\[\\lim_{x\\to x_0}R(x)=0.\\tag{5.1}\\]如果这一点已得到证明，则从函数\\(R(x)\\)的定义即可以知道，在所有无理点处\\(R(x)\\)连续，而在所有有理点处\\(R(x)\\)不连续，且为可去间断点。</p><p>取定\\(x_0\\)。由于(5.1)与\\(R(x_0)\\)无关，因此无需区分\\(x_0\\)是有理点或无理点。</p><p>对给定的\\(\\varepsilon>0\\)，我们只需要证明有\\(\\delta>0\\)，使得当\\(0<|x-x_0|<\\delta\\)时，成立\\((0\\leqslant)R(x)<\\varepsilon\\)。考虑其反面，使这个不等式不成立（即\\(R(x)\\geqslant\\varepsilon\\)）的\\(x\\)是什么？当然\\(x\\)只能是有理数。将它写成\\(x=p/q\\)，其中\\(p,q\\)为互素的整数，\\(q>0\\)，则有\\[R\\left(\\frac pq\\right)=\\frac1q\\geqslant\\varepsilon.\\]这等价于\\(q\\leqslant\\dfrac1\\varepsilon\\)，即\\[q\\in\\left\\{1,2,\\ldots,\\left[\\frac1\\varepsilon\\right]\\right\\}.\\]由以上分析可见，可以先取\\(\\delta_1=1\\)，然后将去心邻域\\((x_0-1,x_0+1)\\)中分母为\\(q\\in\\{1,2,\\ldots,[1/\\varepsilon]\\}\\)的所有有理数\\(p/q\\)都挑出来。由于这样的有理数至多只有有限个，可以将它们记为\\(x_1,x_2,\\ldots,x_k\\)，然后取\\[\\delta=\\min\\{1,|x_1-x_0|,|x_2-x_0|,\\ldots,|x_k-x_0|\\},\\]则当\\(0<|x-x_0|<\\delta\\)时就成立\\(0\\leqslant R(x)<\\varepsilon\\)。因此(5.1)成立。\\(\\square\\)</p><p><strong>注</strong>  如果用\\(\\delta_1=\\varepsilon^2/2\\)代替\\(\\delta_1=1\\)，则可以证明：在\\((x_0-\\delta_1)\\cup(x_0+\\delta_1)\\)中分母\\(q\\leqslant1/\\varepsilon\\)的有理数\\(p/q\\)至多只有一个（见[42]）。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B5.2.1",
    "kind": "bex",
    "section": "s2.b",
    "order": 140,
    "label": "《习题课讲义》例题 5.2.1",
    "title": "二分法与闭区间套证零点",
    "source": "《习题课讲义》物理页 p.146–147",
    "sourceBook": "workbook",
    "sourcePages": [
      146,
      147
    ],
    "sourceFormat": "latex",
    "problem": "<p>用闭区间套定理和Bolzano二分法证明零点存在定理。</p>",
    "idea": [
      "每次二分保留端点异号的一半，长度按 2⁻ⁿ 缩小。公共点若函数值非零，局部保号与充分小区间端点异号矛盾。"
    ],
    "techniques": [
      "tech-dichotomy",
      "tech-nested"
    ],
    "uses": [
      "T2.8.1"
    ],
    "links": {
      "uses": [
        "T2.8.1"
      ],
      "related": [],
      "problems": [
        "H2.8"
      ]
    },
    "solution": "<p><strong>证</strong>  记\\(a=a_1,b=b_1\\)。用区间的中点\\(c_1=(a_1+b_1)/2\\)从\\([a_1,b_1]\\)得到两个闭子区间\\([a_1,c_1]\\)和\\([c_1,b_1]\\)。考虑\\(f(c_1)\\)的符号。如果恰好有\\(f(c_1)=0\\)，则\\(c_1\\)就是\\(f\\)的零点，讨论结束。否则，由于\\(f(a_1)\\)和\\(f(b_1)\\)异号，其中一定有一个值的符号和\\(f(c_1)\\)的符号相反。因此在两个闭子区间中必有一个闭子区间，在它的两端\\(f\\)的值异号。将这个闭子区间记为\\([a_2,b_2]\\)，这时满足条件\\(f(a_2)f(b_2)<0\\)。</p><p>用数学归纳法可以证明，或者在有限次运用二分法后已经找到了\\(f\\)的一个零点，或者以上过程可以无限地做下去，得到一个闭区间套\\(\\{[a_n,b_n]\\}\\)。由于这个闭区间套是根据以上过程归纳地构造出来的，因此它具有以下特点：\\[(1)\\ b_{n+1}-a_{n+1}=(b_n-a_n)/2;\\qquad(2)\\ f(a_n)f(b_n)<0,\\ \\forall n\\in\\mathbf N_+.\\]对这个\\(\\{[a_n,b_n]\\}\\)应用闭区间套定理，就知道存在一个点\\(\\xi\\)，使得</p><p>\\[\\lim_{n\\to\\infty}a_n=\\lim_{n\\to\\infty}b_n=\\xi.\\]考虑\\(f(\\xi)\\)的符号。如果\\(f(\\xi)\\ne0\\)，则从连续函数的局部保号性定理，就有\\(\\xi\\)的一个邻域\\(O(\\xi)\\)，使得\\(f\\)在邻域\\(O(\\xi)\\)上同号。但当\\(n\\)充分大时，\\(a_n\\)和\\(b_n\\)将同时进入这个邻域，从而保号性与\\(f(a_n)f(b_n)<0\\)矛盾。因此只能有\\(f(\\xi)=0\\)。\\(\\square\\)</p><p><strong>注1</strong>  这个证明是闭区间套定理的典型应用。如在第三章中所说，闭区间套定理可以将原来的闭区间的某种性质“凝聚”到某一个点的附近。在上面正是这样做的。通过Bolzano二分法，函数\\(f\\)在区间\\([a,b]\\)两端异号这个性质导致函数\\(f\\)在每个区间\\([a_n,b_n]\\)的两端异号，而且将这个性质“凝聚”到一个点\\(\\xi\\)的任意邻近。从而如\\(f(\\xi)\\ne0\\)的话，就与连续函数的局部保号性矛盾。</p><p><strong>注2</strong>  这个证明方法有一个优点，即可以用于求近似解。（我们将这类证明方法称为构造性的证明。）例如，设\\(f\\)在区间\\([0,1]\\)上连续，\\(f(0)f(1)<0\\)，且只有一个根\\(\\xi\\)。用以上二分法做9次，得到\\([a_{10},b_{10}]\\)。取这个区间的中点\\(c\\)为近似值，则误差可估计为\\[|c-\\xi|<2^{-10}\\approx0.001.\\]当然，这个方法相当原始，计算效率也低。较好的求根方法见§8.7。</p><p>在第三章中曾指出，在上述注解1的意义上，覆盖定理具有与闭区间套定理相反的特点，即可以从局部性质推出整体性质。根据具体问题的特点，可以事先看出应当采取什么思路。由于条件是非局部的，而所要证明的结论，即在一个点上函数值为0，是局部的，这与覆盖定理的方向相反。由此可见，若用覆盖定理证明零点存在定理的话，就应当用反证法。</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "每次二分保留端点异号的一半，长度按 2⁻ⁿ 缩小。公共点若函数值非零，局部保号与充分小区间端点异号矛盾。"
  },
  {
    "id": "B5.2.2",
    "kind": "bex",
    "section": "s2.b",
    "order": 150,
    "label": "《习题课讲义》例题 5.2.2",
    "title": "Lebesgue 数与覆盖证零点",
    "source": "《习题课讲义》物理页 p.147–148",
    "sourceBook": "workbook",
    "sourcePages": [
      147,
      148
    ],
    "sourceFormat": "latex",
    "problem": "<p>用覆盖定理证明零点存在定理。</p>",
    "idea": [
      "反设无零点，每点有保号邻域。Lebesgue 数保证足够近的两点同号，再把 [a,b] 分成有限小段传递符号，与端点异号矛盾。"
    ],
    "techniques": [
      "tech-heine-borel",
      "tech-contradiction"
    ],
    "uses": [
      "T2.8.1"
    ],
    "links": {
      "uses": [
        "T2.8.1"
      ],
      "related": [],
      "problems": [
        "H2.8"
      ]
    },
    "solution": "<p><strong>证</strong>  用反证法。设连续函数\\(f\\)在区间\\([a,b]\\)两端有\\(f(a)f(b)<0\\)，但在区间中无零点。任取一点\\(x_0\\in[a,b]\\)，因为\\(f(x_0)\\ne0\\)，从连续函数的局部保号性定理，存在\\(\\delta>0\\)，使得函数\\(f\\)在邻域\\(O_\\delta(x_0)\\cap[a,b]\\)上保号。对区间\\([a,b]\\)中的每一个点都这样做，就得到区间\\([a,b]\\)的一个开覆盖。在这个开覆盖中的每一个开区间（和区间\\([a,b]\\)的交集）上，函数\\(f\\)保号。</p><p>若现在直接用覆盖定理，则不容易说清楚如何引出与条件\\(f(a)f(b)<0\\)的矛盾（请读者试试看）。改用加强形式的覆盖定理（即第三章例题3.5.3），存在Lebesgue数\\(\\delta>0\\)，使得对\\([a,b]\\)中的任何两点\\(x',x''\\)，只要\\(|x'-x''|<\\delta\\)，就有开覆盖中的某一个开区间将这两个点\\(x',x''\\)覆盖住。对本题的开覆盖来说，即保证了当\\(|x'-x''|<\\delta\\)时，\\(f(x')\\)和\\(f(x'')\\)同号，即\\(f(x')f(x'')>0\\)。</p><p>用这个Lebesgue数\\(\\delta\\)在区间\\([a,b]\\)中插入一系列点，连同端点一起，记为\\[a=x_0<x_1<x_2<\\cdots<x_n=b,\\]使得\\(|x_i-x_{i-1}|<\\delta\\)，\\(i\\in\\{1,2,\\ldots,n\\}\\)。由于\\(f(x_{i-1})f(x_i)>0\\)，\\(i\\in\\{1,2,\\ldots,n\\}\\)，可见\\(f(a)f(b)>0\\)。引出矛盾。\\(\\square\\)</p><p><strong>注</strong>  与用闭区间套定理的证明比较，可见这个证明不是构造性的。它断定了根的存在，但并未提供方法去求这个根。这种证明称为非构造性证明，或纯粹存在性证明。在过去已遇到过很多这类证明。例如用反证法的证明都是如此。</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "反设无零点，每点有保号邻域。Lebesgue 数保证足够近的两点同号，再把 [a,b] 分成有限小段传递符号，与端点异号矛盾。"
  },
  {
    "id": "B5.2.3",
    "kind": "bex",
    "section": "s2.b",
    "order": 160,
    "label": "《习题课讲义》例题 5.2.3",
    "title": "确界两向排除证零点",
    "source": "《习题课讲义》物理页 p.148–149",
    "sourceBook": "workbook",
    "sourcePages": [
      148,
      149
    ],
    "sourceFormat": "latex",
    "problem": "<p>用确界存在定理和Lebesgue方法证明零点存在定理。</p>",
    "idea": [
      "取非负值集 S 的上确界 ξ。若 f(ξ)>0，右侧仍非负，违背上界；若 f(ξ)<0，左侧一片负值，违背最小上界。"
    ],
    "techniques": [
      "tech-supinf",
      "tech-two-sided"
    ],
    "uses": [
      "T2.8.1"
    ],
    "links": {
      "uses": [
        "T2.8.1"
      ],
      "related": [],
      "problems": [
        "H2.8"
      ]
    },
    "solution": "<p><strong>证</strong> （请参考关于Lebesgue方法的例题3.5.2和例题3.7.1的证6。）为确定起见，设\\(f(a)>0,f(b)<0\\)。定义数集\\[S=\\{x\\in[a,b]\\mid f(x)\\geqslant0\\}.\\tag{5.2}\\]从\\(f(a)>0\\)知\\(a\\in S\\)，所以\\(S\\)为非空有界数集。用确界存在定理，记\\(\\xi\\)为\\(S\\)的上确界。由于\\(f(b)<0\\)，我们知道\\(f\\)在\\(b\\)附近也取负值（局部保号性），因此成立\\[\\xi=\\sup S<b.\\]我们断言：\\(f(\\xi)=0\\)。</p><p>由于实数只有三种可能，即大于0，等于0和小于0（即实数的三歧性），因此只要证明\\(f(\\xi)>0\\)和\\(f(\\xi)<0\\)都不可能。</p><p>如\\(f(\\xi)>0\\)，则\\(\\xi\\in S\\)。由于\\(\\xi<b\\)和连续函数的局部保号性，\\(f\\)在点\\(\\xi\\)的右侧邻近也取正值。这与\\(\\xi\\)是数集\\(S\\)的上界相矛盾。</p><p>如\\(f(\\xi)<0\\)，则同理知道\\(f\\)在点\\(\\xi\\)左侧邻近也取负值。这与\\(\\xi\\)是数集\\(S\\)的最小上界矛盾。\\(\\square\\)</p><strong>注</strong>  这个证明也没有能够提供具体的求根方法，但从方法上看并不抽象，倒是有很直观的几何意义。如右边的图5.1所示，函数\\(y=f(x)\\)在\\([a,b]\\)内有三个零点。由公式(5.2)定义的数集\\(S\\)在图上由两个粗黑线段表示。数集\\(S\\)的上确界\\(\\xi\\)就是\\(f(x)\\)的最大的零点。<aside class=\"source-figure-note\"><strong>图5.1</strong>　此图为 TikZ 矢量原图；请点击本页右上方“教材原页核对”查看完整图形。</aside>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "取非负值集 S 的上确界 ξ。若 f(ξ)>0，右侧仍非负，违背上界；若 f(ξ)<0，左侧一片负值，违背最小上界。"
  },
  {
    "id": "B5.2.4",
    "kind": "bex",
    "section": "s2.b",
    "order": 170,
    "label": "《习题课讲义》例题 5.2.4",
    "title": "连续自映射的不动点",
    "source": "《习题课讲义》物理页 p.149",
    "sourceBook": "workbook",
    "sourcePages": [
      149
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\in C[a,b]\\)，且有\\(f([a,b])\\subset[a,b]\\)。证明：存在\\(\\xi\\in[a,b]\\)，使得\\(f(\\xi)=\\xi\\)（即\\(f\\)在区间\\([a,b]\\)中有不动点）。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-intermediate-value"
    ],
    "uses": [
      "T2.8.1"
    ],
    "links": {
      "uses": [
        "T2.8.1"
      ],
      "related": [],
      "problems": [
        "H2.8"
      ]
    },
    "solution": "<p><strong>证</strong>  引入辅助函数\\(F(x)=f(x)-x\\)。从条件\\(f([a,b])\\subset[a,b]\\)可以得到\\[F(a)=f(a)-a\\geqslant0,\\qquad F(b)=f(b)-b\\leqslant0,\\]因此\\(F(a)F(b)\\leqslant0\\)。如果此式等于零，则\\(f\\)以\\(a\\)或\\(b\\)为不动点。否则，对函数\\(F\\)应用连续函数的零点存在定理，知道\\(f\\)在\\((a,b)\\)中有不动点。\\(\\square\\)</p><p><strong>注</strong>  这个例题是著名的Brouwer（布劳威尔）不动点定理的特例。Brouwer不动点定理是说，从\\(n\\)维空间的球\\[D^n=\\{x\\in\\mathbf R^n\\mid x_1^2+x_2^2+\\cdots+x_n^2\\leqslant1\\}\\]到自身的连续映射必有不动点。在数轴上的闭区间就是一维的球。关于Brouwer不动点定理的一个简洁而漂亮的证明见[40]。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B5.2.5",
    "kind": "bex",
    "section": "s2.b",
    "order": 180,
    "label": "《习题课讲义》例题 5.2.5",
    "title": "逐步缩小 |f| 找零点",
    "source": "《习题课讲义》物理页 p.149–150",
    "sourceBook": "workbook",
    "sourcePages": [
      149,
      150
    ],
    "sourceFormat": "latex",
    "problem": "<p>若\\(f\\in C[a,b]\\)，且对每一个\\(x\\in[a,b]\\)存在\\(y\\in[a,b]\\)，使得\\(|f(y)|\\leqslant\\dfrac12|f(x)|\\)。证明：\\(f\\)在\\([a,b]\\)中有零点。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-intermediate-value"
    ],
    "uses": [
      "T2.8.1"
    ],
    "links": {
      "uses": [
        "T2.8.1"
      ],
      "related": [],
      "problems": [
        "H2.8"
      ]
    },
    "solution": "<p><strong>证</strong>  任取一点\\(x_0\\in[a,b]\\)，则存在\\(x_1\\in[a,b]\\)，使\\(|f(x_1)|\\leqslant\\dfrac12|f(x_0)|\\)。这样继续下去，就可以归纳地得到一个数列\\(\\{x_n\\}\\)，使得成立\\[|f(x_n)|\\leqslant\\frac12|f(x_{n-1})|\\leqslant\\cdots\\leqslant\\frac1{2^n}|f(x_0)|.\\]因此有\\(\\displaystyle\\lim_{n\\to\\infty}f(x_n)=0\\)，即数列\\(\\{f(x_n)\\}\\)为无穷小量。</p><p>对数列\\(\\{x_n\\}\\)用凝聚定理，存在收敛子列\\(\\{x_{n_k}\\}\\)。设极限为\\[\\lim_{k\\to\\infty}x_{n_k}=\\eta,\\]则有\\(\\eta\\in[a,b]\\)。由于\\(f\\)在\\(\\eta\\)连续，就有\\[\\lim_{k\\to\\infty}f(x_{n_k})=f(\\eta).\\]由于\\(\\{f(x_{n_k})\\}\\)是\\(\\{f(x_n)\\}\\)的子列，因此\\(f(\\eta)=0\\)。\\(\\square\\)</p><p><strong>注</strong>  在构造数列\\(\\{x_n\\}\\)时，有可能某个\\(x_n\\)恰好是\\(f\\)的零点。这时当然可以不必做下去。但上面写出的证明即使对这种特殊情况仍然是正确的。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B5.3.1",
    "kind": "bex",
    "section": "s2.b",
    "order": 190,
    "label": "《习题课讲义》例题 5.3.1",
    "title": "确界与凝聚定理证有界和最值",
    "source": "《习题课讲义》物理页 p.152",
    "sourceBook": "workbook",
    "sourcePages": [
      152
    ],
    "sourceFormat": "latex",
    "problem": "<p>用确界定理和凝聚定理同时证明有界性定理和最值定理。</p>",
    "idea": [
      "一条路线从值集确界出发，另一条从有界点列提取收敛子列。比较两种证明中“有界性”和“达到确界”分别怎样获得。"
    ],
    "techniques": [
      "tech-extreme-value",
      "tech-supinf"
    ],
    "uses": [
      "T2.8.6"
    ],
    "links": {
      "uses": [
        "T2.8.6"
      ],
      "related": [],
      "problems": [
        "H2.8"
      ]
    },
    "solution": "<p><strong>证</strong>  由于值域\\(f([a,b])\\)非空，因此可取\\[M=\\sup f([a,b]),\\qquad m=\\inf f([a,b]).\\]这里并未假定\\(M,m\\)是有限数。我们的目的是证明\\(M,m\\in f([a,b])\\)。以下只写出\\(M\\in f([a,b])\\)的证明，它同时说明\\(f\\)在\\([a,b]\\)上有上界。</p><p>从上确界的性质，在\\([a,b]\\)中存在数列\\(\\{x_n\\}\\)，使得\\(\\displaystyle\\lim_{n\\to\\infty}f(x_n)=M\\)。（对\\(M\\)为有限数的情况，见例题3.1.3；对\\(M=+\\infty\\)，请读者完成。）对\\(\\{x_n\\}\\)用凝聚定理，有收敛子列\\(\\{x_{n_k}\\}\\)。记该子列的极限为\\(\\xi\\)，则点\\(\\xi\\in[a,b]\\)。由\\(f\\)在\\(\\xi\\)处的连续性，就有\\[f(\\xi)=\\lim_{k\\to\\infty}f(x_{n_k})=M.\\]这就表示\\(M\\in f([a,b])\\)。\\(\\square\\)</p><p><strong>注1</strong>  请读者回答：上述证明中，闭区间的“闭”这个关键条件用在哪里？</p><p><strong>注2</strong>  实际上用覆盖定理或闭区间套定理都不难同时证明有界性定理与最值定理。这是实数系基本定理的很好的练习题。请读者试之。</p><p>下一个证明说明从有界性定理到最值定理只是一步之遥。</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "一条路线从值集确界出发，另一条从有界点列提取收敛子列。比较两种证明中“有界性”和“达到确界”分别怎样获得。"
  },
  {
    "id": "B5.3.2",
    "kind": "bex",
    "section": "s2.b",
    "order": 200,
    "label": "《习题课讲义》例题 5.3.2",
    "title": "辅助函数 1/(M-f) 证最值",
    "source": "《习题课讲义》物理页 p.152–153",
    "sourceBook": "workbook",
    "sourcePages": [
      152,
      153
    ],
    "sourceFormat": "latex",
    "problem": "<p>用两次有界性定理就可以证明最值定理，关键是设计一个适当的辅助函数（见[14]）。</p>",
    "idea": [
      "已知有界后令 M=sup f。若 f<M，则 1/(M-f) 连续，应有界；但由上确界取点它又任意大。"
    ],
    "techniques": [
      "tech-extreme-value",
      "tech-supinf"
    ],
    "uses": [
      "T2.8.6"
    ],
    "links": {
      "uses": [
        "T2.8.6"
      ],
      "related": [],
      "problems": [
        "H2.8"
      ]
    },
    "solution": "<p><strong>证</strong>  只证明其中的最大值部分。由有界性定理知道，若\\(f\\in C[a,b]\\)，则\\(f\\)有上界。因此值域的上确界\\(M=\\sup f([a,b])\\)是有限数。我们断言\\(M\\in f([a,b])\\)。</p><p>反证法。若\\(M\\notin f([a,b])\\)，则有\\(f(x)<M\\)，\\(\\forall x\\in[a,b]\\)。构造辅助函数\\[g(x)=\\frac1{M-f(x)}.\\]由于\\(f\\in C[a,b]\\)，且\\(f\\)的取值始终小于\\(M\\)，因此从连续函数的除法运算法则知道，函数\\(g\\)在\\([a,b]\\)上处处连续，即也有\\(g\\in C[a,b]\\)。而且有\\(g(x)>0\\)，\\(x\\in[a,b]\\)。</p><p>对\\(g\\)再次应用有界性定理，知道它有上界，将它记为\\(M'\\)，则有\\[g(x)=\\frac1{M-f(x)}\\leqslant M',\\qquad\\forall x\\in[a,b].\\]这就导致\\[f(x)\\leqslant M-\\frac1{M'},\\qquad\\forall x\\in[a,b].\\]因此\\(M-\\dfrac1{M'}\\)是值域\\(f([a,b])\\)的上界。这与\\(M\\)是值域的最小上界矛盾。\\(\\square\\)</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "已知有界后令 M=sup f。若 f<M，则 1/(M-f) 连续，应有界；但由上确界取点它又任意大。"
  },
  {
    "id": "B5.3.3",
    "kind": "bex",
    "section": "s2.b",
    "order": 210,
    "label": "《习题课讲义》例题 5.3.3",
    "title": "端点极限有限则开区间有界",
    "source": "《习题课讲义》物理页 p.153",
    "sourceBook": "workbook",
    "sourcePages": [
      153
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\in C(a,b)\\)，\\(f(a^+)\\)和\\(f(b^-)\\)有限。证明：\\(f\\)在\\((a,b)\\)上有界。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-extreme-value",
      "tech-supinf"
    ],
    "uses": [
      "T2.8.6"
    ],
    "links": {
      "uses": [
        "T2.8.6"
      ],
      "related": [],
      "problems": [
        "H2.8"
      ]
    },
    "solution": "<p><strong>证1</strong>  在闭区间\\([a,b]\\)上构造辅助函数\\[F(x)=\\begin{cases}f(x),&x\\in(a,b),\\\\f(a^+),&x=a,\\\\f(b^-),&x=b.\\end{cases}\\]则可以看出\\(F\\in C[a,b]\\)。对\\(F\\)应用连续函数的有界性定理，可见\\(F\\)在\\([a,b]\\)上有界。因此\\(f\\)在\\((a,b)\\)上也有界。\\(\\square\\)</p><p><strong>证2</strong>  根据函数极限的局部有界性定理，存在\\(\\delta>0\\)，使得函数\\(f\\)在\\((a,a+\\delta)\\)和\\((b-\\delta,b)\\)上有界。这里假定有\\(a+\\delta<b-\\delta\\)成立。然后在闭区间\\([a+\\delta,b-\\delta]\\)上可以用有界性定理。这样就得到所要的结论。\\(\\square\\)</p><p><strong>注</strong>  证2对\\(a=-\\infty\\)和\\(b=+\\infty\\)的情况同样有效。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B5.4.1",
    "kind": "bex",
    "section": "s2.b",
    "order": 220,
    "label": "《习题课讲义》例题 5.4.1",
    "title": "覆盖定理证 Cantor 定理",
    "source": "《习题课讲义》物理页 p.155",
    "sourceBook": "workbook",
    "sourcePages": [
      155
    ],
    "sourceFormat": "latex",
    "problem": "<p>用覆盖定理证明Cantor定理。</p>",
    "idea": [
      "每点连续先得到两点函数值差的局部估计，再用 Lebesgue 数把任意足够近的两点放进同一邻域。"
    ],
    "techniques": [
      "tech-heine-borel",
      "tech-uniform-delta"
    ],
    "uses": [
      "T2.8.7"
    ],
    "links": {
      "uses": [
        "T2.8.7"
      ],
      "related": [],
      "problems": [
        "H2.8"
      ]
    },
    "solution": "<p><strong>证</strong>  \\(\\forall\\varepsilon>0\\)和\\(x_0\\in[a,b]\\)，由于\\(f\\)在\\(x_0\\)连续，存在\\(\\delta_0>0\\)，当\\(x\\in O_{\\delta_0}(x_0)\\cap[a,b]\\)时，成立\\(|f(x)-f(x_0)|<\\dfrac12\\varepsilon\\)。因此当\\(x',x''\\in O_{\\delta_0}(x_0)\\cap[a,b]\\)时，就有\\[|f(x')-f(x'')|\\leqslant|f(x')-f(x_0)|+|f(x_0)-f(x'')|<\\frac12\\varepsilon+\\frac12\\varepsilon=\\varepsilon.\\]对每个点\\(x\\in[a,b]\\)都这样做，就得到区间\\([a,b]\\)的一个开覆盖。这里出现了一个困难，即如果对这个开覆盖直接应用覆盖定理的话，则难以完成定理的证明。（读者可以试一下，看看困难何在。）再次应用例题3.5.3（即加强形式的覆盖定理），将其中的Lebesgue数记为\\(\\eta\\)。当\\(x',x''\\in[a,b]\\)，且\\(|x'-x''|<\\eta\\)时，在开覆盖中存在一个开区间，它覆盖点\\(x'\\)和\\(x''\\)。由上述构造方法，就知道成立\\[|f(x')-f(x'')|<\\varepsilon.\\]这样就已经证明了\\(f\\)在\\([a,b]\\)上一致连续。\\(\\square\\)</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "每点连续先得到两点函数值差的局部估计，再用 Lebesgue 数把任意足够近的两点放进同一邻域。"
  },
  {
    "id": "B5.4.2",
    "kind": "bex",
    "section": "s2.b",
    "order": 230,
    "label": "《习题课讲义》例题 5.4.2",
    "title": "凝聚定理证 Cantor 定理",
    "source": "《习题课讲义》物理页 p.155–156",
    "sourceBook": "workbook",
    "sourcePages": [
      155,
      156
    ],
    "sourceFormat": "latex",
    "problem": "<p>用凝聚定理证明Cantor定理。</p>",
    "idea": [
      "否定一致连续得到双序列，距离小于 1/n 而像差≥ε₀。对一个序列提取收敛子列，另一序列随之收敛，连续性使像差趋零。"
    ],
    "techniques": [
      "tech-bw",
      "tech-uniform-delta"
    ],
    "uses": [
      "T2.8.7"
    ],
    "links": {
      "uses": [
        "T2.8.7"
      ],
      "related": [],
      "problems": [
        "H2.8"
      ]
    },
    "solution": "<p><strong>证</strong>  用反证法。设\\(f\\in C[a,b]\\)，但在\\([a,b]\\)上不一致连续。应用§1.4的对偶法则，可以得到不一致连续的正面叙述：\\(\\exists\\varepsilon_0>0\\)，\\(\\forall\\delta>0\\)，\\(\\exists x',x''\\in[a,b]\\)，\\(|x'-x''|<\\delta\\)，使得\\(|f(x')-f(x'')|\\geqslant\\varepsilon_0\\)成立。</p><p>取\\(\\delta_n=1/n\\)，将对应的点\\(x',x''\\)记为\\(x_n\\)和\\(x_n'\\)，并对每一个\\(n\\in\\mathbf N_+\\)都这样做，就得到区间\\([a,b]\\)中的两个数列\\(\\{x_n\\}\\)和\\(\\{x_n'\\}\\)，使得\\[|x_n-x_n'|<\\frac1n,\\qquad|f(x_n)-f(x_n')|\\geqslant\\varepsilon_0,\\quad\\forall n\\in\\mathbf N_+.\\]对数列\\(\\{x_n\\}\\)用凝聚定理，知道存在收敛子列\\(\\{x_{n_k}\\}\\)。记它的极限为\\(\\xi\\)，即有\\[\\lim_{k\\to\\infty}x_{n_k}=\\xi.\\]</p><p>由于\\[x_{n_k}-\\frac1{n_k}<x'_{n_k}<x_{n_k}+\\frac1{n_k},\\]以及\\(n_k\\geqslant k\\)，因此数列\\(\\{x_n'\\}\\)的对应子列\\(\\{x'_{n_k}\\}\\)也收敛于\\(\\xi\\)，即有\\[\\lim_{k\\to\\infty}x'_{n_k}=\\xi.\\]由于\\(f\\)在点\\(\\xi\\)连续，因此对\\(\\varepsilon_0\\)，存在\\(\\eta>0\\)，当\\(x',x''\\in O_\\eta(\\xi)\\)时，成立\\(|f(x')-f(x'')|<\\varepsilon_0\\)。但当\\(k\\)充分大时，就有\\(x_{n_k},x'_{n_k}\\in O_\\eta(\\xi)\\)。这样就和\\[|f(x_{n_k})-f(x'_{n_k})|\\geqslant\\varepsilon_0\\]矛盾。\\(\\square\\)</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "否定一致连续得到双序列，距离小于 1/n 而像差≥ε₀。对一个序列提取收敛子列，另一序列随之收敛，连续性使像差趋零。"
  },
  {
    "id": "B5.4.4",
    "kind": "bex",
    "section": "s2.b",
    "order": 240,
    "label": "《习题课讲义》例题 5.4.4",
    "title": "两个区间的一致连续如何合并",
    "source": "《习题课讲义》物理页 p.157",
    "sourceBook": "workbook",
    "sourcePages": [
      157
    ],
    "sourceFormat": "latex",
    "problem": "<p>若函数\\(f\\)在区间\\((a,b]\\)和\\([b,c)\\)上分别为一致连续，证明：\\(f\\)在\\((a,c)\\)上一致连续。</p>",
    "idea": [
      "分别在两个区间取 δ₁、δ₂；跨 b 的两点需用 b 点连续或分两种情况，以 b 为跳板控制函数值差。"
    ],
    "techniques": [
      "tech-uniform-delta"
    ],
    "uses": [
      "T2.8.7"
    ],
    "links": {
      "uses": [
        "T2.8.7"
      ],
      "related": [],
      "problems": [
        "H2.8"
      ]
    },
    "solution": "<p><strong>证</strong>  对\\(\\varepsilon>0\\)，由条件知道存在\\(\\delta_1>0\\)，使得当\\(x',x''\\in(a,b]\\)且\\(|x'-x''|<\\delta_1\\)时，成立\\(|f(x')-f(x'')|<\\varepsilon/2\\)。又存在\\(\\delta_2>0\\)，使得当\\(x',x''\\in[b,c)\\)且\\(|x'-x''|<\\delta_2\\)时，成立\\(|f(x')-f(x'')|<\\varepsilon/2\\)。</p><p>取\\(\\delta=\\min\\{\\delta_1,\\delta_2\\}\\)。我们断言：当\\(x',x''\\in(a,c)\\)且\\(|x'-x''|<\\delta\\)时，成立\\(|f(x')-f(x'')|<\\varepsilon\\)。</p><p>先考虑\\(x'<b<x''\\)的情况。这时从\\(|x'-x''|<\\delta\\)推出\\(|x'-b|<\\delta_1\\)，\\(|x''-b|<\\delta_2\\)成立，因此\\[|f(x')-f(x'')|\\leqslant|f(x')-f(b)|+|f(b)-f(x'')|<\\frac\\varepsilon2+\\frac\\varepsilon2=\\varepsilon.\\]对于其他情况，即\\(x',x''\\)同属区间\\((a,b]\\)或\\([b,c)\\)，结论是明显的。因此就证明了\\(f\\)在\\((a,c)\\)上是一致连续的。\\(\\square\\)</p><p><strong>注</strong>  用下一个例题的结果可立即导致本题的结论。但上面的证明只涉及一致连续性的定义，完全是初等的。而下一个例题的证明则需要用到Cantor定理和Cauchy收敛准则，要“高级”得多。</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "分别在两个区间取 δ₁、δ₂；跨 b 的两点需用 b 点连续或分两种情况，以 b 为跳板控制函数值差。"
  },
  {
    "id": "B5.4.5",
    "kind": "bex",
    "section": "s2.b",
    "order": 250,
    "label": "《习题课讲义》例题 5.4.5",
    "title": "一致连续与端点有限极限",
    "source": "《习题课讲义》物理页 p.157–158",
    "sourceBook": "workbook",
    "sourcePages": [
      157,
      158
    ],
    "sourceFormat": "latex",
    "problem": "<p>证明：有界开区间\\((a,b)\\)上的连续函数\\(f\\)在\\((a,b)\\)上一致连续的充分必要条件是存在两个有限的单侧极限\\(f(a^+)\\)和\\(f(b^-)\\)。</p>",
    "idea": [
      "必要性由 Cauchy 准则证明端点极限存在；充分性补定义端点值，延拓为闭区间连续函数，再用 Cantor 定理。"
    ],
    "techniques": [
      "tech-uniform-delta",
      "tech-continuity"
    ],
    "uses": [
      "T2.8.7"
    ],
    "links": {
      "uses": [
        "T2.8.7"
      ],
      "related": [],
      "problems": [
        "H2.8"
      ]
    },
    "solution": "<p><strong>证</strong>  先证充分性。在闭区间\\([a,b]\\)上构造辅助函数\\[F(x)=\\begin{cases}f(a^+),&x=a,\\\\f(x),&x\\in(a,b),\\\\f(b^-),&x=b.\\end{cases}\\]则可以看出\\(F\\in C[a,b]\\)。对\\(F\\)应用Cantor定理，可见\\(F\\)在\\([a,b]\\)上一致连续。因此\\(f\\)在\\((a,b)\\)上也一致连续。（这与例题5.3.3的第一个证明完全相同。）</p><p>再证必要性。不妨只写出存在\\(f(a^+)\\)的证明。对\\(\\varepsilon>0\\)，由于\\(f\\)在\\((a,b)\\)上一致连续，因此存在\\(\\delta>0\\)，使得当\\(x',x''\\in(a,b)\\)，且\\(|x'-x''|<\\delta\\)时，成立\\(|f(x')-f(x'')|<\\varepsilon\\)。</p><p>因此当\\(x',x''\\in(a,a+\\delta)\\)时，就有\\(|f(x')-f(x'')|<\\varepsilon\\)成立。应用关于右侧极限的Cauchy收敛准则（命题4.2.5），可见存在极限\\(f(a^+)\\)。\\(\\square\\)</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "必要性由 Cauchy 准则证明端点极限存在；充分性补定义端点值，延拓为闭区间连续函数，再用 Cantor 定理。"
  },
  {
    "id": "B5.4.6",
    "kind": "bex",
    "section": "s2.b",
    "order": 260,
    "label": "《习题课讲义》例题 5.4.6",
    "title": "有限尾部控制无穷区间一致连续",
    "source": "《习题课讲义》物理页 p.158",
    "sourceBook": "workbook",
    "sourcePages": [
      158
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\in C[a,+\\infty)\\)，且存在有限极限\\(f(+\\infty)=A\\)。证明：\\(f\\)在\\([a,+\\infty)\\)上一致连续。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-uniform-delta"
    ],
    "uses": [
      "T2.8.7"
    ],
    "links": {
      "uses": [
        "T2.8.7"
      ],
      "related": [],
      "problems": [
        "H2.8"
      ]
    },
    "solution": "<p><strong>证</strong>  对\\(\\varepsilon>0\\)，存在\\(M>a\\)，当\\(x>M\\)时成立\\(|f(x)-A|<\\dfrac12\\varepsilon\\)。又利用Cantor定理，知道\\(f\\)在\\([a,M+1]\\)上一致连续。因此对上述\\(\\varepsilon\\)，存在\\(\\delta>0\\)，使得当\\(x',x''\\in[a,M+1]\\)且\\(|x'-x''|<\\delta\\)时，成立\\(|f(x')-f(x'')|<\\varepsilon\\)。</p><p>不妨假定上述\\(\\delta<1\\)。我们断言：当\\(x',x''\\in[a,+\\infty)\\)且\\(|x'-x''|<\\delta\\)时，成立\\(|f(x')-f(x'')|<\\varepsilon\\)。</p><p>实际上，如\\(x',x''\\in[a,M+1]\\)，则已无问题。又若\\(x',x''>M\\)，则有\\[|f(x')-f(x'')|\\leqslant|f(x')-A|+|A-f(x'')|<\\frac\\varepsilon2+\\frac\\varepsilon2=\\varepsilon.\\]由于\\(|x'-x''|<\\delta<1\\)，只可能发生以上两种情况。\\(\\square\\)</p><p><strong>注</strong>  在教学中发现，学生经常会对上述命题作出以下错误的证明：</p><p>“\\(\\forall\\varepsilon>0\\)，由于\\(f(+\\infty)=A\\)，因此存在\\(M>a\\)，使当\\(x',x''\\in[M,+\\infty)\\)时，\\(|f(x')-f(x'')|<\\varepsilon\\)。由\\(\\varepsilon\\)的任意性，得\\(f\\)在\\([M,+\\infty)\\)上一致连续。再由Cantor定理，\\(f\\)在\\([a,M+1]\\)上一致连续，所以\\(f\\)在\\([a,+\\infty)\\)上一致连续。”</p><p>请读者思考上述证明错在哪里。</p><p>但是对于在无限区间上的函数的一致连续性来说，上述极限\\(f(+\\infty)\\)的存在并非必要。函数的有界性也不是必要的。例如\\(f(x)=ax+b\\)在\\((-\\infty,+\\infty)\\)上一致连续。再举一个更有意义的例题。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B5.4.8",
    "kind": "bex",
    "section": "s2.b",
    "order": 270,
    "label": "《习题课讲义》例题 5.4.8",
    "title": "双序列否定 sinx² 一致连续",
    "source": "《习题课讲义》物理页 p.159",
    "sourceBook": "workbook",
    "sourcePages": [
      159
    ],
    "sourceFormat": "latex",
    "problem": "<p>证明：函数\\(\\sin x^2\\)在\\((-\\infty,+\\infty)\\)上不一致连续。</p>",
    "idea": [
      "在 sinx² 的快速振荡处取相邻零点与峰值点，横坐标距离趋零而函数值差保持 1。"
    ],
    "techniques": [
      "tech-uniform-delta",
      "tech-negation"
    ],
    "uses": [
      "T2.8.7"
    ],
    "links": {
      "uses": [
        "T2.8.7"
      ],
      "related": [],
      "problems": [
        "H2.8"
      ]
    },
    "solution": "<p><strong>证</strong>  用反证法。设\\(\\sin x^2\\)（如图5.2所示）在\\((-\\infty,+\\infty)\\)上一致连续，则\\(\\forall\\varepsilon>0\\)，存在\\(\\delta>0\\)，当\\(x_1,x_2\\)满足\\(|x_1-x_2|<\\delta\\)时，成立\\[|\\sin x_1^2-\\sin x_2^2|<\\varepsilon.\\tag{5.3}\\]设\\(n\\in\\mathbf N_+\\)，令\\[x_1=\\sqrt{n\\pi},\\qquad x_2=\\sqrt{n\\pi+\\frac\\pi2},\\]则\\(\\sin x_1^2=0\\)，\\(\\sin x_2^2=\\pm1\\)。因此当\\(\\varepsilon<1\\)时，不等式(5.3)不能成立。</p><p>但又有\\[|x_1-x_2|=\\frac{\\dfrac\\pi2}{\\sqrt{n\\pi}+\\sqrt{n\\pi+\\dfrac\\pi2}},\\]因此可以看出，当\\(n\\)充分大时就有\\(|x_1-x_2|<\\delta\\)成立。由此引出矛盾。\\(\\square\\)</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "在 sinx² 的快速振荡处取相邻零点与峰值点，横坐标距离趋零而函数值差保持 1。"
  },
  {
    "id": "BQ4.2",
    "kind": "bpr",
    "section": "s2.b",
    "order": 710,
    "label": "《习题课讲义》4.2.3 思考题",
    "title": "4.2.3 思考题：函数极限概念辨析",
    "source": "《习题课讲义》物理页 p.124",
    "sourceBook": "workbook",
    "sourcePages": [
      124
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\" style=\"list-style-type:decimal\"><li><p>试就\\(\\displaystyle\\lim_{x\\to+\\infty}f(x)=A\\)和\\(\\displaystyle\\lim_{x\\to a^+}f(x)=A\\)两类极限叙述极限的唯一性定理、局部有界性定理、局部保号性定理、比较定理、夹逼定理、Heine归结原理和Cauchy收敛准则。</p></li><li>回答下列有关极限的四则运算法则方面的问题：<ol class=\"tex-enumerate\" start=\"1\" style=\"list-style-type:decimal\"><li><p>若\\(\\displaystyle\\lim_{x\\to a}[f(x)+g(x)]\\)存在，则当\\(x\\)趋于\\(a\\)时在\\(f(x)\\)和\\(g(x)\\)的敛散性之间有何联系？</p></li><li><p>若\\(\\displaystyle\\lim_{x\\to a}f(x)\\)存在，\\(\\displaystyle\\lim_{x\\to a}g(x)\\)不存在，则\\(\\displaystyle\\lim_{x\\to a}f(x)g(x)\\)是否存在？</p></li></ol></li><li>找出下列运算中的错误：<ol class=\"tex-enumerate\" start=\"1\" style=\"list-style-type:decimal\"><li><p>\\(\\displaystyle\\lim_{x\\to2}\\frac{x-2}{\\sin\\dfrac1{x-2}}=\\frac{\\displaystyle\\lim_{x\\to2}(x-2)}{\\displaystyle\\lim_{x\\to2}\\sin\\dfrac1{x-2}}=\\frac0{\\displaystyle\\lim_{x\\to2}\\sin\\dfrac1{x-2}}=0\\)；</p></li><li><p>\\(\\displaystyle\\lim_{x\\to\\infty}\\frac{\\sin x}{x}=\\lim_{x\\to\\infty}\\frac1x\\cdot\\lim_{x\\to\\infty}\\sin x=0\\cdot\\lim_{x\\to\\infty}\\sin x=0\\)。</p></li></ol></li><li><p>对于极限的加法运算法则作出两个证明：(1) 用函数极限定义；(2) 用Heine归结原理。</p></li><li><p>对于各种类型的函数极限中\\(A=\\infty\\)但不是有确定符号的无穷大量的情况，夹逼定理不成立。为什么？举出反例。</p></li></ol>",
    "idea": [
      "逐题检查量词与定理条件，尤其辨析“和极限存在”能否反推各极限存在，以及 0·不存在 的乘法误区。"
    ],
    "techniques": [
      "tech-heine",
      "tech-negation"
    ],
    "uses": [
      "T2.4.1"
    ],
    "links": {
      "uses": [
        "T2.4.1"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "BQ4.4",
    "kind": "bpr",
    "section": "s2.b",
    "order": 720,
    "label": "《习题课讲义》4.4.4 练习题",
    "title": "4.4.4 练习题：阶与等价量代换",
    "source": "《习题课讲义》物理页 p.138–139",
    "sourceBook": "workbook",
    "sourcePages": [
      138,
      139
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\" style=\"list-style-type:decimal\"><li>确定下列无穷小量的阶：<ol class=\"tex-enumerate\" start=\"1\" style=\"list-style-type:decimal\"><li><p>\\(\\sqrt{1+\\tan x}-\\sqrt{1-\\tan x}\\ (x\\to0)\\)；</p></li><li><p>\\(\\ln x-\\ln a\\ (x\\to a)\\)，\\(a>0\\)；</p></li><li><p>\\(a^x-1\\ (x\\to0)\\)，其中\\(a>0\\)；</p></li><li><p>\\(a^{x^2}-b^{x^2}\\ (x\\to0)\\)，其中\\(a,b>0\\)；</p></li><li><p>\\(\\ln(x+\\cos\\frac\\pi2x)\\ (x\\to1)\\)；</p></li><li><p>\\(\\ln x\\ln(x-1)\\ (x\\to1^+)\\)。</p></li></ol></li><li><p>设存在极限\\(\\displaystyle\\lim_{x\\to0}\\frac{f(x)}x\\)，又有\\(f(x)-f\\left(\\frac x2\\right)=o(x)\\ (x\\to0)\\)，证明：\\(f(x)=o(x)\\ (x\\to0)\\)。</p></li><li><p>与数列中的几个常见的无穷大量之间的关系\\(\\ln n\\ll n^\\varepsilon\\ll a^n\\ll n!\\ll n^n\\ (a>1,\\varepsilon>0)\\)相类似，证明当\\(x\\to+\\infty\\)时，有\\[\\ln x\\ll x^\\varepsilon\\ll a^x\\ll x^x\\quad(a>1,\\varepsilon>0),\\]其中\\(u\\ll v\\)的定义是\\(\\displaystyle\\lim\\frac uv=0\\)。</p></li><li>用等价量代换方法计算下列极限：<ol class=\"tex-enumerate\" start=\"1\" style=\"list-style-type:decimal\"><li><p>\\(\\displaystyle\\lim_{x\\to0}\\frac{\\ln(\\sin^2x+\\mathrm e^x)-x}{\\ln(x^2+\\mathrm e^{2x})-2x}\\)；</p></li><li><p>\\(\\displaystyle\\lim_{x\\to+\\infty}(x+1)[\\ln(x^2+x)-2\\ln(x+1)]\\)；</p></li><li><p>\\(\\displaystyle\\lim_{x\\to0}\\frac{\\sqrt{1+x}-\\sqrt[6]{1+x}}{\\sqrt[3]{1+x}-1}\\)；</p></li><li><p>\\(\\displaystyle\\lim_{x\\to0}\\frac{\\sqrt{\\cos x}-\\sqrt[3]{\\cos x}}{\\sin^2x}\\)；</p></li><li><p>\\(\\displaystyle\\lim_{x\\to0}\\frac{(3+2\\sin x)^x-3^x}{\\tan^2x}\\)；</p></li><li><p>\\(\\displaystyle\\lim_{t\\to0}\\left(\\frac{\\arcsin t}{t}\\right)^{1/t^2}\\)。</p></li></ol></li></ol>",
    "idea": [
      "先确定主项与阶，再使用等价代换；遇和差相消时必须保留更高一阶的余项。"
    ],
    "techniques": [
      "tech-equivalent",
      "tech-oO"
    ],
    "uses": [
      "P2.6.1"
    ],
    "links": {
      "uses": [
        "P2.6.1"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "BQ5.4",
    "kind": "bpr",
    "section": "s2.b",
    "order": 730,
    "label": "《习题课讲义》5.4.5 练习题",
    "title": "5.4.5 练习题：一致连续综合",
    "source": "《习题课讲义》物理页 p.159–160",
    "sourceBook": "workbook",
    "sourcePages": [
      159,
      160
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\" style=\"list-style-type:decimal\"><li><p>若\\(f\\)在区间\\(I\\)上定义，且存在\\(L>0\\)，使得对任意\\(x_1,x_2\\in I\\)成立\\(|f(x_1)-f(x_2)|\\leqslant L|x_1-x_2|\\)，则称\\(f\\)在\\(I\\)上满足<strong>Lipschitz（利普希茨）条件</strong>。证明：在区间\\(I\\)上满足Lipschitz条件的函数必是一致连续函数。</p></li><li><p>根据一致连续性的定义直接证明：若\\(f\\)在\\((a,b)\\)上一致连续，则\\(f\\)有界。</p></li><li><ol class=\"tex-enumerate\" start=\"1\" style=\"list-style-type:decimal\"><li><p>设\\(f,g\\)在区间\\(I\\)上均为一致连续，问：它们的线性组合\\(af+bg\\)和乘积\\(fg\\)在\\(I\\)上是否一致连续？</p></li><li><p>设\\(f\\)在区间\\(I_1\\)上一致连续，\\(g\\)在区间\\(I_2\\)上一致连续，且区间\\(I_2\\)包含了\\(f\\)的值域，问：复合函数\\(g\\circ f\\)在区间\\(I_1\\)上是否一致连续？</p></li></ol></li><li><p>设\\(f\\in C(-\\infty,+\\infty)\\)，且为周期函数。证明：\\(f\\)在\\((-\\infty,+\\infty)\\)上一致连续。</p></li><li><ol class=\"tex-enumerate\" start=\"1\" style=\"list-style-type:decimal\"><li><p>设\\(f\\in C[0,+\\infty)\\)，且有\\(\\displaystyle\\lim_{x\\to+\\infty}[f(x)-(ax+b)]=0\\)，证明\\(f\\)在\\([0,+\\infty)\\)上一致连续；</p></li><li><p>若将(1)中的\\(ax+b\\)换成\\(ax^2+bx+c\\)，结论是否成立？</p></li><li><p>又若将\\(ax+b\\)换成某个函数\\(g(x)\\)，问：当\\(g(x)\\)具有什么性质时(1)中的结论仍成立？</p></li></ol></li><li><p>证明：当\\(n>1\\)时，\\(x^n\\)在\\([0,+\\infty)\\)上不一致连续。</p></li><li><p>证明：\\(f(x)=\\ln x\\)在\\((1,+\\infty)\\)一致连续，但在\\((0,1)\\)上不一致连续。</p></li><li><ol class=\"tex-enumerate\" start=\"1\" style=\"list-style-type:decimal\"><li><p>证明：函数\\(f(x)=|\\sin x|/x\\)在区间\\((-1,0)\\)和\\((0,1)\\)均为一致连续，但在\\((-1,0)\\cup(0,1)\\)上不一致连续（注意\\((-1,0)\\cup(0,1)\\)不是一个区间）；</p></li><li><p>若函数\\(f\\)在区间\\((a,b)\\)和\\([b,c)\\)上分别为一致连续，问：\\(f\\)在\\((a,c)\\)上是否一致连续？</p></li></ol></li><li>讨论以下函数在指定区间上是否一致连续（可参考图4.2）：<ol class=\"tex-enumerate\" start=\"1\" style=\"list-style-type:decimal\"><li><p>在区间\\((0,1)\\)上的函数\\(x\\sin\\dfrac1x\\)；</p></li><li><p>在区间\\((0,+\\infty)\\)上的函数\\(\\dfrac{\\sin x}x\\)；</p></li><li><p>在区间\\([0,+\\infty)\\)上的函数\\(x\\sin x\\)。</p></li></ol></li></ol>",
    "idea": [
      "正向证明优先寻找统一 δ，反向构造双序列；无穷区间可分成重叠的有限段和远端尾部。"
    ],
    "techniques": [
      "tech-uniform-delta"
    ],
    "uses": [
      "T2.8.7"
    ],
    "links": {
      "uses": [
        "T2.8.7"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "BR4.3",
    "kind": "bref",
    "section": "s2.b",
    "order": 810,
    "label": "《习题课讲义》4.5.2 第一组参考题 3",
    "title": "Heine 条件能否只限单调数列",
    "source": "《习题课讲义》物理页 p.139 题 3",
    "sourceBook": "workbook",
    "sourcePages": [
      139
    ],
    "sourceFormat": "latex",
    "problem": "在Heine归结原理（命题4.2.3）的条件中，<ol class=\"tex-enumerate\" start=\"1\" style=\"list-style-type:decimal\"><li><p>若将“每个数列\\(\\{x_n\\}\\)”改为“每个单调数列\\(\\{x_n\\}\\)”，其他要求不变，则结论是否仍然成立？</p></li><li><p>若对“每个数列\\(\\{x_n\\}\\)”增加要求\\(|x_{n+1}-a|<|x_n-a|\\)，\\(n\\in\\mathbf N_+\\)，其他不变，则又如何？</p></li></ol>又若在它的推论（命题4.2.4）中作这些改动，结论是否仍然成立？",
    "idea": [
      "分别检验“每个单调数列”和距离严格缩小的点列是否仍足以实现否定式；不要只凭直觉回答。"
    ],
    "techniques": [
      "tech-heine",
      "tech-negation"
    ],
    "uses": [
      "T2.4.1"
    ],
    "links": {
      "uses": [
        "T2.4.1"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "BR5.I.1",
    "kind": "bref",
    "section": "s2.b",
    "order": 820,
    "label": "《习题课讲义》5.7.2 第一组参考题 1",
    "title": "端点同值的等距函数值命题",
    "source": "《习题课讲义》物理页 p.170 题 1",
    "sourceBook": "workbook",
    "sourcePages": [
      170
    ],
    "sourceFormat": "latex",
    "problem": "<p>设非负函数\\(f\\in C[0,1]\\)，且\\(f(0)=f(1)=0\\)。证明：对任一实数\\(a\\in(0,1)\\)，存在\\(x_0\\in[0,1]\\)，使得\\(x_0+a\\in[0,1]\\)，并满足要求\\(f(x_0)=f(x_0+a)\\)。又问，如去掉函数\\(f\\)非负的条件，则结论还成立否？</p>",
    "idea": [
      "构造 g(x)=f(x)-f(x+a)，在 0 与 1-a 比较符号；去掉非负条件时要重新审视端点信息。"
    ],
    "techniques": [
      "tech-intermediate-value",
      "tech-aux-function"
    ],
    "uses": [
      "T2.8.1"
    ],
    "links": {
      "uses": [
        "T2.8.1"
      ],
      "related": [],
      "problems": []
    },
    "star": true,
    "starWhy": "构造 g(x)=f(x)-f(x+a)，在 0 与 1-a 比较符号；去掉非负条件时要重新审视端点信息。"
  },
  {
    "id": "BR5.I.2",
    "kind": "bref",
    "section": "s2.b",
    "order": 830,
    "label": "《习题课讲义》5.7.2 第一组参考题 2",
    "title": "n 等分点上的零点技巧",
    "source": "《习题课讲义》物理页 p.170 题 2",
    "sourceBook": "workbook",
    "sourcePages": [
      170
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\in C[0,1]\\)，\\(f(0)=f(1)\\)。证明：\\(\\forall n\\in\\mathbf N_+\\)，存在\\(\\xi\\)，使得\\(f\\left(\\xi+\\dfrac1n\\right)=f(\\xi)\\)。</p>",
    "idea": [
      "令 g(x)=f(x+1/n)-f(x)，把 n 个点的 g 值相加得 0，因此必有两点异号或全为零。"
    ],
    "techniques": [
      "tech-intermediate-value",
      "tech-aux-function"
    ],
    "uses": [
      "T2.8.1"
    ],
    "links": {
      "uses": [
        "T2.8.1"
      ],
      "related": [],
      "problems": []
    },
    "star": true,
    "starWhy": "令 g(x)=f(x+1/n)-f(x)，把 n 个点的 g 值相加得 0，因此必有两点异号或全为零。"
  },
  {
    "id": "BR5.I.9",
    "kind": "bref",
    "section": "s2.b",
    "order": 840,
    "label": "《习题课讲义》5.7.2 第一组参考题 9",
    "title": "连续有界函数的渐近平移差",
    "source": "《习题课讲义》物理页 p.170 题 9",
    "sourceBook": "workbook",
    "sourcePages": [
      170
    ],
    "sourceFormat": "latex",
    "problem": "<p>证明：若函数\\(f\\)在区间\\([0,+\\infty)\\)上连续且有界，则对每个给定的\\(\\lambda\\)，存在一个数列\\(\\{x_n\\}\\)满足要求：(1) \\(\\displaystyle\\lim_{n\\to\\infty}x_n=+\\infty\\)；(2) \\(\\displaystyle\\lim_{n\\to\\infty}[f(x_n+\\lambda)-f(x_n)]=0\\)。</p>",
    "idea": [
      "考察 h(x)=f(x+λ)-f(x)。若最终不变号，函数沿等差点列产生无界积累，与有界矛盾；再由零点选子列。"
    ],
    "techniques": [
      "tech-intermediate-value",
      "tech-subseq"
    ],
    "uses": [
      "T2.8.1"
    ],
    "links": {
      "uses": [
        "T2.8.1"
      ],
      "related": [],
      "problems": []
    }
  }
]);
