/* 《习题课讲义》第六至八章：由本地 LaTeX 源码结构化转换。 */
SF.node([
  {
    "id": "B6.1.2",
    "kind": "bex",
    "section": "s3.b",
    "order": 280,
    "label": "《习题课讲义》例题 6.1.2",
    "title": "一点可导而其余点不连续的反例",
    "source": "《习题课讲义》物理页 p.177",
    "sourceBook": "workbook",
    "sourcePages": [
      177
    ],
    "sourceFormat": "latex",
    "problem": "<p>举例说明函数在某点可导，但在这点外的每个点上可以不连续。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "uses": [
      "D3.1.1"
    ],
    "links": {
      "uses": [
        "D3.1.1"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>解</strong>  定义函数\\(f\\)如下：\\[f(x)=\\begin{cases}x^2,&x\\text{是有理数},\\\\0,&x\\text{是无理数},\\end{cases}\\]则在\\(x=0\\)处\\(f'(0)=0\\)，当然函数于该点连续。但在任何\\(x\\ne0\\)处函数\\(f\\)均有第二类间断点（证明细节请读者完成）。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B6.1.3",
    "kind": "bex",
    "section": "s3.b",
    "order": 290,
    "label": "《习题课讲义》例题 6.1.3",
    "title": "切线是最佳局部线性逼近",
    "source": "《习题课讲义》物理页 p.177–178",
    "sourceBook": "workbook",
    "sourcePages": [
      177,
      178
    ],
    "sourceFormat": "latex",
    "problem": "<p>设函数\\(f(x)\\)在点\\(x_0\\)处可导，\\(l(x)\\)定义如上。对于不等于\\(l(x)\\)的其他任何\\(L(x)=ax+b\\)，存在\\(\\delta>0\\)，使得当\\(0<|x-x_0|<\\delta\\)时，成立不等式\\[|f(x)-l(x)|<|f(x)-L(x)|.\\tag{6.2}\\]</p>",
    "idea": [
      "把 f(x)-L(x) 除以 x-x₀。只有 a=f′(x₀)、b=f(x₀)-ax₀ 时误差为 o(x-x₀)，其他线性函数误差阶不够高。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "uses": [
      "D3.1.1"
    ],
    "links": {
      "uses": [
        "D3.1.1"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<strong>证</strong>  如图6.1所示分两种情况讨论。<aside class=\"source-figure-note\"><strong>图6.1</strong>　此图为 TikZ 矢量原图；请点击本页右上方“教材原页核对”查看完整图形。</aside>(1) \\(L(x_0)\\ne f(x_0)\\)。几何上这表明直线\\(L(x)=ax+b\\)不经过点\\((x_0,y_0)\\)，其中\\(y_0=f(x_0)=l(x_0)\\)。由于\\(L(x_0)\\ne y_0\\)，利用\\[\\lim_{x\\to x_0}|f(x)-l(x)|=|f(x_0)-l(x_0)|=0<|f(x_0)-L(x_0)|=\\lim_{x\\to x_0}|f(x)-L(x)|\\]<p>和连续函数的局部保号性，存在\\(\\delta>0\\)，使得当\\(|x-x_0|<\\delta\\)时，所要的不等式(6.2)成立。注意：这时\\(x=x_0\\)是允许的。</p><p>(2) \\(L(x_0)=f(x_0)\\)，几何上这表明直线\\(L(x)=ax+b\\)经过点\\((x_0,y_0)\\)，即有\\[L(x_0)=f(x_0)=l(x_0)=ax_0+b.\\]改写\\(L(x)\\)为\\[L(x)=a(x-x_0)+f(x_0).\\]由于\\(L(x)\\ne l(x)\\)，所以必有\\(a\\ne f'(x_0)\\)。由于导数\\(f'(x_0)\\)存在，即有（这就是无穷小增量公式(6.1)）\\[f(x)=f(x_0)+f'(x_0)(x-x_0)+o(x-x_0)\\quad(x\\to x_0).\\]因此有\\[f(x)-l(x)=o(x-x_0)\\quad(x\\to x_0).\\]另一方面，既然\\(a\\ne f'(x_0)\\)，因此有\\[\\frac{f(x)-l(x)}{f(x)-L(x)}=\\frac{o(x-x_0)}{(f'(x_0)-a)(x-x_0)+o(x-x_0)}=o(1)\\quad(x\\to x_0).\\]从而存在\\(\\delta>0\\)，使得当\\(0<|x-x_0|<\\delta\\)时，成立\\[\\left|\\frac{f(x)-l(x)}{f(x)-L(x)}\\right|<1,\\]这就是所要求证的不等式(6.2)。\\(\\square\\)</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "把 f(x)-L(x) 除以 x-x₀。只有 a=f′(x₀)、b=f(x₀)-ax₀ 时误差为 o(x-x₀)，其他线性函数误差阶不够高。"
  },
  {
    "id": "B6.1.4",
    "kind": "bex",
    "section": "s3.b",
    "order": 300,
    "label": "《习题课讲义》例题 6.1.4",
    "title": "可微的线性主部估计",
    "source": "《习题课讲义》物理页 p.178–179",
    "sourceBook": "workbook",
    "sourcePages": [
      178,
      179
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f(x)\\)在点\\(x_0\\)处可导，则成立以下公式：\\[\\Delta y=f'(x_0)\\Delta x+\\omega(x)\\Delta x,\\tag{6.3}\\]其中的函数\\(\\omega(x)\\)满足条件\\(\\displaystyle\\lim_{x\\to x_0}\\omega(x)=\\omega(x_0)=0\\)。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "uses": [
      "D3.1.1"
    ],
    "links": {
      "uses": [
        "D3.1.1"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>证</strong>  定义\\[\\omega(x)=\\begin{cases}\\dfrac{\\Delta y}{\\Delta x}-f'(x_0),&x\\ne x_0,\\\\[6pt]0,&x=x_0.\\end{cases}\\]可以看出\\(\\omega(x)\\)在点\\(x_0\\)处连续。因此公式(6.3)成立。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B6.1.5",
    "kind": "bex",
    "section": "s3.b",
    "order": 310,
    "label": "《习题课讲义》例题 6.1.5",
    "title": "导函数第二类间断的反例",
    "source": "《习题课讲义》物理页 p.181–182",
    "sourceBook": "workbook",
    "sourcePages": [
      181,
      182
    ],
    "sourceFormat": "latex",
    "problem": "<p>求函数\\[f(x)=\\begin{cases}x^2\\sin\\dfrac1x,&\\text{当}x\\ne0,\\\\[4pt]0,&\\text{当}x=0\\end{cases}\\]的导函数，并讨论其连续性（参见图6.3）。</p>",
    "idea": [
      "在 x=0 用差商得导数 0；x≠0 的导数含振荡项，左右极限均不存在。说明可导函数的导函数不必连续，但有 Darboux 性。"
    ],
    "techniques": [
      "tech-linear-main"
    ],
    "uses": [
      "D3.1.1"
    ],
    "links": {
      "uses": [
        "D3.1.1"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>解</strong>  在\\(x\\ne0\\)处可以用初等函数的求导法则，但在点\\(x=0\\)处则必须按导数的定义，先写出差商，再求极限。根据\\(f\\)的定义，可得到\\(f'(0)=0\\)（具体计算过程从略）。这里只写出所得的结果：</p><p>\\[f'(x)=\\begin{cases}2x\\sin\\dfrac1x-\\cos\\dfrac1x,&\\text{当}x\\ne0,\\\\[4pt]0,&\\text{当}x=0.\\end{cases}\\]</p><aside class=\"source-figure-note\"><strong>图6.3</strong>　此图为 TikZ 矢量原图；请点击本页右上方“教材原页核对”查看完整图形。</aside><p>由此可见，函数\\(f(x)\\)处处可导，但导函数\\(f'(x)\\)在点\\(x=0\\)处不连续。由于极限\\(\\displaystyle\\lim_{x\\to0}f'(x)\\)不存在，因此\\(x=0\\)是第二类间断点。\\(\\square\\)</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "在 x=0 用差商得导数 0；x≠0 的导数含振荡项，左右极限均不存在。说明可导函数的导函数不必连续，但有 Darboux 性。"
  },
  {
    "id": "B6.2.1",
    "kind": "bex",
    "section": "s3.b",
    "order": 320,
    "label": "《习题课讲义》例题 6.2.1",
    "title": "Leibniz 计算 80 阶导数",
    "source": "《习题课讲义》物理页 p.185",
    "sourceBook": "workbook",
    "sourcePages": [
      185
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算\\((x^2\\sin x)^{(80)}\\)。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-leibniz"
    ],
    "uses": [
      "T3.3.1"
    ],
    "links": {
      "uses": [
        "T3.3.1"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>解</strong>  用Leibniz公式和\\((\\sin x)^{(4)}=\\sin x\\)，\\((\\cos x)^{(4)}=\\cos x\\)，就有\\[\\begin{aligned}(x^2\\sin x)^{(80)}&=x^2(\\sin x)^{(80)}+\\binom{80}1(x^2)'(\\sin x)^{(79)}+\\binom{80}2(x^2)''(\\sin x)^{(78)}\\\\&=(x^2-6\\,320)\\sin x-160x\\cos x.\\qquad\\square\\end{aligned}\\]</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B6.2.3",
    "kind": "bex",
    "section": "s3.b",
    "order": 330,
    "label": "《习题课讲义》例题 6.2.3",
    "title": "先建递推，再用 Leibniz 求高阶导数",
    "source": "《习题课讲义》物理页 p.185–186",
    "sourceBook": "workbook",
    "sourcePages": [
      185,
      186
    ],
    "sourceFormat": "latex",
    "problem": "<p>对\\(y=\\arcsin x\\)计算\\(y^{(n)}(0)\\)。</p>",
    "idea": [
      "先把 y′=(1-x²)⁻¹ᐟ² 化为微分恒等式 (1-x²)y″-xy′=0，再取 n 阶导数得到只含相邻阶数的递推。"
    ],
    "techniques": [
      "tech-leibniz",
      "tech-induction"
    ],
    "uses": [
      "T3.3.1"
    ],
    "links": {
      "uses": [
        "T3.3.1"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>解</strong>  直接计算很难总结出规律。关键是寻找递推关系。首先有\\[y'=\\frac1{\\sqrt{1-x^2}},\\]将它改写为\\[y'\\sqrt{1-x^2}=1\\]后再求导，得到\\[y''\\sqrt{1-x^2}-y'\\cdot\\frac{x}{\\sqrt{1-x^2}}=0.\\]又将它整理为\\[(1-x^2)y''-xy'=0,\\]然后用Leibniz公式得到\\[y^{(n+2)}(1-x^2)+ny^{(n+1)}(-2x)+\\frac{n(n-1)}2y^{(n)}(-2)-(xy^{(n+1)}+ny^{(n)})=0.\\]整理后得到\\[(1-x^2)y^{(n+2)}-(2n+1)xy^{(n+1)}-n^2y^{(n)}=0.\\]</p><p>现在用\\(x=0\\)代入，就得到递推公式\\[y^{(n+2)}(0)-n^2y^{(n)}(0)=0.\\]从\\(y(0)=0\\)即可知道\\(y(x)\\)在\\(x=0\\)的所有偶数阶导数都等于零：\\(y^{(2k)}(0)=0,k\\in\\mathbf N_+\\)。再从\\(y'(0)=1\\)出发用递推公式，计算出\\(y'''(0)=1\\)，\\(y^{(5)}(0)=3^2\\)，\\(y^{(7)}(0)=5^2\\cdot3^2,\\cdots\\)，即可以总结出\\(y^{(2k+1)}(0)=[(2k-1)!!]^2,k\\in\\mathbf N_+\\)。\\(\\square\\)</p><p><strong>注</strong>  在第七章学了Taylor公式后可以提出一种计算高阶导数的间接方法。见那里的例题7.2.1解1之后的注解中对本题的回顾。</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "先把 y′=(1-x²)⁻¹ᐟ² 化为微分恒等式 (1-x²)y″-xy′=0，再取 n 阶导数得到只含相邻阶数的递推。"
  },
  {
    "id": "B6.2.4",
    "kind": "bex",
    "section": "s3.b",
    "order": 340,
    "label": "《习题课讲义》例题 6.2.4",
    "title": "各阶导数全零的非零光滑函数",
    "source": "《习题课讲义》物理页 p.186–188",
    "sourceBook": "workbook",
    "sourcePages": [
      186,
      187,
      188
    ],
    "sourceFormat": "latex",
    "problem": "设\\(f(x)=\\begin{cases}\\mathrm e^{-1/x^2},&x\\ne0,\\\\0,&x=0,\\end{cases}\\)证明\\(f^{(n)}(0)=0,n\\in\\mathbf N_+\\)（见图6.4）。<aside class=\"source-figure-note\"><strong>图6.4</strong>　此图为 TikZ 矢量原图；请点击本页右上方“教材原页核对”查看完整图形。</aside>",
    "idea": [
      "0 点差商形如指数衰减乘多项式，任意阶导数都为 0；但函数在 x≠0 为正，说明各阶导数全零不能决定整体形状。"
    ],
    "techniques": [
      "tech-leibniz"
    ],
    "uses": [
      "T3.3.1"
    ],
    "links": {
      "uses": [
        "T3.3.1"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>证</strong>  这里的基础是对于任何\\(\\alpha\\)成立\\[\\lim_{u\\to+\\infty}\\frac{u^\\alpha}{\\mathrm e^u}=0.\\]先计算\\(f'(0)\\)。按定义计算并作代换\\(y=1/x\\)，就有\\[f'(0)=\\lim_{x\\to0}\\frac1x\\cdot\\mathrm e^{-1/x^2}=\\lim_{y\\to\\infty}y\\mathrm e^{-y^2}=0.\\]然后求出\\(x\\ne0\\)时的导函数表达式\\[f'(x)=\\frac2{x^3}\\cdot\\mathrm e^{-1/x^2},\\]再按定义计算出\\[f''(0)=\\lim_{x\\to0}\\frac{f'(x)-f'(0)}x=\\lim_{x\\to0}\\frac2{x^4}\\cdot\\mathrm e^{-1/x^2}=0.\\]然后求出\\(x\\ne0\\)时的二阶导函数表达式\\[f''(x)=\\left(\\frac4{x^6}-\\frac6{x^4}\\right)\\cdot\\mathrm e^{-1/x^2}.\\]</p><p>可以提出猜测，即函数\\(f\\)的\\(n\\)阶导数在\\(x\\ne0\\)时具有以下形式：\\[f^{(n)}(x)=P_n\\left(\\frac1x\\right)\\cdot\\mathrm e^{-1/x^2},\\]其中的\\(P_n(1/x)\\)的意义是在变量\\(y\\)的多项式\\(P_n(y)\\)中用\\(y=1/x\\)代入。由于我们只要求计算\\(f^{(n)}(0)\\)，而从前面的两次计算可以知道，我们不必去关心多项式\\(P_n(y)\\)的具体次数、系数和递推关系。</p><p>用数学归纳法来证明这个猜测。已看到\\(n=1,2\\)时猜测成立。设\\(f^{(k)}(x)\\)已具有所说的形式，讨论\\(f^{(k+1)}(x)\\)。通过对\\(f^{(k)}(x)\\)求导，就有\\[\\begin{aligned}f^{(k+1)}(x)&=(f^{(k)}(x))'\\\\&=\\left(P_k\\left(\\frac1x\\right)\\cdot\\mathrm e^{-1/x^2}\\right)'\\\\&=P'_k\\left(\\frac1x\\right)\\cdot\\left(-\\frac1{x^2}\\right)\\cdot\\mathrm e^{-1/x^2}+P_k\\left(\\frac1x\\right)\\cdot\\left(\\frac2{x^3}\\right)\\cdot\\mathrm e^{-1/x^2}\\\\&=\\left.[P'_k(y)(-y^2)+P_k(y)(2y^3)]\\right|_{y=1/x}\\cdot\\mathrm e^{-1/x^2},\\end{aligned}\\]将第一个因子记为\\(P_{k+1}(1/x)\\)即可。</p><p>最后，用数学归纳法来证明对于任意的正整数\\(n\\)，有\\(f^{(n)}(0)=0\\)成立。在\\(n=1,2\\)时已经成立。设在\\(n=k\\)时已有\\(f^{(k)}(0)=0\\)，则对于\\(n=k+1\\)，可以利用\\(n=k\\)和\\(x\\ne0\\)时\\(f^{(k)}(x)\\)的上述特殊形式作以下计算：\\[\\begin{aligned}f^{(k+1)}(0)&=\\lim_{x\\to0}\\frac{f^{(k)}(x)-f^{(k)}(0)}x=\\lim_{x\\to0}\\frac{f^{(k)}(x)}x\\\\&=\\lim_{x\\to0}\\frac1x\\cdot P_k\\left(\\frac1x\\right)\\cdot\\mathrm e^{-1/x^2}=0.\\end{aligned}\\qquad\\square\\]<strong>注</strong>  这是在数学分析中的重要例子。(1) 它说明一个非常值函数也可以在某些点上的任何阶导数等于0；(2) 幂函数\\(x^n\\ (n\\geqslant2)\\)在\\(x=0\\)处直到\\(n-1\\)阶的导数均为0，当\\(x\\to0\\)时为\\(n\\)阶无穷小量。因此\\(x^n\\)的图像在原点附近随着\\(n\\)增加越来越平坦。但是与本例的函数相比，就大为不如。因为这里对所有\\(n\\)都成立\\[\\mathrm e^{-1/x^2}=o(x^n)\\quad(x\\to0).\\]从图6.4可见这个函数在\\(x=0\\)附近的图像极其平坦。(3) 在Taylor公式（§7.2）和Taylor级数（见下册命题14.4.2）的理论中，本例的函数有重要的应用。</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "0 点差商形如指数衰减乘多项式，任意阶导数都为 0；但函数在 x≠0 为正，说明各阶导数全零不能决定整体形状。"
  },
  {
    "id": "B6.2.7",
    "kind": "bex",
    "section": "s3.b",
    "order": 350,
    "label": "《习题课讲义》例题 6.2.7",
    "title": "隐函数显式与隐式求导对照",
    "source": "《习题课讲义》物理页 p.189–190",
    "sourceBook": "workbook",
    "sourcePages": [
      189,
      190
    ],
    "sourceFormat": "latex",
    "problem": "<p>设函数\\(y=y(x)\\)满足单位圆方程\\(x^2+y^2=1\\)，用显式和隐式两种方法求\\(y'(x)\\)，并作比较。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-leibniz"
    ],
    "uses": [
      "T3.3.1"
    ],
    "links": {
      "uses": [
        "T3.3.1"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>解</strong>  从所给方程可以得到两个显函数：记为\\[y_1=\\sqrt{1-x^2}\\quad\\text{和}\\quad y_2=-\\sqrt{1-x^2},\\quad-1\\leqslant x\\leqslant1.\\tag{6.8}\\]</p><p>它们在\\(-1<x<1\\)上处处可导。容易计算出\\[y'_1=-\\frac{x}{\\sqrt{1-x^2}}\\quad\\text{和}\\quad y'_2=\\frac{x}{\\sqrt{1-x^2}}.\\tag{6.9}\\]另一方面，用隐函数求导法则，将\\(y=y(x)\\)代入方程，有恒等式\\[x^2+y^2(x)\\equiv1.\\]对\\(x\\)求导，得到\\(2x+2y(x)y'(x)\\equiv0\\)，就有\\[y'(x)=-\\frac{x}{y(x)}.\\tag{6.10}\\]现比较这两个不同的方法。从前面的计算可见，方程\\(x^2+y^2=1\\)确定的函数不止一个。实际上，根据函数的定义，两个函数只要定义域不同，即使解析表达式相同，也应当看成是不同的函数。因此从这个观点看的话，方程\\(x^2+y^2=1\\)所确定的函数就不是只有两个，而是多得不计其数了。（这正是将来要学习的隐函数理论中的观点。）那么就产生了一个问题，即第二个方法所得的公式(6.10)中的\\(y'(x)\\)是指哪一个函数\\(y(x)\\)的导数？</p><p>这个问题的回答是：用隐函数求导法则所得到的导数公式对（由方程确定的）每一个函数同时有效。由于本题十分简单，只要在公式(6.10)中用公式(6.8)中的\\(y_1(x)\\)和\\(y_2(x)\\)分别代入，就可以分别得到用第一个方法计算出来的\\(y'_1\\)和\\(y'_2\\)，即公式(6.9)。至于由单位圆方程确定的其他函数，它们的定义域都是\\([-1,1]\\)的子集，因此只要可导，公式(6.10)同样有效。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B6.3.1",
    "kind": "bex",
    "section": "s3.b",
    "order": 360,
    "label": "《习题课讲义》例题 6.3.1",
    "title": "微分形式不变性",
    "source": "《习题课讲义》物理页 p.195",
    "sourceBook": "workbook",
    "sourcePages": [
      195
    ],
    "sourceFormat": "latex",
    "problem": "<p>在没有数学用表和计算工具的情况下，求\\(\\sqrt[3]2\\)的近似值。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-chain-rule"
    ],
    "uses": [
      "D3.1.2"
    ],
    "links": {
      "uses": [
        "D3.1.2"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>解</strong>  若取\\(f(x)=\\sqrt[3]x\\)，则有\\(f'(x)=\\dfrac1{3\\sqrt[3]{x^2}}\\)。这时有\\[\\sqrt[3]x\\approx\\sqrt[3]{x_0}+\\mathrm d\\sqrt[3]x,\\]其中第二项是函数\\(\\sqrt[3]x\\)在点\\(x_0\\)的微分：\\[\\mathrm d\\sqrt[3]x=\\frac1{3\\sqrt[3]{x_0^2}}\\cdot\\Delta x.\\]若取\\(x_0=1\\)，则\\(\\Delta x=1\\)，计算很简单，即\\[\\sqrt[3]2\\approx1+\\frac13\\approx1.333.\\]但是这个近似值太差。问题出在\\(\\Delta x=1\\)太大了。可以改进如下。</p><p>取近似值的前两位1.3，计算1.3的立方，得到\\(1.3^3=2.197\\)。因此可以取\\[x_0=2.197,\\qquad\\Delta x=-0.197.\\]再次计算如下：\\[\\sqrt[3]2=1.3+\\frac{-0.197}{3\\cdot1.3^2}=1.3-\\frac{0.197}{5.07}\\approx1.3-\\frac{0.2}5=1.3-0.04=1.26.\\]实际上有\\(\\sqrt[3]2\\approx1.25992\\)。第二次的结果较好。原因是这次的增量\\(\\Delta x\\)较小。\\(\\square\\)</p><p><strong>注</strong>  用微分代替增量，就是在无穷小增量公式\\(\\Delta y=f'(x_0)\\Delta x+o(\\Delta x)\\ (\\Delta x\\to0)\\)中将余项\\(o(\\Delta x)\\)去掉。这种做法很简单。缺点是对于由此带来的误差不能作出定量估计。在第八章微分学的应用中将会对此作进一步的讨论。</p><p>在测量问题中一般来说往往是测量一些容易得到的量，然后通过计算得到最后结果。这时使用微分可以对于测量的绝对误差和相对误差作出估计。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B7.1.1",
    "kind": "bex",
    "section": "s3.b",
    "order": 370,
    "label": "《习题课讲义》例题 7.1.1",
    "title": "导函数没有第一类间断点",
    "source": "《习题课讲义》物理页 p.212–213",
    "sourceBook": "workbook",
    "sourcePages": [
      212,
      213
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\)在区间\\((a,b)\\)上可微，则导函数\\(f'(x)\\)不会有第一类间断点。</p>",
    "idea": [
      "若导函数在某点有第一类间断，左右导数极限存在。用 Lagrange 将左右差商写成导数值，推出该点左右导数等于相应极限，与可导矛盾。"
    ],
    "techniques": [
      "tech-darboux",
      "tech-lagrange"
    ],
    "uses": [
      "T3.4.3"
    ],
    "links": {
      "uses": [
        "T3.4.3"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>证</strong>  用反证法。设点\\(c\\in(a,b)\\)是\\(f'(x)\\)的第一类间断点，则导函数\\(f'\\)在点\\(c\\)存在有限的两个单侧极限\\[f'(c^-)\\quad\\text{和}\\quad f'(c^+).\\]又因存在\\(f'(c)\\)，所以\\(f\\)在\\(c\\)连续，这包含了函数\\(f\\)在该点的两个单侧连续性。</p><p>应用命题7.1.7的结论，知道成立两个等式：\\[f'(c^-)=f'_-(c)\\quad\\text{和}\\quad f'(c^+)=f'_+(c).\\]</p><p>由于\\(f\\)在\\(c\\)可导，因此有\\[f'_-(c)=f'(c)=f'_+(c).\\]合并这些结果就得到\\[f'(c^-)=f'(c)=f'(c^+).\\]这恰恰表明导函数\\(f'(x)\\)在点\\(c\\)连续，引出矛盾。\\(\\square\\)</p><p><strong>注</strong>  在区间上的导函数可以有第二类间断点，见例题6.1.5及其图6.3。</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "若导函数在某点有第一类间断，左右导数极限存在。用 Lagrange 将左右差商写成导数值，推出该点左右导数等于相应极限，与可导矛盾。"
  },
  {
    "id": "B7.1.2",
    "kind": "bex",
    "section": "s3.b",
    "order": 380,
    "label": "《习题课讲义》例题 7.1.2",
    "title": "构造原函数后用 Rolle",
    "source": "《习题课讲义》物理页 p.213",
    "sourceBook": "workbook",
    "sourcePages": [
      213
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(\\dfrac{a_0}{n+1}+\\dfrac{a_1}{n}+\\cdots+a_n=0\\)，证明：方程\\[f(x)=a_0x^n+a_1x^{n-1}+\\cdots+a_n=0\\]在区间\\((0,1)\\)中至少有一个根。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-lagrange",
      "tech-rolle"
    ],
    "uses": [
      "T3.4.3"
    ],
    "links": {
      "uses": [
        "T3.4.3"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>证</strong>  构造辅助函数\\[F(x)=\\frac{a_0x^{n+1}}{n+1}+\\frac{a_1x^n}{n}+\\cdots+a_nx,\\]则可见\\(F(0)=F(1)=0\\)。对\\(F\\)在区间\\([0,1]\\)上用Rolle定理，就知道\\(F'(x)=f(x)\\)在区间\\((0,1)\\)中有零点。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B7.1.3",
    "kind": "bex",
    "section": "s3.b",
    "order": 390,
    "label": "《习题课讲义》例题 7.1.3",
    "title": "固定参数与两次 Rolle 的两种证法",
    "source": "《习题课讲义》物理页 p.213–214",
    "sourceBook": "workbook",
    "sourcePages": [
      213,
      214
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\)在\\([a,b]\\)上二阶可微，\\(f(a)=f(b)=0\\)。证明：对每个\\(x\\in(a,b)\\)，存在\\(\\xi\\in(a,b)\\)，使得成立\\[f(x)=\\frac{f''(\\xi)}2(x-a)(x-b).\\]</p>",
    "idea": [
      "证法一固定 x，设 λ=2f(x)/((x-a)(x-b))，构造 F=f-λ(t-a)(t-b)/2，连续两次 Rolle；另一证法可从 Cauchy 中值定理角度比较。"
    ],
    "techniques": [
      "tech-aux-function",
      "tech-rolle"
    ],
    "uses": [
      "T3.4.3"
    ],
    "links": {
      "uses": [
        "T3.4.3"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>证1</strong>  固定\\(x\\in(a,b)\\)，令\\(\\lambda=\\dfrac{2f(x)}{(x-a)(x-b)}\\)。于是只要证明存在\\(\\xi\\in(a,b)\\)，使成立\\(f''(\\xi)=\\lambda\\)。构造在\\([a,b]\\)上的辅助函数\\[F(t)=f(t)-\\frac\\lambda2(t-a)(t-b).\\]由条件\\(f(a)=f(b)=0\\)得到\\(F(a)=F(b)=0\\)。从\\(\\lambda\\)的定义还可得到\\(F(x)=0\\)。在区间\\([a,x]\\)和\\([x,b]\\)上分别对\\(F\\)用Rolle定理得到两个点\\(\\eta_1\\)和\\(\\eta_2\\)，满足条件\\[a<\\eta_1<x<\\eta_2<b\\quad\\text{和}\\quad F'(\\eta_1)=F'(\\eta_2)=0.\\]</p><p>然后再在区间\\([\\eta_1,\\eta_2]\\)上对\\(F'\\)用Rolle定理，知道有\\(\\xi\\in(\\eta_1,\\eta_2)\\subset(a,b)\\)，满足要求\\(F''(\\xi)=0\\)。这就是\\(f''(\\xi)=\\lambda\\)。\\(\\square\\)</p><p><strong>证2</strong>  也可以用Cauchy中值定理来证明。将要证明的等式改写为\\[f''(\\xi)=\\frac{2f(x)}{(x-a)(x-b)}.\\tag{7.12}\\]记区间\\([a,b]\\)的中点为\\(c=\\frac12(a+b)\\)。若\\(f'(c)\\ne0\\)，则在(7.12)右边的分子和分母中将\\(x\\)换为变量\\(t\\)后得到的一对函数的导数不会同时为0，因此可利用条件\\(f(a)=f(b)=0\\)，在子区间\\([a,x]\\)和\\([x,b]\\)上分别用Cauchy中值定理得到\\[\\frac{2f(x)}{(x-a)(x-b)}=\\frac{f'(\\eta_1)}{\\eta_1-c}=\\frac{f'(\\eta_2)}{\\eta_2-c}=\\frac{f'(\\eta_1)-f'(\\eta_2)}{\\eta_1-\\eta_2},\\]其中\\(\\eta_1\\)和\\(\\eta_2\\)满足要求\\(a<\\eta_1<x<\\eta_2<b\\)。最后再用Lagrange中值定理，得到\\(\\xi\\in(\\eta_1,\\eta_2)\\)，使(7.12)成立。</p><p>若有\\(f'(c)=0\\)，则对于每个\\(x\\in(a,b)\\)，在子区间\\([a,x]\\)和\\([x,b]\\)中至少有一个子区间上仍可用Cauchy中值定理，并计算如下：\\[\\frac{2f(x)}{(x-a)(x-b)}=\\frac{f'(\\eta)}{\\eta-c}=\\frac{f'(\\eta)-f'(c)}{\\eta-c}=f''(\\xi).\\qquad\\square\\]</p><p><strong>注</strong>  以上两种方法可以解决许多类似的问题。实际上如果仔细分析的话，容易发现这两个方法并无多大差别，只不过在写法上略有不同而已。其中第一个方法可以称为<strong>待定常数法</strong>，是作辅助函数的一种很有用的方法。</p><p>在某些情况下，我们可能对中值定理中的中值\\(\\xi\\)有进一步的了解。</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "证法一固定 x，设 λ=2f(x)/((x-a)(x-b))，构造 F=f-λ(t-a)(t-b)/2，连续两次 Rolle；另一证法可从 Cauchy 中值定理角度比较。"
  },
  {
    "id": "B7.1.4",
    "kind": "bex",
    "section": "s3.b",
    "order": 400,
    "label": "《习题课讲义》例题 7.1.4",
    "title": "中值点位置 θ(h)→1/2",
    "source": "《习题课讲义》物理页 p.214–215",
    "sourceBook": "workbook",
    "sourcePages": [
      214,
      215
    ],
    "sourceFormat": "latex",
    "problem": "<p>设函数\\(f\\)在点\\(a\\)处二阶可导，且\\(f''(a)\\ne0\\)，则在\\(h\\)充分小时，成立\\(f(a+h)-f(a)=f'(a+\\theta h)h\\)，而且其中的\\(\\theta\\)具有性质\\(\\lim\\limits_{h\\to0}\\theta(h)=1/2\\)。</p>",
    "idea": [
      "由 Lagrange 写出 θ(h)，再用二阶导数定义比较分子增量与 θ(h)h 的差商，消去非零 f″(a)。"
    ],
    "techniques": [
      "tech-lagrange",
      "tech-rolle"
    ],
    "uses": [
      "T3.4.3"
    ],
    "links": {
      "uses": [
        "T3.4.3"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>证</strong>  由于存在\\(f''(a)\\)，因此至少在\\(a\\)的一个邻域上\\(f\\)可微。当\\(h\\)充分小时，可在区间\\([a,a+h]\\)（\\(h>0\\)）或\\([a+h,a]\\)（\\(h<0\\)）上用Lagrange中值定理，得到\\[f(a+h)-f(a)=f'(a+\\theta h)h,\\tag{7.13}\\]其中\\(0<\\theta<1\\)。</p><p>考虑分式\\[I=\\frac{f(a+h)-f(a)-f'(a)h}{h^2}.\\tag{7.14}\\]若令\\(F(x)=f(a+x)-f(a)-f'(a)x,G(x)=x^2\\)，则上式的分子为\\(F(h)-F(0)\\)，分母为\\(G(h)-G(0)\\)，用Cauchy中值定理，存在\\(\\eta\\in(0,h)\\)或\\((h,0)\\)，使得\\[I=\\frac{f'(a+\\eta)-f'(a)}{2\\eta}.\\]</p><p>另一方面，将(7.13)用于(7.14)的分子，又有\\[I=\\frac{f'(a+\\theta h)h-f'(a)h}{h^2}=\\frac{f'(a+\\theta h)-f'(a)}h.\\]令以上两个表达式相等，并写成\\[\\theta\\cdot\\left(\\frac{f'(a+\\theta h)-f'(a)}{\\theta h}\\right)=\\frac{f'(a+\\eta)-f'(a)}{2\\eta}.\\]由于\\(0<\\theta<1\\)，\\(\\eta\\)在\\(a\\)和\\(a+h\\)之间，而且有条件\\(f''(a)\\ne0\\)，因此在上式两边令\\(h\\to0\\)，就可以得到\\(\\lim\\limits_{h\\to0}\\theta(h)=1/2\\)。\\(\\square\\)</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "由 Lagrange 写出 θ(h)，再用二阶导数定义比较分子增量与 θ(h)h 的差商，消去非零 f″(a)。"
  },
  {
    "id": "B7.1.5",
    "kind": "bex",
    "section": "s3.b",
    "order": 410,
    "label": "《习题课讲义》例题 7.1.5",
    "title": "导数恒零则常值的多种证明",
    "source": "《习题课讲义》物理页 p.215–216",
    "sourceBook": "workbook",
    "sourcePages": [
      215,
      216
    ],
    "sourceFormat": "latex",
    "problem": "<p>若\\(I\\)为区间，\\(f\\in C(I)\\)，且在区间\\(I\\)中的所有内点处的导数均为0，证明：\\(f\\)为\\(I\\)上的常值函数。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-lagrange",
      "tech-rolle"
    ],
    "uses": [
      "T3.4.3"
    ],
    "links": {
      "uses": [
        "T3.4.3"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>证1</strong>  任取\\(a,b\\in I\\)，且设\\(a<b\\)。则可以在闭区间\\([a,b]\\)上对\\(f\\)用Lagrange中值定理，知道存在\\(\\xi\\in(a,b)\\)（\\(\\subset I\\)），使得\\[f(a)-f(b)=f'(\\xi)(a-b).\\]由于\\(f'(\\xi)=0\\)，就有\\(f(a)=f(b)\\)。这样就证明了函数\\(f\\)在区间\\(I\\)中的任意两个点上的值相等，因此\\(f\\)是区间\\(I\\)上的常值函数。\\(\\square\\)</p><p><strong>注</strong>  应当指出，不用Lagrange中值定理也可以证明上述结论（例如见[50]）。这就是下面的第二个证明，其中的方法是Lebesgue方法（见例题3.5.2，例题3.7.1的证6和例题5.2.3）。这个证明的优点是只需要用右导数为0就够了。</p><p><strong>证2</strong>  任取\\(a,b\\in I\\)，且设\\(a<b\\)。只要证明\\(f\\)在\\([a,b]\\)上为常值函数即可。</p><p>对给定的\\(\\varepsilon>0\\)，从条件\\[\\lim_{x\\to a^+}\\frac{f(x)-f(a)}{x-a}=f'_+(a)=0,\\]可见存在\\(\\delta>0\\)，使得当\\(x\\in(a,a+\\delta)\\)时，成立\\[\\left|\\frac{f(x)-f(a)}{x-a}\\right|<\\varepsilon.\\]在不等式两边同乘\\((x-a)\\)（\\(>0\\)），可以得到\\[|f(x)-f(a)|\\le\\varepsilon|x-a|.\\tag{7.15}\\]这里将不等号从“\\(<\\)”改为“\\(\\le\\)”，可以使得(7.15)在\\(x=a\\)时也成立。此外，由函数\\(f\\)的连续性可以知道，(7.15)在\\(x=a+\\delta\\)时也成立。于是，就得到在\\(a\\le x\\le a+\\delta\\)时成立的不等式(7.15)。它也可改写为\\[f(a)-\\varepsilon(x-a)\\le f(x)\\le f(a)+\\varepsilon(x-a).\\tag{7.16}\\]</p><p>从几何上看，在\\([a,a+\\delta]\\)上\\(y=f(x)\\)被夹在两条直线\\(y=f(a)\\pm\\varepsilon(x-a)\\)之间。</p><p>以下用Lebesgue方法证明不等式(7.15)（即(7.16)）在区间\\([a,b]\\)上成立。</p><p>定义数集\\[S=\\{t\\in[a,b]\\mid|f(x)-f(a)|\\le\\varepsilon|x-a|,\\forall x\\in[a,t]\\}.\\]已知有\\(a+\\delta\\in S\\)，因此\\(S\\)是非空有上界的数集。根据确界存在定理，有\\[\\beta=\\sup S.\\]由\\(S\\)的定义和\\(\\beta\\)为\\(S\\)的最小上界，可知这时有\\([a,\\beta)\\subset S\\)（请读者补充）。在不等式(7.15)中令\\(x\\to\\beta^-\\)，利用\\(f\\)在\\(\\beta\\)的连续性，可见\\(\\beta\\in S\\)。</p><p>还要证明\\(\\beta=b\\)。实际上，如果\\(\\beta<b\\)，则从\\(f'_+(\\beta)=0\\)，可知存在\\(\\eta>0\\)，使得当\\(\\beta\\le x\\le\\beta+\\eta<b\\)时，有\\[|f(x)-f(\\beta)|\\le\\varepsilon|x-\\beta|.\\]因此当\\(\\beta\\le x\\le\\beta+\\eta\\)时就有\\[|f(x)-f(a)|\\le|f(x)-f(\\beta)|+|f(\\beta)-f(a)|\\le\\varepsilon(|x-\\beta|+|\\beta-a|)=\\varepsilon|x-a|.\\]这就推出\\(\\beta+\\eta\\in S\\)，而与\\(\\beta\\)为\\(S\\)的上界相矛盾。</p><p>于是我们已经证明对于区间\\([a,b]\\)内的每一个\\(x\\)，不等式(7.15)成立。最后，利用\\(\\varepsilon>0\\)的任意性，就得到\\(f(x)\\equiv f(a)\\)。因此\\(f\\)在\\([a,b]\\)上是常值函数。由于\\(a,b\\)是区间\\(I\\)中的任意两点，因此\\(f\\)是\\(I\\)上的常值函数。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B7.1.7",
    "kind": "bex",
    "section": "s3.b",
    "order": 420,
    "label": "《习题课讲义》例题 7.1.7",
    "title": "导数有界则 Lipschitz",
    "source": "《习题课讲义》物理页 p.216–217",
    "sourceBook": "workbook",
    "sourcePages": [
      216,
      217
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(I\\)为区间，\\(f\\in C(I)\\)，且在\\(I\\)中的所有内点处可微。又设存在常数\\(L>0\\)，使得对\\(I\\)的所有内点\\(x\\)成立\\(|f'(x)|\\le L\\)，则\\(f\\)在区间\\(I\\)上满足Lipschitz条件。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-lagrange",
      "tech-rolle"
    ],
    "uses": [
      "T3.4.3"
    ],
    "links": {
      "uses": [
        "T3.4.3"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>证</strong>  任取\\(x_1,x_2\\in I\\)，且\\(x_1<x_2\\)。在区间\\([x_1,x_2]\\)上对\\(f\\)用Lagrange中值定理，就有\\(\\xi\\in(x_1,x_2)\\)，使成立\\[|f(x_1)-f(x_2)|=|f'(\\xi)|\\cdot|x_1-x_2|\\le L|x_1-x_2|.\\qquad\\square\\]<strong>注</strong>  在5.4.5小节的练习题1表明满足Lipschitz条件的函数是一致连续函数。因此可知，导函数有界的函数具有良好的性质。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B7.1.8",
    "kind": "bex",
    "section": "s3.b",
    "order": 430,
    "label": "《习题课讲义》例题 7.1.8",
    "title": "按权重分段并重复使用 Lagrange",
    "source": "《习题课讲义》物理页 p.217",
    "sourceBook": "workbook",
    "sourcePages": [
      217
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\in C[0,1]\\)，在\\((0,1)\\)上可微，并且\\(f(0)=0,f(1)=1\\)。又设\\(k_1,k_2,\\ldots,k_n\\)是满足\\(k_1+k_2+\\cdots+k_n=1\\)的\\(n\\)个正数。证明：在\\((0,1)\\)中存在\\(n\\)个互不相同的数\\(t_1,t_2,\\ldots,t_n\\)，使得\\[\\frac{k_1}{f'(t_1)}+\\frac{k_2}{f'(t_2)}+\\cdots+\\frac{k_n}{f'(t_n)}=1.\\tag{7.17}\\]</p>",
    "idea": [
      "先由介值定理按累计权重 k₁,…,k₁+…+kₙ₋₁ 分割函数值，再在每个小区间用 Lagrange，所得 kᵢ/f′(tᵢ) 恰好是区间长度。"
    ],
    "techniques": [
      "tech-intermediate-value",
      "tech-lagrange"
    ],
    "uses": [
      "T3.4.3"
    ],
    "links": {
      "uses": [
        "T3.4.3"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>证</strong>  由介值定理知可以在\\((0,1)\\)中插入\\(x_1,x_2,\\ldots,x_{n-1}\\)，使得\\[0=x_0<x_1<x_2<\\cdots<x_{n-1}<x_n=1,\\]同时满足\\[f(x_1)=k_1,f(x_2)=k_1+k_2,\\ldots,f(x_{n-1})=k_1+k_2+\\cdots+k_{n-1}.\\]在区间\\([x_{i-1},x_i]\\)（\\(i=1,2,\\ldots,n\\)）上用Lagrange中值定理，有\\(t_1,t_2,\\ldots,t_n\\)，使得\\[k_i=f(x_i)-f(x_{i-1})=f'(t_i)(x_i-x_{i-1}),\\quad i=1,2,\\ldots,n.\\]这样就有\\[\\frac{k_1}{f'(t_1)}+\\frac{k_2}{f'(t_2)}+\\cdots+\\frac{k_n}{f'(t_n)}=(x_1-x_0)+(x_2-x_1)+\\cdots+(x_n-x_{n-1})=1.\\quad\\square\\]<strong>注</strong>  本题的条件和求证的结论有什么意义？若一开始就从运动学的角度来观察本题，则就很容易理解，而且可以很自然地想出证明的思路。实际上，如在Lagrange中值定理后的注2中所说，将\\(y=f(x)\\)看成是质点做直线运动时的路程与时间的关系，则在等式(7.17)中左边的每一项可以看成是\\(k_i\\)除以\\(t_i\\)时刻的瞬时速度。因此，若将\\(k_i\\)看成是一段路程的长度，则从Lagrange中值定理的运动学意义，适当选择\\(t_i\\)就可以使得这样的商等于运动所花的时间。由于\\(k_1+k_2+\\cdots+k_n=1\\)，又有\\(f(0)=0\\)和\\(f(1)=1\\)，因此就可将全路程按长度\\(k_1,k_2,\\ldots,k_n\\)分段，求出相应的时间\\(x_1,\\ldots,x_{n-1}\\)，然后用Lagrange中值定理即可。这就是上述证明背后的思想。当然也可从几何角度来考虑本题的求解。</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "先由介值定理按累计权重 k₁,…,k₁+…+kₙ₋₁ 分割函数值，再在每个小区间用 Lagrange，所得 kᵢ/f′(tᵢ) 恰好是区间长度。"
  },
  {
    "id": "B7.3.1",
    "kind": "bex",
    "section": "s3.b",
    "order": 440,
    "label": "《习题课讲义》例题 7.3.1",
    "title": "指数因子辅助函数消去导数和",
    "source": "《习题课讲义》物理页 p.238",
    "sourceBook": "workbook",
    "sourcePages": [
      238
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\)在\\([a,b]\\)上存在\\(n+1\\)阶导数，且满足\\[f^{(k)}(a)=f^{(k)}(b)=0,\\quad k=0,1,2,\\ldots,n,\\]其中\\(f^{(0)}(a)=f(a),f^{(0)}(b)=f(b)\\)。证明：存在\\(\\xi\\in(a,b)\\)，使得\\(f(\\xi)=f^{(n+1)}(\\xi)\\)。</p>",
    "idea": [
      "n=0 时令 h=e⁻ˣf，求导后出现 f′-f。一般情形先令 g=f+f′+…+f⁽ⁿ⁾，于是 g-g′=f-f⁽ⁿ⁺¹⁾，化归到前一情形。"
    ],
    "techniques": [
      "tech-aux-function",
      "tech-rolle"
    ],
    "uses": [
      "T3.4.2"
    ],
    "links": {
      "uses": [
        "T3.4.2"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>证</strong>  (1) 当\\(n=0\\)时，令\\(h(x)=\\mathrm e^{-x}f(x)\\)，则\\[h'(x)=\\mathrm e^{-x}[f'(x)-f(x)].\\]由于\\(h(a)=h(b)=0\\)，故由Rolle定理，存在\\(\\xi\\in(a,b)\\)，使得\\(h'(\\xi)=\\mathrm e^{-\\xi}[f'(\\xi)-f(\\xi)]=0\\)。由于\\(\\mathrm e^{-\\xi}>0\\)，从而\\(f(\\xi)=f'(\\xi)\\)。</p><p>(2) 当\\(n>0\\)时，令\\(g(x)=\\displaystyle\\sum_{k=0}^nf^{(k)}(x)\\)，则\\(g(a)=g(b)\\)，且\\[g(x)-g'(x)=f(x)-f^{(n+1)}(x).\\]由(1)，存在\\(\\xi\\in(a,b)\\)，使得\\(g(\\xi)=g'(\\xi)\\)，即\\(f(\\xi)=f^{(n+1)}(\\xi)\\)。\\(\\square\\)</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "n=0 时令 h=e⁻ˣf，求导后出现 f′-f。一般情形先令 g=f+f′+…+f⁽ⁿ⁾，于是 g-g′=f-f⁽ⁿ⁺¹⁾，化归到前一情形。"
  },
  {
    "id": "B8.1.5",
    "kind": "bex",
    "section": "s3.b",
    "order": 450,
    "label": "《习题课讲义》例题 8.1.5",
    "title": "反复 L’Hôspital 证高阶差商公式",
    "source": "《习题课讲义》物理页 p.245–246",
    "sourceBook": "workbook",
    "sourcePages": [
      245,
      246
    ],
    "sourceFormat": "latex",
    "problem": "<p>用L'Hospital法则证明：若\\(f\\)在点\\(x_0\\)存在\\(f^{(n)}(x_0)\\)，则有\\[\\begin{aligned}f(x)={}&f(x_0)+f'(x_0)(x-x_0)+\\frac{f''(x_0)}{2!}(x-x_0)^2+\\cdots\\\\&+\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n+o((x-x_0)^n)\\quad(x\\to x_0).\\end{aligned}\\]</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-lhopital"
    ],
    "uses": [
      "T3.6.1"
    ],
    "links": {
      "uses": [
        "T3.6.1"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>证</strong>  如在第七章的(7.19)那样引进余项\\[\\begin{aligned}r_n(x)={}&f(x)-\\left[f(x_0)+f'(x_0)(x-x_0)+\\frac{f''(x_0)}{2!}(x-x_0)^2+\\cdots\\right.\\\\&\\left.+\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n\\right],\\end{aligned}\\]它满足以下的\\(n+1\\)个条件：\\[r_n(x_0)=0,r'_n(x_0)=0,\\ldots,r_n^{(n)}(x_0)=0.\\tag{8.1}\\]</p><p>只需要证明\\(\\lim\\limits_{x\\to x_0}\\dfrac{r_n(x)}{(x-x_0)^n}=0\\)，这是\\(\\dfrac00\\)型的不定式。用L'Hospital法则如下：\\[\\lim_{x\\to x_0}\\frac{r_n(x)}{(x-x_0)^n}=\\lim_{x\\to x_0}\\frac{r'_n(x)}{n(x-x_0)^{n-1}}=\\cdots=\\lim_{x\\to x_0}\\frac{r_n^{(n-1)}(x)}{n!(x-x_0)}.\\]在以上的\\(n-1\\)次应用L'Hospital法则中，利用了(8.1)中的前\\(n-1\\)个条件。从条件\\(r_n^{(n-1)}(x_0)=0\\)可见上面的最后一式仍然是\\(\\dfrac00\\)型的不定式。但这里不能再用L'Hospital法则。与命题7.2.2中一样，从导数定义出发，即可利用条件\\(r^{(n)}(x_0)=0\\)得到所要求证的结果。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B8.2.1",
    "kind": "bex",
    "section": "s3.b",
    "order": 460,
    "label": "《习题课讲义》例题 8.2.1",
    "title": "单点导数为正不推出邻域单调",
    "source": "《习题课讲义》物理页 p.252–253",
    "sourceBook": "workbook",
    "sourcePages": [
      252,
      253
    ],
    "sourceFormat": "latex",
    "problem": "<p>问：由函数在一个点上的导数符号大于（小于）0能否推出函数在该点的一个充分小的邻域上为单调？</p>",
    "idea": [
      "构造 x+2x²sin(1/x)。f′(0)=1，但任意近 0 处导数仍振荡取正负，说明单点导数符号没有区间单调性的效力。"
    ],
    "techniques": [
      "tech-monotonicity"
    ],
    "uses": [
      "T3.5.1"
    ],
    "links": {
      "uses": [
        "T3.5.1"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>解</strong>  答案是不能。举例如下：令\\[f(x)=\\begin{cases}x+2x^2\\sin\\dfrac1x,&x\\ne0,\\\\0,&x=0,\\end{cases}\\]则易求出\\(f'(0)=1>0\\)。又可以求出当\\(x\\ne0\\)时的导函数表达式为\\[f'(x)=1+4x\\sin\\frac1x-2\\cos\\frac1x.\\]取\\(x=\\dfrac1{n\\pi}\\)，则有</p><p>\\[f'\\left(\\frac1{n\\pi}\\right)=1-2(-1)^n,\\]可见在\\(x=0\\)的任意邻近导函数\\(f'(x)\\)都不保号。因此在\\(x=0\\)的每个邻域上\\(f\\)都不是单调的（该函数在\\(x>0\\)部分的图像见图8.2(a)）。\\(\\square\\)</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "构造 x+2x²sin(1/x)。f′(0)=1，但任意近 0 处导数仍振荡取正负，说明单点导数符号没有区间单调性的效力。"
  },
  {
    "id": "B8.2.4",
    "kind": "bex",
    "section": "s3.b",
    "order": 470,
    "label": "《习题课讲义》例题 8.2.4",
    "title": "导数符号与正根唯一性",
    "source": "《习题课讲义》物理页 p.254",
    "sourceBook": "workbook",
    "sourcePages": [
      254
    ],
    "sourceFormat": "latex",
    "problem": "<p>证明：对每个正整数\\(n\\)，方程\\(x^{n+2}-2x^n-1=0\\)只有唯一正根。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-monotonicity"
    ],
    "uses": [
      "T3.5.1"
    ],
    "links": {
      "uses": [
        "T3.5.1"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>证</strong>  记方程左边的表达式为\\(f(x)\\)。从\\(f(\\sqrt2)=-1\\)和\\(f(+\\infty)=+\\infty\\)可见方程有大于\\(\\sqrt2\\)的正根。为了知道\\(f\\)的单调性，求导后得到\\[f'(x)=(n+2)x^{n+1}-2nx^{n-1}=(n+2)x^{n-1}\\left(x^2-\\frac{2n}{n+2}\\right).\\]因此函数\\(f\\)在点\\[\\xi=\\sqrt{\\frac{2n}{n+2}}\\quad(<\\sqrt2)\\]的导数值为0。函数\\(f\\)在区间\\([0,\\xi]\\)上严格单调减少，而在区间\\([\\xi,+\\infty)\\)上严格单调增加。又从\\(f(0)=-1\\)，就知道\\(f(x)=0\\)除了上述大于\\(\\sqrt2\\)的一个正根外没有其他正根。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B8.3.1",
    "kind": "bex",
    "section": "s3.b",
    "order": 480,
    "label": "《习题课讲义》例题 8.3.1",
    "title": "首个非零高阶导数判极值",
    "source": "《习题课讲义》物理页 p.256–257",
    "sourceBook": "workbook",
    "sourcePages": [
      256,
      257
    ],
    "sourceFormat": "latex",
    "problem": "<p>若函数\\(f\\)在点\\(x_0\\)处\\(n\\)阶可微，且满足条件\\[f'(x_0)=f''(x_0)=\\cdots=f^{(n-1)}(x_0)=0,\\quad f^{(n)}(x_0)\\ne0,\\]则有结论：(1) 若\\(n\\)为奇数，则\\(x_0\\)一定不是\\(f\\)的极值点；(2) 若\\(n\\)为偶数，则当\\(f^{(n)}(x_0)>0\\)（\\(<0\\)）时，\\(x_0\\)是函数\\(f\\)的极小值点（极大值点）。</p>",
    "idea": [
      "Taylor 主部写成 [f⁽ⁿ⁾(x₀)/n!+o(1)](x-x₀)ⁿ。n 的奇偶决定两侧增量是否变号，非零导数符号决定极值类型。"
    ],
    "techniques": [
      "tech-leading-term",
      "tech-sign"
    ],
    "uses": [
      "T3.5.4"
    ],
    "links": {
      "uses": [
        "T3.5.4"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>证</strong>  这时\\(f\\)在\\(x_0\\)的Taylor公式为\\[f(x)=f(x_0)+\\frac1{n!}f^{(n)}(x_0)(x-x_0)^n+o((x-x_0)^n)\\quad(x\\to x_0).\\]将它改写成\\[f(x)-f(x_0)=\\frac1{n!}\\left[f^{(n)}(x_0)+o(1)\\right](x-x_0)^n\\quad(x\\to x_0),\\tag{8.3}\\]由于\\(f^{(n)}(x_0)\\ne0\\)，则存在\\(\\delta>0\\)，当\\(x\\in O_\\delta(x_0)\\)时，公式(8.3)右边的方括号中的表达式的符号完全由\\(f^{(n)}(x_0)\\)确定。</p><p>若\\(n\\)为奇数，则可以从(8.3)看出当\\(x\\in(x_0-\\delta,x_0)\\)和\\(x\\in(x_0,x_0+\\delta)\\)时，\\(f(x)-f(x_0)\\)异号，因此\\(x_0\\)一定不是极值点。</p><p>若\\(n\\)为偶数，则公式(8.3)表明，当\\(x\\in O_\\delta(x_0)-\\{x_0\\}\\)时，\\(f(x)-f(x_0)\\)与\\(n\\)阶导数\\(f^{(n)}(x_0)\\)的符号一致。因此当\\(f^{(n)}(x_0)>0\\)时，\\(x_0\\)是\\(f\\)的极小值点。反之，若\\(f^{(n)}(x_0)<0\\)，则\\(x_0\\)是\\(f\\)的极大值点。\\(\\square\\)</p><p><strong>注</strong>  \\(n=1\\)时这就是Fermat定理（命题7.1.2），即从\\(f'(x_0)\\ne0\\)可推出\\(x_0\\)不是\\(f\\)的极值点。上述证明就是那里的证2。</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "Taylor 主部写成 [f⁽ⁿ⁾(x₀)/n!+o(1)](x-x₀)ⁿ。n 的奇偶决定两侧增量是否变号，非零导数符号决定极值类型。"
  },
  {
    "id": "B8.3.3",
    "kind": "bex",
    "section": "s3.b",
    "order": 490,
    "label": "《习题课讲义》例题 8.3.3",
    "title": "正数拆分使乘积最大",
    "source": "《习题课讲义》物理页 p.257–258",
    "sourceBook": "workbook",
    "sourcePages": [
      257,
      258
    ],
    "sourceFormat": "latex",
    "problem": "<p>已知正数\\(a\\)，把它分成若干部分，如果要求各部分的乘积达到最大，应该怎样分法？</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-leading-term"
    ],
    "uses": [
      "T3.5.4"
    ],
    "links": {
      "uses": [
        "T3.5.4"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>解</strong>  设将\\(a\\)分成\\(n\\)份，然后相乘。由平均值定理知道，若给定\\(n\\)，则应将\\(a\\)分成相等的\\(n\\)份最为有利。这时所得到的乘积为\\[\\left(\\frac an\\right)^n.\\]问题是如何取\\(n\\)才能使这个乘积最大。</p><p>令\\(x=\\dfrac an\\)，则上述乘积为\\((x^{\\frac1x})^a\\)。因此所提的问题和求函数\\[f(x)=x^{\\frac1x}\\quad(x>0)\\tag{8.4}\\]的最大值有密切关系。</p><p>求\\(f(x)\\)的导数，得到\\[f'(x)=f(x)\\left(\\frac{\\ln x}x\\right)'=f(x)\\cdot\\frac1{x^2}(1-\\ln x).\\]可见导函数\\(f'(x)\\)只有一个零点\\(x=\\mathrm e\\)。从导函数的表达式可见，在\\((0,\\mathrm e)\\)上\\(f\\)严格单调增加，而在\\((\\mathrm e,+\\infty)\\)上\\(f\\)严格单调减少。因此\\(x=\\mathrm e\\)是函数\\(f\\)的最大值点（见图8.3）。</p><aside class=\"source-figure-note\"><strong>图8.3</strong>　此图为 TikZ 矢量原图；请点击本页右上方“教材原页核对”查看完整图形。</aside><p>由于在一开始时令\\(x=a/n\\)，所以要求\\(a/x\\)为正整数。如果\\(a/\\mathrm e\\)不是正整数，则应当取\\(n\\)为多少？</p><p>若\\(0<a<\\mathrm e\\)，则可以看出\\(n=1\\)，也就是说不分比分好。若\\(a/\\mathrm e\\notin\\mathbf N_+\\)且\\(a>\\mathrm e\\)，则总可以找到一个正整数\\(n\\)，使得\\[\\frac a{n+1}<\\mathrm e<\\frac an.\\]然后比较\\(f\\left(\\dfrac a{n+1}\\right)\\)和\\(f\\left(\\dfrac an\\right)\\)的大小，决定将\\(a\\)分成\\(n\\)份还是\\(n+1\\)份。\\(\\square\\)</p><p><strong>注1</strong>  另一个与此相关的问题是：若\\(a\\in\\mathbf N_+\\)，且要求所分成的每一份都是正整数，则应当如何分才能使乘积最大？</p><p>这个问题的答案是：首先每一份应当不是2就是3，也就是说与数\\(\\mathrm e\\)尽可能接近。一旦知道这个结论后，可以用数学归纳法来证明它，并不需要上述微分学的知识。然后，由于\\(2+2+2=3+3\\)，但\\(2^3<3^2\\)，因此在将正整数\\(a\\)分成若干个2与3之和时，2最多出现两次。这样就将分法完全确定下来，并保证乘积最大。</p><p>最后将分法小结如下：设\\(a\\in\\mathbf N_+\\)。(1) 若\\(a\\)是3的倍数，则每一份为3；(2) 若\\(a\\equiv1\\pmod3\\)，则取两份2，其余均为3；(3) 若\\(a\\equiv2\\pmod3\\)，则取一份2，其余均为3。</p><p><strong>注2</strong>  在(8.4)中的函数的最大值也可以从不等式\\[\\mathrm e^u\\ge1+u\\]得到，其中仅当\\(u=0\\)时成立等号。这从带Lagrange余项的Taylor公式（其中\\(0<\\theta<1\\)）\\[\\mathrm e^u=1+u+\\frac{\\mathrm e^{\\theta u}}{2!}u^2\\ge1+u\\]就可以得到。然后令\\[u=\\frac{x-\\mathrm e}{\\mathrm e}\\]代入，略加整理，即可得到不等式\\[\\mathrm e^{\\frac1{\\mathrm e}}\\ge x^{\\frac1x},\\]当且仅当\\(x=\\mathrm e\\)时成立等号。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B8.5.1",
    "kind": "bex",
    "section": "s3.b",
    "order": 500,
    "label": "《习题课讲义》例题 8.5.1",
    "title": "Lagrange 中值定理证不等式",
    "source": "《习题课讲义》物理页 p.268",
    "sourceBook": "workbook",
    "sourcePages": [
      268
    ],
    "sourceFormat": "latex",
    "problem": "<p>证明：在\\(x>-1,x\\ne0\\)时，成立不等式\\[\\frac x{1+x}<\\ln(1+x)<x.\\]</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-lagrange",
      "tech-jensen"
    ],
    "uses": [
      "T3.4.3"
    ],
    "links": {
      "uses": [
        "T3.4.3"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>证</strong>  记\\(f(x)=\\ln(1+x)\\)，从中值定理得到\\[\\ln(1+x)=f(x)-f(0)=\\frac{x}{1+\\theta x},\\ 0<\\theta<1.\\]对\\(x>0\\)和\\(-1<x<0\\)分别讨论就可以得到\\[\\frac x{1+x}<\\frac{x}{1+\\theta x}<x.\\square\\]</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B8.5.5",
    "kind": "bex",
    "section": "s3.b",
    "order": 510,
    "label": "《习题课讲义》例题 8.5.5",
    "title": "Liouville 方法证平均值不等式",
    "source": "《习题课讲义》物理页 p.269–270",
    "sourceBook": "workbook",
    "sourcePages": [
      269,
      270
    ],
    "sourceFormat": "latex",
    "problem": "<p>用Liouville方法证平均值不等式，即对非负数\\(x_1,x_2,\\cdots,x_n\\)有\\[\\frac{x_1+x_2+\\cdots+x_n}n\\geqslant\\sqrt[n]{x_1x_2\\cdots x_n},\\]其中等号成立的充分必要条件是\\(x_1=x_2=\\cdots=x_n\\)。</p>",
    "idea": [
      "固定算术平均，把两个不等于平均值的数一增一减而不改变总和，使乘积增大；有限步后所有数相等，得到 AM–GM。"
    ],
    "techniques": [
      "tech-jensen",
      "tech-induction"
    ],
    "uses": [
      "T3.4.3"
    ],
    "links": {
      "uses": [
        "T3.4.3"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>证</strong>  若在\\(x_1,x_2,\\cdots,x_n\\)中有0出现，则不等式已成立。同时也可看出成立等号的条件是其中每个数为0。因此在下面设\\(x_1,x_2,\\cdots,x_n\\)全为正数。</p><p>用数学归纳法。在\\(n=2\\)时已知成立。现设平均值不等式对\\(n\\)已成立，讨论\\(n+1\\)的情况。</p><p>构造辅助函数\\[y=\\left(\\frac{\\sum_{i=1}^{n+1}x_i}{n+1}\\right)^{n+1}-\\prod_{i=1}^{n+1}x_i,\\]并将\\(x_{n+1}\\)看成是自变量，\\(y\\)是因变量。求导得到\\[\\frac{\\mathrm dy}{\\mathrm dx_{n+1}}=\\left(\\frac{\\sum_{i=1}^{n+1}x_i}{n+1}\\right)^n-\\prod_{i=1}^{n}x_i.\\]可以看出这个导函数是（\\(x_{n+1}\\)的）严格单调增加函数。求出它的零点\\[x_{n+1}=-\\sum_{i=1}^n x_i+(n+1)\\left(\\prod_{i=1}^n x_i\\right)^{\\frac1n},\\tag{8.13}\\]可见\\(y\\)在该点取到最小值。记这个最小值为\\(m\\)，则可以计算出\\[\\begin{aligned}\nm&=\\prod_{i=1}^n x_i\\left(\\frac{\\sum_{i=1}^{n+1}x_i}{n+1}-x_{n+1}\\right)\\\\\n&=\\prod_{i=1}^n x_i\\left[\\left(\\prod_{i=1}^n x_i\\right)^{\\frac1n}+\\sum_{i=1}^n x_i-(n+1)\\left(\\prod_{i=1}^n x_i\\right)^{\\frac1n}\\right]\\\\\n&=\\prod_{i=1}^n x_i\\left[\\sum_{i=1}^n x_i-n\\left(\\prod_{i=1}^n x_i\\right)^{\\frac1n}\\right].\n\\end{aligned}\\]对最后一式的第二个因子用归纳假设，可见最小值\\(m\\geqslant0\\)。因此得到\\(y\\geqslant m\\geqslant0\\)，即已经得到了所要求证的不等式。</p><p>若在\\(n+1\\)的平均值不等式中成立等号，则有\\(y=0\\)，从而有\\(y=m=0\\)。从\\(m\\)的表达式和归纳假设可得\\(x_1=x_2=\\cdots=x_n\\)。又由\\(y=m\\)可见\\(x_{n+1}\\)满足等式(8.13)，从而有\\(x_{n+1}=x_1=\\cdots=x_n\\)。\\(\\square\\)</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "固定算术平均，把两个不等于平均值的数一增一减而不改变总和，使乘积增大；有限步后所有数相等，得到 AM–GM。"
  },
  {
    "id": "B8.5.6",
    "kind": "bex",
    "section": "s3.b",
    "order": 520,
    "label": "《习题课讲义》例题 8.5.6",
    "title": "Jordan 不等式与凸性",
    "source": "《习题课讲义》物理页 p.270–271",
    "sourceBook": "workbook",
    "sourcePages": [
      270,
      271
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(0\\leqslant x\\leqslant\\dfrac\\pi2\\)，则成立不等式\\(\\sin x\\geqslant\\dfrac2\\pi x\\)。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-lagrange",
      "tech-jensen"
    ],
    "uses": [
      "T3.4.3"
    ],
    "links": {
      "uses": [
        "T3.4.3"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>证1</strong>  在\\(x=0\\)时不等式已成立。对\\(0<x\\leqslant\\pi/2\\)可以引入辅助函数（见图8.8(b)）\\[F(x)=\\frac{\\sin x}x.\\]</p><p>从例题8.5.2知\\(F(x)\\)在\\((0,\\pi/2]\\)上严格单调减少，从而在\\(0<x\\leqslant\\pi/2\\)时成立\\[F\\left(\\frac\\pi2\\right)=\\frac2\\pi\\leqslant F(x)=\\frac{\\sin x}x.\\]这等价于所要求证的不等式。\\(\\square\\)</p><p><strong>证2</strong>  构造辅助函数\\[\\varphi(x)=\\sin x-\\frac2\\pi x,\\]则只要证明在区间\\([0,\\pi/2]\\)上函数\\(\\varphi(x)\\)非负。</p><p>在区间的两个端点上有\\[\\varphi(0)=\\varphi\\left(\\frac\\pi2\\right)=0.\\]计算\\[\\varphi'(x)=\\cos x-\\frac2\\pi,\\]可见\\(\\varphi'(x)\\)在区间\\([0,\\pi/2]\\)上严格单调减少。由于\\(\\varphi'(0)>0,\\varphi'(\\pi/2)<0\\)，因此存在唯一的点\\(\\xi\\in(0,\\pi/2)\\)，使得\\(\\varphi'(\\xi)=0\\)。这样就知道在\\(0\\leqslant x\\leqslant\\xi\\)时函数\\(\\varphi(x)\\)严格单调增加，因此有\\(\\varphi(x)\\geqslant\\varphi(0)=0\\)；而在\\(\\xi\\leqslant x\\leqslant\\pi/2\\)时\\(\\varphi(x)\\)严格单调减少，因此有\\(\\varphi(x)\\geqslant\\varphi(\\pi/2)=0\\)。这样就证明了在区间\\([0,\\pi/2]\\)上处处成立\\(\\varphi(x)\\geqslant0\\)。\\(\\square\\)</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B8.6.1",
    "kind": "bex",
    "section": "s3.b",
    "order": 530,
    "label": "《习题课讲义》例题 8.6.1",
    "title": "参数曲线作图的完整流程",
    "source": "《习题课讲义》物理页 p.278–280",
    "sourceBook": "workbook",
    "sourcePages": [
      278,
      279,
      280
    ],
    "sourceFormat": "latex",
    "problem": "<p>作出用参数方程\\(x=2t-4t^3,y=t^2-3t^4\\)给出的曲线图像。</p>",
    "idea": [
      "先把题目条件翻译成相应定理的标准形式，再对照原解识别辅助数列、辅助函数或关键估计的作用。"
    ],
    "techniques": [
      "tech-curve-sketch"
    ],
    "uses": [
      "D3.8.1"
    ],
    "links": {
      "uses": [
        "D3.8.1"
      ],
      "related": [],
      "problems": [
        "H3.4"
      ]
    },
    "solution": "<p><strong>解</strong>  \\(x(t)\\)和\\(y(t)\\)只是\\(t\\)的三次和四次多项式，容易分别作出它们的图像如图8.9(a)、8.9(b)所示：</p><aside class=\"source-figure-note\"><strong>图8.9</strong>　此图为 TikZ 矢量原图；请点击本页右上方“教材原页核对”查看完整图形。</aside>关于三次多项式\\(x(t)=2t-4t^3\\)的主要分析如下：\\(x(t)\\)是奇函数；导函数\\(x_t'=2-12t^2\\)的零点为\\(t=\\pm1/\\sqrt6\\)，其中\\(-1/\\sqrt6\\approx-0.4082\\)是极小值点，极小值<p>为\\(-2\\sqrt6/9\\approx-0.5443\\)，\\(1/\\sqrt6\\approx0.4082\\)是极大值点，极大值为\\(2\\sqrt6/9\\approx0.5443\\)；\\(x(t)\\)有三个零点：0和\\(\\pm\\sqrt2/2\\approx\\pm0.7071\\)。</p><p>关于四次多项式\\(y=t^2-3t^4\\)的主要分析如下：\\(y(t)\\)是偶函数；导函数\\(y_t'=2t-12t^3\\)有三个零点：0和\\(\\pm1/\\sqrt6\\approx\\pm0.4082\\)，其中\\(t=0\\)为极小值点，极小值为0，其他两个零点是\\(y(t)\\)的极大值点，极大值为\\(1/12\\approx0.0833\\)；\\(y(t)\\)除了二重零点0之外还有两个零点：\\(\\pm\\sqrt3/3\\approx\\pm0.5774\\)。</p><p>现在已经可以将以上分析合并以得到所要求的参数方程的图像，这就是图8.10，其中参数\\(t\\)的变化范围为从\\(-0.95\\)到\\(0.95\\)。</p><p>图8.10的作法如下。首先，当\\(x\\)换为\\(-x\\)时，对应的参数值\\(t\\)也反号，但\\(y\\)是\\(t\\)的偶函数，从而可见在\\(xOy\\)坐标系中曲线关于\\(y\\)轴对称。因此以下只需讨论参数\\(t>0\\)的情况。根据6.2.3小节的参数方程求导法则，就有\\[\\frac{\\mathrm dy}{\\mathrm dx}=\\frac{y_t'}{x_t'}=t\\cdot\\frac{1-6t^2}{1-6t^2},\\]因此当\\(t\\ne1/\\sqrt6\\approx0.4082\\)时，就得到\\(\\dfrac{\\mathrm dy}{\\mathrm dx}=t\\)。</p><aside class=\"source-figure-note\"><strong>图8.10</strong>　此图为 TikZ 矢量原图；请点击本页右上方“教材原页核对”查看完整图形。</aside><p>从前面对\\(x_t'\\)和\\(y_t'\\)的分析已经知道当\\(t=1/\\sqrt6\\)时这两个导数均为0，我们将这样的点称为奇点。这是本例中的主要困难。由于关于\\(y\\)轴对称，因此有两个奇点：\\((\\pm2\\sqrt6/9,1/12)\\)，两个坐标的近似值为\\(\\pm0.5443\\)和\\(0.0833\\)。</p><p>当\\(t\\)从0变化到\\(1/\\sqrt6\\)时，由于\\(y_x'=t\\)，而\\(x(t)\\)和\\(y(t)\\)均为\\(t\\)的严格单调增加函数，因此可以知道\\(y\\)是\\(x\\)的严格单调增加函数。又由于导函数\\(y_x'\\)也是\\(x\\)的严格单调增加函数，因此\\(y=y(x)\\)是下凸函数。</p><p>从同样的分析可以知道，当\\(t\\)从\\(1/\\sqrt6\\)起增加时，\\(y\\)是\\(x\\)的严格单调增加函数，而且是上凸函数。</p><p>从前面已经得到的导数公式可以知道，有\\[\\lim_{t\\to\\frac1{\\sqrt6}}\\frac{\\mathrm dy}{\\mathrm dx}=\\frac1{\\sqrt6}\\approx0.4082,\\]因此在奇点处存在切线。确切地说，在奇点\\((2\\sqrt6/9,1/12)\\)的左侧邻近，存在\\(y=y(x)\\)的两个分支，它们在\\(x=1/\\sqrt6\\)处存在相同的左侧导数。（这里对每一支可以应用命题7.1.7，即单侧导数极限定理。）我们将这样的奇点称为<strong>尖点</strong>。</p><p>根据对称性就可以得到\\(t<0\\)时的曲线图像。此外，从表达式可以知道不存在任何渐近线。</p><p>值得注意的是，参数方程\\(x=x(t)\\)和\\(y=y(t)\\)都是简单的多项式，但在\\(xOy\\)平面上的曲线却会出现复杂的性态。这个例子就是在<strong>突变理论</strong>（Catastrophe Theory）中<strong>燕尾突变</strong>（Swallowtail Catastrophe）的分歧集合的图像（见[52]）。图8.10就是燕尾突变这个名称的由来。此外，本题又见于《数学译林》(1992)第4期《数学的基本要求》一文中的题6。\\(\\square\\)</p><p><strong>注1</strong>  以上关于凸性的结论是从导函数\\(y_x'\\)的单调性得到的，即利用了命题8.4.4。也可以直接计算出\\[y_x''=(y_x')_x'=\\frac{(y_x')_t'}{x_t'}=\\frac1{2(1-6t^2)},\\]然后用命题8.4.6作出结论。</p><p><strong>注2</strong>  当\\(t\\to0\\)时\\(x(t)\\)和\\(y(t)\\)均为无穷小量，且有\\(y(t)\\sim\\dfrac14x(t)^2\\)（\\(t\\to0\\)）。这是对图8.10上的曲线在原点附近的渐近描述。</p><p><strong>注3</strong>  在[59]的第一册中，对[27]中关于函数作图的§1.4和§2.12有较详细的讲解与分析，并在附录1和附录2中，利用软件PSTricks分别作出了这两节的作图题的全部答案。（附录1中的习题号为237—380，附录2中的习题号为1471—1555。）</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "BQ6.1",
    "kind": "bpr",
    "section": "s3.b",
    "order": 740,
    "label": "《习题课讲义》6.1.4 练习题",
    "title": "6.1.4 练习题：导数定义与切线",
    "source": "《习题课讲义》物理页 p.183–184",
    "sourceBook": "workbook",
    "sourcePages": [
      183,
      184
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\" style=\"list-style-type:decimal\"><li>证明以下基本事实：<ol class=\"tex-enumerate\" start=\"1\" style=\"list-style-type:decimal\"><li><p>可导的偶函数的导函数为奇函数；</p></li><li><p>可导的奇函数的导函数为偶函数；</p></li><li><p>可导的周期函数的导函数为周期函数。</p></li></ol></li><li><p>已知偶函数\\(f(x)\\)在点\\(x=0\\)处可导，求\\(f'(0)\\)。</p></li><li><p>确定\\(a\\)的值，使两条曲线\\(y=ax^2\\)与\\(y=\\ln x\\)相切。</p></li><li><p>设函数\\(f(x),g(x)\\)在点\\(x_0\\)处均可导。证明：\\(f(x)-g(x)=o(x-x_0)\\ (x\\to x_0)\\)的充分必要条件是两条曲线\\(y=f(x)\\)与\\(y=g(x)\\)在\\(x=x_0\\)时相切。</p></li><li><p>设函数\\(f(x)\\)可导，且\\(f(x)\\)无零点。证明：两条曲线\\(y=f(x)\\)和\\(y=f(x)\\sin x\\)在其交点处相切。</p></li><li><p>设\\(p(x)\\)是有\\(n\\)个实根的\\(n\\)次多项式，记它的相异根为\\(x_1,\\cdots,x_k\\)，其中根\\(x_i\\)的重数为\\(n_i\\)，\\(i=1,2,\\cdots,k\\)，\\(n_1+n_2+\\cdots+n_k=n\\)。证明：成立\\[p'(x)=p(x)\\left(\\sum_{i=1}^k\\frac{n_i}{x-x_i}\\right).\\]</p></li><li><p>设函数\\[f(x)=\\begin{cases}\\dfrac{x}{1+\\mathrm e^{1/x}},&x\\ne0,\\\\[6pt]0,&x=0,\\end{cases}\\]研究\\(f(x)\\)的可导性。</p></li><li><p>设\\(n\\)为正整数，在什么条件下，函数\\[f(x)=\\begin{cases}x^n\\sin\\dfrac1x,&x\\ne0,\\\\[4pt]0,&x=0\\end{cases}\\](1) 在\\(x=0\\)处连续；(2) 在\\(x=0\\)处可导；(3) 在\\(x=0\\)处导函数连续。</p></li><li><p>设函数\\(f(x)\\)满足函数方程\\(f(x+y)=f(x)\\cdot f(y)\\)，且已知\\(f'(0)=1\\)。证明：\\(f(x)\\)处处可导，且成立\\(f'(x)=f(x)\\)。（可与5.1.4小节的题10作比较。）</p></li><li><p>给定函数\\[f(x)=\\begin{cases}0,&x\\text{为无理数},\\\\x,&x\\text{为有理数},\\end{cases}\\qquad g(x)=\\begin{cases}0,&x\\text{为无理数},\\\\x^2,&x\\text{为有理数},\\end{cases}\\]讨论它们的连续性与可导性。</p></li><li><p>设\\(f(x)=\\begin{cases}x,&x\\text{为有理数},\\\\x^2+x,&x\\text{为无理数}.\\end{cases}\\)</p><p>(1) 证明\\(x\\ne0\\)时，\\(f\\)不连续；(2) 计算\\(f'(0)\\)。</p></li><li><p>设在原点某邻域\\(O(0)\\)上有\\(|f(x)|\\leqslant|g(x)|\\)，且\\(g(0)=g'(0)=0\\)。求\\(f'(0)\\)。</p></li></ol>",
    "idea": [
      "奇偶周期用恒等式求导；相切条件要同时比较点值和导数值，并用 o(x-x₀) 表达。"
    ],
    "techniques": [
      "tech-linear-main",
      "tech-chain-rule"
    ],
    "uses": [
      "D3.1.1"
    ],
    "links": {
      "uses": [
        "D3.1.1"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "BQ7.1",
    "kind": "bpr",
    "section": "s3.b",
    "order": 750,
    "label": "《习题课讲义》7.1.4 练习题",
    "title": "7.1.4 练习题：Rolle 与中值定理",
    "source": "《习题课讲义》物理页 p.217–219",
    "sourceBook": "workbook",
    "sourcePages": [
      217,
      218,
      219
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>用Rolle定理解决以下问题：</p><p>(1) 证明：方程\\(\\mathrm e^x=ax^2+bx+c\\)的不同实根不多于3个；</p><p>(2) 证明：方程\\(4ax^3+3bx^2+2cx=a+b+c\\)在\\((0,1)\\)内至少有一个根；</p><p>(3) 若\\(f(x)=a_nx^n+a_{n-1}x^{n-1}+\\cdots+a_1x+a_0=0\\)有\\(n+1\\)个（不同）实根，证明：\\(f(x)\\equiv0\\)；</p><p>(4) 若\\(2a^2\\le5b\\)，证明：方程\\(x^5+ax^4+bx^3+cx^2+dx+e=0\\)不可能有5个不同的实根；</p><p>(5) 证明：Legendre多项式\\(P_n(x)=\\dfrac1{2^nn!}[(x^2-1)^n]^{(n)}\\)在\\((-1,1)\\)内有\\(n\\)个不同实根；</p><p>(6) 证明：Laguerre（拉盖尔）多项式\\(L_n(x)=\\mathrm e^x(x^n\\mathrm e^{-x})^{(n)}\\)有\\(n\\)个不同正根。（这里需要用Rolle定理的一个推广，见下面的题6。）</p></li><li><p>若\\(f\\)在\\([a,b]\\)上满足在Rolle定理中的条件，且\\(f'_+(a)f'_-(b)>0\\)。证明：\\(f'(x)=0\\)在\\((a,b)\\)中至少有两个根。</p></li><li><p>设\\(f\\)在\\([a,b]\\)上连续，在\\((a,b)\\)上可微，且有\\(0<a<b\\)成立。证明：存在\\(\\xi\\in(a,b)\\)，使成立\\[f(b)-f(a)=\\ln\\frac ba\\cdot\\xi f'(\\xi).\\]</p></li><li><p>设\\(f\\)在\\([a,b]\\)上可微，证明：存在\\(\\xi\\in(a,b)\\)，使成立\\[2\\xi[f(b)-f(a)]=(b^2-a^2)f'(\\xi).\\]（若应用Cauchy中值定理，则要讨论其条件不满足的情况。）</p></li><li><p>设\\(f,g\\)在\\([a,b]\\)上连续，在\\((a,b)\\)上可微，且导函数\\(g'\\)在区间\\((a,b)\\)中无零点。证明：存在\\(\\xi\\in(a,b)\\)，使得\\[\\frac{f'(\\xi)}{g'(\\xi)}=\\frac{f(\\xi)-f(a)}{g(b)-g(\\xi)}.\\]</p></li><li><p>设\\(f\\)在\\([a,+\\infty)\\)上连续，在\\((a,+\\infty)\\)上可微，且\\(\\lim\\limits_{x\\to+\\infty}f(x)=f(a)\\)。证明：存在\\(\\xi>a\\)，使得\\(f'(\\xi)=0\\)。（Rolle定理在无限区间上的推广。）</p></li><li><p>设\\(f(x)\\)在\\([0,+\\infty)\\)上可微，且\\(0\\le f(x)\\le x/(1+x^2)\\)。证明：存在\\(\\xi>0\\)，使得\\[f'(\\xi)=\\frac{1-\\xi^2}{(1+\\xi^2)^2}.\\]</p></li><li><p>对于(1) \\(f(x)=ax^2+bx+c\\)（\\(a\\ne0\\)），(2) \\(f(x)=1/x\\)（\\(x>0\\)），计算在公式\\(f(x+\\Delta x)-f(x)=f'(x+\\theta\\Delta x)\\Delta x\\)中的\\(\\theta\\)，并求极限\\(\\lim\\limits_{\\Delta x\\to0}\\theta\\)。（这些计算是检验例题7.1.4的结论。此外(1)与第二组参考题9有关。）</p></li><li><p>证明：当\\(x\\ge0\\)时有\\(\\sqrt{x+1}-\\sqrt x=\\dfrac1{2\\sqrt{x+\\theta(x)}}\\)，其中\\(\\dfrac14\\le\\theta(x)\\le\\dfrac12\\)，且具有性质\\[\\lim_{x\\to0^+}\\theta(x)=\\frac14,\\qquad\\lim_{x\\to+\\infty}\\theta(x)=\\frac12.\\]</p></li><li><p>证明：在区间上的导函数如果单调，则一定连续。</p></li><li><p>设\\(f\\)在区间\\([a,b]\\)上可微。证明：若\\(f(a)\\)是\\(f\\)的最大值，则\\(f'_+(a)\\le0\\)；若\\(f(b)\\)是\\(f\\)的最大值，则\\(f'_-(b)\\ge0\\)。</p></li><li><p>证明：当且仅当\\(|x|\\le1/\\sqrt2\\)时，成立\\(2\\arcsin x\\equiv\\arcsin(2x\\sqrt{1-x^2})\\)。</p></li><li><p>设函数\\(f\\)在区间\\(I\\)上二阶可微，且\\(f''(x)\\equiv0\\)。问：\\(f\\)是什么函数？</p></li><li><p>证明：在有界开区间\\((a,b)\\)上无界的可微函数的导数也一定无界。</p></li><li><p>设\\(f\\)在\\((0,a)\\)上可微，\\(f(0^+)=+\\infty\\)。证明：\\(f'(x)\\)在点\\(x=0\\)的右侧无下界。</p></li><li><p>设\\(f\\)在\\([a,b]\\)上连续，在\\((a,b)\\)上可微，\\(f(a)=f(b)\\)，但\\(f\\)不是常值函数。证明：存在\\(\\xi\\in(a,b)\\)，使\\(f'(\\xi)>0\\)。</p></li><li><p>设\\(f\\)在\\([0,1]\\)上连续，在\\((0,1)\\)上二阶可微，又知连接点\\(A(0,f(0))\\)和\\(B(1,f(1))\\)的直线段与曲线\\(y=f(x)\\)交于点\\(C(c,f(c))\\)，其中\\(0<c<1\\)。证明：在\\((0,1)\\)内存在一点\\(\\xi\\)，使\\(f''(\\xi)=0\\)。</p></li><li><p>设\\(f\\)在\\([a,b]\\)上连续，在\\((a,b)\\)上可微，且\\(f'(x)\\)无零点。证明：存在\\(\\xi,\\eta\\in(a,b)\\)，使得\\[\\frac{f'(\\xi)}{f'(\\eta)}=\\frac{\\mathrm e^b-\\mathrm e^a}{b-a}\\mathrm e^{-\\eta}.\\]</p></li><li><p>设\\(f\\)在\\([0,1]\\)上连续，在\\((0,1)\\)上可微，\\(f(0)=f(1)=0,f\\left(\\frac12\\right)=1\\)。证明：</p><p>(1) 存在\\(\\eta\\in\\left(\\frac12,1\\right)\\)，使\\(f(\\eta)=\\eta\\)；</p><p>(2) 对任何实数\\(\\lambda\\)，存在\\(\\xi\\in(0,\\eta)\\)，使\\(f'(\\xi)-\\lambda(f(\\xi)-\\xi)=1\\)。</p></li><li><p>设\\(f\\)为区间\\(I\\)上的可微函数。证明：\\(f'\\)为\\(I\\)上的常值函数的充分必要条件是\\(f\\)为线性函数。</p></li></ol>",
    "idea": [
      "根个数问题反设根过多并反复 Rolle；系数和为零时构造多项式原函数使端点同值。"
    ],
    "techniques": [
      "tech-rolle",
      "tech-aux-function"
    ],
    "uses": [
      "T3.4.2"
    ],
    "links": {
      "uses": [
        "T3.4.2"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "BQ8.4",
    "kind": "bpr",
    "section": "s3.b",
    "order": 760,
    "label": "《习题课讲义》8.4.2 练习题",
    "title": "8.4.2 练习题：凸性与拐点",
    "source": "《习题课讲义》物理页 p.266–267",
    "sourceBook": "workbook",
    "sourcePages": [
      266,
      267
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>在不假定函数\\(f\\)可微的条件下，证明Jensen不等式(8.11)仍然成立。</p></li><li><p>设\\(f\\)是区间\\((a,b)\\)上的上凸函数，且\\(f(x)>0\\)，证明：函数\\(1/f\\)是区间\\((a,b)\\)上的下凸函数。又问：若在上题中将\\(f\\)的上凸条件改为下凸，则有何结论？</p><p>（本题的变形是对\\(f\\)加上一阶可微或二阶可微条件。）</p></li><li><p>设\\(f,g\\)是\\((a,b)\\)上的下凸函数，证明：\\(\\max\\{f,g\\}\\)也是\\((a,b)\\)上的下凸函数。</p></li><li><p>设\\(f\\)和\\(g\\)均为区间\\(I\\)上的单调增加非负下凸函数，证明：\\(f\\cdot g\\)为区间\\(I\\)上的下凸函数。</p></li><li><p>设\\(f\\)在区间\\(I\\)上为下凸函数，证明：\\(F(x)=\\mathrm e^{f(x)}\\)也是\\(I\\)上的下凸函数。</p></li><li><p>设\\(f\\)和\\(g\\)为\\((-\\infty,+\\infty)\\)上的下凸函数，问：复合函数\\(f\\circ g\\)是否一定是\\((-\\infty,+\\infty)\\)上的下凸函数？</p></li><li><p>设\\(f\\)为\\((-\\infty,+\\infty)\\)上的下凸函数，证明：或者\\(f\\)为单调函数，或者存在点\\(c\\)，使得\\(f\\)在\\((-\\infty,c]\\)上单调减少，而在\\([c,+\\infty)\\)上单调增加。</p></li><li><p>设\\(f\\)在\\((-\\infty,+\\infty)\\)上有界，且处处有\\(f''(x)\\geqslant0\\)，证明：\\(f\\)只能是常值函数。</p></li><li><p>设\\(f\\)在\\((a,b)\\)上\\(n\\)阶可微（\\(n>2\\)），\\(f^{(n)}(x)>0\\)。又有\\(x_0\\in(a,b)\\)，使对于\\(k=1,2,\\cdots,n-1\\)成立\\(f^{(k)}(x_0)=0\\)。证明：</p><p>(1) \\(n\\)为奇数时，\\(f\\)在\\((a,b)\\)上严格单调增加；</p><p>(2) \\(n\\)为偶数时，\\(f\\)在\\((a,b)\\)上严格下凸。</p></li><li><p>设\\(f\\)在开区间\\((c,d)\\)上为下凸函数，则\\(f\\)一定满足内闭的Lipschitz条件。（这就是说对每个有界闭区间\\([a,b]\\subset(c,d)\\)，存在\\(M>0\\)，对所有\\(x_1,x_2\\in[a,b]\\)，成立\\(|f(x_1)-f(x_2)|\\leqslant M|x_1-x_2|\\)。）</p></li><li><p>证明：\\(f\\)在开区间\\(I\\)上为下凸函数的充分必要条件是对每个\\(c\\in I\\)，存在\\(a\\)，使在区间\\(I\\)上成立不等式\\(f(x)\\geqslant a(x-c)+f(c)\\)（称\\(y=a(x-c)+f(c)\\)为<strong>支撑线</strong>）。</p></li><li><p>设\\(f\\)在\\([a,+\\infty)\\)上为凸函数，证明：\\(\\displaystyle\\lim_{x\\to+\\infty}\\frac{f(x)}x\\)一定有意义。</p></li><li><p>设\\(f\\)在\\((-\\infty,+\\infty)\\)上为凸函数，又有\\(\\displaystyle\\lim_{x\\to\\pm\\infty}\\frac{f(x)}x=0\\)，证明：\\(f\\)是常值函数。</p></li><li><p>设\\(f\\)是\\([a,b]\\)上的凸函数，如果有\\(c\\in(a,b)\\)使得\\(f(a)=f(c)=f(b)\\)，证明：\\(f(x)\\)是\\([a,b]\\)上的常值函数。</p></li><li><p>设\\(a<b<c<d\\)，证明：若\\(f\\)在\\([a,c]\\)和\\([b,d]\\)上是下凸函数，则\\(f\\)也是\\([a,d]\\)上的下凸函数。</p></li><li><p>证明：不存在三次或三次以上的奇次多项式为\\((-\\infty,+\\infty)\\)上的凸函数。</p></li><li><p>设\\(f\\)在区间\\((a,b)\\)上二阶可微，\\(f''\\)无零点，证明：对该区间内的任何两点\\(a<x_1<x_2<b\\)用Lagrange中值定理得到\\(f(x_1)-f(x_2)=f'(\\xi)(x_1-x_2)\\)时，其中的中值\\(\\xi\\in(x_1,x_2)\\)总是唯一的。</p></li><li><p>若曲线\\(y=f(x)\\)以\\((x_0,f(x_0))\\)为拐点，且存在\\(f''(x_0)\\)，证明：\\(f''(x_0)=0\\)。</p></li><li><p>问：若已知有\\(f''(x_0)=0\\)，则点\\((x_0,f(x_0))\\)是否一定是曲线\\(y=f(x)\\)的拐点？</p></li><li><p>设\\(f\\)在点\\(x_0\\)处\\(n\\)（\\(n>2\\)）阶可微，且满足条件\\(f''(x_0)=\\cdots=f^{(n-1)}(x_0)=0\\)，但\\(f^{(n)}(x_0)\\ne0\\)，请参考例题8.3.1写出点\\((x_0,f(x_0))\\)是拐点的充分必要条件并作出证明。</p></li></ol>",
    "idea": [
      "优先用割线斜率或二阶导数判断凸性；拐点还要检查两侧凸性反转。"
    ],
    "techniques": [
      "tech-three-slopes",
      "tech-convexity-second"
    ],
    "uses": [
      "T3.7.2"
    ],
    "links": {
      "uses": [
        "T3.7.2"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "BR6.I.1",
    "kind": "bref",
    "section": "s3.b",
    "order": 850,
    "label": "《习题课讲义》6.4.2 第一组参考题 1",
    "title": "把极限识别为导数",
    "source": "《习题课讲义》物理页 p.198 题 1",
    "sourceBook": "workbook",
    "sourcePages": [
      198
    ],
    "sourceFormat": "latex",
    "problem": "<p>利用导数的定义计算极限\\(\\displaystyle\\lim_{x\\to0}\\frac{(1+\\tan x)^{10}-(1-\\sin x)^{10}}{\\sin x}\\)。</p>",
    "idea": [
      "将分子两个增量分别除以 x，识别为 tanx 与 -sinx 在 0 点的差商。"
    ],
    "techniques": [
      "tech-linear-main",
      "tech-add-subtract"
    ],
    "uses": [
      "D3.1.3"
    ],
    "links": {
      "uses": [
        "D3.1.3"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "BR6.I.3",
    "kind": "bref",
    "section": "s3.b",
    "order": 860,
    "label": "《习题课讲义》6.4.2 第一组参考题 3",
    "title": "可导函数的幂指极限",
    "source": "《习题课讲义》物理页 p.198–199 题 3",
    "sourceBook": "workbook",
    "sourcePages": [
      198,
      199
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\)在点\\(a\\)处可导，\\(f(a)\\ne0\\)。计算\\(\\displaystyle\\lim_{n\\to\\infty}\\left[\\frac{f\\left(a+\\frac1n\\right)}{f(a)}\\right]^n\\)。</p>",
    "idea": [
      "取对数后用 log(1+u)~u，再把 n[f(a+1/n)-f(a)]/f(a) 识别为导数。"
    ],
    "techniques": [
      "tech-linear-main",
      "tech-equivalent"
    ],
    "uses": [
      "D3.1.3"
    ],
    "links": {
      "uses": [
        "D3.1.3"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "BR7.I.1",
    "kind": "bref",
    "section": "s3.b",
    "order": 870,
    "label": "《习题课讲义》7.3.2 第一组参考题 1",
    "title": "积分构造辅助函数证三角多项式有根",
    "source": "《习题课讲义》物理页 p.238 题 1",
    "sourceBook": "workbook",
    "sourcePages": [
      238
    ],
    "sourceFormat": "latex",
    "problem": "<p>设有\\(n\\)个实数\\(a_1,a_2,\\ldots,a_n\\)满足\\[a_1-\\frac13a_2+\\cdots+(-1)^{n-1}\\frac{a_n}{2n-1}=0,\\]证明：方程\\(a_1\\cos x+a_2\\cos3x+\\cdots+a_n\\cos(2n-1)x=0\\)在区间\\(\\left(0,\\dfrac\\pi2\\right)\\)中至少有一个根。</p>",
    "idea": [
      "构造以 aₖcos((2k-1)x) 为导数的函数，使其在 0 与 π/2 的函数值都为 0，再用 Rolle。"
    ],
    "techniques": [
      "tech-rolle",
      "tech-aux-function"
    ],
    "uses": [
      "T3.4.2"
    ],
    "links": {
      "uses": [
        "T3.4.2"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "BR8.I.1",
    "kind": "bref",
    "section": "s3.b",
    "order": 880,
    "label": "《习题课讲义》8.8.2 第一组参考题 1",
    "title": "eˣ 辅助函数控制 f+f′",
    "source": "《习题课讲义》物理页 p.291 题 1",
    "sourceBook": "workbook",
    "sourcePages": [
      291
    ],
    "sourceFormat": "latex",
    "problem": "<p>(1) 设\\(\\displaystyle\\lim_{x\\to+\\infty}[f(x)+f'(x)]=0\\)，证明：\\(\\displaystyle\\lim_{x\\to+\\infty}f(x)=0\\)；</p><p>(2) 设\\(|f(x)+f'(x)|\\leqslant1\\)，\\(f(x)\\)在\\((-\\infty,+\\infty)\\)上有界，证明：\\(|f(x)|\\leqslant1\\)。</p>",
    "idea": [
      "注意 (eˣf)′=eˣ(f+f′)。把微分关系转化为 eˣf 的增量，再用极限或有界性估计。"
    ],
    "techniques": [
      "tech-aux-function",
      "tech-monotonicity"
    ],
    "uses": [
      "T3.4.3"
    ],
    "links": {
      "uses": [
        "T3.4.3"
      ],
      "related": [],
      "problems": []
    },
    "star": true,
    "starWhy": "注意 (eˣf)′=eˣ(f+f′)。把微分关系转化为 eˣf 的增量，再用极限或有界性估计。"
  },
  {
    "id": "BR8.I.4",
    "kind": "bref",
    "section": "s3.b",
    "order": 890,
    "label": "《习题课讲义》8.8.2 第一组参考题 4",
    "title": "闭区间无极值点等价于严格单调",
    "source": "《习题课讲义》物理页 p.291 题 4",
    "sourceBook": "workbook",
    "sourcePages": [
      291
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\in C[a,b]\\)，证明：\\(f\\)在\\((a,b)\\)内没有极值点的充分必要条件是\\(f\\)在区间\\([a,b]\\)上为严格单调函数。</p>",
    "idea": [
      "若图像发生折返，介值定理产生重复值，配合内部最值或单调分段得到矛盾。"
    ],
    "techniques": [
      "tech-monotonicity",
      "tech-extreme-value"
    ],
    "uses": [
      "T3.5.1"
    ],
    "links": {
      "uses": [
        "T3.5.1"
      ],
      "related": [],
      "problems": []
    }
  }
]);
