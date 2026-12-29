export const course={subject:'JavaScript 기초',chapter:'CHAPTER 04',title:'JavaScript 객체와 JSON'}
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
add('cover','cover',course.title,{...course,caption:'JavaScript',titleLines:['JavaScript','객체와 JSON']})
const items = ['학생 한 명의 정보를 객체로 묶기','객체의 속성을 바꾸고 참조 이해하기','JavaScript 객체와 JSON 구별하기','학생 정보를 JSON으로 보내고 다시 읽기','복습 퀴즈와 핵심 정리']
const section = n => String(n).padStart(2, '0') + ' · ' + items[n - 1]
add('contents','contents','오늘의 학습 순서',{items})
add('goals','goals','오늘의 학습 목표',{items:[
  '관련된 정보를 키와 값으로 묶어 객체를 만들 수 있다.',
  '점과 대괄호로 속성을 읽고, 속성을 추가·수정·삭제할 수 있다.',
  'const로 선언한 객체의 속성을 바꿀 수 있는 이유를 참조로 설명할 수 있다.',
  'JavaScript 객체와 JSON 문자열을 구별하고 JSON 문법 오류를 고칠 수 있다.',
  'JSON.stringify()와 JSON.parse()로 객체와 JSON 문자열을 변환할 수 있다.'
]})
topic=section(1)
add('object-picture','objectPicture','한 사람의 정보를 하나로 묶으면?',{})
add('object','introTable','객체란 무엇인가요?',{
  layout:'object-intro',
  lead:'객체(Object)는 서로 관련된 정보에 이름을 붙여 하나로 묶은 값이에요.',
  columns:['학생 기록의 항목','키(Key)','값(Value)'],
  rows:[['이름','name','"김철수"'],['나이','age','25'],['학생 여부','isStudent','true']],
  note:'학생 기록 한 장이 객체 하나예요. 각 항목에서 키와 값을 짝지은 것을 속성이라고 해요.'
})
add('why','introTable','객체가 왜 필요할까요?',{
  layout:'object-comparison',
  lead:'이름과 나이를 함수에 따로 넘길 때 어떤 실수가 생길까요?',
  columns:['학생','변수로 따로 관리','학생별 객체로 관리'],
  rows:[['김철수','name1 = "김철수", age1 = 25','student1 = { name: "김철수", age: 25 }'],
        ['이지수','name2 = "이지수", age2 = 22','student2 = { name: "이지수", age: 22 }'],
        ['함수 호출','show(name1, age2)','show(student1)'],['출력','김철수 22세 (나이가 섞임)','김철수 25세']],
})
const student='const student = { name: "김철수", age: 25 };'
lab('student','학생 한 명을 객체로 표현하기','김철수의 학생 기록을 중괄호 안에 적어 볼게요.',
`const student = {
  name: "김철수",
  age: 25,
  isStudent: true
};`,'중괄호 안에서 콜론은 키와 값을 연결하고 쉼표는 속성을 구분해요.')
add('access','introTable','점과 대괄호로 속성 읽기',{
  layout:'object-comparison object-access',
  lead:'나이를 나타내는 속성은 age예요. 변수 key에는 "age"가 들어 있어요.',
  columns:['읽는 방법','표현','찾는 속성과 결과'],
  rows:[['점 뒤에 키를 직접 쓰기','student.age','age → 25'],
        ['대괄호 안에 문자열 쓰기','student["age"]','age → 25'],
        ['대괄호 안에 변수 쓰기','student[key]','age → 25'],
        ['점 뒤에 key 쓰기','student.key','key → undefined']],
  note:'student.key는 이름이 key인 속성을 찾아요. 그런 속성이 없어서 undefined가 나와요.'
})
const accessStart=student+'\nconst key = "age";\n'
lab('access-practice','실습 · 이름과 나이 꺼내기','각 괄호 안에 식을 써서 김철수, 25, 25를 차례로 출력하세요. 그다음 key를 "name"으로 바꾸면 어느 줄의 결과가 달라질까요?',
accessStart+`
console.log( );  // 점으로 이름 읽기
console.log( );  // 문자열로 나이 읽기
console.log( );  // 변수 key로 나이 읽기`,
'점 뒤에는 name을, 대괄호 안에는 "age"와 key를 각각 써 보세요.',
accessStart+`
console.log(student.name);
console.log(student["age"]);
console.log(student[key]);`)
topic=section(2)
lab('edit','const로 선언한 객체도 바꿀 수 있을까요?','const는 student에 새 객체를 다시 대입하는 일을 막아요. 지금 가리키는 객체의 속성은 바꿀 수 있어요.',
`const student = {
  name: "김철수",
  age: 25,
  isStudent: true
};`,'마지막에 student = {}를 추가하면 재할당 오류를 확인할 수 있어요.')
add('memory','memory','const가 고정하는 것은 무엇일까요?',{})
topic=section(3)
add('similar-structures','languagePair','이런 모양, Python에서도 봤죠?',{
  lead:'JavaScript 객체와 Python 딕셔너리에서 이름과 나이를 각각 찾아보세요.',
  examples:[
    ['JavaScript 객체','const student = {\n  name: "김철수",\n  age: 25\n};'],
    ['Python 딕셔너리','student = {\n  "name": "김철수",\n  "age": 25\n}']
  ],
  note:'둘 다 키와 값을 짝지어 저장하지만, 언어마다 데이터를 표현하는 규칙이 달라요.',
  question:'그래서 서로 다른 언어로 만든 프로그램이 데이터를 주고받으려면 공통 형식이 필요해요.'
})
add('json-intro','introTable','Python 서버에 학생 정보를 보내려면?',{
  layout:'json-intro',
  lead:'JavaScript로 만든 웹 페이지에서 Python 서버로 학생 정보를 보내려고 해요.',
  columns:['단계','학생 정보의 모습','표현 방식'],
  rows:[['웹 페이지','{ name: "김철수", age: 25 }','JavaScript 객체'],
        ['전송','{"name":"김철수","age":25}','JSON 텍스트'],
        ['서버에서 읽은 뒤',"{'name': '김철수', 'age': 25}",'Python 딕셔너리']],
  note:'JSON(JavaScript Object Notation)은 JS 객체와 모양이 비슷한 텍스트 형식이에요.\nPython이나 Java도 같은 규칙으로 JSON을 읽어 각 언어의 자료형으로 바꿀 수 있어요.'
})
lab('format','객체와 JSON 문자열은 어떻게 다를까요?','두 표현 모두 name이 보이는데, 점으로 이름을 읽으면 결과도 같을까요? typeof로 자료형을 비교해 보세요.',
student+`
const text = '{"name":"김철수","age":25}';
console.log(typeof student, student.name);
console.log(typeof text, text.name);
console.log(text);`,'바깥 작은따옴표는 JS 문자열의 경계예요. JSON 본문은 중괄호부터 시작해요.')
compare('rules','객체 리터럴과 JSON 작성 규칙',['JavaScript 객체 리터럴','JSON 텍스트'],[
['사용 예','{ name: "김철수" }','{"name":"김철수"}'],
['키','name처럼 쓰거나 따옴표로 감쌈','반드시 큰따옴표로 감쌈'],
['문자열','작은따옴표나 큰따옴표 사용','큰따옴표만 사용'],
['함수와 undefined','속성값으로 사용 가능','사용 불가'],
['주석과 끝 쉼표','허용','허용하지 않음']])
topic=section(4)
lab('stringify','보낼 때는 JSON.stringify()','JS 값을 JSON 문자열로 바꾸는 과정을 직렬화라고 해요. 변환 후 원래 객체의 나이를 바꾸면 문자열도 바뀔까요?',
student+`
const text = JSON.stringify(student);
student.age = 26;
console.log(typeof text);
console.log(text);
console.log(student.age);`,'text에는 변환 시점의 나이 25가 남아요. 바뀐 정보를 보내려면 다시 변환하세요.')
lab('parse','받을 때는 JSON.parse()','JSON 텍스트를 JS 값으로 읽는 과정을 역직렬화라고 해요. skills는 배열이고 [0]은 첫 번째 항목을 뜻해요.',
`const text = '{"name":"김철수","skills":["Python","JS"]}';
const data = JSON.parse(text);
console.log(typeof data);
console.log(data.name);
console.log(data.skills[0]);
console.log(JSON.parse("25") + 1);`,'JSON 최상위 값이 숫자라면 parse 결과도 숫자예요. 마지막 줄은 26이에요.')
topic=section(5)
add('review','divider','오늘 배운 JavaScript, 정리해볼까요?')
quiz('key','복습 01 · 속성 접근','어떤 값이 출력될까요?',['김철수','25','undefined'],1,'대괄호 안의 key를 먼저 평가하면 "age"가 돼요. 따라서 student.age와 같아요.',student+'\nconst key = "age";\nconsole.log(student[key]);')

