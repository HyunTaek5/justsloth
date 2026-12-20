(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,22569,e=>{"use strict";var i=e.i(57727),t=e.i(84364),r=e.i(22013),o=e.i(22016);e.i(79467);var a=e.i(76150),n=e.i(80672),s=e.i(67449),l=e.i(42678),d=e.i(59675);let m=(0,t.q)("0%{transform:rotateZ(0);}50%{transform:rotateZ(30deg);}100%{transform:rotateZ(0deg);}"),c=(0,r.f)("div",{target:"e1m4797z0"})("margin-left:auto;margin-right:auto;max-width:900px;padding:2rem;"),h=(0,r.f)("header",{target:"e1m4797z1"})("padding:2rem 0;"),g=(0,r.f)("div",{target:"e1m4797z2"})("margin-bottom:1.5rem;max-width:550px;& > span:first-of-type{position:relative;&::after{position:absolute;right:-4rem;top:-0.5rem;content:'✋' / '';display:block;animation:",m," 1s ease-in-out 3;}}"),p=(0,r.f)("div",{target:"e1m4797z3"})("max-width:900px;margin-bottom:2rem;"),f=(0,r.f)("section",{target:"e1m4797z4"})("width:100%;margin-left:auto;margin-right:auto;max-width:900px;padding:2rem;"),u=(0,r.f)(o.default,{target:"e1m4797z5"})("&&{display:inline-flex;align-items:center;height:48px;padding:0 24px;border-radius:5px;font-size:1rem;font-weight:800;text-decoration:none;transition:background 0.15s ease,color 0.15s ease;",({theme:e})=>(0,t.m)("color:",a.Colors.PRIMARY.FOREGROUND,";background:",e.colors.CYAN.DEFAULT,";border:1px solid ",e.colors.CYAN.DEFAULT,";&:hover{color:",e.colors.PRIMARY.FOREGROUND,";background:",e.colors.PRIMARY.BACKGROUND,";}&:focus-visible{outline:2px solid ",e.colors.PRIMARY.FOREGROUND,";outline-offset:2px;}"),"}");e.s(["HomeClient",0,function({posts:e}){let{t}=(0,d.G)();return(0,i.j)(n.Container,{children:[(0,i.s)(h,{children:(0,i.j)(c,{children:[(0,i.j)(g,{children:[(0,i.s)(s.Text,{as:"span",size:48,weight:800,children:t.home.greeting}),(0,i.s)(s.Text,{as:"h1",size:48,weight:800,lineHeight:56,children:t.home.name})]}),(0,i.s)(p,{children:(0,i.j)(s.Text,{as:"p",size:20,weight:400,lineHeight:40,children:[t.home.bio.before,(0,i.s)("strong",{children:t.home.bio.role}),t.home.bio.after]})}),(0,i.s)(u,{href:"/posts",children:t.home.cta})]})}),(0,i.s)(f,{children:(0,i.s)(l.f,{title:t.home.recent,list:e.map(e=>({name:e.name,slug:e.slug,date:(0,d.C)(e.date,t.intl,{year:"numeric",month:"numeric",day:"numeric"})}))})})]})}])},42678,e=>{"use strict";var i=e.i(57727);e.i(79467);var t=e.i(80672),r=e.i(21690),o=e.i(67449),a=e.i(22016),n=e.i(84364),s=e.i(22013);let l=(0,s.f)("header",{target:"e9i67th0"})(({theme:e,underline:i})=>n.m`
    ${i&&n.m`
      border-bottom: 1px solid ${e.colors.PRIMARY.ACCENT_4};
    `}
  `),d=(0,s.f)("div",{target:"e9i67th1"})(),m=(0,s.f)("a",{target:"e9i67th2"})("display:flex;justify-content:space-between;align-items:center;border:none !important;border-radius:6px;padding:0.625rem 1.5rem;margin:0 -1.5rem;gap:1rem;@media screen and (max-width:1024px){padding:0.625rem 1rem;margin:0 -1rem;}",({theme:e})=>n.m`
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
  `);e.s(["f",0,e=>{let{title:n,list:s,underline:c=!1,headingLevel:h="h2"}=e;return(0,i.j)(t.Container,{children:[(0,i.s)(l,{underline:c,children:(0,i.s)(o.Text,{as:h,size:32,weight:800,children:n})}),(0,i.s)(r.Spacer,{y:1}),(0,i.s)(d,{children:s.map(e=>(0,i.j)(m,{as:a.default,href:e.slug,children:[(0,i.s)(o.Text,{as:"span",size:16,weight:600,children:e.name}),(0,i.s)(o.Text,{as:"span",size:14,weight:300,children:e.date})]},e.slug))})]})}],42678)}]);