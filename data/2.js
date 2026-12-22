/* 教材第 2 章：LaTeX 结构化正文；人工原页校订见独立覆盖层。 */
SF.node([
  {
    "id": "D2.1.1",
    "kind": "def",
    "section": "s2.1",
    "order": 10,
    "label": "定义 2.1.1",
    "title": "映射、定义域、目标域与值域",
    "source": "讲义 p.39",
    "sourcePages": [
      49
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-bijection"
    ],
    "links": {
      "prereq": [],
      "related": [
        "D2.1.2"
      ],
      "problems": [
        "E2.1.1",
        "E2.1.2",
        "E2.1.3"
      ]
    },
    "body": "<p>给定集合\\(X, Y ,\\) 若存在某一对应规则\\(f,\\) 使得对于\\(X\\) 中的每一个元素\\(x,\\) 都能在\\(Y\\) 中</p><p>唯一确定一个元素\\(y (\\)记为\\(f(x))\\) 与之对应, 则称\\(f\\) 是一个从\\(X\\) 到\\(Y\\) 的映射, 记作\\[f : X \\to Y,x \\mapsto y = f(x).\\]此时, 称\\(X\\) 为\\(f\\) 的定义域\\(, Y\\) 为\\(f\\) 的目标域(或陪域), 而称集合</p><p>\\(f(X) = \\{y \\in Y | \\exists x \\in X\\) 使得\\(y = f(x)\\}\\)为\\(f\\) 的值域. 两个映射\\(f, g: X \\to Y\\) 称为相等, 记为\\(f = g,\\) 当且仅当对任意\\(x \\in X,\\) 均有\\(f(x) =\\)\\[g(x).\\]</p>"
  },
  {
    "id": "E2.1.1",
    "kind": "ex",
    "section": "s2.1",
    "order": 100,
    "label": "例 2.1.1",
    "title": "设 X = N 为自然数集, Y = Z 为整数集. 定义映射 ",
    "source": "讲义 p.39–40",
    "sourcePages": [
      49,
      50
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-bijection"
    ],
    "links": {
      "uses": [
        "D2.1.4"
      ],
      "related": [
        "E2.1.1",
        "E2.1.2",
        "E2.1.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(X = \\mathbb{N}\\) 为自然数集\\(, Y = \\mathbb{Z}\\) 为整数集. 定义映射\\(f : X \\to Y\\) 使得</p><p>\\[n \\mapsto f(n) = 3n -5,\\forall n \\in X.\\]则\\(f\\) 的值域为\\(f(X) = \\{3n -5 | n \\in \\mathbb{N}\\}.\\)</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D2.1.4"
    ]
  },
  {
    "id": "E2.1.2",
    "kind": "ex",
    "section": "s2.1",
    "order": 110,
    "label": "例 2.1.2",
    "title": "记实数集 R 与其自身的直积 R × R 为 R2 . 对某一固",
    "source": "讲义 p.40",
    "sourcePages": [
      50
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-bijection"
    ],
    "links": {
      "uses": [
        "D2.1.4"
      ],
      "related": [
        "E2.1.1",
        "E2.1.2",
        "E2.1.3"
      ],
      "problems": []
    },
    "problem": "<p>记实数集\\(\\mathbb{R}\\) 与其自身的直积\\(\\mathbb{R} \\times \\mathbb{R}\\) 为\\(\\mathbb{R}^{2}.\\) 对某一固定的实数\\(v,\\) 定义映射\\(f : \\mathbb{R}^{2} \\to \\mathbb{R}^{2}\\)</p><p>使得\\[(x, t) \\mapsto f(x, t) = (x', t') := (x -vt, t).\\]这一映射给出了从惯性坐标系\\((x, t)\\) 到另一惯性坐标系\\((x', t')\\) 的伽利略变换.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D2.1.4"
    ]
  },
  {
    "id": "D2.1.2",
    "kind": "def",
    "section": "s2.1",
    "order": 20,
    "label": "定义 2.1.2",
    "title": "单射、满射与双射",
    "source": "讲义 p.40",
    "sourcePages": [
      50
    ],
    "sourceFormat": "checked",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-bijection"
    ],
    "links": {
      "prereq": [
        "D2.1.1"
      ],
      "related": [
        "D2.1.3"
      ],
      "problems": [
        "E2.1.1",
        "E2.1.2",
        "E2.1.3"
      ]
    },
    "body": "<p>给定映射\\(f:X\\to Y\\).</p><p>i) 称\\(f\\)为单射, 若对任意\\(x_1,x_2\\in X\\), 当\\(x_1\\ne x_2\\)时必有\\(f(x_1)\\ne f(x_2)\\).</p><p>ii) 称\\(f\\)为满射, 若对任意\\(y\\in Y\\), 存在\\(x\\in X\\)使得\\(y=f(x)\\), 即\\(f(X)=Y\\).</p><p>iii) 称\\(f\\)为双射(或一一映射、一一对应), 若\\(f\\)既是单射又是满射.</p>"
  },
  {
    "id": "D2.1.3",
    "kind": "def",
    "section": "s2.1",
    "order": 30,
    "label": "定义 2.1.3",
    "title": "单射的逆映射",
    "source": "讲义 p.40",
    "sourcePages": [
      50
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-bijection"
    ],
    "links": {
      "prereq": [
        "D2.1.2"
      ],
      "related": [
        "D2.1.4"
      ],
      "problems": [
        "E2.1.1",
        "E2.1.2",
        "E2.1.3"
      ]
    },
    "body": "<p>设\\(f : X \\to Y\\) 为一单射, 则可定义映射\\(g: f(X) \\to X\\) 使得</p><p>\\[f(g(y)) = y,\\forall y \\in f(X).\\]称\\(g\\) 为\\(f\\) 的逆映射, 记作\\(f^{-1}.\\)</p>"
  },
  {
    "id": "D2.1.4",
    "kind": "def",
    "section": "s2.1",
    "order": 40,
    "label": "定义 2.1.4",
    "title": "复合映射",
    "source": "讲义 p.40",
    "sourcePages": [
      50
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-bijection"
    ],
    "links": {
      "prereq": [
        "D2.1.3"
      ],
      "related": [],
      "problems": [
        "E2.1.1",
        "E2.1.2",
        "E2.1.3"
      ]
    },
    "body": "<p>设有映射\\(f : X \\to Y\\) 以及\\(g: Y \\to Z,\\) 定义映射</p><p>\\[h : X \\to Z,x \\mapsto g \\circ f(x) := g(f(x)),\\forall x \\in X.\\]称\\(h\\) 为映射\\(f\\) 与\\(g\\) 的复合映射, 记作\\(h = g \\circ f.\\)</p>"
  },
  {
    "id": "E2.1.3",
    "kind": "ex",
    "section": "s2.1",
    "order": 120,
    "label": "例 2.1.3",
    "title": "设 f 为例 2.1.2 中给出的映射, 而映射 g 定义为",
    "source": "讲义 p.40",
    "sourcePages": [
      50
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-bijection"
    ],
    "links": {
      "uses": [
        "D2.1.4"
      ],
      "related": [
        "E2.1.1",
        "E2.1.2",
        "E2.1.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(f\\) 为例2.1.2 中给出的映射, 而映射\\(g\\) 定义为</p><p>\\[g: \\mathbb{R}^{2} \\to \\mathbb{R},(x, t) \\mapsto g(x, t) =\\sqrt {x^{2} + t^{2}}.\\]则我们有复合映射\\[g \\circ f : \\mathbb{R}^{2} \\to \\mathbb{R},(x, t) \\mapsto g \\circ f(x, t) =\\sqrt {(x -vt)^{2} + t^{2}}.\\]</p><p>若\\(f : X \\to Y\\) 为双射, 则其逆映射\\(f^{-1}\\) 满足\\[f \\circ f^{-1} = id_{Y} ,f^{-1} \\circ f = id_{X},\\]其中\\(id_{X}\\) 与\\(id_{Y}\\) 为\\(X\\) 与\\(Y\\) 上的恒同映射.</p><p>对于一般的映射\\(f : X \\to Y\\) 与子集\\(D \\subset Y ,\\) 我们记\\[f^{-1}(D) = \\{x \\in X | f(x) \\in D\\},\\]称其为\\(D\\) 在\\(f\\) 下的原像.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D2.1.4"
    ]
  },
  {
    "id": "D2.2.1",
    "kind": "def",
    "section": "s2.2",
    "order": 10,
    "label": "定义 2.2.1",
    "title": "集合等势",
    "source": "讲义 p.41",
    "sourcePages": [
      51
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-countable"
    ],
    "links": {
      "prereq": [],
      "related": [
        "D2.2.2"
      ],
      "problems": [
        "E2.2.1",
        "E2.2.2",
        "E2.2.3",
        "E2.2.4"
      ]
    },
    "body": "<p>给定集合\\(A\\) 和\\(B.\\) 若存在一个从\\(A\\) 到\\(B\\) 的双射\\(f : A \\to B,\\) 则称\\(A\\) 与\\(B\\) 等势, 记作</p><p>\\[A \\sim B.\\]</p><p>上述集合间的等势关系\\(“\\sim ”\\) 是一个等价关系, 即它满足以下三条性质:i) 自反性: 任一集合\\(A\\) 均与自身等势, 即\\(A \\sim A.\\)ii) 对称性: 若集合\\(A\\) 与集合\\(B\\) 等势, 即\\(A \\sim B,\\) 则必有\\(B \\sim A.\\)iii) 传递性: 若集合\\(A, B, C\\) 满足条件\\(A \\sim B, B \\sim C,\\) 则\\(A \\sim C.\\)因此, 我们可以根据该等价关系对集合进行分类, 每一个集合属于唯一的一个等价类.</p>"
  },
  {
    "id": "D2.2.2",
    "kind": "def",
    "section": "s2.2",
    "order": 20,
    "label": "定义 2.2.2",
    "title": "基数及其大小",
    "source": "讲义 p.41",
    "sourcePages": [
      51
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-countable"
    ],
    "links": {
      "prereq": [
        "D2.2.1"
      ],
      "related": [
        "D2.2.3"
      ],
      "problems": [
        "E2.2.1",
        "E2.2.2",
        "E2.2.3",
        "E2.2.4"
      ]
    },
    "body": "<p>一个集合\\(X\\) 所属的等势等价类, 称为\\(X\\) 的势或基数(cardinality) , 记作\\(card(X)(\\)或</p><p>\\(cardX\\)、\\(|X|).\\) 若集合\\(X\\) 与集合\\(Y\\) 的某一子集等势, 则称\\(X\\) 的基数不大于\\(Y\\) 的基数, 记为\\(card(X) \\leqslant\\)\\(card(Y ).\\) 进一步, 若\\(card(X) \\leqslant card(Y )\\) 且\\(card(X) = card(Y ),\\) 则称\\(X\\) 的基数小于\\(Y\\) 的基数, 记作\\(card(X) < card(Y ).\\)</p>"
  },
  {
    "id": "E2.2.1",
    "kind": "ex",
    "section": "s2.2",
    "order": 100,
    "label": "例 2.2.1",
    "title": "设 X = N, Y = {2n | n ∈ N}, 则 X ∼",
    "source": "讲义 p.41",
    "sourcePages": [
      51
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-countable"
    ],
    "links": {
      "uses": [
        "L2.2.7"
      ],
      "related": [
        "E2.2.1",
        "E2.2.2",
        "E2.2.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(X = \\mathbb{N}, Y = \\{2n | n \\in \\mathbb{N}\\},\\) 则\\(X \\sim Y .\\) 此结论可由如下双射得出:</p><p>\\[f : X \\to Y,n \\mapsto f(n) := 2n.\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "L2.2.7"
    ],
    "star": true,
    "starWhy": "用显式双射 n↦2n 展示“无限集可与真子集等势”，是构造等势证明的最小模型。"
  },
  {
    "id": "E2.2.2",
    "kind": "ex",
    "section": "s2.2",
    "order": 110,
    "label": "例 2.2.2",
    "title": "设 X = (−1, 1), Y = R, 则 X ∼ Y . ",
    "source": "讲义 p.41",
    "sourcePages": [
      51
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-countable"
    ],
    "links": {
      "uses": [
        "L2.2.7"
      ],
      "related": [
        "E2.2.1",
        "E2.2.2",
        "E2.2.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(X = (-1, 1), Y = \\mathbb{R},\\) 则\\(X \\sim Y .\\) 此结论可由如下双射得出:</p><p>\\[f : X \\to Y,x \\mapsto f(x) :=\\frac{x}{1 -|x|}.\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "L2.2.7"
    ]
  },
  {
    "id": "D2.2.3",
    "kind": "def",
    "section": "s2.2",
    "order": 30,
    "label": "定义 2.2.3",
    "title": "有限集与可数集",
    "source": "讲义 p.41",
    "sourcePages": [
      51
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-countable"
    ],
    "links": {
      "prereq": [
        "D2.2.2"
      ],
      "related": [
        "T2.2.1"
      ],
      "problems": [
        "E2.2.1",
        "E2.2.2",
        "E2.2.3",
        "E2.2.4"
      ]
    },
    "body": "<p>对于集合\\(X,\\) 若存在\\(n \\in \\mathbb{N}\\) 使得\\(X \\sim \\{1, 2, \\cdots , n\\},\\) 则称\\(X\\) 为有限集; 若\\(X \\sim \\mathbb{N},\\) 则称</p><p>\\(X\\) 为无限可数集, 简称可数集.</p><p>由以上例子可知, 一个集合可以与其真子集等势, 这是无穷集合的典型特征, 有限集绝不具备此性质.</p><p>对于可数集, 我们有以下定理.</p>"
  },
  {
    "id": "T2.2.1",
    "kind": "thm",
    "section": "s2.2",
    "order": 40,
    "label": "定理 2.2.1",
    "title": "可数集的子集、直积与并集",
    "source": "讲义 p.41–42",
    "sourcePages": [
      51,
      52
    ],
    "sourceFormat": "latex",
    "idea": [
      "无限子集按元素首次出现的位置重新编号；直积用对角线枚举；可数个可数集先排成无限方阵，再按对角线读取，重复元素只取第一次。"
    ],
    "techniques": [
      "tech-countable"
    ],
    "links": {
      "prereq": [
        "D2.2.3"
      ],
      "related": [
        "C2.2.2"
      ],
      "problems": [
        "E2.2.1",
        "E2.2.2",
        "E2.2.3",
        "E2.2.4"
      ]
    },
    "body": "<p>可数集的任意无限子集仍是可数集; 有限个可数集的直积是可数集; 有限个或可数个可</p><p>数集的并集也是可数集.</p>",
    "proof": "<p>设 A 为可数集 B 的无限子集，取双射 b:N→B。按 n 的先后顺序，只保留属于 A 的 b(n)，依次重新编号，即得 N 到 A 的双射，故 A 可数。</p><p>对有限直积，只需证 N×N 可数，再作归纳。按 (1,1),(2,1),(1,2),(3,1),(2,2),(1,3),… 的对角线顺序枚举 N×N；若 A₁,…,A_m 分别与 N 的某个子集等势，则 A₁×…×A_m 与 N^m 的某个子集等势，而后者可由上述结果归纳得到可数性。</p><p>设 A_i（i 属于有限或可数指标集 I）均可数。把每个 A_i 的元素枚举为 a_{i1},a_{i2},…，将 (i,j) 对应 a_{ij}。这些 (i,j) 构成可数集；按对角线顺序读取并删去重复元素，就得到并集的枚举。因此该并集至多可数；若为无限集，则可数。</p>",
    "proofSrc": "own"
  },
  {
    "id": "C2.2.2",
    "kind": "cor",
    "section": "s2.2",
    "order": 50,
    "label": "推论 2.2.2",
    "title": "有理数集可数",
    "source": "讲义 p.42",
    "sourcePages": [
      52
    ],
    "sourceFormat": "latex",
    "idea": [
      "先核对假设与结论，再观察证明中使用了哪一条前置原理；书写时把存在性、任意性和局部范围分别交代清楚。"
    ],
    "techniques": [
      "tech-countable"
    ],
    "links": {
      "prereq": [
        "T2.2.1"
      ],
      "related": [
        "T2.2.3"
      ],
      "problems": [
        "E2.2.1",
        "E2.2.2",
        "E2.2.3",
        "E2.2.4"
      ]
    },
    "body": "<p>全体有理数构成的集合\\(\\mathbb{Q}\\) 是可数集.</p><p>该推论成立, 是因为\\(\\mathbb{Q}\\) 可视为\\(\\mathbb{Z} \\times \\mathbb{Z}\\) 的一个无限子集. 下面, 我们来看实数集\\(\\mathbb{R}\\) 的基数性质.</p>",
    "proof": "<p>映射 (p,q)↦p/q（q≠0）把 Z×(Z\\{0}) 映到 Q。定义域是可数集，故其像至多可数。又 Q 含有 N，因而是无限集，所以 Q 是可数集。</p>",
    "proofSrc": "own"
  },
  {
    "id": "T2.2.3",
    "kind": "thm",
    "section": "s2.2",
    "order": 60,
    "label": "定理 2.2.3",
    "title": "实数集不可数",
    "source": "讲义 p.42",
    "sourcePages": [
      52
    ],
    "sourceFormat": "checked",
    "idea": [
      "反设 [0,1] 可被枚举。第 n 步选择一个非退化闭子区间避开 aₙ，并保持区间嵌套。公共点属于 [0,1] 却不等于任何 aₙ，矛盾。这里不需要区间长度趋零。"
    ],
    "techniques": [
      "tech-nested",
      "tech-contradiction"
    ],
    "links": {
      "prereq": [
        "C2.2.2"
      ],
      "related": [
        "T2.2.4"
      ],
      "problems": [
        "E2.2.1",
        "E2.2.2",
        "E2.2.3",
        "E2.2.4"
      ]
    },
    "body": "<p>定理\\(2.2.3. card(\\mathbb{N}) < card(\\mathbb{R}).\\)</p>",
    "proof": "<p>由于\\(\\mathbb N\\subset\\mathbb R\\), 故\\(card(\\mathbb N)\\leqslant card(\\mathbb R)\\). 因此, 只需证明\\(card(\\mathbb N)\\ne card(\\mathbb R)\\). 我们用反证法. 假设\\(\\mathbb R\\)可数, 则其子集\\([0,1]\\)也可数, 于是存在双射\\(f:\\mathbb N\\to[0,1]\\). 记\\(a_n=f(n)\\), 其中\\(n\\geqslant1\\). 取\\([0,1]\\)中的闭子区间\\(I_1=[\\alpha_1,\\beta_1]\\)使得\\(\\alpha_1\\ne\\beta_1\\)且\\(a_1\\notin I_1\\). 再取\\(I_1\\)的闭子区间\\(I_2=[\\alpha_2,\\beta_2]\\)使得\\(\\alpha_2\\ne\\beta_2\\)且\\(a_2\\notin I_2\\). 依此递归进行, 在第\\(n\\)步得到闭区间\\(I_n=[\\alpha_n,\\beta_n]\\), 满足\\(\\alpha_n\\ne\\beta_n\\)且\\(a_n\\notin I_n\\). 于是我们得到一个非空闭区间套\\[I_1\\supset I_2\\supset I_3\\supset\\cdots,\\]满足\\(a_n\\notin I_n\\)对所有\\(n\\geqslant1\\)成立. 根据区间套原理, 存在\\(x\\in\\bigcap_{k=1}^{\\infty}I_k\\). 然而, 由上述构造可知, 对任意\\(n\\geqslant1\\)有\\(x\\in I_n\\), 但\\(a_n\\notin I_n\\), 故\\(x\\ne a_n\\). 这意味着\\(x\\)不在数列\\(\\{a_n\\}\\)中, 与\\(\\{a_n\\}\\)枚举了\\([0,1]\\)中所有实数矛盾. 因此, 上述假设不成立, 定理得证.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T2.2.4",
    "kind": "thm",
    "section": "s2.2",
    "order": 70,
    "label": "定理 2.2.4（Schröder–Bernstein）",
    "title": "Schröder–Bernstein 定理",
    "source": "讲义 p.42",
    "sourcePages": [
      52
    ],
    "sourceFormat": "checked",
    "idea": [
      "两个单射给出双向嵌入。构造轨道链 A₀=A\\g(B)，Aₖ₊₁=g(f(Aₖ))；在链外保留 f，在链内改用 g⁻¹，再分别验证单射与满射。"
    ],
    "techniques": [
      "tech-bijection"
    ],
    "links": {
      "prereq": [
        "T2.2.3"
      ],
      "related": [
        "D2.2.4"
      ],
      "problems": [
        "E2.2.1",
        "E2.2.2",
        "E2.2.3",
        "E2.2.4"
      ]
    },
    "body": "<p>若集合\\(A, B\\) 满足\\(card(A) \\leqslant card(B)\\) 且\\(card(B) \\leqslant card(A),\\) 则</p><p>\\[card(A) = card(B).\\]</p>",
    "proof": "<p>由定理条件, 存在单射\\[f:A\\to B,\\; g:B\\to A.\\]若\\(g(B)=A\\), 则\\(g\\)已是双射, 定理得证. 故不妨设\\(g(B)\\ne A\\).</p><p>令\\(A_0=A\\setminus g(B)\\), 并递归定义\\(A\\)的子集如下:\\[A_{k+1}=g\\circ f(A_k),\\; k\\geqslant0.\\]现定义映射\\(h:A\\to B\\)使得\\[h(x)=\\begin{cases}f(x),&x\\in\\bigcup_{k=0}^{\\infty}A_k,\\\\g^{-1}(x),&x\\notin\\bigcup_{k=0}^{\\infty}A_k.\\end{cases}\\]上述定义是合理的: 当\\(x\\notin\\bigcup_{k=0}^{\\infty}A_k\\)时, 由\\(A_0=A\\setminus g(B)\\)知\\(x\\in g(B)\\), 又因\\(g\\)是单射, 故其逆映射\\(g^{-1}\\)在\\(x\\)处有定义.</p><p>现证明\\(h\\)是单射, 为此我们只要证明: 若\\(x_1\\notin\\bigcup_{k=0}^{\\infty}A_k,x_2\\in\\bigcup_{k=0}^{\\infty}A_k\\), 则有\\(h(x_1)\\ne h(x_2)\\), 也即\\(g^{-1}(x_1)\\ne f(x_2)\\). 事实上, 若\\(x_1=g\\circ f(x_2)\\), 则由\\(x_2\\in\\bigcup_{k=0}^{\\infty}A_k\\)可知存在\\(m\\geqslant0\\)使得\\(x_2\\in A_m\\), 故有\\(x_1=g\\circ f(x_2)\\in A_{m+1}\\), 而这与\\(x_1\\notin\\bigcup_{k=0}^{\\infty}A_k\\)矛盾.</p><p>下面我们来证明\\(h\\)是满射. 为此只要证明对任意给定的\\(y\\notin f(\\bigcup_{k=0}^{\\infty}A_k)\\)总有\\(g(y)\\notin\\bigcup_{k=0}^{\\infty}A_k\\). 若有\\(g(y)\\in\\bigcup_{k=0}^{\\infty}A_k\\), 则存在\\(m\\in\\mathbb N\\)使得\\(g(y)=x\\in A_m\\), 由此可知\\(x=g(y)\\in A_m=g\\circ f(A_{m-1})\\). 由于\\(g\\)是单射, 故有\\(y\\in f(A_{m-1})\\), 而这与\\(y\\notin f(\\bigcup_{k=0}^{\\infty}A_k)\\)的假设矛盾, 因此\\(h\\)是满射.</p><p>综上所述, \\(h\\)是双射, 故\\(card(A)=card(B)\\). 定理证毕.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "D2.2.4",
    "kind": "def",
    "section": "s2.2",
    "order": 80,
    "label": "定义 2.2.4",
    "title": "幂集",
    "source": "讲义 p.42",
    "sourcePages": [
      52
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-countable"
    ],
    "links": {
      "prereq": [
        "T2.2.4"
      ],
      "related": [
        "T2.2.5"
      ],
      "problems": [
        "E2.2.1",
        "E2.2.2",
        "E2.2.3",
        "E2.2.4"
      ]
    },
    "body": "<p>称集合\\(X\\) 的所有子集构成的集合为其幂集, 记作\\(P(X).\\)</p>"
  },
  {
    "id": "T2.2.5",
    "kind": "thm",
    "section": "s2.2",
    "order": 90,
    "label": "定理 2.2.5（康托尔）",
    "title": "Cantor：幂集基数更大",
    "source": "讲义 p.42–43",
    "sourcePages": [
      52,
      53
    ],
    "sourceFormat": "checked",
    "idea": [
      "单射 x↦{x} 给出 ≤。若存在双射 F:X→P(X)，考察对角集 D={x:x∉F(x)}；若 D=F(y)，则 y∈D 与 y∉D 互相矛盾。"
    ],
    "techniques": [
      "tech-cantor-diagonal",
      "tech-contradiction"
    ],
    "links": {
      "prereq": [
        "D2.2.4"
      ],
      "related": [
        "T2.2.6"
      ],
      "problems": [
        "E2.2.1",
        "E2.2.2",
        "E2.2.3",
        "E2.2.4"
      ]
    },
    "body": "<p>设\\(X\\) 为一非空集合, 则其基数小于其幂集的基数. 换言之,</p><p>\\[card(X) < card(P(X)).\\]</p>",
    "proof": "<p>定义映射\\[f : X \\to P(X),x \\mapsto \\{x\\}.\\]则\\(f\\) 为单射, 故有\\(card(X) \\leqslant card(P(X)).\\)</p><p>现假定\\(card(X) = card(P(X)),\\) 则存在双射\\(g: X \\to P(X).\\) 定义集合\\(Y = \\{x \\in X | x \\notin g(x)\\}.\\)因\\(Y \\in P(X),\\) 故存在\\(x_{0} \\in X\\) 使得\\(Y = g(x_{0}).\\) 如果\\(x_{0} \\notin Y ,\\) 则由\\(Y\\) 的上述定义可知\\(x_{0} \\in Y ;\\) 而如果\\(x_{0} \\in Y ,\\) 则同样由\\(Y\\) 的上述定义可知\\(x_{0} \\notin Y ,\\) 这显然是矛盾的, 因此不可能存在\\(X\\) 到\\(P(X)\\) 的双射. 定理得证.</p><p>容易证明, 自然数集\\(\\mathbb{N}\\) 的幂集\\(P(\\mathbb{N})\\) 与实数集\\(\\mathbb{R}\\) 是等势的, 从而我们也可利用上面的康托尔定理来导出定理2.2.3.</p><p>在康托尔的朴素集合论中, 用于界定集合的属性可以非常宽泛. 例如, 我们可以定义集合</p><p>\\(\\{x | x\\) 是大于零的整数\\(\\},(2.2.1)\\)此即自然数集, 我们在前面记之为\\(\\mathbb{N}.\\) 我们或许也会尝试定义如下集合:</p><p>\\(X := \\{x | x\\) 不是一张桌子\\(\\}.(2.2.2)\\)在上述两个集合中\\(, \\mathbb{N}\\) 不属于自身, 而集合\\(X(\\)若其存在) 则属于它自身.</p><p>康托尔于19 世纪70 年代创立了朴素集合论. 至19 世纪末20 世纪初, 数学家们发现该理论会导出一些矛盾, 其中以罗素(Bertrand Russell, 1872–1970) 在1901 年发现的悖论最为著名:设\\(R = \\{x | x \\notin x\\}\\) 是由所有不属于自己的集合构成的集合. 那么, 若\\(R\\) 属于它自己, 则根据定义可知它一定不属于它自己; 而若\\(R\\) 不属于它自己, 则根据定义可知它必定属于它自己.</p><p>当时罗素正试图以集合论为基础构建整个数学体系, 此悖论引发了公理化集合论的发展. 公理化体系为集合规定了必须满足的基本性质, 所有集合的构造与运算都须遵循这些公理, 从而避免了已知悖论的出现.</p><p>现今主流的公理化集合论是策梅洛(Ernst Zermelo, 1871–1953) 和弗兰克尔(Abraham Fraenkel,1891–1965) 所建立的集合论, 简称ZFC, 其中C 代表该体系包含了策梅洛提出的选择公理. 该公理断言: 对任意由一族互不相交的非空集合构成的集族, 总存在一个选择集\\(C,\\) 使得对该集族中的每一个集合\\(A,\\) 交集\\(A \\cap C\\) 恰好包含一个元素.</p><p>ZFC 通过一系列公理来规范集合的构造. 例如, 其中的“分类公理” (Axiom Schema of Speciﬁ-cation) 允许我们从某个已知集合\\(X\\) 分离出具有特定性质\\(P\\) 的元素, 从而合法地定义子集</p><p>\\(\\{x \\in X | x\\) 具有性质\\(P\\}.\\)而“正规公理” (Axiom of Regularity) 则排除了诸如(2.2.2) 那样可能导致“集合属于自身”等反常情况的定义. 因此(2.2.1) 在现代集合论中通常被更严谨地表述为\\[\\{x \\in \\mathbb{Z} | x > 0\\}.\\]</p><p>可以证明, 在不包含选择公理的ZF 集合论框架下, 选择公理等价于如下的良序定理.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T2.2.6",
    "kind": "thm",
    "section": "s2.2",
    "order": 100,
    "label": "定理 2.2.6",
    "title": "良序定理",
    "source": "讲义 p.43–44",
    "sourcePages": [
      53,
      54
    ],
    "sourceFormat": "latex",
    "idea": [
      "这是与选择公理等价的集合论背景定理。讲义在这里作为后续知识介绍，不展开证明；不要把“任意集合可赋良序”误读为“通常大小序就是良序”。"
    ],
    "techniques": [
      "tech-countable"
    ],
    "links": {
      "prereq": [
        "T2.2.5"
      ],
      "related": [
        "L2.2.7"
      ],
      "problems": [
        "E2.2.1",
        "E2.2.2",
        "E2.2.3",
        "E2.2.4"
      ]
    },
    "body": "<p>任何集合上均能赋予一个良序关系.</p><p>为明确此定理的含义，我们首先回顾序关系的定义. 集合\\(X\\) 上的一个序(或称全序、线性序) 是一个二元关系, 记作\\(“\\leqslant ”,\\) 满足以下三个条件:(i) 反称性: 若\\(x \\leqslant y\\) 且\\(y \\leqslant x,\\) 则\\(x = y.\\)(ii) 传递性: 如果\\(x \\leqslant y\\) 且\\(y \\leqslant z,\\) 则\\(x \\leqslant z.\\)(iii) 完全性: 对任意\\(x, y \\in X,\\) 必有\\(x \\leqslant y\\) 或者\\(y \\leqslant x\\) 成立.若将条件\\((iii)\\) 替换为(iii’) 自反性: 对任意\\(x \\in X,\\) 有\\(x \\leqslant x,\\)则称该二元关系为\\(X\\) 上的一个偏序. 进一步, 我们称\\(X\\) 上的一个序为良序, 如果\\(X\\) 的任意非空子集在此序下都有最小元.</p>",
    "proofNote": "讲义把本条作为集合论背景结论介绍，未展开证明；本页忠实保留这一范围，不把思路说明冒充教材原证。",
    "proofSrc": "omitted"
  },
  {
    "id": "E2.2.3",
    "kind": "ex",
    "section": "s2.2",
    "order": 120,
    "label": "例 2.2.3",
    "title": "自然数集 N 在其标准序下构成一个良序集. 整数集 Z 的标准序",
    "source": "讲义 p.44",
    "sourcePages": [
      54
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-countable"
    ],
    "links": {
      "uses": [
        "L2.2.7"
      ],
      "related": [
        "E2.2.1",
        "E2.2.2",
        "E2.2.3"
      ],
      "problems": []
    },
    "problem": "<p>自然数集\\(\\mathbb{N}\\) 在其标准序下构成一个良序集. 整数集\\(\\mathbb{Z}\\) 的标准序不是良序(例如负整数集</p><p>没有最小元). 但我们可以在\\(\\mathbb{Z}\\) 上定义另一个良序，例如：\\[0, 1, -1, 2, -2, 3, -3, \\cdots\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "L2.2.7"
    ]
  },
  {
    "id": "E2.2.4",
    "kind": "ex",
    "section": "s2.2",
    "order": 130,
    "label": "例 2.2.4",
    "title": "实数集 R 在其标准序下不构成良序 (例如 (0, 1) 没有最",
    "source": "讲义 p.44",
    "sourcePages": [
      54
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-countable"
    ],
    "links": {
      "uses": [
        "L2.2.7"
      ],
      "related": [
        "E2.2.1",
        "E2.2.2",
        "E2.2.3"
      ],
      "problems": []
    },
    "problem": "<p>实数集\\(\\mathbb{R}\\) 在其标准序下不构成良序(例如\\((0, 1)\\) 没有最小元). 然而, 由良序定理(等价于</p><p>选择公理) 可知\\(, \\mathbb{R}\\) 上一定存在某种良序, 尽管我们无法显式地将其构造出来.</p><p>我们知道, 在所有无限集中, 自然数集\\(\\mathbb{N} (\\)或任意可数集) 的基数最小, 记之为\\(\\aleph _{0}.\\) 同时, 我们也知道实数集\\(\\mathbb{R}\\) 的基数大于\\(\\aleph _{0},\\) 该基数称为连续统势, 通常记为\\(c.\\) 一个自然的问题是: 是否存在一个基数严格介于\\(\\aleph _{0}\\) 与\\(c\\) 之间? 换言之, 实数集是否是最小的不可数集? 康托尔于1878 年提出了著名的连续统假设(Continuum Hypothesis): 不存在基数严格介于\\(\\aleph _{0}\\) 与\\(c\\) 之间的集合. 该问题的最终答案由哥德尔(Kurt Gödel, 1906–1978) 和寇恩(Paul Cohen, 1934–2007) 共同给出：• 哥德尔在1938 年证明了连续统假设在ZFC 集合论中无法被证伪. 也就是说, 在ZFC 中假定</p><p>连续统假设成立, 不会导致任何矛盾.• 寇恩在1963 年进一步证明了连续统假设在ZFC 中无法被证明.综合这两项工作可知, 连续统假设独立于ZFC 公理系统. 因此, 在ZFC 框架下, 我们既可以假定连续统假设成立, 也可以假定它不成立, 两者均不会与现有公理产生矛盾。</p><p>在ZF 集合论框架下, 选择公理(以及与之等价的良序定理) 也等价于如下的佐恩(Max AugustZorn, 1906–1993) 引理.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "L2.2.7"
    ]
  },
  {
    "id": "L2.2.7",
    "kind": "lem",
    "section": "s2.2",
    "order": 110,
    "label": "引理 2.2.7（Zorn）",
    "title": "Zorn 引理",
    "source": "讲义 p.44–45",
    "sourcePages": [
      54,
      55
    ],
    "sourceFormat": "latex",
    "idea": [
      "Zorn 引理同样是选择公理的等价形式。使用时先验证偏序集非空，再验证每条全序链都有上界，最后才能得到最大元。"
    ],
    "techniques": [
      "tech-countable"
    ],
    "links": {
      "prereq": [
        "T2.2.6"
      ],
      "related": [],
      "problems": [
        "E2.2.1",
        "E2.2.2",
        "E2.2.3",
        "E2.2.4"
      ]
    },
    "body": "<p>对于一个非空的偏序集, 若其任一全序子集都有上界, 则该偏序集一定有最大元.</p><p>关于选择公理, 良序定理和佐恩引理, 伊利诺伊大学芝加哥分校的博纳(Jerry Bona) 教授有一句广为流传的名言：“The Axiom of Choice is obviously true; the Well Ordering Principle is obviously false; and who cantell about Zorn’s Lemma?”.</p><p>这句话巧妙地捕捉了许多人初次接触这些命题时的直觉感受. 然而, 在后续的数学学习中— 例如在线性代数、抽象代数、实变函数论与泛函分析等课程中, 我们会认识到, 许多重要的数学结论(如“任意向量空间均有基”、“任何理想含于极大理想”等) 的证明, 都依赖于选择公理或其等价形式(如佐恩引理).</p>",
    "proofNote": "讲义把本条作为集合论背景结论介绍，未展开证明；本页忠实保留这一范围，不把思路说明冒充教材原证。",
    "proofSrc": "omitted"
  },
  {
    "id": "D2.3.1",
    "kind": "def",
    "section": "s2.3",
    "order": 10,
    "label": "定义 2.3.1",
    "title": "单调函数与严格单调函数",
    "source": "讲义 p.45",
    "sourcePages": [
      55
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-mono-limit"
    ],
    "links": {
      "prereq": [],
      "related": [],
      "problems": []
    },
    "body": "<p>函数\\(f : X \\to Y\\) 称为单调递增, 如果对任意\\(x_{1}, x_{2} \\in X,\\) 当\\(x_{1} < x_{2}\\) 时总有\\(f(x_{1}) \\leqslant\\)</p><p>\\(f(x_{2});\\) 若当\\(x_{1} < x_{2}\\) 时总有\\(f(x_{1}) < f(x_{2}),\\) 则称\\(f\\) 为严格单调递增.</p><p>我们可以类似地给出函数单调递减和严格单调递减的定义. 容易知道一个严格单调递增(或递减) 函数的逆函数也是严格单调递增(或递减) 的.</p>"
  },
  {
    "id": "D2.4.1",
    "kind": "def",
    "section": "s2.4",
    "order": 10,
    "label": "定义 2.4.1",
    "title": "函数极限的 ε–δ 定义",
    "source": "讲义 p.46",
    "sourcePages": [
      56
    ],
    "sourceFormat": "checked",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-eps-delta"
    ],
    "links": {
      "prereq": [
        "D1.7.3",
        "D1.2.1"
      ],
      "related": [
        "T2.4.1",
        "T2.4.2",
        "T2.4.7"
      ],
      "problems": [
        "E2.4.1",
        "E2.4.2",
        "E2.4.3",
        "E2.4.4"
      ]
    },
    "body": "<p>设 \\(f\\) 是定义在 \\(X\\subset\\mathbb R\\) 上的函数，\\(a\\in\\mathbb R\\) 是 \\(X\\) 的一个极限点，\\(A\\in\\mathbb R\\)。若对任意给定的 \\(\\varepsilon>0\\)，存在 \\(\\delta>0\\)，使得当</p>\\[x\\in\\mathring U_X(a,\\delta):=\\{z\\in X\\mid 0<|z-a|<\\delta\\}\\]<p>时成立</p>\\[|f(x)-A|<\\varepsilon,\\]<p>则称 \\(A\\) 为 \\(f(x)\\) 当 \\(x\\) 趋于 \\(a\\) 时的极限，或称 \\(f\\) 在 \\(a\\) 处有极限 \\(A\\)，记为</p>\\[\\lim_{x\\to a}f(x)=A,\\]<p>或写作 \\(f(x)\\to A\\ (x\\to a,\\ x\\in X)\\)。为强调 \\(x\\) 在 \\(X\\) 中趋于 \\(a\\)，我们也可将上述极限记为</p>\\[\\lim_{X\\ni x\\to a}f(x)=A.\\]<p><b>注 2.4.1.</b> 我们在定义 1.7.3 中给出了极限点的概念：称 \\(a\\) 为 \\(X\\) 的一个极限点，如果对任意 \\(\\delta>0\\)，总有 \\(\\mathring U_X(a,\\delta)\\ne\\varnothing\\)。</p><p><b>注 2.4.2.</b> 由于 \\(X\\) 的极限点 \\(a\\) 不一定属于 \\(X\\)，因此 \\(f\\) 在 \\(a\\) 处不一定有定义。进一步，即使 \\(f\\) 在 \\(a\\) 处有定义并且有极限 \\(A\\)，也未必有 \\(f(a)=A\\)。</p>"
  },
  {
    "id": "E2.4.1",
    "kind": "ex",
    "section": "s2.4",
    "order": 100,
    "label": "例 2.4.1",
    "title": "定义函数 f 使得",
    "source": "讲义 p.46–47",
    "sourcePages": [
      56,
      57
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-eps-delta"
    ],
    "links": {
      "uses": [
        "D2.4.4"
      ],
      "related": [
        "E2.4.1",
        "E2.4.2",
        "E2.4.3"
      ],
      "problems": []
    },
    "problem": "<p>定义函数\\(f\\) 使得\\((||)\\)</p><p>\\[x,x < 0,\\]\\[f(x) =|||1,x = 0,\\]\\[x,x > 0.\\]则有\\(\\lim _{x\\to 0}f(x) = 0 \\ne f(0).\\)</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D2.4.4"
    ]
  },
  {
    "id": "E2.4.2",
    "kind": "ex",
    "section": "s2.4",
    "order": 110,
    "label": "例 2.4.2",
    "title": "考虑定义在 R 上的函数 f (x) = xn , 其中 n ∈",
    "source": "讲义 p.47",
    "sourcePages": [
      57
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-eps-delta"
    ],
    "links": {
      "uses": [
        "D2.4.4"
      ],
      "related": [
        "E2.4.1",
        "E2.4.2",
        "E2.4.3"
      ],
      "problems": []
    },
    "problem": "<p>考虑定义在\\(\\mathbb{R}\\) 上的函数\\(f(x) = x^{n},\\) 其中\\(n \\in \\mathbb{N}.\\) 则对任意给定的\\(a \\in \\mathbb{R}\\) 我们有</p><p>\\[\\lim _{x\\to a}[f(x) = a^{n} = f](a).\\]\\[\\begin{gathered}|1,\\frac{1}{n(|a|+1)^{n}}^{-1}| \\varepsilon \\\\|x^{n} -a^{n}| = |x -a|\\sum ^{n-1}_{k=0}a^{k}x^{n-1-k} < \\delta \\cdot n(|a| + 1)^{n-1} \\leqslant \\varepsilon .\\end{gathered}\\]事实上, 对任意给定的\\(\\varepsilon > 0,\\) 取\\(\\delta = \\min ,\\) 则当\\(0 < |x -a| < \\delta\\) 时有因此上述极限关系成立.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D2.4.4"
    ]
  },
  {
    "id": "T2.4.1",
    "kind": "thm",
    "section": "s2.4",
    "order": 20,
    "label": "定理 2.4.1",
    "title": "Heine 归结原理",
    "source": "讲义 p.47",
    "sourcePages": [
      57
    ],
    "sourceFormat": "checked",
    "idea": [
      "必要性把数列极限的 N 与函数极限的 δ 对接。充分性用否定式：固定一个反例 ε，依次在 1/n 去心邻域选 xₙ，使 xₙ→a 而 f(xₙ)不趋于 A。"
    ],
    "techniques": [
      "tech-heine",
      "tech-negation"
    ],
    "links": {
      "prereq": [
        "D2.4.1",
        "T1.3.2"
      ],
      "related": [
        "T2.4.2",
        "T2.4.4"
      ],
      "problems": [
        "E2.4.1",
        "E2.4.2",
        "E2.4.3",
        "E2.4.4"
      ]
    },
    "body": "<p>设 \\(f\\) 为定义在 \\(X\\subset\\mathbb R\\) 上的函数，\\(a\\in\\mathbb R\\) 为 \\(X\\) 的一个极限点。则 \\(\\lim\\limits_{x\\to a}f(x)=A\\) 当且仅当对 \\(X\\setminus\\{a\\}\\) 中的任一收敛于 \\(a\\) 的数列 \\(\\{x_n\\}\\)，均有</p>\\[\\lim_{n\\to\\infty}f(x_n)=A.\\]",
    "proof": "<p>假设 \\(\\lim\\limits_{x\\to a}f(x)=A\\)，则对任意给定的 \\(\\varepsilon>0\\)，存在 \\(\\delta>0\\) 使得当 \\(x\\in\\mathring U_X(a,\\delta)\\) 时成立</p>\\[|f(x)-A|<\\varepsilon.\\]<p>现设 \\(\\{x_n\\}\\) 为 \\(X\\setminus\\{a\\}\\) 中任一收敛于 \\(a\\) 的数列，则对上述 \\(\\delta\\)，存在 \\(N\\in\\mathbb N\\)，使得当 \\(n>N\\) 时 \\(0<|x_n-a|<\\delta\\)。于是当 \\(n>N\\) 时总有 \\(|f(x_n)-A|<\\varepsilon\\)，因此 \\(\\lim\\limits_{n\\to\\infty}f(x_n)=A\\)。</p><p>反之，假设对 \\(X\\setminus\\{a\\}\\) 中的任一收敛于 \\(a\\) 的数列 \\(\\{x_n\\}\\) 成立 \\(\\lim\\limits_{n\\to\\infty}f(x_n)=A\\)。如果 \\(\\lim\\limits_{x\\to a}f(x)=A\\) 不成立，则存在 \\(\\varepsilon>0\\)，使得对任意给定的 \\(n\\in\\mathbb N\\)，存在 \\(x_n\\in\\mathring U_X(a,1/n)\\) 满足条件</p>\\[|f(x_n)-A|>\\varepsilon.\\]<p>故 \\(\\{f(x_n)\\}\\) 不收敛于 \\(A\\)。而另一方面，由 \\(\\{x_n\\}\\) 的上述构造可知 \\(\\lim\\limits_{n\\to\\infty}x_n=a\\)，故由上述假设可知 \\(\\lim\\limits_{n\\to\\infty}f(x_n)=A\\)，从而导致矛盾，因此 \\(\\lim\\limits_{x\\to a}f(x)=A\\)。定理证毕。</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "E2.4.3",
    "kind": "ex",
    "section": "s2.4",
    "order": 120,
    "label": "例 2.4.3",
    "title": "Dirichlet 函数",
    "source": "讲义 p.47",
    "sourcePages": [
      57
    ],
    "sourceFormat": "checked",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-eps-delta"
    ],
    "links": {
      "uses": [
        "D2.4.4"
      ],
      "related": [
        "E2.4.1",
        "E2.4.2",
        "E2.4.3"
      ],
      "problems": []
    },
    "problem": "<p>Dirichlet函数\\[D(x)=\\begin{cases}1,&x\\in\\mathbb Q,\\\\0,&x\\notin\\mathbb Q.\\end{cases}\\]在\\(\\mathbb R\\)上处处没有极限.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D2.4.4"
    ],
    "star": true,
    "starWhy": "有理、无理点列分别趋于同一点而像极限不同，是 Heine 归结原理否定函数极限的标准双序列法。"
  },
  {
    "id": "T2.4.2",
    "kind": "thm",
    "section": "s2.4",
    "order": 30,
    "label": "定理 2.4.2（Cauchy 收敛准则）",
    "title": "函数极限的 Cauchy 收敛准则",
    "source": "讲义 p.47–48",
    "sourcePages": [
      57,
      58
    ],
    "sourceFormat": "checked",
    "idea": [
      "必要性用两点到 A 的 ε/2 估计。充分性先由 Heine 归结得到所有像数列为 Cauchy 列，再证明它们的极限相同，最后用同一邻域中的一点作跳板。"
    ],
    "techniques": [
      "tech-heine",
      "tech-cauchy"
    ],
    "links": {
      "prereq": [
        "D2.4.1",
        "T2.4.1",
        "T1.7.1"
      ],
      "related": [
        "T2.8.7"
      ],
      "problems": [
        "E2.4.1",
        "E2.4.2",
        "E2.4.3",
        "E2.4.4"
      ]
    },
    "body": "<p>给定函数 \\(f:X\\to\\mathbb R\\) 以及 \\(X\\) 的极限点 \\(a\\)。则 \\(f\\) 在 \\(a\\) 处有极限当且仅当对任意给定的 \\(\\varepsilon>0\\)，存在 \\(\\delta>0\\) 使得当 \\(a_1,a_2\\in\\mathring U_X(a,\\delta)\\) 时成立</p>\\[|f(a_1)-f(a_2)|<\\varepsilon.\\]",
    "proof": "<p>先证必要性。假设 \\(f\\) 在 \\(a\\) 处有极限 \\(A\\)，则由数极限的定义可知对任意给定的 \\(\\varepsilon>0\\)，存在 \\(\\delta>0\\) 使得</p>\\[|f(x)-A|<\\frac\\varepsilon2,\\; \\forall x\\in\\mathring U_X(a,\\delta),\\]<p>于是当 \\(a_1,a_2\\in\\mathring U_X(a,\\delta)\\) 时成立</p>\\[|f(a_1)-f(a_2)|\\le|f(a_1)-A|+|f(a_2)-A|<\\frac\\varepsilon2+\\frac\\varepsilon2=\\varepsilon.\\]<p>再证充分性。任意取定 \\(X\\setminus\\{a\\}\\) 中某一收敛于 \\(a\\) 的数列 \\(\\{x_n\\}\\)。对任意给定的 \\(\\varepsilon>0\\)，以及由定理条件给出的 \\(\\delta>0\\)，存在 \\(N\\in\\mathbb N\\)，使得当 \\(n>N\\) 时总有 \\(0<|x_n-a|<\\delta\\)。则由定理条件可知</p>\\[|f(x_n)-f(x_m)|<\\varepsilon,\\;\\forall n,m>N,\\]<p>因此 \\(\\{f(x_n)\\}\\) 为一基本列。由关于数列收敛性的 Cauchy 判别准则可知 \\(\\{f(x_n)\\}\\) 收敛，记其极限为 \\(A\\)。现对任意给定的 \\(\\varepsilon>0\\) 以及由定理条件给出的 \\(\\delta>0\\)，取 \\(m\\in\\mathbb N\\) 使得 \\(x_m\\in\\mathring U_X(a,\\delta)\\) 且 \\(|f(x_m)-A|<\\varepsilon\\)，则当 \\(x\\in\\mathring U_X(a,\\delta)\\) 时有</p>\\[|f(x)-A|\\le|f(x)-f(x_m)|+|f(x_m)-A|<2\\varepsilon,\\]<p>因此</p>\\[\\lim_{x\\to a}f(x)=A.\\]<p>定理证毕。</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T2.4.3",
    "kind": "thm",
    "section": "s2.4",
    "order": 40,
    "label": "定理 2.4.3",
    "title": "极限唯一性与局部有界性",
    "source": "讲义 p.48",
    "sourcePages": [
      58
    ],
    "sourceFormat": "latex",
    "idea": [
      "可由 ε–δ 直接证明，也可经 Heine 归结为数列极限的唯一性和收敛数列有界性；两条路线要分清各自的量词。"
    ],
    "techniques": [
      "tech-eps-delta",
      "tech-heine"
    ],
    "links": {
      "prereq": [
        "T2.4.2"
      ],
      "related": [
        "T2.4.4"
      ],
      "problems": [
        "E2.4.1",
        "E2.4.2",
        "E2.4.3",
        "E2.4.4"
      ]
    },
    "body": "<p>设\\(f\\) 为定义在\\(X \\subset \\mathbb{R}\\) 上的函数\\(, a\\) 为\\(X\\) 的极限点.</p><p>(i) 若\\(f\\) 在\\(a\\) 处有极限, 则极限是唯一的.(ii) 若\\(f\\) 在\\(a\\) 处有极限, 则存在\\(\\delta > 0\\) 使得\\(f\\) 在\\(\\mathring U_{X}(a, \\delta )\\) 上有界.</p>",
    "proof": "<p>(i) 若 f 在 a 同时有极限 A、B，任取 X\\{a} 中趋于 a 的数列 x_n。由 Heine 归结原理，f(x_n) 同时趋于 A、B；数列极限的唯一性给出 A=B。</p><p>(ii) 在函数极限定义中取 ε=1，得 δ>0，使 x∈Ů_X(a,δ) 时 |f(x)-A|<1。于是 |f(x)|≤|A|+1，故 f 在该去心邻域上有界。</p>",
    "proofSrc": "own"
  },
  {
    "id": "T2.4.4",
    "kind": "thm",
    "section": "s2.4",
    "order": 50,
    "label": "定理 2.4.4",
    "title": "函数极限的四则运算",
    "source": "讲义 p.48",
    "sourcePages": [
      58
    ],
    "sourceFormat": "latex",
    "idea": [
      "把函数极限经 Heine 归结为像数列极限，逐项调用数列的四则运算法则。除法必须先保证分母极限非零及局部不为零。"
    ],
    "techniques": [
      "tech-heine"
    ],
    "links": {
      "prereq": [
        "T2.4.3"
      ],
      "related": [
        "T2.4.5"
      ],
      "problems": [
        "E2.4.1",
        "E2.4.2",
        "E2.4.3",
        "E2.4.4"
      ]
    },
    "body": "<p>设函数\\(f, g : X \\to \\mathbb{R}\\) 在\\(X\\) 的极限点\\(a\\) 处分别有极限\\(A, B,\\) 则</p><p>\\[\\begin{gathered}(i) \\lim _{x\\to a}(\\alpha f + \\beta g)(x) = \\alpha A + \\beta B,\\forall \\alpha , \\beta \\in \\mathbb{R}.\\\\(ii) \\lim _{x\\to a}f \\cdot g(x) = A \\cdot B.\\end{gathered}\\](iii) 若\\(B = 0,\\) 且对任意\\(x \\in X \\setminus \\{a\\}, g(x) \\ne 0,\\) 则\\(\\lim _{x\\to a}f/g(x) = A/B.\\)</p>",
    "proof": "<p>任取 X\\{a} 中趋于 a 的数列 x_n。由 Heine 归结原理，f(x_n)→A，g(x_n)→B。数列极限的四则运算法则给出 αf(x_n)+βg(x_n)→αA+βB，f(x_n)g(x_n)→AB；当 B≠0 且 g 在 X\\{a} 上不为零时，又有 f(x_n)/g(x_n)→A/B。由于数列任意，再由 Heine 归结原理即得三个函数极限公式。</p>",
    "proofSrc": "own"
  },
  {
    "id": "T2.4.5",
    "kind": "thm",
    "section": "s2.4",
    "order": 60,
    "label": "定理 2.4.5",
    "title": "局部保序、保号与夹挤",
    "source": "讲义 p.48",
    "sourcePages": [
      58
    ],
    "sourceFormat": "latex",
    "idea": [
      "取小于两极限差的一半作为误差预算，得到局部严格不等式；夹挤则同时控制上下两侧。严格不等式取极限后只能保留非严格不等式。"
    ],
    "techniques": [
      "tech-eps-delta",
      "tech-squeeze"
    ],
    "links": {
      "prereq": [
        "T2.4.4"
      ],
      "related": [
        "T2.4.6"
      ],
      "problems": [
        "E2.4.1",
        "E2.4.2",
        "E2.4.3",
        "E2.4.4"
      ]
    },
    "body": "<p>设\\(f, g, h\\) 为定义在\\(X \\subset \\mathbb{R}\\) 上的函数\\(, a\\) 为\\(X\\) 的极限点, 且满足</p><p>\\[\\lim _{x\\to a}f(x) = A,\\lim _{x\\to a}g(x) = B,\\]则如下结论成立:(i) 若\\(A < B,\\) 则存在\\(\\delta > 0\\) 使得在\\(\\mathring U_{X}(a, \\delta )\\) 上成立\\(f(x) < g(x).\\)(ii) 若在\\(a\\) 的某一邻域\\(\\mathring U_{X}(a, \\delta )\\) 上成立\\(f(x) < g(x) (\\)或者\\(f(x) \\leqslant g(x)),\\) 则必有\\(A \\leqslant B.\\)(iii) 若存在\\(\\delta > 0\\) 使得在\\(\\mathring U_{X}(a, \\delta )\\) 上函数\\(f, g, h\\) 满足条件\\[f(x) \\leqslant h(x) \\leqslant g(x)\\]</p><p>并且\\(A = B,\\) 则\\(\\lim _{x\\to a}h(x) = A.\\)</p>",
    "proof": "<p>(i) 取 ε=(B-A)/2>0。由极限定义，存在共同的 δ>0，使 x∈Ů_X(a,δ) 时 f(x)<A+ε=B-ε<g(x)。</p><p>(ii) 反设 A>B，则由 (i) 在某个去心邻域有 f(x)>g(x)，与已知 f(x)<g(x)（或 f(x)≤g(x)）矛盾，故 A≤B。</p><p>(iii) 任给 ε>0，取共同的 δ>0，使 x∈Ů_X(a,δ) 时 A-ε<f(x)，g(x)<A+ε。结合 f≤h≤g 得 A-ε<h(x)<A+ε，故 h(x)→A。</p>",
    "proofSrc": "own"
  },
  {
    "id": "T2.4.6",
    "kind": "thm",
    "section": "s2.4",
    "order": 70,
    "label": "定理 2.4.6（复合函数的极限）",
    "title": "复合函数的极限",
    "source": "讲义 p.48–49",
    "sourcePages": [
      58,
      59
    ],
    "sourceFormat": "latex",
    "idea": [
      "外层极限给出 y 的误差尺度 δ₁，内层极限再把 x 的误差尺度压缩到 δ₂。条件 f(x)≠y₀ 是为了落在外层定义的去心邻域内。"
    ],
    "techniques": [
      "tech-eps-delta",
      "tech-composition-limit"
    ],
    "links": {
      "prereq": [
        "T2.4.5"
      ],
      "related": [
        "D2.4.2"
      ],
      "problems": [
        "E2.4.1",
        "E2.4.2",
        "E2.4.3",
        "E2.4.4"
      ]
    },
    "body": "<p>给定函数\\(f : X \\to \\mathbb{R}, g: Y \\to \\mathbb{R}.\\) 假定\\(x_{0}, y_{0}\\) 分别为\\(X, Y\\) 的极限</p><p>点\\(, f(X) \\subset Y , \\lim _{x\\to x_{0}}f(x) = y_{0}, \\lim _{y\\to y_{0}}g(y) = A,\\) 并且存在\\(\\delta > 0\\) 使得当\\(x \\in \\mathring U_{X}(x_{0}, \\delta )\\) 时\\(f(x) \\ne y_{0},\\)那么, 复合函数\\(g \\circ f\\) 在\\(x_{0}\\) 处的极限存在, 且\\[\\lim _{x\\to x_{0}}g \\circ f(x) = A.\\]</p>",
    "proof": "<p>由\\(\\lim _{y\\to y_{0}}g(y) = A\\) 可知, 对任意给定的\\(\\varepsilon > 0,\\) 存在\\(\\delta _{1} > 0,\\) 使得当\\(y \\in \\mathring U_{Y} (y_{0}, \\delta _{1})\\) 时\\[|g(y) -A| < \\varepsilon .\\]又由\\(\\lim _{x\\to x_{0}}f(x) = y_{0}\\) 及定理其余条件可知, 存在\\(0 < \\delta _{2} < \\delta ,\\) 使得当\\(x \\in \\mathring U_{X}(x_{0}, \\delta _{2})\\) 时\\[0 < |f(x) -y_{0}| < \\delta _{1}.\\]于是当\\(x \\in \\mathring U_{X}(x_{0}, \\delta _{2})\\) 时成立\\[|g(f(x)) -A| < \\varepsilon ,\\]因此\\(\\lim ^{x\\to x_{0}} g \\circ f(x) = A.\\) 定理得证.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "E2.4.4",
    "kind": "ex",
    "section": "s2.4",
    "order": 130,
    "label": "例 2.4.4",
    "title": "利用函数极限的四则运算以及复合函数的极限性质我们有",
    "source": "讲义 p.49",
    "sourcePages": [
      59
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-eps-delta"
    ],
    "links": {
      "uses": [
        "D2.4.4"
      ],
      "related": [
        "E2.4.1",
        "E2.4.2",
        "E2.4.3"
      ],
      "problems": []
    },
    "problem": "<p>利用函数极限的四则运算以及复合函数的极限性质我们有</p><p>\\[\\lim _{x\\to 1}(2x + 1)^{3} = \\lim _{y\\to 3}y^{3} =(\\lim _{y\\to 3}y)^{3}= 3^{3} = 27.\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D2.4.4"
    ]
  },
  {
    "id": "D2.4.2",
    "kind": "def",
    "section": "s2.4",
    "order": 80,
    "label": "定义 2.4.2",
    "title": "左极限与右极限",
    "source": "讲义 p.49",
    "sourcePages": [
      59
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-eps-delta"
    ],
    "links": {
      "prereq": [
        "T2.4.6"
      ],
      "related": [
        "T2.4.7"
      ],
      "problems": [
        "E2.4.1",
        "E2.4.2",
        "E2.4.3",
        "E2.4.4"
      ]
    },
    "body": "<p>设\\(f\\) 为定义在\\(X \\subset \\mathbb{R}\\) 上的函数\\(, a\\) 为\\(X\\) 的一个极限点.</p><p>(1) 若\\(a\\) 是\\(Y = X \\cap (-\\infty , a)\\) 的极限点, 且\\(f|_{Y} : Y \\to \\mathbb{R}\\) 在\\(a\\) 处有极限\\(A,\\) 则称\\(f\\) 在\\(a\\) 处有左极</p><p>限\\(A,\\) 记作\\[\\lim _{x\\to a^{-}}f(x) = A.\\]</p><p>此左极限也记为\\(f(a-)\\) 或\\(f(a^{-}).\\)(2) 类似地, 若\\(a\\) 是\\(Z = X \\cap (a, +\\infty )\\) 的极限点, 且\\(f|_{Z} : Z \\to \\mathbb{R}\\) 在\\(a\\) 处有极限\\(B,\\) 则称\\(f\\) 在\\(a\\) 处</p><p>有右极限\\(B,\\) 记作\\[\\lim _{x\\to a^{+}}f(x) = A.\\]</p><p>此右极限也记为\\(f(a+)\\) 或\\(f(a^{+}).\\)</p>"
  },
  {
    "id": "T2.4.7",
    "kind": "thm",
    "section": "s2.4",
    "order": 90,
    "label": "定理 2.4.7",
    "title": "双侧极限存在的充要条件",
    "source": "讲义 p.49",
    "sourcePages": [
      59
    ],
    "sourceFormat": "latex",
    "idea": [
      "双侧邻域可拆为左右两部分；反过来分别取左右极限对应的 δ，再取较小者。两侧必须都存在且相等。"
    ],
    "techniques": [
      "tech-eps-delta"
    ],
    "links": {
      "prereq": [
        "D2.4.2"
      ],
      "related": [
        "P2.4.8"
      ],
      "problems": [
        "E2.4.1",
        "E2.4.2",
        "E2.4.3",
        "E2.4.4"
      ]
    },
    "body": "<p>设\\(f\\) 为定义在\\(X \\subset \\mathbb{R}\\) 上的函数\\(, a\\) 为\\(X\\) 的一个极限点. 若\\(a\\) 同时是\\(X \\cap (-\\infty , a)\\) 和</p><p>\\(X \\cap (a, +\\infty , )\\) 的极限点, 则函数\\(f\\) 在\\(a\\) 处有极限的充要条件是\\(f\\) 在\\(a\\) 处的左右极限存在并且相等.</p>",
    "proof": "<p>若 f 在 a 有极限 A，则极限定义对左右两侧的去心相对邻域同时成立，故左右极限都为 A。反之，若左右极限都为 A，对任意 ε>0，分别存在 δ₁,δ₂>0，使左侧与右侧点的函数值误差均小于 ε。取 δ=min{δ₁,δ₂}；当 x∈Ů_X(a,δ) 时，x 必属于两侧之一，故 |f(x)-A|<ε，即双侧极限为 A。</p>",
    "proofSrc": "own"
  },
  {
    "id": "E2.4.5",
    "kind": "ex",
    "section": "s2.4",
    "order": 140,
    "label": "例 2.4.5",
    "title": "试证明",
    "source": "讲义 p.49–50",
    "sourcePages": [
      59,
      60
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-eps-delta"
    ],
    "links": {
      "uses": [
        "D2.4.4"
      ],
      "related": [
        "E2.4.1",
        "E2.4.2",
        "E2.4.3"
      ],
      "problems": []
    },
    "problem": "<p>试证明</p><p>\\[\\lim _{x\\to 0}\\frac{\\sin x}{x}= 1.\\]证明. 我们用中学学过的三角函数的几何定义来计算上述极限. 关于它们的严格定义以后可以用幂级数来给出.</p><p>当\\(0 < x <\\frac{\\pi }{2}\\) 时, 由半径为1 弧长为\\(x\\) 的扇形, 其内接三角形, 以及其内部以\\(\\cos x\\) 为半径的扇形的面积之间的大小关系\\[\\frac{1}{2}x \\cos ^{2} x < \\frac{1}{2} \\sin x < \\frac{1}{2}x\\]可知\\[1 -\\sin ^{2} x < \\frac{\\sin x}{x}< 1.\\]由于\\(|\\sin x| < |x|,\\) 故\\(\\lim _{x\\to 0}\\sin x = 0,\\) 从而由上述不等式可知所证结论成立.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D2.4.4"
    ],
    "star": true,
    "starWhy": "面积不等式给出 sinx/x 的两侧界，再取极限，完整体现“几何估计→夹挤”。"
  },
  {
    "id": "E2.4.6",
    "kind": "ex",
    "section": "s2.4",
    "order": 150,
    "label": "例 2.4.6",
    "title": "指数函数 $a^x$ 的定义",
    "source": "讲义 p.50–51",
    "sourcePages": [
      60,
      61
    ],
    "sourceFormat": "checked",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-eps-delta"
    ],
    "links": {
      "uses": [
        "D2.4.4"
      ],
      "related": [
        "E2.4.1",
        "E2.4.2",
        "E2.4.3"
      ],
      "problems": []
    },
    "problem": "<p>指数函数\\(a^x\\)的定义\\((a>1)\\).</p><p>我们首先用归纳法来定义\\(a^n(n\\in\\mathbb N)\\), 使得\\(a^0=1,a^n=a\\cdot a^{n-1},n\\geqslant1\\). 我们进一步定义\\(a^{-n}=\\frac1{a^n}\\), 由此给出了定义在\\(\\mathbb Z\\)上的函数\\(a^x\\), 它满足恒等式\\[a^{m+n}=a^m\\cdot a^n.\\]由实数的完备性可知, 对任意给定的\\(n\\in\\mathbb N\\), 存在唯一的实数, 记为\\(a^{1/n}\\), 使得\\((a^{1/n})^n=a\\). 由此我们可以定义\\[a^{m/n}=(a^{1/n})^m,\\; a^{-m/n}=\\frac1{a^{m/n}},\\;\\forall m,n\\in\\mathbb N.\\]我们来说明上面的定义给出了函数\\(a^x\\)在\\(\\mathbb Q\\)上的取值, 为此我们只要证明如下等式成立:\\[a^{km/kn}=a^{m/n},\\;\\forall m,n,k\\in\\mathbb N.\\]事实上, 由于对任意实数\\(\\alpha,\\beta\\), 只要\\(0<\\alpha<\\beta\\)就有\\[\\alpha^n<\\beta^n,\\;\\forall n\\in\\mathbb N,\\]因此要证明上述等式成立, 只要证明其左右两边的\\(kn\\)次幂相等, 而这由如下等式给出:\\[(a^{m/n})^{kn}=((a^{m/n})^n)^k=(a^m)^k=a^{km}=(a^{km/kn})^{kn}.\\]以上给出的定义在\\(\\mathbb Q\\)上的函数\\(a^x\\)具有如下性质:</p><p>(i) \\(a^{m_1/n_1+m_2/n_2}=a^{m_1/n_1}\\cdot a^{m_2/n_2},\\forall m_1,m_2\\in\\mathbb Z,\\forall n_1,n_2\\in\\mathbb N\\).</p><p>这是因为对任意\\(m_1,m_2\\in\\mathbb Z\\)以及任意\\(n_1,n_2\\in\\mathbb N\\), 我们有\\[\\left(a^{m_1/n_1+m_2/n_2}\\right)^{n_1n_2}=a^{m_1n_2+m_2n_1}=a^{m_1n_2}a^{m_2n_1}=\\left(a^{m_1/n_1}\\right)^{n_1n_2}\\cdot\\left(a^{m_2/n_2}\\right)^{n_1n_2}.\\]</p><p>(ii) 对任意\\(r_1,r_2\\in\\mathbb Q\\), 如果\\(r_1<r_2\\), 则必有\\(a^{r_1}<a^{r_2}\\).</p><p>这是因为对任意\\(n\\in\\mathbb N,a^{1/n}>1\\), 故\\(a^{r_2}=a^{r_1}a^{r_2-r_1}>a^{r_1}\\).</p><p>(iii) 对任意\\(x_0\\in\\mathbb Q\\), 成立\\(\\lim_{x\\to x_0}a^x=a^{x_0}\\).</p><p>证明. 由于\\(\\lim_{n\\to\\infty}a^{1/n}=1\\), 故对任意给定的\\(\\varepsilon>0\\), 存在\\(N\\in\\mathbb N\\)使得\\(a^{1/N}<1+\\varepsilon\\). 现取\\(\\delta=\\frac1N\\), 则当\\(x\\in\\mathbb Q\\)且\\(0<x<\\delta\\)时总有\\[1\\leqslant a^x\\leqslant a^{1/N}<1+\\varepsilon.\\]因此\\(\\lim_{\\mathbb Q\\ni x\\to0^+}a^x=1\\). 而\\[\\lim_{\\mathbb Q\\ni x\\to0^-}a^x=\\frac1{\\lim_{\\mathbb Q\\ni x\\to0^+}a^x}=1.\\]故\\(\\lim_{x\\to0}a^x=1\\). 对一般的\\(x_0\\in\\mathbb Q\\), 我们有\\[\\lim_{x\\to x_0}a^x=\\lim_{x\\to x_0}a^{x_0}a^{x-x_0}=a^{x_0}.\\]故上述极限关系成立.</p><p>现在我们来看\\(a^x\\)在无理数上的定义. 设\\(x_0\\)为任一给定的无理数, 则它是\\(\\mathbb Q\\)的一个极限点. 我们先来证明\\(a^x(x\\in\\mathbb Q)\\)在\\(x_0\\)处有极限. 为此对任意给定的\\(x_1,x_2\\in\\mathbb Q\\), 我们考虑\\[a^{x_2}-a^{x_1}=a^{x_1}(a^{x_2-x_1}-1).\\]由于\\(\\lim_{\\mathbb Q\\ni x\\to0}a^x=1\\), 故对任意给定的\\(\\varepsilon>0\\), 存在\\(0<\\delta<1\\)使得当\\(x\\in\\mathring U_{\\mathbb Q}(0,2\\delta)\\)时成立\\[|a^x-1|<\\frac{\\varepsilon}{M}.\\]这里\\(M\\)为\\(a^x\\)在\\(\\mathring U_{\\mathbb Q}(x_0,2)\\)上的上界. 因此, 当\\(x_1,x_2\\in\\mathring U_{\\mathbb Q}(x_0,\\delta)\\)时由\\(|x_1-x_2|<2\\delta\\)可知\\[|a^{x_2}-a^{x_1}|=a^{x_1}|a^{x_2-x_1}-1|<M\\frac{\\varepsilon}{M}=\\varepsilon,\\]故由关于函数极限存在性的Cauchy判别法可知\\(a^x(x\\in\\mathbb Q)\\)在\\(x_0\\)处有极限, 从而我们可以利用极限的唯一性来定义\\[a^{x_0}=\\lim_{\\mathbb Q\\ni x\\to x_0}a^x.\\]至此, 我们对\\(a>1\\)的情形在\\(\\mathbb R\\)上定义了函数\\(a^x\\), 称该函数为以\\(a\\)为底的指数函数.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D2.4.4"
    ]
  },
  {
    "id": "P2.4.8",
    "kind": "prop",
    "section": "s2.4",
    "order": 100,
    "label": "命题 2.4.8",
    "title": "指数函数的基本性质",
    "source": "讲义 p.51–52",
    "sourcePages": [
      61,
      62
    ],
    "sourceFormat": "checked",
    "idea": [
      "先用有理指数与单调性确定有理点处的性质，再用上下逼近把定义延拓到实指数；极限、单调与连续性相互衔接。"
    ],
    "techniques": [
      "tech-eps-delta"
    ],
    "links": {
      "prereq": [
        "T2.4.7"
      ],
      "related": [
        "D2.4.3"
      ],
      "problems": [
        "E2.4.1",
        "E2.4.2",
        "E2.4.3",
        "E2.4.4"
      ]
    },
    "body": "<p>设\\(a>1\\), 则指数函数\\(a^x\\)满足如下性质:</p><p>(1) 对任意\\(x_1,x_2\\in\\mathbb R\\), 如果\\(x_1<x_2\\)则\\(a^{x_1}<a^{x_2}\\), 也即函数\\(a^x\\)是严格单调递增的.</p><p>(2) 对任意\\(x_1,x_2\\in\\mathbb R\\), 成立\\(a^{x_1+x_2}=a^{x_1}a^{x_2}\\).</p><p>(3) 对任意\\(x_0\\in\\mathbb R\\), 成立\\(\\lim_{x\\to x_0}a^x=a^{x_0}\\).</p><p>(4) \\(\\{y\\in\\mathbb R\\mid\\exists x\\in\\mathbb R\\text{ 使得 }y=a^x\\}=\\mathbb R_+\\), 其中\\(\\mathbb R_+=\\{x\\in\\mathbb R\\mid x>0\\}\\).</p>",
    "proof": "<p>(1) 对任意给定的\\(x_0\\in\\mathbb R\\), 我们可以取到一严格单调递增的有理数列\\(\\{x_n\\}\\)使其趋于\\(x_0\\). 则我们有\\(\\lim_{n\\to\\infty}a^{x_n}=a^{x_0}\\)并且\\(a^{x_m}<a^{x_0},\\forall m\\in\\mathbb N\\). 现对任一小于\\(x_0\\)的有理数\\(r\\), 由\\(\\lim_{n\\to\\infty}x_n=x_0\\)可知存在\\(n_0\\in\\mathbb N\\)使得\\(r<x_{n_0}<x_0\\), 由此我们得到\\[a^r<a^{x_{n_0}}<a^{x_0}.\\]同理可证对任一大于\\(x_0\\)的有理数\\(p\\)我们有\\[a^{x_0}<a^p.\\]现设\\(x_1,x_2\\in\\mathbb R\\)且\\(x_1<x_2\\), 则我们可以找到有理数\\(r\\)使得\\(x_1<r<x_2\\). 由上面的讨论可知\\[a^{x_1}<a^r<a^{x_2}.\\]由此我们证明了性质(1)成立.</p><p>(2) 对任意给定的\\(x_1,x_2\\in\\mathbb R\\), 取有理数列\\(\\{y_n\\},\\{z_n\\}\\)使得\\[\\lim_{n\\to\\infty}y_n=x_1,\\;\\lim_{n\\to\\infty}z_n=x_2.\\]则由数列极限的性质可知\\[a^{x_1+x_2}=\\lim_{n\\to\\infty}a^{y_n+z_n}=\\lim_{n\\to\\infty}(a^{y_n}a^{z_n})=\\lim_{n\\to\\infty}a^{y_n}\\lim_{n\\to\\infty}a^{z_n}=a^{x_1}a^{x_2}.\\]</p><p>(3) 我们先来证明\\(\\lim_{x\\to0}a^x=1\\). 事实上, 对任意给定的\\(\\varepsilon>0\\), 由\\(\\lim_{n\\to\\infty}a^{1/n}=\\lim_{n\\to\\infty}a^{-1/n}=1\\)可知存在\\(N\\in\\mathbb N\\)使得\\[1-\\varepsilon<a^{-1/N}<a^{1/N}<1+\\varepsilon.\\]因此当\\(|x|<\\frac1N\\)时总有\\[1-\\varepsilon<a^{-1/N}<a^x<a^{1/N}<1+\\varepsilon.\\]故有\\(\\lim_{x\\to0}a^x=1\\). 对于一般的\\(x_0\\in\\mathbb R\\), 利用\\(a^x=a^{x-x_0}a^{x_0}\\)即知\\(\\lim_{x\\to x_0}a^x=a^{x_0}\\).</p><p>(4) 设\\(y_0\\in\\mathbb R_+\\). 定义集合\\[A=\\{x\\in\\mathbb R\\mid a^x\\leqslant y_0\\}.\\]由于\\(a>1\\), 我们有\\(\\lim_{n\\to\\infty}a^{-n}=0\\)以及\\(\\lim_{n\\to\\infty}a^n=+\\infty\\), 因此(i) 存在充分大的\\(n\\in\\mathbb N\\)使得\\(a^{-n}<y_0\\), 则\\(-n\\in A\\), 故\\(A\\ne\\varnothing\\); (ii) 存在充分大的\\(n\\)使得\\(a^n>y_0\\), 故\\(A\\)有上界(例如\\(n\\)就是它的一个上界). 由确界原理, \\(A\\)有上确界\\(\\sup A\\), 记之为\\(x_0\\). 我们断言\\(a^{x_0}=y_0\\).</p><p>以下我们用反证法证明上述结论. 如果此结论不成立, 则必有\\(a^{x_0}<y_0\\)或\\(a^{x_0}>y_0\\).</p><p>(a) 假设\\(a^{x_0}<y_0\\), 则由\\(\\lim_{n\\to\\infty}a^{1/n}=1\\)可知, 存在\\(N\\in\\mathbb N\\)使得\\[a^{x_0+1/N}=a^{1/N}a^{x_0}<y_0.\\]因此\\(x_0+\\frac1N\\in A\\), 这与\\(x_0\\)是\\(A\\)的上界的性质矛盾.</p><p>(b) 假设\\(a^{x_0}>y_0\\), 则同样由\\(\\lim_{n\\to\\infty}a^{1/n}=1\\)可知, 存在\\(N\\in\\mathbb N\\)使得\\[a^{x_0-1/N}=a^{-1/N}a^{x_0}>y_0,\\]因此当\\(x>x_0-\\frac1N\\)时成立\\(a^x>y_0\\), 这也与\\(x_0=\\sup A\\)的定义矛盾. 因此我们有\\(a^{x_0}=y_0\\). 命题证毕.</p><p>当\\(0<a<1\\)时, 我们定义\\[a^x=\\frac1{(1/a)^x},\\;\\forall x\\in\\mathbb R.\\]则易知上述命题中的结论当\\(0<a<1\\)时除了性质(1)以外仍成立, 而此性质需要更改为(1) 对任意\\(x_1,x_2\\in\\mathbb R\\), 如果\\(x_1<x_2\\)则\\(a^{x_1}>a^{x_2}\\), 也即函数\\(a^x\\)是严格单调递减的.</p><p>特别地, 当\\(a=e\\)时我们有指数函数\\(e^x\\), 常记之为\\(\\exp x\\). 有时也将函数\\(a^x\\)记为\\(\\exp_a x\\).</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "D2.4.3",
    "kind": "def",
    "section": "s2.4",
    "order": 110,
    "label": "定义 2.4.3",
    "title": "对数函数",
    "source": "讲义 p.52",
    "sourcePages": [
      62
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-eps-delta"
    ],
    "links": {
      "prereq": [
        "P2.4.8"
      ],
      "related": [
        "P2.4.9"
      ],
      "problems": [
        "E2.4.1",
        "E2.4.2",
        "E2.4.3",
        "E2.4.4"
      ]
    },
    "body": "<p>设\\(a > 0\\) 且\\(a \\ne 1.\\) 则指数函数\\(\\exp _{a} : \\mathbb{R} \\to \\mathbb{R}_{+}\\) 的逆函数称为以\\(a\\) 为底的对数函数, 记</p><p>此函数为\\[\\log _{a} : \\mathbb{R}_{+} \\to \\mathbb{R},x \\mapsto \\log _{a} x.\\]我们也往往记\\(\\log _{e} x\\) 为\\(\\log x\\) 或\\(\\ln x.\\)</p>"
  },
  {
    "id": "P2.4.9",
    "kind": "prop",
    "section": "s2.4",
    "order": 120,
    "label": "命题 2.4.9",
    "title": "指数与对数的运算性质",
    "source": "讲义 p.52–53",
    "sourcePages": [
      62,
      63
    ],
    "sourceFormat": "checked",
    "idea": [
      "把对数恒等式翻译回指数恒等式，利用指数函数严格单调与双射性验证；换底公式来自同一指数的两边取对数。"
    ],
    "techniques": [
      "tech-eps-delta"
    ],
    "links": {
      "prereq": [
        "D2.4.3"
      ],
      "related": [
        "D2.4.4"
      ],
      "problems": [
        "E2.4.1",
        "E2.4.2",
        "E2.4.3",
        "E2.4.4"
      ]
    },
    "body": "<p>指数函数\\(a^{x}\\) 及其逆函数\\(\\log _{a} x\\) 满足如下性质:</p><p>\\[\\begin{gathered}(1) \\log _{a}(a^{x}) = x,a^{\\log ^{a}x} = x,\\log _{a} 1 = 0.\\\\(2) \\log _{a}(x_{1}x_{2}) = \\log _{a} x_{1} + \\log _{a} x_{2}.\\end{gathered}\\](3) 当\\(a > 1\\) 时\\(\\log _{a} x\\) 严格单调递增, 当\\(0 < a < 1\\) 时\\(\\log _{a} x\\) 严格单调递减.\\[(4) \\log _{1a}x = -\\log _{a} x.\\](5) 对任意\\(x_{0} > 0,\\) 我们有\\[\\lim _{x\\to x_{0}}\\log _{a} x = \\log _{a} x_{0}.\\](6) 对任意\\(a, b > 0, a \\ne 1, x \\in \\mathbb{R}\\) 成立\\[\\log _{a} b^{x} = x \\log _{a} b,\\forall x \\in \\mathbb{R}.\\](7) 对任意\\(a, b > 0,\\) 我们有\\[\\log _{a} x = \\log _{b} x \\log _{a} b,\\forall x \\in \\mathbb{R}.\\](8) 对任意\\(x, y \\in \\mathbb{R}, a > 0, a \\ne 1\\) 成立\\[(a^{x})^{y} = a^{xy}.\\]</p>",
    "proof": "<p>性质(1), (2), (3), (4) 由对数函数的定义易知. 为证明性质(5), 我们不妨假设\\(a > 1.\\) 则对任意给定的\\(\\varepsilon > 0,\\) 由\\(a^{-\\varepsilon } < 1, a^{\\varepsilon } > 1,\\) 以及\\(\\lim _{x\\to x_{0}}\\frac{x}{x_{0}}= 1\\) 可知, 存在\\(\\delta > 0\\) 使得当\\(0 < |x -x_{0}| < \\delta\\) 时成立\\[a^{-\\varepsilon } <\\frac{x}{x_{0}}< a^{\\varepsilon }.\\]由于\\(\\log _{a} x\\) 严格单调递增, 故\\[\\begin{gathered}-\\varepsilon < \\log _{a}\\frac{x}{x_{0}}< \\varepsilon .\\\\\\log _{a}\\frac{x}{x_{0}}\\log _{a} x = \\log _{a} x_{0}.\\end{gathered}\\]因此\\(\\lim _{x\\to x_{0}}= 0,\\) 即\\(\\lim _{x\\to x_{0}}\\)</p><p>对于性质(6), 我们容易证明当\\(x \\in \\mathbb{Q}\\) 时成立\\(\\log _{a} b^{x} = x \\log _{a} b.\\) 对任意\\(x_{0} \\in \\mathbb{R},\\) 利用复合函数的极限性质我们得到\\[\\begin{gathered}\\log _{a} b^{x_0} =\\lim _{\\mathbb{Q}\\ni x\\to x_{0}}\\log _{a} b^{x} =\\\\\\lim _{\\mathbb{Q}\\ni x\\to x_{0}}x \\log _{a} b = x_{0} \\log _{a} b,\\end{gathered}\\]因此性质(6) 成立. 利用这一性质可知性质(7) 也成立.</p><p>为证明性质(8), 我们只要对任意\\(a > 0, a \\ne 1\\) 证明\\[\\log _{a}(a^{x})^{y} = \\log _{a} a^{xy}.\\]而上式由性质(6) 即知. 命题证毕.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "D2.4.4",
    "kind": "def",
    "section": "s2.4",
    "order": 130,
    "label": "定义 2.4.4",
    "title": "一般幂函数",
    "source": "讲义 p.53–54",
    "sourcePages": [
      63,
      64
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-eps-delta"
    ],
    "links": {
      "prereq": [
        "P2.4.9"
      ],
      "related": [],
      "problems": [
        "E2.4.1",
        "E2.4.2",
        "E2.4.3",
        "E2.4.4"
      ]
    },
    "body": "<p>对任一给定的\\(\\alpha \\in \\mathbb{R},\\) 我们称函数\\(\\alpha \\log x\\) 与\\(e^{x}\\) 的复合函数</p><p>\\[x^{\\alpha } := e^{\\alpha \\log x}.\\]为定义在\\(\\mathbb{R}_{+}\\) 上的一个幂函数. 对任意\\(a > 0, a \\ne 1\\) 我们也有\\(x^{\\alpha } = a^{\\alpha \\log ^{a}x}.\\)</p>"
  },
  {
    "id": "D2.5.1",
    "kind": "def",
    "section": "s2.5",
    "order": 10,
    "label": "定义 2.5.1",
    "title": "无穷远处的函数极限",
    "source": "讲义 p.55",
    "sourcePages": [
      65
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-eps-delta"
    ],
    "links": {
      "prereq": [],
      "related": [],
      "problems": [
        "E2.5.1",
        "E2.5.2"
      ]
    },
    "body": "<p>设函数\\(f\\) 的定义域\\(X\\) 无上界(或下界). 若对任意给定的\\(\\varepsilon > 0,\\) 存在\\(M > 0\\) 使得当</p><p>\\(x \\in X \\cap (M, +\\infty ) (\\)或\\(x \\in X \\cap (-\\infty , -M)\\) 时总有\\[|f(x) -A| < \\varepsilon ,\\]则称当\\(x\\) 趋于正(或负) 无穷大时\\(f(x)\\) 有极限\\(A,\\) 记为</p><p>\\(\\lim _{x\\to +\\infty }f(x) = A(\\)或\\(\\lim _{x\\to -\\infty }f(x) = A).\\)如果当\\(x\\) 趋于正无穷大及负无穷大时\\(f(x)\\) 都有极限\\(A,\\) 则称当\\(x\\) 趋于无穷大时\\(f(x)\\) 有极限为\\(A,\\)记为</p><p>\\(\\lim _{x\\to \\infty }f(x) = A\\)或\\(\\lim _{|x|\\to +\\infty }f(x) = A.\\)</p>"
  },
  {
    "id": "E2.5.1",
    "kind": "ex",
    "section": "s2.5",
    "order": 100,
    "label": "例 2.5.1",
    "title": "我们来证明极限关系",
    "source": "讲义 p.55–56",
    "sourcePages": [
      65,
      66
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-eps-delta"
    ],
    "links": {
      "uses": [
        "D2.5.1"
      ],
      "related": [
        "E2.5.1",
        "E2.5.2"
      ],
      "problems": []
    },
    "problem": "<p>我们来证明极限关系</p><p>\\[\\lim _{x\\to \\infty }(1 + x1)^{x}= e.\\tag{2.5.1}\\]为此, 我们先证明\\[\\lim _{x\\to +\\infty }(1 + [x1])^{[x]}= e,\\tag{2.5.2}\\]其中\\([x]\\) 是指\\(x\\) 的整数部分. 事实上, 由数列\\(\\{(1 + 1/n)^{n}\\}\\) 严格单调递增且收敛于\\(e\\) 的性质可知, 对任意给定的\\(\\varepsilon > 0,\\) 存在\\(N \\in \\mathbb{N}\\) 使得当\\(n \\geqslant N\\) 时总有\\[0 < e -(1 + \\frac{1}{n})^{n}< \\varepsilon .\\]故当\\(x > N\\) 时, 由\\([x] \\geqslant N\\) 即知成立\\[0 < e -(1 +\\frac{1}{[x]})^{[x]}< \\varepsilon ,\\]因此极限关系(2.5.2) 成立. 现设\\(x > 1,\\) 则我们有不等式\\[(1 +\\frac{1}{1 + [x]})^{[x]}<(1 + \\frac{1}{x})^{x}<(1 +\\frac{1}{[x]})^{[x]+1}.\\]</p><p>利用极限关系(2.5.2) 我们有\\[\\begin{gathered}\\lim _{x\\to +\\infty }(1 +\\frac{1}{1 + [x]})^{[x]}=\\lim _{x\\to +\\infty }(1 +\\frac{1}{1 + [x]})^{1+[x]}\\cdot \\lim _{x\\to +\\infty }(1 +\\frac{1}{1 + [x]})^{-1}\\\\()= e \\cdot 1 =( e,)()\\\\\\lim _{x\\to +\\infty }1 +\\frac{1}{[x]}^{1+[x]}=\\lim _{x\\to +\\infty }1 +\\frac{1}{[x]}^{[x]}\\cdot \\lim _{x\\to +\\infty }1 +\\frac{1}{[x]}= e \\cdot 1 = e,\\end{gathered}\\]因此由夹挤原理可知\\[\\lim _{x\\to +\\infty }(1 + x1)^{x}= e.\\]而当\\(x\\) 趋于负无穷大时我们有\\[\\lim _{x\\to -\\infty }(1 + x1)^{x}=\\lim _{y\\to +\\infty }(1 + y1)^{y+1}= e,\\]其中\\(y = -(x + 1).\\) 因此(2.5.1) 成立.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D2.5.1"
    ]
  },
  {
    "id": "E2.5.2",
    "kind": "ex",
    "section": "s2.5",
    "order": 110,
    "label": "例 2.5.2",
    "title": "设 a > 1, 则我们有 lim ax = 0. 事实上, 这",
    "source": "讲义 p.56",
    "sourcePages": [
      66
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-eps-delta"
    ],
    "links": {
      "uses": [
        "D2.5.1"
      ],
      "related": [
        "E2.5.1",
        "E2.5.2"
      ],
      "problems": []
    },
    "problem": "<p>设\\(a > 1,\\) 则我们有\\(\\lim _{x\\to -\\infty }a^{x} = 0.\\) 事实上, 这一极限关系可以表示为\\(\\lim _{x\\to +\\infty }1/a^{x} = 0.\\) 如</p><p>果记\\(a = 1 + \\alpha ,\\) 则\\[0 <\\frac{1}{a^{x}} <\\frac{1}{\\alpha [x]},\\]由此即知上述结论.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "D2.5.1"
    ]
  },
  {
    "id": "D2.6.1",
    "kind": "def",
    "section": "s2.6",
    "order": 10,
    "label": "定义 2.6.1",
    "title": "函数的无穷大量",
    "source": "讲义 p.57",
    "sourcePages": [
      67
    ],
    "sourceFormat": "checked",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-equivalent"
    ],
    "links": {
      "prereq": [],
      "related": [
        "D2.6.2"
      ],
      "problems": [
        "E2.6.1",
        "E2.6.2",
        "E2.6.3",
        "E2.6.4"
      ]
    },
    "body": "<p>设\\(f\\) 为定义在\\(X \\subset \\mathbb{R}\\) 上的函数\\(, x_{0}\\) 为\\(X\\) 一个极限点. 如果对任意给定的\\(A > 0,\\) 存在</p><p>\\(\\delta > 0\\) 使得当\\(x \\in \\mathring U_{X}(x_{0}, \\delta )\\) 时总有\\(f(x) > A,\\) 则称当\\(x\\) 趋于\\(x_{0}\\) 时\\(f(x)\\) 趋于正无穷大, 记为\\[\\lim _{x\\to x_{0}}f(x) = +\\infty .\\]类似地, 我们可以引入当\\(x\\) 趋于\\(x_{0}\\) 时\\(f(x)\\) 趋于负无穷大或无穷大的概念, 它们分别记为</p><p>\\(\\lim _{x\\to x_{0}}f(x) = -\\infty ,\\lim _{x\\to x_{0}}f(x) = \\infty (\\)即\\(\\lim _{x\\to x_{0}}|f(x)| = +\\infty ).\\)注2.6.1. 如果集合\\(X\\) 无上界或无下界, 则我们可以分别将\\(+\\infty\\)和\\(-\\infty\\)看成\\(X\\) 的极限点, 上面及以下的定义中\\(x_{0}\\) 也可以取\\(+\\infty\\)或\\(-\\infty ,\\) 此时\\(x_{0}\\) 的去心邻域\\(\\mathring U_{X}(x_{0}, \\delta )\\) 需要分别修改为\\(\\{x \\in \\mathbb{R} |\\)\\(x > A\\}\\) 以及\\(\\{x \\in \\mathbb{R} | x < -A\\},\\) 这里\\(A > 0.\\) 一般地, 我们称\\(\\mathring U\\) 是\\(x_{0}\\) 的一个去心邻域, 如果\\(x_{0} \\notin \\mathring U\\)并且</p><ol class=\"tex-enumerate\" start=\"1\"><li><p>当\\(x_{0} \\in \\mathbb{R}\\) 时, 存在\\(\\delta > 0\\) 使得\\(\\{x \\in \\mathbb{R} | 0 < |x -x_{0}| < \\delta \\} \\subset \\mathring U;\\)</p></li><li><p>当\\(x_{0} = +\\infty\\)时, 存在\\(A > 0\\) 使得\\(\\{x \\in \\mathbb{R} | x > A\\} \\subset \\mathring U;\\)</p></li><li><p>当\\(x_{0} = -\\infty\\)时, 存在\\(A > 0\\) 使得\\(\\{x \\in \\mathbb{R} | x < -A\\} \\subset \\mathring U.\\)例如我们可以按上面的方式给出如下表达式的定义: 设\\(f\\) 的定义域\\(X\\) 没有上界, 如果对任意给定的\\(M > 0,\\) 存在\\(A > 0,\\) 使得当\\(x \\in X\\) 且\\(x > A\\) 时成立\\(f(x) > M,\\) 则称当\\(x\\) 趋于正无穷大时\\(f(x)\\) 趋于正无穷大, 记为\\[\\lim _{x\\to +\\infty }f(x) = +\\infty .\\]类似地, 我们可以定义如下的极限:\\[\\begin{gathered}\\lim _{x\\to +\\infty }f(x) = -\\infty , \\infty ,\\lim _{x\\to -\\infty }f(x) = +\\infty ,\\\\-\\infty , \\infty .\\end{gathered}\\]</p></li></ol>"
  },
  {
    "id": "D2.6.2",
    "kind": "def",
    "section": "s2.6",
    "order": 20,
    "label": "定义 2.6.2",
    "title": "无穷小量",
    "source": "讲义 p.57",
    "sourcePages": [
      67
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-equivalent"
    ],
    "links": {
      "prereq": [
        "D2.6.1"
      ],
      "related": [
        "D2.6.3"
      ],
      "problems": [
        "E2.6.1",
        "E2.6.2",
        "E2.6.3",
        "E2.6.4"
      ]
    },
    "body": "<p>设\\(f\\) 为定义在\\(X \\subset \\mathbb{R}\\) 上的函数\\(, x_{0}\\) 为\\(X\\) 的一个极限点.</p><p>1) 如果\\(\\lim _{x\\to x_{0}}f(x) = +\\infty , -\\infty\\)或\\(\\infty ,\\) 则称\\(f(x)\\) 为当\\(x\\) 趋于\\(x_{0}\\) 时的无穷大量.2) 如果\\(\\lim _{x\\to x_{0}}f(x) = 0,\\) 则称\\(f(x)\\) 为当\\(x\\) 趋于\\(x_{0}\\) 时的无穷小量.</p>"
  },
  {
    "id": "E2.6.1",
    "kind": "ex",
    "section": "s2.6",
    "order": 100,
    "label": "例 2.6.1",
    "title": "设 α > 0, a > 1, 则函数 x−α , loga x",
    "source": "讲义 p.57–58",
    "sourcePages": [
      67,
      68
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-equivalent"
    ],
    "links": {
      "uses": [
        "P2.6.2"
      ],
      "related": [
        "E2.6.1",
        "E2.6.2",
        "E2.6.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(\\alpha > 0, a > 1,\\) 则函数\\(x^{-\\alpha }, \\log _{a} x\\) 为当\\(x\\) 趋于\\(0^{+}\\) 时的无穷大量; 而\\(x^{\\alpha }, a^{x}, \\log _{a} x\\) 为当</p><p>\\(x\\) 趋于\\(+\\infty\\)时的无穷大量; 函数\\(\\sin x, \\log _{a}(1 + x)\\) 是当\\(x\\) 趋于\\(0\\) 时的无穷小量.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P2.6.2"
    ]
  },
  {
    "id": "D2.6.3",
    "kind": "def",
    "section": "s2.6",
    "order": 30,
    "label": "定义 2.6.3",
    "title": "高阶无穷小：o 记号",
    "source": "讲义 p.58",
    "sourcePages": [
      68
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-equivalent"
    ],
    "links": {
      "prereq": [
        "D2.6.2"
      ],
      "related": [
        "D2.6.4"
      ],
      "problems": [
        "E2.6.1",
        "E2.6.2",
        "E2.6.3",
        "E2.6.4"
      ]
    },
    "body": "<p>设\\(f, g\\) 为定义在\\(X \\subset \\mathbb{R}\\) 上的函数\\(, x_{0}\\) 为\\(X\\) 的一个极限点. 如果存在\\(x_{0}\\) 的一个去心邻</p><p>域\\(\\mathring U\\) 以及定义在\\(\\mathring U \\cap X\\) 上的函数\\(\\alpha (x)\\) 使得\\[f(x) = \\alpha (x)g(x),\\forall x \\in \\mathring U \\cap X,\\]并且\\(\\lim _{x\\to x_{0}}\\alpha (x) = 0,\\) 则称当\\(x\\) 趋于\\(x_{0}\\) 时\\(f\\) 与\\(g\\) 比较是一无穷小量, 记为\\[f(x) = o(g(x)) (x \\to x_{0}).\\]</p>"
  },
  {
    "id": "E2.6.2",
    "kind": "ex",
    "section": "s2.6",
    "order": 110,
    "label": "例 2.6.2",
    "title": "我们有 x2 = o(x) (x → 0), x = o(x2 ",
    "source": "讲义 p.58",
    "sourcePages": [
      68
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-equivalent"
    ],
    "links": {
      "uses": [
        "P2.6.2"
      ],
      "related": [
        "E2.6.1",
        "E2.6.2",
        "E2.6.3"
      ],
      "problems": []
    },
    "problem": "<p>我们有\\(x^{2} = o(x) (x \\to 0), x = o(x^{2}) (x \\to +\\infty ).\\)</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P2.6.2"
    ]
  },
  {
    "id": "E2.6.3",
    "kind": "ex",
    "section": "s2.6",
    "order": 120,
    "label": "例 2.6.3",
    "title": "根据上述定义, f (x) = o(1) (x → x0 ) 等",
    "source": "讲义 p.58",
    "sourcePages": [
      68
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-equivalent"
    ],
    "links": {
      "uses": [
        "P2.6.2"
      ],
      "related": [
        "E2.6.1",
        "E2.6.2",
        "E2.6.3"
      ],
      "problems": []
    },
    "problem": "<p>根据上述定义\\(, f(x) = o(1) (x \\to x_{0})\\) 等价于\\(\\lim _{x\\to x_{0}}f(x) = 0.\\)</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P2.6.2"
    ]
  },
  {
    "id": "E2.6.4",
    "kind": "ex",
    "section": "s2.6",
    "order": 130,
    "label": "例 2.6.4",
    "title": "设 a > 1, n ∈ Z, 则我们有 xn = o(ax )",
    "source": "讲义 p.58",
    "sourcePages": [
      68
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-equivalent"
    ],
    "links": {
      "uses": [
        "P2.6.2"
      ],
      "related": [
        "E2.6.1",
        "E2.6.2",
        "E2.6.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(a > 1, n \\in \\mathbb{Z},\\) 则我们有\\(x^{n} = o(a^{x}) (x \\to +\\infty ),\\) 也即</p><p>\\[\\lim _{x\\to +\\infty }\\frac{x^{n}}{a^{x}} = 0.\\]\\[{}_{1}\\]事实上, 不妨设\\(n > 0.\\) 记\\(a^{n} = 1 + \\gamma ,\\) 则利用不等式\\[\\frac{x}{(1 + \\gamma )^{x}} \\leqslant \\frac{2x}{[x]([x] -1)\\gamma ^{2}}\\]我们得到\\[\\begin{gathered}\\lim _{x\\to +\\infty }\\frac{x^{n}}{a^{x}} =\\\\\\lim _{x\\to +\\infty }(\\frac{x}{(1 + \\gamma )^{x}})^{n}= 0.\\end{gathered}\\]</p><p>若在上述例子中将\\(x^{n}\\) 可以换成\\(x^{\\alpha }, \\alpha \\in \\mathbb{R},\\) 则这一例子中的结论仍成立.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P2.6.2"
    ]
  },
  {
    "id": "E2.6.5",
    "kind": "ex",
    "section": "s2.6",
    "order": 140,
    "label": "例 2.6.5",
    "title": "设 α > 0 且 a > 0, a ≠ 1, 则 loga x",
    "source": "讲义 p.58",
    "sourcePages": [
      68
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-equivalent"
    ],
    "links": {
      "uses": [
        "P2.6.2"
      ],
      "related": [
        "E2.6.1",
        "E2.6.2",
        "E2.6.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(\\alpha > 0\\) 且\\(a > 0, a \\ne 1,\\) 则\\(\\log _{a} x = o(x^{\\alpha }) (x \\to +\\infty ).\\)</p><p>证明. 记\\(y(x) = \\alpha \\log _{a} x,\\) 则当\\(a > 1\\) 时\\(y(x) = +\\infty ,\\) 故\\[\\begin{gathered}\\lim _{x\\to +\\infty }\\\\\\lim _{x\\to +\\infty }\\frac{\\log _{a} x}{x^{\\alpha }}=\\lim _{\\to +\\infty }\\frac{\\alpha ^{-1}y}{a^{y}}= 0.\\\\\\frac{y}{a}\\end{gathered}\\]当\\(0 < a < 1\\) 时上述结论可有等式\\(\\log _{a} x = -\\log _{1}x\\) 给出.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P2.6.2"
    ]
  },
  {
    "id": "D2.6.4",
    "kind": "def",
    "section": "s2.6",
    "order": 40,
    "label": "定义 2.6.4",
    "title": "无穷小与无穷大的阶",
    "source": "讲义 p.58",
    "sourcePages": [
      68
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-equivalent"
    ],
    "links": {
      "prereq": [
        "D2.6.3"
      ],
      "related": [
        "D2.6.5"
      ],
      "problems": [
        "E2.6.1",
        "E2.6.2",
        "E2.6.3",
        "E2.6.4"
      ]
    },
    "body": "<p>1) 如果\\(f(x) = o(g(x)) (x \\to x_{0})\\) 且\\(g(x)\\) 为当\\(x \\to x_{0}\\) 时的无穷小量, 则称当\\(x\\) 趋于</p><p>\\(x_{0}\\) 时\\(f(x)\\) 是比\\(g(x)\\) 更高阶的无穷小量.2) 如果\\(f(x) = o(g(x)) (x \\to x_{0})\\) 且\\(f(x), g(x)\\) 为当\\(x \\to x_{0}\\) 时的无穷大量, 则称当\\(x\\) 趋于\\(x_{0}\\) 时</p><p>\\(g(x)\\) 是比\\(f(x)\\) 更高阶的无穷大量.</p>"
  },
  {
    "id": "D2.6.5",
    "kind": "def",
    "section": "s2.6",
    "order": 50,
    "label": "定义 2.6.5",
    "title": "同阶量：O 记号",
    "source": "讲义 p.58–59",
    "sourcePages": [
      68,
      69
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-equivalent"
    ],
    "links": {
      "prereq": [
        "D2.6.4"
      ],
      "related": [
        "D2.6.6"
      ],
      "problems": [
        "E2.6.1",
        "E2.6.2",
        "E2.6.3",
        "E2.6.4"
      ]
    },
    "body": "<p>设\\(f, g\\) 为定义在\\(X \\subset \\mathbb{R}\\) 上的函数\\(, x_{0}\\) 为\\(X\\) 一个极限点. 如果存在\\(x_{0}\\) 的一个去心邻域</p><p>\\(\\mathring U\\) 上的有界函数\\(\\alpha (x)\\) 使得\\[f(x) = \\alpha (x)g(x),\\forall x \\in \\mathring U \\cap X,\\]则记\\(f(x) = O(g(x)) (x \\to x_{0}).\\) 如果同时又有\\(g(x) = O(f(x)) (x \\to x_{0}),\\) 则称当\\(x \\to x_{0}\\) 时\\(f(x)\\)与\\(g(x)\\) 是同阶的. 特别的, 如果当\\(x \\to x_{0}\\) 时\\(f(x)\\) 与\\(|x -x_{0}|^{\\alpha } (\\alpha > 0)\\) 是同阶的, 则称\\(f(x)\\) 为当\\(x \\to x_{0}\\) 时的\\(\\alpha\\) 阶的无穷小量; 而如果\\(f(x)\\) 与\\(1/|x-x_{0}|^{\\alpha } (\\alpha > 0)\\) 是同阶的, 则称\\(f(x)\\) 为当\\(x \\to x_{0}\\)时的\\(\\alpha\\) 阶的无穷大量.</p>"
  },
  {
    "id": "E2.6.6",
    "kind": "ex",
    "section": "s2.6",
    "order": 150,
    "label": "例 2.6.6",
    "title": "我们有 2x + x1 = O(x) (x → +∞), x =",
    "source": "讲义 p.59",
    "sourcePages": [
      69
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-equivalent"
    ],
    "links": {
      "uses": [
        "P2.6.2"
      ],
      "related": [
        "E2.6.1",
        "E2.6.2",
        "E2.6.3"
      ],
      "problems": []
    },
    "problem": "<p>我们有\\(2x +\\frac{1}{x} = O(x) (x \\to +\\infty ), x = O(2x +\\frac{1}{x}) (x \\to +\\infty ).\\)</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P2.6.2"
    ]
  },
  {
    "id": "D2.6.6",
    "kind": "def",
    "section": "s2.6",
    "order": 60,
    "label": "定义 2.6.6",
    "title": "等价量：∼ 记号",
    "source": "讲义 p.59",
    "sourcePages": [
      69
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-equivalent"
    ],
    "links": {
      "prereq": [
        "D2.6.5"
      ],
      "related": [
        "P2.6.1"
      ],
      "problems": [
        "E2.6.1",
        "E2.6.2",
        "E2.6.3",
        "E2.6.4"
      ]
    },
    "body": "<p>设\\(f, g\\) 为定义在\\(X \\subset \\mathbb{R}\\) 上的函数\\(, x_{0}\\) 为\\(X\\) 一个极限点. 称当\\(x\\) 趋于\\(x_{0}\\) 时\\(f(x)\\) 与</p><p>\\(g(x)\\) 是渐近等价(或渐近相等) 的, 记为\\[f(x) \\sim g(x) (x \\to x_{0}),\\]如果存在\\(\\delta > 0\\) 以及定义在\\(\\mathring U_{X}(x_{0}, \\delta )\\) 上的函数\\(\\gamma (x)\\) 使得\\[f(x) = \\gamma (x)g(x),\\forall x \\in \\mathring U_{X}(x_{0}, \\delta ),\\]并且\\(\\lim _{x\\to x_{0}}\\gamma (x) = 1.\\)</p><p>容易证明上述关系\\(“\\sim ”\\) 是等价关系. 如果\\(f(x) \\sim g(x) (x \\to x_{0}),\\) 则\\[f(x) = \\gamma (x)g(x) = g(x)(1 + \\beta (x)) = g(x) + o(g(x))\\]其中\\(\\beta (x) = o(1) (x \\to x_{0}).\\)</p>"
  },
  {
    "id": "E2.6.7",
    "kind": "ex",
    "section": "s2.6",
    "order": 160,
    "label": "例 2.6.7",
    "title": "由 lim sinx x = 1 可知 sin x ∼ x (x",
    "source": "讲义 p.59",
    "sourcePages": [
      69
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-equivalent"
    ],
    "links": {
      "uses": [
        "P2.6.2"
      ],
      "related": [
        "E2.6.1",
        "E2.6.2",
        "E2.6.3"
      ],
      "problems": []
    },
    "problem": "<p>由\\(\\lim _{x\\to 0}\\frac{\\sin x}{x}= 1\\) 可知\\(\\sin x \\sim x (x \\to 0),\\) 或等价地表示为</p><p>\\(\\sin x = x + o(x),\\) 当\\(x \\to 0\\) 时\\(.\\)同样地, 当\\(x \\to 0\\) 时我们有\\[\\begin{gathered}\\cos x = 1 -2 \\sin ^{2} \\frac{x}{2} = 1 -2[\\frac{x}{2}]^{2}+ o(x^{2}) = 1 -\\frac{1}{2}x^{2} +\\\\o(x^{2}).\\end{gathered}\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P2.6.2"
    ]
  },
  {
    "id": "E2.6.8",
    "kind": "ex",
    "section": "s2.6",
    "order": 170,
    "label": "例 2.6.8",
    "title": "我们有",
    "source": "讲义 p.59",
    "sourcePages": [
      69
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-equivalent"
    ],
    "links": {
      "uses": [
        "P2.6.2"
      ],
      "related": [
        "E2.6.1",
        "E2.6.2",
        "E2.6.3"
      ],
      "problems": []
    },
    "problem": "<p>我们有</p><p>\\(1) \\log (1 + x) = x + o(x) (x \\to 0).\\) 这是因为\\[\\lim _{x\\to 0}\\frac{\\log (1 + x)}{x}= \\lim _{x\\to 0}\\log (1 + x)^{1/x} = \\log e = 1.\\]\\(2) e^{x} = 1 + x + o(x) (x \\to 0).\\) 这是因为\\[\\lim _{x\\to 0}\\frac{e^{x} -1}{x}= \\lim _{y\\to 0}\\frac{y}{\\log (1 + y)} = 1.\\]\\(3) (1 + x)^{\\alpha } = 1 + \\alpha x + o(x) (x \\to 0),\\) 这里\\(\\alpha \\ne 0.\\) 这是因为\\[\\begin{gathered}\\lim _{x\\to 0}\\frac{(1 + x)^{\\alpha } -1}{x}=\\\\\\lim _{x\\to 0}\\frac{e^{\\alpha \\log (1+x)} -1}{\\alpha \\log (1 + x)}\\cdot \\frac{\\alpha \\log (1 + x)}{x}= \\alpha .\\end{gathered}\\]</p><p>由上述定义2.6.6 我们容易得到如下命题.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P2.6.2"
    ]
  },
  {
    "id": "P2.6.1",
    "kind": "prop",
    "section": "s2.6",
    "order": 70,
    "label": "命题 2.6.1",
    "title": "等价量代换",
    "source": "讲义 p.59–60",
    "sourcePages": [
      69,
      70
    ],
    "sourceFormat": "latex",
    "idea": [
      "先核对假设与结论，再观察证明中使用了哪一条前置原理；书写时把存在性、任意性和局部范围分别交代清楚。"
    ],
    "techniques": [
      "tech-equivalent"
    ],
    "links": {
      "prereq": [
        "D2.6.6"
      ],
      "related": [
        "P2.6.2"
      ],
      "problems": [
        "E2.6.1",
        "E2.6.2",
        "E2.6.3",
        "E2.6.4"
      ]
    },
    "body": "<p>设\\(f, g, h\\) 为定义在\\(X \\subset \\mathbb{R}\\) 上的函数\\(, x_{0}\\) 为\\(X\\) 一个极限点. 又假设\\(f(x) \\sim g(x) (x \\to\\)</p><p>\\(x_{0})\\) 且极限\\(\\lim _{x\\to x_{0}}f(x)h(x)\\) 与\\(\\lim _{x\\to x_{0}}g(x)h(x)\\) 中至少有一个存在. 则\\[\\lim _{x\\to x_{0}}f(x)h(x) = \\lim _{x\\to x_{0}}g(x)h(x).\\]</p>",
    "proof": "<p>由 f∼g，存在 γ(x)→1 使 f(x)=γ(x)g(x)。于是 f(x)h(x)=γ(x)g(x)h(x)。若 lim g(x)h(x)=L 存在，则由乘积极限得 lim f(x)h(x)=L；若 lim f(x)h(x)=L 存在，则在充分小的去心邻域内 γ(x)≠0，并且 g(x)h(x)=f(x)h(x)/γ(x)，由商极限也得极限 L。因此两者相等。</p>",
    "proofSrc": "own"
  },
  {
    "id": "E2.6.9",
    "kind": "ex",
    "section": "s2.6",
    "order": 180,
    "label": "例 2.6.9",
    "title": "设 a, b ≠ 0, 则",
    "source": "讲义 p.60",
    "sourcePages": [
      70
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-equivalent"
    ],
    "links": {
      "uses": [
        "P2.6.2"
      ],
      "related": [
        "E2.6.1",
        "E2.6.2",
        "E2.6.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(a, b \\ne 0,\\) 则</p><p>\\[\\begin{gathered}\\lim _{x\\to 0}\\frac{\\sin ax}{\\sin bx} = \\lim _{x\\to 0}\\frac{\\sin ax}{bx}=\\\\\\lim _{x\\to 0}\\frac{ax}{bx} = \\frac{a}{b}.\\end{gathered}\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P2.6.2"
    ]
  },
  {
    "id": "E2.6.10",
    "kind": "ex",
    "section": "s2.6",
    "order": 190,
    "label": "例 2.6.10",
    "title": "我们有",
    "source": "讲义 p.60",
    "sourcePages": [
      70
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-equivalent"
    ],
    "links": {
      "uses": [
        "P2.6.2"
      ],
      "related": [
        "E2.6.1",
        "E2.6.2",
        "E2.6.3"
      ],
      "problems": []
    },
    "problem": "<p>我们有</p><p>\\[\\begin{gathered}\\log \\cos x1\\log (1 -\\sin ^{2} x)1-\\sin ^{2}(x)1\\\\\\lim _{2} = \\lim = \\lim = -.\\\\_{x\\to 0}\\sin x2 _{x\\to 0}x^{2}2 _{x\\to 0}x^{2}2\\end{gathered}\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P2.6.2"
    ]
  },
  {
    "id": "E2.6.11",
    "kind": "ex",
    "section": "s2.6",
    "order": 200,
    "label": "例 2.6.11",
    "title": "根式极限的两种计算",
    "source": "讲义 p.60",
    "sourcePages": [
      70
    ],
    "sourceFormat": "checked",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-equivalent"
    ],
    "links": {
      "uses": [
        "P2.6.2"
      ],
      "related": [
        "E2.6.1",
        "E2.6.2",
        "E2.6.3"
      ],
      "problems": []
    },
    "problem": "<p>我们有\\[\\begin{gathered}\\lim_{x\\to+\\infty}(\\sqrt{x^2+x}-x)=\\lim_{x\\to+\\infty}\\frac{x}{\\sqrt{x^2+x}+x}\\\\=\\lim_{x\\to+\\infty}\\frac{x}{x(\\sqrt{1+1/x}+1)}=\\frac12.\\end{gathered}\\]我们也可以用如下方式导出上述极限:\\[\\begin{gathered}\\lim_{x\\to+\\infty}(\\sqrt{x^2+x}-x)=\\lim_{x\\to+\\infty}(x\\sqrt{1+1/x}-x)\\\\=\\lim_{x\\to+\\infty}\\left(x\\left(1+\\frac1{2x}+o\\left(\\frac1x\\right)\\right)-x\\right)=\\lim_{x\\to+\\infty}\\left(\\frac12+x\\cdot o\\left(\\frac1x\\right)\\right)\\\\=\\lim_{x\\to+\\infty}\\left(\\frac12+o(1)\\right)=\\frac12.\\end{gathered}\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "P2.6.2"
    ]
  },
  {
    "id": "P2.6.2",
    "kind": "prop",
    "section": "s2.6",
    "order": 80,
    "label": "命题 2.6.2",
    "title": "o、O 与 ∼ 的运算法则",
    "source": "讲义 p.60–61",
    "sourcePages": [
      70,
      71
    ],
    "sourceFormat": "latex",
    "idea": [
      "先核对假设与结论，再观察证明中使用了哪一条前置原理；书写时把存在性、任意性和局部范围分别交代清楚。"
    ],
    "techniques": [
      "tech-equivalent"
    ],
    "links": {
      "prereq": [
        "P2.6.1"
      ],
      "related": [],
      "problems": [
        "E2.6.1",
        "E2.6.2",
        "E2.6.3",
        "E2.6.4"
      ]
    },
    "body": "<p>设\\(f, g\\) 为定义在\\(X \\subset \\mathbb{R}\\) 上的函数\\(, x_{0}\\) 为\\(X\\) 的一个极限点. 则当\\(x \\to x_{0}\\) 时我们有如</p><p>下等式:\\[o(f(x)) + o(f(x)) = o(f(x)),o(f(x)) + O(f(x)) = O(f(x)),\\]\\[O(f(x)) + O(f(x)) = O(f(x)),o(f(x)) = O(f(x)),\\]\\[g(x)o(f(x)) = o(f \\cdot g(x)),g(x)O(f(x)) = O(f \\cdot g(x)).\\]</p><p>以后我们将证明, 当\\(x \\to 0\\) 时如下公式成立:\\[\\begin{gathered}e^{x} = 1 + x +\\frac{1}{2!}x^{2} + \\cdots +\\frac{1}{n!}x^{n} + O(x^{n+1}),\\\\\\log (1 + x) =\\sum x -(\\frac{x^{2}}{)2}+ \\cdots + (-1)^{n-1}\\frac{x^{n}}{n}+ O(x^{n+1}),\\\\^{n}\\alpha _{k}\\\\(1 + x)^{\\alpha } =x+ O(x^{n+1}),\\\\_{k=0}k\\\\\\cos x = 1 -\\frac{x^{2}}{2!}+ \\frac{x^{4}}{4!}+ \\cdots + (-1)^{n}\\frac{x^{2n}}{(2n)!} + O(x^{2n+2}),\\\\\\sin x = x -\\frac{x^{3}}{3!}+ \\frac{x^{5}}{5!}+ \\cdots + (-1)^{n}\\frac{x^{2n+1}}{(2n + 1)!} + O(x^{2n+3}).\\end{gathered}\\]注意, 当\\(x \\to 0\\) 时我们有\\[O(x^{m+1}) = x^{m+1}O(1) = x^{m}o(1) = o(x^{m}).\\]</p>",
    "proof": "<p>以下 a,b 均表示相应去心邻域上的函数。若 a=o(f)，b=o(f)，则 a/f→0，b/f→0，故 (a+b)/f→0，即 a+b=o(f)；并且 a/f→0 蕴含 a/f 局部有界，所以 o(f)=O(f)。若 a=o(f)，b=O(f)，则 a/f→0 而 b/f 有界，因此 (a+b)/f 有界，即 o(f)+O(f)=O(f)。</p><p>若 a=O(f)，b=O(f)，则 a/f、b/f 局部有界，其和也有界，故 O(f)+O(f)=O(f)。若 a=o(f)，则 ga/(fg)=a/f→0，故 g·o(f)=o(fg)；若 a=O(f)，则 ga/(fg)=a/f 局部有界，故 g·O(f)=O(fg)。</p>",
    "proofSrc": "own"
  },
  {
    "id": "D2.7.1",
    "kind": "def",
    "section": "s2.7",
    "order": 10,
    "label": "定义 2.7.1",
    "title": "函数在一点连续",
    "source": "讲义 p.61–62",
    "sourcePages": [
      71,
      72
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-continuity"
    ],
    "links": {
      "prereq": [
        "D2.4.1"
      ],
      "related": [
        "T2.4.1",
        "T2.7.3",
        "T2.7.4",
        "T2.7.5"
      ],
      "problems": [
        "E2.7.1",
        "E2.7.2",
        "E2.7.3",
        "E2.7.4"
      ]
    },
    "body": "<p>给定函数\\(f : X \\to \\mathbb{R}\\) 以及\\(x_{0} \\in X.\\) 我们称\\(f(x)\\) 在\\(x_{0}\\) 处连续, 如果对任意给定的\\(\\varepsilon > 0,\\)</p><p>存在\\(\\delta > 0,\\) 使得当\\(x \\in U_{X}(x_{0}, \\delta )\\) 时\\[f(x) \\in U(f(x_{0}), \\varepsilon ) = \\{y \\in \\mathbb{R} | |y -f(x_{0})| < \\varepsilon \\}.\\]这里\\[U_{X}(x_{0}, \\delta ) := \\{x \\in X | |x -x_{0}| < \\delta \\},\\]\\[U(f(x_{0}), \\varepsilon ) := \\{y \\in \\mathbb{R} | |y -f(x_{0})| < \\varepsilon \\}.\\]</p><p>注2.7.1. 若\\(x_{0} \\in X\\) 并且是\\(X\\) 的极限点, 则上述\\(f\\) 在\\(x_{0}\\) 处的连续性条件等价于\\[\\lim _{x\\to x_{0}}f(x) = f(x_{0}).\\]而如果\\(x_{0}\\) 不是\\(X\\) 的极限点, 则当\\(\\delta > 0\\) 充分小时\\(, U_{X}(x_{0}, \\delta ) = \\{x_{0}\\},\\) 此时总有\\[|f(x) -f(x_{0})| < \\varepsilon ,\\forall x \\in U_{X}(x_{0}, \\delta ).\\]注2.7.2. 我们定义函数\\(f : X \\to \\mathbb{R}\\) 在\\(x_{0} \\in X\\) 的\\(\\delta\\) 邻域上的振幅为\\[\\begin{gathered}\\omega (f; x_{0}, \\delta ) =_{x}\\sup _{\\in U_{X}(x_{0},\\delta )}f(x) -_{x}\\inf _{\\in U_{X}(x_{0},\\delta )}f(x)\\\\=_{x_{1}}\\sup _{,x_{2}\\in U_{X}(x_{0},\\delta )}|f(x_{1}) -f(x_{2})| .(2.7.1)\\end{gathered}\\tag{2.7.1}\\]则\\(\\omega (f; x_{0}, \\cdot )\\) 是定义在\\((0, +\\infty )\\) 上非负的单调递增函数(取值可以为\\(+\\infty ),\\) 故有极限\\[\\omega (f; x_{0}) = \\lim _{\\delta \\to 0^{+}}\\omega (f; x_{0}, \\delta ),\\tag{2.7.2}\\]称此极限为\\(f\\) 在\\(x_{0}\\) 处的振幅. 易知\\(f\\) 在\\(x_{0}\\) 处连续当且仅当\\(\\omega (f; x_{0}) = 0.\\)</p>"
  },
  {
    "id": "D2.7.2",
    "kind": "def",
    "section": "s2.7",
    "order": 20,
    "label": "定义 2.7.2",
    "title": "连续函数与 C(X)",
    "source": "讲义 p.62",
    "sourcePages": [
      72
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-continuity"
    ],
    "links": {
      "prereq": [
        "D2.7.1"
      ],
      "related": [
        "D2.7.3"
      ],
      "problems": [
        "E2.7.1",
        "E2.7.2",
        "E2.7.3",
        "E2.7.4"
      ]
    },
    "body": "<p>称定义在\\(X\\) 上的函数\\(f\\) 为一连续函数, 如果\\(f\\) 在\\(X\\) 上的每一点处连续.</p><p>记\\(X\\) 上所有连续函数构成的集合为\\(C(X),\\) 它是一个\\(\\mathbb{R}\\) 上的无穷维线性空间.</p>"
  },
  {
    "id": "E2.7.1",
    "kind": "ex",
    "section": "s2.7",
    "order": 100,
    "label": "例 2.7.1",
    "title": "1. R 上的常值函数 f (x) ≡ c 是连续函数.",
    "source": "讲义 p.62",
    "sourcePages": [
      72
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-continuity"
    ],
    "links": {
      "uses": [
        "T2.7.5"
      ],
      "related": [
        "E2.7.1",
        "E2.7.2",
        "E2.7.3"
      ],
      "problems": []
    },
    "problem": "<p>例\\(2.7.1.1. \\mathbb{R}\\) 上的常值函数\\(f(x) \\equiv c\\) 是连续函数.</p><ol class=\"tex-enumerate\" start=\"2\"><li><p>设\\(f(x) = x, \\forall x \\in \\mathbb{R},\\) 则\\(f \\in C(\\mathbb{R}).\\)</p></li><li><p>设\\(f(x) = \\sin x, \\forall x \\in \\mathbb{R},\\) 则\\(f \\in C(\\mathbb{R}).\\) 这是因为, 对任意\\(x, x_{0} \\in \\mathbb{R},\\) 我们有\\[|\\sin x -\\sin x_{0}| = 2|\\sin \\frac{-x_{0}}{\\begin{gathered}x\\\\2\\end{gathered}}\\cos \\frac{x + x_{0}}{2}| < |x -x_{0}| .\\]</p><p>故\\(\\lim _{x\\to x_{0}}\\sin x = \\sin x_{0}.\\) 同样地\\(, f(x) = \\cos x\\) 是\\(\\mathbb{R}\\) 上的连续函数.</p></li><li><p>设\\(a > 0, a \\ne 1,\\) 则\\(a^{x}\\) 和\\(\\log _{a} x\\) 分别为\\(\\mathbb{R}\\) 和\\(\\mathbb{R}_{+}\\) 上的连续函数.</p></li><li><p>给定数列\\(\\{a_{n}\\},\\) 定义函数\\(f : \\mathbb{N} \\to \\mathbb{R}, n \\mapsto a_{n}.\\) 则\\(f \\in C(\\mathbb{N}).\\)</p></li></ol>",
    "exampleContainsSolution": true,
    "uses": [
      "T2.7.5"
    ]
  },
  {
    "id": "E2.7.2",
    "kind": "ex",
    "section": "s2.7",
    "order": 110,
    "label": "例 2.7.2",
    "title": "设 f ∈ C([a, b]). 定义 [a, b] 上的函数 ",
    "source": "讲义 p.62–63",
    "sourcePages": [
      72,
      73
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-continuity"
    ],
    "links": {
      "uses": [
        "T2.7.5"
      ],
      "related": [
        "E2.7.1",
        "E2.7.2",
        "E2.7.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(f \\in C([a, b]).\\) 定义\\([a, b]\\) 上的函数\\(M(x), m(x)\\) 使得</p><p>\\[M(x) = \\max _{t\\in [a,x]}f(t),m(x) = \\min _{t\\in [a,x]}f(t).\\]试证明\\(m(x), M(x) \\in C([a, b]).\\)证明. 由题设条件可知\\(M(x)\\) 是单调递增的. 我们用反证法证明\\(M(x)\\) 的连续性, 为此假设\\(M(x)\\) 有一个间断点\\(x_{0} \\in [a, b].\\)</p><p>如果\\(M(x_{0}) > f(x_{0}),\\) 则由\\(f\\) 的连续性可知在\\(x_{0}\\) 附近恒有\\(M(x) = M(x_{0}),\\) 而这与\\(x_{0}\\) 是\\(M(x)\\)的间断点的假设矛盾, 故必有\\(M(x_{0}) = f(x_{0}).\\)</p><p>对任意给定的\\(\\varepsilon > 0,\\) 由\\(f\\) 的连续性可知存在\\(\\delta > 0\\) 使得\\[\\begin{gathered}f(x_{0}) -\\varepsilon \\leqslant f(x) \\leqslant f(x_{0}) + \\varepsilon ,\\\\\\forall x \\in U_{[a,b]}(x_{0}, \\delta ).\\end{gathered}\\]因而由\\(M(x)\\) 的定义及其性质\\(M(x_{0}) = f(x_{0})\\) 我们得到\\[\\begin{gathered}M(x_{0}) -\\varepsilon \\leqslant f(x) \\leqslant M(x) \\leqslant f(x_{0}) + \\varepsilon = M(x_{0}) +\\\\\\varepsilon ,\\forall x \\in U_{[a,b]}(x_{0}, \\delta ).\\end{gathered}\\]因此\\[\\lim _{x\\to x_{0}}M(x) = M(x_{0}),\\]这又与\\(x_{0}\\) 是\\(M(x)\\) 的间断点的假设矛盾. 故\\(M(x)\\) 不能有间断点, 从而\\(M(x) \\in C([a, b]).\\)</p><p>同理可证\\(m(x) \\in C([a, b]).\\)注2.7.3. 对于上述例子中定义的函数\\(m(x), M(x),\\) 我们容易验证如下关系对一般的定义在\\([a, b]\\) 上的函数\\(f\\) 成立:\\[\\begin{gathered}\\omega (M; x_{0}, \\delta ) \\leqslant \\omega (f; x_{0}, \\delta ),\\omega (m; x_{0},\\\\\\delta ) \\leqslant \\omega (f; x_{0}, \\delta ),\\end{gathered}\\]由此可以从\\(f\\) 的连续性导出\\(m(x), M(x)\\) 的连续性. 事实上, 对于\\([a, b]\\) 的任一子区间\\([c, d] \\subset [a, b],\\)我们有\\[\\sup _{x\\in [c,d]}M(x) -\\inf _{x\\in [c,d]}M(x) = M(d) -M(c),\\]其中\\(M(d)\\) 可以表示为\\[M(d) = \\max nM(c), \\sup _{t\\in [c,d]}f(t)o.\\]如果\\(M(d) = M(c),\\) 则显然有\\[0 = \\sup _{x\\in [c,d]}M(x) -\\inf _{x\\in [c,d]}M(x) \\leqslant \\sup _{x\\in [c,d]}f(x) -\\inf _{x\\in [c,d]}f(x).\\]如果\\(M(d) = \\sup ^{t\\in [c,d]} f(t),\\) 则\\[\\begin{gathered}\\sup _{x\\in [c,d]}M(x) -\\inf _{x\\in [c,d]}M(x) =\\\\\\sup _{t\\in [c,d]}f(t) -M(c) \\leqslant \\sup _{t\\in [c,d]}f(t) -f(c) \\leqslant \\sup _{t\\in [c,d]}f(t) -\\inf _{t\\in [c,d]}f(t).\\end{gathered}\\]由此我们得到\\(\\omega (M; x_{0}, \\delta ) \\leqslant \\omega (f; x_{0}, \\delta ).\\) 同理可证\\(\\omega (m; x_{0}, \\delta ) \\leqslant \\omega (f; x_{0}, \\delta ).\\)</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T2.7.5"
    ]
  },
  {
    "id": "D2.7.3",
    "kind": "def",
    "section": "s2.7",
    "order": 30,
    "label": "定义 2.7.3",
    "title": "间断点",
    "source": "讲义 p.63",
    "sourcePages": [
      73
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-continuity"
    ],
    "links": {
      "prereq": [
        "D2.7.2"
      ],
      "related": [
        "D2.7.4"
      ],
      "problems": [
        "E2.7.1",
        "E2.7.2",
        "E2.7.3",
        "E2.7.4"
      ]
    },
    "body": "<p>若函数\\(f : X \\to \\mathbb{R}\\) 在\\(x_{0} \\in X\\) 处不连续, 则称\\(x_{0}\\) 为\\(f\\) 的一个间断点.</p><p>例如对于Dirichlet 函数\\(D(x),\\) 任意\\(x \\in \\mathbb{R}\\) 为其间断点. 又如函数\\[(||)\\]\\[1,x > 0,\\]\\[sgn x :=|||0,x = 0,\\]\\[-1,x < 0\\]有间断点\\(x_{0} = 0.\\) 而函数\\(|sgn|\\) 也有间断点\\(x_{0} = 0,\\) 但是如果修正其在\\(x_{0} = 0\\) 处的取值使其等于\\(1,\\)则修正后的函数是常值函数, 从而是\\(\\mathbb{R}\\) 上的连续函数.</p>"
  },
  {
    "id": "D2.7.4",
    "kind": "def",
    "section": "s2.7",
    "order": 40,
    "label": "定义 2.7.4",
    "title": "可去间断点",
    "source": "讲义 p.63–64",
    "sourcePages": [
      73,
      74
    ],
    "sourceFormat": "checked",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-continuity"
    ],
    "links": {
      "prereq": [
        "D2.7.3"
      ],
      "related": [
        "D2.7.5"
      ],
      "problems": [
        "E2.7.1",
        "E2.7.2",
        "E2.7.3",
        "E2.7.4"
      ]
    },
    "body": "<p>设\\(x_0\\)是函数\\(f:X\\to\\mathbb R\\)的一个间断点. 如果存在定义在\\(X\\)上的函数\\(g\\)使得在\\(X\\setminus\\{x_0\\}\\)上\\(f(x)=g(x)\\), 且\\(g\\)在\\(x_0\\)处连续, 则称\\(x_0\\)是\\(f\\)的可去间断点.</p>"
  },
  {
    "id": "D2.7.5",
    "kind": "def",
    "section": "s2.7",
    "order": 50,
    "label": "定义 2.7.5",
    "title": "第一类与第二类间断点",
    "source": "讲义 p.64",
    "sourcePages": [
      74
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-continuity"
    ],
    "links": {
      "prereq": [
        "D2.7.4"
      ],
      "related": [
        "P2.7.1"
      ],
      "problems": [
        "E2.7.1",
        "E2.7.2",
        "E2.7.3",
        "E2.7.4"
      ]
    },
    "body": "<p>设\\(x_{0}\\) 为\\(f\\) 的一个间断点. 如果\\(\\lim _{x\\to x^{-}0}f(x)\\) 与\\(\\lim _{x\\to x^{+}0}f(x)\\) 都存在, 但两个极限值中至少</p><p>有一个不等于\\(f(x_{0}),\\) 则称\\(x_{0}\\) 为\\(f\\) 的第一类间断点. 如果\\(\\lim _{x\\to x^{-}0}f(x)\\) 与\\(\\lim _{x\\to x^{+}0}f(x)\\) 中至少有一个不存在, 则称\\(x_{0}\\) 为\\(f\\) 的第二类间断点.注2.7.4. 设\\(x_{0}\\) 是\\(f : X \\to \\mathbb{R}\\) 的一个间断点. 如果\\(x_{0}\\) 不是\\(X \\cap (-\\infty , x_{0}]\\) 的极限点, 则\\(x_{0}\\) 必为\\(X \\cap [x_{0}, +\\infty )\\) 的极限点. 我们称\\(x_{0}\\) 是\\(f\\) 的一个第一类间断点, 如果\\(\\lim _{x\\to x^{+}0}f(x)\\) 存在且不等于\\(f(x_{0});\\)称\\(x_{0}\\) 是\\(f\\) 的一个第二类间断点, 如果\\(\\lim _{x\\to x^{+}0}f(x)\\) 不存在. 对\\(x_{0}\\) 不是\\(X \\cap [x_{0}, +\\infty )\\) 的极限点的情形, 我们类似地定义第一和第二类间断点的概念.</p>"
  },
  {
    "id": "E2.7.3",
    "kind": "ex",
    "section": "s2.7",
    "order": 120,
    "label": "例 2.7.3",
    "title": "设",
    "source": "讲义 p.64",
    "sourcePages": [
      74
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-continuity"
    ],
    "links": {
      "uses": [
        "T2.7.5"
      ],
      "related": [
        "E2.7.1",
        "E2.7.2",
        "E2.7.3"
      ],
      "problems": []
    },
    "problem": "<p>设</p><p>\\[f(x) =(\\sin 0,\\frac{1}{x},xx \\ne 0 = 0,.\\]\\(x_{0} = 0\\) 为\\(f\\) 的一个第二类间断点.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T2.7.5"
    ]
  },
  {
    "id": "E2.7.4",
    "kind": "ex",
    "section": "s2.7",
    "order": 130,
    "label": "例 2.7.4",
    "title": "对于 Dirichlet 函数 D(x), 任一实数为其第二类间",
    "source": "讲义 p.64",
    "sourcePages": [
      74
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-continuity"
    ],
    "links": {
      "uses": [
        "T2.7.5"
      ],
      "related": [
        "E2.7.1",
        "E2.7.2",
        "E2.7.3"
      ],
      "problems": []
    },
    "problem": "<p>对于Dirichlet 函数\\(D(x),\\) 任一实数为其第二类间断点.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T2.7.5"
    ]
  },
  {
    "id": "E2.7.5",
    "kind": "ex",
    "section": "s2.7",
    "order": 140,
    "label": "例 2.7.5",
    "title": "黎曼函数 R 定义为",
    "source": "讲义 p.64",
    "sourcePages": [
      74
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-continuity"
    ],
    "links": {
      "uses": [
        "T2.7.5"
      ],
      "related": [
        "E2.7.1",
        "E2.7.2",
        "E2.7.3"
      ],
      "problems": []
    },
    "problem": "<p>黎曼函数\\(R\\) 定义为</p><p>\\[R(x) =(0\\frac{1}{n},,xx = \\in \\mathbb{R}\\frac{m}{n} \\setminus \\mathbb{Q}(._{1}),\\]</p><p>既约分数, 且\\(n \\geqslant 1, 0 =^{0}\\)则\\(R(x)\\) 在无理数点处连续, 而任一有理数为其第一类(可去) 间断点.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T2.7.5"
    ]
  },
  {
    "id": "P2.7.1",
    "kind": "prop",
    "section": "s2.7",
    "order": 60,
    "label": "命题 2.7.1",
    "title": "单调函数只有第一类间断点",
    "source": "讲义 p.64–65",
    "sourcePages": [
      74,
      75
    ],
    "sourceFormat": "latex",
    "idea": [
      "单调性保证每点左右的差商有界且单调，故左右极限都存在；若间断，只可能是左右极限不全或不等。"
    ],
    "techniques": [
      "tech-mono-limit"
    ],
    "links": {
      "prereq": [
        "D2.7.5"
      ],
      "related": [
        "C2.7.2"
      ],
      "problems": [
        "E2.7.1",
        "E2.7.2",
        "E2.7.3",
        "E2.7.4"
      ]
    },
    "body": "<p>命题\\(2.7.1. X \\subset \\mathbb{R}\\) 上的单调函数只可能有第一类间断点.</p>",
    "proof": "<p>不仿设\\(f\\) 单调递增. 假设\\(x_{0} \\in X\\) 为\\(f\\) 的一个间断点, 并且是\\(X \\cap (-\\infty , x_{0}]\\) 的极限点. 我们来证明\\(\\lim _{x\\to x^{-}0}f(x)\\) 存在. 记\\[M =\\sup _{X\\ni x<x_{0}}f(x).\\]则对任意给定的\\(\\varepsilon > 0,\\) 存在\\(x_{1} \\in X \\cap (-\\infty , x_{0})\\) 使得\\[M -\\varepsilon < f(x_{1}) \\leqslant M.\\]取\\(\\delta = x_{0} -x_{1},\\) 则由\\(f\\) 的单调递增性我们得到\\[\\begin{gathered}M -\\varepsilon < f(x_{1}) \\leqslant f(x) \\leqslant M,\\forall x \\in X \\cap (x_{0} -\\delta ,\\\\x_{0}).\\end{gathered}\\]由此即知\\(\\lim _{x\\to x^{-}0}f(x) = M.\\) 如果\\(x_{0} \\in X\\) 是\\(X \\cap [x_{0}, +\\infty )\\) 的极限点, 则可同理证明存在极限\\[\\lim _{x\\to x^{+}0}f(x) =\\inf _{x_{0}<x\\in X}f(x).\\]因此\\(x_{0} \\in X\\) 为\\(f\\) 的第一类间断点.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "C2.7.2",
    "kind": "cor",
    "section": "s2.7",
    "order": 70,
    "label": "推论 2.7.2",
    "title": "单调函数的间断点至多可数",
    "source": "讲义 p.65",
    "sourcePages": [
      75
    ],
    "sourceFormat": "latex",
    "idea": [
      "每个间断点对应一个非空开区间 (f(x−),f(x+))；单调性保证这些区间两两不交。每个区间取一个有理数，即把间断点集嵌入 Q。"
    ],
    "techniques": [
      "tech-rational-selection",
      "tech-countable"
    ],
    "links": {
      "prereq": [
        "P2.7.1"
      ],
      "related": [
        "T2.7.3"
      ],
      "problems": [
        "E2.7.1",
        "E2.7.2",
        "E2.7.3",
        "E2.7.4"
      ]
    },
    "body": "<p>单调函数的间断点构成的集合至多是一个可数集.</p>",
    "proof": "<p>不妨假设\\(f\\) 为\\(X \\subset \\mathbb{R}\\) 上的单调递增函数, 则由上述命题可知它只可能有第一类间断点. 记\\(f\\)的间断点构成的集合为\\(I.\\) 在这些间断点处我们有左、右极限\\[f(x-) = \\lim _{z\\to x^{-}}f(z),f(x+) = \\lim _{z\\to x^{+}}f(z),\\forall x \\in I.\\]上面记号中, 如果\\(x\\) 不是\\(X \\cap (-\\infty , x)\\) 的极限点, 则记\\(f(x-) = f(x),\\) 而如果\\(x\\) 不是\\(X \\cap (x, +\\infty )\\)的极限点, 则记\\(f(x+) = f(x).\\) 由此我们得到一簇两两互不相交的有理数集\\(\\mathbb{Q}\\) 的非空子集\\[(f(x-), f(x+)) \\cap \\mathbb{Q},x \\in I.\\]由选择公理可知存在从由这些\\(\\mathbb{Q}\\) 的非空子集构成的集合\\(A\\) 到\\(\\mathbb{Q}\\) 的一个单射, 从而\\(I\\) 至多是一可数集. 推论得证.</p><p>下面我们来看连续函数的基本性质.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T2.7.3",
    "kind": "thm",
    "section": "s2.7",
    "order": 80,
    "label": "定理 2.7.3",
    "title": "连续的局部有界与保号",
    "source": "讲义 p.65",
    "sourcePages": [
      75
    ],
    "sourceFormat": "latex",
    "idea": [
      "连续就是函数极限等于该点函数值。取 ε=1 得局部有界；若 f(x₀)>0，取 ε=f(x₀)/2 得局部保号。"
    ],
    "techniques": [
      "tech-eps-delta"
    ],
    "links": {
      "prereq": [
        "C2.7.2"
      ],
      "related": [
        "T2.7.4"
      ],
      "problems": [
        "E2.7.1",
        "E2.7.2",
        "E2.7.3",
        "E2.7.4"
      ]
    },
    "body": "<p>设函数\\(f : X \\to \\mathbb{R}\\) 在\\(x_{0} \\in X\\) 处连续, 则我们有</p><ol class=\"tex-enumerate\" start=\"1\"><li><p>存在\\(\\delta > 0\\) 使得\\(f\\) 在\\(U_{X}(x_{0}, \\delta )\\) 上有界.</p></li><li><p>如果\\(f(x_{0}) > 0,\\) 则存在\\(\\delta > 0\\) 使得在\\(U_{X}(x_{0}, \\delta )\\) 上\\(f(x) > 0.\\)</p></li></ol>",
    "proof": "<p>连续给出 lim_{x→x₀}f(x)=f(x₀)。取 ε=1，存在 δ₁>0，使 x∈U_X(x₀,δ₁) 时 |f(x)-f(x₀)|<1，从而 |f(x)|≤|f(x₀)|+1，故局部有界。</p><p>若 f(x₀)>0，取 ε=f(x₀)/2，存在 δ₂>0，使 x∈U_X(x₀,δ₂) 时 |f(x)-f(x₀)|<f(x₀)/2，因此 f(x)>f(x₀)/2>0。</p>",
    "proofSrc": "own"
  },
  {
    "id": "T2.7.4",
    "kind": "thm",
    "section": "s2.7",
    "order": 90,
    "label": "定理 2.7.4",
    "title": "连续函数的四则运算",
    "source": "讲义 p.65",
    "sourcePages": [
      75
    ],
    "sourceFormat": "latex",
    "idea": [
      "逐点把连续改写为极限等式，再使用函数极限的四则运算法则。商的情形还要局部分母非零。"
    ],
    "techniques": [
      "tech-limit-arithmetic"
    ],
    "links": {
      "prereq": [
        "T2.7.3"
      ],
      "related": [
        "T2.7.5"
      ],
      "problems": [
        "E2.7.1",
        "E2.7.2",
        "E2.7.3",
        "E2.7.4"
      ]
    },
    "body": "<p>设函数\\(f, g : X \\to \\mathbb{R}\\) 在\\(x_{0} \\in X\\) 处连续, 则对任意实数\\(\\alpha , \\beta ,\\) 函数\\(\\alpha f + \\beta g, f \\cdot g\\) 在\\(x_{0}\\)</p><p>处连续. 又若对任意\\(x \\in X\\) 成立\\(g(x) \\ne 0,\\) 则\\(f/g\\) 也在\\(x_{0}\\) 处连续.</p>",
    "proof": "<p>在 x₀ 处连续意味着 f(x)→f(x₀)、g(x)→g(x₀)（x→x₀）。由函数极限的线性运算与乘法法则，αf+βg→αf(x₀)+βg(x₀)，fg→f(x₀)g(x₀)，所以它们在 x₀ 连续。若 g 处处非零，则 g(x₀)≠0，由函数极限的商法则，f/g→f(x₀)/g(x₀)，故商也连续。</p>",
    "proofSrc": "own"
  },
  {
    "id": "T2.7.5",
    "kind": "thm",
    "section": "s2.7",
    "order": 100,
    "label": "定理 2.7.5",
    "title": "连续函数的复合",
    "source": "讲义 p.65",
    "sourcePages": [
      75
    ],
    "sourceFormat": "latex",
    "idea": [
      "外层连续控制 |g(y)-g(y₀)|，内层连续控制 |f(x)-f(x₀)|；与复合极限相比，此处允许并自然包含 x=x₀。"
    ],
    "techniques": [
      "tech-composition-limit"
    ],
    "links": {
      "prereq": [
        "T2.7.4"
      ],
      "related": [],
      "problems": [
        "E2.7.1",
        "E2.7.2",
        "E2.7.3",
        "E2.7.4"
      ]
    },
    "body": "<p>设函数\\(f : X \\to \\mathbb{R}\\) 在\\(x_{0} \\in X\\) 处连续, 函数\\(g: Y \\to \\mathbb{R}\\) 在\\(y_{0} = f(x_{0})\\) 处连续, 并且</p><p>\\(f(X) \\subset Y .\\) 则函数\\(g \\circ f : X \\to \\mathbb{R}\\) 也在\\(x_{0}\\) 处连续.</p><p>由上述定理可知, 由多项式函数, 三角函数, 指数函数, 对数函数, 函数\\(f(x) = |x|\\) 之间通过有限多次的四则运算及复合运算得到的函数(称为初等函数) 在其定义域内是连续的. 例如\\(e^{|\\sin x|},\\)\\[\\cos (\\log x) (x \\in \\mathbb{R}_{+}).\\]</p><p>上述关于函数在某一点的连续性的概念可以推广到左连续和右连续的概念. 例如对于定义在\\(X\\)上的函数\\(f,\\) 我们称其在\\(x_{0} \\in X\\) 处是左连续的, 如果函数\\(f|_{X\\cap (-\\infty ,x_{0}]}\\) 在\\(x_{0}\\) 处连续.</p>",
    "proof": "<p>任给 ε>0，由 g 在 y₀=f(x₀) 连续，存在 η>0，使 y∈U_Y(y₀,η) 时 |g(y)-g(y₀)|<ε。再由 f 在 x₀ 连续，存在 δ>0，使 x∈U_X(x₀,δ) 时 f(x)∈U_Y(y₀,η)。因此 |g(f(x))-g(f(x₀))|<ε，故 g∘f 在 x₀ 连续。</p>",
    "proofSrc": "own"
  },
  {
    "id": "T2.8.1",
    "kind": "thm",
    "section": "s2.8",
    "order": 10,
    "label": "定理 2.8.1（零值定理）",
    "title": "零值定理",
    "source": "讲义 p.66",
    "sourcePages": [
      76
    ],
    "sourceFormat": "checked",
    "idea": [
      "设 f(a)<0，取负值集 A 的上确界 x₀。右侧函数值非负给出 f(x₀)≥0；从 A 中取点列逼近又给出 f(x₀)≤0，两向夹出零点。"
    ],
    "techniques": [
      "tech-supinf",
      "tech-two-sided"
    ],
    "links": {
      "prereq": [
        "D2.7.1",
        "T1.1.1"
      ],
      "related": [
        "T2.8.2",
        "C2.8.3"
      ],
      "problems": [
        "E2.8.1",
        "E2.8.2",
        "E2.8.3",
        "E2.8.4"
      ]
    },
    "body": "<p>设 \\(f\\) 为定义在闭区间 \\([a,b]\\) 上的连续函数，\\(f(a)f(b)<0\\)，则存在 \\(x_0\\in(a,b)\\) 使得 \\(f(x_0)=0\\)。</p>",
    "proof": "<p>不仿假设 \\(f(a)<0\\)。定义集合</p>\\[A:=\\{x\\in[a,b]\\mid f(x)<0\\},\\]<p>则 \\(a\\in A\\)，\\(b\\notin A\\)。记 \\(x_0=\\sup A\\)，我们断言 \\(f(x_0)=0\\)。首先，由于</p>\\[f(x)\\ge0,\\;\\forall x_0<x\\le b,\\]<p>我们有</p>\\[f(x_0)=\\lim_{x\\to x_0^+}f(x)\\ge0.\\]<p>由此我们也可知 \\(x_0\\in(a,b]\\) 且 \\(x_0\\notin A\\)。又由 \\(x_0\\) 的定义可知存在 \\((a,x_0)\\) 中的点列 \\(\\{x_n\\}\\) 使得</p>\\[\\lim_{n\\to\\infty}x_n=x_0.\\]<p>由于</p>\\[f(x_n)<0,\\;\\forall n\\ge1,\\]<p>因此</p>\\[f(x_0)=\\lim_{n\\to\\infty}f(x_n)\\le0.\\]<p>于是我们得到 \\(f(x_0)=0\\) 并且 \\(x_0\\in(a,b)\\)。定理证毕。</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "T2.8.2",
    "kind": "thm",
    "section": "s2.8",
    "order": 20,
    "label": "定理 2.8.2（介值定理）",
    "title": "介值定理",
    "source": "讲义 p.66–67",
    "sourcePages": [
      76,
      77
    ],
    "sourceFormat": "latex",
    "idea": [
      "构造辅助函数 g=f-c，把“取到中间值”化成“有零点”；端点已经取到 c 的情形单独处理。"
    ],
    "techniques": [
      "tech-aux-function"
    ],
    "links": {
      "prereq": [
        "T2.8.1"
      ],
      "related": [
        "C2.8.3"
      ],
      "problems": [
        "E2.8.1",
        "E2.8.2",
        "E2.8.3",
        "E2.8.4"
      ]
    },
    "body": "<p>设\\(f \\in C([a, b]),\\) 则对介于\\(f(a)\\) 和\\(f(b)\\) 之间的任意实数\\(c,\\) 存在\\(x_{0} \\in [a, b]\\)</p><p>使得\\(c = f(x_{0}).\\)</p>",
    "proof": "<p>定义\\([a, b]\\) 上的函数\\(g\\) 使得\\(g(x) = f(x) -c.\\) 如果有\\(g(a)\\) 或\\(g(b) = 0,\\) 则\\(x_{0} = a\\) 或\\(x_{0} = b\\) 满足定理要求. 现设\\(g(a), g(b) \\ne 0,\\) 则\\(g(a)g(b) < 0,\\) 故由零值定理可知存在\\(x_{0} \\in (a, b)\\) 使得\\(g(x_{0}) = 0,\\)此即\\(c = f(x_{0}).\\) 定理得证.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "C2.8.3",
    "kind": "cor",
    "section": "s2.8",
    "order": 30,
    "label": "推论 2.8.3",
    "title": "连续单射等价于严格单调",
    "source": "讲义 p.67",
    "sourcePages": [
      77
    ],
    "sourceFormat": "latex",
    "idea": [
      "若不严格单调，就能找到三点使函数图像出现折返。介值定理迫使某个函数值在不同点重复，违背单射。反方向由严格单调直接得到。"
    ],
    "techniques": [
      "tech-intermediate-value",
      "tech-contradiction"
    ],
    "links": {
      "prereq": [
        "T2.8.2"
      ],
      "related": [
        "P2.8.4"
      ],
      "problems": [
        "E2.8.1",
        "E2.8.2",
        "E2.8.3",
        "E2.8.4"
      ]
    },
    "body": "<p>设\\(f \\in C([a, b]),\\) 则\\(f : [a, b] \\to \\mathbb{R}\\) 为单射当且仅当\\(f\\) 是严格单调递增或严格单调递减</p><p>的.</p>",
    "proof": "<p>设\\(f\\) 为一单射, 假如它不是严格单调的, 则存在\\([a, b]\\) 中的点\\(x_{1} < x_{2} < x_{3}\\) 使得\\(f(x_{1})\\) 介于\\(f(x_{2}), f(x_{3})\\) 之间或\\(f(x_{3})\\) 介于\\(f(x_{1}), f(x_{2})\\) 之间. 由连续函数的介值定理可知存在\\(\\xi \\in [a, b]\\) 使得\\(\\xi = x_{1}\\) 并且\\(f(\\xi ) = f(x_{1}),\\) 或者存在\\(\\xi \\in [a, b]\\) 使得\\(\\xi = x_{3}\\) 并且\\(f(\\xi ) = f(x_{3}),\\) 而这与\\(f\\) 是单射的假设矛盾. 因此\\(f\\) 是严格单调递增或严格单调递减的. 另一方面, 如果\\(f\\) 是严格单调的, 则显然是单射. 推论证毕.</p><p>利用连续函数的介值定理以及单调函数间断点的性质我们也可以得到如下命题.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "P2.8.4",
    "kind": "prop",
    "section": "s2.8",
    "order": 40,
    "label": "命题 2.8.4",
    "title": "单调函数连续的判定",
    "source": "讲义 p.67",
    "sourcePages": [
      77
    ],
    "sourceFormat": "latex",
    "idea": [
      "单调函数的跳跃由左右极限差刻画；值域无缺口正好排除所有跳跃。连续性因此等价于端点值之间的每个值都被取到。"
    ],
    "techniques": [
      "tech-mono-limit",
      "tech-intermediate-value"
    ],
    "links": {
      "prereq": [
        "C2.8.3"
      ],
      "related": [
        "P2.8.5"
      ],
      "problems": [
        "E2.8.1",
        "E2.8.2",
        "E2.8.3",
        "E2.8.4"
      ]
    },
    "body": "<p>区间\\([a, b]\\) 上的单调函数连续当且仅当\\(f([a, b])\\) 是一个以\\(f(a), f(b)\\) 为端点的闭区间.</p>",
    "proof": "<p>不妨设 f 单调递增。若 f 连续，介值定理说明 f([a,b]) 包含 f(a) 与 f(b) 之间的每个值；单调性又保证值不越出该区间，故值域恰为 [f(a),f(b)]。</p><p>反之，设值域为该闭区间。任取 x₀∈(a,b)，单调性给出左极限 L≤f(x₀)≤R（右极限）。若 L<f(x₀)，则 (L,f(x₀)) 中的值不能由 x<x₀ 取得，也不能由 x≥x₀ 取得，与值域为完整区间矛盾，故 L=f(x₀)；同理 R=f(x₀)。因此 f 在 x₀ 连续，端点分别用单侧极限同理证明。</p>",
    "proofSrc": "own"
  },
  {
    "id": "P2.8.5",
    "kind": "prop",
    "section": "s2.8",
    "order": 50,
    "label": "命题 2.8.5",
    "title": "严格单调连续函数的反函数",
    "source": "讲义 p.67",
    "sourcePages": [
      77
    ],
    "sourceFormat": "latex",
    "idea": [
      "介值定理给出值域为闭区间，严格单调给出反函数及其单调性；若反函数有跳跃，值域就会留下缺口，与原函数定义域是区间矛盾。"
    ],
    "techniques": [
      "tech-inverse-continuity"
    ],
    "links": {
      "prereq": [
        "P2.8.4"
      ],
      "related": [
        "T2.8.6"
      ],
      "problems": [
        "E2.8.1",
        "E2.8.2",
        "E2.8.3",
        "E2.8.4"
      ]
    },
    "body": "<p>设\\(f\\) 为闭区间\\([a, b]\\) 上严格单调的连续函数, 则\\(f([a, b])\\) 为一闭区间并且\\(f^{-1}\\) 是\\(f([a, b])\\)</p><p>上严格单调的连续函数.</p>",
    "proof": "<p>不妨设 f 严格递增。介值定理给出 f([a,b])=[f(a),f(b)]，严格单射性给出反函数 f⁻¹，且 f⁻¹ 也严格递增。若 f⁻¹ 在某点 y₀ 不连续，则其左右极限之间有一个非空开区间 J（端点作单侧讨论）。对 J 中的 x，除至多一个例外点外，f(x) 不可能等于 [f(a),f(b)] 中的任何值：小于 x 的原像对应函数值小于 y₀，大于 x 的原像对应函数值大于 y₀，而 x 本身至多对应一个值。这与 f 的值域为整个闭区间矛盾，故 f⁻¹ 连续。</p>",
    "proofSrc": "own"
  },
  {
    "id": "E2.8.1",
    "kind": "ex",
    "section": "s2.8",
    "order": 100,
    "label": "例 2.8.1",
    "title": "设 a > 0, a ≠ 1, 则指数函数 ax 是 R 上严格",
    "source": "讲义 p.67",
    "sourcePages": [
      77
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-intermediate-value"
    ],
    "links": {
      "uses": [
        "T2.8.7"
      ],
      "related": [
        "E2.8.1",
        "E2.8.2",
        "E2.8.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(a > 0, a = 1,\\) 则指数函数\\(a^{x}\\) 是\\(\\mathbb{R}\\) 上严格单调的连续函数, 其反函数, 即对数函数</p><p>\\(\\log _{a} x,\\) 是\\(\\mathbb{R}_{+}\\) 上严格单调的连续函数.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T2.8.7"
    ]
  },
  {
    "id": "E2.8.2",
    "kind": "ex",
    "section": "s2.8",
    "order": 110,
    "label": "例 2.8.2",
    "title": "正弦函数 sin x 是 [− π2 , π2 ] 上严格单调递",
    "source": "讲义 p.67",
    "sourcePages": [
      77
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-intermediate-value"
    ],
    "links": {
      "uses": [
        "T2.8.7"
      ],
      "related": [
        "E2.8.1",
        "E2.8.2",
        "E2.8.3"
      ],
      "problems": []
    },
    "problem": "<p>正弦函数\\(\\sin x\\) 是\\([-\\frac{\\pi }{2},\\frac{\\pi }{2}]\\) 上严格单调递增的连续函数, 其反函数\\(\\arcsin x\\) 是\\([-1, 1]\\) 上严</p><p>格单调递增的连续函数.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T2.8.7"
    ]
  },
  {
    "id": "E2.8.3",
    "kind": "ex",
    "section": "s2.8",
    "order": 120,
    "label": "例 2.8.3",
    "title": "利用连续函数的介值定理可知, 实系数多项式",
    "source": "讲义 p.67",
    "sourcePages": [
      77
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-intermediate-value"
    ],
    "links": {
      "uses": [
        "T2.8.7"
      ],
      "related": [
        "E2.8.1",
        "E2.8.2",
        "E2.8.3"
      ],
      "problems": []
    },
    "problem": "<p>利用连续函数的介值定理可知, 实系数多项式</p><p>\\[x^{2n+1} + a_{1}x^{2n} + \\cdots + a_{2n+1},n \\in \\mathbb{N}\\]至少有一个实根.</p><p>我们再来看连续函数的如下重要性质.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T2.8.7"
    ]
  },
  {
    "id": "T2.8.6",
    "kind": "thm",
    "section": "s2.8",
    "order": 60,
    "label": "定理 2.8.6（Weierstrass 最值定理）",
    "title": "Weierstrass 最值定理",
    "source": "讲义 p.67–68",
    "sourcePages": [
      77,
      78
    ],
    "sourceFormat": "checked",
    "idea": [
      "先由局部有界形成开覆盖，用有限子覆盖得到整体有界。令 M=sup f；若永远 f<M，则 1/(M-f) 连续却无界，与刚证的有界性矛盾。"
    ],
    "techniques": [
      "tech-heine-borel",
      "tech-supinf",
      "tech-contradiction"
    ],
    "links": {
      "prereq": [
        "D2.7.1",
        "T1.7.2",
        "T1.1.1"
      ],
      "related": [
        "T3.4.2"
      ],
      "problems": [
        "E2.8.1",
        "E2.8.2",
        "E2.8.3",
        "E2.8.4"
      ]
    },
    "body": "<p>闭区间上的连续函数必取到其最大和最小值。</p>",
    "proof": "<p>设 \\(f\\in C([a,b])\\)，我们先来证明 \\(f\\) 是有界的。由于 \\(f\\) 在其连续点附近有界（见定理 2.7.3），故对任意给定的 \\(x\\in[a,b]\\)，存在 \\(\\delta_x>0\\) 使得 \\(f\\) 在 \\(I_x:=(x-\\delta_x,x+\\delta_x)\\) 上有界。由此我们得到了闭区间 \\([a,b]\\) 的一个开覆盖 \\(\\{I_x\\}_{x\\in[a,b]}\\)。利用有限覆盖定理可知存在有限个开区间 \\(I_{x_1},\\ldots,I_{x_n}\\) 覆盖了 \\([a,b]\\)，而 \\(f\\) 在这些开区间上有界，故它在 \\([a,b]\\) 上也有界。现记</p>\\[M=\\sup_{x\\in[a,b]}f(x):=\\sup\\{f(x)\\mid x\\in[a,b]\\}.\\]<p>我们断言存在 \\(x_0\\in[a,b]\\) 使得 \\(f(x_0)=M\\)。我们用反证法来证明这一断言。假如在 \\([a,b]\\) 上 \\(f(x)\\ne M\\)，则我们就有 \\([a,b]\\) 上的连续函数</p>\\[g(x)=\\frac1{f(x)-M}.\\]<p>由上面的讨论可知，\\(g\\) 在 \\([a,b]\\) 上有界。而另一方面，由 \\(M\\) 的定义我们也知道 \\(g\\) 是无界的，从而导致矛盾。因此必存在 \\(x_0\\in[a,b]\\) 使得 \\(M=f(x_0)\\)。同理可证 \\(f\\) 在 \\([a,b]\\) 上取到最小值 \\(m=\\inf\\limits_{x\\in[a,b]}f(x)\\)。定理证毕。</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "D2.8.1",
    "kind": "def",
    "section": "s2.8",
    "order": 70,
    "label": "定义 2.8.1",
    "title": "一致连续",
    "source": "讲义 p.68",
    "sourcePages": [
      78
    ],
    "sourceFormat": "latex",
    "idea": [
      "一致连续的 δ 只依赖 ε，不依赖所考察的点。否定时常构造 xₙ,yₙ：|xₙ-yₙ|→0，而函数值差始终保持固定正下界。"
    ],
    "techniques": [
      "tech-intermediate-value"
    ],
    "links": {
      "prereq": [
        "T2.8.6"
      ],
      "related": [
        "T2.8.7"
      ],
      "problems": [
        "E2.8.1",
        "E2.8.2",
        "E2.8.3",
        "E2.8.4"
      ]
    },
    "body": "<p>称函数\\(f : X \\to \\mathbb{R}\\) 在其定义域上是一致连续的, 如果对任意给定的\\(\\varepsilon > 0,\\) 存在\\(\\delta > 0\\)</p><p>使得对任意\\(x_{1}, x_{2} \\in X,\\) 只要\\(|x_{1} -x_{2}| < \\delta\\) 就有\\[|f(x_{1}) -f(x_{2})| < \\varepsilon .\\]</p>"
  },
  {
    "id": "E2.8.4",
    "kind": "ex",
    "section": "s2.8",
    "order": 130,
    "label": "例 2.8.4",
    "title": "定义在 (0, 1) 上的函数 f (x) = x1 及 f (",
    "source": "讲义 p.68",
    "sourcePages": [
      78
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-intermediate-value"
    ],
    "links": {
      "uses": [
        "T2.8.7"
      ],
      "related": [
        "E2.8.1",
        "E2.8.2",
        "E2.8.3"
      ],
      "problems": []
    },
    "problem": "<p>定义在\\((0, 1)\\) 上的函数\\(f(x) =\\frac{1}{x}\\) 及\\(f(x) = \\sin \\frac{1}{x}\\) 不是一致连续的.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T2.8.7"
    ]
  },
  {
    "id": "E2.8.5",
    "kind": "ex",
    "section": "s2.8",
    "order": 140,
    "label": "例 2.8.5",
    "title": "定义在 R 上的函数 f (x) = x 是一致连续的, 但是函",
    "source": "讲义 p.68",
    "sourcePages": [
      78
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-intermediate-value"
    ],
    "links": {
      "uses": [
        "T2.8.7"
      ],
      "related": [
        "E2.8.1",
        "E2.8.2",
        "E2.8.3"
      ],
      "problems": []
    },
    "problem": "<p>定义在\\(\\mathbb{R}\\) 上的函数\\(f(x) = x\\) 是一致连续的, 但是函数\\(f(x) = x^{2}\\) 却不是, 这是因为如果</p><p>我们取\\(x_{n} = \\sqrt {n + 1}, y_{n} = \\sqrt {n},\\) 则\\[\\begin{gathered}f(x_{n}) -f(y_{n}) = n + 1 -n = 1,\\\\(\\sqrt {n + 1} -\\sqrt {n}) = \\lim _{n\\to \\infty }1/(\\sqrt {n + 1 +} \\sqrt {n}) = 0.\\end{gathered}\\]而\\(\\lim _{n\\to \\infty }\\)</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T2.8.7"
    ]
  },
  {
    "id": "E2.8.6",
    "kind": "ex",
    "section": "s2.8",
    "order": 150,
    "label": "例 2.8.6",
    "title": "定义在 R 上的函数 f (x) = x sin x 不是一致连",
    "source": "讲义 p.68",
    "sourcePages": [
      78
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-intermediate-value"
    ],
    "links": {
      "uses": [
        "T2.8.7"
      ],
      "related": [
        "E2.8.1",
        "E2.8.2",
        "E2.8.3"
      ],
      "problems": []
    },
    "problem": "<p>定义在\\(\\mathbb{R}\\) 上的函数\\(f(x) = x \\sin x\\) 不是一致连续的, 因为如果取\\(x_{n} = 2n\\pi , y_{n} = 2n\\pi +\\frac{1}{n},\\)</p><p>则我们有\\[\\begin{gathered}\\lim _{n\\to \\infty }|x_{n} -y_{n}| = 0,\\lim _{n\\to \\infty }|f(x_{n}) -f(y_{n})| =\\\\2\\pi .\\end{gathered}\\]</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T2.8.7"
    ]
  },
  {
    "id": "T2.8.7",
    "kind": "thm",
    "section": "s2.8",
    "order": 80,
    "label": "定理 2.8.7（Heine-Cantor）",
    "title": "Heine–Cantor 一致连续定理",
    "source": "讲义 p.68–69",
    "sourcePages": [
      78,
      79
    ],
    "sourceFormat": "checked",
    "idea": [
      "每点连续给出局部 δₓ；把邻域半径减半后形成开覆盖，取有限子覆盖，再取有限个半径的最小值。这个统一的 δ 控制任意两点。"
    ],
    "techniques": [
      "tech-heine-borel",
      "tech-uniform-delta"
    ],
    "links": {
      "prereq": [
        "D2.8.1",
        "T1.7.2"
      ],
      "related": [
        "E2.8.7",
        "E2.8.8"
      ],
      "problems": [
        "E2.8.1",
        "E2.8.2",
        "E2.8.3",
        "E2.8.4"
      ]
    },
    "body": "<p>闭区间上的连续函数必一致连续。</p>",
    "proof": "<p>对任意给定的 \\(\\varepsilon>0\\) 以及 \\(x\\in[a,b]\\)，由 \\(f\\) 的连续性可知存在 \\(\\delta_x>0\\) 使得对于任意 \\(t_1,t_2\\in[a,b]\\)，只要 \\(t_1,t_2\\in U_{[a,b]}(x,\\delta_x)\\) 就有</p>\\[|f(t_1)-f(t_2)|<\\varepsilon.\\tag{2.8.1}\\]<p>由此我们得到了 \\([a,b]\\) 的一个开覆盖</p>\\[\\mathcal A=\\{I_x\\}_{x\\in[a,b]},\\; I_x=\\left(x-\\frac12\\delta_x,x+\\frac12\\delta_x\\right).\\]<p>由关于闭区间的有限覆盖定理可知存在 \\(x_1,x_2,\\ldots,x_n\\in[a,b]\\) 使得</p>\\[[a,b]\\subset\\bigcup_{k=1}^n I_{x_k}.\\]<p>现取</p>\\[\\delta=\\min\\left\\{\\frac12\\delta_{x_1},\\ldots,\\frac12\\delta_{x_n}\\right\\}.\\]<p>则对任意给定的 \\(t_1,t_2\\in[a,b]\\)，只要 \\(|t_1-t_2|<\\delta\\)，总存在 \\(k\\in\\{1,2,\\ldots,n\\}\\) 使得</p>\\[t_1,t_2\\in U_{[a,b]}(x_k,\\delta_{x_k}),\\]<p>因此不等式 (2.8.1) 成立，故 \\(f\\) 是一致连续的。</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "E2.8.7",
    "kind": "ex",
    "section": "s2.8",
    "order": 160,
    "label": "例 2.8.7",
    "title": "定义在 (a, b) 上的函数 f 一致连续当且仅当 f 可以延",
    "source": "讲义 p.69",
    "sourcePages": [
      79
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-intermediate-value"
    ],
    "links": {
      "uses": [
        "T2.8.7"
      ],
      "related": [
        "E2.8.1",
        "E2.8.2",
        "E2.8.3"
      ],
      "problems": []
    },
    "problem": "<p>定义在\\((a, b)\\) 上的函数\\(f\\) 一致连续当且仅当\\(f\\) 可以延拓成\\([a, b]\\) 上的连续函数. 这是因为,</p><p>如果\\(f\\) 在\\((a, b)\\) 上一致连续则我们可以利用关于函数极限存在性的Cauchy 收敛准则得知\\[\\lim _{x\\to a^{+}}f(x),\\lim _{x\\to b^{-}}f(x)\\]存在, 故可补充定义\\(f\\) 在\\(a, b\\) 处的取值使其成为\\([a, b]\\) 上的连续函数. 反之利用上述的Heine-Cantor定理即知结论.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T2.8.7"
    ],
    "star": true,
    "starWhy": "把一致连续转化为端点极限存在并连续延拓，再借助闭区间上的 Heine–Cantor，适合反复迁移。"
  },
  {
    "id": "E2.8.8",
    "kind": "ex",
    "section": "s2.8",
    "order": 170,
    "label": "例 2.8.8",
    "title": "设 f ∈ C([a, +∞)) 并且 lim f (x) = ",
    "source": "讲义 p.69",
    "sourcePages": [
      79
    ],
    "sourceFormat": "latex",
    "idea": [
      "先辨认题目所对应的定义或定理，再把关键估计写成可检验的不等式；可点击右侧原理核对条件。"
    ],
    "techniques": [
      "tech-intermediate-value"
    ],
    "links": {
      "uses": [
        "T2.8.7"
      ],
      "related": [
        "E2.8.1",
        "E2.8.2",
        "E2.8.3"
      ],
      "problems": []
    },
    "problem": "<p>设\\(f \\in C([a, +\\infty ))\\) 并且\\(\\lim _{x\\to +\\infty }f(x) = A \\in \\mathbb{R},\\) 则\\(f\\) 在\\([a, +\\infty )\\) 上一致连续.</p><p>证明. 由\\(\\lim _{x\\to +\\infty }f(x) = A\\) 可知对任意给定的\\(\\varepsilon > 0,\\) 存在\\(M > a\\) 使得当\\(x > M\\) 时成立\\[|f(x) -A| < \\frac{\\varepsilon }{2}.\\]又由于\\(f\\) 在\\([a, M + 1]\\) 上一致连续, 故存在\\(\\delta \\in (0, 1)\\) 使得当\\(x_{1}, x_{2} \\in [a, M + 1]\\) 且\\(|x_{1} -x_{2}| < \\delta\\) 时有\\[|f(x_{1}) -f(x_{2})| < \\varepsilon .\\]由于当\\(x_{1}, x_{2} \\in [a, +\\infty )\\) 且\\(|x_{1} -x_{2}| < \\delta\\) 时, 总有\\(x_{1}, x_{2} \\in [a, M + 1]\\) 或者\\(x_{1}, x_{2} \\in [M, +\\infty ),\\) 故此时必成立\\[|f(x_{1}) -f(x_{2})| < \\varepsilon .\\]因此\\(f\\) 在\\([a, +\\infty )\\) 上一致连续.</p>",
    "exampleContainsSolution": true,
    "uses": [
      "T2.8.7"
    ],
    "star": true,
    "starWhy": "用重叠的有限区间与无穷尾部各取一个 δ/界，是无穷区间一致连续的典型分段法。"
  },
  {
    "id": "D2.9.1",
    "kind": "def",
    "section": "s2.9",
    "order": 10,
    "label": "定义 2.9.1",
    "title": "函数的上极限与下极限",
    "source": "讲义 p.71",
    "sourcePages": [
      81
    ],
    "sourceFormat": "latex",
    "idea": [
      "先逐字核对定义中的对象、量词和适用集合，再通过右侧相关原理检查它与其他概念的衔接。"
    ],
    "techniques": [
      "tech-limsup"
    ],
    "links": {
      "prereq": [],
      "related": [
        "P2.9.1"
      ],
      "problems": []
    },
    "body": "<p>我们将\\(\\sup E\\) 及\\(\\inf E\\) 分别称为当\\(x \\to x_{0}\\) 时\\(f\\) 的上极限与下极限, 并分别将之记为</p><p>\\(f(x)\\) 或lim sup\\[\\begin{gathered}\\lim _{x\\to x_{0}}x\\to x_{0}f(x),\\\\\\frac{\\lim }{x\\to x_{0}}_{x\\to x_{0}}f(x).\\end{gathered}\\]</p><p>\\(f(x)\\) 或lim inf</p>"
  },
  {
    "id": "P2.9.1",
    "kind": "prop",
    "section": "s2.9",
    "order": 20,
    "label": "命题 2.9.1",
    "title": "上下极限的 ε 刻画",
    "source": "讲义 p.71–72",
    "sourcePages": [
      81,
      82
    ],
    "sourceFormat": "latex",
    "idea": [
      "先核对假设与结论，再观察证明中使用了哪一条前置原理；书写时把存在性、任意性和局部范围分别交代清楚。"
    ],
    "techniques": [
      "tech-limsup"
    ],
    "links": {
      "prereq": [
        "D2.9.1"
      ],
      "related": [
        "P2.9.2"
      ],
      "problems": []
    },
    "body": "<p>\\[\\begin{gathered}(1) \\sup E, \\inf E \\in E.\\\\(2) \\alpha = \\lim _{x\\to x_{0}}\\end{gathered}\\]</p><p>\\(f(x) \\in \\mathbb{R}\\) 当且仅当对任意给定的\\(\\varepsilon > 0,\\) 存在\\(x_{0}\\) 的去心邻域\\(U,\\) 使得当\\(x \\in U\\) 时</p><p>总有\\(f(x) < \\alpha + \\varepsilon ;\\) 而对任意给定的\\(\\varepsilon > 0\\) 以及\\(x_{0}\\) 的任一去心邻域\\(V ,\\) 总存在\\(x \\in V\\) 使得\\[\\begin{gathered}f(x) > \\alpha -\\varepsilon .\\\\(3) \\beta = \\frac{\\lim }{x\\to x_{0}}\\end{gathered}\\]</p><p>\\(f(x) \\in \\mathbb{R}\\) 当且仅当对任意给定的\\(\\varepsilon > 0,\\) 存在\\(x_{0}\\) 的去心邻域\\(U,\\) 使得当\\(x \\in U\\) 时</p><p>总有\\(f(x) > \\beta -\\varepsilon ;\\) 而对任意给定的\\(\\varepsilon > 0\\) 以及\\(x_{0}\\) 的任一去心邻域\\(V ,\\) 总存在\\(x \\in V\\) 使得\\[f(x) < \\beta + \\varepsilon .\\]</p>",
    "proof": "<p>我们不妨假设\\(x_{0} \\in \\mathbb{R}.\\)(1) 若\\(\\sup E = +\\infty ,\\) 则\\(f(x)\\) 在\\(x_{0}\\) 的任一去心邻域内无上界, 由此可知存在\\(X\\) 中趋于\\(x_{0}\\) 的数列\\(\\{x_{n}\\}\\) 使得\\(\\lim ^{n\\to \\infty }f(x_{n}) = +\\infty ,\\) 故\\(+\\infty \\in E.\\)</p><p>若\\(\\sup E = -\\infty ,\\) 则\\(E = \\{-\\infty \\},\\) 从而\\(\\lim ^{x\\to x_{0}} f(x) = -\\infty ,\\) 故我们也有\\(\\sup E \\in E.\\)</p><p>现设\\(\\sup E = a_{0} \\in \\mathbb{R},\\) 则对任意给定的\\(n \\in \\mathbb{N},\\) 存在\\(a_{n} \\in E\\) 使得\\[a_{0} -\\frac{1}{n} < a_{n} \\leqslant a_{0}.\\]由部分极限\\(a_{n}\\) 的定义可知存在\\(x_{n} \\in X\\) 使得\\[0 < |x_{n} -x_{0}| < \\frac{1}{n},|f(x_{n}) -a_{0}| < \\frac{1}{n}.\\]由此我们得到\\(X \\setminus \\{x_{0}\\}\\) 中的数列\\(\\{x_{n}\\}\\) 使得\\[\\lim _{n\\to \\infty }x_{n} = x_{0},\\lim _{n\\to \\infty }f(x_{n}) = a_{0},\\]因此\\(a_{0} \\in E.\\) 至此我们证明了\\(\\sup E \\in E,\\) 同理可证\\(\\inf E \\in E.\\)(2) 我们来证明必要性, 充分性显然成立. 假设对某一\\(\\varepsilon > 0\\) 不存在\\(\\delta > 0,\\) 使得当\\(x \\in \\mathring U_{X}(x_{0}, \\delta )\\) 时\\(f(x) < \\alpha + \\varepsilon .\\) 则对任意给定的\\(n \\in \\mathbb{N},\\) 存在\\(x_{n} \\in \\mathring U_{X}(x_{0},\\frac{1}{n})\\) 使得\\(f(x_{n}) \\geqslant \\alpha + \\varepsilon .\\) 数列\\(\\{f(x_{n})\\}\\) 必有子列收敛于某一\\(y_{0} \\in \\mathbb{R}\\) 或者趋于\\(+\\infty ,\\) 我们记之为\\(\\{f(x_{k_{n}})\\}.\\) 而由上述构造可知\\(\\{x_{k_{n}}\\}\\) 收敛于\\(x_{0},\\)由此我们得知\\(y_{0} \\in E\\) 或者\\(+\\infty \\in E.\\) 而\\[\\begin{gathered}y_{0} \\geqslant \\alpha + \\varepsilon > \\alpha = \\sup E,+\\infty > \\alpha +\\\\\\varepsilon > \\alpha = \\sup E,\\end{gathered}\\]</p><p>由此导致矛盾, 因此必存在\\(\\delta > 0\\) 使得当\\(x \\in \\mathring U_{X}(x_{0}, \\delta )\\) 时总有\\(f(x) < \\alpha + \\varepsilon .\\)</p><p>另一方面, 对任意给定的\\(\\varepsilon > 0\\) 以及\\(\\delta > 0,\\) 由于存在\\(X \\setminus \\{x_{0}\\}\\) 中收敛于\\(x_{0}\\) 的点列\\(\\{x_{n}\\}\\) 使得\\(\\lim _{n\\to \\infty }f(x_{n}) = \\alpha ,\\) 故存在\\(N \\in \\mathbb{N}\\) 使得\\(x_{N} \\in \\mathring U_{X}(x_{0}, \\delta )\\) 并且\\(f(x_{N}) > \\alpha -\\varepsilon .\\) 因此必要性得证.(3) 与上述性质(2) 的证明类似.命题证毕.</p>",
    "proofSrc": "textbook"
  },
  {
    "id": "P2.9.2",
    "kind": "prop",
    "section": "s2.9",
    "order": 30,
    "label": "命题 2.9.2",
    "title": "上下极限与振幅",
    "source": "讲义 p.72–73",
    "sourcePages": [
      82,
      83
    ],
    "sourceFormat": "checked",
    "idea": [
      "先核对假设与结论，再观察证明中使用了哪一条前置原理；书写时把存在性、任意性和局部范围分别交代清楚。"
    ],
    "techniques": [
      "tech-limsup"
    ],
    "links": {
      "prereq": [
        "P2.9.1"
      ],
      "related": [],
      "problems": []
    },
    "body": "<p>设\\(x_0\\in\\mathbb R\\), 则我们有关于函数上、下极限的如下性质:\\[(1)\\ \\varlimsup_{x\\to x_0}f(x)=\\lim_{\\delta\\to0^+}\\sup_{x\\in\\mathring U_X(x_0,\\delta)}f(x),\\;(2)\\ \\varliminf_{x\\to x_0}f(x)=\\lim_{\\delta\\to0^+}\\inf_{x\\in\\mathring U_X(x_0,\\delta)}f(x),\\]\\[(3)\\ \\varlimsup_{x\\to x_0}f(x)-\\varliminf_{x\\to x_0}f(x)=\\mathring\\omega(f;x_0).\\]注2.9.1. 在(2.7.1),(2.7.2)中定义\\(\\omega(f;x_0,\\delta)\\)以及\\(\\omega(f;x_0)\\)时, 我们是考虑\\(f\\)在\\(U_X(x_0,\\delta)\\)上的取值. 而对于在上面命题的性质(3)以及下面的证明中出现的\\(\\mathring\\omega(f;x_0,\\delta)\\)以及\\(\\mathring\\omega(f;x_0)\\), 我们考虑的是\\(f\\)在\\(\\mathring U_X(x_0,\\delta)\\)上的取值.</p><p>注2.9.2. 如果\\(x_0=+\\infty\\), 则我们有\\[(1)\\ \\varlimsup_{x\\to x_0}f(x)=\\lim_{M\\to+\\infty}\\sup_{x\\in X\\cap(M,+\\infty)}f(x),\\;(2)\\ \\varliminf_{x\\to x_0}f(x)=\\lim_{M\\to+\\infty}\\inf_{x\\in X\\cap(M,+\\infty)}f(x).\\]当\\(x_0=-\\infty\\)时, 我们有类似的结论.</p>",
    "proof": "<p>(1) 我们分三种情形来论证.</p><p>(a) 如果\\(\\varlimsup_{x\\to x_0}f(x)=+\\infty\\), 则由上面命题的证明可知存在\\(X\\setminus\\{x_0\\}\\)中收敛于\\(x_0\\)的数列\\(\\{x_n\\}\\)使得\\(\\lim_{n\\to\\infty}f(x_n)=+\\infty\\). 故对任意\\(\\delta>0\\)我们有\\[\\sup_{x\\in\\mathring U_X(x_0,\\delta)}f(x)=+\\infty,\\]因此命题的性质(1)成立.</p><p>b) 如果\\(\\varlimsup_{x\\to x_0}f(x)=-\\infty\\), 则此时\\(\\lim_{x\\to x_0}f(x)=-\\infty\\), 故所证结论显然也成立.</p><p>c) 现设\\(\\varlimsup_{x\\to x_0}f(x)=\\alpha\\in\\mathbb R\\), 则由命题2.9.1可知, 对任意给定的\\(\\varepsilon>0\\), 存在\\(\\delta_1>0\\), 使得当\\(x\\in\\mathring U_X(x_0,\\delta_1)\\)时总有\\[f(x)<\\alpha+\\varepsilon.\\]从而\\[\\sup_{x\\in\\mathring U_X(x_0,\\delta_1)}f(x)\\leqslant\\alpha+\\varepsilon.\\]另一方面, 同样由命题2.9.1可知对任意\\(\\delta>0\\)成立\\[\\alpha-\\varepsilon\\leqslant\\sup_{x\\in\\mathring U_X(x_0,\\delta)}f(x).\\]由此利用\\(\\sup_{x\\in\\mathring U_X(x_0,\\delta)}f(x)\\)关于\\(\\delta\\)的单调递增性可知当\\(0<\\delta<\\delta_1\\)时总有\\[\\alpha-\\varepsilon\\leqslant\\sup_{x\\in\\mathring U_X(x_0,\\delta)}f(x)<\\alpha+\\varepsilon,\\]因此\\[\\lim_{\\delta\\to0^+}\\sup_{x\\in\\mathring U_X(x_0,\\delta)}f(x)=\\alpha=\\varlimsup_{x\\to x_0}f(x).\\]</p><ol class=\"tex-enumerate\" start=\"2\"><li><p>与上面性质(1)的证明类似.</p></li><li><p>利用等式\\[\\mathring\\omega(f;x_0)=\\lim_{\\delta\\to0^+}\\mathring\\omega(f;x_0,\\delta)=\\lim_{\\delta\\to0^+}\\left(\\sup_{x\\in\\mathring U_X(x_0,\\delta)}f(x)-\\inf_{x\\in\\mathring U_X(x_0,\\delta)}f(x)\\right)\\]以及命题的性质(1),(2)的结论即知. 命题证毕.</p></li></ol>",
    "proofSrc": "textbook"
  },
  {
    "id": "H2.1",
    "kind": "hw",
    "section": "s2.1",
    "order": 500,
    "label": "作业 2.1（整组）",
    "title": "映射的原像、单射与满射",
    "source": "讲义 p.40–41 作业",
    "sourcePages": [
      50,
      51
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>试证明映射\\(f : X \\to Y\\) 是满射当且仅当对任意\\(B \\subset Y\\) 成立\\(f(f^{-1}(B)) = B.\\)</p></li><li><p>试证明映射\\(f : X \\to Y\\) 是双射当且仅当对任意\\(A \\subset X, B \\subset Y\\) 成立\\(f^{-1}(f(A)) = A\\) 以及\\[f(f^{-1}(B)) = B.\\]</p></li><li><p>给定映射\\(f : X \\to Y .\\) 试证明关于\\(f\\) 的如下条件是等价的.</p><p>\\((a) f\\) 是单射;</p><p>(b) 对任意\\(A \\subset X\\) 成立\\(f^{-1}(f(A)) = A;\\)</p><p>(c) 对任意\\(A, B \\subset X\\) 成立\\(f(A \\cap B) = f(A) \\cap f(B);\\)</p><p>(d) 对于\\(A, B \\subset X, f(A) \\cap f(B) = \\varnothing\\)当且仅当\\(A \\cap B = \\varnothing .\\)</p><p>(e) 如果\\(B \\subset A \\subset X,\\) 则\\(f(A \\setminus B) = f(A) \\setminus f(B).\\)</p></li></ol>",
    "idea": [
      "从集合包含关系的两个方向分别证明；涉及单射时比较两个原像，涉及满射时为每个 y 构造原像。"
    ],
    "techniques": [
      "tech-bijection"
    ],
    "uses": [],
    "links": {
      "uses": [
        "D2.1.1",
        "D2.1.2",
        "D2.1.3",
        "D2.1.4"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H2.2",
    "kind": "hw",
    "section": "s2.2",
    "order": 500,
    "label": "作业 2.2（整组）",
    "title": "可数直积、区间等势与幂集",
    "source": "讲义 p.45 作业",
    "sourcePages": [
      55
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>试证明两个可数集的直积也是可数集.</p></li><li><p>试证明如下定义的集合\\(X\\) 与\\(Y\\) 是等势的：\\[\\begin{gathered}(a) X = (0, 1), Y = [0, 1];(b) X = (0, 1) \\cup A, Y = \\mathbb{R};(c) X = \\mathbb{R}, Y =\\\\\\mathbb{R} \\setminus \\mathbb{Q}.\\end{gathered}\\]</p><p>这里\\(A\\) 为\\(\\mathbb{R}\\) 的任一子集.</p></li><li><p>定义集合</p><p>\\(S = \\{(x_{1}, x_{2}, \\cdots ) | x_{i} = 0\\) 或者\\(1, i \\in \\mathbb{N}\\},\\)</p><p>试证明\\(S\\) 与区间\\([0, 1]\\) 是等势的, 并由此证明自然数集\\(\\mathbb{N}\\) 的幂集\\(P(\\mathbb{N})\\) 与\\(\\mathbb{R}\\) 是等势的.</p></li></ol>",
    "idea": [
      "先显式构造双射；不能直接写出时，用双向单射加 Schröder–Bernstein，或用 Cantor 对角法排除双射。"
    ],
    "techniques": [
      "tech-bijection",
      "tech-countable"
    ],
    "uses": [],
    "links": {
      "uses": [
        "D2.2.1",
        "D2.2.2",
        "D2.2.3",
        "T2.2.1"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H2.3",
    "kind": "hw",
    "section": "s2.3",
    "order": 500,
    "label": "作业 2.3（整组）",
    "title": "复合映射不动点与函数对称性",
    "source": "讲义 p.45–46 作业",
    "sourcePages": [
      55,
      56
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>给定函数\\(f : \\mathbb{R} \\to \\mathbb{R},\\) 如果\\(x \\in \\mathbb{R}\\) 满足\\(f(x) = x,\\) 则称\\(x\\) 为\\(f\\) 的一个不动点. 试证明</p><p>1) 如果函数\\(f \\circ f\\) 有唯一的不动点, 则\\(f\\) 也有唯一的不动点.</p><p>2) 如果\\(f \\circ f\\) 仅有两个不动点\\(a, b,\\) 则或者\\(a, b\\) 都是\\(f\\) 的不动点, 或者\\(f(a) = b, f(b) = a.\\)</p></li><li><p>试求下列函数的\\(n\\) 次复合函数:\\[1) f(x) =\\frac{x}{\\sqrt {1 + x^{2}}} ,2) f(x) =\\frac{x}{1 + bx}, b \\ne 0.\\]</p></li><li><p>给定函数\\(f : \\mathbb{R} \\to \\mathbb{R}\\) 以及\\(\\ell > 0.\\) 如果对任意\\(x \\in \\mathbb{R}\\) 成立\\(f(x + \\ell ) = f(x),\\) 则称\\(f\\) 是一个周期</p><p>为\\(\\ell\\)的周期函数. 设\\(a < b,\\) 试证明</p><p>1)如果\\(f\\) 的图像关于直线\\(x = a\\) 对称, 也关于直线\\(x = b\\) 对称, 则\\(f\\) 是以\\(\\ell = 2(b -a)\\) 为</p><p>周期的周期函数.</p><p>2)如果\\(f\\) 的图像关于直线\\(x = a\\) 对称, 也关于点\\((b, y_{0})\\) 对称, 则\\(f\\) 是以\\(\\ell = 4(b -a)\\) 为周</p><p>期的周期函数.</p><p>3)如果\\(f\\) 的图像关于点\\((a, y_{0})\\) 对称, 也关于点\\((b, y_{1})\\) 对称, 则\\(f\\) 可以表示为\\[f(x) = \\varphi (x) + cx,\\forall x \\in \\mathbb{R},\\]</p><p>其中\\(\\varphi\\) 是一周期函数\\(, c\\) 为某一常数, 并且当\\(y_{0} = y_{1}\\) 时\\(, c = 0.\\)</p></li></ol>",
    "idea": [
      "把不动点、对称和周期条件翻译成函数方程，通过迭代或代入特殊点寻找不变量。"
    ],
    "techniques": [
      "tech-bijection"
    ],
    "uses": [],
    "links": {
      "uses": [
        "D2.3.1"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H2.4",
    "kind": "hw",
    "section": "s2.4",
    "order": 500,
    "label": "作业 2.4（整组）",
    "title": "ε–δ、左右极限与重要极限",
    "source": "讲义 p.54 作业",
    "sourcePages": [
      64
    ],
    "sourceFormat": "checked",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>设\\(\\lim_{x\\to x_0}f(x)=A\\), 试用\\(\\delta-\\varepsilon\\)语言证明\\[1)\\ \\lim_{x\\to x_0}|f(x)|=|A|;\\qquad2)\\ \\lim_{x\\to x_0}f(x)^{1/m}=A^{1/m},\\text{ 这里 }A>0,m\\in\\mathbb N.\\]</p></li><li><p>试用\\(\\delta-\\varepsilon\\)语言证明\\[1)\\ \\lim_{x\\to1}\\frac{x^4-1}{x-1}=4;\\qquad2)\\ \\lim_{x\\to0}\\sqrt{1+2x}=1.\\]</p></li><li><p>试给出定理2.4.5的证明.</p></li><li><p>假设对任意\\(n\\in\\mathbb N,A_n\\subset[0,1]\\)为有限集, 并且对任意\\(i\\ne j\\)有\\(A_i\\cap A_j=\\varnothing\\). 定义函数\\[f(x)=\\begin{cases}\\frac1n,&x\\in A_n,\\\\0,&x\\in[0,1]\\setminus\\bigcup_{k=1}^{\\infty}A_k.\\end{cases}\\]试对任意给定的\\(x_0\\in[0,1]\\)求\\(\\lim_{x\\to x_0}f(x)\\).</p></li><li><p>设\\[f(x)=\\begin{cases}x^2,&x\\geqslant2,\\\\-ax,&x<2.\\end{cases}\\]1) 试求\\(f(2+)\\)以及\\(f(2-)\\).</p><p>2) 如果\\(\\lim_{x\\to2}f(x)\\)存在, 则\\(a\\)应取何值?</p></li><li><p>设\\(f(x_0-)<f(x_0+)\\), 试证存在\\(\\delta>0\\), 使得当\\(x\\in(x_0-\\delta,x_0),y\\in(x_0,x_0+\\delta)\\)时\\(f(x)<f(y)\\).</p></li><li><p>设\\(f\\)为定义在\\((a,b)\\)上的单调递增函数, \\(\\{x_n\\}\\)为\\((a,b)\\)中收敛于\\(b\\)的数列, 并且\\(\\lim_{n\\to\\infty}f(x_n)=A\\). 试证明\\(f(b-)=A\\).</p></li><li><p>试计算如下极限:\\[\\begin{gathered}1)\\ \\lim_{x\\to1}\\frac{x^2-2x+1}{x^2-x},\\qquad2)\\ \\lim_{x\\to0}\\frac{\\sqrt{1+x}-\\sqrt{1-x}}x,\\qquad3)\\ \\lim_{x\\to0}\\frac{(1+x)^{1/m}-1}x;\\\\4)\\ \\lim_{x\\to0}\\frac{\\sin\\sin x}x,\\qquad5)\\ \\lim_{h\\to0}\\sin(x+h),\\qquad6)\\ \\lim_{h\\to0}\\frac{\\sin(x+h)-\\sin x}h;\\\\7)\\ \\lim_{x\\to0}x\\left[\\frac1x\\right],\\qquad8)\\ \\lim_{x\\to1^-}\\frac{[4x]}{1+x},\\qquad9)\\ \\lim_{x\\to0}\\frac{1-\\cos x}{x^2};\\\\10)\\ \\lim_{x\\to0}\\frac{1-\\cos x\\cos2x\\cdots\\cos nx}{x^2}.\\end{gathered}\\]这里\\(m,n\\in\\mathbb N\\).</p></li><li><p>设当\\(x\\in(-1,1)\\)时成立不等式\\(|\\sum_{k=1}^na_k\\sin kx|\\leqslant|\\sin x|\\). 试证明\\[\\left|\\sum_{k=1}^nka_k\\right|\\leqslant1.\\]</p></li><li><p>试求极限\\(\\lim_{n\\to\\infty}n\\sin(2\\pi n!e)\\).</p></li><li><p>举例说明存在函数\\(f,g\\)使得\\(\\lim_{x\\to a}f(x)=A,\\lim_{y\\to A}g(y)=B\\), 但是\\(\\lim_{x\\to a}g(f(x))\\ne B\\).</p></li><li><p>设\\(f\\)为定义在\\((a,b)\\)上的单调递增函数, \\(x_0\\in(a,b)\\). 试证明\\[\\begin{gathered}1)\\ f(x_0-)=\\sup_{x<x_0}f(x):=\\sup\\{f(x)\\mid a<x<x_0\\}.\\\\2)\\ f(x_0+)=\\inf_{x>x_0}f(x):=\\inf\\{f(x)\\mid x_0<x<b\\}.\\\\3)\\ f(x_0-)\\leqslant f(x_0)\\leqslant f(x_0+).\\\\4)\\ \\lim_{x\\to x_0^+}f(x-)=f(x_0+),\\;\\lim_{x\\to x_0^-}f(x+)=f(x_0-).\\end{gathered}\\]</p></li></ol>",
    "idea": [
      "先识别题目是在验证定义、使用归结原理还是做等价代换；含根式常有理化，含三角函数先回到 sinx/x。"
    ],
    "techniques": [
      "tech-eps-delta",
      "tech-heine",
      "tech-equivalent"
    ],
    "uses": [],
    "links": {
      "uses": [
        "D2.4.1",
        "T2.4.1",
        "T2.4.2",
        "T2.4.3"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H2.5",
    "kind": "hw",
    "section": "s2.5",
    "order": 500,
    "label": "作业 2.5（整组）",
    "title": "无穷远处极限与 Cauchy 判据",
    "source": "讲义 p.56 作业",
    "sourcePages": [
      66
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>试用\\(\\varepsilon -A\\) 语言证明:\\[\\begin{gathered}1) \\lim _{x\\to \\infty }\\frac{x + 1}{2x + 3} =\\\\\\frac{1}{2};2)\\lim _{x\\to +\\infty }(\\sqrt {x + 1} -\\sqrt {x -1})= 0.\\end{gathered}\\]</p></li><li><p>试确定常数\\(a, b\\) 使得\\[\\lim _{x\\to +\\infty }[\\sqrt {x^{2} -x + 1} -ax -b]= 0.\\]</p></li><li><p>设常数\\(a_{1}, \\cdots , a_{n}\\) 满足条件\\(\\sum ^{n}_{k=1} a_{k} = 0.\\) 试证明\\[\\lim _{x\\to +\\infty }\\sum ^{n}_{k=1}a_{k} \\sin \\sqrt {x + k} = 0.\\]</p></li><li><p>试求极限\\[1) \\lim _{x\\to \\infty }(\\frac{1 + x}{3 + x})^{x};2) \\lim _{x\\to 0}(1 -2x)^{x1} .\\]</p></li><li><p>给定函数\\(f : (a, +\\infty ) \\to \\mathbb{R}.\\) 试证明极限\\(\\lim _{x\\to +\\infty }f(x)\\) 存在的充要条件是: 对任意给定的\\(\\varepsilon > 0,\\)</p><p>存在\\(A > a,\\) 使得对任意\\(x_{1}, x_{2} > A\\) 成立\\[|f(x_{1}) -f(x_{2})| < \\varepsilon .\\]</p></li><li><p>设函数\\(f : (a, +\\infty ) \\to \\mathbb{R}\\) 在任意有限区间\\((a, b)\\) 上有界, 且\\[\\lim _{x\\to +\\infty }(f(x + 1) -f(x)) = A.\\]</p><p>试证明\\(\\lim _{x\\to +\\infty }\\frac{f(x)}{x}= A. (\\)试比较关于求数列极限的Stolz 定理)</p></li><li><p>设\\(a, b\\) 是两个大于1 的常数, 函数\\(f : \\mathbb{R} \\to \\mathbb{R}\\) 在\\(x = 0\\) 的某一邻域内有界, 并且对任意\\(x \\in \\mathbb{R}\\)</p><p>成立\\(f(ax) = bf(x).\\) 试证明\\(\\lim _{x\\to 0}f(x) = f(0).\\)</p></li></ol>",
    "idea": [
      "用取整把连续变量与数列连接；证明无穷远 Cauchy 判据时，可任取 xₙ→+∞ 并沿用 Heine 的思路。"
    ],
    "techniques": [
      "tech-eps-delta",
      "tech-heine"
    ],
    "uses": [],
    "links": {
      "uses": [
        "D2.5.1"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H2.6",
    "kind": "hw",
    "section": "s2.6",
    "order": 500,
    "label": "作业 2.6（整组）",
    "title": "阶的比较与等价无穷小",
    "source": "讲义 p.61 作业",
    "sourcePages": [
      71
    ],
    "sourceFormat": "checked",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>试求下列无穷小量或无穷大量的阶:\\[\\begin{gathered}1)\\ \\sqrt{x\\sin x}\\ (x\\to0);\\qquad2)\\ \\sqrt{x^2+\\sqrt[3]x}\\ (x\\to+\\infty);\\\\3)\\ \\sqrt{1+\\tan x}-\\sqrt{1-\\sin x}\\ (x\\to0).\\end{gathered}\\]</p></li><li><p>设当\\(x\\to x_0\\)时\\(f=o(1)\\). 求证\\[1)\\ o(cf)=o(f)\\ (c\\text{ 为非零常数});\\qquad2)\\ (o(f))^n=o(f^n);\\qquad3)\\ \\frac1{1+f}=1-f+o(f).\\]</p></li><li><p>试利用等价无穷小替换求下列极限:\\[\\begin{gathered}1)\\ \\lim_{x\\to0}\\frac{x\\tan^4x}{\\sin^3x(1-\\cos x)};\\qquad2)\\ \\lim_{x\\to0}\\frac{\\sqrt{1+x^4}-1}{1-\\cos^2x};\\\\3)\\ \\lim_{x\\to0}\\frac{(1+x+x^2)^{1/n}-1}{\\sin2x},\\;\\text{其中 }n\\in\\mathbb N.\\end{gathered}\\]</p></li><li><p>计算下列极限:\\[\\begin{gathered}1)\\ \\lim_{x\\to0^+}\\log x\\log(1+x);\\qquad2)\\ \\lim_{x\\to0^+}(\\sin x)^{1/\\log x};\\\\3)\\ \\lim_{x\\to\\pi/2}(\\sin x)^{\\tan x};\\qquad4)\\ \\lim_{x\\to+\\infty}\\left(\\sin\\frac1x+\\cos\\frac1x\\right)^x;\\\\5)\\ \\lim_{n\\to\\infty}\\cos^n\\frac{x}{\\sqrt n};\\qquad6)\\ \\lim_{x\\to0}\\left(2e^{x/(1+x)}-1\\right)^{(x^2+1)/x}.\\end{gathered}\\]</p></li><li><p>设\\(|x|<1\\), 试求极限\\[\\lim_{n\\to\\infty}\\left(1+\\frac{x+x^2+\\cdots+x^n}{n}\\right)^n.\\]</p></li><li><p>设\\(\\lim_{x\\to0}f(x)=0\\), 并且\\(f(x)-f(\\frac x2)=o(x)(x\\to0)\\). 试证明\\[f(x)=o(x)(x\\to0).\\](试比较关于求数列极限的Stolz定理)</p></li></ol>",
    "idea": [
      "等价代换优先用于乘除因子；和差中先提取主项，不能直接逐项替换而丢掉相消后的高阶项。"
    ],
    "techniques": [
      "tech-equivalent",
      "tech-oO"
    ],
    "uses": [],
    "links": {
      "uses": [
        "D2.6.1",
        "D2.6.2",
        "D2.6.3",
        "D2.6.4"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H2.7",
    "kind": "hw",
    "section": "s2.7",
    "order": 500,
    "label": "作业 2.7（整组）",
    "title": "连续性、函数方程与间断点",
    "source": "讲义 p.65–66 作业",
    "sourcePages": [
      75,
      76
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>研究如下函数在\\(x = 0\\) 处的连续性:\\[1) f(x) = [x];2) f(x) =()|1\\frac{\\sin x}{|x|},,xx \\ne 0 = 0,.\\]</p></li><li><p>设函数\\(f\\) 在\\(x_{0}\\) 处连续. 试证明\\(|f|, f^{2}\\) 也在\\(x_{0}\\) 处连续. 反之是否成立?</p></li><li><p>设函数\\(f, g \\in C((a, b)),\\) 函数\\(F, G\\) 定义为\\[F(x) = \\max \\{f(x), g(x)\\},G(x) = \\min \\{f(x), g(x)\\},\\forall x \\in (a, b).\\]</p><p>试证明\\(F, G \\in C((a, b)).\\)</p></li><li><p>设函数\\(f\\) 在\\((a, b)\\) 上只有可去间断点, 函数\\(g\\) 定义为\\[g(x) = \\lim _{t\\to x}f(t),\\forall x \\in (a, b).\\]</p><p>试证明\\(g \\in C((a, b)),\\) 并且\\(f(x)\\) 的不连续点构成的集合至多是一可数集.</p></li><li><p>设函数\\(f\\) 在\\(\\mathbb{R}\\) 上单调\\(, F(x) = f(x+).\\) 试证明\\(F\\) 在\\(\\mathbb{R}\\) 上右连续.</p></li><li><p>设定义在\\(\\mathbb{R}\\) 上的函数\\(f(x)\\) 在\\(x = 0\\) 处连续, 且对任意\\(x, y \\in \\mathbb{R}\\) 成立\\(f(x + y) = f(x) + f(y).\\)</p><p>试证明\\(f \\in C(\\mathbb{R}),\\) 并且\\(f(x) = f(1)x, \\forall x \\in \\mathbb{R}.\\)</p></li><li><p>设\\(f\\) 是\\(\\mathbb{R}\\) 上不恒等于零的连续函数. 如果对任意\\(x, y \\in \\mathbb{R}\\) 成立\\(f(x + y) = f(x)f(y),\\) 试证明</p><p>\\(a = f(1) > 0\\) 且\\(f(x) = a^{x}, \\forall x \\in \\mathbb{R}.\\)</p></li><li><p>设\\(f\\) 为定义在\\([a, b]\\) 上的连续函数\\(, \\{x_{n}\\}\\) 为\\([a, b]\\) 中的点列. 试证明\\[(a) \\frac{\\lim }{n\\to \\infty }f(x^{n}) \\leqslant f(\\frac{\\lim }{n\\to \\infty }x^{n}).\\]</p><p>(b) 如果进一步假设\\(f\\) 在\\([a, b]\\) 上单调递增, 则\\(\\frac{\\lim }{n\\to \\infty }f(x^{n}) = f(\\frac{\\lim }{n\\to \\infty }x^{n})\\)</p></li></ol>",
    "idea": [
      "先看点值与极限是否一致；函数方程通常先在有理数上求形，再利用稠密性和连续性延拓。"
    ],
    "techniques": [
      "tech-continuity",
      "tech-density"
    ],
    "uses": [],
    "links": {
      "uses": [
        "D2.7.1",
        "D2.7.2",
        "D2.7.3",
        "D2.7.4"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H2.8",
    "kind": "hw",
    "section": "s2.8",
    "order": 500,
    "label": "作业 2.8（整组）",
    "title": "零点、最值与一致连续综合",
    "source": "讲义 p.69–70 作业",
    "sourcePages": [
      79,
      80
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>求证三次多项式\\(x^{3} + 2x -1\\) 有唯一的实根, 且此根在\\((0, 1)\\) 内.</p></li><li><p>设\\(\\varphi \\in C(\\mathbb{R}),\\) 且\\[\\begin{gathered}\\lim _{x\\to +\\infty }\\frac{\\varphi (x)}{x^{n}}=\\\\\\lim _{x\\to -\\infty }\\frac{\\varphi (x)}{x^{n}}= 0.\\end{gathered}\\]</p><p>试证明</p><p>(a) 当\\(n\\) 为奇数时, 方程\\(x^{n} + \\varphi (x) = 0\\) 有一个实根.</p><p>(b) 当\\(n\\) 为偶数时, 存在\\(y \\in \\mathbb{R}\\) 使得对任意\\(x \\in \\mathbb{R}\\) 成立不等式\\[y^{n} + \\varphi (y) \\leqslant x^{n} + \\varphi (x).\\]</p></li><li><p>设\\(f \\in C([0, 1])\\) 并且\\(f(0) = f(1).\\)试证明对任意给定的\\(n \\in \\mathbb{N},\\) 存在\\(x_{n} \\in [0, 1]\\) 使得\\[f(x_{n}) = f(x_{n} +\\frac{1}{n}).\\]</p></li><li><p>设\\(f \\in C(\\mathbb{R})\\) 并且\\(\\lim _{x\\to +\\infty }f(x) =\\lim _{x\\to -\\infty }f(x) = +\\infty ,\\) 又设\\(f\\) 的最小值\\(f(a) < a.\\) 试证明\\(f \\circ f\\)</p><p>至少在两个点上取到最小值.</p></li><li><p>设函数\\(f : [a, b] \\to \\mathbb{R}\\) 在有理点上取无理数值, 在无理点上取有理数值. 试证明\\(f \\notin C([a, b]).\\)</p></li><li><p>设\\(n \\in \\mathbb{N}, f \\in C([0, n]), f(0) = f(n).\\) 试证明存在\\(x_{1}, x_{2} \\in [0, n]\\) 使得\\[x_{2} -x_{1} = 1,f(x_{1}) = f(x_{2}).\\]</p></li><li><p>设定义在\\(\\mathbb{R}\\) 上的函数\\(f\\) 为一压缩映射, 即存在\\(0 < k < 1\\) 使得\\[|f(x) -f(y)| \\leqslant k |x -y| ,\\forall x, y \\in \\mathbb{R},\\]</p><p>试证明</p><p>(a) 函数\\(g(x) = kx -f(x)\\) 单调递增.</p><p>(b) 存在唯一的\\(\\xi \\in \\mathbb{R}\\) 使得\\(f(\\xi ) = \\xi .\\)</p></li><li><p>设\\(f\\) 为定义在\\(\\mathbb{R}\\) 上的连续函数, 并且对任意\\(x \\in \\mathbb{R}\\) 成立\\(f(x) = 0.\\) 对任意取定的\\(a_{0} \\in \\mathbb{R},\\) 定</p><p>义数列\\(\\{a_{n}\\}\\) 使得\\[a_{n} = a_{n-1} + f(a_{n-1}),n \\in \\mathbb{N}.\\]</p><p>试证明\\(\\lim _{n\\to \\infty }a_{n} = +\\infty\\)或者\\(\\lim _{n\\to \\infty }a_{n} = -\\infty .\\)</p></li><li><p>研究下列函数的一致连续性:\\[(1) f(x) =\\sqrt {x,}^{3} x \\geqslant 0;(2) f(x) =\\frac{x}{1 + x^{2} \\sin ^{2} x}, x \\geqslant 0.\\]</p></li><li><p>设\\(f\\) 在\\([0, +\\infty )\\) 上一致连续, 且对任意\\(x \\in [0, 1]\\) 成立\\(\\lim _{\\mathbb{N}\\ni n\\to \\infty }f(x+n) = 0.\\) 试证明\\(\\lim _{x\\to +\\infty }f(x) =\\)</p><p>\\(0.\\) 举例说明仅有\\(f\\) 在\\([0, +\\infty )\\) 上的连续性得不到上述结论.</p></li><li><p>设\\(f\\) 为定义在区间\\(I\\) 上的函数. 如果存在\\(k > 0\\) 使得\\[|f(x) -f(y)| \\leqslant k |x -y| ,\\forall x, y \\in I,\\]</p><p>则称\\(f\\) 在\\(I\\) 上满足Lipschitz 条件. 试证明如果\\(f\\) 在\\([1, +\\infty )\\) 上满足Lipschitz 条件, 则\\(\\frac{f(x)}{x}\\)</p><p>在\\([1, +\\infty )\\) 上一致连续.</p></li><li><p>设\\(f \\in C((a, b)).\\) 试证明\\(f\\) 在\\((a, b)\\) 上一致连续当且仅当\\(f(a+)\\) 和\\(f(b-)\\) 存在且有限.</p></li><li><p>试证明, 若\\(f\\) 在\\((a, b)\\) 上一致连续, 则\\(f\\) 在\\((a, b)\\) 上有界.</p></li><li><p>试证明: 若定义在\\(I = (a, +\\infty )\\) 上的连续函数\\(f\\) 是单调并且有界的, 则\\(f\\) 是一致连续的.</p></li><li><p>设函数\\(f, g\\) 在区间\\(I\\) 上一致连续, 试问\\(fg\\) 是否在\\(I\\) 上一致连续? 试就\\(I\\) 为有限区间和无限区</p><p>间的情形讨论之.</p></li><li><p>设\\(f \\in C([0, 1]).\\) 试证明\\[\\lim _{n\\to \\infty }\\frac{1}{2^{n}}\\sum ^{n}_{k=1}(-1)^{k}f(\\frac{k}{n})= 0.\\]</p></li><li><p>设函数\\(f\\) 在区间\\([a, +\\infty )\\) 上连续, 并且存在常数\\(b, c\\) 使得\\[\\lim _{x\\to +\\infty }(f(x) -bx -c) = 0.\\]</p><p>试证明\\(f\\) 在\\([a, +\\infty )\\) 上一致连续.</p></li><li><p>试证明在\\(\\mathbb{R}\\) 上连续的周期函数在\\(\\mathbb{R}\\) 上一致连续. 由此证明\\(\\sin ^{2} x + \\sin x^{2}\\) 不是周期函数.</p></li></ol>",
    "idea": [
      "构造辅助函数制造端点异号；涉及“对任意 n”可考察 n 个等距点上的函数值和并用介值定理。"
    ],
    "techniques": [
      "tech-intermediate-value",
      "tech-aux-function",
      "tech-uniform-delta"
    ],
    "uses": [],
    "links": {
      "uses": [
        "T2.8.1",
        "T2.8.2",
        "C2.8.3",
        "P2.8.4"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "H2.9",
    "kind": "hw",
    "section": "s2.9",
    "order": 500,
    "label": "作业 2.9（整组）",
    "title": "上下极限与部分极限",
    "source": "讲义 p.73 作业",
    "sourcePages": [
      83
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>求下列函数当\\(x \\to +\\infty\\)时的上、下极限:\\[\\begin{gathered}(1) f(x) = \\sin x;(2) f(x x^{2} \\cos x;(3) f(x) =\\frac{x}{1 + x^{2} \\sin ^{2} x}.\\\\\\frac{) =}{\\lim _{\\to a^{+}}}\\\\f(x) < \\beta = _{x}\\\\f(x_{n}) = \\gamma .\\end{gathered}\\]</p></li><li><p>设\\(f \\in C((a, b)), \\alpha = _{x}\\frac{\\lim }{\\to a^{+}}f(x).\\) 试证明对任意给定的\\(\\gamma \\in (\\alpha , \\beta )\\) 存在\\((a, b)\\)</p><p>中收敛于\\(a\\) 的数列\\(\\{x_{n}\\}\\) 使得\\(\\lim _{n\\to \\infty }\\)</p></li></ol>",
    "idea": [
      "先写出部分极限集合，再取 sup/inf；证明存在某一中间部分极限时，用连续性与介值定理选择点列。"
    ],
    "techniques": [
      "tech-limsup",
      "tech-intermediate-value"
    ],
    "uses": [],
    "links": {
      "uses": [
        "D2.9.1",
        "P2.9.1",
        "P2.9.2"
      ],
      "related": [],
      "problems": []
    }
  },
  {
    "id": "R2.1",
    "kind": "rev",
    "section": "s2.r",
    "order": 10,
    "label": "第二章复习题 · 1",
    "title": "设 f 为定义在有界集 X ⊂ R 上的函数.",
    "source": "讲义 p.73 复习题 1",
    "sourcePages": [
      83
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"1\"><li><p>设\\(f\\) 为定义在有界集\\(X \\subset \\mathbb{R}\\) 上的函数.</p><p>(a) 试证明\\(f\\) 在\\(X\\) 上一致连续当且仅当对\\(X\\) 中的任意Cauchy 列\\(\\{x_{n}\\},\\) 数列\\(\\{f(x_{n})\\}\\) 也是</p><p>Cauchy 列.</p><p>(b) 如果\\(X\\) 是无界的, 那么上述结论是否仍然成立?</p></li></ol>",
    "idea": [
      "先识别这是极限、连续、一致连续还是紧致性问题，再把所求对象改写为相应定理的标准形式。"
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
    "id": "R2.2",
    "kind": "rev",
    "section": "s2.r",
    "order": 20,
    "label": "第二章复习题 · 2",
    "title": "设函数 f : [0, 1] → R 满足 f (0) < 0, f (1)",
    "source": "讲义 p.73 复习题 2",
    "sourcePages": [
      83
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"2\"><li><p>设函数\\(f : [0, 1] \\to \\mathbb{R}\\) 满足\\(f(0) < 0, f(1) > 0,\\) 并且存在\\(g \\in C([0, 1])\\) 使得函数\\(h(x) =\\)</p><p>\\(f(x) + g(x)\\) 为\\([0, 1]\\) 上的单调递减函数. 记\\[A = \\{x \\in [0, 1] | f(x) \\geqslant 0]\\},a = \\inf A.\\]</p><p>试证明\\(f(a) = 0.\\)</p></li></ol>",
    "idea": [
      "先识别这是极限、连续、一致连续还是紧致性问题，再把所求对象改写为相应定理的标准形式。"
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
      "problems": []
    }
  },
  {
    "id": "R2.3",
    "kind": "rev",
    "section": "s2.r",
    "order": 30,
    "label": "第二章复习题 · 3",
    "title": "设 f 为定义在 (a, b) 上的单调函数.",
    "source": "讲义 p.73–74 复习题 3",
    "sourcePages": [
      83,
      84
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"3\"><li><p>设\\(f\\) 为定义在\\((a, b)\\) 上的单调函数.</p><p>(a) 试证明对任意\\(x \\in (a, b), f\\) 在\\(x\\) 处有左、右极限\\(f(x-), f(x+).\\)</p><p>(b) 定义\\((a, b)\\) 上的函数\\(F\\) 使得\\(F(x) = f(x+).\\) 试证明\\(F\\) 在\\((a, b)\\) 上右连续, 即证明对任意</p><p>\\(x \\in (a, b)\\) 成立\\[\\lim _{y\\to x^{+}}F(y) = F(x).\\]</p></li></ol>",
    "idea": [
      "先识别这是极限、连续、一致连续还是紧致性问题，再把所求对象改写为相应定理的标准形式。"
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
    "id": "R2.4",
    "kind": "rev",
    "section": "s2.r",
    "order": 40,
    "label": "第二章复习题 · 4",
    "title": "设 f 为定义在 (−1, 1) 上的有界函数, 并且满足条件",
    "source": "讲义 p.74 复习题 4",
    "sourcePages": [
      84
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"4\"><li><p>设\\(f\\) 为定义在\\((-1, 1)\\) 上的有界函数, 并且满足条件\\[\\lim _{x\\to 0}(f(2x) + 3f(x)) = 1.\\]</p><p>试问\\(\\lim _{x\\to 0}f(x)\\) 是否存在？如存在请求出极限值，如不存在请说明理由.</p></li></ol>",
    "idea": [
      "先识别这是极限、连续、一致连续还是紧致性问题，再把所求对象改写为相应定理的标准形式。"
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
    "id": "R2.5",
    "kind": "rev",
    "section": "s2.r",
    "order": 50,
    "label": "第二章复习题 · 5",
    "title": "(a) 试叙述并证明关于闭区间上连续函数的介值定理.",
    "source": "讲义 p.74 复习题 5",
    "sourcePages": [
      84
    ],
    "sourceFormat": "latex",
    "problem": "<p>5.(a) 试叙述并证明关于闭区间上连续函数的介值定理.</p><p>(b) 设\\(f\\) 为闭区间\\([a, b]\\) 上的单调递增函数, 试证明如下关系式:\\[\\begin{gathered}\\lim _{x\\to x^{-}0}f(x) =\\sup _{x\\in (a,x_{0})}f(x),\\forall x_{0} \\in (a, b],\\\\\\lim _{x\\to x^{+}0}f(x) =\\inf _{x\\in (x_{0},b)}f(x),\\forall x_{0} \\in [a, b).\\end{gathered}\\]</p><p>(c) 设\\(f\\) 为闭区间\\([a, b]\\) 上的严格单调递增函数并且具有介值性质, 即对\\(\\forall x_{1}, x_{2} \\in [a, b], x_{1} <\\)</p><p>\\(x_{2},\\) 以及任意介于\\(f(x_{1})\\) 和\\(f(x_{2})\\) 之间的实数\\(c,\\) 存在\\(x_{0} \\in [x_{1}, x_{2}]\\) 使得\\(f(x_{0}) = c.\\) 试证</p><p>明\\(f \\in C([a, b]).\\)</p>",
    "idea": [
      "先识别这是极限、连续、一致连续还是紧致性问题，再把所求对象改写为相应定理的标准形式。"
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
      "problems": []
    }
  },
  {
    "id": "R2.6",
    "kind": "rev",
    "section": "s2.r",
    "order": 60,
    "label": "第二章复习题 · 6",
    "title": "设 X 为 R 中的一个非空有界闭集, 这里有界性是指存在 M > 0 使得",
    "source": "讲义 p.74 复习题 6",
    "sourcePages": [
      84
    ],
    "sourceFormat": "checked",
    "problem": "<ol class=\"tex-enumerate\" start=\"6\"><li><p>设\\(X\\)为\\(\\mathbb R\\)中的一个非空有界闭集, 这里有界性是指存在\\(M>0\\)使得对任意\\(x\\in X\\)有\\(|x|<M\\), 而闭集是指对\\(X\\)中的任意数列\\(\\{x_n\\}\\), 如果\\(\\lim_{n\\to\\infty}x_n=x_0\\), 则\\(x_0\\in X\\).</p><p>(a) 试利用闭区间套定理证明\\(X\\)是紧致的, 即对任意给定的开区间族\\(\\{V_\\alpha\\}_{\\alpha\\in\\Gamma}\\), 如果\\(X\\subset\\bigcup_{\\alpha\\in\\Gamma}V_\\alpha\\), 则必存在有限个\\(\\alpha_1,\\ldots,\\alpha_n\\in\\Gamma\\)使得\\(X\\subset\\bigcup_{i=1}^nV_{\\alpha_i}\\).</p><p>(b) 试证明定义在\\(X\\)上的连续函数\\(f\\)一定在\\(X\\)上取到最大和最小值.</p><p>(c) 假设上面第一小题中的\\(V_{\\alpha_i}\\)满足\\(X\\nsubseteq V_{\\alpha_i},i=1,2,\\ldots,n\\). 定义函数\\(f:X\\to\\mathbb R\\)使得\\[f(x)=\\frac1n\\sum_{i=1}^n\\inf\\{|x-a|\\mid a\\in X\\setminus V_{\\alpha_i}\\}.\\]试证明\\(f\\)在\\(X\\)上一致连续.</p><p>(d) 设函数\\(f\\)由第3小题所定义, 记\\[\\delta:=\\inf\\{f(x)\\mid x\\in X\\}.\\]试证明\\(\\delta>0\\), 并且\\(\\delta\\)是\\(X\\)关于上述开覆盖\\(\\{V_\\alpha\\}_{\\alpha\\in\\Gamma}\\)的一个Lebesgue数, 即对\\(X\\)的任意子集\\(A\\), 如果\\(diam(A):=\\sup\\{|x-y|\\mid x,y\\in A\\}<\\delta\\), 则一定存在某一\\(\\gamma\\in\\Gamma\\)使得\\(A\\subset V_\\gamma\\).</p></li></ol>",
    "idea": [
      "先识别这是极限、连续、一致连续还是紧致性问题，再把所求对象改写为相应定理的标准形式。"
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
    "id": "R2.7",
    "kind": "rev",
    "section": "s2.r",
    "order": 70,
    "label": "第二章复习题 · 7",
    "title": "称定义在区间 [a, b] 上的函数 f 是上半连续的, 如果对 ∀x ∈ ",
    "source": "讲义 p.74 复习题 7",
    "sourcePages": [
      84
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"7\"><li><p>称定义在区间\\([a, b]\\) 上的函数\\(f\\) 是上半连续的, 如果对\\(\\forall x \\in [a, b]\\) 成立\\(\\lim _{y\\to x}f(y) \\leqslant f(x),\\) 或者</p><p>等价地说, 如果对\\(\\forall x \\in [a, b]\\) 以及\\(\\forall \\varepsilon > 0,\\) 存在\\(\\delta > 0,\\) 使得当\\(|y -x| < \\delta\\) 且\\(y \\in [a, b]\\) 时\\[f(y) < f(x) + \\varepsilon .\\]</p><p>试证明定义在\\([a, b]\\) 上的上半连续函数\\(f\\) 必有上界并且在\\([a, b]\\) 上取到最大值.</p></li></ol>",
    "idea": [
      "先识别这是极限、连续、一致连续还是紧致性问题，再把所求对象改写为相应定理的标准形式。"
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
    "id": "R2.8",
    "kind": "rev",
    "section": "s2.r",
    "order": 80,
    "label": "第二章复习题 · 8",
    "title": "设 f ∈ C([0, +∞)), 定义集合",
    "source": "讲义 p.74–75 复习题 8",
    "sourcePages": [
      84,
      85
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"8\"><li><p>设\\(f \\in C([0, +\\infty )),\\) 定义集合</p><p>\\(S = \\{y \\in \\mathbb{R} |\\) 存在\\([0, +\\infty )\\) 中趋于\\(+\\infty\\)的数列\\(\\{x_{n}\\}\\) 使得\\(\\lim _{n\\to \\infty }f(x_{n}) = y\\}.\\)</p><p>试证明, 如果\\(a < b\\) 且\\(a, b \\in S,\\) 则\\([a, b] \\subset S.\\)</p></li></ol>",
    "idea": [
      "先识别这是极限、连续、一致连续还是紧致性问题，再把所求对象改写为相应定理的标准形式。"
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
      "problems": []
    }
  },
  {
    "id": "R2.9",
    "kind": "rev",
    "section": "s2.r",
    "order": 90,
    "label": "第二章复习题 · 9",
    "title": "(a) 设 X ⊂ R. 我们称 X 为一有界闭集, 如果 X 包含它的所有",
    "source": "讲义 p.75 复习题 9",
    "sourcePages": [
      85
    ],
    "sourceFormat": "latex",
    "problem": "<p>9.(a) 设\\(X \\subset \\mathbb{R}.\\) 我们称\\(X\\) 为一有界闭集, 如果\\(X\\) 包含它的所有极限点, 并且存在\\(M > 0\\) 使得</p><p>对任意\\(x \\in X\\) 成立\\(|x| < M.\\) 试证明定义在有界闭集上的连续函数必取到最大和最小值.</p><p>(b) 设\\(f, g \\in C([a, b])\\) 满足条件: 存在\\(x_{0} \\in [a, b]\\) 使得\\(f(x_{0}) > g(x_{0}),\\) 并且对任意\\(x \\in [a, b]\\) 成</p><p>立\\(f(x) \\ne g(x).\\) 试证明存在\\(\\delta > 0\\) 使得\\(f(x) -g(x) \\geqslant \\delta .\\)</p>",
    "idea": [
      "先识别这是极限、连续、一致连续还是紧致性问题，再把所求对象改写为相应定理的标准形式。"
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
      "problems": []
    }
  },
  {
    "id": "R2.10",
    "kind": "rev",
    "section": "s2.r",
    "order": 100,
    "label": "第二章复习题 · 10",
    "title": "给定 n 阶实矩阵 A = (aij )n×n , 其元素满足条件",
    "source": "讲义 p.75–76 复习题 10",
    "sourcePages": [
      85,
      86
    ],
    "sourceFormat": "latex",
    "problem": "<ol class=\"tex-enumerate\" start=\"10\"><li><p>给定\\(n\\) 阶实矩阵\\(A = (a_{ij})_{n\\times n},\\) 其元素满足条件\\[a_{ii} >_{1\\leqslant j}\\sum _{\\leqslant n, j\\ne i}|a_{ij}|,i = 1, \\cdots , n.\\]</p><p>试证明\\(\\det A > 0.\\)</p></li></ol>",
    "idea": [
      "先识别这是极限、连续、一致连续还是紧致性问题，再把所求对象改写为相应定理的标准形式。"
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
  }
]);
