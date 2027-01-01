import * as T from "three";
import type { World, Frame } from "./types";

export function bindScene(world:World, state:Frame, camera:T.Camera, refresh:()=>void) {
  const controller = new AbortController();
  const options = { signal:controller.signal, passive:true };
  const ray = new T.Raycaster();
  const pointer = new T.Vector2();
  const targets:T.Object3D[] = [];
  world.root.traverse(item=>{if (item.userData.action) targets.push(item);});
  const host=document.getElementById("universe");
  let start:PointerEvent|undefined;
  function pick(event:PointerEvent) {
    if (event.target instanceof Element && event.target.closest(".tl-canvas,.tl-article,.professional-index,.collection,.home-contact,.ft-workspace,.sgos-launcher")) return;
    if (document.querySelector('.tl-map[data-spatial="false"]')) return;
    if (!(event.target instanceof Element) || event.target.closest("nav,header a,a,button,form,input,select,summary,dialog,[role=dialog],footer,.project-section,.tl-inspector,.ft-window")) return;
    pointer.set(event.clientX/innerWidth*2-1,1-event.clientY/innerHeight*2);
    ray.setFromCamera(pointer,camera);
    const candidates=targets.filter(target=>{
      for(let node:T.Object3D|null=target;node;node=node.parent) if(!node.visible) return false;
      return true;
    });
    let item:T.Object3D | null=ray.intersectObjects(candidates,true).find(hit=>hit.distance<17)?.object || null;
    while (item && !item.userData.action) item=item.parent;
    if (!item) return;
    return item.userData.action as string;
  }
  window.addEventListener("pointermove",e=>{
    if (e.pointerType==="touch") return;
    if(e.target instanceof Element && e.target.closest(".ft-window,.tl-article,.collection,.contact-panel,form")) return;
    state.x=e.clientX/innerWidth*2-1;
    state.y=e.clientY/innerHeight*2-1;
    const hit=pick(e);
    state.hover=hit;
    if(hit && host) host.dataset.ray=hit;
    else if(host) delete host.dataset.ray;
    refresh();
  },options);
  window.addEventListener("pointerdown",e=>{
    if (e.pointerType==="touch") {state.x=state.y=0;state.hover=undefined;}
    start=e.isPrimary && e.button===0 ? e : undefined;
  },options);
  window.addEventListener("pointercancel",()=>{start=undefined;},options);
  window.addEventListener("pointerup",e=>{
    const down=start;
    start=undefined;
    if (!down || e.pointerId!==down.pointerId || Math.hypot(e.clientX-down.clientX,e.clientY-down.clientY)>7) return;
    const action=pick(e);
    if (action && action===pick(down)) document.querySelector<HTMLElement>(action)?.click();
  },options);
  const focus=()=>refresh();
  document.addEventListener("focusin",focus,options);
  document.addEventListener("focusout",focus,options);
  document.addEventListener("visibilitychange",focus,options);
  window.addEventListener("sg-selection",focus,options);
  return ()=>{
    controller.abort();
    if (host) delete host.dataset.ray;
  };
}
