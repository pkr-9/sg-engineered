import * as T from "three";
import { financeTopics } from "@/data/financetracker/topics";
import { cast, group, hall, metal, Mill, podium } from "../kit";
import { label } from "../display";
import type { Builder } from "../types";

const apps=[{id:"overview",label:"Overview"},...financeTopics];
const colors=[0xada5ff,0x74e4cb,0xe6a0dd,0x85b4ff,0xffb796,0x90e28e,0xd1b0ff];
export const build:Builder=p=>{
  const root=new T.Group();
  const index=Boolean(document.querySelector(".personal-index"));
  hall(root,p,1,"studio");
  const bench=group(root);
  podium(bench,p,1.56);
  const stations=apps.map(({id,label:title},i)=>{
    const top=i<3;
    const x=(i-(top?1:4.5))*1.79,y=top?3.26:1.48,z=top?-.73:1;
    const station=group(bench,x,y,z+.1*x*x);
    station.rotation.y=-x*.143;
    station.userData.action=index
      ? i===0 ? '.personal-index a[href$="finance-tracker-platform"]' : '.sgos-dock a[href$="#'+id+'"]'
      : '.ft-apps a[href="#'+id+'"]';
    const m=new Mill(),ink=metal(colors[i],.62);
    m.box(0,-(y-.6)/2,0,.35,y-.6,.27,p.steel);
    m.box(0,-.37,.21,1.48,.16,.97,p.dark);
    m.box(0,-.29,.64,1.43,.03,.04,ink);
    for(let r=0;r<3;r++) for(let k=-5;k<=5;k++){
      m.box(k*.105,-.268,.32+.095*r,.081,.04,.065,k===5?ink:p.steel);
    }
    m.box(0,.23,0,1.54,1.04,.19,p.steel);
    m.box(0,.23,.103,1.49,1,.05,p.dark);
    m.box(0,.66,.134,1.38,.036,.02,ink);
    if(id==="engineering"){
      for(const s of [-1,1]){
        m.beam([s*.44,.4,.15],[s*.26,.55,.15],.046,ink);
        m.beam([s*.44,.4,.15],[s*.26,.25,.15],.046,ink);
      }
      m.beam([-.09,.24,.15],[.09,.56,.15],.04,ink);
    } else if(id==="testing"){
      m.beam([-.28,.41,.15],[-.08,.25,.15],.07,ink);
      m.beam([-.08,.25,.15],[.29,.56,.15],.07,ink);
    } else if(id==="technology"){
      for(let j=0;j<3;j++) m.box(0,.28+j*.12,.15,.85-j*.16,.07,.045,ink);
    } else if(id==="screenshots"||id==="features"){
      for(let j=-1;j<=1;j++){
        m.box(j*.31,.4,.15,.27,.32,.04,ink);
        m.box(j*.31,.38,.18,.22,.2,.025,p.dark);
      }
    } else if(id==="overview") {
      for (let j=0;j<5;j++){
        const h=.07+((j*(i+1)+i)%5)*.046;
        m.box((j-2)*.177,.26+h/2,.15,.13,h,.045,ink);
      }
    }
    const body=cast(station,m);
    label(station,title,1.42,0,.042,.15);
    return {station,body,id};
  });
  const split=group(stations[1].station);
  const bars=Array.from({length:8},(_,i)=>{
    const m=new Mill();
    m.box(0,.5,0,.105,1,.145,metal(colors[i%7],.65));
    return cast(split,m);
  });
  return {root,stops:[
    {name:"SG/OS",selector:index?".sgos-heading":".ft-intro",eye:[2.85,4.52,12.3],aim:[0,2.38,0],fov:46},
    {name:"Applications",selector:index?".sgos-launcher":"#workspace",eye:[0,3.67,12.82],aim:[0,2.1,0],fov:47},
  ],
  center:({compact})=>compact?[.5,.275]:[.735,.51],
  selection:()=>{
    const active=document.querySelector<HTMLElement>('.ft-workspace[data-mode="app"] .ft-desktop');
    return active && active.getBoundingClientRect().top<innerHeight*.56 ? active.dataset.application || "" : "";
  },
  focus:active=>{
    const found=stations.find(item=>item.id===active);
    if(!found) return;
    const {x,y,z}=found.station.position;
    return {eye:[x*.66,y+.8,z+3.74],aim:[x,y+.14,z],fov:41};
  },
  animate:({active,hover})=>{
    stations.forEach(({station,id,body},i)=>{
      const lit=id===active||hover===station.userData.action;
      body.material.emissive.setHex(colors[i]).multiplyScalar(lit?.195:.007);
    });
    // The lengths use the same integer shares as the synthetic HTML example.
    const shares=(document.querySelector<HTMLElement>(".ft-split")?.dataset.shares || "1,1,1").split(",").map(Number);
    const sum=shares.reduce((a,b)=>a+b,0);
    bars.forEach((bar,i)=>{
      bar.visible=i<shares.length;
      if(bar.visible){
        bar.scale.y=.77*shares[i]/sum;
        bar.position.set((i-(shares.length-1)*.5)*.154,.215,.227);
      }
    });
  }};
};
