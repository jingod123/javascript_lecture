import React, { useState } from 'react';
import { faChrome, faEdge, faFirefoxBrowser, faSafari } from '@fortawesome/free-brands-svg-icons';
import { siReact, siVuedotjs, siNodedotjs, siExpress, siElectron } from 'simple-icons';

const toolLogos = {
  React: [siReact, '#09a8d4', 'https://react.dev/'],
  Vue: [siVuedotjs, '#41b883', 'https://vuejs.org/'],
  'Node.js': [siNodedotjs, '#43853d', 'https://nodejs.org/en'],
  Express: [siExpress, '#202632', 'https://expressjs.com/'],
  'React Native': [siReact, '#087ea4', 'https://reactnative.dev/'],
  Electron: [siElectron, '#286374', 'https://www.electronjs.org/'],
};
import { CodeBlock } from './CodeBlock';
import { CodeRunner } from './CodeRunner';
import { Icon } from './Icon';

function CoverArt() {
  return <svg className="cover-art" viewBox="0 0 390 360" fill="none" aria-hidden="true">
    <defs>
      <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#b9cef9"/></pattern>
    </defs>
    <rect x="12" y="12" width="364" height="336" rx="20" fill="#eef4ff"/>
    <rect x="12" y="12" width="364" height="336" rx="20" fill="url(#dots)" opacity=".7"/>
    <circle cx="197" cy="180" r="125" stroke="#c4d6fa" strokeWidth="1.5"/>
    <circle cx="197" cy="180" r="99" stroke="#d5e2fc" strokeWidth="1.5"/>
    <rect x="51" y="86" width="294" height="205" rx="13" fill="#c5d7fa"/>
    <rect x="44" y="77" width="294" height="205" rx="13" fill="#142747"/>
    <path d="M44 90a13 13 0 0 1 13-13h268a13 13 0 0 1 13 13v22H44z" fill="#20385d"/>
    <circle cx="62" cy="95" r="4" fill="#81a9ff"/><circle cx="76" cy="95" r="4" fill="#557cbf"/><circle cx="90" cy="95" r="4" fill="#41649c"/>
    <path d="M118 95h58" stroke="#58739c" strokeWidth="4" strokeLinecap="round"/>
    <g strokeLinecap="round" strokeWidth="7">
      <path d="M67 132h20" stroke="#4c6793"/><path d="M101 132h39" stroke="#91b3ff"/><path d="M153 132h49" stroke="#a1d4ed"/>
      <path d="M67 153h20" stroke="#4c6793"/><path d="M101 153h28" stroke="#c4a9ff"/><path d="M142 153h75" stroke="#9dbaff"/>
      <path d="M67 174h20" stroke="#4c6793"/><path d="M115 174h53" stroke="#a1d4ed"/><path d="M181 174h36" stroke="#d8e5ff"/>
      <path d="M67 195h20" stroke="#4c6793"/><path d="M101 195h19" stroke="#c4a9ff"/>
      <path d="M67 216h20" stroke="#4c6793"/><path d="M101 216h45" stroke="#91b3ff"/><path d="M159 216h63" stroke="#a1d4ed"/>
      <path d="M67 237h20" stroke="#4c6793"/><path d="M101 237h29" stroke="#c4a9ff"/>
    </g>
    <rect x="277" y="231" width="65" height="65" rx="12" fill="#2864e8"/>
    <path d="m296 250-9 10 9 10m27-20 9 10-9 10m-10-24-8 28" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M29 55h17m-8-8v16M345 42h12m-6-6v12" stroke="#6996ef" strokeWidth="2" strokeLinecap="round"/>
  </svg>;
}

