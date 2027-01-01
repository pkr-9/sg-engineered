import test from "node:test";
import assert from "node:assert/strict";
import { initialQuality, resolution } from "../src/spatial/quality.ts";
import { Mesh, metal } from "../src/spatial/geometry.ts";
import { routeWorld, locate, clamp } from "../src/graphics/timeline.ts";

test("all seven directories and index documents resolve to the matching world", () => {
  for(const [path,world] of Object.entries({
    "/":"facility","/projects/":"museum","/projects/professional/":"atlas",
    "/projects/tenderlink-platform/":"atlas","/projects/personal/":"studio",
    "/projects/personal-finance-tracker-platform/":"studio","/contact/":"chamber",
  })){
    for(const url of [path,path+"index.html",path.slice(0,-1)]) assert.equal(routeWorld(url),world);
  }
  assert.equal(routeWorld("/404.html"),null);
  assert.equal(routeWorld("/projects/unknown/"),null);
});

test("scroll anchors clamp overshoot and reproduce the same positions on reverse", () => {
  const stops=[0,80,280,360];
  const positions=[-20,0,40,80,130,280,340,1200];
  const forward=positions.map(y=>locate(stops,y));
  assert.deepEqual(forward,[0,0,.5,1,1.25,2,2.75,3]);
  assert.deepEqual(positions.reverse().map(y=>locate(stops,y)),forward.reverse());
  assert.equal(locate([0],80),0);
  assert.equal(clamp(-1),0);
  assert.equal(clamp(120,90),90);
});

test("quality respects data saving and available hardware independently of viewport", () => {
  assert.equal(initialQuality({connection:{saveData:true},hardwareConcurrency:16}),"still");
  assert.equal(initialQuality({deviceMemory:1}),"still");
  assert.equal(initialQuality({hardwareConcurrency:4}),"standard");
  assert.equal(initialQuality({hardwareConcurrency:12}),"high");
});

test("idle input preserves resolution and sustained slow frames reduce it", () => {
  const sample = resolution("high");
  assert.ok(sample(1920,1080,3,0).ratio < 1);
  for(let i=1;i<=10;i++) assert.equal(sample(480,320,2,i*500).level,"high");
  for(let i=1;i<=6;i++) sample(480,320,2,5000+i*50);
  assert.equal(sample(480,320,2,5350).level,"standard");
  for(let i=1;i<=8;i++) sample(480,320,2,5350+i*50);
  assert.equal(sample(480,320,2,5800).level,"lite");
});

test("lathe and beam vertices have finite coordinates and unit normals", () => {
  const part = new Mesh();
  part.turn([[0,0],[1,0],[1,1],[0,1]],metal(0xffcc77),16);
  part.beam([0,0,0],[1,2,3],.1,metal(0x107755));
  assert.ok(part.vertices.every(Number.isFinite));
  assert.equal(part.vertices.length%30,0);
  for(let i=0;i<part.vertices.length;i+=30) {
    const [x,y,z] = part.vertices.slice(i+3,i+6);
    const radius = Math.hypot(x,y,z);
    // A profile returning along the rotation axis has zero surface area.
    if (radius === 0) assert.equal(part.vertices[i]**2+part.vertices[i+2]**2,0);
    else assert.ok(Math.abs(1-radius)<1e-6);
  }
});
