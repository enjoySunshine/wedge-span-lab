// Cross-check with the project's own Delaunay triangulation.
import {Delaunay} from "../src/index.js";

// Same input order as the narrative: lamps 1..5
const pts = [[4, 2], [16, 3], [18, 14], [6, 16], [9, 8]];
const names = ["P1", "P2", "P3", "P4", "P5"];
const delaunay = Delaunay.from(pts);

console.log("hull (外圈灯的编号):", [...delaunay.hull].map(i => names[i]).join(" "));
console.log("triangles (每三个为一组):");
const tris = [];
for (let i = 0; i < delaunay.triangles.length; i += 3) {
  const t = [delaunay.triangles[i], delaunay.triangles[i + 1], delaunay.triangles[i + 2]];
  tris.push(t);
  console.log("  ", t.map(j => names[j]).join(" - "));
}
console.log("三角形个数:", tris.length, "（外圈4灯+内点1 => 4 个三角形）");
console.log("每个三角形都含 P5:", tris.every(t => t.includes(4)));
console.log("P5 的邻居:", [...delaunay.neighbors(4)].map(i => names[i]).join(" "));

// The four Delaunay triangle areas must be the four wedge areas.
const area = (a, b, c) =>
  Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2;
const areas = tris
  .map(t => area(pts[t[0]], pts[t[1]], pts[t[2]]))
  .sort((x, y) => x - y);
console.log("Delaunay 三角形面积排序:", areas.join(", "));
console.log("与楔子面积集合一致:", JSON.stringify(areas) === JSON.stringify([29, 33.5, 43.5, 45]));
