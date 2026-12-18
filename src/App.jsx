import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Maximize2, Minimize2, Pause, Play, Shuffle, RotateCcw,
  Sparkles, SlidersHorizontal, MousePointer2, Orbit, Zap
} from "lucide-react";
import React from "react";
import ParticleScene from "./components/ParticleScene.jsx";

const SHAPES = [
  { id: "tree", label: "Archa", icon: "🎄", hint: "Bayramona nurlar" },
  { id: "heart", label: "Yurak", icon: "❤️", hint: "Yurak shakli" },
  { id: "butterfly", label: "Kapalak", icon: "🦋", hint: "Rangli qanotlar" },
  { id: "rose", label: "Atirgul", icon: "🌹", hint: "Yaproqlardan gul" },
  { id: "moon", label: "Oy", icon: "🌙", hint: "Yorqin hilol" },
  { id: "star", label: "Yulduz", icon: "⭐", hint: "Besh qirrali yulduz" },
  { id: "gift", label: "Sovg‘a", icon: "🎁", hint: "Bayram qutisi" },
  { id: "diamond", label: "Olmos", icon: "💎", hint: "Kristall geometriya" },
  { id: "planet", label: "Sayyora", icon: "🪐", hint: "Halqali sayyora" },
];

const PALETTE = [
  { name: "Aurora", value: "#7c9cff" },
  { name: "Rose", value: "#ff5c9a" },
  { name: "Mint", value: "#42e6b4" },
  { name: "Gold", value: "#ffd16e" },
  { name: "Ice", value: "#72e4ff" },
  { name: "Violet", value: "#b18aff" },
  { name: "White", value: "#f2f5ff" },
];

