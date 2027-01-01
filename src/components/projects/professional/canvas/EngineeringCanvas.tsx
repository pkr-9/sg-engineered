import { PortfolioImage } from "@/components/PortfolioImage";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { ChevronDown, Hand, Maximize, Minus, Plus, RotateCcw, ScanLine, Workflow } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { board, getNode, layers, topics, type Layer, type MapNode } from "./model";
import { useBoard } from "./useBoard";
import { Connections } from "./Connections";
import { Inspector } from "./Inspector";
import "./canvas.css";

const names = { workflow: "Business flow", engineering: "Engineering" };
const media = "(max-width: 63.999rem)";

export function EngineeringCanvas() {
  const { hash } = useLocation();
  const [selected, setSelected] = useState(() => topics.find(node => "#" + node.id === hash) ?? layers.workflow[0]);
  const [previous, setPrevious] = useState<MapNode>();
  const [compact, setCompact] = useState(() => window.matchMedia(media).matches);
  const [sheet, setSheet] = useState(false);
  const reading = useRef(false);
  const inspector = useRef<HTMLElement>(null);
  const camera = useBoard(selected);
  const { layer } = selected;
  const { x, y, scale } = camera.view;
  const nodes = layers[layer];
  const [spatial, setSpatial] = useState(true);
  const [live,setLive]=useState(false);
  useEffect(()=>{
    const html=document.documentElement;
    const update=()=>setLive(html.dataset.world==="atlas");
    const observer=new MutationObserver(update);
    observer.observe(html,{attributeFilter:["data-world"]});
    update();
    return ()=>observer.disconnect();
  },[]);
  const [focused,setFocused]=useState(false);
  useEffect(()=>{
    window.dispatchEvent(new Event("sg-selection"));
  },[selected,focused,spatial]);

  useEffect(() => {
    const query = window.matchMedia(media);
    function change() {
      setCompact(query.matches);
      setSheet(false);
    }
    query.addEventListener("change", change);
    return () => query.removeEventListener("change", change);
  }, []);

  function focusSelection() {
    camera.reveal(selected);
    camera.viewport.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (hash === "#canvas") {
      camera.viewport.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus({ preventScroll: true });
    }
  }, [hash, camera.viewport]);

  function inspect(node: MapNode, follow = false) {
    reading.current = false;
    setFocused(true);
    setPrevious(follow && !previous ? selected : undefined);
    setSelected(node);
    camera.reveal(node);
    if (compact) setSheet(true);
    // Bring the technical description and its next action into the keyboard sequence.
    requestAnimationFrame(() => {
      const panel = compact ? document.querySelector(".tl-sheet") : inspector.current;
      if (spatial && live && !compact && panel && panel.getBoundingClientRect().bottom>innerHeight) {
        panel.scrollIntoView({block:"center",behavior:"smooth"});
      }
      panel?.querySelector<HTMLElement>(".tl-notes")?.focus({ preventScroll: true });
    });
  }

  function changeLayer(next: Layer) {
    setFocused(false);
    setPrevious(undefined);
    const first = layers[next][0];
    setSelected(first);
    camera.reset(first);
  }

  const notes = (
    <Inspector
      selected={selected}
      previous={previous}
      onSelect={node => inspect(node, true)}
      onReturn={focusSelection}
      onRead={() => { reading.current = true; setSheet(false); }}
    />
  );

  return (
    <section className="tl-canvas" aria-labelledby="tl-canvas-heading">
      <header className="tl-toolbar">
        <h2 id="tl-canvas-heading"><Workflow aria-hidden />Engineering canvas</h2>
        <div className="tl-layers" role="group" aria-label="Map view">
          {(["workflow", "engineering"] as const).map(key => (
            <button type="button" key={key} aria-pressed={layer === key} onClick={() => changeLayer(key)}>
              {names[key]}
            </button>
          ))}
        </div>
        <div className="tl-jump">
          <select aria-label="Jump to topic" value="" onChange={event => inspect(getNode(event.target.value))}>
            <option value="" disabled>Jump to topic</option>
            {(["workflow", "engineering"] as const).map(key => (
              <optgroup label={names[key]} key={key}>
                {layers[key].map(node => <option key={node.id} value={node.id}>{node.label}</option>)}
              </optgroup>
            ))}
          </select>
          <ChevronDown aria-hidden />
        </div>
      </header>

      <div className="tl-map" data-spatial={spatial} data-layer={layer} data-focus={focused ? selected.id : ""}>
        <div className="tl-map-meta" aria-live="polite">
          <span>{layer === "workflow" ? "Conceptual business workflow" : "Engineering topics by design concern"}</span>
          <button type="button" className="atlas-switch" aria-pressed={spatial}
            onClick={() => setSpatial(value => !value)}>{spatial ? "Technical map" : "3D atlas"}</button>
          <span>{nodes.length} nodes</span>
        </div>
        <p className="sr-only" id="tl-directions">
          Use arrow keys to pan, plus or minus to zoom and zero to fit. Tab through topics and press Enter to inspect.
          Escape returns from the inspector to the map.
        </p>
        <div
          className="tl-viewport" ref={camera.viewport} tabIndex={0} role="group"
          aria-label={names[layer] + " map"} aria-describedby="tl-directions"
          data-dragging={camera.dragging} data-pan={camera.freePan}
          style={{ backgroundPosition: `${x}px ${y}px`, backgroundSize: `${scale * 19}px ${scale * 19}px` }}
          {...(spatial && live ? {} : camera.events)}
        >
          <div className="tl-plane" data-selected={selected.id} style={{
            width: board.width, height: board.height, transform: `translate(${x}px, ${y}px) scale(${scale})`,
          }}>
            <Connections selected={selected} />

            {nodes.map(node => {
              const Icon = node.icon;
              return (
                <button key={node.id} type="button"
                  className="tl-node" data-topic={node.id}
                  aria-pressed={selected.id === node.id}
                  aria-haspopup={compact ? "dialog" : undefined}
                  data-kind={node.kind} data-stage={node.stage}
                  style={{ left: node.x - node.width / 2, top: node.y - node.height / 2, width: node.width, height: node.height }}
                  onFocus={event => { if (event.currentTarget.matches(":focus-visible")) camera.reveal(node); }}
                  onClick={() => inspect(node)}
                >
                  {node.stage ? (
                    <>
                      <small aria-hidden>0{node.stage}</small>
                      <PortfolioImage alt="" width="116" height="88" draggable={false} src={`/assets/professional/${node.id}.svg`} />
                    </>
                  ) : <Icon aria-hidden />}
                  {node.label}
                </button>
              );
            })}
          </div>
        </div>
        <div className="spatial-controls">
          <button type="button" onClick={()=>setFocused(value=>!value)}>{focused?"Fit atlas":"Focus selection"}</button>
          <button type="button" onClick={()=>changeLayer("workflow")}>Reset view</button>
        </div>
        <div className="tl-map-foot">
          <span className="tl-hint">
            {camera.freePan ? "Free pan on · Tap the hand to allow scrolling"
              : compact ? "Swipe across · Tap a topic to inspect" : "Drag to pan · Select a topic to inspect"}
          </span>
          <div className="tl-controls" role="group" aria-label="Map controls">
            <button type="button" aria-pressed={camera.freePan} aria-label="Free pan on touch screens" title="Free pan on touch screens"
              onClick={() => camera.setFreePan(!camera.freePan)}><Hand aria-hidden /></button>
            <button type="button" aria-label="Zoom out" title="Zoom out" onClick={() => camera.zoom(1 / 1.2)}><Minus aria-hidden /></button>
            <output aria-label="Zoom">{Math.round(scale * 100)}%</output>
            <button type="button" aria-label="Zoom in" title="Zoom in" onClick={() => camera.zoom(1.2)}><Plus aria-hidden /></button>
            <button type="button" aria-label="Fit to view" title="Fit to view" onClick={camera.fit}><Maximize aria-hidden /></button>
            <button type="button" aria-label="Reset view" title="Reset view" onClick={() => changeLayer("workflow")}><RotateCcw aria-hidden /></button>
          </div>
        </div>
      </div>

      {compact ? (
        <Sheet open={sheet} onOpenChange={setSheet}>
          <SheetContent side="bottom" className="tl-sheet"
            onOpenAutoFocus={event => {
              event.preventDefault();
              document.querySelector<HTMLElement>(".tl-sheet .tl-notes")?.focus({ preventScroll: true });
            }}
            onCloseAutoFocus={event => { event.preventDefault(); if (!reading.current) focusSelection(); }}>
            <SheetTitle className="tl-inspector-label"><ScanLine aria-hidden /> Technical inspector</SheetTitle>
            <SheetDescription className="sr-only">{selected.label}</SheetDescription>
            {notes}
          </SheetContent>
        </Sheet>
      ) : (
        <aside ref={inspector} className="tl-inspector" aria-label="Technical inspector"
          onKeyDown={event => { if (event.key === "Escape") focusSelection(); }}>
          <h2 className="tl-inspector-label"><ScanLine aria-hidden />Technical inspector</h2>
          {notes}
        </aside>
      )}
    </section>
  );
}
