export const clamp = (value:number, max=1) => Math.max(0, Math.min(max,value));

export function locate(anchors:number[], scroll:number) {
  const next = anchors.findIndex(y=>y>scroll);
  if (next === 0) return 0;
  if (next < 0) return Math.max(0, anchors.length-1);
  const u = (scroll-anchors[next-1]) / Math.max(1, anchors[next]-anchors[next-1]);
  return next-1+u;
}

export function routeWorld(path:string) {
  switch(path.replace(/\/(?:index\.html)?$/, "")) {
    case "": return "facility";
    case "/projects": return "museum";
    case "/projects/professional":
    case "/projects/tenderlink-platform": return "atlas";
    case "/projects/personal":
    case "/projects/personal-finance-tracker-platform": return "studio";
    case "/contact": return "chamber";
    default: return null;
  }
}
