import * as T from "three";
import { clamp, locate } from "./timeline";
import type { Frame, Stop, World } from "./types";

export function measure(stops:Stop[]) {
  const end = Math.max(0,document.documentElement.scrollHeight-innerHeight);
  let last = -1;
  return stops.map(({selector,align},i) => {
    const box = document.querySelector(selector)?.getBoundingClientRect();
    const baseline=innerWidth<920 && box && box.height<innerHeight*.86 ? .77 : .5;
    const y = box ? scrollY + box.top + box.height*(align ?? .5) - innerHeight*baseline : 0;
    last = Math.max(last+1,i===0 ? 0 : clamp(y,end));
    return last;
  });
}

export function rig(world:World,approach=0) {
  const aim = new T.Vector3(), eye = new T.Vector3(), v = new T.Vector3();
  const look = new T.Vector3();
  const anchors = measure(world.stops);
  let step = locate(anchors, scrollY);
  let initialized = false;
  let arrival=approach;
  const state:Frame = {step,x:0,y:0,progress:0,active:"",compact:false};
  return {
    cancel(){arrival=0;},
    state,
    resize() {
      const measured=measure(world.stops);
      anchors.splice(0, anchors.length,...measured);
    },
    move(camera:T.PerspectiveCamera,width:number,height:number,dt:number) {
      const target = locate(anchors,scrollY);
      const blend = initialized ? 1-Math.exp(-Math.min(.15,dt)*21) : 1;
      step += (target-step)*blend;
      if (Math.abs(target-step)<.001) step=target;
      const i=Math.floor(step), a=world.stops[i], b=world.stops[i+1] || a;
      const f=step-i, t=f*f*(3-2*f);
      const aspect=width/height;
      if(initialized) arrival*=Math.exp(-Math.min(dt,.12)*8);
      if(Math.abs(arrival)<.008) arrival=0;
      state.compact=width<920;
      state.step=step;
      state.progress=step/Math.max(1,world.stops.length-1);
      const focus=world.focus?.(state.active,state.compact);
      aim.set(...a.aim).lerp(v.set(...b.aim),t);
      eye.set(...a.eye).lerp(v.set(...b.eye),t);
      // Rise over the departing pedestal before entering the next bay.
      const clearance=clamp(Math.abs(a.eye[2]-b.eye[2])/10);
      eye.y+=Math.sin(t*Math.PI)*clearance*1.4;
      eye.x+=Math.sin(t*Math.PI)*clearance*2.5;
      if (focus) {
        aim.set(...focus.aim);
        eye.set(...focus.eye);
      }
      eye.x+=state.x*.45;
      eye.z+=arrival;
      eye.x-=arrival*.4;
      eye.y-=state.y*.22;
      eye.x=T.MathUtils.clamp(eye.x,-4.92,4.92);
      eye.y=T.MathUtils.clamp(eye.y,.5,5.86);
      camera.position.lerp(eye,blend);
      look.lerp(aim,blend);
      camera.lookAt(look);
      const fov=focus?.fov ?? T.MathUtils.lerp(a.fov ?? 44,b.fov ?? 44,t);
      // Widen portrait framing in place so the camera cannot back through a wall.
      const landscape=state.compact && aspect>1.22;
      const framing=landscape ? 1.7 : state.compact ? 1.04 : Math.max(1,1.52/aspect);
      camera.fov=2*T.MathUtils.radToDeg(Math.atan(Math.tan(T.MathUtils.degToRad(fov/2))*Math.max(framing,1.04/aspect)));
      const [cx,cy]=world.center?.(state) || [.5,.5];
      camera.setViewOffset(width,height,(.5-cx)*width,(.5-(landscape?.504:cy))*height,width,height);
      camera.updateProjectionMatrix();
      initialized=true;
      world.animate(state);
      return arrival!==0 || step!==target || camera.position.distanceToSquared(eye)>.0001 || aim.distanceToSquared(look)>.0001;
    },
    aim,
  };
}
