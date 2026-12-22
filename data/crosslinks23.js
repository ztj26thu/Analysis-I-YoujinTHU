/* 核心原理与《习题课讲义》代表题的双向入口。只增不删，重复加载也不会产生重复链接。 */
(function () {
  const map = {
    'T2.4.1': ['B4.2.1', 'B4.2.2', 'B4.2.4', 'BR4.3'],
    'T2.8.1': ['B5.2.1', 'B5.2.2', 'B5.2.3', 'BR5.I.1', 'BR5.I.2'],
    'T2.8.6': ['B5.3.1', 'B5.3.2', 'B5.3.3'],
    'T2.8.7': ['B5.4.1', 'B5.4.2', 'B5.4.4', 'B5.4.5', 'B5.4.8', 'BQ5.4'],
    'T3.3.1': ['B6.2.1', 'B6.2.3'],
    'T3.4.2': ['B7.1.2', 'B7.1.3', 'BQ7.1'],
    'T3.4.3': ['B7.1.8', 'B8.5.1', 'BR8.I.1'],
    'T3.4.7': ['B7.1.1'],
    'T3.5.4': ['B8.3.1'],
    'T3.7.5': ['B8.5.5'],
  };
  const nodes = new Map(SF_DATA.nodes.map(node => [node.id, node]));
  Object.entries(map).forEach(([id, additions]) => {
    const node = nodes.get(id);
    if (!node) return;
    node.links = node.links || {};
    node.links.problems = Array.from(new Set([...(node.links.problems || []), ...additions]));
  });
})();
