import www from '../assets/www.png';
import mosaic from '../assets/mosaic.png';
import ncsa from '../assets/ncsa.png';
import pageResponse from '../assets/page-response.svg?raw';
import clientServer from '../assets/client-server.svg?raw';
import staticFiles from '../assets/static-files.svg?raw';
import passwordResponse from '../assets/password-response.svg';
export const course = {
  subject: 'JavaScript 기초',
  chapter: 'CHAPTER 01',
  title: 'JavaScript 개요',
};

function slide(id, type, title, data) {
  return { id, type, title, data: { title, ...data } };
}

const lessonSlides = [
  slide('cover', 'cover', course.title, {
    chapter: course.chapter,
    caption: 'JavaScript',
  }),
  slide('contents', 'contents', '오늘의 학습 순서', {
    items: [
      '초기 웹과 웹 페이지가 표시되는 과정',
      '회원가입 예시로 살펴보는 JavaScript의 필요성',
      'JavaScript의 역할과 발전 과정, 활용 분야',
      'JavaScript 엔진과 실행 환경',
      '복습 퀴즈와 핵심 정리',
    ],
  }),
  slide('goals', 'goals', '학습 목표', {
    items: [
      'HTML, CSS, JavaScript의 역할을 구분한다.',
      'JavaScript가 왜 필요한지 설명한다.',
      'JavaScript 엔진의 역할을 설명한다.',
    ],
  }),
  slide('web', 'gallery', '초기 웹의 모습', {
    emphasis: '정보 전달과 공유를 위한 정적인 문서 중심으로 구성',
    description: '초기 웹은 텍스트와 하이퍼링크를 중심으로 구성되었으며, 사용자는 문서를 열람하거나 링크를 통해 다른 문서로 이동하는 등 제한적인 기능만 이용할 수 있었다.',
    images: [
      { src: www, caption: 'World Wide Web 소개 문서' },
      { src: mosaic, caption: 'Mosaic에서 본 같은 문서' },
      { src: ncsa, caption: '이미지가 들어간 NCSA 홈페이지' },
    ],
  }),
  slide('request', 'concept', '웹 페이지가 표시되는 과정', {
    diagram: pageResponse,
    diagramClass: 'page-exchange',
    alt: '브라우저에서 서버로 HTML 문서를 요청하고 서버에서 브라우저로 HTML 문서를 전송하는 과정',
    description: '사용자가 웹 페이지에 접속하면 브라우저는 서버에 HTML 문서를 요청하고, 서버는 요청에 해당하는 HTML 문서를 응답한다.',
    result: '브라우저는 서버로부터 전달받은 HTML 문서를 해석하여 사용자가 볼 수 있는 웹 페이지로 화면에 표시한다.',
  }),
  slide('client-server', 'concept', '클라이언트와 서버의 역할', {
    illustration: clientServer,
    alt: '브라우저가 회원가입 페이지의 HTML을 받은 뒤 CSS와 이미지도 각각 요청합니다. 서버는 요청마다 해당 리소스를 보내고 브라우저는 회원가입 화면을 표시합니다.',
  }),
  slide('static-resources', 'concept', '정적 리소스란?', {
    diagram: staticFiles,
    diagramClass: 'static-resources',
    alt: '서버에 저장된 signup.html, style.css, logo.png 파일을 브라우저가 요청해 받아 회원가입 화면을 구성합니다.',
    description: '정적 리소스는 서버가 요청을 받을 때마다 새로 만들지 않고, 미리 저장해 둔 내용을 그대로 보내는 파일입니다.',
    result: '‘정적’이란 파일이 바뀌지 않는 한 누구에게나 같은 내용을 보낸다는 뜻입니다.',
  }),
  slide('password', 'practice', '실시간으로 변경되는 웹페이지', {
    password: 'Spring24',
    typo: 'Spring2A',
    description: '회원가입 화면에서 비밀번호와 비밀번호 확인 칸에 글자를 입력하는 동안 두 값이 일치하는지 알려 주는 문구를 본 적이 있나요?',
    question: '서버로부터 전체 HTML만 응답받을 수 있다면 어떻게 이 기능을 구현할 수 있을까요?',
  }),
  slide('server-check', 'concept', '페이지가 변경될 때 마다 서버로부터 받아와야 한다면?', {
    diagram: passwordResponse,
    diagramClass: 'server-check',
    alt: '제출 전에는 아이디와 이메일, 비밀번호 두 칸이 채워져 있습니다. 서버가 기존 값을 채우지 않은 HTML을 보내면 불일치 안내와 함께 빈 가입 양식이 열립니다.',
    description: '비밀번호 확인 칸에서 한 글자를 잘못 입력했습니다. 확인 버튼을 누르면 서버가 두 값을 비교하고 회원가입 페이지 전체를 다시 보냅니다.',
    result: '서버가 기존 입력값을 새 HTML에 채워 주지 않으면, 응답을 기다린 뒤 아이디와 이메일까지 다시 입력해야 할 수 있습니다.',
  }),
  slide('input', 'summary', 'JAVASCRIPT가 필요한 이유', {
    highlightConclusion: true,
    keywords: [],
    items: [
      'HTML은 웹 페이지에 표시할 내용과 구조를 정의합니다.',
      'HTML만으로는 사용자의 입력을 분석하고 그 결과에 따라 화면을 어떻게 바꿀지 자유롭게 정할 수 없습니다.',
      '사용자의 행동에 따라 브라우저에서 필요한 작업을 수행하고, 새로고침 없이 화면의 일부를 바로 바꾸려면 JavaScript가 필요합니다.',
    ],
  }),
  slide('origin', 'concept', 'JavaScript란?', {
    facts: [
      ['개발 연도', '1995년'],
      ['개발사', '넷스케이프(Netscape)'],
      ['개발자', '브렌던 아이크'],
    ],
    items: [
      '웹 페이지에 동적인 기능과 상호작용을 구현할 수 있는 프로그래밍 언어',
      'HTML, CSS와 함께 웹을 구성하는 핵심 기술',
      '브라우저뿐만 아니라 서버 등 다양한 환경에서 실행 가능',
    ],
  }),
  slide('roles', 'compare', '웹을 구성하는 세 가지 기술', {
    technologies: [
      ['HTML', '구조', '제목, 이미지, 버튼 등 페이지에 들어갈 요소를 만듭니다.'],
      ['CSS', '디자인', '버튼의 색상과 크기를 정하고 화면에서 위치를 조정합니다.'],
      ['JavaScript', '동작', '사용자가 버튼을 누르면 성공 메시지를 보여 줍니다.'],
    ],
  }),
  slide('history', 'timeline', '언어 표준과 웹의 변화', {
    details: {
      1997: {
        title: 'ECMAScript란?',
        definition: 'JavaScript의 문법과 동작을 정한 표준입니다. 서로 다른 브라우저의 엔진도 이 규칙을 따라 같은 코드를 일관되게 실행합니다.',
        example: '2015년 표준인 ES6에는 변수를 선언하는 let과 const가 추가됐습니다.',
      },
      2005: {
        title: 'AJAX란?',
        definition: 'JavaScript로 페이지 전체를 새로고침하지 않고 서버와 데이터를 주고받는 방식입니다.',
        example: '회원가입에서 아이디 중복 확인을 누르면 서버에 아이디를 보내고, 입력한 내용은 그대로 둔 채 확인 결과만 표시합니다.',
      },
    },
    events: [
      ['1995', 'JavaScript 탄생', '브라우저에서 사용자 입력에 바로 반응할 수 있게 됐습니다.'],
      ['1997', 'ECMAScript 표준화', '브라우저가 공통으로 따를 언어 규칙을 정했습니다.'],
      ['2005', 'AJAX 확산', '새로고침 없이 서버와 데이터를 주고받는 방식이 널리 쓰였습니다.'],
    ],
  }),
  slide('modern', 'timeline', 'JavaScript의 발전과 활용 분야 확대', {
    details: {
      2009: {
        title: 'Node.js란?',
        definition: '웹 브라우저 밖에서도 JavaScript 코드를 실행할 수 있는 환경입니다.',
        example: '회원가입 화면에서 아이디 중복 확인을 요청하면, Node.js로 만든 서버가 이미 등록된 아이디인지 확인하고 결과를 보냅니다.',
      },
      2013: {
        title: 'React란?',
        definition: '화면을 컴포넌트라는 작은 단위로 나누어 만드는 JavaScript 라이브러리입니다.',
        example: '회원가입 화면의 입력란을 하나의 컴포넌트로 만들면, 이름표만 바꿔 아이디와 이메일 입력란에 재사용할 수 있습니다.',
      },
      2015: {
        title: 'ES6란?',
        definition: '2015년에 발표된 ECMAScript의 여섯 번째 버전입니다. ECMAScript 2015라고도 부릅니다.',
        example: 'ES6부터 값을 다시 할당할 수 있는 변수는 let으로, 다시 할당할 수 없는 변수는 const로 선언할 수 있게 됐습니다.',
      },
    },
    events: [
      ['2009', 'Node.js 등장', 'JavaScript로 서버를 개발하기 쉬워졌습니다.'],
      ['2013', 'React 공개', '화면을 작은 단위로 나눠 재사용하기 쉬워졌습니다.'],
      ['2015', 'ES6 발표', 'let, const, 화살표 함수가 언어 표준에 추가됐습니다.'],
      ['현재', '활용 분야 확대', '모바일 앱과 PC 프로그램도 JavaScript로 만듭니다.'],
    ],
  }),
  slide('uses', 'concept', 'JavaScript의 활용 분야', {
    fields: [
      ['프론트엔드', ['React', 'Vue']],
      ['백엔드', ['Node.js', 'Express']],
      ['모바일 앱', ['React Native']],
      ['데스크톱 앱', ['Electron']],
    ],
  }),
  slide('benefits', 'concept', 'JavaScript로 개발할 때의 장점', {
    benefits: [
      ['별도 설치 없이 실행', '브라우저에 엔진이 내장돼 있어 별도 설치 없이 코드를 실행할 수 있습니다.'],
      ['사용자 입력에 즉시 반응', '클릭하거나 글자를 입력하면 새로고침 없이 화면 일부를 바꿀 수 있습니다.'],
      ['HTML과 CSS 연동', 'HTML 요소와 CSS 스타일을 제어해 안내 문구와 글자색을 함께 바꿀 수 있습니다.'],
      ['다양한 개발 분야', '웹 화면과 서버는 물론 모바일 앱과 데스크톱 프로그램도 만들 수 있습니다.'],
      ['풍부한 라이브러리와 프레임워크', 'React나 Vue로 화면을 만들고 Express로 서버를 구성해 개발 시간을 줄일 수 있습니다.'],
      ['활발한 개발자 커뮤니티', '개발자들이 공유한 학습 자료와 오픈 소스, 오류 해결 사례를 참고할 수 있습니다.'],
    ],
  }),
  slide('engine', 'concept', 'JavaScript 엔진이란?', {
    english: 'JavaScript Engine',
    definition: '엔진은 JavaScript 코드를 분석하고 실행하는 소프트웨어입니다.',
    engineExample: { code: 'let a = 10;\nconsole.log(a);', output: '10' },
  }),
  slide('browsers', 'compare', '브라우저별 JavaScript 엔진', {
    engines: [
      ['V8', ['Chrome', 'Edge']],
      ['SpiderMonkey', ['Firefox']],
      ['JavaScriptCore', ['Safari']],
    ],
  }),
  slide('runtime', 'compare', '같은 엔진을 쓰면 기능도 같을까요?', {
    columns: ['Chrome 브라우저', 'Node.js'],
    rows: [
      ['코드 실행', 'V8 엔진', 'V8 엔진'],
      ['환경이 제공하는 기능', '웹페이지 요소 변경(DOM)', '파일 읽기와 쓰기(fs)'],
      ['활용 예시', '비밀번호 안내 문구 변경', '가입 요청을 처리하는 서버 실행'],
      ['공통 기능', '타이머, fetch'],
    ],
  }),
  slide('quiz-intro', 'divider', '오늘 배운 JavaScript, 정리해볼까요?', {}),
  slide('quiz-need', 'quiz', '01. JavaScript가 필요한 이유는?', {
    prompt: '회원가입 화면에서 비밀번호를 입력하는 즉시 두 값의 일치 여부를 알려 주려면 JavaScript가 어떤 일을 해야 할까요?',
    options: ['입력란 두 개 만들기', '입력값 비교 후 문구 변경', '안내 문구의 글자색 지정'], answer: 1,
    explanation: 'JavaScript는 입력이 바뀔 때마다 두 값을 비교하고, 페이지를 새로고침하지 않고도 결과를 바로 보여 줄 수 있습니다.',
  }),
  slide('quiz-features', 'quiz', '02. JavaScript의 특징은?', {
    prompt: 'JavaScript를 실행할 수 있는 환경에 대한 설명으로 옳은 것은 무엇일까요?',
    options: ['브라우저에서만 실행된다.', '서버에서만 실행된다.', '브라우저와 서버 모두에서 실행된다.'], answer: 2,
    explanation: '브라우저에는 JavaScript 엔진이 내장돼 있습니다. Node.js 같은 실행 환경을 사용하면 서버에서도 JavaScript를 실행할 수 있습니다.',
  }),
  slide('quiz-engine', 'quiz', '03. JavaScript 엔진의 역할은?', {
    prompt: 'Chrome과 Edge에는 V8이라는 JavaScript 엔진이 있습니다. 이 엔진이 담당하는 일은 무엇일까요?',
    options: ['웹 페이지의 구조 정의', 'JavaScript 코드 분석과 실행', '언어의 표준 규칙 제정'], answer: 1,
    explanation: '엔진은 JavaScript 코드를 분석하고 컴퓨터가 처리할 수 있는 형태로 바꿔 실행합니다. Firefox의 SpiderMonkey도 같은 역할을 합니다.',
  }),
  slide('quiz-ecma', 'quiz', '04. ECMAScript란 무엇일까요?', {
    prompt: '서로 다른 브라우저에서도 JavaScript 코드가 같은 규칙에 따라 동작하도록 1997년에 처음 제정한 ECMAScript는 무엇일까요?',
    options: ['브라우저의 실행 엔진', '서버용 실행 환경', '언어의 문법과 동작을 정한 표준'], answer: 2,
    explanation: 'Ecma International은 표준을 만드는 기구이고, ECMAScript는 이 기구가 제정한 언어 표준입니다. ES6는 이 표준의 여섯 번째 판입니다.',
  }),
  slide('summary', 'summary', 'JavaScript 핵심 정리', {
    takeaways: [
      ['역할', 'HTML은 구조, CSS는 디자인, JavaScript는 동작을 담당합니다.'],
      ['상호작용', '클릭이나 입력에 반응해 값을 비교하고 다음 동작을 결정합니다.'],
      ['화면 변경', '새로고침 없이 필요한 부분만 바로 바꿀 수 있습니다.'],
      ['실행 방식', '브라우저에 내장된 엔진이 JavaScript 코드를 실행합니다.'],
      ['활용 분야', '웹 페이지부터 모바일 앱, 데스크톱 프로그램까지 만듭니다.'],
    ],
  }),
];

const sectionStarts = ['web', 'password', 'origin', 'engine', 'quiz-intro'];
const topics = lessonSlides.find(item => item.id === 'contents').data.items;
let section = -1;
export const slides = lessonSlides.map(item => {
  const start = sectionStarts.indexOf(item.id);
  if (start !== -1) section = start;
  if (section < 0) return item;
  const sectionLabel = String(section + 1).padStart(2, '0') + ' ' + topics[section];
  return { ...item, data: { ...item.data, sectionLabel } };
});



