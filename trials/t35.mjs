import * as THREE from "three";
import { gsap } from "gsap";
import { animate, createTimer, engine } from "animejs";
import fs from "fs";
const out = { versions: {} };
for (const p of ["three", "gsap", "animejs"]) { const j = JSON.parse(fs.readFileSync("node_modules/" + p + "/package.json")); out.versions[p] = j.version + " / " + j.license; }
// three：在 Node 里搭一个「生日胶囊」场景（不渲染，只做几何与场景图）
const scene = new THREE.Scene(); const g = new THREE.CapsuleGeometry(1, 2, 8, 16); g.computeBoundingBox();
const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial()); scene.add(m); m.rotation.z = Math.PI / 2; m.updateMatrixWorld();
const box = new THREE.Box3().setFromObject(m);
out.three = { children: scene.children.length, vertices: g.attributes.position.count, sizeX: +(box.max.x - box.min.x).toFixed(3), sizeY: +(box.max.y - box.min.y).toFixed(3) };
// gsap：温度计从 20 拖到 36 度的补间，检查终值与回调
const thermo = { t: 20 }; const seen = [];
await new Promise(res => gsap.to(thermo, { t: 36, duration: 0.3, ease: "power1.out", onUpdate: () => seen.push(thermo.t), onComplete: res }));
out.gsap = { final: thermo.t, updates: seen.length, monotonic: seen.every((v, i) => !i || v >= seen[i - 1]) };
// animejs：愿望树「浇水生长」补间到 1.0
const tree = { grow: 0 };
await new Promise(res => animate(tree, { grow: 1, duration: 300, ease: "outQuad", onComplete: res }));
out.anime = { final: tree.grow };
fs.writeFileSync("t35_out.json", JSON.stringify(out, null, 1)); console.log(JSON.stringify(out));
process.exit(0);
