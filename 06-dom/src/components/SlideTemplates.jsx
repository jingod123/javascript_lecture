import Tree from './Tree'
import movieArrayImage from '../../movies.svg?raw'
import ArrayDemo from './ArrayDemo'
import { OutputSlide } from './Output'
import Lab from './Lab';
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

function DomExample({print}) {
  const [state,set] = useState({})
  const [clicked,click] = useState(false)
  const {text,disabled,color} = print ? {text:true,disabled:true,color:true} : state
  const label = text ? '다시 시작' : '시작'
  const bg = color ? 'seagreen' : 'royalblue'
  const rows = [
    ['text','글자','textContent',label,'글자 변경'],
    ['disabled','속성','disabled',disabled?'true (클릭 불가)':'false (클릭 가능)','속성 변경'],
    ['color','스타일','style.backgroundColor',bg,'배경색 변경']
  ]
  return <div className="button-demo">
    <div className="demo-source"><strong>HTML 원본 <small>(변경 없음)</small></strong><code>{'<button style="background-color: royalblue">시작</button>'}</code></div>
    <table className="compare-table">
      <thead><tr><th>구분</th><th>DOM에서 보는 값</th><th>현재 값</th><th>{print?'원래 값':'직접 바꿔 보기'}</th></tr></thead>
      <tbody>{rows.map(([key,name,prop,value,action],i)=>
        <tr key={key}><td>{name}</td><td><code>{prop}</code></td>
        <td style={{color:state[key]?'var(--blue)':'inherit'}}>{value}</td>
        <td>{print?['시작','false','royalblue'][i]:<button className="secondary-action" aria-pressed={!!state[key]} onClick={()=>{set({...state,[key]:!state[key]});click(false)}}>{action}</button>}</td></tr>
      )}</tbody>
    </table>
    <div className="demo-preview" aria-live="polite">
      <strong>화면</strong>
      <button className="sample-button" style={{backgroundColor:bg}} disabled={!!disabled} onClick={()=>click(true)}>{label}</button>
      <span>{disabled?'disabled 속성이 있어 클릭할 수 없어요.':clicked?'버튼이 클릭됐어요.':'버튼을 눌러 보세요.'}</span>
      {!print&&<button className="secondary-action" onClick={()=>{set({});click(false)}}>초기화</button>}
    </div>

  </div>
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
function Quiz({ data, print }) {
  const [choice, setChoice] = useState(null);
  const [checked, setChecked] = useState(false);
  if (print) return <div className="function-review"><div className="definition">{data.prompt}</div>
    {data.code && <pre>{data.code}</pre>}
    <div>{data.options.map((option,i)=><div key={option}>{i+1}. {option}</div>)}</div>
    <div className="result-strip quiz-feedback"><strong>정답 {data.answer+1}번</strong>{data.explanation}</div>
  </div>
  return <div className="function-review"><div className="definition">{data.prompt}</div>
    {data.code && <pre>{data.code}</pre>}
    <div className="quiz-options">{data.options.map((option, i) => <button key={option} aria-pressed={choice===i} className={choice === i ? 'selected' : ''} onClick={() => { setChoice(i); setChecked(false); }}>{i + 1}. {option}</button>)}</div>
    <button className="primary-action" disabled={choice === null} onClick={() => setChecked(true)}><Icon name="check" size={16}/> 정답 확인</button>
    {checked && <div className="result-strip quiz-feedback" aria-live="polite"><strong>{choice === data.answer ? '정답입니다.' : '다시 생각해 보세요.'}</strong> {data.explanation}</div>}</div>;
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
function DialogCard({item,print}) {
  const {method,question,label,ok,cancel} = item
  function run() {
    const html = `<!doctype html><html lang="ko"><meta charset="utf-8">
      <title>${method}()</title>
      <body style="font:32px system-ui;white-space:pre-wrap"><script>
        const result = ${method}(${JSON.stringify(question)});
        const text = document.createElement('span');
        text.textContent = String(result);
        document.write(text.innerHTML);
      </script></body></html>`
    const url = URL.createObjectURL(new Blob([html],{type:'text/html'}))
    window.open(url,'_blank','noopener')
    setTimeout(()=>URL.revokeObjectURL(url),60000)
  }
  return <div>
    <code>{method}("{question}");</code>
    <strong>{label}</strong>
    <dl>
      <dt>확인</dt><dd>{ok}</dd>
      <dt>취소</dt><dd>{cancel}</dd>
    </dl>
    {!print && <button className="primary-action" onClick={run}>{method} 실행하기 ↗</button>}
  </div>
}

function ValueBox({unset}) {
  return <svg viewBox="0 0 140 140" width="130" height="130" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeDasharray={unset?'6 4':undefined}>
      <path fill={unset?'#e1ecff':'#fff1c5'} d="M70 22 122 49 70 77 18 49Z"/>
      <path fill={unset?'#cfdef9':'#ffe5a3'} d="M18 49 70 77 70 135 18 107Z"/>
      <path fill={unset?'#b5cef3':'#ffda7e'} d="M122 49 70 77 70 135 122 107Z"/>
    </g>
    <circle cx="70" cy="24" r="20" fill="white" stroke="currentColor" strokeWidth="3"/>
    {unset ? <path d="M63 18C63 9 79 9 77 19C76 24 70 23 70 29M70 35v.2" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/> :
      <path d="M56 38 84 10" stroke="currentColor" strokeWidth="4"/>}
  </svg>
}

function RollQuiz({data,print}) {
  const order = [1,2,3,0,4]
  const [step,setStep] = useState(0)
  const [pick,choose] = useState(null)
  const target = order[step]
  const correct = pick === target
  const last = step === order.length-1
  const [value,why,code] = data.cases[target]
  const alt = '왼쪽부터 휴지가 남은 걸이, 심지만 남은 걸이, 빈 걸이, 빈 벽, 테이프가 걸린 걸이'
  if (print) return <img src={data.image} alt={alt} style={{display:'block',height:'100%',maxWidth:'100%',objectFit:'contain',margin:'auto'}}/>
  return <div className="roll-game">
    <div className="roll-question"><b>{step+1} / 5</b><span><code>{value}</code>에 어울리는 사진 속 칸을 눌러 보세요.</span></div>
    <div className="roll-photo" data-prevent-swipe>
      <img src={data.image} alt={alt} draggable={false}/>
      {data.cases.map(([name],i)=>
        <button key={name} disabled={correct} aria-label={alt.replace('왼쪽부터 ','').split(', ')[i]}
          className={pick===i ? correct?'hit':'miss':''} onClick={()=>choose(i)}>
          <span>{order.indexOf(i)<step || (correct && i===target) ? name : i+1}</span>
        </button>)}
    </div>
    <div className="roll-answer" aria-live="polite">
      {correct ? <><div><strong>{last?'다섯 문제 완료!':'정답!'}</strong> {why}<code>{code}</code></div>
        <button className="primary-action" onClick={()=>{choose(null);setStep(last?0:step+1)}}>{last?'다시 풀기':'다음 문제'}</button></>
        : pick===null ? '휴지의 양과 걸이에 무엇이 있는지 살펴보세요.' : '다시 골라 보세요. '+data.cases[pick][1].split(/(?<=[.!]) /)[0]}
    </div>
  </div>
}

function OperatorTable({data,print}) {
  const [shown,setShown] = useState([])
  const all = shown.length === data.rows.length
  return <div className="op-sheet">
    <div>{data.note}</div>
    <table>
      <thead><tr><th>연산자</th><th>의미</th><th>예시</th><th>결과</th></tr></thead>
      <tbody>{data.rows.map(([op,desc,expr,result],i)=>{
        const open=print || shown.includes(i)
        return <tr key={expr}>
          <th scope="row"><code>{op}</code></th><td>{desc}</td>
          <td colSpan={2}>{print ? <code>{expr} → {result}</code> :
            <button aria-expanded={open} onClick={()=>setShown(open?shown.filter(n=>n!==i):[...shown,i])}>
              <code>{expr}</code><span>{open?result:'결과 보기'}</span>
            </button>}</td>
        </tr>
      })}</tbody>
    </table>
    {!print && <button className="op-all" onClick={()=>setShown(all?[]:data.rows.map((_,i)=>i))}>{all?'결과 모두 숨기기':'결과 모두 보기'}</button>}
  </div>
}

function IncrementDemo({print}) {
  const [op,select] = useState('++')
  const after = op === '++' ? 11 : 9
  return <div className="increment-demo">
    <div className="increment-head">
      <span>두 예시 모두 <code>let a = 10;</code>으로 시작합니다.</span>
      {!print && ['++','--'].map(sign=>
        <button key={sign} aria-pressed={op===sign} onClick={()=>select(sign)}
          className={op===sign?'primary-action':'secondary-action'}>
          {sign === '++' ? '증가 ++' : '감소 --'}
        </button>)}
    </div>
    <div className="increment-cards">
      {['전위','후위'].map((name,i)=>
        <div key={name}>
          <strong>{name} · {i?'뒤에':'앞에'} 붙일 때</strong>
          <code>let result = {i?'a'+op:op+'a'};</code>
          <span>{i?'바뀌기 전 값을 반환해요.':'바뀐 값을 반환해요.'}</span>
          <div className="increment-values"><b>result = {i?10:after}</b><span>a = {after}</span></div>
        </div>
      )}
    </div>
    <div className="increment-summary" aria-live="polite">{print ?
      '감소할 때도 --a는 9, a--는 10을 반환하고 연산 후 a는 모두 9입니다.' :
      <>연산 후 a는 둘 다 <b>{after}</b>이지만, 전위는 <b>{after}</b>을, 후위는 <b>10</b>을 반환해요.</>}
    </div>
  </div>
}

function IncrementQuiz({data,print}) {
  const [step,setStep] = useState(0)
  let a = data.initial
  const rows = data.expressions.map(expr=>{
    const terms = expr.split(' + ').map(op=>{
      switch(op){
        case 'a++': return a++
        case '++a': return ++a
        case 'a--': return a--
        case '--a': return --a
      }
    })
    return {expr,after:a,result:terms.length===1 ? terms[0] : terms.join(' + ')+' = '+terms.reduce((x,y)=>x+y)}
  })
  const done = step===rows.length
  return <div className="trace-quiz">
    <div>위에서부터 차례로 실행하면 각 줄에 어떤 값이 출력될까요?</div>
    <table>
      <thead><tr><th><code>let a = {data.initial};</code></th><th>출력값</th><th>실행 후 a</th></tr></thead>
      <tbody>{rows.map(({expr,result,after},i)=>{
        const visible = print || i<step
        return <tr key={expr} className={!print && i===step?'trace-next':''}>
          <td><code>console.log({expr});</code></td>
          <td>{visible?result:'?'}</td><td>{visible?after:'?'}</td>
        </tr>
      })}</tbody>
    </table>
    {!print && <div className="trace-controls">
      <span aria-live="polite">{done?'마지막 줄은 왼쪽의 a++부터 계산해요.':step+' / '+rows.length+'줄 확인'}</span>
      <button className="secondary-action" onClick={()=>setStep(0)} disabled={!step}>초기화</button>
      <button className="primary-action" onClick={()=>setStep(done?0:step+1)}>{done?'다시 풀기':(step+1)+'번째 결과 보기'}</button>
    </div>}
  </div>
}

function ComparisonQuiz({data,print}) {
  const [step,setStep] = useState(0)
  const done = step === data.items.length
  return <div className="trace-quiz">
    <div className="comparison-lines" aria-live="polite">
      {data.items.map(([expr,result],i)=>
        <div key={expr} className={!print && step===i?'trace-next':''}>
          <code>console.log({expr});</code>
          {(print || step>i) && <code className={result?'yes':'no'}>{String(result)}</code>}
        </div>)}
    </div>
    {!print && <div className="trace-controls">
      <span>{step} / {data.items.length}줄 확인</span>
      <button className="secondary-action" disabled={!step} onClick={()=>setStep(0)}>초기화</button>
      <button className="primary-action" onClick={()=>setStep(done?0:step+1)}>{done?'다시 풀기':(step+1)+'번째 결과 보기'}</button>
    </div>}
  </div>
}

const falsyGroups = [
  ['불리언', [['false',false]]],
  ['숫자와 BigInt', [['0',0],['-0',-0],['NaN',NaN],['0n',0n]]],
  ['빈 문자열', [['""','']]],
  ['값이 없을 때', [['null',null],['undefined',undefined]]]
]
const falsyOptions = falsyGroups.flatMap(([,items])=>items)
function FalsyValues({print}) {
  const [pair,setPair] = useState(['0','false'])
  const [left,right] = pair.map(key=>falsyOptions.find(([name])=>name===key)[1])
  const equal = left == right
  return <div className="falsy-page">
    <div className="falsy-panels">
      <div>
        <strong>대표적인 Falsy 값</strong>
        {falsyGroups.map(([group,items])=><div className="falsy-row" key={group}>
          {group==='값이 없을 때' ? <b className="falsy-special">== 비교 예외</b> : <span>{group}</span>}<code>{items.map(([name])=>name).join(', ')}</code>
        </div>)}
      </div>
      <div>
        <strong>두 값을 골라 비교해 보세요</strong>
        <div className="falsy-picker">{pair.map((key,i)=><React.Fragment key={i}>
          {i===1 && <code>==</code>}
          {print ? <code>{key}</code> : <select aria-label={i?'오른쪽 값':'왼쪽 값'} value={key}
            onChange={e=>setPair(pair.map((v,j)=>i===j?e.target.value:v))}>
            {falsyOptions.map(([name])=><option key={name}>{name}</option>)}
          </select>}
        </React.Fragment>)}</div>
        <output aria-live="polite" style={{color:equal?'#007457':'#ad3825'}}>{String(equal)}</output>
        <div className="falsy-samples"><code>null == undefined → true</code><code>null == false → false</code></div>
      </div>
    </div>
    <div className="falsy-note">이 목록에서 <strong>null</strong>과 <strong>undefined</strong>는 <code>==</code>로 비교하면 자기 자신이나 서로와만 같아요.</div>
  </div>
}

function TernaryRow({item,print}) {
  const [index,select] = useState(item.initial)
  const {label,choices,condition,yes,no} = item
  return <div className="ternary-row">
    <div role="group" aria-label={label}>
      <strong>{label}</strong>
      {print ? choices[index] : choices.map((choice,i)=>
        <button key={choice} aria-pressed={index===i} onClick={()=>select(i)}>{choice}</button>)}
    </div>
    <div>
      <code>{condition} ? <span className={index?'chosen':''}>{yes}</span> : <span className={!index?'chosen':''}>{no}</span></code>
      <output aria-live="polite">{index?'true':'false'} → {index?yes:no}</output>
    </div>
  </div>
}

function AssignmentTip({text}) {
  const [open,setOpen] = useState(false)
  return <div className="assignment-tip">
    <button className="secondary-action" aria-expanded={open} onClick={()=>setOpen(!open)}>Tip {open?'닫기':'보기'}</button>
    {open && <span>{text}</span>}
  </div>
}

function LoopTrace({item}) {
  const [step,move] = useState(0)
  const post = item.name === 'do...while'
  const isFor = item.name === 'for'
  const parts = ['let i = 1','i <= 3','console.log(i);','i++']
  const labels = ['초기화','조건식','바디',isFor?'반복 후 구문':'바디에서 증가']
  const order = post ? [0,2,3,1] : [0,1,2,3]
  const trace = [[0,'i를 1로 초기화해요. 이 구문은 한 번만 실행해요.']]
  for(let i=1;i<=3;i++){
    if(!post) trace.push([1,i+' ≤ 3 → 참이므로 바디를 실행해요.'])
    trace.push([2,'console.log(i) 실행 → '+i+' 출력'],[3,'i가 '+i+'에서 '+(i+1)+'로 증가해요.'])
    if(post) trace.push([1,(i+1)+' ≤ 3 → '+(i<3?'참이므로 바디로 돌아가요.':'거짓이므로 반복을 끝내요.')])
  }
  if(!post) trace.push([1,'4 ≤ 3 → 거짓이므로 반복을 끝내요.'])
  const [active,message] = trace[step]
  let current = 1
  const printed = []
  for (const [part] of trace.slice(0,step+1)) {
    if (part === 2) printed.push(current)
    if (part === 3) current++
  }
  const last = step===trace.length-1
  return <div className="loop-trace">
    <div className="loop-live">
    <pre><code>{item.code.split(parts[active]).map((text,i)=>
      <React.Fragment key={i}>{i>0 && <mark>{parts[active]}</mark>}{text}</React.Fragment>)}</code></pre>
      <div className="loop-state">
        <div>현재 값</div>
        <output className={active===3?'changed':''}>i = {current}</output>
        <div>콘솔 출력</div>
        <output>{printed.length ? printed.map((n,k)=>
          <span key={n} className={active===2 && k===printed.length-1?'changed':''}>{n}</span>
        ) : '—'}</output>
      </div>
    </div>
    <div className="loop-path">{order.map((id,i)=><React.Fragment key={id}>
      {i>0 && ' → '}<b className={id===active?'current':''}>{labels[id]}</b>
    </React.Fragment>)} {post?'↩ 바디':'↩ 조건식'}</div>
    <div className="loop-message">{message}</div>
    <div className="loop-step">
      <button className="secondary-action" disabled={!step} onClick={()=>move(0)}>처음</button>
      <span>{step+1} / {trace.length}</span>
      <button className="secondary-action" disabled={!step} onClick={()=>move(step-1)}>이전</button>
      <button className="primary-action" onClick={()=>move(last?0:step+1)}>{last?'다시 보기':'다음 단계'}</button>
    </div>
  </div>
}

function ConditionDemo({items,print,loops=false}) {
  const [index,select] = useState(0)
  const selected = items[index]
  return <div className={loops?'condition-demo loop-demo':'condition-demo'}>
    {loops ? <div><b>while</b>, <b>do...while</b>, <b>for</b>의 실행 순서를 한 단계씩 따라가 보세요.</div>
      : <div>자바스크립트의 조건문에는 <b>if…else</b>와 <b>switch</b>가 있어요.</div>}
    <div className="condition-columns">
      {print ? items.map(item=><CodeBlock key={item.name} code={item.code} copy={false}/>) : <>
        <div className="condition-options">
          {items.map((item,i)=><button key={item.name} aria-pressed={index===i} onClick={()=>select(i)}>
            <code>{item.name}</code><span>{item.description}</span>
          </button>)}
        </div>
        <div aria-live="polite">
          {loops ? <LoopTrace key={selected.name} item={selected}/> : <CodeBlock code={selected.code} copy={false}/>}
        </div>
      </>}
    </div>
  </div>
}

function ReviewTask({data,print}) {
  const {fields,code,prompt,explanation} = data
  const [values,setValues] = useState({})
  const [checked,check] = useState(false)
  function change(i,value) {
    setValues({...values,[i]:value})
    check(false)
  }
  const ready = fields.every((_,i)=>values[i]?.trim())
  const results = fields.map(([,answer],i)=>{
    let value = values[i]?.trim() ?? ''
    if (answer.includes(',')) value = value.split(/\s*[,，]\s*|\s+/).join(', ')
    if (answer==='break') value = value.replace(/\s*;$/,'')
    return value===answer
  })
  const score = results.filter(Boolean).length
  const correct = score===fields.length
  return <form className="review-task" onSubmit={e=>{e.preventDefault();if(ready) check(true)}}>
    <div>{prompt}</div>
    <pre><code>{code}</code></pre>
    <div className="review-fields">{fields.map(([name,answer,options],i)=>
      <div key={name} role="group" aria-label={name} data-grade={checked ? (results[i]?'right':'wrong') : undefined}>
        <b>{name}{checked && (results[i]?' ✓':' ✗')}</b>
        {print ? <code>{options?.join(' / ') || '____'}</code> : options ? options.map(option=>
          <button type="button" key={option} aria-pressed={values[i]===option}
            onClick={()=>change(i,option)}>{option}</button>
        ) : <input aria-label={name} autoComplete="off" spellCheck={false} value={values[i]??''}
          onChange={e=>change(i,e.target.value)}/>}
      </div>)}</div>
    {!print && <div className="review-actions">
      <button type="submit" disabled={!ready} className="primary-action">정답 확인</button>
      <button type="button" className="secondary-action" onClick={()=>{setValues({});check(false)}}>다시 풀기</button>
    </div>}
    {checked && <div role="status" className="review-solution">
      {correct ? <><b>정답이에요! </b>{explanation}</> :
        <><b>{fields.length===1?'오답이에요.':fields.length+'개 중 '+score+'개 정답'} </b>✗ 표시된 답을 수정하고 다시 확인해 보세요.</>}
    </div>}
  </form>
}

function KeywordList({groups,print}) {
  const ref = React.useRef(null)
  const [term,setTerm] = useState([])
  return <>
    <dl className="lesson-recap keyword-list">{groups.map(([topic,entries])=>
      <div key={topic}><dt>{topic}</dt><dd>{entries.map(entry=>print ?
        <code key={entry[0]}>{entry[0]}</code> :
        <button key={entry[0]} aria-haspopup="dialog" onClick={()=>{
          setTerm(entry)
          ref.current.showModal()
        }}>{entry[0]}</button>)}</dd></div>
    )}</dl>
    {!print && <dialog ref={ref} className="term-dialog" aria-label={term[0]}
      onKeyDown={e=>e.stopPropagation()} onClick={e=>{if(e.target===ref.current)ref.current.close()}}>
      <div>
        <strong>{term[0]}</strong>
        <div>{term[1]}</div>
        <code>{term[2]}</code>
        <button className="primary-action" onClick={()=>ref.current.close()}>닫기</button>
      </div>
    </dialog>}
  </>
}

function CallbackUses({data,print}) {
  const [likes,setLikes]=useState(0)
  const [alarm,setAlarm]=useState('')
  const [prices,setPrices]=useState([])
  const timer=React.useRef(null)
  const button=React.useRef(null)
  React.useEffect(()=>{
    if(print) return
    const target=button.current
    const like=()=>setLikes(n=>n+1)
    target.addEventListener('click',like)
    return ()=>{
      target.removeEventListener('click',like)
      clearTimeout(timer.current)
    }
  },[print])
  function schedule(){
    setAlarm('2초 대기 중…')
    const notify=()=>setAlarm('시간이 됐다!')
    timer.current=setTimeout(notify,2000)
  }
  function discount(){
    const half=price=>price/2
    setPrices([2000,4000,6000].map(half))
  }
  const outputs=[likes+'개',alarm,prices.map(n=>n+'원').join(', ')]
  return <div className="callback-uses">
    <div>{data.intro}</div>
    {data.examples.map(([title,note,prefix,fn,label,result],i)=>
      <div className="use-row" key={fn}>
        <div><strong>{title}</strong><code>{prefix}<b>{fn}</b>{i===1?', 2000);':');'}</code>
          <div>{note}</div></div>
        <div className="use-action">
          {print ? result : <>
            <button ref={i===0?button:null} disabled={i===1 && alarm==='2초 대기 중…'}
              onClick={[undefined,schedule,discount][i]}>{label}</button>
            <output aria-live="polite">{outputs[i]}</output>
          </>}
        </div>
      </div>)}
  </div>
}

export function SlideTemplate({ type, data, print = false }) {
  if (type === 'exerciseOnly') return <SlideFrame label={data.topic} title={data.title}>
    <div style={{fontSize:21,lineHeight:1.45,wordBreak:'keep-all'}}>
      <strong>{data.goal}</strong>
      <ol style={{listStyle:'decimal',paddingLeft:30,margin:'16px 0',lineHeight:1.75}}>
        {data.requirements.map(item=><li key={item}>{item}</li>)}
      </ol>
      <table className="compare-table" style={{fontSize:18,lineHeight:1.15}}>
        <thead><tr><th>첫 번째 카드</th><th>두 번째 카드</th><th>예상 출력</th></tr></thead>
        <tbody>{data.examples.map(row=><tr key={row.join()}>{row.map((value,i)=><td key={i}>{value}</td>)}</tr>)}</tbody>
      </table>
    </div>
  </SlideFrame>
  if (type === 'callbackUses') return <SlideFrame label={data.topic} title={data.title}>
    <CallbackUses data={data} print={print}/>
  </SlideFrame>
  if (type === 'callbackQuestion') return <SlideFrame label={data.topic} title={data.title}>
    <div className="match-question">
      <div className="match-scene">
        <div aria-label="별 카드 두 장"><span>★</span><span>★</span></div>
        <div>
          <div><b>연습 모드</b> 짝이 맞으면 “잘했어요!”를 보여 준다.</div>
          <div><b>점수 모드</b> 짝이 맞으면 “10점 획득!”을 보여 준다.</div>
        </div>
      </div>
      <strong>{data.question}</strong>
      {print ? <p>{data.answer}</p> : <details><summary>생각한 답과 비교하기</summary>{data.answer}</details>}
    </div>
  </SlideFrame>
  if (type === 'callbackIntro') return <SlideFrame label={data.topic} title={data.title}>
    <div className="callback-intro">
      <div>{data.definition}</div>
      {data.steps.map(([label,code,description],i)=><div className="match-step" key={label}>
        <strong>{i+1}. {label}</strong>
        <div><code>{code}</code><div>{description}</div></div>
      </div>)}
    </div>
  </SlideFrame>
  if (type === 'scopeDiagram') return <SlideFrame label={data.topic} title={data.title}>
    <div className="scope-lesson">
      <div>{data.definition}</div>
      <CodeBlock code={data.code} activeLines={[11]} copy={false}/>
      <div className="scope-global">
        <strong>전역 스코프 (Global Scope)</strong>
        <code>const name = "홍길동";</code>
        <div className="scope-local">
          <strong>함수 스코프 (Function Scope)</strong>
          <code>const message = "안녕하세요";</code>
          <div>greet 안에서는 name과 message를 모두 읽을 수 있다.</div>
        </div>
        <div>11행은 함수 밖에서 message를 읽으므로<br/><b>ReferenceError</b>가 발생한다.</div>
      </div>
    </div>
  </SlideFrame>
  if (type === 'hoistingConcept') return <SlideFrame label={data.topic} title={data.title}>
    <div className="hoist-concept">
      <div>{data.definition}</div>
      {data.cases.map(item=><div key={item.label}>
        <strong>{item.label}</strong>
        <pre>{item.code}</pre>
        <div>{item.reason}</div>
      </div>)}
    </div>
  </SlideFrame>
  if (type === 'arrowRules') return <SlideFrame label={data.topic} title={data.title}>
    <div className="arrow-rules">{data.rules.map(r=><div key={r.title}>
      <strong>{r.title}</strong>
      <div>{r.rule}</div>
      <div className="rule-change">
        <span>생략 전</span><code>{r.before}</code>
        <span>생략 후</span><code>{r.after}</code>
      </div>
      <div>{r.note}</div>
      <code>{r.examples}</code>
    </div>)}</div>
  </SlideFrame>
  if (type === 'arrowStructure') return <SlideFrame label={data.topic} title={data.title}>
    <div className="arrow-structure">
      <div><strong>함수 표현식</strong><code>{data.original}</code></div>
      <div><strong>화살표 함수</strong><code>{data.block}</code></div>
      <div className="arrow-parts">
        {data.parts.map(([token,label],i)=><div key={label}>
          <code>{token}{i===3 && ';'}</code><span>{label}</span>
        </div>)}
      </div>
      <div>{data.note}</div>
    </div>
  </SlideFrame>
  if (type === 'functionValue') return <SlideFrame label={data.topic} title={data.title}>
    <div className="fn-value">
      <div>{data.definition}</div>
      <div className="value-examples">
        {data.examples.map(([label,left,value])=><div key={label}>
          <strong>{label}</strong><code>{left}<mark>{value}</mark>;</code>
        </div>)}
      </div>
      <table className="compare-table">
        <thead><tr><th>코드</th><th>저장되는 값</th><th>사용 방법</th></tr></thead>
        <tbody>{data.rows.map(([code,value,use])=><tr key={code}>
          <td><code>{code}</code></td><td>{value}</td><td>{use}</td>
        </tr>)}</tbody>
      </table>
    </div>
  </SlideFrame>
  if (type === 'functionForms') return <SlideFrame label={data.topic} title={data.title}>
    <div className="fn-forms">
      {data.examples.map(ex=><div key={ex.label}>
        <strong>{ex.label}</strong>
        <pre>{ex.before}<mark>{ex.focus}</mark>{ex.after}{'\n  return a + b;\n'}{ex.end}</pre>
        <div>{ex.note}</div>
      </div>)}
      <div className="fn-common">
        <strong>공통점</strong>
        <div>두 함수 모두 <code>add(2, 3)</code>으로 호출하면 <b>5</b>를 반환한다.</div>
      </div>
    </div>
  </SlideFrame>
  if (type === 'logReturn') return <SlideFrame label={data.topic} title={data.title}>
    <div className="log-return">
      {data.examples.map(code=><CodeBlock key={code} code={code} activeLines={[2]} copy={false}/>)}
      <table className="compare-table">
        <thead><tr><th>구분</th><th>console.log() 사용</th><th>return 사용</th></tr></thead>
        <tbody>{data.rows.map(row=><tr key={row[0]}>{row.map(cell=><td key={cell}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  </SlideFrame>
  if (type === 'returnStructure') return <SlideFrame label={data.topic} title={data.title}>
    <div className="fn-structure">
      <div>{data.definition}</div>
      <svg viewBox="0 0 850 280" role="img" aria-label="add(2, 3)을 호출하면 매개변수 a는 2를, b는 3을 받는다. return a + b는 5를 반환하고 result에 5가 저장된다.">
        <rect width="850" height="155" y="8" rx="16" fill="#f1f5fb"/>
        <g stroke="#899db9" strokeWidth="2" fill="none">
          <path d="M236 59v6h62v-6 M360 46H512 M304 92H512 M329 222v7h62v-7 M437 209H512 M175 225v35h337"/>
        </g>
        <g fontFamily="Consolas, monospace" fontSize="28" fill="#14233d" style={{letterSpacing:0}} xmlSpace="preserve">
          <text x="36" y="54"><tspan fill="#8341bf">function</tspan>{' '}<tspan fill="#205bd4">add</tspan>(<tspan fill="#205bd4">a, b</tspan>){' {'}</text>
          <text x="90" y="100"><tspan fill="#8341bf">return</tspan>{' '}a + b;</text>
          <text x="36" y="144">{'}'}</text>
          <text x="36" y="217"><tspan fill="#8341bf">const</tspan>{' '}<tspan fill="#08745c">result</tspan>{' = '}<tspan fill="#205bd4">add</tspan>(<tspan fill="#205bd4">2, 3</tspan>);</text>
        </g>
        <g fontSize="20" fontWeight="650" fill="#243956">
          <text x="532" y="52" fill="#205bd4">매개변수 a와 b</text>
          <text x="532" y="99">반환문</text>
          <text x="532" y="131" fontWeight="500">2 + 3의 결과인 5를 반환한다.</text>
          <text x="532" y="216" fill="#205bd4">인수 2와 3을 전달한다.</text>
          <text x="532" y="264" fill="#08745c">result에 반환값 5가 저장된다.</text>
        </g>
      </svg>
    </div>
  </SlideFrame>
  if (type === 'functionStructure') return <SlideFrame label={data.topic} title={data.title}>
    <div className="fn-structure">
      <div>{data.definition}</div>
      <svg viewBox="0 0 850 280" role="img" aria-label="function은 선언 키워드, greet은 함수 이름이다. 빈 괄호는 매개변수가 없다는 뜻이다. greet()을 호출하면 Hello!가 출력된다.">
        <rect x="0" y="70" width="850" height="144" rx="16" fill="#f1f5fb"/>
        <path d="M108 37V83 M254 37V83 M470 37V53H320V83 M470 145H635V162 M193 250H267" stroke="#899db9" strokeWidth="2" fill="none"/>
        <g fill="#243956" fontSize="20" fontWeight="650" textAnchor="middle">
          <text x="108" y="26">함수 선언 키워드</text>
          <text x="254" y="26">함수 이름</text>
          <text x="470" y="26">매개변수 영역</text>
          <text x="635" y="188">함수 실행문</text>
          <text x="330" y="257">함수 호출</text>
        </g>
        <g fill="#14233d" fontFamily="Consolas, monospace" fontSize="30" style={{letterSpacing:0}}>
          <text x="36" y="115" fill="#8341bf" textLength="144">function</text>
          <text x="209" y="115" fill="#205bd4" textLength="90">greet</text>
          <text x="302" y="115">{'() {'}</text>
          <text x="79" y="155">console.log(<tspan fill="#08745c">"Hello!"</tspan>);</text>
          <text x="36" y="195">{'}'}</text>
          <text x="36" y="260"><tspan fill="#205bd4">greet</tspan>();</text>
        </g>
      </svg>
    </div>
  </SlideFrame>
  if (type === 'functionIntro') return <SlideFrame label={data.topic} title={data.title}>
    <div className="fn-intro">
      <div>{data.definition}</div>
      <div className="fn-flow">{data.steps.map(([label,value],i)=>
        <React.Fragment key={label}>
          {i>0 && <span aria-hidden="true">→</span>}
          <div><strong>{label}</strong>{value}</div>
        </React.Fragment>)}</div>
      <strong>함수를 사용하는 이유</strong>
      <ul>{data.reasons.map(reason=><li key={reason}>{reason}</li>)}</ul>
    </div>
  </SlideFrame>
  if (type === 'reviewTask') return <SlideFrame label={data.topic} title={data.title}><ReviewTask data={data} print={print}/></SlideFrame>
  if (type === 'loopControl') return <SlideFrame label={data.topic} title={data.title}>
    <div className="control-pair">{data.items.map(({keyword,result,note})=>
      <div key={keyword}>
        <strong>{keyword}</strong>
        <CodeBlock copy={false} activeLines={[3]} code={`for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    ${keyword};
  }
  console.log(i);
}`}/>
        <div>출력　<code>{result}</code></div>
        <span>{note}</span>
      </div>
    )}</div>
    <div className="control-summary"><b>break</b>는 반복을 끝내고, <b>continue</b>는 이번 회차의 남은 코드만 건너뜁니다.</div>
  </SlideFrame>
  if (type === 'loops') return <SlideFrame label={data.topic} title={data.title}><ConditionDemo items={data.items} print={print} loops/></SlideFrame>
  if (type === 'conditions') return <SlideFrame label={data.topic} title={data.title}><ConditionDemo items={data.items} print={print}/></SlideFrame>
  if (type === 'ternary') return <SlideFrame label={data.topic} title={data.title}>
    <div className="ternary-demo">
      <div>조건식 <b>?</b> 참일 때의 값 <b>:</b> 거짓일 때의 값</div>
      {data.items.map(item=><TernaryRow key={item.label} item={item} print={print}/>)}
    </div>
  </SlideFrame>
  if (type === 'falsyValues') return <SlideFrame label={data.topic} title={data.title}><FalsyValues print={print}/></SlideFrame>
  if (type === 'comparisonQuiz') return <SlideFrame label={data.topic} title={data.title}><ComparisonQuiz data={data} print={print}/></SlideFrame>
  if (type === 'incrementQuiz') return <SlideFrame label={data.topic} title={data.title}><IncrementQuiz data={data} print={print}/></SlideFrame>
  if (type === 'increment') return <SlideFrame label={data.topic} title={data.title}><IncrementDemo print={print}/></SlideFrame>
  if (type === 'operators') return <SlideFrame label={data.topic} title={data.title}><OperatorTable data={data} print={print}/></SlideFrame>
  if (type === 'rollQuiz') return <SlideFrame label="02 · 사진 퀴즈" title={data.title}><RollQuiz data={data} print={print}/></SlideFrame>
  if (type === 'emptyVisual') return <SlideFrame label={data.topic} title={data.title}>
    <div className="value-pair">{data.items.map(([name,label,code,note]) =>
      <div key={name}>
        <strong>{name}</strong>
        <ValueBox unset={name==='undefined'}/>
        <b>{label}</b>
        <code>{code}</code>
        <span>{note}</span>
      </div>
    )}</div>
  </SlideFrame>;
  if (type === 'typeGroups') return <SlideFrame label={data.topic} title={data.title}>
    <div className="type-groups">{data.groups.map(group =>
      <div key={group.title}>
        <strong>{group.title}</strong>
        <dl>{group.rows.map(([name,description]) =>
          <div key={name}><dt>{name}</dt><dd>{description}</dd></div>
        )}</dl>
      </div>
    )}</div>
    <div className="type-summary">원시 자료형은 <strong>하나의 값</strong>을 나타내고, 객체는 <strong>여러 값</strong>을 담을 수 있습니다.</div>
  </SlideFrame>;
  if (type === 'primitives') return <SlideFrame label={data.topic} title={data.title}>
    <div className="declaration-cards primitive-cards">
      {data.items.map(([name,label,example,note]) => <div key={name}>
        <strong>{name}</strong>
        <div>{label}</div>
        <code>{example}</code>
        <div className="primitive-note">{note}</div>
      </div>)}
    </div>
  </SlideFrame>;
  if (type === 'assignment') return <SlideFrame label={data.topic} title={data.title}>
    <div className="assignment">
      {data.facts ? <div className="cafe-example">
        <div>{data.facts.map(([label,value])=><div key={label}>{label}<strong>{value}</strong></div>)}</div>
        <img src={data.image} alt={data.alt}/>
      </div> : data.menu ? <div className="cafe-example">
        <div>{data.menu.map(([name,price],i)=><div key={name}><b>{i+1}</b>{name}<strong>{price}</strong></div>)}</div>
        <img src={data.image} alt={data.alt}/>
      </div> : data.image && <img src={data.image} alt={data.alt}/>}
      {data.example && <div className="addition-example" aria-label="입출력 예시">
        {data.example.map(([label,value],i)=><React.Fragment key={label}>
          {i>0 && <b>{i===1?'+':'='}</b>}
          <div>{label}<strong>{value}</strong></div>
        </React.Fragment>)}
      </div>}
      <ol>{data.steps.map((step,i)=><li key={step}><b>{i+1}</b>{step}</li>)}</ol>
      {data.tip && !print && <AssignmentTip text={data.tip}/>}
    </div>
  </SlideFrame>
  if (type === 'dialog') return <SlideFrame label={data.topic} title={data.title}>
    <div className="out-grid dialog-grid">{data.items.map(item =>
      <DialogCard key={item.method} item={item} print={print}/>
    )}</div>
  </SlideFrame>;
  if (type === 'declarations') return <SlideFrame label={data.topic} title={data.title}>
    <div className="declaration-cards">
      {data.items.map(({keyword,label,example}) => <div key={keyword}>
        <strong>{keyword}{label && <small> ({label})</small>}</strong>
        <code>{example}</code>
        <div>재선언 {keyword === 'var' ? '가능' : '불가'}</div>
        <div>재할당 {keyword === 'const' ? '불가' : '가능'}</div>
      </div>)}
    </div>
    <div className="declaration-tip">변수 선언은 <code>let</code>, 상수 선언은 <code>const</code></div>
  </SlideFrame>;
  if (type === 'output') return <SlideFrame label={data.topic} title={data.title}><OutputSlide print={print}/></SlideFrame>;
  if (type === 'stackHeap') return <SlideFrame label={data.topic} title={data.title}>
    <div className="heap-lesson">
      <p>함수의 실행 순서는 스택으로, 객체가 저장되는 공간은 힙으로 이해할 수 있어요.</p>
      <div className="heap-columns">
        <div><strong>스택 (Stack)</strong>
          <div className="stack-picture">
            <div>두 번째 함수의 실행 정보</div>
            <div>첫 번째 함수의 실행 정보</div>
            <div>전역 코드의 실행 정보</div>
          </div>
          <p>함수를 호출하면 실행 정보가 위에 쌓여요. 가장 나중에 호출한 함수가 먼저 끝나요.</p>
        </div>
        <div><strong>힙 (Heap)</strong>
          <div className="heap-picture"><span>객체 A</span><span>배열</span><span>객체 B</span></div>
          <p>객체와 배열이 저장되는 공간이에요. 더 이상 접근할 수 없는 객체는 가비지 컬렉터가 정리해요.</p>
        </div>
      </div>
      <small>실행 중인 함수는 참조를 통해 힙에 있는 객체를 사용할 수 있어요.</small>
    </div>
  </SlideFrame>;
  if (type === 'memory') return <SlideFrame label={data.topic} title={data.title}>
    <div className="student-memory">
      <p>const로 선언한 student는 속성을 수정한 뒤에도 같은 객체 A를 가리켜요.</p>
      <div className="memory-map">
        <div className="memory-binding"><small>변수 영역</small><b>const student</b><small>참조값 A</small></div>
        <div className="memory-link">A를 가리킴</div>
        <div className="memory-data">
          <strong>객체 영역(힙) · 위치 A의 학생 데이터</strong>
          
          <div><b>속성</b><b>변경 전</b><b>변경 후</b></div>
          <div><span>name</span><span>"김철수"</span><span>"김철수"</span></div>
          <div><span>age</span><span>25</span><b>26</b></div>
          <div><span>major</span><span>없음</span><b>"컴퓨터공학"</b></div>
          <div><span>isStudent</span><span>true</span><b>삭제됨</b></div>
        </div>
      </div>
      
      <div className="memory-rule"><b>가능</b><code>student.age = 26</code>A에 있는 객체의 나이만 바꿔요.</div>
      <div className="memory-rule"><b>오류</b><code>student = {}</code>const라서 새 객체 B로 참조를 바꿀 수 없어요.</div><div className="address-note">A와 B는 메모리 위치를 설명하기 위한 표시예요. JavaScript에서는 실제 주소가 보이지 않아요.</div>
    </div>
  </SlideFrame>;
  if (type === 'lab') return <SlideFrame label={data.topic} title={data.title}><Lab data={data} print={print}/></SlideFrame>;
  if (type === 'divider') return <div className="quiz-divider">
    <div className="review-copy"><strong>{data.title.split(", ")[0]},<br/>{data.title.split(", ")[1]}</strong>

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
      <h1>{data.titleLines?.map(line => <span key={line} style={{display:'block', whiteSpace:'nowrap'}}>{line}</span>) ?? data.title}</h1>
      <div className="cover-rule"/><div className="cover-caption">{data.caption}</div>
    </div><CoverArt/>
  </div>;
  const labels = { gallery: '개념 설명', contents: '학습 목차', goals: '학습 목표', concept: '개념 설명', compare: '비교 설명', code: '코드 설명', practice: '인터랙티브 실습', runner: '코드 실행', visualize: '동작 시각화', quiz: '퀴즈', challenge: '실습 문제', summary: '핵심 정리' };
  let content;
  if (data.takeaways) return <SlideFrame label={data.topic ?? labels[type]} title={data.title}>
    <KeywordList groups={data.takeaways} print={print}/>
  </SlideFrame>;
  if (data.engines) return <SlideFrame label={data.topic ?? labels[type]} title={data.title}>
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
  if (data.benefits) return <SlideFrame label={data.topic ?? labels[type]} title={data.title}>
    <ol className="benefit-list">{data.benefits.map(([title, description], index) =>
      <li key={title}>
        <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <div><strong>{title}</strong>{description}</div>
      </li>
    )}</ol>
  </SlideFrame>;
  if (data.fields) return <SlideFrame label={data.topic ?? labels[type]} title={data.title}>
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
  if (type === 'timeline') return <SlideFrame label="JavaScript의 역사" title={data.title}>
    <div className="js-timeline">
      {data.events.map(([year, title, description]) => <div key={year}>
        <div className={year === '현재' ? 'js-year js-present' : 'js-year'}>{year}</div>
        <div className="js-event"><strong>{title}</strong>{description}</div>
      </div>)}
    </div>
  </SlideFrame>;
  if (data.technologies) return <SlideFrame label={data.topic ?? labels[type]} title={data.title}>
    <div className="web-technologies">
      {data.technologies.map(([name, role, description]) => <div key={name}>
        <PageExample technology={name}/>
        <strong>{name} · {role}</strong>
        <span>{description}</span>
      </div>)}
    </div>
  </SlideFrame>;
  if (data.facts) return <SlideFrame label={data.topic ?? labels[type]} title={data.title}>
    <dl className="definition language-facts">
      {data.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
    <ul className="goal-list">{data.items.map(item => <li key={item}><Icon name="check" size={24}/>{item}</li>)}</ul>
  </SlideFrame>;
  if (data.password) return <SlideFrame label={data.topic ?? labels[type]} title={data.title}>
    <PasswordDemo data={data} print={print}/>
  </SlideFrame>;
  if (data.diagram) return <SlideFrame label={data.topic ?? labels[type]} title={data.title}>
    <div className={`request-diagram ${data.diagramClass || ''}`}>
      <div>{data.description}</div>
      <img src={data.diagram} alt={data.alt}/>
      <div className="definition">{data.result}</div>
    </div>
  </SlideFrame>;
  switch (type) {
    case 'gallery': content = <Gallery data={data} print={print}/>; break;
    case 'contents': content = <ol className="lesson-list">{data.items.map((item, i) => <li key={item}><span>{String(i + 1).padStart(2, '0')}</span>{item}</li>)}</ol>; break;
    case 'goals': content = <ul className="goal-list">{data.items.map((item,i) => <li className={i && !print ? "fragment" : undefined} key={item}><Icon name="check" size={24}/>{item}</li>)}</ul>; break;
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
    case 'lengthLoop': content = <div className="loop-intro">
      <div className="loop-start"><code>const scores = [80, 65, 95]</code><span>요소가 3개이므로 <b>scores.length는 3</b>이에요.</span></div>
      <div className="length-layout">
        <div>
          <strong>인덱스는 0부터 시작해요.</strong>
          <div className="loop-steps">{data.values.map((v,i)=><div key={i}><b>{v}</b><small>i = {i}</small></div>)}</div>
          <p>마지막 인덱스는 <b>길이 − 1</b>이므로 2예요.</p>
        </div>
        <div>
          <strong>i가 배열 길이보다 작을 때만 읽어요.</strong>
          <pre>for (let i = 0; <b>i &lt; scores.length</b>; i++) {'{'}<br/>{'  '}console.log(scores[i])<br/>{'}'}</pre>
        </div>
      </div>
      <div className="length-flow">{[...data.values,null].map((v,i)=><React.Fragment key={i}>
        {i>0 && <span>→</span>}<div><code>{i} &lt; 3</code><strong>{v===null?'거짓 · 반복 종료':'참 · '+v+' 출력'}</strong></div>
      </React.Fragment>)}</div>
      <div className="loop-end">점수를 하나 더 넣으면 <b>scores.length</b>가 4가 되어 3번 칸까지 읽어요.</div>
    </div>; break;
    case 'loopIntro': content = <div className="loop-intro">
      <div className="loop-start"><code>const scores = [80, 65, 95]</code><span>요소를 차례로 읽는 과정을 <b>순회</b>라고 해요.</span></div>
      <div className="loop-pair">{data.examples.map(([name,desc,code],i)=>
        <div key={name}>
          <strong>{name}</strong><p>{desc}</p>
          <pre>{code}</pre>
          <div className="loop-steps">{[80,65,95].map((v,j)=><React.Fragment key={v}>
            {j>0 && <span>→</span>}<div><small>{i?'score':'scores['+j+']'}</small><b>{v}</b></div>
          </React.Fragment>)}</div>
        </div>)}</div>
      <div className="loop-end">두 코드 모두 <b>80 → 65 → 95</b> 순서로 한 줄에 한 값씩 출력해요.</div>
    </div>; break;
    case 'methodTable': content = <>
      <p style={{fontSize:20,margin:'0 0 12px'}}>각 예제는 <strong>const scores = [80, 65, 95]</strong>에서 시작해요.</p>
      <table className="compare-table method-list">
        <thead><tr>{['호출 예시','하는 일','반환값','원본 배열'].map(h=><th key={h}>{h}</th>)}</tr></thead>
        <tbody>{data.rows.map(([code,action,result,change])=><tr key={code}>
          <td>{code}</td><td>{action}</td><td>{result}</td>
          <td style={{color:change==='변경'?'#a34213':'#2059b5',fontWeight:700}}>{change}</td>
        </tr>)}</tbody>
      </table>
    </>; break;
    case 'arrayDemo': content = <ArrayDemo mode={data.mode} print={print}/>; break;
    case 'movieArray': content = <img style={{display:'block',width:'100%',height:'auto'}} src={'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(movieArrayImage)} alt="영화 다섯 편 중 movies[1]은 어벤져스 객체이고 movies[1].rating은 8.8입니다."/>; break;
    case 'arrayDiagram': content = <>
      <svg viewBox="0 0 960 330" style={{display:'block',width:'100%',maxHeight:340}} role="img" aria-label="scores 배열의 요소 80, 65, 95가 각각 인덱스 0, 1, 2에 들어 있습니다.">
        <g textAnchor="middle" fill="#20385d" fontWeight="700">
          {data.access ? <text x="480" y="39" fontSize="26">배열 이름 뒤에 대괄호를 붙이고, 그 안에 인덱스를 써요.</text> : <text x="480" y="38" fontFamily="Consolas, monospace" fontSize="30">const <tspan fill="#2563eb">scores</tspan> = [{data.values.join(', ')}]</text>}
          <text x="130" y="159" fontSize="26">{data.access?'scores':'요소'}</text>
          <text x="130" y="188" fontSize="19" fill="#536984">{data.access?"배열 이름":"저장된 값"}</text>
          <path d="M245 105 H225 V215 H245 M715 105 H735 V215 H715" stroke="#20385d" strokeWidth="6" fill="none"/>
          {data.values.map((v,i)=><g key={i} transform={'translate('+(330+150*i)+' 0)'}>
            <text y="86" fontSize="19">{['첫','두','세'][i]} 번째</text>
            <rect x="-68" y="108" width="136" height="104" rx="16" fill={i===1?'#2563eb':'#e4efff'}/>
            <text y="177" fontSize="50" fill={i===1?'white':'#20385d'}>{v}</text>
            {data.access && i===1 ? <path d="M0 252 V222 M-8 230 L0 222 L8 230" stroke="#2563eb" strokeWidth="4" fill="none"/> : <path d="M0 222 V252" stroke="#8da9d2" strokeWidth="2" strokeDasharray="4 4"/>}
            {data.access ? <text y="288" fontFamily="Consolas, monospace" fontSize={i===1?28:23} fill={i===1?'#2156bb':'#536984'}>scores[{i}]</text> : <><circle cy="278" r="25" fill="#eff5ff" stroke="#2563eb" strokeWidth="2"/>
            <text y="287" fontSize="26" fill="#2156bb">{i}</text></>}
          </g>)}
          {data.access ? <>
            <text x="130" y="286" fontSize="22">접근하는 식</text>
            <text x="840" y="148" fontSize="21">출력 결과</text>
            <text x="840" y="193" fontSize="38" fill="#2563eb">65</text>
          </> : <><text x="130" y="275" fontSize="24">인덱스</text>
          <text x="130" y="303" fontSize="19" fill="#536984">위치 번호</text>
          <text x="840" y="155" fontSize="19">scores.length</text>
          <text x="840" y="189" fontSize="24" fill="#2563eb">요소 3개</text></>}
        </g>
      </svg>
      <p style={{textAlign:'center',fontSize:22,margin:'10px 0'}}>{data.access ? <>첫 칸은 0번이므로 두 번째 칸은 1번이에요. <strong style={{color:'#2156bb'}}>console.log(scores[1])</strong>을 실행하면 65가 출력돼요.</> : '인덱스는 0부터 시작해요. 파란 칸에 있는 65의 인덱스는 몇 번일까요?'}</p>
    </>; break;
    case 'domExample': content=<DomExample print={print}/>; break;
    case 'relations': content = <div className="node-relations">
      <Tree compact/>
      <table className="compare-table">
        <thead><tr><th>관계</th><th>h1 기준</th><th>해당 노드</th></tr></thead>
        <tbody>{data.rows.map(([term,ref,result])=><tr key={term}><td>{term}</td><td>{ref}</td><td>{result}</td></tr>)}</tbody>
      </table>
    </div>; break;
    case 'tree': content=<Tree/>; break;
    case 'introTable': content = <div className={data.layout}>
      <p style={{margin:data.compact?'0 0 8px':'0 0 17px',fontWeight:650,fontSize:data.compact?20:22}}>{data.lead}</p>
      <table className={data.compact?"compare-table method-list":"compare-table"} style={{fontSize:20}}>
        <thead><tr>{data.columns.map(c=><th key={c}>{c}</th>)}</tr></thead>
        <tbody>{data.rows.map(row=><tr key={row[0]}>{row.map((cell,i)=>
          <td key={i} style={{padding:data.compact?'5.5px 8px':'10px 14px',whiteSpace:'pre-wrap',fontFamily:(data.compact?i===1:i)?'Consolas, monospace':'inherit'}}>{cell}</td>
        )}</tr>)}</tbody>
      </table>
      {data.note && <p style={{margin:data.compact?'8px 0 0':'18px 0 0',fontSize:data.compact?18:21,wordBreak:'keep-all'}}>{data.note}</p>}
    </div>; break;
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
    case 'quiz': content = <Quiz data={data} print={print}/>; break;
    case 'challenge': content = <><p className="goal-text">{data.goal}</p><ul className="requirements">{data.requirements.map(r => <li key={r}>{r}</li>)}</ul><pre className="expected">{data.expected}</pre>
      <div className="disclosures"><details open={print || undefined}><summary>힌트 보기</summary><p>{data.hint}</p></details><details open={print || undefined}><summary>정답 코드 보기</summary><CodeBlock code={data.answer} copy={!print}/></details></div></>; break;
    case 'summary': content = <div className='fn-recap'>{data.rows.map(([term,detail]) => <div key={term}><strong>{term}</strong><span>{detail}</span></div>)}</div>; break;
    default: content = <p>지원하지 않는 슬라이드 유형입니다.</p>;
  }
  return <SlideFrame label={data.topic ?? labels[type]} title={data.title}>{content}</SlideFrame>;
}







