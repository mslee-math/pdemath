/*
 * 2027 워크숍 페이지 내용. 이 파일만 고치면 페이지가 바뀝니다.
 * - 아직 안 정해진 항목은 빈 배열 [] 로 두면 "To be announced"로 표시됩니다.
 * - 초록(abstract)에는 $...$ 로 LaTeX 수식을 쓸 수 있습니다. 줄바꿈은 <br><br>.
 * - 문자열 안에 작은따옴표(')가 들어가면 \' 로 쓰거나 백틱(`)으로 감싸세요.
 */
window.WORKSHOP = {
  year: 2027,
  seriesName: 'Winter Workshop on PDE and Applied Mathematics',
  shortName: 'PDEMATH 2027',
  pageTitle: '2027 Winter Workshop on PDE and Applied Mathematics',

  heroSubtitle: 'Winter Workshop 2027',
  heroTitle: 'PDE and Applied Mathematics',
  heroDescription: 'Details for the 2027 workshop will be announced soon.',
  dates: 'Dates TBA',
  location: 'Venue TBA',

  overview: 'The 2027 Winter Workshop on PDE and Applied Mathematics continues the <a href="../2026/" style="color:var(--color-accent);">2026 workshop</a>. More details will be announced soon.',

  // 예: { day: 'Dec 31', year: '2026', title: 'Registration Deadline', text: 'Last day to register for the workshop' },
  importantDates: [],

  // 예:
  // { nameKo: '홍길동 교수님', nameEn: 'Gildong Hong', affiliation: 'OO대학교 수학과',
  //   title: 'Talk title', abstract: 'Abstract with math like $L^2$ ...' },
  speakers: [],

  programNote: '',
  programBook: null, // 예: 'program.pdf' (파일을 2027 폴더에 올린 뒤)

  // 예:
  // { heading: 'Day 1 - January 11 (Mon)', blocks: [
  //     { time: '12:50 - 13:00', event: 'Opening Remarks' },       // 좌장 없는 줄
  //     { chair: 'Chair Name', items: [                             // 같은 좌장 세션
  //         { time: '13:00 - 14:15', speaker: 'Name', affiliation: 'Univ', title: 'Talk', tag: 'Topic' },
  //     ] },
  //     { time: '18:00 -', event: 'Dinner' },
  // ] },
  program: [],

  photos: [], // 예: { src: 'photo/group1.jpeg', caption: 'Group Photo 1' }

  venue: { nameKo: '', nameEn: '', details: [], mapUrl: '' },

  // 아래 조직위원/연락처는 2026 페이지에서 그대로 가져온 것입니다. 2027에 맞게 수정하세요.
  organizers: [
    { nameKo: '최준호', nameEn: 'Junho Choi', affiliation: 'KAIST' },
    { nameKo: '설윤창', nameEn: 'Yunchang Seol', affiliation: '전남대학교<br>Chonnam National University' },
    { nameKo: '이명수', nameEn: 'Myungsu Lee', affiliation: '서울대학교<br>Seoul National University' },
    { nameKo: '최재성', nameEn: 'Jaesung Choi', affiliation: 'KIAS' },
  ],
  contacts: [
    { name: '이명수', email: 'msl3573@snu.ac.kr' },
    { name: '최준호', email: 'junho_choi@kaist.ac.kr' },
    { name: '설윤창', email: 'ycseol@jnu.ac.kr' },
    { name: '최재성', email: 'joseph9463@kias.re.kr' },
  ],

  logos: [],        // 예: { src: '../2026/kias.png', alt: 'KIAS' }
  sponsorText: '',  // 예: 'OO대학교 수학과 · 수학연구소'
};