function SlideFrame({ label, title, children }) {
  return <div className="slide-frame">
    <div className="slide-eyebrow"><span className="eyebrow-line"/>{label}</div>
    <h2>{title}</h2>
    <div className="slide-body">{children}</div>
  </div>;
}
function CodeSteps({ data }) {
  const [step, setStep] = useState(0);
  return <><CodeBlock code={data.code} language={data.language} activeLines={data.steps[step].lines}/>
    <div className="step-note"><span>{data.steps[step].text}</span><div className="mini-controls">
      <button onClick={() => setStep(step - 1)} disabled={!step} aria-label="이전 강조 단계"><Icon name="left" size={17}/></button>
      <span>{step + 1}/{data.steps.length}</span>
      <button onClick={() => setStep(step + 1)} disabled={step === data.steps.length - 1} aria-label="다음 강조 단계"><Icon name="right" size={17}/></button>
    </div></div></>;
}
function Practice({ data }) {
  const [score, setScore] = useState(String(data.initial));
  const [result, setResult] = useState(null);
  function run() {
    const n = Number(score);
    setResult(score.trim() === '' || !Number.isFinite(n) || n < 0 || n > 100 ? 'invalid' : n >= data.threshold ? '통과' : '재도전');
  }
  return <><div className="practice-input"><label>점수 (0–100)<input type="number" min="0" max="100" value={score} onChange={e => { setScore(e.target.value); setResult(null); }}/></label>
    <button className="primary-action" onClick={run}><Icon name="play" size={16}/> 결과 확인</button>
    <button className="secondary-action" onClick={() => { setScore(String(data.initial)); setResult(null); }}><Icon name="reset" size={16}/> 초기화</button></div>
    <CodeBlock code={`const score = ${score || '0'};\nconsole.log(score >= ${data.threshold} ? "통과" : "재도전");`}/>
    <div className="result-strip" aria-live="polite">실행 결과 <strong>{result === 'invalid' ? '0–100 사이의 숫자를 입력하세요.' : result || '결과 확인을 눌러 주세요.'}</strong></div>
  </>;
}
function Flow({ data }) {
  const [step, setStep] = useState(0);
  const last = data.values.length;
  return <><div className="flow-track">{data.values.map((value, i) => <React.Fragment key={i}>
    <div className={'flow-node' + (step === i + 1 ? ' current' : '') + (step > i + 1 ? ' done' : '')}><small>반복 {i + 1}</small><strong>i = {value}</strong></div>
    {i < last - 1 && <Icon name="right" size={26}/>}</React.Fragment>)}</div>
    <div className="result-strip" aria-live="polite">현재 단계 <strong>{step ? `console.log(${data.values[step - 1]}) 실행` : '실행 대기'}</strong></div>
    <div className="action-row"><button className="secondary-action" disabled={!step} onClick={() => setStep(step - 1)}><Icon name="left" size={16}/> 이전 단계</button>
      <button className="primary-action" disabled={step === last} onClick={() => setStep(step + 1)}><Icon name="play" size={16}/> {step ? '다음 단계' : '실행 시작'}</button>
      <button className="secondary-action" onClick={() => setStep(0)}><Icon name="reset" size={16}/> 초기화</button></div></>;
}
function Quiz({ data }) {
  const [choice, setChoice] = useState(null);
  const [checked, setChecked] = useState(false);
  return <><div className="definition">{data.prompt}</div>
    <div className="quiz-options">{data.options.map((option, i) => <button key={option} className={choice === i ? 'selected' : ''} onClick={() => { setChoice(i); setChecked(false); }}>{i + 1}. {option}</button>)}</div>
    <button className="primary-action" disabled={choice === null} onClick={() => setChecked(true)}><Icon name="check" size={16}/> 정답 확인</button>
    {checked && <div className="result-strip quiz-feedback" aria-live="polite"><strong>{choice === data.answer ? '정답입니다.' : '다시 생각해 보세요.'}</strong> {data.explanation}</div>}</>;
}
function PasswordDemo({ data, print }) {
  const [password, setPassword] = useState(data.password);
  const [confirmation, setConfirmation] = useState(data.typo);
  const ready = password && confirmation;
  const match = password === confirmation;
  return <div className="password-demo">
    <div>{data.description}</div>
    <div className="password-example">
      <div>비밀번호
        {print ? <span>{password}</span> : <input aria-label="비밀번호 예시" autoComplete="off" spellCheck={false}
          value={password} onChange={event => setPassword(event.target.value)}/>}
      </div>
      <div className={!ready ? '' : match ? 'matched' : 'mismatched'}>비밀번호 확인
        {print ? <span>{confirmation}</span> : <input aria-label="비밀번호 확인 예시" autoComplete="off" spellCheck={false}
          value={confirmation} onChange={event => setConfirmation(event.target.value)}/>}
        <b aria-live="polite">{!ready ? '두 칸에 모두 입력해 주세요.' : match ? '비밀번호가 일치합니다.' : '비밀번호가 일치하지 않습니다.'}</b>
      </div>
    </div>
    <div className="definition">{data.question}</div>
  </div>;
}
function PageExample({ technology }) {
  const styled = technology !== 'HTML';
  return <svg viewBox="0 0 200 190" aria-hidden="true">
    <rect x="19" y="6" width="162" height="166" rx="13" fill={styled ? '#eff5ff' : '#f7f8fa'} stroke={styled ? '#93beff' : '#a6aeba'} strokeWidth="2"/>
    <rect x="36" y="25" width="128" height="21" rx={styled ? 5 : 0} fill={styled ? '#2864e8' : '#cdd3dc'}/>
    <rect x="36" y="60" width="128" height="45" rx={styled ? 6 : 0} fill={styled ? '#bfdbfe' : 'none'} stroke={styled ? 'none' : '#a6aeba'} strokeWidth="2"/>
    {styled && <><path fill="#619ffa" d="M36 105L71 69l24 21 16-14 33 29Z"/><circle cx="134" cy="73" r="7" fill="#ffba25"/></>}
    <path d="M36 120h128M36 130h96" stroke="#99a7bb" strokeWidth="3"/>
    <rect x="36" y="143" width="62" height="16" rx={styled ? 8 : 0} fill={styled ? '#2864e8' : 'none'} stroke={styled ? 'none' : '#a6aeba'} strokeWidth="2"/>
    {technology === 'JavaScript' && <>
      <rect x="48" y="57" width="104" height="65" rx="9" fill="white" stroke="#e9a30b" strokeWidth="3"/>
      <text x="100" y="82" fontSize="16" textAnchor="middle" fill="#20385d">성공!</text>
      <path d="M88 98l9 9 16-17" fill="none" stroke="#07965b" strokeWidth="5"/>
      <path d="M58 140l-7-7m25 5v-10m17 12 8-8" stroke="#e9a30b" strokeWidth="3"/>
      <path d="M76 149l5 32 7-10 13 5Z" fill="#ffbe29" stroke="#684508" strokeWidth="2"/>
    </>}
  </svg>;
}