export default function App() {
  const [active, setActive] = useState("tree");
  const [count, setCount] = useState(8000);
  const [color, setColor] = useState("#7c9cff");
  const [paused, setPaused] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const stageRef = useRef(null);
  const controlsRef = useRef(null);

  const selected = useMemo(() => SHAPES.find((shape) => shape.id === active) ?? SHAPES[0], [active]);

  const randomShape = useCallback(() => {
    const options = SHAPES.filter((shape) => shape.id !== active);
    setActive(options[Math.floor(Math.random() * options.length)].id);
  }, [active]);

  const resetView = useCallback(() => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  }, []);

  const toggleFullscreen = useCallback(async () => {
    if (!document.fullscreenElement) {
      try {
        await stageRef.current?.requestFullscreen?.();
        setFullscreen(true);
      } catch {
        setFullscreen(false);
      }
    } else {
      await document.exitFullscreen?.();
      setFullscreen(false);
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grain" />

      <header className="topbar">
        <a className="brand" href="#top" aria-label="Particle Universe bosh sahifa">
          <span className="brand-mark"><Sparkles size={17} /></span>
          <span>PARTICLE<span className="brand-light">VERSE</span></span>
        </a>
        <div className="top-note"><span className="live-dot" /> INTERACTIVE 3D EXPERIENCE</div>
        <div className="top-actions">
          <span className="system-status"><i /> RENDER ENGINE ACTIVE</span>
        </div>
      </header>

      <section className="intro" id="top">
        <div className="eyebrow"><span /> A WORLD MADE OF LIGHT <span /></div>
        <h1>Choose your <em>universe.</em></h1>
        <p>Minglab yorqin zarrachalardan yaratilgan shakllar olamiga sho‘ng‘ing.</p>
      </section>

      <section className="workspace">
        <div className="stage-column">
          <div className="stage-frame" ref={stageRef}>
            <div className="stage-topline">
              <div className="stage-label"><span className="live-dot" /> LIVE PARTICLE DISPLAY</div>
              <div className="stage-count">{count.toLocaleString("en-US")} <i>PARTICLES</i></div>
            </div>

            <div className="scene-canvas">
              <ParticleScene
                shape={active}
                count={count}
                color={color}
                paused={paused}
                controlsRef={controlsRef}
              />
            </div>

            <div className="stage-caption">
              <span className="caption-icon">{selected.icon}</span>
              <div><strong>{selected.label}</strong><small>{selected.hint}</small></div>
            </div>

            <div className="stage-tools">
              <span className="drag-tip"><MousePointer2 size={13} /> DRAG TO ROTATE · SCROLL TO ZOOM</span>
              <button className="icon-button" onClick={resetView} title="Ko‘rinishni tiklash" aria-label="Ko‘rinishni tiklash"><RotateCcw size={15} /></button>
              <button className="icon-button" onClick={toggleFullscreen} title="Fullscreen" aria-label="Fullscreen">
                {fullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              </button>
            </div>
          </div>

          <div className="stage-underbar">
            <div><span className="underbar-icon"><Orbit size={14} /></span> REAL-TIME 3D PARTICLE SYSTEM</div>
            <div><span className="underbar-dot" /> {paused ? "ANIMATION PAUSED" : "ANIMATION RUNNING"}</div>
          </div>
        </div>

        <aside className="control-panel">
          <div className="panel-heading">
            <div><span className="panel-kicker">CONTROL CENTER</span><h2>Universeni boshqar</h2></div>
            <span className="panel-symbol"><SlidersHorizontal size={16} /></span>
          </div>

          <div className="control-section">
            <div className="section-title"><span>01 / SHAPE LIBRARY</span><small>09 OBJECTS</small></div>
            <div className="shape-grid">
              {SHAPES.map((shape) => (
                <button
                  key={shape.id}
                  className={`shape-button ${active === shape.id ? "active" : ""}`}
                  onClick={() => setActive(shape.id)}
                  aria-pressed={active === shape.id}
                  title={shape.label}
                >
                  <span className="shape-icon">{shape.icon}</span>
                  <span className="shape-name">{shape.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="control-section">
            <div className="section-title"><span>02 / COLOR PALETTE</span><small>CUSTOM TONE</small></div>
            <div className="palette-row">
              {PALETTE.map((swatch) => (
                <button
                  key={swatch.value}
                  className={`color-swatch ${color === swatch.value ? "selected" : ""}`}
                  style={{ "--swatch": swatch.value }}
                  onClick={() => setColor(swatch.value)}
                  aria-label={`${swatch.name} rang`}
                  title={swatch.name}
                />
              ))}
              <label className="custom-color" title="Maxsus rang tanlash">
                <input type="color" value={color} onChange={(event) => setColor(event.target.value)} aria-label="Maxsus rang" />
                <span>+</span>
              </label>
            </div>
          </div>

          <div className="control-section">
            <div className="section-title"><span>03 / PARTICLE DENSITY</span><strong>{count.toLocaleString("en-US")}</strong></div>
            <input
              className="density-slider"
              type="range"
              min="5000"
              max="20000"
              step="1000"
              value={count}
              onChange={(event) => setCount(Number(event.target.value))}
              aria-label="Zarrachalar soni"
              style={{ "--range-progress": `${((count - 5000) / 15000) * 100}%` }}
            />
            <div className="range-labels"><span>5K · PERFORMANCE</span><span>20K · ULTRA</span></div>
          </div>

          <div className="control-section action-section">
            <div className="section-title"><span>04 / EXPERIENCE</span><small>LIVE CONTROLS</small></div>
            <div className="action-grid">
              <button className={`action-button primary ${paused ? "is-paused" : ""}`} onClick={() => setPaused((value) => !value)}>
                {paused ? <Play size={16} /> : <Pause size={16} />}
                {paused ? "Davom ettirish" : "Pauza"}
              </button>
              <button className="action-button" onClick={randomShape}><Shuffle size={16} /> Tasodifiy</button>
            </div>
          </div>

          <div className="panel-footnote"><Zap size={13} /> Shakllar o‘rtasidagi o‘tish real vaqtda amalga oshadi.</div>
        </aside>
      </section>

      <footer className="footer">
        <span>MADE OF A LITTLE MAGIC <b>✦</b></span>
        <span>PARTICLE UNIVERSE <i>·</i> 3D EXPERIENCE</span>
        <span className="footer-version">BUILD 02.7</span>
      </footer>
    </main>
  );
}