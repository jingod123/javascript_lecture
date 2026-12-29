import React from 'react'

const methods = [
  ['document.write(score);','웹페이지 본문','문서를 읽는 중에 80을 씁니다. 로딩 후에 쓰면 기존 내용이 지워질 수 있어요.'],
  ['alert(score);','브라우저 알림창','알림창에 80이 나타납니다. 확인을 누르면 다음 코드가 실행돼요.'],
  ['console.log(score);','개발자 도구 콘솔','콘솔에 80을 기록합니다. 웹페이지 본문은 그대로예요.']
]

export function OutputSlide({print}) {
  return <div className="out-slide">
    <code>const score = 80;</code>
    <div className="out-grid">{methods.map(([code,title,text]) =>
      <div key={title}>
        <code>{code}</code><strong>{title}</strong>
        <span>{text}</span>
        {!print && <button className="primary-action" aria-label={title+' 결과 보기'} onClick={()=>openResult(code,title)}>결과 보기 ↗</button>}
      </div>
    )}</div>
  </div>
}

function openResult(code,title) {
  const guide = code.startsWith('console')
    ? '<p>F12를 누르고 개발자 도구의 <b>Console(콘솔)</b> 탭에서 출력값을 확인하세요.</p>'
    : code.startsWith('alert') ? '<p>알림창을 닫았습니다. 새로고침하면 다시 볼 수 있어요.</p>' : ''
  const html = `<!doctype html><html lang="ko"><meta charset="UTF-8">
    <title>${title}</title>
    <style>body{margin:40px;color:#14233d;font:40px system-ui}p{font-size:20px}</style>
    <body><script>const score = 80; ${code}</script>${guide}</body></html>`
  const url = URL.createObjectURL(new Blob([html],{type:'text/html'}))
  window.open(url,'_blank','noopener')
}
