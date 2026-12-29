export default [
  {
    "title": "실습 1   제목을 바꿔 봅시다",
    "note": "h1을 찾아 “이번 주 영화”로 바꾸세요. 실행할 때마다 아래 HTML에서 다시 시작합니다.",
    "code": "const title = document.querySelector('h1')\n// 이 아래에 제목을 바꾸는 코드를 작성하세요",
    "solution": "const title = document.querySelector('h1')\ntitle.textContent = '이번 주 영화'",
    "hint": "title의 textContent에 새 문자열을 대입하세요.",
    "markup": "<h1>오늘의 영화</h1><button>추천</button><ul></ul>"
  },
  {
    "title": "실습 2   클릭할 때만 바꿔 봅시다",
    "note": "실행한 뒤 결과 창의 추천 버튼을 눌렀을 때 제목이 “별빛”으로 바뀌게 하세요.",
    "code": "const btn = document.querySelector('button')\nbtn.addEventListener('click', () => {\n  // 여기서 제목을 변경하세요\n})",
    "solution": "const btn = document.querySelector('button')\nbtn.addEventListener('click', () => {\n  document.querySelector('h1').textContent = '별빛'\n})",
    "hint": "제목을 바꾸는 문장이 콜백 밖에 있으면 클릭 전에 실행됩니다.",
    "markup": "<h1>오늘의 영화</h1><button>추천</button><ul></ul>"
  },
  {
    "title": "실습 3   배열에서 영화 목록 만들기",
    "note": "세 편의 영화가 각각 다른 목록 항목으로 나타나도록 forEach 안을 완성하세요.",
    "code": "const movies = ['별빛', '파도', '소풍']\nconst list = document.querySelector('ul')\nmovies.forEach(name => {\n  // li를 만들고 제목을 넣은 뒤 목록에 붙이세요\n})",
    "solution": "const movies = ['별빛', '파도', '소풍']\nconst list = document.querySelector('ul')\nmovies.forEach(name => {\n  const item = document.createElement('li')\n  item.textContent = name\n  list.append(item)\n})",
    "hint": "createElement → textContent → append 순서로 작성하세요.",
    "markup": "<h1>오늘의 영화</h1><button>추천</button><ul></ul>"
  }
]