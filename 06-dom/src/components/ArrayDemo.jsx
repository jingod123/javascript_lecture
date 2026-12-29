import React,{useState} from 'react'
import './arrayDemo.css'

const start=[80,65,95]
const examples={
  ends:[
    ['unshift',[70],'맨 앞에 70을 넣어요. 새 길이 4를 반환해요.'],
    ['shift',[],'첫 값 80을 꺼내 반환해요. 65가 0번 칸으로 이동해요.'],
    ['push',[70],'맨 뒤에 70을 넣어요. 새 길이 4를 반환해요.'],
    ['pop',[],'마지막 값 95를 꺼내 반환해요. 65가 마지막 값이 돼요.']
  ],
  range:[
    ['slice',[1,2],'1번부터 2번 직전까지 복사해요. 원본에는 65가 그대로 남아요.'],
    ['splice',[1,2],'1번부터 2개를 삭제해요. 꺼낸 65와 95를 배열로 반환해요.']
  ]
}
const call=([name,args])=>name+'('+args.join(', ')+')'
export function runExample([method,args]){
  const after=[...start]
  const result=after[method](...args)
  const changed=method==='slice'?result:start.filter(v=>!after.includes(v))
  return {after,result,changed}
}
const format=v=>Array.isArray(v)?'['+v.join(', ')+']':String(v)
function Row({label,items,accent=[],copy=false}){
  return <div className="ad-row"><strong>{label}</strong><div className="ad-cells">
    {items.map((v,i)=><div key={v} className={accent.includes(v)?copy?'ad-copy':'ad-out':v===70?'ad-in':''}>
      <b>{v}</b><small>{i}</small>
    </div>)}
  </div></div>
}
export default function ArrayDemo({mode,print}){
  const [state,set]=useState({index:-1,count:0})
  const options=examples[mode], option=options[state.index]
  const range=mode==='range'
  if(print) return <div className="ad"><code>const scores = [80, 65, 95]</code>{options.map(o=>{
    const {after,result}=runExample(o)
    return <div key={o[0]} className="ad-print"><b>scores.{call(o)}</b> → 원본 {format(after)} · 반환값 {format(result)}<br/>{o[2]}</div>
  })}</div>
  const {after,result,changed}=option?runExample(option):{after:start,changed:[]}
  const copy=option?.[0]==='slice'
  return <div className="ad">
    <div className="ad-top"><code>const scores = [80, 65, 95]</code><span>매번 같은 배열에서 시작해요.</span></div>
    <div className="ad-actions">{options.map((o,i)=>
      <button key={o[0]} aria-pressed={i===state.index} onClick={()=>set({index:i,count:state.count+1})}>scores.{call(o)}</button>)}
      <button onClick={()=>set({index:-1,count:0})}>초기화</button>
    </div>
    <div className="ad-board" key={state.count}>
      <Row label="실행 전" items={start} accent={changed} copy={copy}/>
      <div className="ad-arrow">↓</div>
      <Row label="실행 후" items={after} accent={copy?changed:[]} copy={copy}/>
      <div className="ad-return" aria-live="polite"><strong>반환값</strong><b>{option?format(result):'—'}</b><span>{option?range?copy?'복사한 배열':'삭제한 요소 배열':after.length>3?'새 배열 길이':'꺼낸 값':'버튼을 눌러 보세요'}</span></div>
    </div>
    <div className="ad-note" aria-live="polite">{option?option[2]:range?'두 번째 인수 2가 끝 인덱스일 때와 삭제할 개수일 때를 비교해 보세요.':'앞에서 넣고 뺄 때와 뒤에서 넣고 뺄 때, 65의 인덱스가 어떻게 달라질까요?'}</div>
  </div>
}
