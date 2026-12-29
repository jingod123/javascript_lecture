import tasks from './tasks'
export const course={subject:'JavaScript 기초',chapter:'CHAPTER 06',title:'JavaScript DOM'}
export const slides=[]
let topic
function add(id,type,title,data){
 slides.push({id:'dom-'+id,type,title,data:{title,topic,...data}})
}
function table(id,title,lead,columns,rows,note,layout){add(id,'introTable',title,{lead,columns,rows,note,layout})}
function code(id,title,source,steps,language='javascript'){
 add(id,'code',title,{code:source,language,steps:steps.map(([lines,text])=>({lines,text}))})
}
add('cover','cover',course.title,{...course,caption:'JavaScript',titleLines:['JavaScript','DOM']})
add('contents','contents','오늘의 학습 순서',{items:['HTML과 DOM 트리의 관계 이해하기','DOM과 BOM의 역할 구분하기','브라우저가 화면을 그리는 과정 살펴보기','스크립트 위치에 따른 실행 순서 비교하기','영화 제목과 목록을 바꾸는 실습하기','복습퀴즈와 핵심정리']})
add('goals','goals','오늘의 학습 목표',{items:[
 'HTML을 보고 DOM 트리의 부모와 자식 관계를 설명할 수 있다.',
 '문서와 브라우저를 다루는 예시로 DOM과 BOM을 구분할 수 있다.',
 '브라우저가 HTML과 CSS를 화면에 그리는 과정을 설명할 수 있다.',
 '스크립트 위치와 defer가 실행 시점에 미치는 영향을 설명할 수 있다.',
 '버튼을 클릭하면 영화 제목이 바뀌도록 코드를 작성할 수 있다.'
]})
topic='01 · DOM과 DOM 트리'
table(2,'DOM이란 무엇일까요?','DOM(Document Object Model)은 HTML이나 XML 문서를 노드로 이루어진 트리로 표현하고, 프로그램이 그 구조와 내용을 읽고 바꿀 수 있도록 하는 표준 인터페이스입니다.',['구성 용어','의미'],[
 ['Document · 문서','브라우저가 해석한 HTML 또는 XML 문서입니다.'],
 ['Object · 객체','문서, 요소, 텍스트 등 각 노드를 객체로 다룹니다.'],
 ['Model · 모델','노드 사이의 관계와 노드를 다루는 방법을 정의합니다.']
],'','dom-definition')
add('example','domExample','DOM으로 버튼 바꾸기',{})
add(3,'tree','DOM 트리는 어떻게 생겼을까요?',{})
add(4,'relations','h1을 기준으로 본 노드 사이의 관계',{rows:[
 ['부모','바로 위 노드','main'],
 ['자식','바로 아래 노드','“오늘의 영화”'],
 ['형제','부모가 같은 다른 요소','button'],
 ['후손','아래 모든 단계의 노드','“오늘의 영화”']
]})
topic='02 · 브라우저와 BOM'
table(5,'BOM은 브라우저 환경을 다룹니다','BOM(Browser Object Model)은 창, 주소, 방문 기록 등 브라우저 기능을 묶어 부르는 말입니다.',['객체','역할','사용 예'],[
 ['window','현재 창','window.innerWidth'],['location','현재 주소','location.href'],['history','방문 기록 이동','history.back()'],['navigator','브라우저 환경','navigator.language']
],'window.document는 현재 문서를 가리킵니다.','bom-info')
add('bom','quiz','DOM과 BOM 구분하기',{prompt:'다음 중 문서의 DOM을 직접 변경하는 작업은 무엇일까요?',options:['창의 너비 읽기','영화 목록에 새 항목 추가하기','현재 주소 확인하기','이전 페이지로 이동하기'],answer:1,explanation:'목록에 요소를 추가하면 문서의 트리 구조가 바뀝니다.'})
topic='03 · 브라우저 렌더링'
table(6,'HTML이 화면에 나타나기까지','브라우저가 문서를 해석해 화면에 그리는 과정을 렌더링이라고 합니다.',['단계','브라우저가 하는 일'],[
 ['DOM과 CSSOM 생성','HTML은 문서 구조로, CSS는 스타일 규칙으로 변환'],['렌더 트리 구성','스타일을 계산하고 화면에 그릴 대상 구성'],['레이아웃','요소의 크기와 위치 계산'],['페인트와 합성','글자와 색을 그리고 레이어를 합쳐 화면에 표시']
],'실제로는 일부 단계가 반복됩니다. HTML을 다 읽기 전에도 화면의 일부가 먼저 보일 수 있습니다.')
table(7,'DOM과 스타일 변경이 화면에 미치는 영향','브라우저는 변경 내용에 따라 화면을 그리는 데 필요한 작업만 다시 수행합니다.',['변경 사항','화면에 미치는 영향'],[
 ['요소의 크기 변경','요소의 크기와 주변 요소의 위치를 다시 계산합니다.'],
 ['글자색만 변경','대개 레이아웃을 다시 계산하지 않고 글자색을 바꿔 그립니다.'],
 ['display: none 적용','요소가 차지하던 공간이 사라지고 주변 요소가 재배치됩니다.\n화면에 보이지 않아도 해당 요소는 DOM에 남아 있습니다.']
],'')
topic='04 · 스크립트 실행 순서'
code(8,'head에서 제목을 찾으면 왜 null일까요?',`<head>
  <script src="app.js"></script>
</head>
<body>
  <h1>오늘의 영화</h1>
</body>`,[
 [[2],'일반 스크립트를 만나면 HTML 해석을 멈추고 파일을 받아 실행합니다.'],
 [[2,5],'app.js가 h1을 찾는 순간에는 아직 h1이 없어 null이 나옵니다.'],
 [[5],'스크립트가 끝나야 h1이 생성됩니다. 앞선 조회는 반복되지 않습니다.']],'HTML')
