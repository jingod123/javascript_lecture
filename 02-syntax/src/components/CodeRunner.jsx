import React, { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';

// A sandboxed, opaque-origin iframe hosts a disposable worker. The CSP blocks
// network access and the worker can be terminated if code loops indefinitely.
const workerSource = `
self.onmessage = async function(event) {
  const output = [];
  const format = value => {
    if (typeof value === 'string') return value;
    try { return typeof value === 'object' ? JSON.stringify(value) : String(value); }
    catch { return String(value); }
  };
  const capture = kind => (...args) => {
    if (output.length < 200) output.push({ kind, text: args.map(format).join(' ').slice(0, 4000) });
  };
  const console = { log: capture('log'), info: capture('log'), warn: capture('warn'), error: capture('error') };
  try {
    const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
    await new AsyncFunction('console', event.data)(console);
    self.postMessage({ output });
  } catch (error) {
    self.postMessage({ output, error: String(error) });
  }
};`;
const frameDocument = `<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:; connect-src 'none'">
<script>
const source = ${JSON.stringify(workerSource)};
let worker, timer, url;
function stop() { clearTimeout(timer); if (worker) worker.terminate(); if (url) URL.revokeObjectURL(url); }
window.onmessage = function(e) {
  if (!e.data || e.data.kind !== 'run') return;
  stop();
  try {
    url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));
    worker = new Worker(url);
    worker.onmessage = function(event) { stop(); parent.postMessage({ kind: 'result', id: e.data.id, result: event.data }, '*'); };
    worker.onerror = function(event) { stop(); parent.postMessage({ kind: 'result', id: e.data.id, result: { error: event.message || '실행 오류' } }, '*'); };
    timer = setTimeout(function() { stop(); parent.postMessage({ kind: 'result', id: e.data.id, result: { error: '실행 시간이 초과되었습니다 (2초).' } }, '*'); }, 2000);
    worker.postMessage(e.data.code);
  } catch (error) { parent.postMessage({ kind: 'result', id: e.data.id, result: { error: String(error) } }, '*'); }
};
<\/script>`;

export function CodeRunner({ code }) {
  const [source, setSource] = useState(code);
  const [result, setResult] = useState(null);
  const [running, setRunning] = useState(false);
  const frame = useRef(null);
  const runId = useRef(0);
  useEffect(() => {
    function receive(event) {
      if (event.source !== frame.current?.contentWindow || event.data?.kind !== 'result' || event.data.id !== runId.current) return;
      setResult(event.data.result);
      setRunning(false);
    }
    window.addEventListener('message', receive);
    return () => window.removeEventListener('message', receive);
  }, []);
  function run() {
    setRunning(true);
    setResult(null);
    frame.current.contentWindow.postMessage({ kind: 'run', id: ++runId.current, code: source }, '*');
  }
  function reset() {
    runId.current++;
    setSource(code); setResult(null); setRunning(false);
  }
  return <div className="runner">
    <div className="runner-grid">
      <div className="editor-box">
        <div className="code-toolbar"><span className="code-language"><span className="js-mark">JS</span> 편집기</span>
          <button className="code-copy" onClick={async () => { try { await navigator.clipboard.writeText(source); } catch { setResult({ error: '복사 권한을 확인해 주세요.' }); } }}><Icon name="copy" size={15}/> 복사</button>
        </div>
        <textarea aria-label="JavaScript 코드 편집기" spellCheck="false" value={source} onChange={e => setSource(e.target.value)}
          onKeyDown={e => { if (e.key === 'Tab') { e.preventDefault(); const el = e.currentTarget; const start = el.selectionStart; const end = el.selectionEnd; setSource(source.slice(0, start) + '  ' + source.slice(end)); requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = start + 2; }); } }}/>
      </div>
      <div className="console-box"><div className="code-toolbar">콘솔 출력</div>
        <div className="console-output" aria-live="polite">
          {!result && <span className="console-muted">{running ? '실행 중…' : '코드를 실행하면 결과가 표시됩니다.'}</span>}
          {result?.output?.map((item, i) => <div className={item.kind === 'error' ? 'console-error' : ''} key={i}>{item.text}</div>)}
          {result && !result.error && !result.output?.length && <span className="console-muted">출력 내용이 없습니다.</span>}
          {result?.error && <div className="console-error">{result.error}</div>}
        </div>
      </div>
    </div>
    <div className="action-row"><button className="primary-action" disabled={running} onClick={run}><Icon name="play" size={16}/> 코드 실행</button><button className="secondary-action" onClick={reset}><Icon name="reset" size={16}/> 초기화</button></div>
    <iframe ref={frame} title="격리된 코드 실행 환경" sandbox="allow-scripts" srcDoc={frameDocument} hidden/>
  </div>;
}
