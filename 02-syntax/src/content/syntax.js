import ageImage from '../assets/age.png?inline'
import liveServerIcon from '../assets/live-server.png?inline'
import prettierIcon from '../assets/prettier.png?inline'
import savingImage from '../assets/saving.gif?inline'
import cafeImage from '../assets/cafe.gif?inline'
import rolls from '../assets/rolls.png?inline'
import profileImage from '../assets/profile-flow.png?inline'
export const course={subject:'JavaScript 기초',chapter:'CHAPTER 02',title:'JavaScript 기본 문법'}
export const slides=[]
function add(id,type,title,data={}){
 slides.push({id,type,title,data:{title,...data}})
}
let topic='01 · 변수와 입출력'
function lab(id,title,note,code,hint,input,solution,hintLabel){
 add(id,'lab',title,{topic,note,code,hint,input,solution,hintLabel})
}
add('cover','cover',course.title,{...course,caption:'JavaScript',titleLines:['JavaScript','기본 문법']})
add('contents','contents','오늘의 학습 순서',{items:['변수에 값을 저장하고 출력하기','자료형을 확인하고 연산하기','조건문 활용하기','반복문 활용하기','복습 퀴즈와 핵심 정리']})
add('goals','goals','학습 목표',{items:[
  'let과 const를 구분해 입력값을 저장하고 출력한다.',
  '자료형에 따라 덧셈과 비교 결과가 달라지는 이유를 설명한다.',
  'if…else와 switch를 사용해 조건에 따라 다른 코드를 실행한다.',
  '반복문으로 값을 누적하고 반복이 끝나는 시점을 예측한다.'
]})
add('declarations','declarations','변수 선언 키워드',{topic,items:[
  {keyword:'let',label:'변수 선언',example:'let score = 80;'},
  {keyword:'const',label:'상수 선언',example:'const bonus = 5;'},
  {keyword:'var',example:'var count = 0;'}
]})
add('score','lab','let 사용해보기',{topic,hintLabel:'Tip',
note:['score에 새 값을 대입하고 다시 출력해 보세요.','score라는 이름으로 변수를 하나 더 만들어 보세요.'],
code:`let score = 80;
console.log(score);`,hint:'이미 선언한 변수에 새 값을 대입할 때는 let을 다시 쓰지 않아요.'})
add('const','lab','const 사용해보기',{topic,hintLabel:'Tip',
note:['score에 새 값을 대입하고 다시 출력해 보세요.','score라는 이름으로 상수를 하나 더 만들어 보세요.'],
code:`const score = 80;
console.log(score);`,hint:'const로 선언한 상수는 재할당과 같은 범위에서의 재선언이 모두 불가능해요.'})
add('var','lab','var 사용해보기',{topic,hintLabel:'Tip',
note:['score에 새 값을 대입하고 다시 출력해 보세요.','score라는 이름으로 변수를 하나 더 만들어 보세요.'],
code:`var score = 80;
console.log(score);`,hint:'var로 선언한 변수는 재할당과 같은 범위에서의 재선언이 모두 가능해요.'})
add('declaration-choice','declarationChoice','let과 const, 언제 쓸까요?',{topic,items:[
  ['let','새 값을 다시 대입할 때','퀴즈를 풀 때마다 올라가는 점수','let score = 0;\nscore = score + 10;'],
  ['const','다시 대입할 필요가 없을 때','퀴즈 한 문제당 정해진 배점','const points = 10;\nconsole.log(points);']
],example:'var score = 80;\nif (true) { var score = 0; }\nconsole.log(score);  // 0'})
add('output','output','출력 구문 사용해보기',{topic})
add('dialog','dialog','대화상자로 입력받기',{topic,items:[
  {method:'prompt',question:'닉네임을 입력하세요.',label:'문자열 입력받기',ok:'입력한 문자열 (빈칸이면 "")',cancel:'null'},
  {method:'confirm',question:'이 닉네임을 사용할까요?',label:'선택 결과 받기',ok:'true',cancel:'false'}
]})
add('vscode','vscode','JavaScript 실습 전 VS Code 준비하기',{
  topic:'실습 환경 설정',
  extensions:[
    ['Live Server','설치 확인','HTML 파일을 브라우저에서 열고 저장할 때마다 화면을 새로 고쳐요.',liveServerIcon],
    ['Prettier - Code formatter','선택','JavaScript 코드의 들여쓰기와 줄바꿈을 자동으로 정리해요.',prettierIcon]
  ]
})
add('profile','assignment','실습 1 · 입력한 값을 변수에 저장하고 출력하기',{
  topic:'VS Code 실습',
  image:profileImage,
  alt:'닉네임 하늘을 입력하고 알림 수신을 확인하면 알림창에 하늘, 콘솔에 true가 출력됩니다.',flow:true,
  steps:[
    '닉네임을 입력받아 변수에 저장하세요.',
    '알림을 받을지 물어보고 선택 결과를 다른 변수에 저장하세요.',
    '닉네임은 알림창에, 알림 수신 여부는 콘솔에 출력하세요.'
  ]
})
add('age','ageExercise','실습 2 · 입력한 나이에 1을 더하면?',{
  topic:'VS Code 실습',image:ageImage,
  code:`const age = prompt("나이를 입력하세요.");

console.log(age);
console.log(typeof age);
console.log(age + 1);`,
  hint:'prompt()로 받은 값은 문자열 "25"예요. typeof age는 string이고, age + 1은 "25" 뒤에 1이 붙어 "251"이 됩니다. 숫자 연산이 필요할 경우 Number()로 형 변환해 주세요.'
})
topic='02 · 자료형과 연산자'
add('type','primitives','자주 쓰는 원시 자료형 세 가지',{topic,items:[
  ['Number','숫자','80, 3.14','정수와 소수를 나타냅니다.'],
  ['String','문자열',`"80", '하늘'`,'따옴표 안의 숫자도 문자열입니다.'],
  ['Boolean','불리언','true, false','참과 거짓을 나타냅니다.']
]})
add('more-types','typeGroups','그 밖의 원시 자료형과 객체',{topic,groups:[
  {title:'그 밖의 원시 자료형',rows:[
    ['undefined','변수에 아직 값을 대입하지 않았을 때의 값입니다.'],
    ['null','값이 없음을 의도적으로 나타냅니다.'],
    ['BigInt','아주 큰 정수도 정확하게 표현합니다.']
  ]},
  {title:'객체의 종류',rows:[
    ['Object','이름과 점수처럼 관련된 값을 속성으로 묶습니다.'],
    ['Array','여러 값을 순서대로 담는 배열입니다.'],
    ['Function','호출하면 코드를 실행하는 함수입니다.']
  ]}
]})
add('empty-visual','emptyVisual','undefined와 null은 어떻게 다를까요?',{topic,items:[
  ['undefined','아직 값을 대입하지 않은 경우','let data;','초깃값 없이 선언하면 data의 값은 undefined입니다.'],
  ['null','값이 없다고 직접 지정한 경우','let data = null;','값이 없음을 나타내려고 null을 대입했습니다.']
]})
lab('empty','값과 typeof 결과 비교하기','data에 null을 대입하기 전과 후에 값과 typeof 결과가 어떻게 달라지는지 확인하세요.',
`let data;
console.log("값:", data);
console.log("typeof:", typeof data);

data = null;
console.log("값:", data);
console.log("typeof:", typeof data);`,'typeof null이 "object"를 반환하는 건 자바스크립트 초기 구현 오류 때문이에요. 기존 코드와의 호환성을 위해 지금도 이 동작을 유지해요.',undefined,undefined,'Tip')
add('object','rollQuiz','휴지가 없다면, 0일까요? null일까요?',{
  image:rolls,
  cases:[
    ['5','휴지가 아직 남았어요. 남은 칸 수는 0보다 커요.','let sheets = 5;'],
    ['0','심지만 남았어요. 남은 휴지를 세어 보니 정확히 0칸이에요.','let sheets = 0;'],
    ['null','걸이는 있지만 두루마리는 없어요. 값이 없다고 직접 표시했어요.','let roll = null;'],
    ['undefined','걸이까지 없네요! 변수는 선언했지만 아직 값을 넣지 않았어요.','let roll;'],
    ['NaN','이건 테이프잖아요! NaN은 Not a Number의 줄임말이에요. “테이프”를 숫자로 바꿀 수 없어 NaN이 나와요.','Number("테이프");']
  ]
})
function operators(id,title,note,rows){
  add(id,'operators',title,{topic,note,rows})
}
operators('arithmetic','산술 연산자와 문자열 연결','숫자끼리 더할 때와 문자열을 연결할 때 +의 결과를 비교해 보세요.',[
  ['+  -','덧셈과 뺄셈','10 + 3','13'],
  ['*  /','곱셈과 나눗셈','12 / 3','4'],
  ['%','나눈 뒤 남은 값','10 % 3','1'],
  ['**','거듭제곱','2 ** 3','8'],
  ['+','문자열 연결','"Hello" + " JS"','"Hello JS"']
])
add('addition','assignment','실습 3 · 두 수를 더하는 프로그램 만들기',{
  topic:'VS Code 실습',
  example:[['첫 번째 입력','10'],['두 번째 입력','5'],['알림창 출력','15']],
  steps:[
    'prompt()를 두 번 사용해 숫자를 하나씩 입력받으세요.',
    '입력받은 두 수의 합을 alert()로 출력하세요.'
  ],
  tip:'prompt()에서 확인을 누르면 입력값이 문자열(string)로 반환돼요. 숫자로 더하려면 두 값을 모두 숫자형으로 변환해야 해요.'
})
operators('assignment','대입 연산자와 증감 연산자','각 예시는 a가 10인 상태에서 시작해요. 실행 후 a에 저장된 값을 예상해 보세요.',[
  ['=','새 값 저장','a = 5','5'],
  ['+=  -=','더하거나 뺀 뒤 저장','a += 5','15'],
  ['*=  /=','곱하거나 나눈 뒤 저장','a /= 2','5'],
  ['%=','나머지를 저장','a %= 3','1'],
  ['++  --','1만큼 증가 또는 감소','a++','11']
])
add('increment','increment','전위와 후위, 어떤 값을 사용할까요?',{topic})
add('increment-lab','lab','증감 연산자의 실행 결과 확인하기',{topic,hintLabel:'Tip',
note:'각 식의 결과와 연산 후 a의 값을 차례로 출력해 보세요. ++를 --로 바꾸면 어떻게 될까요?',
code:`let a = 10;
console.log("전위 결과", ++a);
console.log("연산 후 a", a);

a = 10;
console.log("후위 결과", a++);
console.log("연산 후 a", a);`,
hint:'전위는 바뀐 값을, 후위는 바뀌기 전 값을 반환해요. 연산 후 a는 증가하면 11, 감소하면 9예요.'})
add('increment-quiz','incrementQuiz','생각해 볼까요?',{topic,initial:5,
  expressions:['a++','++a','a--','--a','a++ + ++a']
})
operators('comparison','비교 연산자','비교 결과는 true 또는 false예요. 숫자 10과 문자열 "10"은 같을까요?',[
  ['==  !=','필요하면 자료형을 바꿔 비교','10 == "10"','true'],
  ['===  !==','자료형을 바꾸지 않고 비교','10 === "10"','false'],
  ['>  <','더 큰지 또는 작은지 비교','10 > 10','false'],
  ['>=  <=','같은 값도 범위에 포함','10 >= 10','true']
])
add('comparison-quiz','comparisonQuiz','생각해 볼까요?',{topic,items:[
  ['10 == "10"', 10 == "10"],
  ['10 === "10"', 10 === "10"],
  ['0 != false', 0 != false],
  ['0 !== false', 0 !== false],
  ['null == undefined', null == undefined],
  ['null === undefined', null === undefined]
]})
add('falsy-values','falsyValues','조건식에서 거짓이 되는 값, Falsy',{topic})
operators('logical','논리 연산자와 삼항 연산자','조건을 조합하거나 뒤집어 보세요. 삼항 연산자는 조건에 따라 두 값 중 하나를 선택해요.',[
  ['&&','AND · 둘 다 참이면 참','true && false','false'],
  ['||','OR · 하나라도 참이면 참','true || false','true'],
  ['!','NOT · 참과 거짓을 뒤집기','!true','false'],
  ['? :','조건 ? 참일 때 : 거짓일 때','60 >= 60 ? "합격" : "재도전"','"합격"']
])
add('ternary','ternary','삼항 연산자 사용해보기',{topic,items:[
  {label:'시험 점수',choices:['59점','60점'],condition:'score >= 60',yes:'"합격"',no:'"재도전"',initial:1},
  {label:'로그인 상태',choices:['로그아웃','로그인'],condition:'isLoggedIn',yes:'"내 정보"',no:'"로그인하기"',initial:0},
  {label:'주문 금액',choices:['29,000원','30,000원'],condition:'total >= 30000',yes:'"무료 배송"',no:'"배송비 3,000원"',initial:1}
]})
topic='03 · 조건문'
add('conditions','conditions','조건문의 두 가지 기본 구조',{topic,items:[
  {name:'if…else',description:'위에서부터 조건을 확인해 처음 참이 되는 블록만 실행해요.',
   code:`if (조건식1) {
  // 첫 번째 조건이 참일 때
} else if (조건식2) {
  // 첫 번째는 거짓, 두 번째는 참일 때
} else {
  // 모든 조건이 거짓일 때
}`},
  {name:'switch',description:'하나의 값을 여러 후보와 비교해 일치하는 case를 실행해요.',
   code:`switch (비교할값) {
  case 값1:
    // 값1과 일치할 때
    break;
  case 값2:
    // 값2와 일치할 때
    break;
  default:
    // 일치하는 값이 없을 때
}`}
]})
lab('if','if...else 사용해보기','우수 90점 이상　·　합격 60점 이상 90점 미만　·　재도전 60점 미만',
`const score = 60;`,'>=는 기준값을 포함합니다. >로 바꾸면 60점은 어떻게 될까요?')
lab('switch','switch 사용해보기','1번 아메리카노　·　2번 카페라테　·　3번 유자차　·　그 외 “없는 번호입니다”',
`const menu = prompt("메뉴 번호");`,'prompt()로 입력받은 메뉴 번호는 문자열이에요.','2')
add('cafe','assignment','실습 4 · 카페 주문과 잔돈 계산',{
  topic:'VS Code 실습',
  image:cafeImage,
  alt:'메뉴 번호와 금액을 입력한 뒤 잔돈을 확인하는 주문 과정',
  menu:[['아메리카노','3,000원'],['카페라떼','4,000원'],['유자차','4,500원']],
  steps:[
    'prompt()로 메뉴 번호를 입력받고 조건문으로 음료와 가격을 정하세요.',
    '선택한 음료 이름과 가격을 보여 주고 결제 금액을 입력받으세요.',
    '잔돈을 계산해 주문 완료 메시지와 함께 alert()로 출력하세요.'
  ]
})
topic='04 · 반복문'
add('loops','loops','반복문의 세 가지 기본 구조',{topic,items:[
  {name:'while',description:'조건을 먼저 확인하고 참이면 실행해요.',
   code:`let i = 1;
while (i <= 3) {
  console.log(i);
  i++;
}`},
  {name:'do...while',description:'한 번 실행한 뒤 조건을 확인해요.',
   code:`let i = 1;
do {
  console.log(i);
  i++;
} while (i <= 3);`},
  {name:'for',description:'초기식, 조건식, 증감식을 한 줄에 써요.',
   code:`for (let i = 1; i <= 3; i++) {
  console.log(i);
}`}
]})
add('skip','loopControl','break와 continue 한눈에 비교하기',{topic,items:[
  {keyword:'break',result:'1, 2',note:'i가 3이 되면 반복문을 끝내요.'},
  {keyword:'continue',result:'1, 2, 4, 5',note:'3만 건너뛰고 4부터 다시 출력해요.'}
]})
add('save','assignment','실습 5 · while문으로 2만 원 모으기',{
  topic:'VS Code 실습',
  image:savingImage,
  alt:'매주 저축액을 입력하고 4주 만에 22,000원을 모은 예시',
  facts:[['시작 금액','0원'],['목표 금액','20,000원'],['입력 횟수','매주 1회']],
  steps:[
    'while문을 사용해 매주 저축할 금액을 prompt()로 입력받으세요.',
    '입력할 때마다 몇 주 차인지와 지금까지 모은 금액을 알림창에 표시하세요.',
    '2만 원 이상 모으면 반복을 끝내고 걸린 주 수와 총 저축액을 알림창에 표시하세요.'
  ]
})
add('review','divider','오늘 배운 JavaScript, 정리해볼까요?')
function review(n,kind,title,prompt,code,fields,explanation){
  add('q'+n,'reviewTask',title,{topic:'복습 '+String(n).padStart(2,'0')+' · '+kind,prompt,code,fields,explanation})
}
review(1,'빈칸 선택','무엇을 바꿀 수 있어야 할까요?',
  '가격은 바뀌지 않도록 하고, 주문 수량은 늘릴 수 있도록 선언하세요.',
  `① price = 3000;
② count = 1;
count += 2;`,
  [['① price','const',['let','const']],['② count','let',['let','const']]],
  '가격은 const로 고정하고, 수량은 다시 대입할 수 있도록 let으로 선언해요.')