const browserIcons = { Chrome: faChrome, Edge: faEdge, Firefox: faFirefoxBrowser, Safari: faSafari };

function BrowserBadge({ name }) {
  const [width, height, , , path] = browserIcons[name].icon;
  return <div className="browser-badge">
    {name === 'Chrome' ? <div className="chrome-mark" aria-hidden="true"/> :
      <svg aria-hidden="true" viewBox={`0 0 ${width} ${height}`}>
        <path fill={{ Edge: '#087ec5', Firefox: '#f05423', Safari: '#138bdd' }[name]} d={path}/>
      </svg>}
    {name}
  </div>;
}

function TimelineDetail({ title, detail }) {
  const dialog = React.useRef(null);
  return <>
    <button className="timeline-term" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
      {title} <span aria-hidden="true">ⓘ</span>
    </button>
    <dialog ref={dialog} className="timeline-detail" aria-label={detail.title}
      onKeyDown={event => event.stopPropagation()}
      onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      <div>
        <header>{detail.title}<button aria-label="닫기" onClick={() => dialog.current.close()}>×</button></header>
        <div>{detail.definition}</div>
        <div className="definition">{detail.example}</div>
      </div>
    </dialog>
  </>;
}

function Gallery({ data, print }) {
  const dialog = React.useRef(null);
  const [selected, setSelected] = useState(data.images[0]);
  return <>
    <div className="definition web-purpose"><strong>{data.emphasis}</strong></div>
    <p className="web-intro">{data.description}</p>
    <div className="web-gallery">
      {data.images.map(image => {
        const photo = <img src={image.src} alt={image.caption}/>;
        return <figure key={image.src}>
          {print ? photo : <button aria-label={image.caption + ' 확대'} onClick={() => {
            setSelected(image);
            dialog.current.showModal();
          }}>{photo}</button>}

        </figure>;
      })}
    </div>
    {!print && <dialog ref={dialog} className="web-preview" aria-label={selected.caption}
      onKeyDown={event => event.stopPropagation()} onClick={() => dialog.current.close()}>
      <img src={selected.src} alt={selected.caption}/>
      <button>닫기 ×</button>
    </dialog>}
  </>;
}
export function SlideTemplate({ type, data, print = false }) {
  if (type === 'divider') return <div className="quiz-divider">
    <div className="review-copy">

      <strong>{data.title}</strong>

    </div>
    <svg viewBox="0 0 360 400" aria-hidden="true">
      <circle cx="180" cy="200" r="163" fill="#d4e5ff"/>
      <circle cx="180" cy="200" r="144" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="4 8"/>
      <g transform="rotate(10 180 200)">
        <rect x="91" y="81" width="208" height="266" rx="20" fill="#7eabf9"/>
      </g>
      <g transform="rotate(-8 170 200)">
        <rect x="65" y="65" width="208" height="266" rx="20" fill="#fff" stroke="#20385d" strokeWidth="5"/>
        <rect x="123" y="51" width="92" height="30" rx="10" fill="#20385d"/>
        {[120,187,254].map((y,i) => <g key={y} transform={`translate(91 ${y})`}>
          <rect width="36" height="36" rx="9" fill={i===2 ? '#eef4ff' : '#2864e8'}/>
          {i!==2 && <path d="M9 18l7 7 12-15" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round"/>}
          <path d="M55 10h92M55 26h61" stroke="#b2cbf5" strokeWidth="8" strokeLinecap="round"/>
        </g>)}
      </g>
      <path d="M264 42a68 68 0 1 1-31 129l-35 9 10-36a68 68 0 0 1 56-102" fill="#2864e8"/>
      <text x="264" y="141" fontFamily="Arial" fontWeight="bold" fontSize="91" textAnchor="middle" fill="white">?</text>
      <path d="M36 51l6 19 19 6-19 6-6 19-6-19-19-6 19-6zm259 228 7 22 22 7-22 7-7 22-7-22-22-7 22-7z" fill="#ffb733"/>
    </svg>
  </div>;
  if (type === 'cover') return <div className="cover-slide">
    <div className="cover-content"><div className="cover-chapter"><span/> {data.chapter}</div>
      <h1>{data.title}</h1>
      <div className="cover-rule"/><div className="cover-caption">{data.caption}</div>
    </div><CoverArt/>
  </div>;
  const labels = { gallery: '개념 설명', contents: '학습 목차', goals: '학습 목표', concept: '개념 설명', compare: '비교 설명', code: '코드 설명', practice: '인터랙티브 실습', runner: '코드 실행', visualize: '동작 시각화', quiz: '퀴즈', challenge: '실습 문제', summary: '핵심 정리' };
  const sectionLabel = data.sectionLabel ?? labels[type];
  let content;
  if (data.illustration) return <SlideFrame label={sectionLabel} title={data.title}>
    <div className="exchange-art client-server-art" role="img" aria-label={data.alt} dangerouslySetInnerHTML={{ __html: data.illustration }}/>
  </SlideFrame>;
  if (data.takeaways) return <SlideFrame label={sectionLabel} title={data.title}>
    <dl className="lesson-recap">{data.takeaways.map(([topic, text]) =>
      <div key={topic}><dt>{topic}</dt><dd>{text}</dd></div>
    )}</dl>
  </SlideFrame>;
  if (data.engines) return <SlideFrame label={sectionLabel} title={data.title}>
    <div className="engine-map">
      {data.engines.map(([engine, browsers]) => <div key={engine}>
        <div className="browser-row">{browsers.map(name => <BrowserBadge key={name} name={name}/>)}</div>
        <svg className="engine-link" viewBox="0 0 200 64" preserveAspectRatio="none" aria-hidden="true">
          <path d={browsers.length === 2 ? 'M50 0V24H150V0M100 24V59' : 'M100 0V59'} />
          <path d="M93 51L100 59L107 51"/>
        </svg>
        <strong>{engine}</strong>
      </div>)}
    </div>
  </SlideFrame>;
  if (data.benefits) return <SlideFrame label={sectionLabel} title={data.title}>
    <ol className="benefit-list">{data.benefits.map(([title, description], index) =>
      <li key={title}>
        <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <div><strong>{title}</strong>{description}</div>
      </li>
    )}</ol>
  </SlideFrame>;
  if (data.fields) return <SlideFrame label={sectionLabel} title={data.title}>
    <div className="tool-fields">{data.fields.map(([field, tools]) =>
      <div className="tool-field" key={field}>
        <strong>{field}</strong>
        <div className="tool-logos">{tools.map(name => {
          const [icon, color, href] = toolLogos[name];
          return <a key={name} href={print ? undefined : href} target="_blank" rel="noopener noreferrer" title={name + ' 공식 홈페이지 (새 탭)'}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill={color} d={icon.path}/></svg>
            {name}
          </a>;
        })}</div>
      </div>
    )}</div>
  </SlideFrame>;
  if (type === 'timeline') return <SlideFrame label={sectionLabel} title={data.title}>
    <div className="js-timeline">
      {data.events.map(([year, title, description]) => <div key={year}>
        <div className={year === '현재' ? 'js-year js-present' : 'js-year'}>{year}</div>
        <div className="js-event">
          <strong>{!print && data.details?.[year]
            ? <TimelineDetail title={title} detail={data.details[year]}/>
            : title}</strong>
          {description}
        </div>
      </div>)}
    </div>
  </SlideFrame>;
  if (data.technologies) return <SlideFrame label={sectionLabel} title={data.title}>
    <div className="web-technologies">
      {data.technologies.map(([name, role, description]) => <div key={name}>
        <PageExample technology={name}/>
        <strong>{name} · {role}</strong>
        <span>{description}</span>
      </div>)}
    </div>
  </SlideFrame>;
  if (data.facts) return <SlideFrame label={sectionLabel} title={data.title}>
    <dl className="definition language-facts">
      {data.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
    <ul className="goal-list">{data.items.map(item => <li key={item}><Icon name="check" size={24}/>{item}</li>)}</ul>
  </SlideFrame>;
  if (data.password) return <SlideFrame label={sectionLabel} title={data.title}>
    <PasswordDemo data={data} print={print}/>
  </SlideFrame>;
  if (data.diagram) return <SlideFrame label={sectionLabel} title={data.title}>
    <div className={`request-diagram ${data.diagramClass || ''}`}>
      <div>{data.description}</div>
      {['page-exchange', 'static-resources'].includes(data.diagramClass)
        ? <div className="exchange-art" role="img" aria-label={data.alt} dangerouslySetInnerHTML={{ __html: data.diagram }}/>
        : <img src={data.diagram} alt={data.alt}/>}
      <div className="definition">{data.result}</div>
    </div>
  </SlideFrame>;
  switch (type) {
    case 'gallery': content = <Gallery data={data} print={print}/>; break;
    case 'contents': content = <ol className="lesson-list">{data.items.map((item, i) => <li key={item}><span>{String(i + 1).padStart(2, '0')}</span>{item}</li>)}</ol>; break;
    case 'goals': content = <ul className="goal-list">{data.items.map(item => <li className="fragment" key={item}><Icon name="check" size={24}/>{item}</li>)}</ul>; break;
    case 'concept': content = <>
      <div className="definition"><small>{data.english}</small><strong>{data.definition}</strong></div>
      {data.engineExample && <div className="engine-flow">
        <div><strong>JavaScript 코드</strong><code>{data.engineExample.code}</code></div>
        <span aria-hidden="true">→</span>
        <div><strong>JavaScript 엔진</strong>
          <svg viewBox="0 0 64 64" aria-hidden="true" fill="#2864e8">
            {Array.from({length: 8}, (_, i) => <rect key={i} x="26" y="2" width="12" height="16" rx="2" transform={`rotate(${45*i} 32 32)`}/>)}
            <circle cx="32" cy="32" r="23"/><circle cx="32" cy="32" r="11" fill="white"/>
          </svg>
          코드 분석 및 실행
        </div>
        <span aria-hidden="true">→</span>
        <div><strong>실행 결과</strong><b>{data.engineExample.output}</b>콘솔에 출력</div>
      </div>}
      {data.description && <p>{data.description}</p>}
      {data.keywords && <div className="keywords">{data.keywords.map(k => <span key={k}>{k}</span>)}</div>}
    </>; break;
    case 'compare': content = <table className="compare-table">
      <thead><tr><th>특징</th>{data.columns.map(c => <th key={c}>{c}</th>)}</tr></thead>
      <tbody>{data.rows.map(([label, ...values]) => <tr key={label}>
        <td>{label}</td>
        {values.length === 1
          ? <td colSpan={data.columns.length} style={{ textAlign: 'center' }}>{values[0]}</td>
          : values.map((value, i) => <td key={i}>{value}</td>)}
      </tr>)}</tbody>
    </table>; break;
    case 'code': content = <CodeSteps data={data}/>; break;
    case 'practice': content = <Practice data={data}/>; break;
    case 'runner': content = print ? <CodeBlock code={data.code} copy={false}/> : <CodeRunner code={data.code}/>; break;
    case 'visualize': content = <Flow data={data}/>; break;
    case 'quiz': content = print ? <><div className="definition">{data.prompt}</div><p>선택지: {data.options.join(' / ')}</p><p>정답: {data.options[data.answer]} · {data.explanation}</p></> : <Quiz data={data}/>; break;
    case 'challenge': content = <><p className="goal-text">{data.goal}</p><ul className="requirements">{data.requirements.map(r => <li key={r}>{r}</li>)}</ul><pre className="expected">{data.expected}</pre>
      <div className="disclosures"><details open={print || undefined}><summary>힌트 보기</summary><p>{data.hint}</p></details><details open={print || undefined}><summary>정답 코드 보기</summary><CodeBlock code={data.answer} copy={!print}/></details></div></>; break;
    case 'summary': content = <>
      <ul className={data.highlightConclusion ? 'goal-list highlight-conclusion' : 'goal-list'}>
        {data.items.map(item => <li key={item}><Icon name="check" size={24}/>{item}</li>)}
      </ul>
      {data.keywords.length > 0 && <div className="keywords">{data.keywords.map(k => <span key={k}>{k}</span>)}</div>}
    </>; break;
    default: content = <p>지원하지 않는 슬라이드 유형입니다.</p>;
  }
  return <SlideFrame label={sectionLabel} title={data.title}>{content}</SlideFrame>;
}


