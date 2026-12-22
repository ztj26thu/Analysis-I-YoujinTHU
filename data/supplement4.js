/* 《习题课讲义》第 4 章对应应用：LaTeX 校订稿原题与原解。 */
SF.node([
  {
    "id": "B7.2.1",
    "kind": "bex",
    "section": "s4.b",
    "order": 10,
    "label": "《习题课讲义》例题 7.2.1",
    "title": "arcsin x 的五阶 Maclaurin 公式",
    "source": "《习题课讲义》物理页 p.226–228",
    "sourceBook": "workbook",
    "sourcePages": [
      226,
      227,
      228
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算\\(f(x)=\\arcsin x\\)的Maclaurin公式直到\\(x^5\\)项。</p>",
    "idea": [
      "先对导数作二项式展开，再逐项积分；只保留影响 x⁵ 的项。"
    ],
    "techniques": [
      "tech-taylor-main",
      "tech-oO"
    ],
    "uses": [
      "T4.1.1",
      "P4.1.2"
    ],
    "links": {
      "uses": [
        "T4.1.1",
        "P4.1.2"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解1</strong>  对\\(f\\)求导，并利用二项式展开公式，就有\\[f'(x)=(1-x^2)^{-\\frac12}=1+\\frac12x^2+\\frac38x^4+o(x^5)\\quad(x\\to0).\\]根据上一小节的唯一性引理和带Peano余项的Taylor公式，可见上式就是\\(f'(x)\\)的Maclaurin公式。利用Taylor公式中的系数公式，就可以从上式右边的已知系数反过来求出\\(f'(x)\\)在\\(x=0\\)处的值和各阶导数值：\\[1=f'(0),0=f''(0),\\frac12=\\frac{f'''(0)}2,0=f^{(4)}(0),\\frac38=\\frac{f^{(5)}(0)}{4!},0=f^{(6)}(0).\\]这样就求出所需要的前6阶导数：\\[f'(0)=1,f''(0)=0,f'''(0)=1,f^{(4)}(0)=0,f^{(5)}(0)=9,f^{(6)}(0)=0.\\]再利用\\(f(0)=0\\)，就得到所要的Maclaurin公式：</p><p>\\[\\begin{aligned}\\arcsin x&=x+\\frac1{3!}x^3+\\frac9{5!}x^5+o(x^6)\\\\&=x+\\frac16x^3+\\frac3{40}x^5+o(x^6)\\quad(x\\to0).\\end{aligned}\\qquad\\square\\]<strong>注</strong>  若将以上的解法发展一步，就可以写出\\(\\arcsin x\\)的一般的Maclaurin公式，而无须求出这个函数在\\(x=0\\)处的任意阶导数值。再往前一步，我们可以提出求高阶导数的一种间接计算法。从\\(f(x)=\\arcsin x\\)的导函数出发，计算\\[\\begin{aligned}f'(x)&=(1-x^2)^{-\\frac12}\\\\&=1+\\sum_{k=1}^n\\frac{\\left(-\\frac12\\right)\\left(-\\frac32\\right)\\cdots\\left(-\\frac12-k+1\\right)}{k!}(-x^2)^k+o(x^{2k+1})\\\\&=1+\\sum_{k=1}^n\\frac{(2k-1)!!}{2^kk!}x^{2k}+o(x^{2k+1})\\quad(x\\to0),\\end{aligned}\\]就可以对任意正整数\\(k\\)得到\\(f^{(2k)}(0)=0\\)和\\[f^{(2k+1)}(0)=(2k)!\\frac{(2k-1)!!}{2^kk!}=[(2k-1)!!]^2.\\]这就是在例题6.2.3已经得到的结果。</p><p>请读者试用这种新方法计算\\(\\arctan x\\)和\\(\\ln(1+x)\\)的Maclaurin公式和它们在\\(x=0\\)处的任意阶导数值。</p><p><strong>解2</strong>  由于\\(f(x)=\\arcsin x\\)是奇函数，又有\\(f'(0)=1\\)，因此它的Maclaurin公式的形式如下：\\[\\arcsin x=x+ax^3+bx^5+o(x^6)\\quad(x\\to0).\\]这里只有两个系数\\(a\\)和\\(b\\)需要确定。利用\\(\\arcsin x\\)是\\(\\sin x\\)的反函数，又利用\\(\\sin x\\)的Maclaurin公式，就有\\[\\begin{aligned}x&=\\sin(\\arcsin x)\\\\&=\\arcsin x-\\frac16(\\arcsin x)^3+\\frac1{120}(\\arcsin x)^5+o(x^6)\\\\&=(x+ax^3+bx^5)-\\frac16(x+ax^3)^3+\\frac1{120}x^5+o(x^6)\\quad(x\\to0).\\end{aligned}\\]比较两边同次幂项的系数，就有方程\\[a-\\frac16=0,\\qquad b-\\frac16\\cdot3a+\\frac1{120}=0.\\]这样就可解出\\[a=\\frac16,\\qquad b=\\frac3{40}.\\qquad\\square\\]</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B7.2.2",
    "kind": "bex",
    "section": "s4.b",
    "order": 20,
    "label": "《习题课讲义》例题 7.2.2",
    "title": "复合根式的五阶展开",
    "source": "《习题课讲义》物理页 p.228",
    "sourceBook": "workbook",
    "sourcePages": [
      228
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算\\(f(x)=\\sqrt[3]{2-\\cos x}\\)的Maclaurin公式直到\\(x^5\\)项。</p>",
    "idea": [
      "先展开内层 cos x，再用 (1+u)^(1/3) 的展开，逐阶收集系数。"
    ],
    "techniques": [
      "tech-taylor-main",
      "tech-oO"
    ],
    "uses": [
      "T4.1.1",
      "P4.1.2"
    ],
    "links": {
      "uses": [
        "T4.1.1",
        "P4.1.2"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解1</strong>  将根式内的表达式写成\\(1+(1-\\cos x)\\)，并利用\\[1-\\cos x=\\frac{x^2}2-\\frac{x^4}{24}+o(x^5)\\quad(x\\to0),\\]就可以计算如下：\\[\\begin{aligned}f(x)&=\\sqrt[3]{1+(1-\\cos x)}\\\\&=1+\\frac{1-\\cos x}3-\\frac{(1-\\cos x)^2}9+O((1-\\cos x)^3)\\\\&=1+\\left(\\frac{x^2}6-\\frac{x^4}{72}\\right)-\\frac{x^4}{36}+o(x^5)\\\\&=1+\\frac{x^2}6-\\frac{x^4}{24}+o(x^5)\\quad(x\\to0).\\end{aligned}\\qquad\\square\\]<strong>解2</strong>  利用\\(f\\)为偶函数，因此所要求的公式的形状已可确定为\\[f(x)=1+ax^2+bx^4+o(x^5)\\quad(x\\to0).\\]为确定\\(a\\)和\\(b\\)，只要将上式代入\\[[f(x)]^3=2-\\cos x=1+\\frac{x^2}2-\\frac{x^4}{24}+o(x^5)\\quad(x\\to0),\\]就得到关于待定系数的方程\\[3a=\\frac12,\\qquad3b+3a^2=-\\frac1{24}.\\]从中解出\\[a=\\frac16,\\qquad b=-\\frac1{24}.\\qquad\\square\\]</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B7.2.3",
    "kind": "bex",
    "section": "s4.b",
    "order": 30,
    "label": "《习题课讲义》例题 7.2.3",
    "title": "log(sin x/x) 的六阶展开",
    "source": "《习题课讲义》物理页 p.228–229",
    "sourceBook": "workbook",
    "sourcePages": [
      228,
      229
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算\\(f(x)=\\ln\\dfrac{\\sin x}x\\)的Maclaurin公式直到\\(x^6\\)项。这里\\(f(x)\\)在\\(x=0\\)的值用函数在该点的极限值0来定义。</p>",
    "idea": [
      "先写 sin x/x 的主部，再复合对数展开；用 o 规则控制高次幂。"
    ],
    "techniques": [
      "tech-taylor-main",
      "tech-oO"
    ],
    "uses": [
      "T4.1.1",
      "P4.1.2"
    ],
    "links": {
      "uses": [
        "T4.1.1",
        "P4.1.2"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  从正弦函数的展开式开始，有\\[\\sin x=x-\\frac1{3!}x^3+\\frac1{5!}x^5-\\frac1{7!}x^7+o(x^8)\\quad(x\\to0),\\]就有\\[\\frac{\\sin x}x=1-\\frac1{3!}x^2+\\frac1{5!}x^4-\\frac1{7!}x^6+o(x^7)\\quad(x\\to0).\\]</p><p>记\\(y=-\\dfrac1{3!}x^2+\\dfrac1{5!}x^4-\\dfrac1{7!}x^6+o(x^7)\\)（\\(x\\to0\\)），则\\(y=O(x^2)\\)（\\(x\\to0\\)）。然后有\\[\\begin{aligned}\\ln\\frac{\\sin x}x&=\\ln(1+y)\\\\&=y-\\frac12y^2+\\frac13y^3+O(y^4)\\\\&=\\left(-\\frac1{3!}x^2+\\frac1{5!}x^4-\\frac1{7!}x^6\\right)-\\frac12\\left(\\frac1{36}x^4-\\frac2{3!5!}x^6\\right)+\\frac13\\left(-\\frac1{216}x^6\\right)+o(x^7)\\\\&=-\\frac16x^2-\\frac1{180}x^4-\\frac1{2835}x^6+o(x^7)\\quad(x\\to0).\\end{aligned}\\qquad\\square\\]</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "复合 Taylor 展开与 o 余项控制的典型代表，必须逐阶收集而不能机械代入。"
  },
  {
    "id": "B7.2.5",
    "kind": "bex",
    "section": "s4.b",
    "order": 40,
    "label": "《习题课讲义》例题 7.2.5",
    "title": "由二阶导数极限反求 Taylor 系数",
    "source": "《习题课讲义》物理页 p.230–231",
    "sourceBook": "workbook",
    "sourcePages": [
      230,
      231
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\)在\\((0,+\\infty)\\)上二阶可微，且已知\\[M_0=\\sup\\{|f(x)|\\mid x\\in(0,+\\infty)\\}\\quad\\text{和}\\quad M_2=\\sup\\{|f''(x)|\\mid x\\in(0,+\\infty)\\}\\]为有限数。证明\\(M_1=\\sup\\{|f'(x)|\\mid x\\in(0,+\\infty)\\}\\)也是有限数，并满足不等式\\[M_1\\le2\\sqrt{M_0M_2}.\\]</p>",
    "idea": [
      "把二阶导数条件与二阶 Taylor 主部对照，利用唯一性读出系数。"
    ],
    "techniques": [
      "tech-taylor-main",
      "tech-oO"
    ],
    "uses": [
      "T4.1.1",
      "P4.1.2"
    ],
    "links": {
      "uses": [
        "T4.1.1",
        "P4.1.2"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>证</strong>  写出\\[f(x+t)=f(x)+f'(x)t+\\frac{f''(\\xi)}2t^2,\\]其中\\(x,t>0,\\xi\\in(x,x+t)\\)。由此有估计\\[|tf'(x)|\\le\\left|f(x+t)-f(x)-\\frac{t^2}2f''(\\xi)\\right|\\le2M_0+\\frac{t^2}2M_2.\\]这样就得到\\[|f'(x)|\\le\\frac{2M_0}t+\\frac t2M_2.\\]这对每个\\(x\\in(0,+\\infty)\\)成立。取上确界，就有\\[M_1\\le\\frac{2M_0}t+\\frac t2M_2.\\tag{7.24}\\]因此\\(M_1\\)为有限数。由于这对每个\\(t>0\\)成立，为了得到最好的估计，可以取\\(t=2\\sqrt{M_0/M_2}\\)，使右边的和达到最小，即有\\[M_1\\le2\\sqrt{M_0M_2}.\\qquad\\square\\]<strong>注</strong>  本题有许多推广和研究，例如见本章的第一组参考题17、第二组参考题15等。比较详细的资料见[30]。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B7.2.6",
    "kind": "bex",
    "section": "s4.b",
    "order": 50,
    "label": "《习题课讲义》例题 7.2.6",
    "title": "二阶导数中值等式",
    "source": "《习题课讲义》物理页 p.231",
    "sourceBook": "workbook",
    "sourcePages": [
      231
    ],
    "sourceFormat": "latex",
    "problem": "<p>设\\(f\\)在\\([a,b]\\)上二阶可微。证明：存在\\(\\xi\\in(a,b)\\)，使得\\[f(a)-2f\\left(\\frac{a+b}2\\right)+f(b)=\\frac14(b-a)^2f''(\\xi).\\]</p>",
    "idea": [
      "在合适点展开并消去低阶项，把目标转化为二阶导数的中值等式。"
    ],
    "techniques": [
      "tech-taylor-main",
      "tech-oO"
    ],
    "uses": [
      "T4.1.1",
      "P4.1.2"
    ],
    "links": {
      "uses": [
        "T4.1.1",
        "P4.1.2"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>证</strong>  写出\\(f(a),f(b)\\)在点\\(\\dfrac{a+b}2\\)的Taylor展开式：\\[f(a)=f\\left(\\frac{a+b}2\\right)+f'\\left(\\frac{a+b}2\\right)\\left(\\frac{a-b}2\\right)+\\frac12f''(\\eta_1)\\left(\\frac{b-a}2\\right)^2,\\]\\[f(b)=f\\left(\\frac{a+b}2\\right)+f'\\left(\\frac{a+b}2\\right)\\left(\\frac{b-a}2\\right)+\\frac12f''(\\eta_2)\\left(\\frac{b-a}2\\right)^2,\\]然后将两式相加，就有\\[f(a)-2f\\left(\\frac{a+b}2\\right)+f(b)=\\frac18(b-a)^2[f''(\\eta_1)+f''(\\eta_2)].\\]对\\(f''\\)用Darboux定理（命题7.1.6），即有\\(\\xi\\in(a,b)\\)，使得\\[f''(\\xi)=\\frac12[f''(\\eta_1)+f''(\\eta_2)].\\qquad\\square\\]<strong>注</strong>  本题的证明方法很多，除了用Taylor公式为主要工具的上述证明外，这里再简述两种证明方法。</p><ol class=\"tex-enumerate\" start=\"1\"><li><p>令\\(\\lambda=\\dfrac{f(a)+f(b)-2f\\left(\\dfrac{a+b}2\\right)}{\\dfrac{(b-a)^2}4}\\)，构造辅助函数\\[F(t)=f(t)+f(a)-2f\\left(\\frac{t+a}2\\right)-\\lambda\\frac{(t-a)^2}4,\\]以下与例题7.1.3相同。</p></li><li><p>作辅助函数\\[\\varphi(x)=f\\left(x+\\frac{b-a}2\\right)-f(x),\\]然后考虑差\\(\\varphi\\left(\\dfrac{a+b}2\\right)-\\varphi(a)\\)。</p></li></ol>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "Taylor 展开消去低阶项并得到中值等式，能直接迁移到插值误差证明。"
  },
  {
    "id": "B7.2.7",
    "kind": "bex",
    "section": "s4.b",
    "order": 60,
    "label": "《习题课讲义》例题 7.2.7",
    "title": "sec x 的 Maclaurin 展开",
    "source": "《习题课讲义》物理页 p.232–234",
    "sourceBook": "workbook",
    "sourcePages": [
      232,
      233,
      234
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算\\(\\sec x\\)的Maclaurin展开式。</p>",
    "idea": [
      "由 cos x 的展开求倒数，按目标阶数作幂级数形式除法。"
    ],
    "techniques": [
      "tech-taylor-main",
      "tech-oO"
    ],
    "uses": [
      "T4.1.1",
      "P4.1.2"
    ],
    "links": {
      "uses": [
        "T4.1.1",
        "P4.1.2"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  由于\\(\\sec x\\)是偶函数，可以假定有\\[\\sec x=c_0+c_2x^2+c_4x^4+\\cdots+c_{2n}x^{2n}+o(x^{2n+1})\\quad(x\\to0).\\]现在令\\[c_{2n}=(-1)^n\\frac{E_{2n}}{(2n)!},\\quad n\\in\\mathbf N_+,\\]写出\\[\\sec x=E_0-\\frac{E_2}{2!}x^2+\\frac{E_4}{4!}x^4+\\cdots+(-1)^n\\frac{E_{2n}}{(2n)!}x^{2n}+o(x^{2n+1})\\quad(x\\to0).\\tag{7.25}\\]将公式(7.25)和\\(\\cos x\\)的Maclaurin公式一起代入恒等式\\(\\cos x\\sec x\\equiv1\\)中，就可以得到确定数列\\(\\{E_{2n}\\}\\)的递推公式：\\[\\begin{gathered}E_0=1,\\quad E_2+E_0=1,\\quad E_4+\\frac{4!}{2!2!}E_2+E_0=0,\\\\\\vdots\\\\E_{2n}+\\binom{2n}2E_{2n-2}+\\binom{2n}4E_{2n-4}+\\cdots+E_0=0.\\end{gathered}\\]从而可以得出\\[E_2=-1,E_4=5,E_6=-61,E_8=1\\,385,E_{10}=-50\\,521,\\ldots.\\]例如，这样就可以写出直到前6项系数的公式：\\[\\sec x=1+\\frac{x^2}2+\\frac5{24}x^4+\\frac{61}{720}x^6+\\frac{277}{8064}x^8+\\frac{50\\,521}{3\\,628\\,800}x^{10}+o(x^{11})\\quad(x\\to0).\\]称\\(E_{2n}\\)为<strong>Euler数</strong>。当\\(n\\)为偶数时，\\(E_{2n}\\)为正奇数，且除\\(E_0\\)外，其个位数字都是5；当\\(n\\)为奇数时，\\(E_{2n}\\)为负奇数，其个位数字都是1。\\(\\square\\)</p><p><strong>注1</strong>  又有\\[\\operatorname{sech}x=\\frac2{\\mathrm e^x+\\mathrm e^{-x}}=E_0+\\frac{E_2}{2!}x^2+\\cdots+\\frac{E_{2n}}{(2n)!}x^{2n}+o(x^{2n+1})\\quad(x\\to0),\\]其中的函数\\(\\operatorname{sech}x\\)称为双曲正割。</p><p><strong>注2</strong>  令\\(E_{2n}=(-1)^n\\overline E_n\\)，也有将\\(\\overline E_n\\)称为Euler数的。</p><p>Bernoulli数是Jacob Bernoulli研究前\\(n\\)个正整数的\\(p\\)次方幂之和\\[1^p+2^p+3^p+\\cdots+n^p\\]</p><p>的计算公式时得到的（其原文的中译文见[35]的299—302页）。对于\\(p=1,2,3\\)的公式，学生在中学里都已经知道。Jacob Bernoulli的目的是要对一切正整数\\(p\\)求出一般的计算公式。他发现\\[\\begin{aligned}1^p+2^p+\\cdots+n^p={}&\\frac1{p+1}n^{p+1}+\\frac12n^p+\\frac p2An^{p-1}+\\frac{p(p-1)(p-2)}{4!}Bn^{p-3}\\\\&+\\frac{p(p-1)(p-2)(p-3)(p-4)}{6!}Cn^{p-5}+\\cdots,\\end{aligned}\\]其中右边的项直写到\\(n\\)或\\(n^2\\)项为止。公式中出现的常数\\[A=\\frac16,\\quad B=-\\frac1{30},\\quad C=\\frac1{42},\\ldots\\]就是<strong>Bernoulli数</strong>。</p><p>以下采用目前的标准方法来引入Bernoulli数。考虑计算函数\\[f(x)=\\begin{cases}\\dfrac x{\\mathrm e^x-1},&x\\ne0,\\\\1,&x=0\\end{cases}\\]的Maclaurin展开式。令\\[f(x)=B_0+\\frac{B_1}{1!}x+\\frac{B_2}{2!}x^2+\\cdots+\\frac{B_n}{n!}x^n+o(x^n)\\quad(x\\to0),\\]并将它代入恒等式\\[f(x)\\cdot\\frac{\\mathrm e^x-1}x=f(x)\\left[1+\\frac x{2!}+\\frac{x^2}{3!}+\\cdots+\\frac{x^n}{(n+1)!}+o(x^n)\\right]\\equiv1\\]中，就可以得到确定数列\\(\\{B_n\\}\\)的递推公式：\\[\\begin{gathered}B_0=1,\\quad\\frac1{2!}B_0+B_1=0,\\quad\\frac1{3!}B_0+\\frac1{2!1!}B_1+\\frac1{2!}B_2=0,\\\\\\vdots\\\\\\binom n0B_0+\\binom n1B_1+\\binom n2B_2+\\cdots+\\binom n{n-1}B_{n-1}=0.\\end{gathered}\\]从而可以得出\\[\\begin{gathered}B_1=-\\frac12,B_2=\\frac16,B_4=-\\frac1{30},B_6=\\frac1{42},B_8=-\\frac1{30},\\\\B_{10}=\\frac5{66},B_{12}=-\\frac{691}{2730},B_{14}=\\frac76,\\ldots,\\end{gathered}\\]当\\(n\\)为大于1的奇数时\\(B_n=0\\)。</p><p><strong>注</strong>  令\\(B_{2n}=(-1)^{n-1}\\overline B_n\\)（\\(n\\ge1\\)），也有称\\(\\overline B_n\\)为Bernoulli数的。注意所有\\(\\overline B_n>0\\)。</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B7.2.8",
    "kind": "bex",
    "section": "s4.b",
    "order": 70,
    "label": "《习题课讲义》例题 7.2.8",
    "title": "x cot x 的 Maclaurin 展开",
    "source": "《习题课讲义》物理页 p.234",
    "sourceBook": "workbook",
    "sourcePages": [
      234
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算\\(x\\cot x\\)的Maclaurin展开式，在\\(x=0\\)处的函数值补充定义为1。</p>",
    "idea": [
      "利用 Bernoulli 数生成函数，把三角恒等式转成展开式。"
    ],
    "techniques": [
      "tech-taylor-main",
      "tech-oO"
    ],
    "uses": [
      "T4.1.1",
      "P4.1.2"
    ],
    "links": {
      "uses": [
        "T4.1.1",
        "P4.1.2"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  以下运算越出了实数的范围，还用到了Euler公式\\(\\mathrm e^{\\mathrm ix}=\\cos x+\\mathrm i\\sin x\\)，其合理性将在复变函数论中得到解释。\\[\\begin{aligned}x\\cot x&=x\\cdot\\frac{\\cos x}{\\sin x}=\\mathrm ix\\cdot\\frac{\\mathrm e^{\\mathrm ix}+\\mathrm e^{-\\mathrm ix}}{\\mathrm e^{\\mathrm ix}-\\mathrm e^{-\\mathrm ix}}=\\mathrm ix+\\frac{2\\mathrm ix}{\\mathrm e^{2\\mathrm ix}-1}\\\\&=\\mathrm ix+B_0+\\frac{B_1}{1!}2\\mathrm ix+\\frac{B_2}{2!}(2\\mathrm ix)^2+\\cdots+\\frac{B_{2n}}{(2n)!}(2\\mathrm ix)^{2n}+o(x^{2n})\\\\&=\\operatorname{Re}\\left[\\mathrm ix+B_0+\\frac{B_1}{1!}2\\mathrm ix+\\frac{B_2}{2!}(2\\mathrm ix)^2+\\cdots+\\frac{B_{2n}}{(2n)!}(2\\mathrm ix)^{2n}+o(x^{2n})\\right]\\\\&=1-\\frac{\\overline B_12^2}{2!}x^2-\\frac{\\overline B_22^4}{4!}x^4+\\cdots-\\frac{\\overline B_n2^{2n}}{(2n)!}x^{2n}+o(x^{2n+1})\\quad(x\\to0).\\end{aligned}\\]写出其前5项的系数，即有\\[x\\cot x=1-\\frac13x^2-\\frac1{45}x^4-\\frac2{945}x^6-\\frac1{4725}x^8+o(x^9)\\quad(x\\to0).\\qquad\\square\\]</p>",
    "solutionSrc": "textbook"
  },
  {
    "id": "B7.2.9",
    "kind": "bex",
    "section": "s4.b",
    "order": 80,
    "label": "《习题课讲义》例题 7.2.9",
    "title": "tan x 的 Maclaurin 展开",
    "source": "《习题课讲义》物理页 p.234–235",
    "sourceBook": "workbook",
    "sourcePages": [
      234,
      235
    ],
    "sourceFormat": "latex",
    "problem": "<p>计算函数\\(\\tan x\\)的Maclaurin展开式。</p>",
    "idea": [
      "由 cot x−2cot2x=tan x 复用 x cot x 的展开，避免重复求高阶导数。"
    ],
    "techniques": [
      "tech-taylor-main",
      "tech-oO"
    ],
    "uses": [
      "T4.1.1",
      "P4.1.2"
    ],
    "links": {
      "uses": [
        "T4.1.1",
        "P4.1.2"
      ],
      "related": [],
      "problems": []
    },
    "solution": "<p><strong>解</strong>  利用恒等式\\(\\tan x=\\cot x-2\\cot2x\\)，当\\(x=0\\)时将右边取其极限0。这样就有\\[\\begin{aligned}\\tan x&=\\frac{x\\cot x-2x\\cot2x}x\\\\&=\\frac{\\overline B_1(2^2-1)2^2}{2!}x+\\frac{\\overline B_2(2^4-1)2^4}{4!}x^3+\\cdots\\\\&\\quad+\\frac{\\overline B_n(2^{2n}-1)2^{2n}}{(2n)!}x^{2n-1}+o(x^{2n})\\quad(x\\to0).\\end{aligned}\\]写出其前5项的系数，即有\\[\\tan x=x+\\frac13x^3+\\frac2{15}x^5+\\frac{17}{315}x^7+\\frac{62}{2835}x^9+o(x^{10})\\quad(x\\to0).\\qquad\\square\\]</p>",
    "solutionSrc": "textbook",
    "star": true,
    "starWhy": "复用 x cot x 展开并通过三角恒等式得到 tan x，突出生成函数与恒等变形。"
  }
]);
