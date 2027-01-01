import * as T from "three";
import { group, Mill, cast, type Palette } from "./kit";

// Signage is part of the scene. Meaningful text always has an HTML equivalent.
export function panel(parent:T.Group,map:T.Texture,w:number,h:number,x:number,y:number,z:number) {
  map.colorSpace=T.SRGBColorSpace;
  map.anisotropy=2;
  const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true}));
  mesh.position.set(x,y,z);
  parent.add(mesh);
  return mesh;
}

export function label(parent:T.Group,text:string,w:number,x:number,y:number,z:number,color="#dcfff3") {
  const canvas=document.createElement("canvas");
  canvas.width=768;
  canvas.height=128;
  const ctx=canvas.getContext("2d")!;
  ctx.font="bold 74px monospace";
  ctx.textAlign="center";
  ctx.fillStyle=color;
  ctx.fillText(text,384,88,746);
  return panel(parent,new T.CanvasTexture(canvas),w,w/6,x,y,z);
}

export function portal(parent:T.Group,p:Palette,width=2, height=4.65) {
  const frame=group(parent);
  const m=new Mill();
  for(const side of [-1,1]){
    const x=side*width;
    m.box(x, height/2,-.4,.35,height,.63,p.steel);
    m.box(x,height/2,-.06,.08,height,.065,p.glow);
    for(let i=0;i<5;i++) m.box(x,.6+i*.35,.01,.42,.07,.12,p.dark);
    m.beam([x,height,-.4],[x-side*.5,height+.48,-.4],.32,p.steel);
    m.beam([x,height,-.06],[x-side*.5,height+.48,-.06],.08,p.glow);
  }
  m.box(0,height+.48,-.4,width*2-.86,.32,.63,p.steel);
  m.box(0,height+.48,-.06,width*2-1,.08,.07,p.glow);
  cast(frame,m);
  return frame;
}

export function imagePanel(parent:T.Group,path:string,w:number,h:number,y:number) {
  const photo=new T.TextureLoader().load(path,()=>window.dispatchEvent(new Event("sg-selection")));
  return panel(parent,photo,w,h,0,y,.155);
}
