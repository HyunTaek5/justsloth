(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,58347,e=>{"use strict";var r=e.i(57727),o=e.i(84364),t=e.i(22013),i=e.i(71645);e.i(79467);var s=e.i(80672),l=e.i(21690),n=e.i(67449),a=e.i(63581),c=e.i(42678),p=e.i(59675),d=e.i(32832);let h=(0,t.f)("section",{target:"emkglym0"})("margin:0 auto;width:100%;max-width:900px;padding:2rem;@media screen and (max-width:1024px){padding:1.5rem 1rem;}"),u=(0,t.f)("span",{target:"emkglym1"})("position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;"),m=(0,t.f)("div",{target:"emkglym2"})("display:flex;flex-wrap:wrap;gap:8px;"),g=(0,t.f)("button",{target:"emkglym3"})(({theme:e})=>o.m`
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
  `),R=(0,t.f)("div",{target:"emkglym4"})("display:flex;flex-direction:column;align-items:flex-start;gap:8px;"),f=(0,t.f)("button",{target:"emkglym5"})(({theme:e})=>o.m`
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
  `);e.s(["PostsClient",0,function({posts:e}){let{t:o}=(0,p.G)(),[t,x]=(0,i.useState)(""),[b,A]=(0,i.useState)(null),C=(0,i.useMemo)(()=>{let r=new Map;return e.forEach(e=>e.tags.forEach(e=>r.set(e,(r.get(e)??0)+1))),[...r.entries()].sort((e,r)=>r[1]-e[1]||e[0].localeCompare(r[0],"ko"))},[e]),y=(0,i.useMemo)(()=>{let r=t.trim().toLocaleUpperCase();return e.filter(e=>(!b||e.tags.includes(b))&&(!r||e.name.toLocaleUpperCase().includes(r)))},[e,t,b]),w=(0,i.useMemo)(()=>{let e={};return y.forEach(r=>{(e[(0,d.n)(r.date)[0]]??=[]).push(r)}),Object.entries(e).sort(([e],[r])=>Number(r)-Number(e))},[y]),N=t.trim().length>0||null!==b;return(0,r.s)(s.Container,{children:(0,r.j)(h,{children:[(0,r.s)(u,{as:"h1",children:o.posts.title}),(0,r.s)(a.SearchInput,{value:t,onChange:x,size:"large",placeholder:o.posts.search,clearLabel:o.search.clear}),(0,r.s)(l.Spacer,{y:1}),(0,r.j)(m,{role:"group","aria-label":o.posts.filterByTag,children:[(0,r.j)(g,{type:"button","aria-pressed":null===b,onClick:()=>A(null),children:[o.posts.all," ",(0,r.s)("span",{children:e.length})]}),C.map(([e,o])=>(0,r.j)(g,{type:"button","aria-pressed":b===e,onClick:()=>A(b===e?null:e),children:["#",e," ",(0,r.s)("span",{children:o})]},e))]}),(0,r.s)(l.Spacer,{y:2}),(0,r.s)(u,{role:"status",children:N?o.posts.count(y.length):""}),0===y.length?(0,r.j)(R,{children:[(0,r.s)(n.Text,{size:20,weight:600,children:o.posts.emptyTitle}),(0,r.s)(n.Text,{size:16,children:o.posts.emptyHint}),(0,r.s)(l.Spacer,{y:1}),(0,r.s)(f,{type:"button",onClick:function(){x(""),A(null)},children:o.posts.reset})]}):w.map(([e,t])=>(0,r.j)(s.Container,{children:[(0,r.s)(c.f,{title:e,list:t.map(e=>({...e,date:(0,p.C)(e.date,o.intl,{month:"long",day:"numeric"})})),underline:!0}),(0,r.s)(l.Spacer,{y:2})]},e))]})})}])},42678,e=>{"use strict";var r=e.i(57727);e.i(79467);var o=e.i(80672),t=e.i(21690),i=e.i(67449),s=e.i(22016),l=e.i(84364),n=e.i(22013);let a=(0,n.f)("header",{target:"e1f7qthx0"})(({theme:e,underline:r})=>l.m`
    ${r&&l.m`
      border-bottom: 1px solid ${e.colors.PRIMARY.ACCENT_4};
    `}
  `),c=(0,n.f)("div",{target:"e1f7qthx1"})(),p=(0,n.f)("a",{target:"e1f7qthx2"})("display:flex;justify-content:space-between;align-items:center;border:none !important;border-radius:6px;padding:0.625rem 1.5rem;margin:0 -1.5rem;gap:1rem;@media screen and (max-width:1024px){padding:0.625rem 1rem;margin:0 -1rem;}",({theme:e})=>l.m`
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
      min-width: 0;
      overflow-wrap: anywhere;
    }

    & > span:last-of-type {
      /* 날짜는 언어마다 길이가 다르므로 폭을 고정하지 않고, 줄어드는 쪽은 제목으로 둔다. */
      flex-shrink: 0;
      white-space: nowrap;
    }
  `);e.s(["f",0,e=>{let{title:l,list:n,underline:d=!1,headingLevel:h="h2"}=e;return(0,r.j)(o.Container,{children:[(0,r.s)(a,{underline:d,children:(0,r.s)(i.Text,{as:h,size:32,weight:800,children:l})}),(0,r.s)(t.Spacer,{y:1}),(0,r.s)(c,{children:n.map(e=>(0,r.j)(p,{as:s.default,href:e.slug,children:[(0,r.s)(i.Text,{as:"span",size:16,weight:600,children:e.name}),(0,r.s)(i.Text,{as:"span",size:14,weight:300,children:e.date})]},e.slug))})]})}],42678)}]);