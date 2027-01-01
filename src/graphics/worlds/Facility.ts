import * as T from "three";
import { layers } from "@/data/architecture";
import { experience } from "@/data/portfolio-data";
import { clamp } from "../timeline";
import { plate } from "@/spatial/core";
import { links, ledger } from "@/spatial/gallery";
import { palette } from "../kit";
import { cast, group, hall, Mill, podium, surface, type Palette } from "../kit";
import { imagePanel, portal, label } from "../display";
import type { Builder, Stop } from "../types";

function core(room:T.Group,p:Palette,boards:T.BufferGeometry[]) {
  const stack=group(room,0,.89);
  const parts=layers.map(({id},i)=>{
    const board=cast(stack,boards[i],.32,.3);
    board.userData.action='.model-label[href="#layer-'+id+'"]';
    return board;
  });
  return (gap:number,angle:number,active:number,hover?:string)=>{
    stack.rotation.y=angle;
    parts.forEach((b,i)=>{
      const highlighted=hover===b.userData.action;
      const amount=highlighted ? 1 : Math.max(0,1-Math.abs(i-active));
      b.position.set(0,(5-i)*gap,.78*amount);
      b.material.emissive.setHex(p.key).multiplyScalar(.26*amount);
    });
  };
}

export const build:Builder=p=>{
  const root=new T.Group();
  hall(root,p,9,"facility");
  // Share immutable surfaces within this visit. Each interactive board still
  // has its own transform and material for independent highlighting.
  const boards=layers.map((_,i)=>surface(plate(i)));
  const start=group(root);
  const stand=podium(start,p);
  const entrance=core(start,p,boards);
  const portrait=group(root,-1,0,-12);
  portal(portrait,p,1.94,4.08);
  const frame=new Mill();
  frame.box(0,2.35,-.08,3.4,3.4,.4,p.dark);
  frame.box(0,2.35,.125,3.2,3.2,.04,p.trim);
  frame.box(0,2.35,.147,3.15,3.15,.01,p.stone);
  cast(portrait,frame);
  imagePanel(portrait,"/assets/images/profile.png",3.12,3.12,2.35);
  const stops:Stop[]=[
    {name:"Core",selector:".home-intro",eye:[2.25,4.21,7.45],aim:[0,2.13,0],fov:48},
    {name:"Portrait",selector:"#architecture",eye:[-2.1,2.6,-5.32],aim:[-1,2.32,-12]},
  ];
  const inspectionRoom=group(root,0,0,-24);
  inspectionRoom.add(stand.clone());
  const model=core(inspectionRoom,p,boards);
  layers.forEach(({id},i)=>{
    const h=4.52-i*.69;
    stops.push({name:id,selector:"#layer-"+id,eye:[-2.4+i*.91,h+1.16,-17.36],aim:[0,h,-23.52],fov:43});
  });
  experience.slice().reverse().forEach((job,i)=>{
    const z=-36-12*i,x=i ? 1.4:-1.4;
    const bay=group(root,x,0,z);
    const m=new Mill();
    for (let n=-4;n<=4;n++) {
      const h=4.8-.4*Math.abs(n);
      m.box(n*.48,h/2,-.4,.43,h,.8,p.steel);
      m.box(n*.48,h,.01,.43,.05,.5,p.glow);
      m.box(n*.48,h/2,.014,.016,h,.02,p.glow);
    }
    m.box(0,2.33,.21,4.1,1.48,.38,p.dark);
    m.box(0,2.33,.42,3.5,.01,.02,p.trim);
    cast(bay,m);
    label(bay,job.period,3.6,0,2.65,.43);
    label(bay,job.role,3.6,0,2.01,.43,"#56edb9");
    bay.rotation.y=i ? -.28:.28;
    stops.push({name:job.company, selector:".career-list > li:nth-child("+(i+1)+")",
      eye:[-x,3.22,z+7.2],aim:[x,2.33,z]});
  });
  const bench=group(root,0,0,-60);
  bench.add(stand.clone());
  const sample=cast(bench,boards[0]);
  sample.scale.setScalar(1.19);
  sample.position.y=1.19;
  const inspection=portal(bench,p,2,2.36);
  label(inspection,"DESIGN REVIEW",2.4,0,3.15,-.3,p.light?"#164835":"#a6ffde");
  stops.push({name:"Review",selector:".split-section[aria-labelledby=workflow]",eye:[3.3,5,-54],aim:[0,1.7,-60]});
  const gates=[links,ledger].map((shape,i)=>{
    const z=-72-i*12;
    const selector=".project-pair article:nth-child("+(i+1)+")";
    const gate=group(root,i ? 1:-1,0,z);
    const finish=palette(i?"studio":"atlas",p.light);
    podium(gate,finish);
    portal(gate,finish,2.32,4.2);
    const inner=portal(gate,finish,2.32,4.2);
    inner.position.z=-.9;
    const object=cast(gate,shape());
    object.position.y=2.25;
    gate.userData.action=selector+" h3 a";
    stops.push({name:i?"Finance Tracker":"TenderLink",selector,eye:[i?-1:1,3,z+8.1],aim:[gate.position.x,2.36,z],fov:48});
    return {gate,inner,object};
  });
  const end=group(root,0,0,-108);
  end.add(stand.clone());
  const finish=core(end,p,boards);
  const sign=group(end,0,0,-.68);
  imagePanel(sign,"/assets/images/logo.png",1.95,1.95,3.95);
  const archive=group(root,0,0,-96);
  archive.add(stand.clone());
  const books=new Mill();
  for(let i=0;i<8;i++){
    const x=-1.32+i*.38,h=2.3+(i%3)*.37;
    books.box(x,.61+h/2,0,.34,h,1.4,i%2?p.steel:p.dark);
    for(const y of [.9,1.13,h+.25]) books.box(x,y,.71,.3,.05,.05,p.glow);
  }
  cast(archive,books);
  stops.push({name:"Study",selector:".credentials",eye:[3,4,-89],aim:[0,2,-96]},
    {name:"Signature",selector:".home-contact",align:.35,eye:[2.6,3.45,-100],aim:[0,2.54,-108],fov:48});
  return { root,stops, center:({compact})=>compact?[.5,.29]:[.714,.485],
    animate:({x,step,hover})=>{
      entrance(.565,-.28+Math.min(step,1)*.5+x*.1,-2,hover);
      portrait.rotation.y=-.1+x*.05;
      const open=clamp(step-1)*clamp(8-step);
      model(.34+.35*open,.36-clamp((step-2)/5)*.68+x*.09,step-2,hover);
      inspection.position.z=clamp(step-9)*1.9-.6+x*.46;
      sample.rotation.y=(1-clamp(step-9))*.9;
      gates.forEach(({gate,object,inner},i)=>{
        const near=clamp(1-Math.abs(step-11-i));
        object.rotation.y=(i?-.32:.29)+x*.35+.85*(1-near);
        object.material.emissive.setHex(i?0x6655ff:0x287aff).multiplyScalar(hover===gate.userData.action ? .56:.16);
        inner.position.z=-.42-near*1.15;
      });
      const close=clamp(step-13);
      finish(.73-.42*close,-1.4+close+x*.17,-2,hover);
      sign.position.y=2*(1-close);
    }};
};
