/* 《习题课讲义》第 5 章对应应用：LaTeX 校订稿原题与原解。 */
SF.node([
  {
    "id": "B9.1.1",
    "kind": "bex",
    "section": "s5.b",
    "order": 10,
    "label": "《习题课讲义》例题 9.1.1",
    "title": "根式分式：一题多解的换元",
    "source": "《习题课讲义》物理页 p.298–299",
    "sourceBook": "workbook",
    "sourcePages": [
      298,
      299
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算\\(I=\\displaystyle\\int\\frac{\\mathrm dx}{x\\sqrt{x^2-1}}\\)。</p>",
    "idea": [
      "先识别导数—函数配对，选择分部或换元；出现回环或递推后移项求解。"
    ],
    "techniques": [
      "tech-parts",
      "tech-substitution"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解1</strong>  \\(I=\\displaystyle\\int\\frac{\\mathrm dx}{x^2\\sqrt{1-\\left(\\frac1x\\right)^2}}=-\\int\\frac{\\mathrm d\\left(\\frac1x\\right)}{\\sqrt{1-\\left(\\frac1x\\right)^2}}=-\\arcsin\\frac1x+C.\\square\\)</p><p><strong>注1</strong>  这是第一换元法，在其中将\\(1/x\\)看成为\\(u\\)，将被积表达式看成\\(\\dfrac{\\mathrm du}{\\sqrt{1-u^2}}\\)，然后用基本积分公式。但实际上也可以说是用第二换元法。令\\(x=1/t\\)，这时\\[\\mathrm dx=-\\frac1{t^2}\\mathrm dt,\\quad\\frac1{x\\sqrt{x^2-1}}=\\frac{t^2}{\\sqrt{1-t^2}},\\]于是就有\\[I=-\\int\\left(\\frac1{t^2}\\right)\\cdot\\frac{t^2}{\\sqrt{1-t^2}}\\,\\mathrm dt=-\\int\\frac{\\mathrm dt}{\\sqrt{1-t^2}},\\]以下与解1相同。这个解法中的变换称为“倒代换”，是一种常用的变量代换。更一般的还有代换\\(x=t^\\alpha\\)，其中\\(\\alpha\\)待定。</p><p><strong>解2</strong>  \\(I=\\displaystyle\\int\\frac{x\\,\\mathrm dx}{x^2\\sqrt{x^2-1}}=\\int\\frac{\\mathrm d\\sqrt{x^2-1}}{(\\sqrt{x^2-1})^2+1}=\\arctan\\sqrt{x^2-1}+C.\\square\\)</p><p><strong>解3</strong>  令\\(x=\\sec t\\)，则\\(\\mathrm dx=\\sec t\\tan t\\,\\mathrm dt\\)，\\[I=\\int\\frac{\\sec t\\tan t}{\\sec t\\tan t}\\,\\mathrm dt=\\int\\mathrm dt=t+C=\\arccos\\frac1x+C.\\square\\]<strong>解4</strong>  令\\(\\sqrt{x^2-1}=x-t\\)，则可解出\\(x=\\dfrac{t^2+1}{2t}\\)，并计算得到\\[\\mathrm dx=\\frac{t^2-1}{2t^2}\\mathrm dt,\\quad\\sqrt{x^2-1}=\\frac{1-t^2}{2t}.\\]因此\\[\\begin{aligned}\nI&=\\int\\frac{2t\\cdot2t(t^2-1)}{(t^2+1)(1-t^2)2t^2}\\,\\mathrm dt=-2\\int\\frac{\\mathrm dt}{1+t^2}\\\\\n&=-2\\arctan t+C=-2\\arctan(x-\\sqrt{x^2-1})+C.\\square\n\\end{aligned}\\]</p><p><strong>解5</strong>  令\\(\\sqrt{x^2-1}=t(x-1)\\)，则可解出\\(x=(t^2+1)/(t^2-1)\\)，并计算得到\\[\\mathrm dx=-\\frac{4t\\,\\mathrm dt}{(t^2-1)^2},\\quad\\sqrt{x^2-1}=\\frac{2t}{t^2-1}.\\]因此\\[\\begin{aligned}\nI&=\\int\\frac{(t^2-1)^2(-4t)}{(t^2+1)2t(t^2-1)^2}\\,\\mathrm dt=-2\\int\\frac{\\mathrm dt}{1+t^2}\\\\\n&=-2\\arctan t+C=-2\\arctan\\frac{\\sqrt{x^2-1}}{x-1}+C.\\square\n\\end{aligned}\\]<strong>注2</strong>  最后两种解法中所用的变换称为Euler变换，可以证明，对于形如\\[\\int R(x,\\sqrt{ax^2+bx+c})\\,\\mathrm dx\\quad(a\\ne0)\\]的不定积分（其中\\(R\\)为有理分式），利用Euler变换一定能解决，见[14]第二卷281小节和[59]第二册的3.3.3小节。然而，过于一般的方法对于具体问题往往不是最简单的方法。正如本题的解3所示，对形如\\(\\displaystyle\\int R(x,\\sqrt{x^2-a^2})\\,\\mathrm dx\\)（\\(a>0\\)）的不定积分，用变换\\(x=a\\sec t\\)有时要比利用Euler变换简单得多。一般来说，对形如\\(\\displaystyle\\int R(x,\\sqrt{a^2-x^2})\\,\\mathrm dx\\)与\\(\\displaystyle\\int R(x,\\sqrt{x^2+a^2})\\,\\mathrm dx\\)（\\(a>0\\)）的不定积分，较为简单的常用变换分别是\\(x=a\\sin t\\)与\\(x=a\\tan t\\)。</p><p><strong>注3</strong>  本题的5种解法的答案表面上均不相同，这在不定积分计算中是常见的现象。由于不定积分是以一个原函数加上任意常值函数的形式来表示的，而其中原函数的选择是任意的，彼此之间只相差一个常值函数，因此表面上就可能不一样，但它们的导函数必须相同，否则就出错了。请初学者注意：<strong>要养成用求导运算来检验不定积分计算结果是否正确的习惯</strong>。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B9.1.2",
    "kind": "bex",
    "section": "s5.b",
    "order": 20,
    "label": "《习题课讲义》例题 9.1.2",
    "title": "x²√(x²+1)：分部与换元",
    "source": "《习题课讲义》物理页 p.299–300",
    "sourceBook": "workbook",
    "sourcePages": [
      299,
      300
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算不定积分\\(I=\\displaystyle\\int x^2\\sqrt{x^2+1}\\,\\mathrm dx\\)。</p>",
    "idea": [
      "先识别导数—函数配对，选择分部或换元；出现回环或递推后移项求解。"
    ],
    "techniques": [
      "tech-parts",
      "tech-substitution"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解1</strong>  将根号外的一个因子\\(x\\)移入到根号下，并将积分表达式看成为\\(f(u)\\,\\mathrm du\\)，其中\\(u=x^2\\)，就可计算如下：\\[\\begin{aligned}\nI&=\\frac12\\int\\sqrt{x^4+x^2}\\,\\mathrm dx^2\\\\\n&=\\frac12\\int\\sqrt{\\left(x^2+\\frac12\\right)^2-\\left(\\frac12\\right)^2}\\,\\mathrm d\\left(x^2+\\frac12\\right)\\\\\n&=\\frac14\\left(x^2+\\frac12\\right)\\sqrt{x^4+x^2}-\\frac1{16}\\ln\\left(x^2+\\frac12+\\sqrt{x^4+x^2}\\right)+C_1\\\\\n&=\\frac18x(2x^2+1)\\sqrt{x^2+1}-\\frac1{16}\\ln(x+\\sqrt{x^2+1})^2+C\\quad\\left(C=C_1+\\frac{\\ln2}{16}\\right)\\\\\n&=\\frac18x(2x^2+1)\\sqrt{x^2+1}-\\frac18\\ln(x+\\sqrt{x^2+1})+C.\\square\n\\end{aligned}\\]</p><p><strong>解2</strong>  因为\\(\\displaystyle\\int x\\sqrt{x^2+1}\\,\\mathrm dx=\\frac12\\int\\sqrt{x^2+1}\\,\\mathrm d(x^2+1)=\\frac13(x^2+1)^{\\frac32}+C_1\\)，所以由分部积分法，可得\\[\\begin{aligned}\nI&=\\frac13\\int x\\,\\mathrm d(x^2+1)^{\\frac32}=\\frac13x(x^2+1)^{\\frac32}-\\frac13\\int(x^2+1)^{\\frac32}\\mathrm dx\\\\\n&=\\frac13x(x^2+1)^{\\frac32}-\\frac13\\int(x^2+1)\\sqrt{x^2+1}\\,\\mathrm dx\\\\\n&=\\frac13x(x^2+1)^{\\frac32}-\\frac13\\int x^2\\sqrt{x^2+1}\\,\\mathrm dx-\\frac13\\int\\sqrt{x^2+1}\\,\\mathrm dx\\\\\n&=\\frac13x(x^2+1)^{\\frac32}-\\frac I3-\\frac16\\left[x\\sqrt{x^2+1}+\\ln(x+\\sqrt{x^2+1})\\right].\n\\end{aligned}\\]将\\(\\dfrac13I\\)移项到左边，且对两边同除以\\(\\dfrac43\\)，得到\\[I=\\frac14x(x^2+1)^{\\frac32}-\\frac18\\left[x\\sqrt{x^2+1}+\\ln(x+\\sqrt{x^2+1})\\right]+C.\\square\\]本题还有下列解法，这种解法虽然不容易想到，但十分简洁。</p><p><strong>解3</strong>  因为\\[(x^3\\sqrt{x^2+1})'=3x^2\\sqrt{x^2+1}+\\frac{x^4}{\\sqrt{x^2+1}}=4x^2\\sqrt{x^2+1}-\\sqrt{x^2+1}+\\frac1{\\sqrt{x^2+1}},\\]所以\\[x^2\\sqrt{x^2+1}=\\frac14\\left[(x^3\\sqrt{x^2+1})'+\\sqrt{x^2+1}-\\frac1{\\sqrt{x^2+1}}\\right].\\]于是\\[I=\\frac14\\left[x^3\\sqrt{x^2+1}+\\frac x2\\sqrt{x^2+1}-\\frac12\\ln(x+\\sqrt{x^2+1})\\right]+C.\\square\\]<strong>注1</strong>  可由此设计不定积分\\(\\displaystyle\\int x^k\\sqrt{x^2+1}\\,\\mathrm dx\\)和\\(\\displaystyle\\int\\frac{x^k}{\\sqrt{x^2+1}}\\,\\mathrm dx\\)的一般解法。</p><p><strong>注2</strong>  如解1所示，往往可通过加减一个常数的方法来化简不定积分的结果。</p><p><strong>注3</strong>  本题解2通过分部积分法产生一个关于所求积分的方程，然后解这个方程得到所求积分，这样运用分部积分的方法可称为“<strong>循环法</strong>”，是一种常用的技巧。特别当被积函数中含有指数函数与三角函数的乘积时，往往可以用循环法来进行积分。下面我们再看一道用循环法进行积分的例题。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B9.1.3",
    "kind": "bex",
    "section": "s5.b",
    "order": 30,
    "label": "《习题课讲义》例题 9.1.3",
    "title": "csc⁴x：化为基本积分",
    "source": "《习题课讲义》物理页 p.300–301",
    "sourceBook": "workbook",
    "sourcePages": [
      300,
      301
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算\\(I=\\displaystyle\\int\\csc^4x\\,\\mathrm dx\\)。</p>",
    "idea": [
      "先识别导数—函数配对，选择分部或换元；出现回环或递推后移项求解。"
    ],
    "techniques": [
      "tech-parts",
      "tech-substitution"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  \\[\\begin{aligned}\nI&=\\int\\csc^2x\\,\\mathrm d(-\\cot x)=-\\cot x\\csc^2x+\\int\\cot x\\,\\mathrm d(\\csc^2x)\\\\\n&=-\\cot x\\csc^2x-2\\int(\\csc^4x-\\csc^2x)\\,\\mathrm dx\\\\\n&=-\\cot x\\csc^2x-2I-2\\cot x,\n\\end{aligned}\\]</p><p>因此得到\\(I=-\\dfrac13\\cot x\\csc^2x-\\dfrac23\\cot x+C\\)。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B9.1.4",
    "kind": "bex",
    "section": "s5.b",
    "order": 40,
    "label": "《习题课讲义》例题 9.1.4",
    "title": "x tan x sec²x：分部积分",
    "source": "《习题课讲义》物理页 p.301",
    "sourceBook": "workbook",
    "sourcePages": [
      301
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算\\(I=\\displaystyle\\int x\\tan x\\sec^2x\\,\\mathrm dx\\)。</p>",
    "idea": [
      "先识别导数—函数配对，选择分部或换元；出现回环或递推后移项求解。"
    ],
    "techniques": [
      "tech-parts",
      "tech-substitution"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  用分部积分法计算：\\[\\begin{aligned}\nI&=\\int x\\,\\mathrm d\\left(\\frac12\\sec^2x\\right)=\\frac12x\\sec^2x-\\frac12\\int\\sec^2x\\,\\mathrm dx\\\\\n&=\\frac12(x\\sec^2x-\\tan x)+C.\\square\n\\end{aligned}\\]<strong>注</strong>  有人用下面的方法做这道题：</p><p><strong>错误解法</strong>  令\\(x=\\pi-t\\)，则\\[\\begin{aligned}\nI&=\\int\\frac{(\\pi-t)\\sin t}{\\cos^3t}\\,\\mathrm dt=\\pi\\int\\frac{\\sin t}{\\cos^3t}\\,\\mathrm dt-\\int\\frac{t\\sin t}{\\cos^3t}\\,\\mathrm dt\\\\\n&=\\pi\\int\\mathrm d\\left(\\frac1{2\\cos^2t}\\right)-I=\\frac\\pi2\\sec^2t-I,\n\\end{aligned}\\]所以得到\\[I=\\frac\\pi4\\sec^2x+C.\\square\\]</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B9.1.5",
    "kind": "bex",
    "section": "s5.b",
    "order": 50,
    "label": "《习题课讲义》例题 9.1.5",
    "title": "对数与有理因子：分部积分",
    "source": "《习题课讲义》物理页 p.301–302",
    "sourceBook": "workbook",
    "sourcePages": [
      301,
      302
    ],
    "sourceFormat": "latex",
    "problem": "<p>求不定积分\\(\\displaystyle\\int\\frac{x\\ln x}{(1+x^2)^2}\\,\\mathrm dx\\)。</p>",
    "idea": [
      "先识别导数—函数配对，选择分部或换元；出现回环或递推后移项求解。"
    ],
    "techniques": [
      "tech-parts",
      "tech-substitution"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  用分部积分法计算：\\[\\begin{aligned}\n\\int\\frac{x\\ln x}{(1+x^2)^2}\\,\\mathrm dx\n&=-\\frac12\\int\\ln x\\,\\mathrm d\\left(\\frac1{1+x^2}\\right)\\\\\n&=-\\frac12\\left(\\frac{\\ln x}{1+x^2}-\\int\\frac1{1+x^2}\\,\\mathrm d\\ln x\\right)\\\\\n&=-\\frac12\\left[\\frac{\\ln x}{1+x^2}-\\int\\frac{\\mathrm dx}{x(1+x^2)}\\right]\\\\\n&=-\\frac12\\left[\\frac{\\ln x}{1+x^2}-\\int\\left(\\frac1x-\\frac{x}{1+x^2}\\right)\\mathrm dx\\right]\\\\\n&=-\\frac12\\left[\\frac{\\ln x}{1+x^2}-\\ln x+\\frac12\\ln(1+x^2)\\right]+C\\\\\n&=-\\frac12\\frac{\\ln x}{1+x^2}+\\frac14\\ln\\frac{x^2}{1+x^2}+C.\\square\n\\end{aligned}\\]</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B9.1.6",
    "kind": "bex",
    "section": "s5.b",
    "order": 60,
    "label": "《习题课讲义》例题 9.1.6",
    "title": "arctan 与有理因子：分部积分",
    "source": "《习题课讲义》物理页 p.302",
    "sourceBook": "workbook",
    "sourcePages": [
      302
    ],
    "sourceFormat": "latex",
    "problem": "<p>求不定积分\\(\\displaystyle\\int\\frac{x\\arctan x}{(1+x^2)^2}\\,\\mathrm dx\\)。</p>",
    "idea": [
      "先识别导数—函数配对，选择分部或换元；出现回环或递推后移项求解。"
    ],
    "techniques": [
      "tech-parts",
      "tech-substitution"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  将分部积分法和换元法结合起来就很容易解决这个积分问题。首先用分部积分法计算如下：\\[\\begin{aligned}\n\\int\\frac{x\\arctan x}{(1+x^2)^2}\\,\\mathrm dx\n&=-\\frac12\\int\\arctan x\\,\\mathrm d\\left(\\frac1{1+x^2}\\right)\\\\\n&=-\\frac{\\arctan x}{2(1+x^2)}+\\frac12\\int\\frac{\\mathrm d\\arctan x}{1+x^2}.\n\\end{aligned}\\]然后对最后一个积分用代换\\(\\arctan x=t\\)，就有\\[\\begin{aligned}\n\\frac12\\int\\frac{\\mathrm d\\arctan x}{1+x^2}\n&=\\frac12\\int\\frac{\\mathrm dt}{1+\\tan^2t}\\\\\n&=\\frac12\\int\\cos^2t\\,\\mathrm dt=\\frac14\\int(\\cos2t+1)\\,\\mathrm dt\\\\\n&=\\frac18\\sin2t+\\frac14t+C\\\\\n&=\\frac{x}{4(1+x^2)}+\\frac14\\arctan x+C.\n\\end{aligned}\\]合并以上结果就得到\\[\\begin{aligned}\n\\int\\frac{x\\arctan x}{(1+x^2)^2}\\,\\mathrm dx\n&=-\\frac{\\arctan x}{2(1+x^2)}+\\frac{x}{4(1+x^2)}+\\frac14\\arctan x+C\\\\\n&=\\frac{x^2-1}{4(x^2+1)}\\cdot\\arctan x+\\frac{x}{4(1+x^2)}+C.\\square\n\\end{aligned}\\]<strong>注</strong>  从以上例题的解法可以看出，对于不定积分而言，并不存在能对一切情况都适用的固定方法。初学者必须通过相当数量的解题训练，积累经验，才能掌握计算不定积分的技能。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B9.1.7",
    "kind": "bex",
    "section": "s5.b",
    "order": 70,
    "label": "《习题课讲义》例题 9.1.7",
    "title": "三角线性组合：配对积分",
    "source": "《习题课讲义》物理页 p.302–303",
    "sourceBook": "workbook",
    "sourcePages": [
      302,
      303
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算不定积分\\(I=\\displaystyle\\int\\frac{\\sin x\\,\\mathrm dx}{2\\sin x+3\\cos x}\\)。</p>",
    "idea": [
      "同时考虑所求积分及其配对积分，使和差后出现简单导数结构。"
    ],
    "techniques": [
      "tech-paired-integrals",
      "tech-substitution"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  注意到\\(\\displaystyle\\int\\frac{2\\sin x+3\\cos x}{2\\sin x+3\\cos x}\\,\\mathrm dx=\\int\\mathrm dx=x+C\\)，又有\\[\\int\\frac{(2\\sin x+3\\cos x)'}{2\\sin x+3\\cos x}\\,\\mathrm dx=\\int\\frac{2\\cos x-3\\sin x}{2\\sin x+3\\cos x}\\,\\mathrm dx=\\ln|2\\sin x+3\\cos x|+C,\\]</p><p>不难看出，如果设\\(J=\\displaystyle\\int\\frac{\\cos x}{2\\sin x+3\\cos x}\\,\\mathrm dx\\)，则\\(2I+3J\\)与\\(2J-3I\\)是直接可以求出的。因此为了求\\(I\\)，只要解代数方程组就行了。具体计算从略。\\(\\square\\)</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "配对积分把困难积分转化为两个简单方程，是线性组合思想的代表。"
  },
  {
    "id": "B9.1.8",
    "kind": "bex",
    "section": "s5.b",
    "order": 80,
    "label": "《习题课讲义》例题 9.1.8",
    "title": "1/(1+x⁴)：配对与部分分式",
    "source": "《习题课讲义》物理页 p.303–304",
    "sourceBook": "workbook",
    "sourcePages": [
      303,
      304
    ],
    "sourceFormat": "latex",
    "problem": "<p>求不定积分\\(\\displaystyle\\int\\frac{\\mathrm dx}{1+x^4}\\)。</p>",
    "idea": [
      "利用分母偶次结构，将分子分组后配成 x±1/x 的微分。"
    ],
    "techniques": [
      "tech-paired-integrals",
      "tech-substitution"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  令\\(M(x)=\\displaystyle\\int\\frac{\\mathrm dx}{1+x^4},N(x)=\\int\\frac{x^2\\,\\mathrm dx}{1+x^4}\\)，则有\\[\\begin{aligned}\nM(x)-N(x)&=\\int\\frac{1-x^2}{1+x^4}\\,\\mathrm dx=-\\int\\frac{1-\\dfrac1{x^2}}{x^2+\\dfrac1{x^2}}\\,\\mathrm dx\\\\\n&=-\\int\\frac{\\mathrm d\\left(x+\\dfrac1x\\right)}{\\left(x+\\dfrac1x\\right)^2-2}=-\\frac1{2\\sqrt2}\\ln\\frac{x^2-\\sqrt2x+1}{x^2+\\sqrt2x+1}+C,\\\\[6pt]\nM(x)+N(x)&=\\int\\frac{1+x^2}{1+x^4}\\,\\mathrm dx=\\int\\frac{1+\\dfrac1{x^2}}{x^2+\\dfrac1{x^2}}\\,\\mathrm dx=\\int\\frac{\\mathrm d\\left(x-\\dfrac1x\\right)}{\\left(x-\\dfrac1x\\right)^2+2}\\\\\n&=\\frac1{\\sqrt2}\\arctan\\frac{x-\\dfrac1x}{\\sqrt2}+C=\\frac1{\\sqrt2}\\arctan\\frac{x^2-1}{\\sqrt2x}+C,\n\\end{aligned}\\]因此得到\\[\\begin{aligned}\nM(x)&=\\frac12[(M(x)+N(x))+(M(x)-N(x))]\\\\\n&=-\\frac1{4\\sqrt2}\\ln\\frac{x^2-\\sqrt2x+1}{x^2+\\sqrt2x+1}+\\frac1{2\\sqrt2}\\arctan\\frac{x^2-1}{\\sqrt2x}+C.\\square\n\\end{aligned}\\]<strong>注</strong>  本题也可用后面9.2.1小节中的标准方法做，但计算量却要大得多。</p><p><strong>（二）递推法</strong></p><p>设\\(f_n(x)\\)是变量\\(x\\)的函数，其表达式中含有参数\\(n\\in\\mathbf N_+\\)。为了计算积分\\(I_n=\\displaystyle\\int f_n(x)\\,\\mathrm dx\\)，可以用各种方法将它化成求参数值较小的积分\\(I_{n-k}=\\displaystyle\\int f_{n-k}(x)\\,\\mathrm dx\\)（\\(0<k\\leqslant n\\)），并且继续如此做下去，直到最后把问题化为求参数值最小的一个或几个积分。这种计算不定积分的方法，称为<strong>递推法</strong>。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B9.1.9",
    "kind": "bex",
    "section": "s5.b",
    "order": 90,
    "label": "《习题课讲义》例题 9.1.9",
    "title": "(1+x²)⁻ⁿ：递推公式",
    "source": "《习题课讲义》物理页 p.304",
    "sourceBook": "workbook",
    "sourcePages": [
      304
    ],
    "sourceFormat": "latex",
    "problem": "<p>导出求不定积分\\(I_n=\\displaystyle\\int\\frac{\\mathrm dx}{(1+x^2)^n}\\)（\\(n\\)是正整数）的递推公式。</p>",
    "idea": [
      "从 Iₙ 出发分部积分，把新积分拆成 Iₙ 与 Iₙ₊₁，移项得递推。"
    ],
    "techniques": [
      "tech-parts-recurrence",
      "tech-parts"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  由分部积分法，我们有\\[\\begin{aligned}\nI_n&=\\int\\frac{\\mathrm dx}{(1+x^2)^n}=\\frac{x}{(1+x^2)^n}+2n\\int\\frac{x^2}{(1+x^2)^{n+1}}\\,\\mathrm dx\\\\\n&=\\frac{x}{(1+x^2)^n}+2n\\int\\left[\\frac1{(1+x^2)^n}-\\frac1{(1+x^2)^{n+1}}\\right]\\mathrm dx\\\\\n&=\\frac{x}{(1+x^2)^n}+2nI_n-2nI_{n+1},\n\\end{aligned}\\]因此得到递推公式\\[I_{n+1}=\\frac1{2n}\\cdot\\frac{x}{(1+x^2)^n}+\\left(1-\\frac1{2n}\\right)I_n,\\quad n\\in\\mathbf N_+.\\square\\]</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "从 Iₙ 到 Iₙ₊₁ 的回环递推，完整呈现分部积分的降阶机制。"
  },
  {
    "id": "B9.1.10",
    "kind": "bex",
    "section": "s5.b",
    "order": 100,
    "label": "《习题课讲义》例题 9.1.10",
    "title": "sin、cos 幂积分的双参数递推",
    "source": "《习题课讲义》物理页 p.304",
    "sourceBook": "workbook",
    "sourcePages": [
      304
    ],
    "sourceFormat": "latex",
    "problem": "<p>设对正整数\\(m,n\\)，定义\\(I(m,n)=\\displaystyle\\int\\cos^mx\\sin^nx\\,\\mathrm dx\\)，证明：\\[I(m,n)=\\frac{\\cos^{m-1}x\\sin^{n+1}x}{m+n}+\\frac{m-1}{m+n}I(m-2,n).\\]</p>",
    "idea": [
      "固定一个幂次作分部积分，利用 sin²+cos²=1 将指数降低二阶。"
    ],
    "techniques": [
      "tech-parts-recurrence",
      "tech-parts"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>证</strong>  用分部积分法得到\\[\\begin{aligned}\nI(m,n)&=\\int\\cos^mx\\sin^nx\\,\\mathrm dx=\\int\\cos^{m-1}x\\sin^nx\\,\\mathrm d(\\sin x)\\\\\n&=\\cos^{m-1}x\\sin^{n+1}x-\\int\\sin x\\,\\mathrm d(\\cos^{m-1}x\\sin^nx),\n\\end{aligned}\\]而最后一个积分可以计算如下\\[\\begin{aligned}\n&\\int\\sin x\\,\\mathrm d(\\cos^{m-1}x\\sin^nx)\\\\\n={}&\\int\\sin x[-(m-1)\\cos^{m-2}x\\sin^{n+1}x+n\\cos^mx\\sin^{n-1}x]\\,\\mathrm dx\\\\\n={}&-(m-1)\\int\\cos^{m-2}x(1-\\cos^2x)\\sin^nx\\,\\mathrm dx+n\\int\\cos^mx\\sin^nx\\,\\mathrm dx\\\\\n={}&-(m-1)I(m-2,n)+(m+n-1)I(m,n),\n\\end{aligned}\\]加以整理并除以\\(m+n\\)，即得所要的递推公式。\\(\\square\\)</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "双参数递推把分部积分、三角恒等式和边界项组织成统一模板。"
  },
  {
    "id": "B9.1.11",
    "kind": "bex",
    "section": "s5.b",
    "order": 110,
    "label": "《习题课讲义》例题 9.1.11",
    "title": "sin nx/sin x：递推",
    "source": "《习题课讲义》物理页 p.304–305",
    "sourceBook": "workbook",
    "sourcePages": [
      304,
      305
    ],
    "sourceFormat": "latex",
    "problem": "<p>设对正整数\\(n>2\\)，定义\\(I_n=\\displaystyle\\int\\frac{\\sin nx}{\\sin x}\\,\\mathrm dx\\)，证明：\\[I_n=\\frac2{n-1}\\sin(n-1)x+I_{n-2}.\\]</p>",
    "idea": [
      "利用 sin nx−sin(n−2)x 的和差化积，建立隔项递推。"
    ],
    "techniques": [
      "tech-parts-recurrence",
      "tech-parts"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>证</strong>  考虑降\\(n\\)，\\[\\begin{aligned}\nI_n&=\\int\\frac{\\sin(n-1)x\\cos x+\\sin x\\cos(n-1)x}{\\sin x}\\,\\mathrm dx\\\\\n&=\\int\\frac{\\sin(n-1)x\\cos x}{\\sin x}\\,\\mathrm dx+\\int\\cos(n-1)x\\,\\mathrm dx\\\\\n&=\\frac12\\int\\frac{\\sin nx+\\sin(n-2)x}{\\sin x}\\,\\mathrm dx+\\int\\cos(n-1)x\\,\\mathrm dx\\\\\n&=\\frac12I_n+\\frac12I_{n-2}+\\frac1{n-1}\\sin(n-1)x,\n\\end{aligned}\\]所以\\[I_n=\\frac2{n-1}\\sin(n-1)x+I_{n-2}.\\square\\]</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B9.2.1",
    "kind": "bex",
    "section": "s5.b",
    "order": 120,
    "label": "《习题课讲义》例题 9.2.1",
    "title": "1/(1+x³)：部分分式",
    "source": "《习题课讲义》物理页 p.306–307",
    "sourceBook": "workbook",
    "sourcePages": [
      306,
      307
    ],
    "sourceFormat": "latex",
    "problem": "<p>将\\(\\dfrac1{1+x^3}\\)化为部分分式的和。</p>",
    "idea": [
      "先通过部分分式、三角恒等式或根式代换化为可积的标准结构。"
    ],
    "techniques": [
      "tech-partial-fractions",
      "tech-rationalizing-subst"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  对待定的表达式\\[\\frac1{1+x^3}=\\frac1{(1+x)(1-x+x^2)}=\\frac A{1+x}+\\frac{Bx+C}{1-x+x^2}\\tag{9.1}\\]两边同乘\\(1+x\\)后，令\\(x\\to-1\\)，得\\(A=\\dfrac13\\)。</p><p>又将(9.1)两边同乘\\(x\\)后，令\\(x\\to+\\infty\\)，得\\(A+B=0\\)，因此\\(B=-A=-\\dfrac13\\)。再在(9.1)两边用\\(x=0\\)代入，得\\(1=A+C\\)，因此\\(C=1-A=\\dfrac23\\)。\\(\\square\\)</p><p><strong>注</strong>  从一般理论知道在求部分分式的计算中用四则代数运算就够了。以上引入的极限计算也是如此。容易看出，求\\(A\\)的过程就是在(9.1)的左边将分母的因子\\((1+x)\\)去掉之后再用\\(x=-1\\)代入的结果。</p><p>下面举一个比较复杂的例子（见[72]），其中的解1中不仅有极限计算，还有求导计算和在复数域中的计算。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B9.2.2",
    "kind": "bex",
    "section": "s5.b",
    "order": 130,
    "label": "《习题课讲义》例题 9.2.2",
    "title": "有理函数积分综合",
    "source": "《习题课讲义》物理页 p.307–308",
    "sourceBook": "workbook",
    "sourcePages": [
      307,
      308
    ],
    "sourceFormat": "latex",
    "problem": "<p>求不定积分\\[\\int\\frac{x^7-2x^6+4x^5-5x^4+4x^3-5x^2-x}{(x-1)^2(x^2+1)^2}\\,\\mathrm dx.\\]</p>",
    "idea": [
      "先通过部分分式、三角恒等式或根式代换化为可积的标准结构。"
    ],
    "techniques": [
      "tech-partial-fractions",
      "tech-rationalizing-subst"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解1</strong>  记被积函数为\\(R(x)\\)。首先要分离出真分式，得到\\[R(x)=x+\\frac{x^5-x^4+x^3-3x^2-2x}{(x-1)^2(x^2+1)^2}.\\]根据部分分式理论，一定有唯一的分解如下：\\[\\frac{x^5-x^4+x^3-3x^2-2x}{(x-1)^2(x^2+1)^2}\n=\\frac A{(x-1)^2}+\\frac B{x-1}+\\frac{Cx+D}{(x^2+1)^2}+\\frac{Ex+F}{x^2+1}.\\tag{9.2}\\]两边同乘\\((x-1)^2\\)后令\\(x\\to1\\)，就得到\\(A=-1\\)。又两边同乘\\((x-1)^2\\)后求在点\\(x=1\\)处的导数值，则就可用求导法则计算如下：\\[B=\\frac{(5-4+3-6-2)\\cdot4-8\\cdot(1-1+1-3-2)}{16}=1.\\]又在(9.2)两边同乘\\((x^2+1)^2\\)，再令\\(x\\to\\mathrm i\\)（复数域中的极限），就得到\\footnote这方面的理论基础要到复变函数论中才能建立，这里只能作为一种计算法则来使用。，\\[C\\mathrm i+D=\\frac{\\mathrm i-1-\\mathrm i+3-2\\mathrm i}{-2\\mathrm i}=1+\\mathrm i,\\]因此\\(C=D=1\\)。再在(9.2)两边令\\(x=0\\)代入，得到\\(A-B+D+F=0\\)，因此\\(F=1\\)。最后在(9.2)两边同乘以\\(x\\)，并令\\(x\\to+\\infty\\)，就得到\\(1=B+E\\)，因此\\(E=0\\)。</p><p>以下的积分没有困难，我们只列出结果为\\[\\int R(x)\\,\\mathrm dx=\\frac12x^2+\\frac1{x-1}+\\frac{x-1}{2(x^2+1)}+\\ln|x-1|+\\frac32\\arctan x+C.\\qquad\\square\\]代替用各种手段去确定(9.2)中的未知数的思路，另外还有一种方法值得介绍，它看似笨拙，实际上往往很有效（见[72]）。</p><p><strong>解2</strong>  写出(9.2)并求出\\(A=-1\\)之后，将右边这一项移到左边，计算出\\[\\begin{aligned}\n&\\frac{x^5-x^4+x^3-3x^2-2x}{(x-1)^2(x^2+1)^2}-\\frac{-1}{(x-1)^2}\\\\\n={}&\\frac{x^5+x^3-x^2-2x+1}{(x-1)^2(x^2+1)^2}\\\\\n={}&\\frac{x^4+x^3+2x^2+x-1}{(x-1)(x^2+1)^2}=\\frac B{x-1}+\\cdots,\n\\end{aligned}\\]</p><p>然后就容易求出\\(B=1\\)。再将这右边的第一项移到左边，计算得到\\[\\begin{aligned}\n\\frac{x^4+x^3+2x^2+x-1}{(x-1)(x^2+1)^2}-\\frac1{x-1}\n&=\\frac{x^3+x-2}{(x-1)(x^2+1)^2}=\\frac{x^2+x+2}{(x^2+1)^2}\\\\\n&=\\frac{x+1}{(x^2+1)^2}+\\frac1{x^2+1},\n\\end{aligned}\\]以下从略。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B9.2.4",
    "kind": "bex",
    "section": "s5.b",
    "order": 140,
    "label": "《习题课讲义》例题 9.2.4",
    "title": "三角有理式换元",
    "source": "《习题课讲义》物理页 p.309",
    "sourceBook": "workbook",
    "sourcePages": [
      309
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算\\(I=\\displaystyle\\int\\frac{\\mathrm dx}{\\sin x\\cos2x}\\)。</p>",
    "idea": [
      "先通过部分分式、三角恒等式或根式代换化为可积的标准结构。"
    ],
    "techniques": [
      "tech-partial-fractions",
      "tech-rationalizing-subst"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  这属于上面的情况1，所以可试用\\(t=\\cos x\\)计算如下：\\[\\begin{aligned}\nI&=\\int\\frac{\\sin x\\,\\mathrm dx}{(1-\\cos^2x)(2\\cos^2x-1)}\n=\\int\\frac{\\mathrm d\\cos x}{(\\cos^2x-1)(2\\cos^2x-1)}\\\\\n&=\\int\\frac{\\mathrm dt}{(t^2-1)(2t^2-1)}\n=\\int\\left(\\frac1{t^2-1}-\\frac2{2t^2-1}\\right)\\mathrm dt\\\\\n&=\\frac12\\ln\\left|\\frac{t-1}{t+1}\\right|-\\frac1{\\sqrt2}\\ln\\left|\\frac{\\sqrt2t-1}{\\sqrt2t+1}\\right|+C\\\\\n&=\\frac12\\ln\\left|\\frac{\\cos x-1}{\\cos x+1}\\right|-\\frac1{\\sqrt2}\\ln\\left|\\frac{\\sqrt2\\cos x-1}{\\sqrt2\\cos x+1}\\right|+C.\\qquad\\square\n\\end{aligned}\\]</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B9.2.5",
    "kind": "bex",
    "section": "s5.b",
    "order": 150,
    "label": "《习题课讲义》例题 9.2.5",
    "title": "偶次三角结构：换元",
    "source": "《习题课讲义》物理页 p.309",
    "sourceBook": "workbook",
    "sourcePages": [
      309
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算\\(I=\\displaystyle\\int\\frac{\\cos2x}{\\sin^4x+\\cos^4x}\\,\\mathrm dx\\)。</p>",
    "idea": [
      "先通过部分分式、三角恒等式或根式代换化为可积的标准结构。"
    ],
    "techniques": [
      "tech-partial-fractions",
      "tech-rationalizing-subst"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解1</strong>  这属于上面的情况3，因此可令\\(t=\\tan x\\)计算如下：\\[\\begin{aligned}\nI&=\\int\\frac{\\dfrac{\\cos^2x-\\sin^2x}{\\cos^2x}}{\\dfrac{\\sin^4x+\\cos^4x}{\\cos^4x}}\\cdot\\frac1{\\cos^2x}\\,\\mathrm dx\n=\\int\\frac{1-\\tan^2x}{1+\\tan^4x}\\,\\mathrm d\\tan x\n=\\int\\frac{1-t^2}{1+t^4}\\,\\mathrm dt\\\\\n&=\\frac1{2\\sqrt2}\\ln\\frac{t^2+\\sqrt2t+1}{t^2-\\sqrt2t+1}+C\n=\\frac1{2\\sqrt2}\\ln\\frac{\\sec^2x+\\sqrt2\\tan x}{\\sec^2x-\\sqrt2\\tan x}+C,\n\\end{aligned}\\]上面最后一个积分利用了例题9.1.8中的结果。\\(\\square\\)</p><p><strong>解2</strong>  如下解法更为简单：\\[\\begin{aligned}\nI&=\\int\\frac{\\cos2x}{(\\sin^2x+\\cos^2x)^2-2\\sin^2x\\cos^2x}\\,\\mathrm dx\\\\\n&=\\int\\frac{\\cos2x}{2-\\sin^22x}\\,\\mathrm d(2x)=\\int\\frac{\\mathrm d\\sin2x}{2-\\sin^22x}\\\\\n&=\\frac1{2\\sqrt2}\\ln\\left|\\frac{\\sin2x+\\sqrt2}{\\sin2x-\\sqrt2}\\right|+C.\\qquad\\square\n\\end{aligned}\\]<strong>注</strong>  上面的例题表明，求三角函数有理式的不定积分时，不必拘泥于所提到的各种变换，而应根据具体问题去寻求最适当的解法。下面我们再举一例。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B9.2.6",
    "kind": "bex",
    "section": "s5.b",
    "order": 160,
    "label": "《习题课讲义》例题 9.2.6",
    "title": "sin⁴x：降幂与递推",
    "source": "《习题课讲义》物理页 p.309–310",
    "sourceBook": "workbook",
    "sourcePages": [
      309,
      310
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算\\(I=\\displaystyle\\int\\sin^4x\\,\\mathrm dx\\)。</p>",
    "idea": [
      "先通过部分分式、三角恒等式或根式代换化为可积的标准结构。"
    ],
    "techniques": [
      "tech-partial-fractions",
      "tech-rationalizing-subst"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>分析</strong>  本题属于上面的情况3，但如果用变换\\(t=\\tan x\\)做，计算量较大。下面介绍两种解法。</p><p><strong>解1</strong>  用分部积分法可进行如下：\\[\\begin{aligned}\nI&=-\\int\\sin^3x\\,\\mathrm d\\cos x\\\\\n&=-\\sin^3x\\cos x+\\int\\cos x\\,\\mathrm d\\sin^3x\\\\\n&=-\\sin^3x\\cos x+3\\int\\sin^2x\\cos^2x\\,\\mathrm dx\\\\\n&=-\\sin^3x\\cos x+3\\int\\sin^2x(1-\\sin^2x)\\,\\mathrm dx\\\\\n&=-\\sin^3x\\cos x+3\\int\\sin^2x\\,\\mathrm dx-3\\int\\sin^4x\\,\\mathrm dx\\\\\n&=-\\sin^3x\\cos x+\\frac32\\int(1-\\cos2x)\\,\\mathrm dx-3I\\\\\n&=-\\sin^3x\\cos x+\\frac32x-\\frac34\\sin2x-3I,\n\\end{aligned}\\]所以得到\\[I=-\\frac14\\sin^3x\\cos x+\\frac38x-\\frac3{16}\\sin2x+C.\\qquad\\square\\]<strong>解2</strong>  如果用三角函数的倍角公式，则可得到更简单的解法：\\[\\begin{aligned}\nI&=\\int\\left(\\frac{1-\\cos2x}{2}\\right)^2\\,\\mathrm dx\n=\\frac14\\int(1-2\\cos2x+\\cos^22x)\\,\\mathrm dx\\\\\n&=\\frac14\\int\\left(1-2\\cos2x+\\frac{1+\\cos4x}{2}\\right)\\,\\mathrm dx\\\\\n&=\\frac38x-\\frac14\\sin2x+\\frac1{32}\\sin4x+C.\\qquad\\square\n\\end{aligned}\\]</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B9.2.7",
    "kind": "bex",
    "section": "s5.b",
    "order": 170,
    "label": "《习题课讲义》例题 9.2.7",
    "title": "分式根式的有理化",
    "source": "《习题课讲义》物理页 p.310–311",
    "sourceBook": "workbook",
    "sourcePages": [
      310,
      311
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算不定积分\\(\\displaystyle\\int\\frac1x\\sqrt{\\frac{x+2}{x-2}}\\,\\mathrm dx\\)。</p>",
    "idea": [
      "先通过部分分式、三角恒等式或根式代换化为可积的标准结构。"
    ],
    "techniques": [
      "tech-partial-fractions",
      "tech-rationalizing-subst"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  令\\(t=\\sqrt{\\dfrac{x+2}{x-2}}\\)，则\\(x=\\dfrac{2(t^2+1)}{t^2-1}\\)，\\(\\mathrm dx=-\\dfrac{8t}{(t^2-1)^2}\\,\\mathrm dt\\)。因此\\[\\begin{aligned}\n\\int\\frac1x\\sqrt{\\frac{x+2}{x-2}}\\,\\mathrm dx\n&=\\int\\frac{4t^2}{(1-t^2)(1+t^2)}\\,\\mathrm dt\\\\\n&=2\\int\\left(\\frac1{1-t^2}-\\frac1{1+t^2}\\right)\\mathrm dt\\\\\n&=\\ln\\left|\\frac{1+t}{1-t}\\right|-2\\arctan t+C\\\\\n&=\\ln\\left|\\frac{1+\\sqrt{\\dfrac{x+2}{x-2}}}{1-\\sqrt{\\dfrac{x+2}{x-2}}}\\right|-2\\arctan\\sqrt{\\frac{x+2}{x-2}}+C\\\\\n&=\\ln|x+\\sqrt{x^2-4}|+\\arctan\\frac{\\sqrt{x^2-4}}2+C.\\qquad\\square\n\\end{aligned}\\]<strong>注</strong>  对于形如\\(\\displaystyle\\int R\\left(x,\\sqrt[n]{\\frac{ax+b}{cx+d}}\\right)\\mathrm dx\\)（\\(n>1,ad-bc\\ne0\\)）的不定积分，一般只要令\\(t=\\sqrt[n]{\\dfrac{ax+b}{cx+d}}\\)，就可以将其化为有理函数积分。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B9.2.8",
    "kind": "bex",
    "section": "s5.b",
    "order": 180,
    "label": "《习题课讲义》例题 9.2.8",
    "title": "不同次根式：统一换元",
    "source": "《习题课讲义》物理页 p.311–312",
    "sourceBook": "workbook",
    "sourcePages": [
      311,
      312
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算不定积分\\(I=\\displaystyle\\int\\frac{1-\\sqrt{x+1}}{(x+1)(1+\\sqrt[3]{x+1})}\\,\\mathrm dx\\)。</p>",
    "idea": [
      "先通过部分分式、三角恒等式或根式代换化为可积的标准结构。"
    ],
    "techniques": [
      "tech-partial-fractions",
      "tech-rationalizing-subst"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  令\\(t=\\sqrt[6]{x+1}\\)，则\\(x=t^6-1\\)，\\(\\mathrm dx=6t^5\\,\\mathrm dt\\)。因此\\[\\begin{aligned}\nI&=\\int\\frac{6(1-t^3)t^5}{t^6(1+t^2)}\\,\\mathrm dt\n=6\\int\\frac{1-t^3}{t(1+t^2)}\\,\\mathrm dt\\\\\n&=6\\int\\frac{(1+t^2)-t(t-1)-t(1+t^2)}{t(1+t^2)}\\,\\mathrm dt\\\\\n&=6\\int\\left(\\frac1t-\\frac{t-1}{t^2+1}-1\\right)\\mathrm dt\\\\\n&=6\\left(\\ln|t|-\\frac12\\ln(1+t^2)+\\arctan t-t\\right)+C\\\\\n&=6\\left(\\ln\\sqrt[6]{x+1}-\\frac12\\ln(1+\\sqrt[3]{x+1})+\\arctan\\sqrt[6]{x+1}-\\sqrt[6]{x+1}\\right)+C\\\\\n&=3\\ln\\frac{\\sqrt[3]{x+1}}{1+\\sqrt[3]{x+1}}+6\\arctan\\sqrt[6]{x+1}-6\\sqrt[6]{x+1}+C.\\qquad\\square\n\\end{aligned}\\]<strong>注</strong>  对于形如\\(\\displaystyle\\int R(x,\\sqrt[m]{ax+b},\\sqrt[n]{ax+b})\\,\\mathrm dx\\)的不定积分，其中\\(m,n\\)是正整数，可以用\\(t=\\sqrt[p]{ax+b}\\)，其中\\(p\\)是\\(m,n\\)的最小公倍数，将其有理化。</p><p>最后，我们举出一些被积函数既含有无理式，又含有超越函数（指数函数、对数函数、三角函数与反三角函数）的不定积分例题。对这类题，并没有固定的一般解法，只有根据经验，对具体问题进行分析和尝试，寻找合适的解法。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B9.2.9",
    "kind": "bex",
    "section": "s5.b",
    "order": 190,
    "label": "《习题课讲义》例题 9.2.9",
    "title": "√(1+sin x)：恒等变形",
    "source": "《习题课讲义》物理页 p.312",
    "sourceBook": "workbook",
    "sourcePages": [
      312
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算不定积分\\(I=\\displaystyle\\int\\sqrt{1+\\sin x}\\,\\mathrm dx\\)。</p>",
    "idea": [
      "先通过部分分式、三角恒等式或根式代换化为可积的标准结构。"
    ],
    "techniques": [
      "tech-partial-fractions",
      "tech-rationalizing-subst"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>分析</strong>  关键是去掉根号或化掉根号下的三角函数。我们介绍下列两种方法。</p><p><strong>解1</strong>  用适当的三角恒等式，可计算如下：\\[\\begin{aligned}\nI&=\\int\\sqrt{\\sin^2\\frac x2+\\cos^2\\frac x2+2\\sin\\frac x2\\cos\\frac x2}\\,\\mathrm dx\\\\\n&=\\int\\left(\\sin\\frac x2+\\cos\\frac x2\\right)\\mathrm dx\\\\\n&=-2\\cos\\frac x2+2\\sin\\frac x2+C.\\qquad\\square\n\\end{aligned}\\]<strong>解2</strong>  用代换法，令\\(t=\\sqrt{1+\\sin x}\\)，则\\[x=\\arcsin(t^2-1),\\qquad\\mathrm dx=\\frac{2t\\,\\mathrm dt}{\\sqrt{2t^2-t^4}},\\]因此\\[I=\\int\\frac{2t^2\\,\\mathrm dt}{\\sqrt{2t^2-t^4}}=\\int\\frac{\\mathrm dt^2}{\\sqrt{2-t^2}}=-2\\sqrt{2-t^2}+C=-2\\sqrt{1-\\sin x}+C.\\qquad\\square\\]</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B9.2.10",
    "kind": "bex",
    "section": "s5.b",
    "order": 200,
    "label": "《习题课讲义》例题 9.2.10",
    "title": "反三角根式：换元与分部",
    "source": "《习题课讲义》物理页 p.312–313",
    "sourceBook": "workbook",
    "sourcePages": [
      312,
      313
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算不定积分\\(I=\\displaystyle\\int\\arctan\\sqrt{\\frac{a-x}{a+x}}\\,\\mathrm dx\\)（\\(a>0\\)）。</p>",
    "idea": [
      "先通过部分分式、三角恒等式或根式代换化为可积的标准结构。"
    ],
    "techniques": [
      "tech-partial-fractions",
      "tech-rationalizing-subst"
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
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解1</strong>  用分部积分法：\\[\\begin{aligned}\nI&=x\\arctan\\sqrt{\\frac{a-x}{a+x}}-\\int x\\cdot\\frac1{1+\\dfrac{a-x}{a+x}}\\cdot\\frac1{2\\sqrt{\\dfrac{a-x}{a+x}}}\\cdot\\frac{-2a}{(a+x)^2}\\,\\mathrm dx\\\\\n&=x\\arctan\\sqrt{\\frac{a-x}{a+x}}+\\frac12\\int\\frac{x}{\\sqrt{a^2-x^2}}\\,\\mathrm dx\\\\\n&=x\\arctan\\sqrt{\\frac{a-x}{a+x}}-\\frac12\\sqrt{a^2-x^2}+C.\\qquad\\square\n\\end{aligned}\\]<strong>解2</strong>  令\\(x=a\\cos t\\)，则有\\[\\arctan\\sqrt{\\frac{a-x}{a+x}}=\\arctan\\sqrt{\\frac{1-\\cos t}{1+\\cos t}}\n=\\arctan\\sqrt{\\frac{2\\sin^2\\dfrac t2}{2\\cos^2\\dfrac t2}}=\\arctan\\left(\\tan\\frac t2\\right)=\\frac t2,\\]因此\\[\\begin{aligned}\nI&=a\\int\\frac t2\\,\\mathrm d\\cos t=a\\cdot\\frac t2\\cos t-\\frac a2\\int\\cos t\\,\\mathrm dt\\\\\n&=\\frac{at}{2}\\cos t-\\frac a2\\sin t+C\\\\\n&=\\frac x2\\arccos\\frac xa-\\frac12\\sqrt{a^2-x^2}+C.\\qquad\\square\n\\end{aligned}\\]</p>",
    "solutionSrc": "textbook"
  }
]);