code(9,'body 끝에서 실행하면 어떻게 될까요?',`<body>
  <h1>오늘의 영화</h1>
  <script src="app.js"></script>
</body>`,[
 [[2],'먼저 h1이 DOM에 추가됩니다.'],
 [[3],'app.js에서 document.querySelector("h1")을 실행하면 h1을 찾습니다.'],
 [[2,3],'두 줄의 순서를 바꾸면 body 안이라도 다시 null이 나옵니다.']],'HTML')
code(10,'head에서 defer로 실행 미루기',`<head>
  <script defer src="app.js"></script>
</head>
<body>
  <h1>오늘의 영화</h1>
</body>`,[
 [[2],'app.js를 내려받으면서 HTML을 계속 읽습니다.'],
 [[5,6],'문서 파싱이 끝나고 파일이 준비되면 실행하므로 h1을 찾을 수 있습니다.'],
 [[2],'일반 인라인 스크립트에는 defer가 적용되지 않습니다.']],'HTML')
table(12,'문서 준비와 페이지 로드의 차이','이벤트는 브라우저가 특정 일이 일어났다고 알려 주는 신호입니다.',['이벤트','발생 시점'],[
 ['DOMContentLoaded','HTML 파싱과 defer 스크립트 실행이 끝난 뒤'],['load','일반 이미지 등 주요 리소스까지 로드된 뒤']
],'head의 일반 스크립트에서 DOMContentLoaded에 실행할 함수를 등록해 두면 그 안에서 h1을 찾을 수 있습니다. 이미지 로드까지 기다릴 필요는 없습니다.')
add(13,'quiz','실행 순간의 DOM 예측하기',{prompt:'app.js가 실행되는 순간 어떤 요소를 찾을 수 있을까요?',code:'<h1>오늘의 영화</h1>\n<script src="app.js"></script>\n<button>추천</button>',options:['h1만','button만','둘 다','둘 다 없음'],answer:0,explanation:'h1은 이미 생성됐지만 button은 아직 읽기 전입니다.'})
topic='05 · DOM 조작과 실습'
add(14,'introTable','기준별로 DOM 요소 찾기',{
 compact:true,lead:'ID와 클래스명 앞에 #과 .을 붙이는 건 CSS 선택자를 쓸 때예요.',
 columns:['찾는 기준','호출 예시','반환값'],
 rows:[
  ['ID','document.getElementById("title")','요소 하나 또는 null'],
  ['클래스명','document.getElementsByClassName("movie")','HTMLCollection'],
  ['태그명','document.getElementsByTagName("li")','HTMLCollection'],
  ['name 속성','document.getElementsByName("genre")','NodeList'],
  ['선택자 · 첫 요소','document.querySelector("#title")','요소 하나 또는 null'],
  ['선택자 · 전체','document.querySelectorAll(".movie")','NodeList']
 ],
 note:'getElements 계열은 목록이 자동 갱신되고, querySelectorAll은 조회 시점의 목록을 유지해요.'
})
code(15,'클릭한 순간에 제목 바꾸기',`const title = document.querySelector('h1')
const btn = document.querySelector('button')

btn.addEventListener('click', () => {
  title.textContent = '추천 영화'
})`,[[[1,2],'DOM에서 제목과 버튼을 찾아 변수에 담습니다.'],[[4,6],'버튼에 클릭을 기다릴 콜백 함수를 등록합니다.'],[[5],'버튼을 누르면 콜백이 실행되고 제목의 글자가 바뀝니다.']])
function lab(id,i){const d=tasks[i];add(id,'lab',d.title,{...d,note:[d.note,d.markup]})}
lab(16,0)
lab(17,1)
code(18,'새 요소를 만들어 목록에 붙이기',`const list = document.querySelector('ul')
const item = document.createElement('li')
item.textContent = '별빛'
list.append(item)`,[[[1,2],'목록을 찾고 새 li를 만듭니다. 아직 문서에 연결되지 않았습니다.'],[[3],'새 요소에 제목을 넣습니다.'],[[4],'ul의 마지막 자식으로 붙입니다. 영화마다 새 li가 필요합니다.']])
lab(19,2)
topic='06 · 복습퀴즈와 핵심정리'
add('review','divider','오늘 배운 DOM, 정리해 볼까요?',{})
function review(n,title,prompt,options,answer,explanation,code){
  add('review-'+n,'quiz','복습 퀴즈 '+n+' · '+title,{prompt,options,answer,explanation,code})
}
review(1,'노드의 관계','아래 구조에서 span의 부모 요소는 무엇일까요?',
 ['main','p','button','body'],1,
 'span을 직접 감싼 요소는 p입니다. main은 p의 부모이자 span의 조상입니다.',
 '<main><p><span>안내</span></p><button>닫기</button></main>')
