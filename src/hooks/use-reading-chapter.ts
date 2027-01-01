import { useEffect, useState } from "react";

// Measure after disclosures, responsive reflow and browser history restoration.
export function useReadingChapter(selector:string,enabled=true) {
  const [chapter,setChapter]=useState("");
  useEffect(()=>{
    if(!enabled) return;
    const sections=Array.from(document.querySelectorAll<HTMLElement>(selector));
    let frame=0;
    function read(){
      frame=0;
      const threshold=Math.max(125,innerHeight*.3);
      const current=sections.filter(el=>el.getBoundingClientRect().top<=threshold).pop();
      setChapter((current || sections[0])?.id || "");
    }
    function request(){ if(!frame) frame=requestAnimationFrame(read); }
    const observer=typeof ResizeObserver!=="undefined" ? new ResizeObserver(request) : null;
    observer?.observe(document.body);
    window.addEventListener("scroll",request,{passive:true});
    window.addEventListener("resize",request);
    read();
    return ()=>{
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll",request);
      window.removeEventListener("resize",request);
    };
  },[selector,enabled]);
  return chapter;
}
