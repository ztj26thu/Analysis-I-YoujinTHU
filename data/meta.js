/* 章与小节登记。六章均按“原理 + 技巧 + 应用”展开。
 * 教材正文来自用户提供的 LaTeX 校订稿；“习题课补充”收录《数学分析习题课讲义（上册）》对应题目。 */

SF.chapter({
  id: 'ch1', no: 1, title: '实数与数列的极限', todo: false,
  source: '讲义《数学分析-I》第一章（张友金，2026 秋）+《数学分析习题课讲义（上册）》第一、二、三章',
  intro: String.raw`
<p>本章是全部课程的地基：先用 <b>Dedekind 分割</b> 严格地定义实数，得到<b>确界原理</b>（完备性）；
然后在实数上建立<b>数列极限的 ε–N 语言</b>，发展收敛数列的性质（唯一性、有界性、四则运算、夹挤）；
再通过<b>单调有界定理、闭区间套、Cauchy 收敛准则、有限覆盖、致密性定理</b>等五大定理刻画实数的完备性；
最后引入<b>上、下极限</b>与 <b>Stolz 定理</b>这两个强力工具。</p>
<p>阅读方式：按下方小节顺次前进（像读书一样一页页翻）；任何页面上的按钮都能跳到与之直接相关的定义、定理或例题习题。</p>`,
});

SF.section([
  { id: 's1.1',  chapter: 'ch1', order: 10, title: '1.1 实数与数轴',
    desc: 'Dedekind 分割定义实数；上、下确界；确界原理与连续性定理；最佳逼近' },
  { id: 's1.2',  chapter: 'ch1', order: 20, title: '1.2 数列及其敛散性',
    desc: '数列极限的 ε–N 定义；用定义求极限；级数与部分和' },
  { id: 's1.3',  chapter: 'ch1', order: 30, title: '1.3 收敛数列的性质',
    desc: '唯一性与有界性；子列；四则运算；夹挤原理；极限的保序性' },
  { id: 's1.4',  chapter: 'ch1', order: 40, title: '1.4 数列极限概念的推广',
    desc: '趋于正、负无穷大的 ε–A 定义；无穷大量的运算' },
  { id: 's1.5',  chapter: 'ch1', order: 50, title: '1.5 单调数列',
    desc: '单调有界定理（Weierstrass）；递推数列；闭区间套原理' },
  { id: 's1.6',  chapter: 'ch1', order: 60, title: '1.6 自然对数的底',
    desc: 'e 的两种定义及其相等；e 是无理数' },
  { id: 's1.7',  chapter: 'ch1', order: 70, title: '1.7 基本列与 Cauchy 收敛准则',
    desc: '基本列；Cauchy 收敛准则；有限覆盖定理；致密性定理（Bolzano–Weierstrass）' },
  { id: 's1.8',  chapter: 'ch1', order: 80, title: '1.8 数列的上极限与下极限',
    desc: '部分极限集合；上、下极限的刻画与运算；Stolz 定理' },
  { id: 's1.9',  chapter: 'ch1', order: 90, title: '第一章复习题',
    desc: '综合运用本章技巧的复习题' },
  { id: 's1.b',  chapter: 'ch1', order: 95, title: '教材补充：习题课讲义选做题',
    desc: '《数学分析习题课讲义（上册）》中与本章对应的例题与练习题' },
]);

/* ---------- 第二、三章：原理 + 应用完整展开 ---------- */
SF.chapter({ id: 'ch2', no: 2, title: '函数的连续性', todo: false,
  source: '讲义《数学分析-I》第二章 +《习题课讲义》第四、五章',
  intro: String.raw`<p>从映射与集合的势进入函数概念，用 <b>ε–δ</b> 与 <b>Heine 归结原理</b> 建立函数极限；随后研究无穷小与阶、连续与间断，并以零值、介值、最值和一致连续定理完成从整体到一致性的过渡。</p><p>证明主线：数列与函数互译、确界两向夹挤、局部性质有限覆盖化、连续延拓与上下极限。</p>` });
