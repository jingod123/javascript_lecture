import React from 'react'
export default function Tree({compact=false}){
 const nodes=[
 [425,20,'document'],[425,73,'html'],[245,126,'head'],[535,126,'body'],
 [535,179,'main'],[405,232,'h1'],[665,232,'button'],[405,285,'오늘의 영화'],[665,285,'추천']]
 if(compact) nodes.forEach((node,i)=>{node[0]=[188,188,82,208,208,108,294,108,294][i]})
 const diagram = (<svg viewBox={compact?"0 -2 376 312":"0 0 850 310"} width="100%" role="img" aria-label="document 아래 html, 그 아래 head와 body, body 안에 main과 두 자식 요소">
 {!compact && <><rect x="0" y="162" width="286" height="140" rx="12" fill="#142747"/>
 {['<main>','  <h1>오늘의 영화</h1>','  <button>추천</button>','</main>'].map((s,i)=><text key={s} x={i===1||i===2?30:14} y={191+i*29} fill="#dbeafe" fontSize="18" fontFamily="Consolas,monospace">{s}</text>)}
 </>}
 {[0,1,1,3,4,4,5,6].map((p,i)=>{const [x,y]=nodes[p];return <path key={i} d={`M${x} ${y}v27H${nodes[i+1][0]}v26`} stroke="#92ace1" strokeWidth="2" fill="none"/>})}
 {nodes.map(([x,y,s],i)=><g key={s} transform={`translate(${x} ${y})`}><rect x="-79" y="-19" width="158" height="38" rx="9" stroke={compact&&s==='h1'?'#c56b07':'none'} strokeWidth={3} fill={compact&&s==='h1'?'#fff1c2':!i?'#2563eb':i>6?'#d7f6eb':'#e6efff'}/><text textAnchor="middle" y="7" fontSize="20" fontWeight="700" fill={compact&&s==='h1'?'#884000':!i?'white':i>6?'#11684f':'#214ca1'}>{compact&&s==='h1'?'h1 (기준)':s}</text></g>)}
 </svg>)
 if(compact) return diagram
 return <div className="dom-tree-slide">
 <p style={{fontSize:21,margin:0}}>문서의 각 지점을 노드라고 합니다. 선을 따라 부모에서 자식으로 내려가 보세요.</p>
 {diagram}
 <p style={{fontSize:18,margin:0,textAlign:'center'}}>연한 파란색은 요소, 초록색은 텍스트입니다. 공백 노드와 문서 형식 선언은 생략했습니다.</p></div>
}
