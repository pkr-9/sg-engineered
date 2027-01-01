import { useEffect, useMemo, useRef } from "react";
import * as T from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { dispose, palette, type WorldId } from "./kit";
import type { Builder } from "./types";
import { rig } from "./rig";
import { bindScene } from "./events";
import { initialQuality, resolution } from "@/spatial/quality";

export interface EngineProps {
  path?: string;
  build: Builder;
  id:WorldId;
  light:boolean;
  ready:(canvas:HTMLCanvasElement)=>void;
}

function Director({build,id,light,ready}:EngineProps) {
  const {gl,scene,camera,invalidate,setDpr} = useThree();
  const sample=useMemo(()=>resolution(initialQuality(navigator)==="high"?"high":"standard"),[]);
  const p = useMemo(()=>palette(id,light),[id,light]);
  const world = useMemo(()=>build(p),[build,p]);
  const driver=useMemo(()=>{
    const previous=gl.domElement.dataset.scene;
    if (!previous || previous===id) return rig(world);
    return rig(world,id==="museum" && previous!=="facility" ? -1.35 : id==="chamber" ? 2.7 : 2.1);
  },[world,gl,id]);
  const lamp = useRef<T.DirectionalLight>(null);
  useEffect(()=>{
    const schedule=()=>invalidate();
    const unbind=bindScene(world,driver.state,camera,schedule);
    const events=new AbortController();
    const canvas=gl.domElement;
    const reveal=canvas.dataset.scene && canvas.dataset.scene!==id && canvas.animate
      ? canvas.animate([{opacity:.28},{opacity:1}],{duration:410,easing:"ease-out"}) : undefined;
    const cancel=()=>{driver.cancel();reveal?.cancel();};
    for(const input of ["keydown","pointerdown","wheel","touchstart"])
      window.addEventListener(input,cancel,{signal:events.signal,passive:true});
    const resize=()=>{ driver.resize(); invalidate(); };
    const ro=typeof ResizeObserver === "function" ? new ResizeObserver(resize) : undefined;
    ro?.observe(document.body);
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",resize);
    resize();
    return ()=>{
      unbind();
      events.abort();
      cancel();
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",resize);
      ro?.disconnect();
      dispose(world.root);
    };
  },[world,invalidate,driver,camera,gl.domElement,id]);
  useFrame(({size,viewport},delta)=>{
    if(document.hidden || gl.getContext().isContextLost()) return;
    const canvas=gl.domElement;
    const quality=sample(size.width,size.height,devicePixelRatio,performance.now());
    if(Math.abs(viewport.dpr-quality.ratio)>.01) setDpr(quality.ratio);
    if(canvas.dataset.quality!==quality.level) {
      canvas.dataset.quality=quality.level;
      gl.shadowMap.enabled=quality.level==="high";
    }
    driver.state.active=world.selection?.() || "";
    if(driver.move(camera as T.PerspectiveCamera,size.width,size.height,delta)) invalidate();
    const {step}=driver.state;
    if (id==="facility" || id==="museum") {
      for(const bay of world.root.children) {
        const distance=camera.position.z-bay.position.z;
        if(bay instanceof T.Group) bay.visible=distance>-2 && distance<30;
      }
    }
    lamp.current.position.set(camera.position.x-4,6,camera.position.z-2);
    lamp.current.target.position.copy(driver.aim);
    lamp.current.target.updateMatrixWorld();
    gl.render(scene,camera);
    if (canvas.dataset.scene!==id) {
      canvas.dataset.scene=id;
      canvas.dataset.ready="true";
    }
    if (import.meta.env.DEV || canvas.ownerDocument.documentElement.hasAttribute("data-diagnostics")) {
      canvas.dataset.stats=JSON.stringify({id,step,position:camera.position.toArray(),rotation:camera.quaternion.toArray(),
        meshes:gl.info.memory.geometries,triangles:gl.info.render.triangles,calls:gl.info.render.calls,
        textures:gl.info.memory.textures,dpr:gl.getPixelRatio(),angle:world.root.children[1]?.children[1]?.rotation.y});
    }
    ready(canvas);
  },1);
  return <>
    <color attach="background" args={[p.base]} />
    <fog attach="fog" args={[p.base,6,36]} />
    <hemisphereLight args={[light ? 0xffffff : 0xeaffff, p.accent,light ? 2.35 : 1.2]} />
    <directionalLight ref={lamp} castShadow intensity={light ? 2.55 : 3.15} shadow-mapSize-width={512}
      shadow-mapSize-height={512} shadow-normalBias={.035} shadow-bias={-.0004} />
    <directionalLight position={[3,1,-2]} color={p.accent} intensity={1.8} />
    <primitive object={world.root} dispose={null} />
  </>;
}

export default function Engine(props:EngineProps) {
  return <Canvas frameloop="demand" shadows="basic" dpr={1} camera={{near:.08,far:38,fov:44}}
    gl={{alpha:false,antialias:true,powerPreference:"default"}}>
    <Director key={props.path} {...props} />
  </Canvas>;
}
