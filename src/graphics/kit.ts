import * as T from "three";
import { Mesh as Mill, metal, tau, type Metal, type Vec } from "@/spatial/geometry";

export type WorldId = "facility" | "museum" | "atlas" | "studio" | "chamber";
const schemes = {
  facility: [0x0a1111,0x153529,0x35d69b,0xdcece7,0x087f5b],
  museum: [0x161714,0x454032,0xe8b77b,0xf0e5ce,0x995b27],
  atlas: [0x0b1320,0x17314b,0x77c9ff,0xd8e9fb,0x1563a1],
  studio: [0x101322,0x303360,0xa9baff,0xe4e4ff,0x655ac8],
  chamber: [0x191419,0x553143,0xffb276,0xf7dfcd,0xab543a],
};
export function palette(id: WorldId, light: boolean) {
  const [night,wall,accent,day,ink] = schemes[id];
  return {
    light, base: light ? day : night, key: light ? ink : accent, accent,
    stone: metal(light ? day : wall), steel: metal(light ? 0x9bafb6 : 0x455660),
    dark: metal(light ? 0x374353 : 0x12171c), trim: metal(light ? ink : accent),
    glow: metal(light ? ink : accent, .85), white: metal(light ? 0xffffff : 0xf6f2de,.55),
  };
}
export type Palette = ReturnType<typeof palette>;

export function group(parent: T.Object3D, x=0,y=0,z=0) {
  const g = new T.Group();
  g.position.set(x,y,z);
  parent.add(g);
  return g;
}

// Convert the portfolio's interleaved milled surfaces into a single draw per assembly.
// Vertex colors are authored in sRGB. Emissive inlays contribute in linear space.
export function surface(source: Mill) {
  const geometry = new T.BufferGeometry();
  const verts = source.vertices;
  const count = verts.length / 10;
  const positions = new Float32Array(count*3);
  const normals = new Float32Array(count*3);
  const colors = new Float32Array(count*3);
  const glow = new Float32Array(count);
  const color = new T.Color();
  for (let i=0,j=0; i<count; i++, j+=10) {
    for (let k=0;k<3;k++) {
      positions[i*3+k] = verts[j+k];
      normals[i*3+k] = verts[j+3+k];
    }
    color.setRGB(verts[j+6],verts[j+7],verts[j+8],T.SRGBColorSpace).toArray(colors,i*3);
    glow[i] = verts[j+9];
  }
  geometry.setAttribute("position",new T.BufferAttribute(positions,3));
  geometry.setAttribute("normal",new T.BufferAttribute(normals,3));
  geometry.setAttribute("color",new T.BufferAttribute(colors,3));
  geometry.setAttribute("inlay",new T.BufferAttribute(glow,1));
  return geometry;
}

