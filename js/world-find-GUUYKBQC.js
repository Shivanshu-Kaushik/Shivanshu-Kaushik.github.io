import{a as L,d as O,e as Wt,g as Xt}from"./chunk-C6XNMXLC.js";import"./chunk-WOT6VMZA.js";var g="#FF9CC2",z="#00B069",s="#022F26",p="#FFFFFF",U="#F47FAC",P="#007A4A",mt="#006C50",_="#BFE9D5",Ot=[24,70],Zt=[78,37],Dt=[78,-37],ae=80,n=(b,o,x=0)=>[Ot[0]+b*Zt[0]+o*Dt[0],Ot[1]+b*Zt[1]+o*Dt[1]+x*ae],v=(b,o)=>`<path d="M${b.map(x=>x.map(m=>m.toFixed(1)).join(" ")).join("L")}Z" fill="${o}"/>`;function Vt(b,o=U){let x=o?v([n(1,0,1),n(1,1,1),[200,156],[124,197]],o):"";if(!b)x+=v([n(0,0),n(0,1),n(1,1),n(1,0)],p)+v([n(0,0),n(1,0),n(1,0,1),n(0,0,1)],z)+v([n(1,0),n(1,1),n(1,1,1),n(1,0,1)],s);else{let m=n(.7,0),l=[88,120],f=[104,132],w=[112,121],M=n(1,.36),k=[101,103];x+=v([n(0,0),n(0,1),n(1,1),M,[113,107],k,[90,101],m],p)+v([n(0,0),m,[84,112],l,[94,136],f,n(1,0,1),n(0,0,1)],z)+v([M,n(1,1),n(1,1,1),n(1,0,1),f,[108,128],w,[121,113]],s)+v([m,[90,101],k,[96,118],l,[84,112]],P)+v([k,[113,107],M,[121,113],w,[105,116]],"#0A5442")+v([k,[105,116],w,[108,128],f,[94,136],l,[96,118]],s)+`<path d="M84 112L74 118M94 136L88 146M121 113L133 118" stroke="${s}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`}x+=v([n(0,.41),n(0,.59),n(1,.59),n(1,.41)],g)+v([n(1,.41),n(1,.59),n(1,.59,.3),n(1,.41,.3)],P)+v([n(.14,0,.44),n(.6,0,.44),n(.6,0,.82),n(.14,0,.82)],p);for(let[m,l]of[[.54,.52],[.63,.44],[.72,.34]]){let f=n(.21,0,m),w=n(l,0,m);x+=`<path d="M${f}L${w}" stroke="${s}" stroke-width="3"/>`}return x}function ne(b,o=U){let x=o?`<path d="M54 22H168V190H54Z" fill="${o}"/>`:"",m="M42 12H132L156 36V180";for(let l=0;l<12;l++)m+=`L${156-9.5*(l+.5)} 173L${156-9.5*(l+1)} 180`;return x+=`<path d="${m}Z" fill="${p}"/><path d="M132 12V36H156Z" fill="${z}"/><path d="M54 26H96V38H54Z" fill="${s}"/><path d="M54 46H82M54 158H92" stroke="${z}" stroke-width="4"/><path d="M54 66H88M120 66H144M54 82H80M120 82H144M54 98H92M120 98H144" stroke="${s}" stroke-width="5"/><path d="M54 113H144" stroke="${s}" stroke-width="2"/>`,x+`<text x="144" y="144" text-anchor="end" style="font:800 27px 'Anek Latin';font-stretch:90%;letter-spacing:-.4px" fill="${s}">\u20B912,${b?5:0}00</text>`}var rt="M88 58C76 50 62 66 55 92C49 114 47 136 52 146C56 152 70 146 84 141C91 138 92 130 92 118V74C92 66 91 61 88 58ZM112 58C124 50 138 66 145 92C151 114 153 136 148 146C144 152 130 146 118 143C112 140 114 128 109 118C107 110 108 98 108 86V74C108 66 109 61 112 58Z",Yt="M120 104C128 98 140 102 144 110C152 114 154 126 150 134C150 146 138 150 130 146C120 148 112 140 114 130C108 122 112 108 120 104Z";function _t(b,o=2.6){let x='<path d="M97 50C84 44 68 42 50 50M103 50C116 44 132 42 150 50" stroke-width="5"/>';for(let m=0;m<b;m++){let l=62+m*84/b,f=30+Math.min(m,3)*5.5;x+=`<path d="M95 ${l}C${95-f*.5} ${l-9} ${95-f} ${l-2} ${92-f} ${l+15}M105 ${l}C${105+f*.5} ${l-9} ${105+f} ${l-2} ${108+f} ${l+15}" stroke-width="${o}"/>`}return`<g fill="none" stroke="${_}" stroke-linecap="round">${x}<path d="M100 40V162" stroke-width="7" stroke-linecap="butt" stroke-dasharray="7 3.4"/></g>`}var oe=0;function se(b,o=U){let x="c"+oe++;return(o?`<rect x="38" y="22" width="140" height="168" rx="9" fill="${o}"/>`:"")+`<rect x="26" y="12" width="140" height="168" rx="9" fill="${s}"/><g transform="translate(-4 -2)"><path d="${rt}" fill="${z}"/>`+(b?`<clipPath id="${x}"><path d="${rt}"/></clipPath><path clip-path="url(#${x})" d="${Yt}" fill="${p}"/>`:"")+_t(6)+"</g>"}var Gt=(b,o="")=>`<svg class="${o}" viewBox="0 0 200 200" aria-hidden="true">${b}</svg>`,Nt={p:Vt,s:ne,f:se},Z={s:{id:"invoice",tag:"\u20B9500 over the agreed price",open:"Open AI Invoice Auditor",wrong:"Invoice for \u20B912,500",right:"Invoice for \u20B912,000",ground:p},f:{id:"xray",tag:"A cloudy patch on one lung",open:"Open Pneumonia Detection",wrong:"Chest X-ray with a pale patch",right:"Chest X-ray",ground:s},p:{id:"belt",tag:"A crushed corner",open:"Open Conveyor Belt Inspection",wrong:"Parcel with a crushed corner",right:"Parcel",ground:g}},re=`<svg viewBox="0 0 54 34" aria-hidden="true"><circle class="la" cx="17" cy="17" r="17"/><circle cx="37" cy="17" r="17" fill="${z}"/><path d="M27 3.3A17 17 0 0 1 27 30.7A17 17 0 0 1 27 3.3Z" fill="${s}"/></svg>`,le=`
.scroller{background:${p};color:${s};font:500 20px/1.42 'Anek Latin',sans-serif}
h1,h2,h3.big{font-weight:800;font-stretch:125%;letter-spacing:-.03em;line-height:.98}
a{color:${P};text-underline-offset:3px}
:focus-visible{outline:3px solid ${s};outline-offset:3px}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:4px 24px 0;border:0;border-radius:99px;background:${s};color:${p};font-weight:700;font-size:18px;text-decoration:none;white-space:nowrap;transition:transform .3s cubic-bezier(.3,1.7,.5,1),background .2s}
.btn:hover{transform:translateY(-3px)}.btn:active{transform:scale(.96)}
.btn.lt{background:${p};color:${s}}
.bar{position:sticky;top:0;z-index:20;height:68px;margin-bottom:-68px;display:flex;align-items:center;gap:clamp(18px,3vw,40px);padding:0 220px 0 clamp(16px,3.3vw,48px);background:var(--bar,${g});transition:background .4s}
.bar svg{width:54px;height:34px;display:block}.la{fill:${p};transition:fill .4s}.bar.onwhite .la{fill:${g}}
.bar button{border:0;background:none;padding:12px 0 9px;font-weight:600;font-size:18px;color:inherit;position:relative}
.bar nav{display:flex;gap:clamp(16px,2.6vw,36px)}
.bar nav button::after{content:'';position:absolute;left:0;right:0;bottom:4px;height:3px;background:${s};transform:scaleX(0);transform-origin:left;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.bar nav button:hover::after,.bar nav button[aria-current]::after{transform:none}
.bar .score{margin-left:auto;display:flex;align-items:center;gap:6px;font-weight:700;white-space:nowrap}
.score i{width:14px;height:14px;border-radius:50%;border:2.5px solid ${s};transition:background .3s,transform .5s cubic-bezier(.3,2.4,.5,1)}
.score i.on{background:${s};transform:scale(1.15)}.score span{margin-left:6px;padding-top:3px}
.menu{display:none}
.hero{min-height:100%;background:${g};display:flex;flex-direction:column;padding-top:84px;overflow:hidden}
.pad{padding-inline:clamp(16px,3.3vw,48px)}
h1{font-size:9.2vw;white-space:nowrap}
.intro{display:flex;justify-content:space-between;gap:24px 48px;margin-top:clamp(10px,1.4vw,20px);min-height:104px}
.intro h2{font-stretch:100%;font-weight:700;letter-spacing:-.01em;font-size:clamp(24px,2.65vw,38px);line-height:1.12}
.intro p{font-size:clamp(18px,1.55vw,22px);margin-top:6px}
.side{display:flex;flex-direction:column;align-items:flex-end;gap:12px;flex:none}
.side p{margin:0;font-weight:600}
.finds{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
.finds .btn{min-height:46px;font-size:17px;padding-inline:18px}
.field{position:relative;flex:1;margin-top:clamp(20px,2.6vw,38px);min-height:330px}
.contact .field{flex:none;margin:0}
.tile{position:absolute;border:0;background:none;padding:0;width:var(--z);height:var(--z);transition:transform .35s cubic-bezier(.3,1.7,.5,1)}
.tile svg{width:100%;height:100%;display:block;overflow:visible;pointer-events:none}
.tile:hover{transform:translateY(-5px)}
.tile.no{animation:no .45s}
@keyframes no{25%{transform:translateX(-7px) rotate(-2deg)}50%{transform:translateX(6px) rotate(2deg)}75%{transform:translateX(-4px)}}
.tile::before{content:'';position:absolute;inset:-13%;border-radius:50%;background:${z};border:5px solid ${s};transform:scale(0);transition:transform .5s cubic-bezier(.3,1.5,.5,1)}
.tile.got{z-index:2}.tile.got::before{transform:none}.tile svg{position:relative}
.tile.big{z-index:5;transform:scale(1.28)!important}
.fine{position:absolute;z-index:6;transform:translate(-50%,-100%);background:${p};padding:9px 14px 5px;border-radius:12px;font-weight:700;font-size:17px;line-height:1.2;white-space:nowrap;pointer-events:none}
.card{position:absolute;z-index:7;width:min(330px,calc(100% - 32px));background:${p};border:5px solid ${s};border-radius:20px;padding:15px 20px 14px;animation:pop .45s cubic-bezier(.3,1.5,.5,1)}
@keyframes pop{from{transform:scale(.6)}}
.card p{font-weight:700;font-size:21px;line-height:1.2}
.card button{border:0;background:none;padding:8px 0 4px;color:${P};font-weight:700;font-size:18px;text-decoration:underline;text-underline-offset:3px;text-align:left}
.wipe{position:absolute;z-index:25;width:20px;height:20px;margin:-10px;border-radius:50%;pointer-events:none}
.where{font-weight:600;font-size:20px}
.invoice{overflow:clip;display:grid;grid-template-columns:minmax(0,43fr) minmax(0,57fr);min-height:100%;background:${p}}
.invoice .l{padding-block:clamp(96px,8vw,120px) 56px;padding-right:clamp(20px,4vw,60px);display:flex;flex-direction:column;justify-content:space-between;gap:36px}
.invoice h2{font-size:clamp(44px,6.1vw,88px);margin-top:10px}
.invoice .what{font-size:clamp(20px,1.7vw,24px);line-height:1.4;margin-top:24px}
.invoice .part{margin-top:16px}
.steps{display:flex;flex-wrap:wrap;gap:6px}.steps li{padding:9px 10px 5px;border:2.5px solid ${s};border-radius:99px;font-weight:700;font-size:17px;line-height:1.1}
.tools{font-size:18px;margin-top:18px}
.invoice .r{background:${g};padding:92px clamp(16px,3.4vw,48px) 0 clamp(16px,5vw,72px)}
.paper{container-type:inline-size;background:${p};box-shadow:clamp(12px,1.7vw,24px) clamp(12px,1.7vw,24px) 0 ${U};height:100%}
.paper>div{padding:clamp(18px,6cqi,40px) clamp(16px,6cqi,40px) clamp(24px,6cqi,44px)}
.tabs{display:flex;justify-content:space-between}.tabs b{padding:11px 16px 7px;line-height:1.1;font-weight:700}
.line{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid ${mt};color:${mt};padding:3.2cqi 0 1.4cqi;font-weight:600;font-size:max(19px,5.3cqi);line-height:1.1}
.line.hot{display:block;padding-bottom:0}.line.hot .over{display:grid;justify-content:end;font-size:26.2cqi;line-height:1.04;letter-spacing:-.035em;margin-top:-1.6cqi}
.line:last-of-type{border:0;padding-top:3.4cqi}
.over{display:inline-grid;isolation:isolate;font-weight:800;font-stretch:112%;font-size:6.8cqi;line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.total .over{font-size:11cqi}
.over span{grid-area:1/1;mix-blend-mode:multiply;transition:color .35s,opacity .35s}
.over .a{color:${g};transform:translateX(calc(var(--off,0)*-1px))}.over .b{color:${z};transform:translateX(calc(var(--off,0)*1px))}
.paper.order .b,.paper.bill .a{opacity:0}.paper.order .a,.paper.bill .b{color:${mt}}
.ctl{display:flex;flex-wrap:wrap;gap:16px 24px;align-items:center;margin-top:5cqi}.ctl p{flex:1 1 210px;font-weight:600;font-size:18px;line-height:1.32}
.seg{display:inline-flex;border:3px solid ${s};border-radius:99px;padding:3px}
.seg button{border:0;border-radius:99px;background:none;min-height:44px;padding:4px 18px 0;font-weight:700;font-size:17px;transition:background .25s,color .25s}
.seg button:hover{background:${g}66}.seg button[aria-pressed=true]{background:${s};color:${p}}
.note{font-size:16px;margin-top:16px}
.two{display:grid;grid-template-columns:1fr 1fr}
.two>section{min-width:0;padding:84px clamp(16px,3.3vw,48px) 48px;display:flex;flex-direction:column}
.two h2{font-size:clamp(38px,4.2vw,60px);margin-top:10px}
.two .txt p{margin-top:16px}.two .tools{font-size:17px}
.two .row{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-top:22px}
.xray{background:${s};color:${p}}.xray .where,.xray .tools{color:${_}}.xray :focus-visible{outline-color:${p}}
.pic{position:relative;width:100%;max-width:600px;margin:0 auto 26px;aspect-ratio:1/1}
.lungs svg{position:absolute;inset:0;width:100%;height:100%}
.lungs .cl{clip-path:inset(0 0 calc(100% - var(--s,0)*1%) 0)}
.lungs .beam{position:absolute;left:4%;right:4%;top:calc(var(--s,0)*1%);height:4px;background:${g};border-radius:2px}
.lungs .hit{position:absolute;left:66%;top:33%;transform:translate(-50%,-100%);background:${g};color:${s};padding:9px 14px 5px;border-radius:12px;font-weight:700;font-size:18px;line-height:1.2;white-space:nowrap;opacity:0;transition:opacity .3s}
.lungs.seen .hit{opacity:1}
.scan{display:flex;align-items:center;gap:14px;font-weight:700;flex:1 1 260px}
input[type=range]{appearance:none;flex:1;min-width:110px;height:44px;background:none;margin:0;cursor:grab}
input[type=range]::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:${_}}
input[type=range]::-moz-range-track{height:6px;border-radius:3px;background:${_}}
input[type=range]::-webkit-slider-thumb{appearance:none;width:32px;height:32px;margin-top:-13px;border-radius:50%;background:${g};border:0}
input[type=range]::-moz-range-thumb{width:32px;height:32px;border-radius:50%;background:${g};border:0}
.belt{background:${g};position:relative;overflow:hidden}
.belt .pic{max-width:none;margin:-84px calc(clamp(16px,3.3vw,48px)*-1) 26px;width:auto;aspect-ratio:720/560}
.belt .pic svg{position:absolute;inset:0;width:100%;height:100%}
.belt .txt{position:relative}
.exp{background:${p}}
.exp .top{display:flex;justify-content:space-between;align-items:baseline;gap:8px 30px;flex-wrap:wrap;padding-block:clamp(96px,8vw,112px) 34px}
.exp h2,.skills h2{font-size:clamp(42px,5vw,72px)}
.exp .top p{font-size:clamp(20px,1.7vw,24px);font-weight:700}
.pair{display:grid;grid-template-columns:1fr 1fr;color:${p}}
.pair>div{background:${P};padding:46px clamp(16px,3.3vw,48px) 44px;transition:background .3s}.pair>div+div{background:${s}}
.pair h3{font-size:clamp(34px,4.45vw,64px);line-height:1.02}
.pair h3 span{display:block}.pair h3 .org{margin-top:.22em}
.hl{width:max-content;max-width:100%;margin:.34em 0 0 -.2em;padding:.18em .2em .02em;background:linear-gradient(${g},${g}) 0 0/0% 100% no-repeat;color:${p};transition:background-size .7s cubic-bezier(.7,0,.2,1),color .3s .25s}
.hl.sm{font-size:.6em}
.in .hl{background-size:100% 100%;color:${s}}.in .hl.sm{transition-delay:.18s,.4s}
.pair p{margin-top:8px}.pair .when{font-size:24px;font-weight:600;margin-top:22px}
.more{display:grid;grid-template-columns:repeat(3,1fr);gap:34px 48px;padding-block:46px 60px}
.more h3{font-weight:800;font-stretch:108%;font-size:25px;line-height:1.16;letter-spacing:-.01em}
.more .when{color:${P};font-weight:600;margin-top:5px}.more p{margin-top:5px;font-size:19px}
.skills{background:${p};padding-block:84px 50px;overflow:clip}
.who{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}
.who button{min-height:46px;border:2.5px solid ${s};border-radius:99px;background:${p};padding:4px 18px 0;font-weight:700;font-size:17px;transition:background .2s,color .2s}
.who button:hover{background:${g}}.who button[aria-pressed=true]{background:${s};color:${p}}
.venn{container-type:inline-size;position:relative;max-width:1376px;margin:18px auto 0}
.discs{position:relative;aspect-ratio:1376/800;isolation:isolate}
.discs>i{position:absolute;top:0;width:58.14%;aspect-ratio:1;border-radius:50%;mix-blend-mode:multiply}
.discs>i:first-of-type{left:0;background:${g};transform:translateX(calc(var(--gap,0)*-1%))}.discs>i:last-of-type{right:0;background:${z};transform:translateX(calc(var(--gap,0)*1%))}
.set{position:absolute}.set h3{font-weight:800;font-stretch:125%;font-size:3.5cqi;line-height:1;letter-spacing:-.02em}
.set li{font-weight:700;font-size:max(17px,2cqi);line-height:1.24;transition:opacity .3s,transform .3s}
.set ul{margin-top:1.2cqi}
.set.ag{left:10.5%;top:17%}.set.vi{right:10.5%;top:26%;text-align:right}
.set.bo{left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;color:${p}}.set.bo li{font-stretch:125%;font-weight:800;font-size:2.55cqi}.set.bo p{color:${_};font-weight:600;font-size:max(16px,1.5cqi)}
.pick .set li{opacity:.24}.pick .set li.on{opacity:1}
.also{text-align:center;font-weight:600;margin-top:22px}
.contact{background:${g};padding-bottom:clamp(40px,5vw,70px);overflow:hidden}
.contact .foot{display:flex;justify-content:space-between;align-items:flex-end;gap:34px 60px;flex-wrap:wrap;margin-top:clamp(24px,4vw,56px)}
.contact h2{font-size:clamp(52px,8.6vw,132px);white-space:nowrap}
.contact .foot>div{flex:1 1 440px;min-width:0}.contact .foot p{font-size:clamp(20px,1.7vw,24px);max-width:660px;margin-top:14px}
.contact .r{text-align:right}.mail{font-weight:700;font-size:clamp(19px,2.3vw,33px);color:${s};overflow-wrap:anywhere}
.contact .row{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;margin-top:20px}
@media(max-width:1099px){
  .bar nav{display:none}.menu{display:block}.bar{padding-right:214px;gap:18px}
  .bar.show nav{display:flex;flex-direction:column;gap:0;position:absolute;left:0;right:0;top:68px;background:${p};padding:10px 24px 18px;box-shadow:0 8px 0 ${s}}
  .bar.show nav button{text-align:left;font-size:24px;padding-block:14px 10px}
  .invoice{grid-template-columns:1fr}.invoice .l{padding-bottom:40px;padding-right:clamp(16px,3.3vw,48px)}.invoice .r{padding:36px clamp(16px,5vw,60px) 60px}
  .two,.pair{grid-template-columns:1fr}.more{grid-template-columns:1fr 1fr}
}
@media(max-width:899px){.bar{padding-right:142px}}
@media(max-width:699px){
  .scroller{font-size:19px}
  h1{white-space:normal;font-size:min(15.6vw,82px);line-height:.95}
  .intro{flex-direction:column}.side{align-items:stretch;flex:1 1 auto}.side>p{order:2}.finds{justify-content:flex-start}
  .bar .score span{display:none}.bar{padding-left:14px;gap:14px}.bar svg{width:44px;height:28px}
  .more{grid-template-columns:1fr}.pair>div{padding-block:36px}
  .contact .r{text-align:left}.contact .row{justify-content:flex-start}
  .discs{aspect-ratio:auto;height:1010px;margin-inline:-16px}
  .discs>i{width:128%;left:-14%!important;right:auto!important}
  .discs>i:first-of-type{top:0;transform:translateY(calc(var(--gap,0)*-.6%))}.discs>i:last-of-type{top:auto;bottom:0;transform:translateY(calc(var(--gap,0)*.6%))}
  .set,.set.vi{left:0;right:0;text-align:center}.set h3,.set.vi h3{font-size:32px}.set ul{display:flex;flex-wrap:wrap;justify-content:center;gap:0 16px;padding:0 38px;margin-top:8px}.set li{font-size:20px;line-height:1.42}
  .set.ag{top:74px}.set.bo{left:0;top:50%;transform:translateY(-50%)}.set.bo ul{flex-direction:column}.set.bo li{font-size:27px;line-height:1.15}.set.vi{top:auto;bottom:110px}
}
`;function ce({root:b,scroller:o,data:x,resume:m}){let{me:l,invoice:f,xray:w,belt:M,jobs:k,school:K,awards:Ut,skills:J}=x,Q=(t,e)=>`<span class="over"><span class="sr">${t===e?t:`${t} agreed, ${e} billed`}</span><span class="a" aria-hidden="true">${t}</span><span class="b" aria-hidden="true">${e}</span></span>`,tt=t=>t.map(e=>`<li>${e}</li>`).join(""),vt=t=>`<h3 class="big"><span>${t.title}</span><span class="org">${t.org}</span><span class="hl">${t.city}</span><span class="hl sm">${t.kind}</span></h3><p class="when">${t.when}</p><p>${t.note}</p>`;o.innerHTML=`
  <header class="bar"><button type="button" data-to="home" aria-label="Back to the puzzle">${re}</button><button type="button" class="menu" aria-expanded="false">Menu</button>
    <nav aria-label="Main">${[["projects","Projects"],["experience","Experience"],["skills","Skills"],["contact","Contact"]].map(([t,e])=>`<button type="button" data-to="${t}">${e}</button>`).join("")}<button type="button" data-cv>R\xE9sum\xE9</button></nav>
    <div class="score" role="status"><i></i><i></i><i></i><span>0 of 3 found</span></div></header>
  <section class="hero" data-sec="home"><h1 class="pad">${l.name}</h1>
    <div class="intro pad"><div><h2>I build AI that spots what\u2019s wrong.</h2><p>Three things in this picture are wrong. Find one to open the project behind it.</p></div>
    <div class="side"><p>${l.role} at ${l.at}</p><div class="finds"><button type="button" class="btn all">Show me all three</button></div></div></div>
    <div class="field" data-field="puzzle"></div></section>
  <section class="invoice" data-sec="projects" data-id="invoice"><div class="l pad"><div><p class="where" style="color:${P}">${f.where}</p><h2>${f.title}</h2><p class="what">The order says one price and the invoice says another. ${f.what}</p><p class="part">${f.part}</p></div>
    <div><ol class="steps">${tt(f.steps)}</ol><p class="tools">${f.tools.join(", ")}</p></div></div>
    <div class="r"><div class="paper"><div><div class="tabs"><b style="background:${g}">Purchase order</b><b style="background:${z}">Invoice</b></div>
      <div class="line">Sensor ${Q("\u20B96,000","\u20B96,000")}</div><div class="line">Lens ${Q("\u20B94,000","\u20B94,000")}</div><div class="line hot">Mount ${Q("\u20B92,000","\u20B92,500")}</div><div class="line total">Total ${Q("\u20B912,000","\u20B912,500")}</div>
      <div class="ctl"><div class="seg" role="group" aria-label="Which document to show"><button type="button" data-v="order" aria-pressed="false">Order</button><button type="button" data-v="" aria-pressed="true">Both</button><button type="button" data-v="bill" aria-pressed="false">Invoice</button></div><p>Pink was agreed, green was billed. Where they match, they print dark.</p></div><p class="note">Sample documents</p></div></div></div></section>
  <div class="two"><section class="xray" data-id="xray"><div class="pic lungs"><svg viewBox="40 34 120 120" aria-hidden="true"><path d="${rt}" fill="${z}"/></svg><svg class="cl" viewBox="40 34 120 120" aria-hidden="true"><clipPath id="lc"><path d="${rt}"/></clipPath><path clip-path="url(#lc)" d="${Yt}" fill="${p}"/></svg><svg viewBox="40 34 120 120" aria-hidden="true">${_t(9,2.2)}</svg><span class="beam"></span><span class="hit">Here</span></div>
      <div class="txt"><p class="where">${w.where}</p><h2>${w.title}</h2><p>${w.what}</p><div class="row"><label class="scan">Scan <input type="range" min="0" max="100" value="0" aria-label="Move the scan line down the X-ray"></label><a class="btn lt" href="${w.code}" target="_blank" rel="noopener">Code on GitHub</a></div><p class="tools">${w.tools.join(", ")}. This is a drawing, not a real scan.</p></div></section>
    <section class="belt" data-id="belt"><div class="pic"><svg viewBox="0 0 720 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true"></svg></div>
      <div class="txt"><p class="where">${M.where}</p><h2>${M.title}</h2><p>${M.what}</p><div class="row"><button type="button" class="btn stop">Stop the belt</button><a class="btn lt" href="${M.code}" target="_blank" rel="noopener">Code on GitHub</a></div><p class="tools">${M.tools.join(", ")}</p></div></section></div>
  <section class="exp" data-sec="experience"><div class="top pad"><h2>Experience</h2><p>Spot what changed in December.</p></div>
    <div class="pair"><div>${vt(k.trainee)}</div><div>${vt(k.now)}</div></div>
    <div class="more pad"><div><h3>${k.ibm.title}, ${k.ibm.org}</h3><p class="when">${k.ibm.when}</p><p>${k.ibm.note} ${k.ibm.city}.</p></div><div><h3>${K.title}</h3><p class="when">${K.when}</p><p>${K.org}. ${K.note}</p></div><div>${Ut.map((t,e)=>`<h3${e?' style="margin-top:20px"':""}>${t.title}</h3><p>${t.note}</p>`).join("")}</div></div></section>
  <section class="skills pad" data-sec="skills"><h2>Skills</h2><div class="who" role="group" aria-label="Show the skills used in one project">${[f,w,M].map((t,e)=>`<button type="button" aria-pressed="false" data-p="${e}">${t.title}</button>`).join("")}</div>
    <div class="venn"><div class="discs"><i></i><i></i></div><div class="set ag"><h3>AI agents</h3><ul>${tt(J.agents)}</ul></div><div class="set bo"><ul>${tt(J.both)}</ul><p>in both</p></div><div class="set vi"><h3>Computer vision</h3><ul>${tt(J.vision)}</ul></div></div>
    <p class="also">Also ${J.also.join(", ").replace("Data","data")}</p></section>
  <section class="contact" data-sec="contact"><div class="field" data-field="clear"></div><div class="foot pad"><div><h2></h2><p class="msg"></p></div>
    <div class="r"><a class="mail" href="mailto:${l.email}">${l.email}</a><div class="row"><button type="button" class="btn copy">Copy address</button><a class="btn lt" href="${l.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a class="btn lt" href="${l.github}" target="_blank" rel="noopener">GitHub</a><button type="button" class="btn lt" data-cv>R\xE9sum\xE9</button></div></div></div></section>`;let u=t=>o.querySelector(t),pt=t=>[...o.querySelectorAll(t)],lt=Wt(o),q=u(".bar"),j=new Set,wt=t=>t.getBoundingClientRect().top-o.getBoundingClientRect().top+o.scrollTop,$t=t=>lt.to(t==="home"?0:wt(o.querySelector(`[data-sec="${t}"],[data-id="${t}"]`))),C=u("[data-field=puzzle]"),yt=u("[data-field=clear]"),kt="";function zt(){let t=o.clientWidth,e=L(t/8.83,116,178),i=e*1.02,a=e*1.09,r=t<700?-e*.38:-e*.26,c=Math.ceil((t-r)/e),d=Math.max(t<700?4:3,Math.ceil(C.clientHeight/a)),h=[c,d,Math.round(e)].join();if(h===kt)return;kt=h,C.style.minHeight=(t<700?4:2.75)*a+"px";let A=(y,W)=>"psf"[(W+y*2)%3],$=y=>r+y*e,H={},Ft=y=>$(y)>=14&&$(y)+i<=t-14,ie=Math.min(d-1,t<700?3:2),Pt=t<700?{s:[.3,1],f:[.6,2],p:[.5,0]}:{s:[.24,1],f:[.9,0],p:[.56,2]};for(let y of"sfp"){let W=1e9;for(let B=0;B<=ie;B++)for(let S=0;S<c;S++)if(A(B,S)===y&&Ft(S)&&(B+1)*a<C.clientHeight+a*.35){let V=Math.abs(($(S)+i/2)/t-Pt[y][0])*4+Math.abs(B-Pt[y][1]);V<W&&(W=V,H[y]=B+","+S)}}let It=(y,W,B,S)=>{let V="";for(let Y=0;Y<W;Y++)for(let X=0;X<c;X++){let F=A(Y,X),st=S&&H[F]===Y+","+X,Rt=`left:${$(X)}px;top:${B+Y*a}px;--z:${i}px`;V+=S?`<button type="button" class="tile${st&&j.has(F)?" got":""}" data-k="${F}"${st?" data-bad":""} tabindex="${Ft(X)?0:-1}" aria-label="${st?Z[F].wrong:Z[F].right}" style="${Rt}">${Gt(Nt[F](st))}</button>`:`<div class="tile" style="${Rt}">${Gt(Nt[F](!1))}</div>`}y.innerHTML=V};It(C,d,0,!0),It(yt,2,-a*.2,!1),yt.style.height=a*1.88+"px"}let T=()=>{u(".card")?.remove(),u(".tile.big")?.classList.remove("big")};function ct(){q.querySelectorAll(".score i").forEach((e,i)=>e.classList.toggle("on",i<j.size)),q.querySelector(".score span").textContent=`${j.size} of 3 found`,u(".finds").innerHTML=[...j].map(e=>`<button type="button" class="btn lt" data-open="${e}">${Z[e].open.slice(5)}</button>`).join("")+(j.size<3?'<button type="button" class="btn all">Show me all three</button>':"");let t=3-j.size;u(".contact h2").textContent=t?`${t} to find.`:"All clear.",u(".msg").innerHTML=(t?`There ${t>1?"are still mistakes":"is still a mistake"} hiding in the first picture. <button type="button" class="btn" data-to="home" style="min-height:44px;margin:6px 0 0">Go and look</button><br>`:"You\u2019ve found all three, and nothing here is wrong any more. ")+"Working on an AI agent or a computer vision problem? I\u2019d like to hear about it."}function Kt(t){let e=t.dataset.k;T(),j.add(e),t.classList.add("got","big"),ct();let i=document.createElement("div"),a=o.clientWidth,r=t.offsetWidth,c=t.offsetLeft+r/2,d=t.offsetTop+r/2;i.className="card",i.innerHTML=`<p>${Z[e].tag}</p><button type="button" data-open="${e}">${Z[e].open}</button>`,C.append(i);let h=i.offsetWidth,A=i.offsetHeight,$=r*.78;if(c+$+h<a-12)i.style.left=c+$+"px",i.style.top=L(d-A/2,4,C.clientHeight-A-8)+"px";else if(c-$-h>12)i.style.left=c-$-h+"px",i.style.top=L(d-A/2,4,C.clientHeight-A-8)+"px";else{i.style.left=L(c-h/2,16,a-h-16)+"px";let H=d+$;i.style.top=(H+A<C.clientHeight-6?H:d-$-A)+"px"}i.querySelector("button").focus({preventScroll:!0})}function Jt(t){let e=Z[t],i=C.querySelector(`[data-bad][data-k=${t}]`),a=i.getBoundingClientRect(),r=o.getBoundingClientRect(),c=wt(o.querySelector(`[data-id=${e.id}]`));if(O()||a.bottom<r.top||a.top>r.bottom){T(),lt.to(c);return}let d=document.createElement("i"),h=Math.hypot(r.width,r.height)/10;d.className="wipe",d.style.cssText=`left:${a.left+a.width/2-r.left}px;top:${a.top+a.height/2-r.top}px;background:${e.ground}`,b.append(d),d.animate([{transform:"scale(0)"},{transform:`scale(${h*1.15})`}],{duration:620,easing:"cubic-bezier(.7,0,.3,1)",fill:"forwards"}).finished.then(()=>(T(),o.scrollTop=c,ot(),d.animate([{opacity:1},{opacity:0}],{duration:380,fill:"forwards"}).finished)).then(()=>d.remove())}function Qt(t){t.classList.remove("no"),t.offsetWidth,t.classList.add("no"),u(".fine")?.remove();let e=document.createElement("span");e.className="fine",e.textContent="This one\u2019s fine",e.style.left=L(t.offsetLeft+t.offsetWidth/2,80,o.clientWidth-80)+"px",e.style.top=Math.max(38,t.offsetTop+8)+"px",C.append(e),setTimeout(()=>e.remove(),1100)}o.addEventListener("click",t=>{let e=t.target.closest("button");if(!e){t.target.closest(".card")||T();return}if(e.classList.contains("tile"))return e.hasAttribute("data-bad")?Kt(e):(T(),Qt(e));if(e.dataset.open)return Jt(e.dataset.open);if(e.classList.contains("all"))return T(),[...C.querySelectorAll("[data-bad]")].forEach((i,a)=>setTimeout(()=>i.classList.add("got"),a*140)),"sfp".split("").forEach(i=>j.add(i)),ct();if(e.dataset.to)return q.classList.remove("show"),u(".menu").setAttribute("aria-expanded","false"),$t(e.dataset.to);if(e.hasAttribute("data-cv"))return q.classList.remove("show"),m();if(e.classList.contains("menu"))return e.setAttribute("aria-expanded",q.classList.toggle("show"));if(e.classList.contains("copy"))return Xt(e,l.email);if(e.dataset.v!==void 0){u(".paper").className="paper "+e.dataset.v,e.parentNode.querySelectorAll("button").forEach(i=>i.setAttribute("aria-pressed",i===e));return}if(e.classList.contains("stop"))return it=!it,e.textContent=it?"Stop the belt":"Start the belt",bt();if(e.dataset.p){let i=e.getAttribute("aria-pressed")!=="true",a=[f,w,M][e.dataset.p].tools;pt(".who button").forEach(r=>r.setAttribute("aria-pressed",i&&r===e)),u(".venn").classList.toggle("pick",i),pt(".set li").forEach(r=>r.classList.toggle("on",i&&(a.includes(r.textContent)||e.dataset.p==="0"&&r.closest(".ag"))))}});let dt=u(".lungs"),ht=u("input[type=range]"),gt=!1,Mt=t=>{dt.style.setProperty("--s",t),dt.classList.toggle("seen",t>82)};ht.oninput=()=>{gt=!0,Mt(+ht.value)};let I=1.62,E=[78*I,37*I],et=[226,270],D=u(".belt svg"),it=!O(),ft=0;{let t=(a,r,c=0)=>[et[0]+a*E[0]+r*E[0],et[1]+a*E[1]-r*E[1]+c*I],e=(a,r)=>v(a,r),i=e([t(-6,-.35,46),t(7,-.35,46),t(7,-.35,84),t(-6,-.35,84)],U)+e([t(-6,-.35),t(7,-.35),t(7,-.35,46),t(-6,-.35,46)],z)+e([t(-6,-.35),t(7,-.35),t(7,1.35),t(-6,1.35)],"#0B4A3C")+'<g class="sl">';for(let a=-34;a<36;a++){let r=t(a*.2,-.35),c=t(a*.2,1.35),d=t(a*.2,-.35,23);i+=`<path d="M${r}L${c}" stroke="${s}" stroke-width="3.9"/><circle cx="${d[0]}" cy="${d[1]}" r="7" fill="${s}"/>`}i+='</g><g class="ps">';for(let a=0;a<6;a++)i+=`<g data-i="${a}"><g transform="scale(${I}) translate(-24 -150)">${Vt(a===2,"#062E25")}</g></g>`;i+=`</g><g class="alarm" opacity="0"><circle r="150" fill="none" stroke="${s}" stroke-width="9"/><circle r="150" fill="none" stroke="${p}" stroke-width="3"/></g>`,D.innerHTML=i}let te=D.querySelector(".sl"),xt=D.querySelector(".ps"),Ct=D.querySelector(".alarm"),ut=[...xt.children],at=1.42,G=6*at,At=ut.map(()=>-9);function Lt(t){te.setAttribute("transform",`translate(${t%.2*E[0]} ${t%.2*E[1]})`),ut.forEach((e,i)=>{let a=((i*at+t)%G+G)%G-3.1,r=et[0]+a*E[0],c=et[1]+a*E[1];if(a<At[i]&&xt.prepend(e),At[i]=a,e.setAttribute("transform",`translate(${r} ${c})`),i===2){let d=L(1-Math.abs(a-.75)/1.1);Ct.setAttribute("opacity",d>.02?1:0),Ct.setAttribute("transform",`translate(${r+78*I} ${c-42*I}) scale(${1.5-.5*Math.min(1,d*2.4)})`)}})}[...ut].sort((t,e)=>t.dataset.i*at%G-e.dataset.i*at%G).forEach(t=>xt.append(t));let nt=!1,R=0,N=0,ee=t=>{let e=t.getBoundingClientRect(),i=o.getBoundingClientRect();return e.bottom>i.top&&e.top<i.bottom};function bt(t){if(cancelAnimationFrame(R),R=0,!!nt){if(!it||!ee(D)){N=0;return}t&&(N&&(ft+=Math.min(50,t-N)*42e-5),N=t,Lt(ft)),R=requestAnimationFrame(bt)}}let qt=pt("[data-sec]"),Ht=u(".paper"),St=u(".venn"),jt=u(".pair"),Tt={home:g,projects:p,experience:p,skills:p,contact:g};function ot(){let t=o.clientHeight,e=o.getBoundingClientRect().top,i=h=>h.getBoundingClientRect().top-e,a=Math.round(Math.min(150,o.clientWidth*.09)*(1-L((t-i(Ht))/(t*.72)))**1.4);Ht.style.setProperty("--off",O()?0:a);let r=12*(1-L((t-i(St))/(t*.62)));if(St.style.setProperty("--gap",O()?0:r.toFixed(2)),i(jt)<t*.62&&jt.classList.add("in"),!gt&&i(dt)<t*.45){gt=!0;let h=performance.now();(function A($){let H=O()?100:L(($-h)/1700)*100;Mt(H),ht.value=H,H<100&&requestAnimationFrame(A)})(h)}let c=qt[0];for(let h of qt)i(h)<t*.4&&(c=h);let d=i(u(".two"));q.style.setProperty("--bar",c.dataset.sec==="projects"&&d<34?g:Tt[c.dataset.sec]),q.classList.toggle("onwhite",Tt[c.dataset.sec]===p&&!(c.dataset.sec==="projects"&&d<34)),q.querySelectorAll("nav [data-to]").forEach(h=>h.dataset.to===c.dataset.sec?h.setAttribute("aria-current","true"):h.removeAttribute("aria-current")),R||bt()}let Et=0;o.addEventListener("scroll",()=>{Et||=requestAnimationFrame(()=>{Et=0,ot()})},{passive:!0}),b.addEventListener("keydown",t=>{t.key==="Escape"&&(T(),q.classList.remove("show"))});let Bt=new ResizeObserver(()=>{nt&&(T(),zt(),ot())});return ct(),Lt(1.2),ft=1.2,{start(){nt=!0,zt(),Bt.observe(o),ot()},stop(){nt=!1,cancelAnimationFrame(R),R=0,N=0,lt.stop(),Bt.disconnect()},go:$t}}export{le as css,ce as mount};
