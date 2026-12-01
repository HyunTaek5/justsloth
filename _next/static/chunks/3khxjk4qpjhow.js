(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,22569,e=>{"use strict";var t=e.i(57727),i=e.i(84364),r=e.i(22013),o=e.i(22016);e.i(79467);var a=e.i(76150),n=e.i(80672),s=e.i(67449),d=e.i(42678),l=e.i(32832);let c=(0,i.q)("0%{transform:rotateZ(0);}50%{transform:rotateZ(30deg);}100%{transform:rotateZ(0deg);}"),m=(0,r.f)("div",{target:"e11dvre90"})("margin-left:auto;margin-right:auto;max-width:900px;padding:2rem;"),h=(0,r.f)("header",{target:"e11dvre91"})("padding:2rem 0;"),g=(0,r.f)("div",{target:"e11dvre92"})("margin-bottom:1.5rem;max-width:550px;& > span:first-of-type{position:relative;&::after{position:absolute;right:-4rem;top:-0.5rem;content:'✋' / '';display:block;animation:",c," 1s ease-in-out 3;}}"),p=(0,r.f)("div",{target:"e11dvre93"})("max-width:550px;margin-bottom:2rem;"),f=(0,r.f)("section",{target:"e11dvre94"})("width:100%;margin-left:auto;margin-right:auto;max-width:900px;padding:2rem;"),u=(0,r.f)(o.default,{target:"e11dvre95"})("&&{display:inline-flex;align-items:center;height:48px;padding:0 24px;border-radius:5px;font-size:1rem;font-weight:800;text-decoration:none;transition:background 0.15s ease,color 0.15s ease;",({theme:e})=>(0,i.m)("color:",a.Colors.PRIMARY.FOREGROUND,";background:",e.colors.CYAN.DEFAULT,";border:1px solid ",e.colors.CYAN.DEFAULT,";&:hover{color:",e.colors.PRIMARY.FOREGROUND,";background:",e.colors.PRIMARY.BACKGROUND,";}&:focus-visible{outline:2px solid ",e.colors.PRIMARY.FOREGROUND,";outline-offset:2px;}"),"}");e.s(["HomeClient",0,function({posts:e}){return(0,t.j)(n.Container,{children:[(0,t.s)(h,{children:(0,t.j)(m,{children:[(0,t.j)(g,{children:[(0,t.s)(s.Text,{as:"span",size:48,weight:800,children:"어서오세요!"}),(0,t.s)(s.Text,{as:"h1",size:48,weight:800,lineHeight:56,children:"저는 오현택입니다."})]}),(0,t.s)(p,{children:(0,t.j)(s.Text,{as:"p",size:20,weight:400,lineHeight:40,children:["대한민국 서울에서 ",(0,t.s)("strong",{children:"소프트웨어 엔지니어"}),"로 일하고 있어요. 한 분야에 국한되지 않고, 다양한 도메인을 접해보는 것에 즐거움을 느낍니다. 공부하면서, 또는 이슈 대응하면서 알게된 점 위주로 블로그에 글을 작성하고 있어요. 최근에는 Go 언어 생태계에 관심이 많아, 많은 시간을 투자하고 있어요."]})}),(0,t.s)(u,{href:"/posts",children:"블로그 글 보러갈까요?"})]})}),(0,t.s)(f,{children:(0,t.s)(d.f,{title:"최근 글",list:e.map(e=>({name:e.name,slug:e.slug,date:function(e){let[t,i,r]=(0,l.n)(e);return`${t}. ${Number(i)}. ${Number(r)}.`}(e.date)}))})})]})}])},42678,e=>{"use strict";var t=e.i(57727);e.i(79467);var i=e.i(80672),r=e.i(21690),o=e.i(67449),a=e.i(22016),n=e.i(84364),s=e.i(22013);let d=(0,s.f)("header",{target:"e9i67th0"})(({theme:e,underline:t})=>n.m`
    ${t&&n.m`
      border-bottom: 1px solid ${e.colors.PRIMARY.ACCENT_4};
    `}
  `),l=(0,s.f)("div",{target:"e9i67th1"})(),c=(0,s.f)("a",{target:"e9i67th2"})("display:flex;justify-content:space-between;align-items:center;border:none !important;border-radius:6px;padding:0.625rem 1.5rem;margin:0 -1.5rem;gap:1rem;@media screen and (max-width:1024px){padding:0.625rem 1rem;margin:0 -1rem;}",({theme:e})=>n.m`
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
  `);e.s(["f",0,e=>{let{title:n,list:s,underline:m=!1,headingLevel:h="h2"}=e;return(0,t.j)(i.Container,{children:[(0,t.s)(d,{underline:m,children:(0,t.s)(o.Text,{as:h,size:32,weight:800,children:n})}),(0,t.s)(r.Spacer,{y:1}),(0,t.s)(l,{children:s.map(e=>(0,t.j)(c,{as:a.default,href:e.slug,children:[(0,t.s)(o.Text,{as:"span",size:16,weight:600,children:e.name}),(0,t.s)(o.Text,{as:"span",size:14,weight:300,children:e.date})]},e.slug))})]})}],42678)}]);