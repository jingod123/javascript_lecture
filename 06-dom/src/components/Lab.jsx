import source from './execute.js?raw'
import React,{useEffect,useState,useRef} from 'react'
import './lab.css'

export default function Lab({data:d,print}){
 const [code,edit]=useState(d.code), [input,setInput]=useState(d.input), [out,show]=useState(''), [hint,toggle]=useState(false)
 const job=useRef()
 const [preview,setPreview]=useState({id:0,code:''})
 const display=value=>setPreview(prev=>({id:prev.id+1,code:value}))
 const doc='<meta charset=utf-8><style>body{font:16px system-ui;color:#183056;margin:0 14px}h1{font-size:21px;margin:0 0 5px}button{background:#2563eb;color:white;border:none;border-radius:6px;padding:5px 12px}ul{margin:4px}</style><script>window.onerror=m=>document.body.append(m)</script>'+d.markup+'<script>'+preview.code.replaceAll('</script','<\\/script')+'</script>'
 useEffect(()=>()=>job.current?.(),[])
 function run(){
   if(d.markup)return display(code)
   job.current?.()
   show('실행 중…')
   const url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}))
   const worker=new Worker(url)
   URL.revokeObjectURL(url)
   const timer=setTimeout(()=>finish('시간 초과 · 반복 조건과 증감식을 확인하세요.'),2000)
   job.current=()=>{clearTimeout(timer);worker.terminate()}
   function finish(message){job.current();show(message)}
   worker.onmessage=e=>finish(e.data)
   worker.onerror=e=>finish(e.message || '실행 환경을 확인하세요.')
   worker.postMessage({code,input})
 }
 function reset(value){display('');job.current?.(); edit(value);setInput(d.input);show('');toggle(false)}
 return <div className="lab" data-prevent-swipe>
   {Array.isArray(d.note)
     ? <ol style={{margin:0,paddingLeft:'1.4em',listStyle:'decimal'}}>{d.note.map(step=><li key={step}>{step}</li>)}</ol>
     : <div>{d.note}</div>}
   <div className="bench">
    <div>
     <header>JavaScript {!print && <><button onClick={()=>reset(d.code)}>초기화</button><button className="go" onClick={run}>▶ 실행</button></>}</header>
     <textarea aria-label="JavaScript 코드" spellCheck={false} value={print?d.solution||code:code} readOnly={print} onChange={e=>{edit(e.target.value);show('')}} onKeyDown={e=>{if(e.ctrlKey&&e.key==='Enter')run()}}/>
    </div>
    <div>
     {input!==undefined && <label>입력 순서 · 쉼표로 구분<input aria-label="모의 입력" value={input} readOnly={print} onChange={e=>{setInput(e.target.value);show('')}}/></label>}
     <header>실행 결과</header>
     {d.markup&&!print?<iframe key={preview.id} style={{flex:1,minHeight:0,width:"100%"}} title="실행 결과" sandbox="allow-scripts" srcDoc={doc}/>:<output aria-live="polite">{out || (print?d.hint:'코드를 실행해 보세요.')}</output>}
    </div>
   </div>
   {!print && <footer><button onClick={()=>toggle(!hint)}>{d.hintLabel ?? '힌트'} {hint?'닫기':'보기'}</button><span>{hint?d.hint:'Ctrl + Enter로 실행할 수 있어요.'}</span>{d.solution&&<button onClick={()=>reset(d.solution)}>예시 답안 적용</button>}</footer>}
 </div>
}
