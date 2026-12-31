(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,22569,e=>{"use strict";var t=e.i(57727),i=e.i(84364),r=e.i(22013),o=e.i(22016);e.i(79467);var n=e.i(76150),a=e.i(80672),s=e.i(67449),l=e.i(42678),d=e.i(59675);let m=(0,i.q)("0%{transform:rotateZ(0);}50%{transform:rotateZ(30deg);}100%{transform:rotateZ(0deg);}"),h=(0,r.f)("div",{target:"e1m4797z0"})("margin-left:auto;margin-right:auto;max-width:900px;padding:2rem;"),c=(0,r.f)("header",{target:"e1m4797z1"})("padding:2rem 0;"),g=(0,r.f)("div",{target:"e1m4797z2"})("margin-bottom:1.5rem;max-width:550px;& > span:first-of-type{position:relative;&::after{position:absolute;right:-4rem;top:-0.5rem;content:'✋' / '';display:block;animation:",m," 1s ease-in-out 3;}}"),p=(0,r.f)("div",{target:"e1m4797z3"})("max-width:900px;margin-bottom:2rem;"),f=(0,r.f)("section",{target:"e1m4797z4"})("width:100%;margin-left:auto;margin-right:auto;max-width:900px;padding:2rem;"),u=(0,r.f)(o.default,{target:"e1m4797z5"})("&&{display:inline-flex;align-items:center;height:48px;padding:0 24px;border-radius:5px;font-size:1rem;font-weight:800;text-decoration:none;transition:background 0.15s ease,color 0.15s ease;",({theme:e})=>(0,i.m)("color:",n.Colors.PRIMARY.FOREGROUND,";background:",e.colors.CYAN.DEFAULT,";border:1px solid ",e.colors.CYAN.DEFAULT,";&:hover{color:",e.colors.PRIMARY.FOREGROUND,";background:",e.colors.PRIMARY.BACKGROUND,";}&:focus-visible{outline:2px solid ",e.colors.PRIMARY.FOREGROUND,";outline-offset:2px;}"),"}");e.s(["HomeClient",0,function({posts:e}){let{t:i}=(0,d.G)();return(0,t.j)(a.Container,{children:[(0,t.s)(c,{children:(0,t.j)(h,{children:[(0,t.j)(g,{children:[(0,t.s)(s.Text,{as:"span",size:48,weight:800,children:i.home.greeting}),(0,t.s)(s.Text,{as:"h1",size:48,weight:800,lineHeight:56,children:i.home.name})]}),(0,t.s)(p,{children:(0,t.j)(s.Text,{as:"p",size:20,weight:400,lineHeight:40,children:[i.home.bio.before,(0,t.s)("strong",{children:i.home.bio.role}),i.home.bio.after]})}),(0,t.s)(u,{href:"/posts",children:i.home.cta})]})}),(0,t.s)(f,{children:(0,t.s)(l.f,{title:i.home.recent,list:e.map(e=>({name:e.name,slug:e.slug,date:(0,d.C)(e.date,i.intl,{year:"numeric",month:"numeric",day:"numeric"})}))})})]})}])},42678,e=>{"use strict";var t=e.i(57727);e.i(79467);var i=e.i(80672),r=e.i(21690),o=e.i(67449),n=e.i(22016),a=e.i(84364),s=e.i(22013);let l=(0,s.f)("header",{target:"e1f7qthx0"})(({theme:e,underline:t})=>a.m`
    ${t&&a.m`
      border-bottom: 1px solid ${e.colors.PRIMARY.ACCENT_4};
    `}
  `),d=(0,s.f)("div",{target:"e1f7qthx1"})(),m=(0,s.f)("a",{target:"e1f7qthx2"})("display:flex;justify-content:space-between;align-items:center;border:none !important;border-radius:6px;padding:0.625rem 1.5rem;margin:0 -1.5rem;gap:1rem;@media screen and (max-width:1024px){padding:0.625rem 1rem;margin:0 -1rem;}",({theme:e})=>a.m`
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
  `);e.s(["f",0,e=>{let{title:a,list:s,underline:h=!1,headingLevel:c="h2"}=e;return(0,t.j)(i.Container,{children:[(0,t.s)(l,{underline:h,children:(0,t.s)(o.Text,{as:c,size:32,weight:800,children:a})}),(0,t.s)(r.Spacer,{y:1}),(0,t.s)(d,{children:s.map(e=>(0,t.j)(m,{as:n.default,href:e.slug,children:[(0,t.s)(o.Text,{as:"span",size:16,weight:600,children:e.name}),(0,t.s)(o.Text,{as:"span",size:14,weight:300,children:e.date})]},e.slug))})]})}],42678)}]);