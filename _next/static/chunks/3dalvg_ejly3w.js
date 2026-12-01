(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,58347,e=>{"use strict";var r=e.i(57727),o=e.i(84364),i=e.i(22013),t=e.i(71645);e.i(79467);var s=e.i(80672),n=e.i(21690),l=e.i(67449),a=e.i(63581),c=e.i(42678);let d=(0,i.f)("section",{target:"e1ov7ocg0"})("margin:0 auto;width:100%;max-width:900px;padding:2rem;@media screen and (max-width:1024px){padding:1.5rem 1rem;}"),p=(0,i.f)("span",{target:"e1ov7ocg1"})("position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;"),h=(0,i.f)("div",{target:"e1ov7ocg2"})("display:flex;flex-wrap:wrap;gap:8px;"),u=(0,i.f)("button",{target:"e1ov7ocg3"})(({theme:e})=>o.m`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 32px;
    padding: 0 12px;
    border-radius: 16px;
    border: 1px solid ${e.colors.PRIMARY.ACCENT_2};
    background: ${e.colors.PRIMARY.BACKGROUND};
    color: ${e.colors.PRIMARY.ACCENT_6};
    font: inherit;
    font-size: 14px;
    cursor: pointer;
    transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;

    & > span {
      color: ${e.colors.PRIMARY.ACCENT_5};
      font-size: 12px;
    }

    &:hover {
      border-color: ${e.colors.PRIMARY.FOREGROUND};
      color: ${e.colors.PRIMARY.FOREGROUND};
    }

    &[aria-pressed='true'] {
      border-color: ${e.colors.PRIMARY.FOREGROUND};
      background: ${e.colors.PRIMARY.FOREGROUND};
      color: ${e.colors.PRIMARY.BACKGROUND};
      font-weight: 600;

      & > span {
        color: inherit;
      }
    }

    &:focus-visible {
      outline: 2px solid ${e.colors.CYAN.DEFAULT};
      outline-offset: 2px;
    }
  `),g=(0,i.f)("div",{target:"e1ov7ocg4"})("display:flex;flex-direction:column;align-items:flex-start;gap:8px;"),R=(0,i.f)("button",{target:"e1ov7ocg5"})(({theme:e})=>o.m`
    min-height: 40px;
    padding: 0 16px;
    border-radius: 5px;
    border: 1px solid ${e.colors.PRIMARY.FOREGROUND};
    background: ${e.colors.PRIMARY.FOREGROUND};
    color: ${e.colors.PRIMARY.BACKGROUND};
    font: inherit;
    font-weight: 600;
    cursor: pointer;

    &:hover {
      background: ${e.colors.PRIMARY.BACKGROUND};
      color: ${e.colors.PRIMARY.FOREGROUND};
    }

    &:focus-visible {
      outline: 2px solid ${e.colors.CYAN.DEFAULT};
      outline-offset: 2px;
    }
  `);e.s(["PostsClient",0,function({posts:e}){let[o,i]=(0,t.useState)(""),[m,f]=(0,t.useState)(null),x=(0,t.useMemo)(()=>{let r=new Map;return e.forEach(e=>e.tags.forEach(e=>r.set(e,(r.get(e)??0)+1))),[...r.entries()].sort((e,r)=>r[1]-e[1]||e[0].localeCompare(r[0]))},[e]),A=(0,t.useMemo)(()=>{let r=o.trim().toLocaleUpperCase();return e.filter(e=>(!m||e.tags.includes(m))&&(!r||e.name.toLocaleUpperCase().includes(r)))},[e,o,m]),b=(0,t.useMemo)(()=>{let e={};return A.forEach(r=>{(e[r.year]??=[]).push(r)}),Object.entries(e).sort(([e],[r])=>Number(r)-Number(e))},[A]),C=o.trim().length>0||null!==m;return(0,r.s)(s.Container,{children:(0,r.j)(d,{children:[(0,r.s)(p,{as:"h1",children:"글 목록"}),(0,r.s)(a.SearchInput,{value:o,onChange:i,size:"large",placeholder:"검색할 텍스트를 입력하세요."}),(0,r.s)(n.Spacer,{y:1}),(0,r.j)(h,{role:"group","aria-label":"태그로 거르기",children:[(0,r.j)(u,{type:"button","aria-pressed":null===m,onClick:()=>f(null),children:["전체 ",(0,r.s)("span",{children:e.length})]}),x.map(([e,o])=>(0,r.j)(u,{type:"button","aria-pressed":m===e,onClick:()=>f(m===e?null:e),children:["#",e," ",(0,r.s)("span",{children:o})]},e))]}),(0,r.s)(n.Spacer,{y:2}),(0,r.s)(p,{role:"status",children:C?`${A.length}개의 글이 있어요.`:""}),0===A.length?(0,r.j)(g,{children:[(0,r.s)(l.Text,{size:20,weight:600,children:"검색된 결과가 없어요 :("}),(0,r.s)(l.Text,{size:16,children:"다른 검색어나 태그로 찾아보시겠어요?"}),(0,r.s)(n.Spacer,{y:1}),(0,r.s)(R,{type:"button",onClick:function(){i(""),f(null)},children:"검색 조건 지우기"})]}):b.map(([e,o])=>(0,r.j)(s.Container,{children:[(0,r.s)(c.f,{title:e,list:o,underline:!0}),(0,r.s)(n.Spacer,{y:2})]},e))]})})}])},42678,e=>{"use strict";var r=e.i(57727);e.i(79467);var o=e.i(80672),i=e.i(21690),t=e.i(67449),s=e.i(22016),n=e.i(84364),l=e.i(22013);let a=(0,l.f)("header",{target:"e9i67th0"})(({theme:e,underline:r})=>n.m`
    ${r&&n.m`
      border-bottom: 1px solid ${e.colors.PRIMARY.ACCENT_4};
    `}
  `),c=(0,l.f)("div",{target:"e9i67th1"})(),d=(0,l.f)("a",{target:"e9i67th2"})("display:flex;justify-content:space-between;align-items:center;border:none !important;border-radius:6px;padding:0.625rem 1.5rem;margin:0 -1.5rem;gap:1rem;@media screen and (max-width:1024px){padding:0.625rem 1rem;margin:0 -1rem;}",({theme:e})=>n.m`
    color: ${e.colors.PRIMARY.ACCENT_6} !important;

    &:hover {
      background: ${e.colors.PRIMARY.ACCENT_2} !important;
      color: ${e.colors.PRIMARY.FOREGROUND} !important;
    }

    &:focus-visible {
      outline: 2px solid ${e.colors.CYAN.DEFAULT};
      outline-offset: -2px;
    }

    & > span:first-of-type {
      max-width: 85%;
    }

    & > span:last-of-type {
      max-width: 15%;
      white-space: nowrap;
    }
  `);e.s(["f",0,e=>{let{title:n,list:l,underline:p=!1,headingLevel:h="h2"}=e;return(0,r.j)(o.Container,{children:[(0,r.s)(a,{underline:p,children:(0,r.s)(t.Text,{as:h,size:32,weight:800,children:n})}),(0,r.s)(i.Spacer,{y:1}),(0,r.s)(c,{children:l.map(e=>(0,r.j)(d,{as:s.default,href:e.slug,children:[(0,r.s)(t.Text,{as:"span",size:16,weight:600,children:e.name}),(0,r.s)(t.Text,{as:"span",size:14,weight:300,children:e.date})]},e.slug))})]})}],42678)}]);