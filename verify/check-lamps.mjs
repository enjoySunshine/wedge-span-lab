// Independent verification of the five-lamp geometry narrative.
// Lamps (钉灯次序):
//   P1 = (4,2)   P2 = (16,3)   P3 = (18,14)   P4 = (6,16)   P5 = (9,8)
// Outer ring traversal order: P1 -> P4 -> P3 -> P2 -> P1

const P = {
  P1: [4, 2],
  P2: [16, 3],
  P3: [18, 14],
  P4: [6, 16],
  P5: [9, 8],
};

// Signed doubled area via the shoelace formula (same cross-product steps as the narrative)
function crossSum(poly) {
  let s = 0;
  for (let i = 0; i < poly.length; i++) {
    const [x1, y1] = poly[i];
    const [x2, y2] = poly[(i + 1) % poly.length];
    s += x1 * y2 - y1 * x2;
  }
  return s;
}
const area = (poly) => Math.abs(crossSum(poly)) / 2;
const d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;

const outer = [P.P1, P.P4, P.P3, P.P2];
const wedges = [
  ["第一块", [P.P5, P.P2, P.P1]],
  ["第二块", [P.P5, P.P3, P.P2]],
  ["第三块", [P.P1, P.P4, P.P5]],
  ["第四块", [P.P5, P.P4, P.P3]],
];

console.log("== 外圈四边形（次序 1->4->3->2）==");
const outerCross = crossSum(outer);
console.log("叉积和 =", outerCross, "（负号表示顺时针走向）");
console.log("外圈面积 = |%d|/2 = %d", outerCross, area(outer));

console.log("\n== 四块楔子（公共顶点 P5）==");
let total = 0;
for (const [name, tri] of wedges) {
  const c = crossSum(tri);
  const a = area(tri);
  total += a;
  console.log("%s 叉积和=%d, 面积=%.1f", name, c, a);
}
console.log("四块之和 =", total);

console.log("\n== 楔子面积比较 ==");
const a1 = area(wedges[0][1]), a2 = area(wedges[1][1]),
      a3 = area(wedges[2][1]), a4 = area(wedges[3][1]);
console.log("第一-第三 =", a1 - a3);
console.log("第四-第二 =", a4 - a2);
console.log("最大-最小 =", Math.max(a1, a2, a3, a4) - Math.min(a1, a2, a3, a4));
console.log("(第一+第二) - 2*第三 =", a1 + a2 - 2 * a3);
console.log("第四-第一 =", a4 - a1);

console.log("\n== 外圈四边平方长度（按钉灯编号的相邻边）==");
const ringEdges = [["P1->P2", P.P1, P.P2], ["P2->P3", P.P2, P.P3],
                   ["P3->P4", P.P3, P.P4], ["P4->P1", P.P4, P.P1]];
let edgeSum = 0;
for (const [label, u, v] of ringEdges) {
  const d = d2(u, v);
  edgeSum += d;
  console.log("%s = %d", label, d);
}
console.log("四边平方和 =", edgeSum);

console.log("\n== 两条对角线（中间隔着 P5 的两对外圈灯）==");
const diag13 = d2(P.P1, P.P3), diag24 = d2(P.P2, P.P4);
console.log("P1-P3 =", diag13, " P2-P4 =", diag24, " 差 =", diag13 - diag24);

console.log("\n== P5 到外圈四盏的平方长度 ==");
const rays = [["P5->P1", P.P1], ["P5->P2", P.P2], ["P5->P3", P.P3], ["P5->P4", P.P4]];
let raySum = 0;
for (const [label, q] of rays) {
  const d = d2(P.P5, q);
  raySum += d;
  console.log("%s = %d", label, d);
}
console.log("四条平方和 =", raySum);

// Point-in-polygon: P5 must be strictly inside the outer quadrilateral.
// For a clockwise polygon, an interior point is strictly to the right of every edge.
function side(edgeA, edgeB, q) {
  return (edgeB[0] - edgeA[0]) * (q[1] - edgeA[1]) - (edgeB[1] - edgeA[1]) * (q[0] - edgeA[0]);
}
console.log("\n== P5 是否严格在外圈内部 ==");
const sides = [];
for (let i = 0; i < outer.length; i++) {
  sides.push(side(outer[i], outer[(i + 1) % outer.length], P.P5));
}
console.log("各边有向叉积（顺时针多边形，内部点应全 < 0）:", sides);
console.log("严格在内:", sides.every(s => s < 0));