export function cast(parent: T.Object3D, source: Mill | T.BufferGeometry, metallic=.43, roughness=.36) {
  const geometry = source instanceof T.BufferGeometry ? source : surface(source);
  const mat = new T.MeshStandardMaterial({vertexColors:true,metalness:metallic,roughness,side:T.DoubleSide});
  mat.onBeforeCompile = shader => {
    shader.vertexShader = "attribute float inlay; varying float shine;\n" + shader.vertexShader.replace(
      "#include <color_vertex>", "#include <color_vertex>\nshine=inlay;");
    shader.fragmentShader = "varying float shine;\n"+shader.fragmentShader.replace(
      "#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb * shine * 1.7;");
  };
  const mesh = new T.Mesh(geometry,mat);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export function drum(m: Mill,r: number,y: number,h: number,c: Metal,x=0,z=0,sides=48) {
  m.turn([[0,y],[r,y],[r,y+h],[0,y+h]],c,sides,[x,0,z]);
}

export function podium(parent: T.Group, p: Palette, size=1) {
  const m = new Mill();
  drum(m,2.22,0,.15,p.dark);
  drum(m,2.13,.15,.032,p.glow);
  drum(m,2.04,.182,.32,p.steel);
  drum(m,2.08,.5,.052,p.trim);
  drum(m,2.04,.552,.046,p.dark);
  m.turn([[1.73,.6],[1.75,.6],[1.75,.61],[1.73,.61]],p.glow);
  for (let i=0;i<64;i++) {
    const a = i*tau/64;
    m.beam([2*Math.cos(a),.61,2*Math.sin(a)],[(i%4?1.94:1.82)*Math.cos(a),.61,(i%4?1.94:1.82)*Math.sin(a)],.014,p.white);
  }
  const stand = cast(parent,m);
  stand.scale.set(size,1,size);
  return stand;
}

// A continuous rail gallery. Successive bays share sightlines down the nave.
export function hall(parent:T.Group, p:Palette, length:number, style:WorldId) {
  const m = new Mill();
  const classical = style === "museum" || style === "chamber";
  // Build one section at the origin. Copies share buffers and material, and
  // Three can cull sections behind the camera or beyond its far plane.
  const z=0;
  m.box(0,-.14,z,14,.27,11.99,p.stone);
  m.box(0,7.65,z,14,.3,12,p.dark);
  for (let j=-2;j<=2;j++) {
    m.box(j*2.5,-.005,z,.016,.014,12,p.dark);
    m.box(0,0,z+j*2.4,14,.01,.016,p.dark);
  }
  for(const s of [-1,1]) {
    m.box(s*6.8,3.75,z,.2,7.5,12,p.stone);
    m.box(s*5.8,.06,z,.07,.04,12,p.glow);
    m.box(s*3.75,.02,z,.025,.02,12,p.trim);
    m.box(s*3.6,7.37,z,.3,.16,12,p.white);
    for(let k=0;k<3;k++) {
      const at=z-4+k*4;
      m.box(s*6.53,3.4,at,.3,6.3,3.65,p.dark);
      m.box(s*6.32,3.5,at,.18,5.65,3.14,p.stone);
      for (let t=-2;t<=2;t++) m.box(s*6.19,3.5,at+t*.58,.08,5.6,.04,p.steel);
      m.box(s*6.04,2.64,at,.1,.036,4,p.glow);
      const a:Vec = [s*5.83,.05,at+2];
      const b:Vec = [s*5.83,5,at+2];
      const c:Vec = [s*3.94,7.16,at+2];
      if (classical) drum(m,.26,0,5,p.steel,a[0],a[2],12);
      else m.beam(a,b,.4,p.steel);
      m.beam(b,c,.4,p.steel);
      m.beam(c,[0,7.16,c[2]],.4,p.steel);
      m.box(a[0],.33,a[2],.81,.66,.78,p.dark);
      m.box(a[0],.68,a[2],.77,.045,.76,p.glow);
      m.box(s*5.57,3.25,a[2],.04,3.3,.068,p.glow);
      m.beam([s*5.55,5,at+2],[s*3.83,6.87,at+2],.06,p.glow);
      m.box(s*2.12,6.9,at+2,3.32,.04,.07,p.trim);
    }
  }
  const shell=new T.Object3D();
  parent.add(shell);
  const section=cast(shell,m,.22,.52);
  section.castShadow=false;
  for(let i=-1;i<=length;i++) {
    if(i===0) continue;
    const copy=section.clone();
    copy.position.z=-i*12;
    shell.add(copy);
  }
  const end=new Mill();
  end.box(0,3.6,-length*12-5,14,8,.2,p.stone);
  cast(shell,end,.22,.52).castShadow=false;
}

export function dispose(root:T.Object3D) {
  const assets = new Set<T.BufferGeometry|T.Material|T.Texture>();
  root.traverse(obj=>{
    if (obj instanceof T.Mesh) {
      assets.add(obj.geometry);
      for (const material of [obj.material].flat()) {
        if (material.map) assets.add(material.map);
        assets.add(material);
      }
    }
  });
  assets.forEach(a=>a.dispose());
}

export { Mill, metal, tau };
