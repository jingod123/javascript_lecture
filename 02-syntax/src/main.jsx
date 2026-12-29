import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import Reveal from 'reveal.js';
import 'reveal.js/dist/reveal.css';
import './styles.css';
import { course, slides } from './content/syntax';
import { SlideTemplate } from './components/SlideTemplates';
import { Icon } from './components/Icon';

function slideFromHash() {
  const id = window.location.hash.replace(/^#\/?/, '');
  const index = slides.findIndex(slide => slide.id === id);
  return index < 0 ? 0 : index;
}
function SlideThumbnail({ slide, number, active, onSelect }) {
  const preview = useRef(null);
  const [scale, setScale] = useState(0.18);
  useEffect(() => {
    const observer = new ResizeObserver(entries => setScale(entries[0].contentRect.width / 960));
    observer.observe(preview.current);
    return () => observer.disconnect();
  }, []);
  return <div role="button" tabIndex={0} className={'thumbnail' + (active ? ' active' : '')} onClick={onSelect}
    onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); event.stopPropagation(); onSelect(); } }}
    aria-label={number + ' ' + slide.title}>
    <div className="thumb-window" ref={preview}>
      <div className="thumb-content" style={{ transform: `scale(${scale})` }} ref={node => { if (node) node.inert = true; }} aria-hidden="true">
        <SlideTemplate type={slide.type} data={slide.data} print/>
      </div>
    </div>
    <span className="thumb-label"><b>{String(number).padStart(2, '0')}</b> {slide.title}</span>
  </div>;
}
function App() {
  const revealElement = useRef(null);
  const deck = useRef(null);
  const [index, setIndex] = useState(slideFromHash);
  const [menuOpen, setMenuOpen] = useState(() => window.innerWidth >= 900);
  const [presenting, setPresenting] = useState(false);
  const [overview, setOverview] = useState(false);
  const [reading, setReading] = useState(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const instance = new Reveal(revealElement.current, {
      width: 960, height: 540, margin: 0, minScale: 0.1, maxScale: 2,
      embedded: true, controls: false, progress: false, center: false,
      scrollActivationWidth: null,
      hash: false, history: false, keyboard: true, touch: true,
      transition: 'slide', transitionSpeed: 'default', overview: true,
      keyboardCondition: () => !document.activeElement?.matches('input, textarea, select, [contenteditable="true"]'),
    });
    deck.current = instance;
    let disposed = false;
    function changed(event) {
      const next = event.indexh;
      setIndex(next);
      const hash = '#/' + slides[next].id;
      if (window.location.hash !== hash) window.history.pushState(null, '', hash);
    }
    function syncHash() { instance.slide(slideFromHash()); }
    instance.on('slidechanged', changed);
    instance.on('overviewshown', () => setOverview(true));
    instance.on('overviewhidden', () => setOverview(false));
    instance.initialize().then(() => {
      if (disposed) return;
      instance.slide(slideFromHash());
      if (!window.location.hash) window.history.replaceState(null, '', '#/' + slides[0].id);
      setReady(true);
    }).catch(error => setError(String(error)));
    window.addEventListener('hashchange', syncHash);
    window.addEventListener('popstate', syncHash);
    return () => {
      disposed = true;
      window.removeEventListener('hashchange', syncHash);
      window.removeEventListener('popstate', syncHash);
      instance.destroy();
      deck.current = null;
    };
  }, []);

  useEffect(() => {
    function fullscreenChanged() {
      if (!document.fullscreenElement) setPresenting(false);
      requestAnimationFrame(() => deck.current?.layout());
    }
    document.addEventListener('fullscreenchange', fullscreenChanged);
    return () => document.removeEventListener('fullscreenchange', fullscreenChanged);
  }, []);
  useEffect(() => {
    const frame = requestAnimationFrame(() => deck.current?.layout());
    const timer = window.setTimeout(() => deck.current?.layout(), 100);
    return () => { cancelAnimationFrame(frame); clearTimeout(timer); };
  }, [menuOpen, presenting, reading]);
  useEffect(() => {
    if (overview && reading) setReading(false);
  }, [overview, reading]);

  function goTo(i) {
    if (!ready) return;
    if (overview) deck.current.toggleOverview(false);
    deck.current.slide(i);
    if (window.innerWidth < 900) setMenuOpen(false);
  }
  async function togglePresentation() {
    if (presenting) {
      if (document.fullscreenElement) await document.exitFullscreen();
      setPresenting(false);
    } else {
      setPresenting(true);
      try { await document.documentElement.requestFullscreen?.(); } catch { /* CSS presentation remains available */ }
    }
  }
  function guardInteractiveKeys(event) {
    if (event.target.closest('input, textarea, select, [contenteditable="true"]') ||
      (event.target.closest('button') && (event.key === ' ' || event.key === 'Enter'))) event.stopPropagation();
  }
  return <>
    <div className={'app-shell' + (presenting ? ' presenting' : '')} onKeyDown={guardInteractiveKeys}>
      <header className="topbar">
        <div className="brand"><span className="brand-icon"><Icon name="brand" size={24}/></span><span>교안 스튜디오</span></div>
        <span className="header-divider"/>
        <div className="header-context"><span>{course.subject}</span><Icon name="right" size={15}/><span>{course.chapter}</span></div>
        <div className="header-actions">
          <button className="header-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}><Icon name="menu" size={19}/> 목차</button>
          <button className="header-button present-button" onClick={togglePresentation}><Icon name="expand" size={18}/> 발표 모드</button>
        </div>
      </header>
      <div className={'workspace' + (menuOpen ? ' menu-open' : '')}>
        {menuOpen && <aside className="sidebar" aria-label="슬라이드 목차">
          <div className="sidebar-heading"><span><Icon name="book" size={19}/> 슬라이드 목차</span><b>{String(slides.length).padStart(2, '0')}</b></div>
          <nav className="slide-nav">{slides.map((slide, i) => <button key={slide.id} className={index === i ? 'nav-item active' : 'nav-item'} onClick={() => goTo(i)} aria-current={index === i ? 'page' : undefined}>
            <span className="nav-number">{String(i + 1).padStart(2, '0')}</span><span>{slide.title}</span>{index === i && <span className="active-indicator"/>}
          </button>)}</nav>
          <div className="sidebar-foot"><span className="sidebar-foot-line"/><span>슬라이드 {slides.length}개</span></div>
        </aside>}
        <main className="main-area">
          <div className="page-heading">
            <div><div className="page-kicker"><span className="kicker-dot"/> JAVASCRIPT</div>
              <h1>{course.title}</h1></div>
            <div className="heading-actions">
              <button className="outline-button reading-button" onClick={() => setReading(!reading)}>{reading ? '슬라이드 보기' : '읽기 모드'}</button>
              <button className="outline-button print-button" onClick={() => window.print()}><Icon name="print" size={17}/> PDF 출력</button>
            </div>
          </div>
          <div className={'stage-wrap' + (reading && !presenting ? ' reading-hidden' : '')}>
            <div className="stage">
              <div className="reveal" ref={revealElement}>
                <div className="slides">{slides.map(slide => <section key={slide.id} data-slide-id={slide.id}><SlideTemplate type={slide.type} data={slide.data}/></section>)}</div>
              </div>
              {overview && <div className="overview-panel">
                <div className="overview-heading"><strong>전체 슬라이드</strong><button onClick={() => deck.current?.toggleOverview(false)}>닫기</button></div>
                <div className="thumbnail-grid">{slides.map((slide, i) => <SlideThumbnail key={slide.id} slide={slide} number={i + 1} active={i === index} onSelect={() => goTo(i)}/>)}</div>
              </div>}
            </div>
          </div>
          {reading && !presenting && <div className="reading-view" key={slides[index].id}>
            <SlideTemplate key={slides[index].id} type={slides[index].type} data={slides[index].data}/>
          </div>}
          {error && <p role="alert">{error}</p>}
          <div className="deck-footer">
            <div className="progress-info"><div className="slide-count"><strong>{String(index + 1).padStart(2, '0')}</strong><span>/</span>{String(slides.length).padStart(2, '0')}</div>
              <div className="progress-track" role="progressbar" aria-label="슬라이드 진행률" aria-valuenow={index + 1} aria-valuemin={0} aria-valuemax={slides.length}><div style={{ width: ((index + 1) / slides.length * 100) + '%' }}/></div>
              <span className="progress-percent">{Math.round((index + 1) / slides.length * 100)}%</span>
            </div>
            <div className="navigation-actions">
              <button className={'outline-button overview-button' + (overview ? ' selected' : '')} onClick={() => { if (reading && !presenting) { setReading(false); requestAnimationFrame(() => deck.current?.toggleOverview()); } else deck.current?.toggleOverview(); }} aria-pressed={overview}><Icon name="grid" size={17}/> 전체 보기</button>
              <button className="outline-button" disabled={index === 0} onClick={() => deck.current?.prev()}><Icon name="left" size={18}/> 이전</button>
              <button className="next-button" disabled={index === slides.length - 1} onClick={() => deck.current?.next()}>다음 <Icon name="right" size={18}/></button>
            </div>
          </div>
          <div className="keyboard-hint"><span className="keycap">←</span><span className="keycap">→</span> 키보드로 슬라이드를 이동할 수 있습니다.</div>
          {presenting && <button className="exit-present" onClick={togglePresentation}><Icon name="shrink" size={17}/> 발표 종료</button>}
        </main>
      </div>
    </div>
    <div className="print-deck" aria-hidden="true">{slides.map(slide => <div className="print-slide" key={slide.id}><SlideTemplate type={slide.type} data={slide.data} print/></div>)}</div>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
