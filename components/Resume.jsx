"use client";

import { useEffect, useState } from "react";
import { Download, Maximize2, Minus, Plus, X } from "lucide-react";

const resumePath = "/resume.pdf";

export default function Resume() {
  const [availability, setAvailability] = useState("checking");
  const [viewerOpen, setViewerOpen] = useState(false);
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    const controller = new AbortController();
    fetch(resumePath, { method: "HEAD", signal: controller.signal })
      .then((response) => setAvailability(response.ok ? "ready" : "missing"))
      .catch((error) => {
        if (error.name !== "AbortError") setAvailability("error");
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!viewerOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setViewerOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [viewerOpen]);

  return (
    <>
      <section className="section resume" id="resume">
        <div className="wrap">
          <div className="resume__copy">
            <p className="eyebrow">Resume</p>
            <h2>My resume</h2>
            <p>
              The condensed version of everything on this site. Read it right here,
              or download the PDF to pass on to your team.
            </p>
            <div className="resume__badges" aria-label="Resume format">
              <span>PDF</span>
              <span>1 page</span>
              <span>Updated February 2026</span>
            </div>
            {availability === "ready" ? (
              <div className="resume__actions">
                <a className="btn btn--primary" href={resumePath} download>
                  <Download size={18} /> Download PDF
                </a>
                <button className="btn btn--ghost" type="button" onClick={() => setViewerOpen(true)}>
                  <Maximize2 size={18} /> Read full size
                </button>
              </div>
            ) : (
              <p className="resume__notice" role="status">
                {availability === "checking"
                  ? "Checking for the résumé PDF…"
                  : availability === "error"
                    ? "The résumé PDF couldn't be checked. Please try again later."
                    : "The preview archives don't include the résumé PDF. Add it as public/resume.pdf to enable the download and reader."}
              </p>
            )}
          </div>
          <div className="resume__preview" aria-label="Résumé PDF preview">
            {availability === "ready" ? (
              <iframe src={`${resumePath}#toolbar=0&navpanes=0`} title="Sk Prithulbin Alam résumé preview" />
            ) : (
              <div className="resume__preview-empty">
                <span>PDF</span>
                <strong>Résumé preview</strong>
                <p>The document will appear here when the PDF is added.</p>
              </div>
            )}
          </div>
        </div>
      </section>
      {viewerOpen && (
        <div
          className="resume-viewer-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setViewerOpen(false);
          }}
        >
          <section className="resume-viewer" role="dialog" aria-modal="true" aria-label="Full-size résumé">
            <header className="resume-viewer__toolbar">
              <div><strong>Resume</strong><span>Sk Prithulbin Alam</span></div>
              <div className="resume-viewer__actions">
                <button className="icon-btn" type="button" onClick={() => setZoom((value) => Math.min(value + 10, 160))} aria-label="Zoom in">
                  <Plus size={18} />
                </button>
                <button className="icon-btn" type="button" onClick={() => setZoom((value) => Math.max(value - 10, 70))} aria-label="Zoom out">
                  <Minus size={18} />
                </button>
                <a className="btn btn--primary" href={resumePath} download><Download size={18} /> Download PDF</a>
                <button className="icon-btn" type="button" onClick={() => setViewerOpen(false)} aria-label="Close résumé">
                  <X size={20} />
                </button>
              </div>
            </header>
            <iframe
              src={`${resumePath}#zoom=${zoom}&toolbar=0&navpanes=0`}
              title="Full-size Sk Prithulbin Alam résumé"
            />
          </section>
        </div>
      )}
    </>
  );
}