review(2,'값 맞히기','닉네임이 없는 두 가지 경우',
  '각 변수에 들어 있는 값을 골라 보세요. 아무것도 입력하지 않고 취소를 눌렀어요.',
  `let nickname;
const reply = prompt("닉네임을 입력하세요.");`,
  [['nickname','undefined',['undefined','null']],['reply','null',['undefined','null']]],
  '초깃값이 없는 nickname은 undefined예요. prompt에서 취소를 누르면 null을 반환해요.')
review(3,'출력 예측','입력한 숫자에 5를 더하면?',
  '입력창에 10을 입력하고 확인을 눌렀어요. 두 줄의 출력값을 따옴표 없이 적어 보세요.',
  `const n = prompt("숫자를 입력하세요.");
console.log(n + 5);
console.log(Number(n) + 5);`,
  [['첫 번째 줄','105'],['두 번째 줄','15']],
  '첫 줄은 문자열 "10"에 5를 이어 붙여요. 두 번째 줄은 숫자 10에 5를 더해요.')
review(4,'단답형','점수는 언제 바뀔까요?',
  '위에서부터 실행한 뒤 a, b, score에 저장된 숫자를 적어 보세요.',
  `let score = 5;
const a = score++;
const b = ++score;`,
  [['a','5'],['b','7'],['score','7']],
  'score++는 5를 반환한 뒤 6으로 증가해요. ++score는 먼저 7로 늘린 뒤 7을 반환해요.')
