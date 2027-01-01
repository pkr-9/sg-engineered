import { useState, type MouseEvent } from "react";
import { Download, Printer } from "lucide-react";
import { siteConfig } from "@/data/portfolio-data";

export function ResumeActions() {
  const [request, setRequest] = useState(0);
  const [fallback, setFallback] = useState(false);

  function print(event: MouseEvent<HTMLAnchorElement>) {
    // Keep the ordinary PDF link for modified clicks, script-free browsing
    // and browsers without an embedded PDF viewer.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !navigator.pdfViewerEnabled) return;
    event.preventDefault();
    setRequest(previous => previous + 1);
  }

  return (
    <div className="resume-actions">
      <a href={siteConfig.resume} download><Download aria-hidden /> Download Resume</a>
      <a href={siteConfig.resume} onClick={print} target="_blank" rel="noreferrer">
        <Printer aria-hidden /> Print Resume
      </a>
      {request > 0 && (
        <iframe
          key={request}
          title="Résumé print document"
          className="sr-only"
          aria-hidden="true"
          tabIndex={-1}
          src={siteConfig.resume}
          onError={() => setFallback(true)}
          onLoad={event => {
            try {
              event.currentTarget.contentWindow!.print();
            } catch {
              setFallback(true);
            }
          }}
        />
      )}
      {fallback && (
        <p role="status">
          <a href={siteConfig.resume} target="_blank" rel="noreferrer">Open the PDF to print</a>
        </p>
      )}
    </div>
  );
}
