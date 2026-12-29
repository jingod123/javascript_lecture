self.onmessage=({data:{code,input}})=>{
 const lines=[], values=(input??'').split(',').map(v=>v.trim())
 function log(...args){
   if(lines.length>=100) throw Error('출력은 100줄까지 표시합니다.')
   lines.push(args.map(v=>v&&typeof v==='object'?JSON.stringify(v):String(v)).join(' '))
 }
 function ask(question,boolean=false){
   if(!values.length)throw Error('쉼표 뒤에 입력값을 더 추가하세요.')
   const value=values.shift()
   const answer=boolean?['확인','true','예'].includes(value):value==='취소'?null:value
   log(question,'→',JSON.stringify(answer))
   return answer
 }
 try{
   const execute=new Function('console','prompt','confirm','alert','document','"use strict";\n'+code)
   execute({log},q=>ask(q),q=>ask(q,true),v=>log('알림 ·',v),{write:log})
 }catch(e){lines.push(e.name+' · '+e.message)}
 self.postMessage(lines.join('\n')||'출력이 없습니다. console.log()로 값을 확인하세요.')
}
