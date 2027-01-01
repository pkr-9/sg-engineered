import { Component, lazy, Suspense, useCallback, useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { initialQuality } from "@/spatial/quality";
import { routeWorld } from "./timeline";
import type { Builder } from "./types";
import type { WorldId } from "./kit";
import "./world.css";

const Engine = lazy(()=>import("./Engine"));
const beforePaint = typeof window==="undefined" ? useEffect : useLayoutEffect;
const worlds:Partial<Record<WorldId,()=>Promise<{build:Builder}>>> = {
  chamber:()=>import("./worlds/Chamber"),
  studio:()=>import("./worlds/Workstation"),
  atlas:()=>import("./worlds/Atlas"),
  museum:()=>import("./worlds/Museum"),
  facility:()=>import("./worlds/Facility"),
};

class GraphicsBoundary extends Component<{ children:ReactNode },{failed:boolean}> {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  componentDidCatch(){delete document.documentElement.dataset.world;}
  render(){return this.state.failed ? null : this.props.children;}
}

export function Host() {
  const pathname=useLocation().pathname.replace(/\/$/, "") || "/";
  const id=routeWorld(pathname);
  const [loaded,setLoaded]=useState<{id:WorldId; build:Builder;path:string}>();
  const [light,setLight]=useState(false);
  const [revision,retry]=useState(0);

  beforePaint(()=>{
    const html=document.documentElement;
    const query=matchMedia("(prefers-reduced-motion: reduce)");
    let active=true;
    function refresh() {
      if (!id || query.matches || initialQuality(navigator)==="still" || !window.WebGL2RenderingContext ||
          !window.ResizeObserver || !worlds[id]) {
        delete html.dataset.world;
        setLoaded(undefined);
        return;
      }
      // Reserve the incoming layout before the router restores scroll and focus.
      if(document.querySelector("#universe canvas[data-scene]")) html.dataset.world=id;
      worlds[id]().then(({build})=>{
        if (active && !query.matches) setLoaded({id,build,path:pathname});
      }).catch(()=>{ if(active) {delete html.dataset.world;setLoaded(undefined);} });
    }
    const theme=()=>setLight(html.classList.contains("light"));
    const observer=new MutationObserver(theme);
    observer.observe(html,{attributeFilter:["class"]});
    query.addEventListener("change",refresh);
    theme();
    refresh();
    return ()=>{
      active=false;
      query.removeEventListener("change",refresh);
      observer.disconnect();
      delete html.dataset.world;
    };
  },[id,pathname]);
  const ready=useCallback((canvas:HTMLCanvasElement)=>{
    if (id && loaded?.path===pathname && canvas.isConnected && document.documentElement.dataset.world!==id &&
        (location.pathname.replace(/\/$/,"") || "/")===pathname) {
      document.documentElement.dataset.world=id;
      const target=document.getElementById(location.hash.slice(1));
      const app=target?.closest(".ft-workspace[data-mode=app]");
      if (app) {
        app.scrollIntoView({behavior:"instant"});
        const pane=app.querySelector<HTMLElement>(".ft-window");
        if(pane && target && pane.contains(target)) {
          if(pane.scrollHeight>pane.clientHeight && getComputedStyle(pane).overflowY==="auto") {
            pane.scrollTop+=target.getBoundingClientRect().top-pane.getBoundingClientRect().top-22;
          } else if (!target.matches(".project-section")) target.scrollIntoView({behavior:"instant"});
        }
      } else if (target) target.scrollIntoView({behavior:"instant"});
    }
  },[id,loaded,pathname]);

  useEffect(()=>{
    const stage=document.getElementById("universe")!;
    const lost=(event:Event)=>{
      event.preventDefault();
      delete document.documentElement.dataset.world;
    };
    const restore=()=>retry(n=>n+1);
    stage.addEventListener("webglcontextlost",lost,true);
    stage.addEventListener("webglcontextrestored",restore,true);
    return ()=>{
      stage.removeEventListener("webglcontextlost",lost,true);
      stage.removeEventListener("webglcontextrestored",restore,true);
    };
  },[]);
  return <div id="universe" aria-hidden="true">
    {loaded && <GraphicsBoundary key={revision}><Suspense fallback={null}>
      <Engine path={loaded.path} id={loaded.id} build={loaded.build} light={light} ready={ready} />
    </Suspense></GraphicsBoundary>}
  </div>;
}
