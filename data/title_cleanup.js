/* 题目标题清理：不完整标题优先用原书编号；确无编号时才提炼核心词。 */
(function () {
  const generic = /^(?:设|给定|试证明|证明|考虑|对于|如果|已知|求下列|计算下列|称|关于|讨论|判断|求解|解答)/;
  const coreWords = [
    [/Taylor|Maclaurin/i, 'Taylor 展开'], [/Jensen/i, 'Jensen 不等式'], [/Riemann/i, 'Riemann 和'],
    [/Darboux/i, 'Darboux 和'], [/Lebesgue/i, 'Lebesgue 判别'], [/Dirichlet/i, 'Dirichlet 判别'],
    [/Abel/i, 'Abel 判别'], [/Cauchy/i, 'Cauchy 判据'], [/凸函数|凸性/, '凸函数与不等式'],
    [/一致连续/, '一致连续'], [/连续/, '连续性'], [/极限/, '极限计算'], [/积分/, '积分计算'],
    [/导数|可微/, '导数与微分'], [/单射|满射|双射/, '映射的性质'], [/可数/, '可数集'],
  ];
  SF_DATA.nodes.forEach(node => {
    if (['def', 'thm', 'prop', 'cor', 'lem'].includes(node.kind)) return;
    const title = String(node.title || '').trim();
    const label = String(node.label || '').trim();
    const incomplete = !title || title.length > 28 || generic.test(title) || /[，,。；;]$/.test(title) || /^(?:例|例题|习题|复习题|练习)$/.test(title);
    if (!incomplete) return;
    const hasBookNumber = /\d+(?:\.\d+)+/.test(label);
    if (hasBookNumber) {
      node.title = label.replace(/^《习题课讲义》/, '').trim();
      return;
    }
    const text = String(node.problem || '').replace(/<[^>]+>/g, ' ');
    const hit = coreWords.find(([pattern]) => pattern.test(text));
    node.title = hit ? hit[1] : '综合应用';
  });
})();
