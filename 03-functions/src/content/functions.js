export const course={subject:'JavaScript 기초',chapter:'CHAPTER 03',title:'JavaScript 함수'}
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
add('cover','cover',course.title,{...course,caption:'JavaScript',titleLines:['JavaScript','함수']})
add('contents','contents','오늘의 학습 순서',{items:['함수를 선언하고 호출하기','매개변수로 값을 받고 결과 반환하기','함수 작성 방식과 호이스팅, 스코프 이해하기','콜백으로 카드의 짝 판정하기','복습 퀴즈와 핵심 정리']})
add('goals','goals','오늘의 학습 목표',{items:[
  '반복되는 코드를 함수로 묶고 필요할 때 호출할 수 있다.',
  '매개변수로 값을 받아 계산하고 return으로 결과를 반환할 수 있다.',
  '같은 기능을 함수 선언문, 함수 표현식, 화살표 함수로 작성할 수 있다.',
  '호이스팅과 스코프를 바탕으로 함수와 변수에 접근할 수 있는지 판단할 수 있다.',
  '콜백을 사용해 카드의 짝이 맞을 때 실행할 동작을 바꿀 수 있다.'
]})
topic='01 · 함수 선언과 호출'
add('function-intro','functionIntro','함수의 개념과 필요성',{
  definition:'함수(Function)는 특정 작업을 수행하는 코드의 묶음이다. 필요할 때 호출해 실행할 수 있다.',
  steps:[['입력','2와 3'],['함수 실행','add(2, 3)으로 두 수 더하기'],['출력(반환값)','5']],
  reasons:['같은 코드를 여러 번 재사용할 수 있다.','함수 이름으로 작업 내용을 파악할 수 있다.','작업 방식이 바뀌면 한 곳만 수정하면 된다.','복잡한 기능을 작은 작업으로 나눌 수 있다.']
})
add('function-structure','functionStructure','함수의 구조와 호출',{
  definition:'함수 선언(Declaration)은 수행할 작업을 정의하는 과정이다. 함수 호출(Call)은 정의한 작업을 실행하는 과정이다.'
})
lab('welcome','함수는 언제 실행될까요?',
'인사말은 몇 번 나올까요? 마지막 줄의 welcome()을 지우고 다시 실행해 보세요.',
`function welcome() {
  console.log("어서 오세요!");
  console.log("메뉴를 골라 주세요.");
}

welcome();
welcome();`,'안내 문구를 한 곳에서 고치면 두 번의 호출에 모두 반영돼요.')
const sum=`function add(a, b) {
  return a + b;
}`
lab('add','두 수를 더하는 함수 선언문','두 수를 더하는 add 함수를 정의하고 호출해 보자.','','함수의 결과값을 변수에 저장하려면 return으로 값을 반환해야 한다.')
add('return-structure','returnStructure','매개변수와 반환문이 있는 함수의 구조',{
  definition:'매개변수는 함수를 호출할 때 전달한 값을 받는다. 반환문은 함수 실행을 끝내고 호출한 곳에 결과를 돌려준다.'
})
compare('parts','add(2, 3)은 어떻게 5가 될까요?',['코드','실행 과정'],[
['선언','function add(a, b)','add라는 이름으로 함수를 정의해요.'],
['호출','add(2, 3)','인수 2와 3을 순서대로 전달해요.'],
['매개변수','a, b','a는 2를, b는 3을 받아요.'],
['반환','return a + b','함수를 끝내고 호출한 곳에 5를 돌려줘요.']])
topic='02 · 매개변수와 반환값'
add('log-vs-return','logReturn','console.log()와 return의 차이',{
  examples:[
    `function add1(a, b) {
  console.log(a + b);
}
const result1 = add1(10, 20);
console.log(result1);`,
    `function add2(a, b) {
  return a + b;
}
const result2 = add2(10, 20);
console.log(result2);`
  ],
  rows:[
    ['역할','콘솔에 합계 30을 출력한다.','호출한 곳에 30을 반환한다.'],
    ['결과 재사용','result1에는 undefined가 저장된다.','result2로 다시 계산할 수 있다.'],
    ['실행 흐름','다음 문장으로 넘어간다.','즉시 함수를 종료한다.'],
    ['콘솔 출력 순서','30 → undefined','30']
  ]
})
lab('guard','return을 만나면 어디로 갈까요?',
'수량이 0이면 주문을 받지 않아요. 첫 번째 호출에서 계산 중이라는 문구가 나오는지 확인해 보세요.',
`function total(count) {
  if (count <= 0) return 0;
  console.log("계산 중");
  return count * 3500;
}
console.log(total(0));
console.log(total(3));`,'첫 번째 return을 실행하면 그 아래 코드는 건너뛰고 호출한 곳으로 돌아가요.')
topic='03 · 함수 작성 방식과 호이스팅'
add('declaration-vs-expression','functionForms','함수 선언문과 함수 표현식의 구조',{
  examples:[
    {label:'함수 선언문',before:'function ',focus:'add',after:'(a, b) {',end:'}',note:'function 뒤에 함수 이름을 쓴다.'},
    {label:'함수 표현식',before:'',focus:'const add =',after:' function (a, b) {',end:'};',note:'이름 없는 함수를 변수 add에 저장한다.'}
  ]
})
add('function-as-value','functionValue','함수도 하나의 값이다',{
  definition:'JavaScript에서는 함수를 변수에 저장하거나 다른 함수에 인수로 전달할 수 있다. 함수가 다른 함수를 반환할 수도 있다.',
  code:`const add = function (a, b) {
  return a + b;
};

function pass(fn) {
  return fn;
}

const plus = pass(add);
console.log(plus(2, 3));`,
  steps:[
    ['변수에 저장','두 수를 더하는 함수를 add에 저장한다.'],
    ['인수로 전달','pass(add)를 호출하면 매개변수 fn이 add 함수 자체를 받는다.'],
    ['함수 자체를 반환','return fn은 받은 함수를 그대로 돌려준다. 그 함수를 plus에 저장한다.'],
    ['반환받은 함수 호출','plus(2, 3)을 호출하면 두 수를 더한 결과인 5가 출력된다.']
  ]
})
lab('expression','함수 표현식','함수 표현식으로 만든 함수를 변수에 저장할 수 있어요. plus에 add를 대입한 뒤 두 이름으로 호출해 보세요.',
`const add = function (a, b) {
  return a + b;
};
const plus = add;
console.log(plus(2, 3));`,'add는 함수 자체를 가리키고 add(2, 3)은 호출 결과인 5예요.')
add('arrow-structure','arrowStructure','화살표 함수의 구조',{
  original:'const add = function (a, b) {\n  return a + b;\n};',
  block:'const add = (a, b) => {\n  return a + b;\n};',
  parts:[['const add =','변수에 저장'],['(a, b)','매개변수'],['=>','화살표'],['a + b','반환할 식']],
  note:'화살표 뒤에 식 하나만 쓰면 그 값을 반환한다. 중괄호를 쓰면 값을 반환할 때 return이 필요하다.'
})
lab('arrow','화살표 함수와 반환값','화살표 뒤에 식 하나를 쓰면 그 값을 반환해요. 아래 두 번째 함수에서 return만 지우고 비교해 보세요.',
`const add = (a, b) => a + b;
const plus = (a, b) => {
  return a + b;
};
console.log(add(2, 3));
console.log(plus(2, 3));`,'중괄호로 본문을 감싸면 값을 돌려줄 때 return을 직접 써야 해요.')
add('arrow-rules','arrowRules','화살표 함수의 생략 규칙',{
  rules:[
    {title:'매개변수의 소괄호 ( )',rule:'매개변수가 하나이고 이름만 쓸 때 소괄호를 생략할 수 있다.',
      before:'(n) => n * 2',after:'n => n * 2',
      note:'매개변수가 없거나 여러 개이면 괄호가 필요하다. 기본값이 있어도 괄호를 쓴다.',
      examples:'() => 0\n(a, b) => a + b\n(n = 1) => n * 2'},
    {title:'중괄호 { }와 return',rule:'식 하나의 결과를 바로 반환할 때 중괄호와 return을 함께 생략할 수 있다.',
      before:'n => { return n * 2; }',after:'n => n * 2',
      note:'중괄호를 남기고 return만 빼면 계산 결과가 반환되지 않는다.',
      examples:'const double = n => { n * 2; };\ndouble(3);  // undefined'}
  ]
})
const twice='console.log(double(6));'
lab('double','실습 · 두 배를 반환하는 화살표 함수','double을 완성해 12가 출력되게 해 보세요. 다음에는 0과 음수도 넣어 보세요.',
'// 여기에 double을 정의하세요.\n'+twice,'매개변수가 하나라면 괄호를 생략할 수 있어요.','const double = n => n * 2;\n'+twice)
lab('hoist','호이스팅과 호출 위치','함수 선언문은 같은 범위에서 선언문보다 먼저 호출할 수 있어요. 두 번째 호출도 첫 줄로 옮겨 보세요.',
`console.log(add(2, 3));
`+sum+`
const plus = (a, b) => a + b;
console.log(plus(2, 3));`,'const 변수는 초기화 전에 읽으면 ReferenceError가 발생해요. plus를 정의한 뒤 호출하세요.')
add('hoisting-concept','hoistingConcept','호이스팅(Hoisting)이란?',{
  definition:'자바스크립트는 코드를 한 줄씩 실행하기 전에 해당 범위의 선언을 미리 처리한다. 이 때문에 선언의 효과가 코드 앞부분에서도 나타나는 현상을 호이스팅이라고 한다.',
  cases:[
    {label:'함수 선언문',code:'add(2, 3);  // 5\nfunction add(a, b) {\n  return a + b;\n}',reason:'실행 전에 add라는 이름과 함수가 함께 준비된다. 첫 줄에서도 함수를 호출할 수 있다.'},
    {label:'const에 저장한 화살표 함수',code:'plus(2, 3);  // ReferenceError\nconst plus = (a, b) => {\n  return a + b;\n};',reason:'plus라는 이름은 미리 등록되지만 선언문을 실행해야 함수가 저장된다. 첫 줄에서 접근하면 오류가 발생한다.'}
  ]
})
add('scope','scopeDiagram','함수와 변수의 유효 범위(Scope)',{
  definition:'스코프는 변수에 접근할 수 있는 범위다. 변수를 어디에 선언했는지에 따라 이 범위가 달라진다.',
  code:`const name = "홍길동";

function greet() {
  const message = "안녕하세요";
  console.log(name);
  console.log(message);
}

greet();
console.log(name);
console.log(message);`
})
topic='04 · 콜백 함수'
add('callback-question','callbackQuestion','카드 짝 맞추기 게임을 두 번 만들어야 할까?',{
  topic:'04 · 생각해 보기',
  question:'두 모드에서 똑같이 하는 일과 달라지는 일은 무엇일까?',
  answer:'카드 두 장을 비교하는 일은 같다. 짝이 맞았을 때 할 일만 바꾸면 된다.'
})
add('callback','callbackIntro','짝이 맞을 때 할 일을 함수로 전달한다',{
  definition:'다른 함수에 전달해 그 함수가 필요할 때 호출하는 함수를 콜백 함수라고 한다.',
  steps:[
    ['할 일 정하기','const praise = () => "잘했어요!";','praise는 칭찬 문구를 돌려주는 함수다.'],
    ['함수 전달하기','check("별", "별", praise);','check에 카드 두 장과 praise를 전달한다.'],
    ['짝이 맞을 때 호출하기','if (a === b) return onMatch();','check는 세 번째 인수로 받은 praise를 onMatch라는 이름으로 호출한다.']
  ]
})
const checkMatch=`function check(a, b, onMatch) {
  if (a === b) return onMatch();
  return "다시 도전";
}`
lab('inline','콜백의 전달과 호출',
'같은 카드로 두 모드의 결과를 비교한다. 두 번째 카드를 “달”로 바꾸면 어떤 결과가 나올까?',
checkMatch+`
const praise = () => "잘했어요!";
const reward = () => "10점 획득!";
console.log(check("별", "별", praise));
console.log(check("별", "별", reward));`,
'praise는 함수 자체다. praise()를 쓰면 먼저 실행한 결과인 문자열이 전달된다.')
add('callback-uses','callbackUses','일상에서 만나는 콜백 함수',{
  intro:'실행할 일을 함수로 전달하면 브라우저나 배열 메서드가 필요한 시점에 그 함수를 호출한다.',
  examples:[
    ['좋아요 버튼','버튼을 누를 때마다 브라우저가 like를 호출한다.','button.addEventListener("click", ', 'like', '좋아요', '클릭할 때마다 1개 증가'],
    ['예약 알림','브라우저가 2초(2000ms) 뒤에 notify를 한 번 호출한다.','setTimeout(', 'notify', '알림 예약', '2초 뒤 알림 표시'],
    ['상품 가격 할인','map은 가격마다 half를 한 번씩 호출해 새 배열을 만든다.','[2000, 4000, 6000].map(', 'half', '반값 계산', '1000원, 2000원, 3000원']
  ]
})
add('cards','exerciseOnly','실습 · 카드 두 장의 짝 판정하기',{
  topic:'04 · 콜백 함수 실습',
  goal:'VS Code에서 콜백 함수를 활용해 카드 두 장의 짝을 판정한다.',
  requirements:[
    'check 함수는 카드 그림 두 개와 콜백 함수 win을 인수로 받는다.',
    '그림이 같으면 win을 호출해 반환받은 “성공”을 결과로 돌려준다.',
    '그림이 다르면 win을 호출하지 않고 “다시 도전”을 반환한다.',
    '아래 두 경우에 대해 check의 반환값을 콘솔에 출력한다.'
  ],
  examples:[['별', '별', '성공'],['별', '달', '다시 도전']]
})
topic='05 · 복습 퀴즈'
add('review','divider','오늘 배운 JavaScript, 정리해볼까요?')
quiz('q1','복습 01 · 매개변수와 인수','다음 코드에서 콘솔에 출력되는 값은 무엇일까?',
['7','−7','13'],0,
'첫 번째 인수 10은 price에, 두 번째 인수 3은 discount에 전달된다. 10에서 3을 빼면 7이다.',
`function pay(price, discount) {
  return price - discount;
}
console.log(pay(10, 3));`)
quiz('q2','복습 02 · 출력과 반환','함수 안에서 return을 실행하면 어떤 일이 일어날까?',
['결과가 콘솔에 표시된다.','함수의 다음 줄을 실행한다.','호출한 곳으로 돌아간다.'],2,
'return은 현재 함수 실행을 끝낸다. 값을 함께 적으면 그 값이 호출 결과가 된다. 콘솔 출력은 console.log()가 담당한다.')
quiz('q3','복습 03 · 함수와 호출 결과','마지막 줄에서 출력되는 값은 무엇일까?',
['5','9','오류 발생'],1,
'plus에는 계산 결과 5가 아니라 add 함수 자체가 저장된다. plus(4, 5)를 호출하면 9를 반환한다.',
`const add = function (a, b) { return a + b; };
const plus = add;
console.log(plus(4, 5));`)
quiz('q4','복습 04 · 화살표 함수','숫자 n을 받아 두 배로 만든 값을 반환하는 화살표 함수는 무엇일까?',
['n => { n * 2; }','n => return n * 2','n => n * 2'],2,
'화살표 뒤에 식 하나를 쓰면 그 값을 반환한다. 중괄호를 쓸 때는 { return n * 2; }처럼 반환문을 적는다.')
quiz('q5','복습 05 · 호이스팅','첫 줄과 두 번째 줄을 차례로 실행하면 어떤 일이 일어날까?',
['5 출력 후 오류 발생','두 번 모두 5 출력','첫 줄부터 오류 발생'],0,
'add는 함수 선언문이므로 첫 줄에서 호출할 수 있다. plus는 const로 선언해 초기화 전에 접근하면 ReferenceError가 발생한다.',
`console.log(add(2, 3));
console.log(plus(2, 3));
function add(a, b) { return a + b; }
const plus = (a, b) => a + b;`)
quiz('q6','복습 06 · 콜백 전달','클릭할 때마다 like 함수가 실행되도록 빈칸에 넣을 코드는 무엇일까?',
['like()','"like"','like'],2,
'like를 적으면 함수 자체를 전달한다. like()를 적으면 등록하는 순간 함수를 실행하고 그 반환값을 전달한다.',
`function like() { console.log("좋아요!"); }
button.addEventListener("click", ____);`)
quiz('q7','복습 07 · 카드 짝 맞추기','아래 두 번의 호출에서 win 함수는 총 몇 번 실행될까?',
['0번','1번','2번'],1,
'첫 번째 호출은 두 그림이 달라 onMatch()를 건너뛴다. 두 번째 호출에서만 짝이 맞아 win이 한 번 실행된다.',
`const win = () => "성공";
function check(a, b, onMatch) { if (a === b) onMatch(); }
check("별", "달", win);
check("별", "별", win);`)
topic='05 · 핵심 정리'
add('summary','summary','함수 핵심 정리',{rows:[
  ['선언과 호출','함수에 작업을 정의하고, 함수 이름 뒤에 괄호를 붙여 호출한다.'],
  ['매개변수와 인수','함수를 호출할 때 전달한 인수를 매개변수가 순서대로 받는다.'],
  ['출력과 반환','console.log는 값을 출력하고, return은 함수를 끝내고 값을 돌려준다.'],
  ['함수 표현식','함수를 const에 저장하면 초기화한 뒤에 호출할 수 있다.'],
  ['화살표 함수','화살표 뒤에 식 하나를 쓰면 그 결과를 바로 반환한다.'],
  ['호이스팅','선언문으로 만든 함수는 선언 전에도 호출할 수 있다.'],
  ['스코프','변수를 선언한 위치에 따라 그 변수에 접근할 수 있는 범위가 달라진다.'],
  ['콜백 함수','다른 함수에 인수로 전달되어 그 함수가 필요할 때 호출하는 함수다.']
]})