review(2,'DOM과 BOM','현재 페이지의 주소를 문자열로 읽으려면 무엇을 사용할까요?',
 ['document.title','window.innerWidth','history.length','location.href'],3,
 'location.href는 현재 주소를, document.title은 문서 제목을 나타냅니다.')
review(3,'화면과 DOM','아래 요소를 만든 뒤 document.querySelector("#msg")를 실행하면?',
 ['null','빈 문자열','p 요소','오류 발생'],2,
 'display: none은 화면에서 공간을 차지하지 않게 합니다. 요소는 DOM에 남습니다.',
 '<p id="msg" style="display: none">안내</p>')
review(4,'스크립트 실행 시점','app.js에서 button을 찾을 수 있는 이유는 무엇일까요?',
 ['파싱 후 실행돼서','head에 있어서','버튼이 보여서','클릭 후 실행돼서'],0,
 'defer가 붙은 외부 스크립트는 HTML 파싱이 끝난 뒤 실행됩니다.',
 '<head><script defer src="app.js"></script></head>\n<body><button>확인</button></body>')
review(5,'요소 목록의 길이','문서에 ul 하나와 그 안에 li 두 개가 있다면 출력 결과는?',
 ['2와 2','2와 3','3과 2','3과 3'],2,
 'getElementsByTagName의 목록은 갱신되고, querySelectorAll의 목록은 그대로입니다.',
 `const a = document.getElementsByTagName('li')
const b = document.querySelectorAll('li')
document.querySelector('ul').append(document.createElement('li'))
console.log(a.length, b.length)`)
review(6,'클릭 이벤트','아래 버튼을 두 번 클릭하면 마지막에 어떤 글자가 보일까요?',
 ['시작','2회','1회','3회'],1,
 '클릭할 때마다 count가 1씩 증가하고, textContent가 새 값으로 바뀝니다.',
 `const btn = document.querySelector('button')
let count = 0
btn.addEventListener('click', () => {
  btn.textContent = ++count + '회'
})`)
add(20,'summary','핵심 정리',{rows:[['DOM','HTML을 객체로 다루는 표준입니다.'],['DOM 트리','문서, 요소, 텍스트 노드가 부모와 자식으로 연결됩니다.'],['BOM','주소, 창, 방문 기록 등 브라우저 환경을 다룹니다.'],['렌더링','구조와 스타일을 바탕으로 위치를 계산하고 그립니다.'],['일반 스크립트','실행 시점에 아직 읽지 않은 요소는 찾을 수 없습니다.'],['defer','외부 파일을 미리 받고 파싱 후 문서 순서대로 실행합니다.'],['요소 선택','null이 나오면 선택자와 실행 시점을 확인합니다.'],['이벤트','클릭이 발생할 때 등록한 콜백이 실행됩니다.']]})
