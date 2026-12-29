export const course={subject:'JavaScript 기초',chapter:'CHAPTER 05',title:'JavaScript 배열과 콜백 함수'}
export const slides=[]
let topic
function add(id,type,title,data){
  slides.push({id,type,title,data:{title,topic,...data}})
}
function lab(id,title,note,code,hint,solution){
  add(id,'lab',title,{note,code,hint,solution})
}
function compare(id,title,columns,rows){
  add(id,'compare',title,{columns,rows})
}
function quiz(id,title,prompt,options,answer,explanation,code){
  add(id,'quiz',title,{prompt,options,answer,explanation,code})
}
add('cover','cover',course.title,{...course,caption:'JavaScript',titleLines:['JavaScript','배열과 콜백 함수']})
add('contents','contents','오늘의 학습 순서',{items:[
  '배열의 구조와 인덱스, 요소 추가·삭제·복사',
  'length를 이용한 for문과 forEach() 순회',
  'map(), filter(), find()의 반환값 비교와 실습',
  '객체 배열의 구조와 영화 검색 실습',
  '복습 퀴즈와 핵심 정리'
]})
add('goals','goals','오늘의 학습 목표',{items:[
  '인덱스와 length로 배열의 첫 요소와 마지막 요소를 꺼낼 수 있다.',
  'slice()와 splice()를 실행한 뒤 원본 배열의 변화를 설명할 수 있다.',
  'for문과 forEach()로 배열의 모든 값을 순서대로 출력할 수 있다.',
  '원하는 결과에 맞게 map(), filter(), find()를 골라 쓸 수 있다.',
  '영화 객체 배열에서 평점 9점 이상인 영화의 제목만 모을 수 있다.'
]})
function table(id,title,lead,columns,rows,note){
 add(id,'introTable',title,{lead,columns,rows,note})
}
topic='01 · 배열 기초'
const scores='const scores = [80, 65, 95]\n'
table('why-array','배열이 왜 필요할까요?','학생이 3명에서 30명으로 늘어나면 점수를 저장할 변수도 30개 만들어야 할까요?',['할 일','변수를 따로 만들면','배열로 묶으면'],[
 ['세 점수 저장','const score1 = 80\nconst score2 = 65\nconst score3 = 95','const scores = [80, 65, 95]'],
 ['학생 한 명 추가','const score4 = 70','scores.push(70)'],
 ['점수 개수 확인','변수 이름을 하나씩 세기','scores.length']
],'배열은 여러 값을 순서대로 묶어요. 점수가 늘어나도 scores 하나로 전체 점수를 관리할 수 있어요.')
add('array-structure','arrayDiagram','배열은 어떻게 생겼을까요?',{values:[80,65,95]})
add('array','arrayDiagram','두 번째 점수는 어떻게 꺼낼까요?',{values:[80,65,95],access:true})
lab('index','실습 · 인덱스로 점수 꺼내기','scores에서 두 번째, 첫 번째, 마지막 점수를 순서대로 꺼내세요. console.log를 세 번 작성하고 65, 80, 95가 한 줄씩 나오는지 확인하세요.',scores+'\n// 1. 두 번째 점수 출력\n\n// 2. 첫 번째 점수 출력\n\n// 3. 마지막 점수 출력\n','console.log(scores[1])로 시작하세요. 마지막 인덱스는 scores.length - 1이에요.',scores+'console.log(scores[1])\nconsole.log(scores[0])\nconsole.log(scores[2])')
add('methods','methodTable','자주 쓰는 배열 메서드',{rows:[
  ['scores.push(70)','맨 뒤에 추가','4 (새 길이)','변경'],
  ['scores.pop()','맨 뒤에서 꺼내기','95','변경'],
  ['scores.unshift(70)','맨 앞에 추가','4 (새 길이)','변경'],
  ['scores.shift()','맨 앞에서 꺼내기','80','변경'],
  ['scores.splice(1, 2)','1번부터 2개 삭제','[65, 95]','변경'],
  ['scores.slice(1, 2)','1번부터 2번 직전까지 복사','[65]','유지'],
  ['scores.includes(65)','65가 있는지 확인','true','유지'],
  ['scores.indexOf(65)','65가 처음 나오는 위치 찾기','1','유지']
]})
add('ends','arrayDemo','배열의 앞과 뒤에 넣고 빼기',{mode:'ends'})
add('slice','arrayDemo','slice와 splice는 어떻게 다를까요?',{mode:'range'})
topic='02 · 배열 순회'
add('length','lengthLoop','length로 어디까지 반복할지 정하기',{values:[80,65,95]})
add('loop','loopIntro','배열을 순서대로 읽는 두 가지 방법',{
  examples:[
    ['기본 for문','인덱스 i를 0부터 하나씩 늘려요.','for (let i = 0; i < scores.length; i++) {\n  console.log(scores[i])\n}'],
    ['forEach()','배열이 각 값을 콜백 함수에 전달해요.','scores.forEach(score => {\n  console.log(score)\n})']
  ]
})
topic='03 · 배열 메서드'
table('compare-methods','자주 쓰는 배열 콜백 메서드','[80, 65, 95]를 순회할 때 각 메서드에 전달하는 함수를 콜백이라고 해요.',['메서드','하는 일','콜백 예시','반환값'],[
 ['forEach','각 점수 출력','n => console.log(n)','undefined'],
 ['map','각 점수에 5점 더하기','n => n + 5','[85, 70, 100]'],
 ['filter','80점 이상 모두 고르기','n => n >= 80','[80, 95]'],
 ['find','80점 이상 중 첫 값 찾기','n => n >= 80','80']
],'forEach는 점수를 하나씩 출력해요. map과 filter는 새 배열을, find는 조건에 맞는 첫 요소를 반환해요.')
lab('map','map · 점수마다 5점 더하기','출력만 하던 작업을 바꿔서 보정 점수를 새 배열에 저장해요. 원래 점수와 비교해 보세요.',scores+'const adjusted = scores.map(n => n + 5)\nconsole.log(adjusted)\nconsole.log(scores)','결과는 [85, 70, 100]이에요. 각 점수에 결과가 하나씩 있어요.')
lab('filter','filter · 80점 이상 모두 고르기','조건이 참인 요소만 새 배열에 남아요. 기준을 100으로 올리면 무엇이 남을까요?',scores+'const passed = scores.filter(n => n >= 80)\nconsole.log(passed)','80과 95가 남아요. 조건을 만족하는 점수가 없으면 빈 배열이에요.')
lab('find','find · 처음 만난 점수 찾기','80과 95가 모두 조건에 맞아요. 첫 번째 결과를 찾는 순간 탐색이 끝나는지 출력으로 확인하세요.',scores+`const first = scores.find(n => {
  console.log("검사", n)
  return n >= 80
})
console.log(first)`,'80에서 멈춰요. 기준을 100으로 바꾸면 모두 검사한 뒤 undefined를 반환해요.')