SF.chapter({ id: 'ch3', no: 3, title: '函数的导数', todo: false,
  source: '讲义《数学分析-I》第三章 +《习题课讲义》第六、七章 §7.1、八章',
  intro: String.raw`<p>以线性主部理解可微，建立四则、链式、反函数与 Leibniz 求导法则；再以 Fermat—Rolle—Lagrange—Cauchy 为中值定理主线，研究 Darboux 性质、单调极值、L’Hôspital 法则、凸性与函数作图。</p><p>技巧主线：加项减项、辅助函数、重复 Rolle、首个非零导数、三割线斜率、切线估计与 Jensen 权重归一化。</p>` });
SF.chapter({ id: 'ch4', no: 4, title: 'Taylor 定理', todo: false,
  source: '讲义《数学分析-I》第四章 +《习题课讲义》第七章 §7.2（§7.3 辅助函数题已归入第三章）',
  intro: String.raw`<p>以 Taylor 多项式为局部主部，分别建立 Peano、Lagrange 与 Cauchy 余项。重点不是背展开式，而是控制阶数、构造辅助函数、估计余项，并把展开技巧用于极限、中值等式与幂级数。</p>` });
SF.chapter({ id: 'ch5', no: 5, title: '求导的逆运算', todo: false,
  source: '讲义《数学分析-I》第五章 +《习题课讲义》第九章',
  intro: String.raw`<p>从原函数与积分常数出发，建立分部积分、换元、部分分式和有理化代换。应用主线是识别导数—函数配对，以及用回环、递推、配对积分减少硬算。</p>` });
SF.chapter({ id: 'ch6', no: 6, title: '函数的积分', todo: false,
  source: '讲义《数学分析-I》第六章 +《习题课讲义》第十、十一、十二章',
  intro: String.raw`<p>由 Riemann 和定义积分，经 Darboux 和与 Lebesgue 判别建立可积性理论，再连接微积分基本定理、定积分技巧与反常积分。证明主线是分割分类估计、逼近、对称和极限判别。</p>` });

SF.section([
  { id: 's2.1', chapter: 'ch2', order: 10, title: '2.1 集合的映射', desc: '映射、值域、单射、满射、双射、逆映射与复合' },
  { id: 's2.2', chapter: 'ch2', order: 20, title: '2.2 集合的势', desc: '等势、可数集、实数不可数、Schröder–Bernstein 与 Cantor 对角法' },
  { id: 's2.3', chapter: 'ch2', order: 30, title: '2.3 函数的概念', desc: '一元函数、图像、运算、反函数与单调性' },
  { id: 's2.4', chapter: 'ch2', order: 40, title: '2.4 函数的极限', desc: 'ε–δ、Heine 归结、Cauchy 准则、四则运算、夹挤与复合极限' },
  { id: 's2.5', chapter: 'ch2', order: 50, title: '2.5 无穷远处的极限', desc: '无穷远极限、第二个重要极限与无穷远 Cauchy 判据' },
  { id: 's2.6', chapter: 'ch2', order: 60, title: '2.6 无穷小量与阶', desc: '无穷大量、o、O、等价量及阶的比较' },
  { id: 's2.7', chapter: 'ch2', order: 70, title: '2.7 连续函数', desc: '逐点连续、间断分类、单调函数与连续运算' },
  { id: 's2.8', chapter: 'ch2', order: 80, title: '2.8 连续函数的整体性质', desc: '零值、介值、反函数、最值、一致连续与连续延拓' },
  { id: 's2.9', chapter: 'ch2', order: 90, title: '2.9 函数的上下极限', desc: '部分极限集合、上下极限的 ε 刻画与振幅' },
  { id: 's2.r', chapter: 'ch2', order: 95, title: '第二章复习题', desc: '极限、连续、一致连续与紧致性的综合应用' },
  { id: 's2.b', chapter: 'ch2', order: 100, title: '习题课补充：函数极限与连续', desc: '《习题课讲义》第四、五章代表例题、练习与参考题' },
  { id: 's3.1', chapter: 'ch3', order: 10, title: '3.1 导数与微分', desc: '线性主部、微分、导数、切线与单侧导数' },
  { id: 's3.2', chapter: 'ch3', order: 20, title: '3.2 求导法则', desc: '可导必连续、四则运算、链式法则与反函数求导' },
  { id: 's3.3', chapter: 'ch3', order: 30, title: '3.3 高阶导数', desc: 'Cⁿ 函数、常见高阶导数与 Leibniz 公式' },
  { id: 's3.4', chapter: 'ch3', order: 40, title: '3.4 微分中值定理', desc: 'Fermat、Rolle、Lagrange、Cauchy、Darboux 与辅助函数' },
  { id: 's3.5', chapter: 'ch3', order: 50, title: '3.5 单调性与极值', desc: '导数符号、极值判定、Young、Hölder 与 Minkowski' },
  { id: 's3.6', chapter: 'ch3', order: 60, title: '3.6 L’Hôspital 法则', desc: '未定式、Cauchy 中值定理与变量替换' },
  { id: 's3.7', chapter: 'ch3', order: 70, title: '3.7 凸函数', desc: '三割线斜率、连续性、导数判定、切线与 Jensen' },
  { id: 's3.8', chapter: 'ch3', order: 80, title: '3.8 函数作图', desc: '渐近线、单调极值、凸性拐点与综合草图' },
  { id: 's3.b', chapter: 'ch3', order: 100, title: '习题课补充：导数与微分应用', desc: '《习题课讲义》第六章、第七章 §7.1 与第八章代表题' },
]);