review(5,'참·거짓','같을까요, 다를까요?',
  '숫자와 문자열을 비교한 결과를 각 식에 맞게 골라 보세요.',
  `const a = 7;
const b = "7";`,
  ['==','===','!=','!=='].map((op,i)=>['a '+op+' b',['true','false','false','true'][i],['true','false']]),
  '==는 두 값을 같다고 판단해요. ===는 자료형이 달라 거짓이고, !==는 그 반대예요.')
review(6,'객관식','배송비는 얼마일까요?',
  '주문 금액이 정확히 30,000원일 때 콘솔에 출력되는 값을 고르세요.',
  `const total = 30000;
const fee = total >= 30000 ? 0 : 3000;
console.log(fee);`,
  [['출력값','0',['true','3000','0']]],
  '같은 금액도 >= 조건에 포함돼요. 조건이 참이므로 물음표 바로 뒤의 0을 선택해요.')
review(7,'빈칸 채우기','주문한 음료만 출력하려면?',
  '아메리카노만 출력하고 switch문을 끝내려면 빈칸에 어떤 키워드를 써야 할까요?',
  `switch (1) {
  case 1: console.log("아메리카노"); ____;
  case 2: console.log("카페라테");
}`,
  [['키워드','break']],
  'break를 만나면 switch문을 빠져나와요. 생략하면 다음 case의 카페라테까지 출력돼요.')