topic='04 · 객체 배열'
const movies=`const movies = [
  { title: "인터스텔라", rating: 9.5 },
  { title: "어벤져스", rating: 8.8 },
  { title: "인사이드 아웃", rating: 9.2 },
  { title: "겨울왕국", rating: 8.5 },
  { title: "코코", rating: 9.3 }
]
`
add('movie-array','movieArray','객체 배열은 어떻게 생겼을까요?',{})
lab('objects','영화 한 편을 객체 하나로 묶기','배열의 각 요소가 객체예요. 대괄호로 영화 한 편을 고른 다음 점으로 속성을 읽어요. 두 번째 영화의 평점을 출력해 보세요.',movies+'console.log(movies[0])\nconsole.log(movies[0].title)','두 번째 영화의 인덱스는 1이에요.',movies+'console.log(movies[1].rating)')
table('trace','콜백의 m에는 무엇이 들어올까요?','movies.filter(m => m.rating >= 9)의 첫 세 번을 따라가 보세요.',['m.title','m.rating >= 9','결과에 포함'],[['인터스텔라','9.5 >= 9','포함'],['어벤져스','8.8 >= 9','제외'],['인사이드 아웃','9.2 >= 9','포함']],'남은 두 편 중 코코도 조건에 맞아요. 이 단계에서는 제목과 평점이 모두 있는 객체가 남아요.')
function task(i,title,note,hint,answer){
 lab('movie-'+i,'실습 0'+i+' · '+title,note,movies+'// 여기에 코드를 작성하세요.',hint,movies+answer)
}
task(1,'전체 영화 목록 출력','모든 영화의 제목과 평점을 한 줄에 한 편씩 출력하세요. 총 다섯 줄이 나와야 해요.','forEach의 콜백 안에서 m.title과 m.rating을 출력하세요.','movies.forEach(m => {\n  console.log(m.title, m.rating)\n})')
task(2,'제목만 모으기','영화 제목 다섯 개가 들어 있는 새 배열을 만들고 출력하세요.','map의 콜백에서 m.title을 반환하세요.','const titles = movies.map(m => m.title)\nconsole.log(titles)')
task(3,'평점 9점 이상 고르기','평점이 9점 이상인 영화 세 편을 객체 배열로 출력하세요. 평점 정보도 남아 있어야 해요.','filter에 m.rating >= 9 조건을 전달하세요.','const hits = movies.filter(m => m.rating >= 9)\nconsole.log(hits)')
task(4,'코코의 정보 찾기','제목이 코코인 영화 객체 하나를 출력하세요. 검색어를 없는 제목으로 바꾸면 어떤 값이 나올까요?','find 안에서 제목을 === 연산자로 비교하세요.','const film = movies.find(m => m.title === "코코")\nconsole.log(film)')
task(5,'평점 9점 이상인 영화의 제목만 모으기','인터스텔라, 인사이드 아웃, 코코가 순서대로 담긴 배열을 출력하세요. 제목부터 꺼내면 평점을 확인할 수 있을까요?','filter로 영화를 고른 뒤 map으로 제목을 꺼내세요.','const titles = movies\n  .filter(m => m.rating >= 9)\n  .map(m => m.title)\nconsole.log(titles)')
topic='05 · 복습'
add('review','divider','오늘 배운 배열, 정리해 볼까요?')
quiz('q1','복습 01 · 배열의 위치','어떤 값이 출력될까요?',['80','95','undefined'],2,'길이는 3이고 마지막 인덱스는 2예요.',scores+'console.log(scores[scores.length])')
quiz('q2','복습 02 · 콜백의 반환값','결과 배열에 들어 있는 값은 무엇일까요?',['2와 4','undefined 두 개','빈 배열'],1,'중괄호 안에서 return을 생략했어요. n => n * 2로 고쳐 보세요.','const a = [1, 2].map(n => { n * 2 })\nconsole.log(a)')
quiz('q3','복습 03 · 조건에 맞는 값이 없다면?','두 출력 결과를 순서대로 고르세요.',['[]와 undefined','undefined와 []','[]와 []'],0,'filter는 빈 배열을, find는 undefined를 반환해요.',scores+'console.log(scores.filter(n => n > 95))\nconsole.log(scores.find(n => n > 95))')
quiz('q4','복습 04 · 객체 배열','마지막 줄에서 출력하는 값은 무엇일까요?',['9.3','코코','undefined'],1,'find로 찾은 영화 객체에서 title을 읽어요.','const list = [{ title: "코코", rating: 9.3 }]\nconst film = list.find(m => m.rating >= 9)\nconsole.log(film.title)')
add('summary','summary','배열과 콜백 함수 핵심 정리',{rows:[
['인덱스와 길이','인덱스는 0부터 시작해요. 마지막 요소는 arr[arr.length - 1]로 읽어요.'],
['추가와 삭제','배열 끝에는 push·pop, 앞에는 unshift·shift를 써요. 모두 원본이 바뀌어요.'],
['slice · splice','slice는 원본을 유지하며 일부를 복사하고, splice는 원본에서 요소를 빼거나 넣어요.'],
['for · forEach','for문은 i < arr.length인 동안 반복해요. forEach는 각 요소에 콜백을 실행해요.'],
['map','콜백이 반환한 값을 순서대로 모아 같은 길이의 새 배열을 만들어요.'],
['filter','조건을 만족하는 요소를 모두 모아요. 일치하는 요소가 없으면 빈 배열을 반환해요.'],
['find','조건을 만족하는 첫 요소를 반환해요. 찾지 못하면 undefined를 반환해요.'],

]})