SF.section([
  { id: 's4.1', chapter: 'ch4', order: 10, title: '4.1 带 Peano 余项的 Taylor 公式', desc: 'Taylor 多项式、Peano 余项、Maclaurin 展开与最佳局部逼近' },
  { id: 's4.2', chapter: 'ch4', order: 20, title: '4.2 Lagrange 与 Cauchy 余项', desc: '辅助函数、Cauchy 中值定理、余项估计与 Taylor 级数' },
  { id: 's4.b', chapter: 'ch4', order: 100, title: '习题课补充：Taylor 展开与中值问题', desc: '《习题课讲义》第七章 §7.2 代表例题与原解' },
  { id: 's5.1', chapter: 'ch5', order: 10, title: '5.1 原函数的概念', desc: '原函数、不定积分、积分常数与基本积分公式' },
  { id: 's5.2', chapter: 'ch5', order: 20, title: '5.2 分部积分与换元法', desc: '分部回环、递推、配对积分与变量代换' },
  { id: 's5.3', chapter: 'ch5', order: 30, title: '5.3 有理函数的原函数', desc: '实因式分解、部分分式与递推积分' },
  { id: 's5.4', chapter: 'ch5', order: 40, title: '5.4 可化为有理函数的积分', desc: '三角有理式、分式根式与 Euler 代换' },
  { id: 's5.b', chapter: 'ch5', order: 100, title: '习题课补充：不定积分技巧', desc: '《习题课讲义》第九章代表例题与原解' },
  { id: 's6.1', chapter: 'ch6', order: 10, title: '6.1 积分的概念', desc: 'Riemann 和、积分定义与 Newton–Leibniz 公式' },
  { id: 's6.2', chapter: 'ch6', order: 20, title: '6.2 可积函数的性质', desc: '线性、区间可加、单调性、中值定理与有界收敛' },
  { id: 's6.3', chapter: 'ch6', order: 30, title: '6.3 微积分基本定理', desc: '变限积分、连续点求导与原函数存在性' },
  { id: 's6.4', chapter: 'ch6', order: 40, title: '6.4 定积分的分部积分与换元', desc: '对称、周期、区间再现与递推' },
  { id: 's6.5', chapter: 'ch6', order: 50, title: '6.5 可积性理论', desc: 'Darboux 和、振幅、零测集与可积充要条件' },
  { id: 's6.6', chapter: 'ch6', order: 60, title: '6.6 Lebesgue 定理', desc: '连续点振幅、零测集、第二中值定理与 Riemann–Lebesgue 引理' },
  { id: 's6.7', chapter: 'ch6', order: 70, title: '6.7 反常积分', desc: '无穷限、瑕积分、线性、区间可加与换元' },
  { id: 's6.8', chapter: 'ch6', order: 80, title: '6.8 反常积分的收敛性', desc: '比较、极限比较、Dirichlet、Abel 与 Cauchy 主值' },
  { id: 's6.9', chapter: 'ch6', order: 90, title: '6.9 经典反常积分', desc: 'Wallis、Stirling、Euler–Maclaurin、Euler 与 Dirichlet 积分' },
  { id: 's6.b', chapter: 'ch6', order: 100, title: '习题课补充：积分与反常积分', desc: '《习题课讲义》第十至十二章代表例题与原解' },
]);