review(8,'출력 순서','어떤 숫자가 출력될까요?',
  '콘솔에 출력되는 숫자를 순서대로 적으세요. 숫자 사이는 쉼표나 공백으로 구분하세요.',
  `for (let i = 1; i <= 6; i++) {
  if (i === 2) continue;
  if (i === 5) break;
  console.log(i);
}`,
  [['출력 순서','1, 3, 4']],
  '2에서는 출력을 건너뛰고, 5에서는 출력 전에 반복을 끝내요. 따라서 1, 3, 4가 남아요.')
add('summary','summary','기본 문법 핵심 정리',{takeaways:[
 ['변수 선언',[
  ['let','값을 다시 대입할 수 있는 변수를 선언해요.','let score = 80; score = 90;'],
  ['const','한 번 대입한 값을 다시 대입할 수 없어요.','const price = 3000;'],
  ['var','같은 함수 안에서 같은 이름으로 다시 선언할 수 있어요.','var n = 1; var n = 2;']
 ]],
 ['입출력',[
  ['prompt()','확인하면 입력한 문자열을, 취소하면 null을 반환해요.','const name = prompt("이름은?");'],
  ['confirm()','확인하면 true, 취소하면 false를 반환해요.','const ok = confirm("저장할까요?");'],
  ['alert()','브라우저 알림창에 메시지를 표시해요.','alert("주문 완료");'],
  ['console.log()','개발자 도구의 콘솔에 값을 출력해요.','console.log(3 + 2); // 5'],
  ['document.write()','문서에 내용을 써요. 로딩 후에 호출하면 기존 내용이 지워질 수 있어요.','document.write("안녕하세요");']
 ]],
 ['자료형',[
  ['Number','정수와 소수를 나타내요. Number()로 문자열을 숫자로 바꿀 수 있어요.','Number("10") + 5 // 15'],
  ['String','문자열을 나타내요. 따옴표로 감싼 숫자도 문자열이에요.','"10" + 5 // "105"'],
  ['Boolean','참과 거짓을 true와 false로 나타내요.','Boolean(0) // false'],
  ['undefined','let으로 초깃값 없이 변수를 선언하면 이 값이 들어 있어요.','let n; console.log(n); // undefined'],
  ['null','값이 없다는 사실을 명시할 때 사용해요.','let nickname = null;'],
  ['typeof','값의 자료형을 문자열로 알려 주는 연산자예요.','typeof 80 // "number"']
 ]],
 ['연산자',[
  ['++','값을 1 늘려요. 앞에 붙이면 증가한 값, 뒤에 붙이면 증가 전 값을 반환해요.','let a = 5; console.log(a++); // 5, 이후 a는 6'],
  ['--','값을 1 줄여요. 앞에 붙이면 감소한 값, 뒤에 붙이면 감소 전 값을 반환해요.','let a = 5; console.log(--a); // 4'],
  ['==','필요하면 자료형을 변환해 두 값이 같은지 비교해요.','10 == "10" // true'],
  ['!=','필요하면 자료형을 변환해 두 값이 다른지 비교해요.','10 != "10" // false'],
  ['===','자료형을 변환하지 않고 두 값이 같은지 비교해요.','10 === "10" // false'],
  ['!==','자료형을 변환하지 않고 두 값이 다른지 비교해요.','10 !== "10" // true'],
  ['&&','두 조건이 모두 참인지 확인해요.','true && false // false'],
  ['||','두 조건 중 하나라도 참인지 확인해요.','true || false // true'],
  ['!','참과 거짓을 뒤집어요.','!true // false'],
  ['? :','조건이 참이면 물음표 뒤의 값, 거짓이면 콜론 뒤의 값을 선택해요.','80 >= 60 ? "합격" : "재도전" // "합격"']
 ]],
 ['조건문',[
  ['if','조건이 참일 때 블록을 실행해요.','if (score >= 60) { alert("합격"); }'],
  ['else if','앞선 조건이 모두 거짓일 때 다음 조건을 검사해요.','if (n > 0) { alert("양수"); } else if (n < 0) { alert("음수"); }'],
  ['else','앞선 조건이 모두 거짓일 때 실행해요.','if (ok) { alert("확인"); } else { alert("취소"); }'],
  ['switch','하나의 값과 일치하는 case를 찾아 실행을 시작해요.','switch (n) { case 1: alert("하나"); break; }'],
  ['case','switch에서 자료형과 값이 모두 일치하면 이 위치부터 실행해요.','case "2": alert("라테"); break;'],
  ['default','일치하는 case가 없을 때 실행을 시작하는 위치예요.','default: alert("없는 메뉴입니다");']
 ]],
 ['반복문',[
  ['while','조건을 먼저 검사하고 참인 동안 반복해요.','let i = 1; while (i <= 3) { console.log(i++); }'],
  ['do...while','본문을 한 번 실행한 뒤 반복 조건을 검사해요.','let i = 4; do { console.log(i++); } while (i <= 3);'],
  ['for','초기화 후 조건이 참이면 본문과 반복 후 구문을 차례로 실행해요.','for (let i = 1; i <= 3; i++) { console.log(i); }'],
  ['break','가장 가까운 반복문이나 switch문을 즉시 끝내요.','if (i === 3) break;'],
  ['continue','이번 회차의 남은 코드를 건너뛰고 다음 반복으로 넘어가요.','if (i === 3) continue;']
 ]]
]})
