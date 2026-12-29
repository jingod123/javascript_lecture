import React, { useState } from 'react';
import hljs from 'highlight.js/lib/core';
import javascript from 'highlight.js/lib/languages/javascript';
import { Icon } from './Icon';

import xml from 'highlight.js/lib/languages/xml';
hljs.registerLanguage('HTML',xml);
hljs.registerLanguage('javascript', javascript);

export function CodeBlock({ code, language = 'javascript', activeLines = [], copy = true }) {
  const [status, setStatus] = useState('');
  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus('복사됨');
    } catch {
      const field = document.createElement('textarea');
      field.value = code;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      setStatus(copied ? '복사됨' : '복사 실패');
    }
    window.setTimeout(() => setStatus(''), 1800);
  }
  return <div className="code-block">
    <div className="code-toolbar">
      <span className="code-language"><span className="js-mark">{language==='HTML'?'<>':'JS'}</span> {language === 'javascript' ? 'JavaScript' : language}</span>
      {copy && <button className="code-copy" onClick={copyCode}><Icon name={status === '복사됨' ? 'check' : 'copy'} size={15}/>{status || '복사'}</button>}
    </div>
    <pre><code>{code.split('\n').map((line, index) => {
      const html = hljs.getLanguage(language) ? hljs.highlight(line, { language, ignoreIllegals: true }).value : hljs.highlightAuto(line).value;
      return <span className={'code-line' + (activeLines.includes(index + 1) ? ' line-active' : '')} key={index}>
        <span className="line-number" aria-hidden="true">{index + 1}</span><span dangerouslySetInnerHTML={{ __html: html || ' ' }}/>
      </span>;
    })}</code></pre>
  </div>;
}
