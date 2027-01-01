import * as T from "three";
import { board, edges, getNode, layers, type Layer, type MapNode } from "@/components/projects/professional/canvas/model";
import { cast, drum, group, hall, Mill, metal } from "../kit";
import { label } from "../display";
import type { Builder } from "../types";
import type { Vec } from "@/spatial/geometry";

const point = ({x,y}:MapNode):Vec=>[(x-board.width/2)*.008,2.36+(210-y)*.008,(y-210)*.008];
const action=(id:string)=>'.tl-node[data-topic="'+id+'"]';

export const build:Builder=p=>{
  const root=new T.Group();
  hall(root,p,1,"atlas");
  const floor=new Mill();
  for(let i=-12;i<=12;i++){
    floor.box(i*.43,.02,0,.014,.03,10,p.trim);
    floor.box(0,.02,i*.43,10,.03,.014,p.trim);
  }
  cast(root,floor);
  const clusters=(["workflow","engineering"] as const).map(layer=>{
    const cluster=group(root);
    const modules=layers[layer].map((node,i)=>{
      const pivot=group(cluster,...point(node));
      pivot.userData.action=action(node.id);
      const m=new Mill();
      const main=node.stage || node.kind==="architecture";
      m.box(0,0,0,1.41,.13,.99,p.steel);
      m.box(0,.076,0,1.4,.03,.98,p.glow);
      m.box(0,.18,.42,1.42,.34,.2,p.dark);
      const count=main ? 4:2;
      for(let j=0;j<count;j++){
        const x=(j-(count-1)/2)*.27,h=.23+((j+i)%4)*.1;
        m.box(x,.1+h/2,-.05,.24,h,.59,p.steel);
        m.box(x,h+.1,-.05,.245,.024,.6,p.glow);
      }
      if(main) drum(m,.32,-.23,.23,p.dark,0,0,8);
      const body=cast(pivot,m);
      label(pivot,node.label,1.34,0,.2,.528);
      return {pivot,node,body};
    });
    const pipes=edges[layer].map(({from,to})=>{
      const pipe=new Mill();
      const a=point(getNode(from)),b=point(getNode(to));
      const mid:Vec=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2-.16];
      for(const end of [a,b]) pipe.beam(end,mid,.047,metal(p.key,.52));
      return {mesh:cast(cluster,pipe),from,to};
    });
    return {layer,cluster,modules,pipes};
  });
  let layer:Layer="workflow";
  return { root,stops:document.querySelector(".professional-index") ? [{name:"System",selector:".professional-heading",eye:[1.4,4,10.8],aim:[0,2.45,0]}] : [
    {selector:".tl-intro",name:"Blueprint",eye:[2,4.1,10.9],aim:[0,2.45,0],fov:48},
    {selector:".tl-map",name:"Atlas",eye:[0,3.2,11.36],aim:[0,2.42,0],fov:48},
  ],
  center:({compact})=>compact?[.5,.28]:[.733,.515],
  selection:()=>{
    const map=document.querySelector<HTMLElement>('.tl-map[data-spatial="true"]');
    layer=map?.dataset.layer==="engineering"?"engineering":"workflow";
    return map?.dataset.focus || "";
  },
  focus:id=>{
    if(!id) return;
    const [x,y,z]=point(getNode(id));
    return {eye:[x+.56,y+.91,z+4.5],aim:[x,y+.2,z],fov:42};
  },
  animate:({active,hover})=>{
    for(const part of clusters){
      part.cluster.visible=layer===part.layer;
      if(!part.cluster.visible) continue;
      const selected=part.modules.find(m=>action(m.node.id)===hover)?.node.id || active;
      const related=new Set<string>();
      for(const {mesh,from,to} of part.pipes){
        const lit=from===selected || to===selected;
        if(lit){related.add(from);related.add(to);}
        mesh.material.emissive.setHex(0x49dfff).multiplyScalar(lit?1:0);
      }
      for (const {body,node,pivot} of part.modules) {
        const lit=selected===node.id;
        body.material.emissive.setHex(0x198bef).multiplyScalar(lit?.7:related.has(node.id)?.19:0);
        pivot.scale.setScalar(lit?1.1:1);
      }
    }
  }};
};