quiz('reference','복습 02 · const와 참조','어느 줄에서 처음으로 오류가 발생할까요?',
['① 나이 수정','② 전공 추가','③ 새 객체 대입'],2,
'①과 ②는 같은 객체의 속성을 바꿔요. ③은 const로 선언한 student에 다른 객체를 대입하므로 오류가 발생해요.',
student+`
student.age = 26;       // ①
student.major = "수학"; // ②
student = {};           // ③`)
quiz('json','복습 03 · JSON 문법','JSON.parse로 읽을 수 있는 텍스트는 어느 것일까요?',
['{name:"김철수"}','{"name":"김철수",}','{"name":"김철수"}'],2,
'첫 번째는 키에 큰따옴표가 없고 두 번째는 마지막 값 뒤에 쉼표가 있어요.')
quiz('roundtrip','복습 04 · JSON 변환','마지막 줄에 무엇이 출력될까요?',
['string 25','object 26','string 26'],0,
'stringify가 나이 25를 문자열에 기록했어요. 원본을 수정해도 이미 만든 문자열은 그대로라서 parse로 읽은 나이는 25예요.',
student+`
const text = JSON.stringify(student);
student.age = 26;
console.log(typeof text, JSON.parse(text).age);`)
add('summary','summary','객체와 JSON 핵심 정리',{rows:[
['객체','관련된 정보를 키와 값의 쌍으로 묶어요. 각 쌍을 속성이라고 해요.'],
['속성 읽기','student.age는 age를, student[key]는 변수 key에 담긴 이름을 찾아요.'],
['속성 변경','대입으로 속성을 추가하거나 수정하고 delete로 삭제해요.'],
['스택과 힙','스택에는 함수 실행 정보가 쌓이고 힙에는 객체가 저장돼요.'],
['const와 참조','같은 객체의 속성은 바꿀 수 있지만 새 객체를 다시 대입할 수는 없어요.'],
['JSON','여러 언어가 공유하는 텍스트 형식이에요. 키와 문자열에 큰따옴표를 써요.'],
['직렬화','JSON.stringify(student)는 객체를 JSON 문자열로 바꿔요.'],
['역직렬화','JSON.parse(text)는 JSON 문자열을 읽어 JavaScript 값으로 바꿔요.']
]})



