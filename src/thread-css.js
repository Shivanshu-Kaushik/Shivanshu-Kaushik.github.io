// World 5: Follow the thread. The stitched look, kept as Shivanshu made it.
export const css = String.raw`.thread{
 --cream:#fcf6ed;--black:#100d1a;--navy:#060f32;--ink:var(--black);--base:var(--cream);--blue:#1139a1;--orange:#e3460a;
 --hair:rgba(24,14,26,.26);--paper:url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiB2aWV3Qm94PSIwIDAgMTUwIDE1MCI+CjxmaWx0ZXIgaWQ9Im5vaXNlIiBjb2xvci1pbnRlcnBvbGF0aW9uLWZpbHRlcnM9InNSR0IiPjxmZVR1cmJ1bGVuY2UgdHlwZT0iZnJhY3RhbE5vaXNlIiBiYXNlRnJlcXVlbmN5PSIuNDcgLjg3IiBudW1PY3RhdmVzPSIzIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjxmZUNvbXBvbmVudFRyYW5zZmVyPjxmZUZ1bmNBIHR5cGU9ImxpbmVhciIgc2xvcGU9Ii4yMyIvPjwvZmVDb21wb25lbnRUcmFuc2Zlcj48L2ZpbHRlcj4KPHBhdHRlcm4gaWQ9InN0aXRjaCIgd2lkdGg9IjYiIGhlaWdodD0iNCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTTAgMEg2TTAgMkg2IiBzdHJva2U9IiM3NzVkNDQiIG9wYWNpdHk9Ii4wNTIiLz48cGF0aCBkPSJNMSAwVjJNNCAyVjQiIHN0cm9rZT0iI2ZmZiIgb3BhY2l0eT0iLjIzIi8+PC9wYXR0ZXJuPgo8cmVjdCB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgZmlsbD0idXJsKCNzdGl0Y2gpIi8+PHJlY3Qgd2lkdGg9IjE1MCIgaGVpZ2h0PSIxNTAiIGZpbHRlcj0idXJsKCNub2lzZSkiLz48L3N2Zz4K');--ease:cubic-bezier(.19,.73,.22,1);
 --display:"Bodoni 72","SK Bodoni","Baskerville","Times New Roman",serif;--body:"Helvetica Neue",Helvetica,Arial,sans-serif;
 --header:4.5rem;--gutter:clamp(1.25rem,4.3vw,6.5rem);
 color:var(--ink);font:400 100%/1.5 var(--body);-webkit-font-smoothing:antialiased;position:absolute;inset:0;background:var(--cream);
}
.scroller{background-color:var(--cream);scroll-behavior:smooth;scroll-padding-top:var(--head,var(--header))}
*{box-sizing:border-box}
h1,h2,h3,figure,ul,p{margin:0}
.scroller,.receipts .receipt,#topbar:before,.night {background-image:var(--paper)}
ul{list-style:none;padding:0}
.thread{letter-spacing:-.018em}
.flow{overflow:clip}
::selection{background:#ffdeba;color:var(--black)}
a,button,input{font:inherit;letter-spacing:inherit;color:inherit;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:color .23s,background-color .23s,transform .35s var(--ease)}
button{border:none;background:none;padding:0}
a:active,button:active{transform:translateY(1px)}
:where(a,button,input):focus-visible{outline:3px solid var(--blue);outline-offset:5px;border-radius:3px}
[hidden]{display:none!important}
:where(a,button,input){scroll-margin-block:1rem}
svg,img{display:block;max-width:100%}
img{height:auto;width:100%;user-select:none;-webkit-user-drag:none}
.defs{position:absolute;overflow:hidden}
a:not(.logo) svg,button svg,.footline span svg{width:1.12em;height:1.12em;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round;flex:none}
.sr,.skip:not(:focus){position:absolute;clip-path:inset(50%);height:1px;width:1px;overflow:hidden;white-space:nowrap}
.skip:focus{position:fixed;top:1rem;left:1rem;background:var(--cream);padding:1rem;z-index:100}
.wrap{width:min(100% - 2 * var(--gutter),1510px);margin-inline:auto}
.night,#topbar.dark{--ink:#fff7eb;--base:var(--navy);--blue:#a2c8ff;--hair:#e7edff5e;--orange:#ff793e;color:var(--ink)}
.night{background-color:var(--base);background-blend-mode:soft-light}
h2,h3,.action{font-family:var(--display);font-weight:400;letter-spacing:-.057em;line-height:1.02}
h2{font-size:clamp(4rem,10.4vw,11.8rem)}
h3{font-size:clamp(3rem,6.6vw,7.3rem)}
em{font-weight:400}
.knot{display:inline-block;flex:none;width:1.6em;aspect-ratio:1;background:center/contain no-repeat url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0yMyAtMjMgNDYgNDYiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0idG9uZSIgeDI9Ii4yMyIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiM5ODI1MDYiLz48c3RvcCBvZmZzZXQ9Ii4zNiIgc3RvcC1jb2xvcj0iI2Y2MzYwNiIvPjxzdG9wIG9mZnNldD0iLjYzIiBzdG9wLWNvbG9yPSIjZmY3MDE5Ii8+PHN0b3Agb2Zmc2V0PSIuODEiIHN0b3AtY29sb3I9IiNmZmJhNmMiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNlYjQzMDciLz48L2xpbmVhckdyYWRpZW50PjxnIGlkPSJsb29wIj48cGF0aCBkPSJNLTQgMVEtMTcgLTEgLTIwIC0xMEMtMTcgLTIwIDMgLTE5IDggLTRMMiAyUS01IC0xNSAtMTkgLTEwUS0xNSAtNCAtNCAxWiIgZmlsbD0idXJsKCN0b25lKSIgc3Ryb2tlPSIjYWQyNzAwIiBzdHJva2Utd2lkdGg9Ii41NSIvPjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmYjc1MiIgc3Ryb2tlLXdpZHRoPSIxIiBkPSJNLTE4IC0xMlEtNSAtMTcgNSAtLjgiLz48L2c+PC9kZWZzPjxlbGxpcHNlIHJ4PSIyMSIgcnk9IjE5IiBmaWxsPSIjYzYyYzAzIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMCkgc2NhbGUoLjkpIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMzYpIHNjYWxlKC45KSIvPjx1c2UgaHJlZj0iI2xvb3AiIHRyYW5zZm9ybT0icm90YXRlKDcyKSBzY2FsZSguOSkiLz48dXNlIGhyZWY9IiNsb29wIiB0cmFuc2Zvcm09InJvdGF0ZSgxMDgpIHNjYWxlKC45KSIvPjx1c2UgaHJlZj0iI2xvb3AiIHRyYW5zZm9ybT0icm90YXRlKDE0NCkgc2NhbGUoLjkpIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMTgwKSBzY2FsZSguOSkiLz48dXNlIGhyZWY9IiNsb29wIiB0cmFuc2Zvcm09InJvdGF0ZSgyMTYpIHNjYWxlKC45KSIvPjx1c2UgaHJlZj0iI2xvb3AiIHRyYW5zZm9ybT0icm90YXRlKDI1Mikgc2NhbGUoLjkpIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMjg4KSBzY2FsZSguOSkiLz48dXNlIGhyZWY9IiNsb29wIiB0cmFuc2Zvcm09InJvdGF0ZSgzMjQpIHNjYWxlKC45KSIvPjxwYXRoIGQ9Ik0tMTYgNFEtNSA5IDcgLTlRMTQgLTE0IDE4IC05UTEgMTYgLTE2IDhaIiBmaWxsPSJ1cmwoI3RvbmUpIi8+PGNpcmNsZSByPSIzLjUiIGZpbGw9IiNjNjJjMDMiLz48L3N2Zz4K');filter:drop-shadow(1px 3px 2px #6e180343);transition:transform .48s var(--ease)}
h2 .knot{width:.105em;margin-left:.043em}
.cord,.track,.bow,.steam{position:absolute;fill:none;pointer-events:none;overflow:visible;stroke-linecap:round;stroke-linejoin:round;--silk:#e93e02;--under:#a22f08;--light:#ffad56;--weight:clamp(2.9px,.29vw,5.5px)}
.cord{inset:0;width:100%;height:100%}
:is(.cord,.track,.bow,.steam)>path{stroke:var(--under);stroke-width:var(--weight);transform:translateY(.5px)}
:is(.cord,.track,.bow,.steam) use{stroke:var(--silk);stroke-width:calc(var(--weight) * .88)}
:is(.cord,.track,.bow,.steam) use:last-child{stroke:var(--light);stroke-width:calc(var(--weight) * .41);stroke-dasharray:3 4;animation:glint 5s linear infinite}
@keyframes glint{to{stroke-dashoffset:-56}}
a:not(.logo),.reset,#motion,.actions button,.sampleLine,.footline,.footline>span,.social,.mail,footer,nav,.actions{display:inline-flex;align-items:center;gap:.45em}
.action{position:relative;padding-block:.25em;font-size:clamp(1.45rem,2.23vw,2.75rem);letter-spacing:-.035em;line-height:1.12;min-height:44px}
.action:before,.action:after{content:"";position:absolute;bottom:.15em;height:1.5px;left:0;right:0;background:currentColor;transform-origin:left;transition:transform .48s var(--ease),background-color .25s}
.action:after{left:100%;bottom:.065em;width:.9em;height:.11em;margin-left:-.08em;border-radius:1em;background:linear-gradient(#ffaf5d,#f64b02 45%,#ac2808);transform:rotate(-24deg);box-shadow:.03em .09em .11em #79210031}
.action:hover:before,.action:focus-visible:before{background-color:var(--orange);transform:scaleX(.96)}
.action:hover:after,.action:focus-visible:after{transform:translateX(-.14em) rotate(-45deg)}
.action:hover,.textlink:hover,.source:hover,.actions button:hover,.steps button:hover,.next:hover,footer :is(a,button):hover,.mail a:hover,.social a:hover,.earlier>a:hover{color:var(--blue)}
.textlink,.source,.actions button,.next,.mail a{font-weight:500;min-height:42px;text-decoration:underline;text-underline-offset:.32em;text-decoration-thickness:1px;transition:text-decoration-color .25s,color .25s}
.textlink:hover,.source:hover,.actions button:hover,.next:hover,.mail a:hover{text-decoration-color:var(--orange)}
/* The navigation is transparent over the cover, then picks up the weave beneath it. */
#topbar{position:absolute;inset:0 var(--sbw,0px) auto 0;z-index:10;color:var(--ink);transition:color .28s}
#topbar:before{content:"";position:absolute;inset:0;z-index:-1;background-color:var(--base);opacity:0;transition:opacity .35s,background-color .3s;box-shadow:0 5px 18px #140a2110}
#topbar.solid:before{opacity:.985}
#topbar.dark:before{background-blend-mode:soft-light}
.head{width:min(94%,1800px);min-height:var(--header);margin:auto;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;font-size:clamp(1rem,1.45vw,1.65rem);font-weight:500}
.logo{display:block;width:clamp(3rem,4.9vw,5.8rem);transition:transform .5s var(--ease)}
.logo:hover{transform:rotate(-8deg)}
nav{gap:clamp(1.8rem,3.6vw,4.5rem)}
nav a,.footline div a,.resume,.social a{position:relative;min-height:44px;justify-content:center}
nav a:after,.footline div a:after,.resume:after,.social a:after{content:"";position:absolute;bottom:calc(50% - .96em);height:3px;left:0;right:0;border-radius:60% 40% 20% 80%;background:repeating-linear-gradient(119deg,#df3a06,#ff8847 3px,#e63c00 5px);box-shadow:0 1px 2px #ac430626;transform:scaleX(0) rotate(-1deg);transform-origin:left;transition:transform .42s var(--ease)}
:is(nav a,.footline div a,.resume,.social a):is(:hover,:focus-visible,[aria-current]):after{transform:scaleX(1) rotate(-2deg)}
.resume{justify-self:end}
.resume svg{transition:transform .3s var(--ease)}
.resume:hover svg{transform:translateY(3px)}
/* Cover lettering and art share the same responsive coordinate system. */
#home{position:relative;isolation:isolate}
.cover{margin:auto;width:min(100%,180svh,2040px);height:max(100svh,36rem);position:relative;container-type:inline-size}
.composition{position:absolute;width:100%;height:min(100%,68cqw);top:45%;transform:translateY(-45%)}
.first,.last,.wings,.intro,.footline{position:absolute}
.first{left:2.6%;width:55.2%;height:30.1%;top:20%}
.last{left:34.1%;top:53.7%;width:61%;height:27.6%}
.wings{width:52.7%;left:47.3%;height:55.6%;top:.5%;z-index:1;transform-origin:70% 60%}
#king{height:100%;filter:drop-shadow(.28cqw .85cqw .55cqw rgba(63,33,12,.24));transition:filter .6s;animation:glide 6.4s ease-in-out infinite;transform-origin:72% 68%}
@keyframes glide{50%{transform:translateY(-.38cqw) rotate(.8deg)}}
.wings:hover #king{filter:drop-shadow(.36cqw 1cqw .66cqw #40312056) saturate(1.16)}
.intro{top:calc(45% + min(15%,10.2cqw));left:3.2%;font-size:clamp(1rem,1.79cqw,2.45rem);line-height:1.38;letter-spacing:-.035em}
.intro strong{font-size:1.05em}
.intro .action{margin-top:1.04em;font-size:1.25em}
.footline{bottom:2.95%;left:3.1%;right:3.1%;display:grid;grid-template-columns:1fr auto 1fr;font-size:clamp(1rem,1.48cqw,2rem);font-weight:500}
.footline div{justify-self:end;display:flex;gap:1.65em}
#unravel{gap:.76em;min-height:44px}
#unravel .knot{width:1.92em}
#unravel:hover .knot,#unravel:focus-visible .knot{transform:rotate(95deg) scale(1.16)}
#home .cord{z-index:2;filter:drop-shadow(.09vw .33vw .19vw #7e340946)}
#unravel .knot,.intro,.footline{z-index:3}


/* Projects remain in document flow, with their own controls and next link. */
.work-index{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;padding:clamp(3rem,6vw,6rem) 0 1.5rem;border-bottom:1px solid var(--hair)}
.work-index h2{font-size:clamp(2.65rem,4.25vw,5.25rem)}
.work-index nav{flex-wrap:wrap;font-weight:500;gap:.2rem clamp(1.25rem,2.4vw,3rem);font-size:clamp(1rem,1.2vw,1.425rem)}
.project{display:grid;grid-template-columns:1.13fr 1fr;grid-template-rows:1fr auto;gap:2.2rem 7%;min-height:calc(100svh - var(--head,var(--header)));padding-block:clamp(3.5rem,6vw,7.5rem) clamp(2.5rem,4vw,5rem);align-items:center}
.project>*{min-width:0}
.description{grid-area:1/2}
.demo{grid-area:1/1;min-width:0}
#xray .description{grid-column:1}
#xray .demo{grid-column:2}
.description h3{margin:.2em 0 .29em -.03em;letter-spacing:-.06em;font-size:clamp(3.5rem,7.3vw,8rem);line-height:.95}
#parcel h3{font-size:clamp(3.35rem,6.75vw,7.7rem)}
.description h3 em{letter-spacing:-.06em}
.description p:not(.micro){font-size:clamp(1.05rem,1.42vw,1.52rem);line-height:1.55;max-width:39ch}
.micro{font-weight:600;color:var(--blue);font-size:clamp(.94rem,1.28vw,1.4rem)}
.tags{display:flex;flex-wrap:wrap;margin-top:1.4rem;gap:.4rem 0;font-weight:500;font-size:clamp(.94rem,1.16vw,1.28rem);color:var(--blue)}
.tags li:not(:last-child):after{content:"·";margin:0 .57em;color:currentColor}
.source{margin-top:1.65rem;font-size:clamp(1rem,1.23vw,1.36rem)}
.project .next{justify-self:end;grid-column:1/-1;font-size:clamp(.95rem,1.16vw,1.3rem);text-decoration:none;gap:1em;flex-wrap:wrap}
.next em{font-family:var(--display);font-size:1.45em;letter-spacing:-.035em;border-bottom:1px solid currentColor}
.next:before{content:"";height:.78em;aspect-ratio:1;background:center/contain url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0yMyAtMjMgNDYgNDYiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0idG9uZSIgeDI9Ii4yMyIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiM5ODI1MDYiLz48c3RvcCBvZmZzZXQ9Ii4zNiIgc3RvcC1jb2xvcj0iI2Y2MzYwNiIvPjxzdG9wIG9mZnNldD0iLjYzIiBzdG9wLWNvbG9yPSIjZmY3MDE5Ii8+PHN0b3Agb2Zmc2V0PSIuODEiIHN0b3AtY29sb3I9IiNmZmJhNmMiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNlYjQzMDciLz48L2xpbmVhckdyYWRpZW50PjxnIGlkPSJsb29wIj48cGF0aCBkPSJNLTQgMVEtMTcgLTEgLTIwIC0xMEMtMTcgLTIwIDMgLTE5IDggLTRMMiAyUS01IC0xNSAtMTkgLTEwUS0xNSAtNCAtNCAxWiIgZmlsbD0idXJsKCN0b25lKSIgc3Ryb2tlPSIjYWQyNzAwIiBzdHJva2Utd2lkdGg9Ii41NSIvPjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmYjc1MiIgc3Ryb2tlLXdpZHRoPSIxIiBkPSJNLTE4IC0xMlEtNSAtMTcgNSAtLjgiLz48L2c+PC9kZWZzPjxlbGxpcHNlIHJ4PSIyMSIgcnk9IjE5IiBmaWxsPSIjYzYyYzAzIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMCkgc2NhbGUoLjkpIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMzYpIHNjYWxlKC45KSIvPjx1c2UgaHJlZj0iI2xvb3AiIHRyYW5zZm9ybT0icm90YXRlKDcyKSBzY2FsZSguOSkiLz48dXNlIGhyZWY9IiNsb29wIiB0cmFuc2Zvcm09InJvdGF0ZSgxMDgpIHNjYWxlKC45KSIvPjx1c2UgaHJlZj0iI2xvb3AiIHRyYW5zZm9ybT0icm90YXRlKDE0NCkgc2NhbGUoLjkpIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMTgwKSBzY2FsZSguOSkiLz48dXNlIGhyZWY9IiNsb29wIiB0cmFuc2Zvcm09InJvdGF0ZSgyMTYpIHNjYWxlKC45KSIvPjx1c2UgaHJlZj0iI2xvb3AiIHRyYW5zZm9ybT0icm90YXRlKDI1Mikgc2NhbGUoLjkpIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMjg4KSBzY2FsZSguOSkiLz48dXNlIGhyZWY9IiNsb29wIiB0cmFuc2Zvcm09InJvdGF0ZSgzMjQpIHNjYWxlKC45KSIvPjxwYXRoIGQ9Ik0tMTYgNFEtNSA5IDcgLTlRMTQgLTE0IDE4IC05UTEgMTYgLTE2IDhaIiBmaWxsPSJ1cmwoI3RvbmUpIi8+PGNpcmNsZSByPSIzLjUiIGZpbGw9IiNjNjJjMDMiLz48L3N2Zz4K');transition:transform .5s var(--ease)}
.next:hover:before{transform:rotate(130deg)}
.demo{font-size:clamp(1rem,1.24vw,1.4rem)}
.demo figcaption{max-width:39rem;margin:auto}
.sampleLine,.actions{display:flex;justify-content:space-between;gap:.5rem 1rem;flex-wrap:wrap}
.sampleLine .action{margin-right:1em;font-size:clamp(1.32rem,1.8vw,2.15rem)}
.actions{font-size:max(1rem,.88em)}
.actions button{text-decoration:none}
.actions .view,.steps button{text-decoration:underline;text-underline-offset:.34em;text-decoration-thickness:1px}
.reset svg{transition:transform .52s var(--ease)}
.reset:hover svg{transform:rotate(-160deg)}
/* Two independent, perforated paper slips. */
.receipts{width:100%;max-width:40rem;margin:0 auto 3rem;container-type:inline-size;display:flex;justify-content:space-between;position:relative;filter:drop-shadow(-.6cqw 1.4cqw 1cqw #5c310c32)}
.receipt{width:47%;position:relative;background-color:#fffaf2;padding:5.2cqw 3.45cqw 7cqw;text-align:center;box-shadow:inset 0 0 3cqw #c896622b;--bite:radial-gradient(circle at 1.4cqw 50%,transparent .65cqw,#000 .81cqw) 0 0 / 50.1% 4.18cqw repeat-y,radial-gradient(circle at calc(100% - 1.4cqw) 50%,transparent .65cqw,#000 .81cqw) 100% 0 / 50.1% 4.18cqw repeat-y;mask:var(--bite);clip-path:polygon(0 0,100% 0,100% 98%,100% 98%,97.5% 100%,95% 98%,92.5% 100%,90% 98%,87.5% 100%,85% 98%,82.5% 100%,80% 98%,77.5% 100%,75% 98%,72.5% 100%,70% 98%,67.5% 100%,65% 98%,62.5% 100%,60% 98%,57.5% 100%,55% 98%,52.5% 100%,50% 98%,47.5% 100%,45% 98%,42.5% 100%,40% 98%,37.5% 100%,35% 98%,32.5% 100%,30% 98%,27.5% 100%,25% 98%,22.5% 100%,20% 98%,17.5% 100%,15% 98%,12.5% 100%,10% 98%,7.5% 100%,5% 98%,2.5% 100%,0% 98%);font-variant-numeric:tabular-nums;transition:transform .5s var(--ease)}
.order{transform:rotate(-1.7deg)}
.bill{transform:rotate(.9deg)}
.bill:hover{transform:rotate(0) translateY(-.4cqw)}
.receipt b,.receipt strong{display:block;font:400 5.32cqw/1.2 var(--display);letter-spacing:-.055em}
.barcode{display:block;width:19cqw;height:3.6cqw;background:repeating-linear-gradient(to right,#16131d 0 1%,transparent 1% 4%,#16131d 4% 5.7%,transparent 5.7% 8%,#16131d 8% 12%,transparent 12% 13%,#16131d 13% 15%,transparent 15% 18%);margin:2.4cqw auto 3.7cqw}
.row{width:100%;display:flex;align-items:center;justify-content:space-between;padding:.05em .46em;position:relative;font-size:clamp(.88rem,3.67cqw,1.47rem);min-height:max(44px,9.3cqw);border-top:1px dashed #937d6059}
.row span+span{font-weight:600;position:relative}
.receipt strong{border-top:1.5px dashed #8466488c;padding-top:2cqw;font-size:6.9cqw}
.bill .row:is(:hover,:focus-visible){background:#fbe5c6;color:#301d14}
.bill .row:focus-visible{outline-offset:-2px}
.bill .row span+span:after{content:"";position:absolute;inset:-.23em -.6em -.25em;border-radius:53%;border:max(2px,.52cqw) solid var(--blue);box-shadow:1px 2px 2px #5c310c44,inset 1px 1px 1px #5c310c3d;opacity:0;transform:rotate(-10deg) scale(.84);transition:opacity .25s,transform .38s var(--ease)}
.bill .row.checked span+span:after{opacity:1;transform:rotate(-4deg) scale(1)}
.bill .row.error span+span:after{border-color:#fa4605}
.bow{width:51%;left:24%;bottom:-9%;--under:#10246f;--silk:#164dc0;--light:#7ca4ff;--weight:5px;filter:drop-shadow(1px 2px 1px #08031552);transition:transform .65s var(--ease)}
.invoiceDemo.fixed .bow{transform:scale(.86) rotate(-4deg)}
#auditResult{min-height:3.25em;margin-top:.45rem}
.steps{display:flex;justify-content:space-between;gap:.45rem;flex-wrap:wrap;border-top:1px solid var(--hair);margin-top:.35rem}
.steps button{min-height:44px;font-weight:500;text-decoration-color:transparent}
.steps button[aria-pressed=true]{text-decoration-color:var(--orange);color:var(--blue);text-decoration-thickness:2px}
/* The sliders accept only horizontal dragging, leaving vertical scroll native. */
.scan,.boxArt{position:relative;width:min(100%,56svh,35rem);aspect-ratio:1;margin:0 auto 1rem;--split:48%}
.scan img,.boxArt img{position:absolute;inset:0;height:100%;object-fit:contain}
.scan img{filter:saturate(.7) brightness(.78) contrast(.91)}
.scan img.processed{clip-path:inset(0 0 0 var(--split));filter:saturate(1.1) brightness(1.16) contrast(1.32)}
.scan .divider{position:absolute;left:var(--split);top:1%;height:98%;width:3px;background:repeating-linear-gradient(28deg,#bf3009,#ff6815 4px,#ffbf73 5px);transform:translateX(-50%);box-shadow:1px 2px 3px #17090a55}
.divider i,.target i{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:clamp(1.65rem,2.65vw,3rem)}
.scan:hover i{transform:translate(-50%,-50%) rotate(40deg) scale(1.11)}
input[type=range]{appearance:none;-webkit-appearance:none;background:transparent;margin:0;display:block;width:100%;height:44px;touch-action:pan-y;cursor:ew-resize;min-width:0}
.scan input{position:absolute;inset:0;width:100%;height:100%;opacity:0}
.scan:focus-within{outline:2px solid var(--blue);outline-offset:3px}
.xrayDemo figcaption{max-width:min(100%,60svh,35rem)}
.xrayDemo .sampleLine{font-weight:600}
.xrayDemo p{margin-block:.6rem}
.boxArt{width:min(92%,51svh,34rem);margin-bottom:.35rem}
.boxArt img{filter:brightness(var(--light,1)) blur(var(--blur,0px))}
.target{position:absolute;left:54%;top:46%;width:25%;aspect-ratio:1.08;transform:translate(-50%,-50%) rotate(-14deg);border:4px solid #ff5312;border-radius:55% 47% 51% 49%;box-shadow:0 0 0 1px #691a03,0 3px 8px #4d080587;animation:circle .45s var(--ease)}
.target i{top:70%;left:97%;width:1.1em}
.sample .target{left:66%;top:32%}
@keyframes circle{from{transform:translate(-50%,-50%) rotate(-50deg) scale(1.25);opacity:.45}}
.sliders{margin:1rem 0 .6rem;border-top:1px solid var(--hair);padding-top:.6rem}
.sliders label{display:grid;grid-template-columns:6.8em 1fr 4em;align-items:center;gap:.75rem}
.sliders output{text-align:right;font-variant-numeric:tabular-nums}
.sliders input::-webkit-slider-runnable-track{background:repeating-linear-gradient(120deg,#ec4206,#ffab61 2px,#cf3e04 4px);height:4px;border-radius:20px;box-shadow:0 2px 4px #56240b28}
.sliders input::-moz-range-track{background:repeating-linear-gradient(120deg,#ec4206,#ffab61 2px,#cf3e04 4px);height:4px;border-radius:20px;box-shadow:0 2px 4px #56240b28}
.sliders input::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;background:url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0yMyAtMjMgNDYgNDYiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0idG9uZSIgeDI9Ii4yMyIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiM5ODI1MDYiLz48c3RvcCBvZmZzZXQ9Ii4zNiIgc3RvcC1jb2xvcj0iI2Y2MzYwNiIvPjxzdG9wIG9mZnNldD0iLjYzIiBzdG9wLWNvbG9yPSIjZmY3MDE5Ii8+PHN0b3Agb2Zmc2V0PSIuODEiIHN0b3AtY29sb3I9IiNmZmJhNmMiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNlYjQzMDciLz48L2xpbmVhckdyYWRpZW50PjxnIGlkPSJsb29wIj48cGF0aCBkPSJNLTQgMVEtMTcgLTEgLTIwIC0xMEMtMTcgLTIwIDMgLTE5IDggLTRMMiAyUS01IC0xNSAtMTkgLTEwUS0xNSAtNCAtNCAxWiIgZmlsbD0idXJsKCN0b25lKSIgc3Ryb2tlPSIjYWQyNzAwIiBzdHJva2Utd2lkdGg9Ii41NSIvPjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmYjc1MiIgc3Ryb2tlLXdpZHRoPSIxIiBkPSJNLTE4IC0xMlEtNSAtMTcgNSAtLjgiLz48L2c+PC9kZWZzPjxlbGxpcHNlIHJ4PSIyMSIgcnk9IjE5IiBmaWxsPSIjYzYyYzAzIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMCkgc2NhbGUoLjkpIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMzYpIHNjYWxlKC45KSIvPjx1c2UgaHJlZj0iI2xvb3AiIHRyYW5zZm9ybT0icm90YXRlKDcyKSBzY2FsZSguOSkiLz48dXNlIGhyZWY9IiNsb29wIiB0cmFuc2Zvcm09InJvdGF0ZSgxMDgpIHNjYWxlKC45KSIvPjx1c2UgaHJlZj0iI2xvb3AiIHRyYW5zZm9ybT0icm90YXRlKDE0NCkgc2NhbGUoLjkpIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMTgwKSBzY2FsZSguOSkiLz48dXNlIGhyZWY9IiNsb29wIiB0cmFuc2Zvcm09InJvdGF0ZSgyMTYpIHNjYWxlKC45KSIvPjx1c2UgaHJlZj0iI2xvb3AiIHRyYW5zZm9ybT0icm90YXRlKDI1Mikgc2NhbGUoLjkpIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMjg4KSBzY2FsZSguOSkiLz48dXNlIGhyZWY9IiNsb29wIiB0cmFuc2Zvcm09InJvdGF0ZSgzMjQpIHNjYWxlKC45KSIvPjxwYXRoIGQ9Ik0tMTYgNFEtNSA5IDcgLTlRMTQgLTE0IDE4IC05UTEgMTYgLTE2IDhaIiBmaWxsPSJ1cmwoI3RvbmUpIi8+PGNpcmNsZSByPSIzLjUiIGZpbGw9IiNjNjJjMDMiLz48L3N2Zz4K') center/contain no-repeat;border:0;width:26px;height:26px;margin-top:-11px;filter:drop-shadow(2px 3px 2px #71260247)}
.sliders input::-moz-range-thumb{appearance:none;-webkit-appearance:none;background:url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0yMyAtMjMgNDYgNDYiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0idG9uZSIgeDI9Ii4yMyIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiM5ODI1MDYiLz48c3RvcCBvZmZzZXQ9Ii4zNiIgc3RvcC1jb2xvcj0iI2Y2MzYwNiIvPjxzdG9wIG9mZnNldD0iLjYzIiBzdG9wLWNvbG9yPSIjZmY3MDE5Ii8+PHN0b3Agb2Zmc2V0PSIuODEiIHN0b3AtY29sb3I9IiNmZmJhNmMiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNlYjQzMDciLz48L2xpbmVhckdyYWRpZW50PjxnIGlkPSJsb29wIj48cGF0aCBkPSJNLTQgMVEtMTcgLTEgLTIwIC0xMEMtMTcgLTIwIDMgLTE5IDggLTRMMiAyUS01IC0xNSAtMTkgLTEwUS0xNSAtNCAtNCAxWiIgZmlsbD0idXJsKCN0b25lKSIgc3Ryb2tlPSIjYWQyNzAwIiBzdHJva2Utd2lkdGg9Ii41NSIvPjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmYjc1MiIgc3Ryb2tlLXdpZHRoPSIxIiBkPSJNLTE4IC0xMlEtNSAtMTcgNSAtLjgiLz48L2c+PC9kZWZzPjxlbGxpcHNlIHJ4PSIyMSIgcnk9IjE5IiBmaWxsPSIjYzYyYzAzIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMCkgc2NhbGUoLjkpIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMzYpIHNjYWxlKC45KSIvPjx1c2UgaHJlZj0iI2xvb3AiIHRyYW5zZm9ybT0icm90YXRlKDcyKSBzY2FsZSguOSkiLz48dXNlIGhyZWY9IiNsb29wIiB0cmFuc2Zvcm09InJvdGF0ZSgxMDgpIHNjYWxlKC45KSIvPjx1c2UgaHJlZj0iI2xvb3AiIHRyYW5zZm9ybT0icm90YXRlKDE0NCkgc2NhbGUoLjkpIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMTgwKSBzY2FsZSguOSkiLz48dXNlIGhyZWY9IiNsb29wIiB0cmFuc2Zvcm09InJvdGF0ZSgyMTYpIHNjYWxlKC45KSIvPjx1c2UgaHJlZj0iI2xvb3AiIHRyYW5zZm9ybT0icm90YXRlKDI1Mikgc2NhbGUoLjkpIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMjg4KSBzY2FsZSguOSkiLz48dXNlIGhyZWY9IiNsb29wIiB0cmFuc2Zvcm09InJvdGF0ZSgzMjQpIHNjYWxlKC45KSIvPjxwYXRoIGQ9Ik0tMTYgNFEtNSA5IDcgLTlRMTQgLTE0IDE4IC05UTEgMTYgLTE2IDhaIiBmaWxsPSJ1cmwoI3RvbmUpIi8+PGNpcmNsZSByPSIzLjUiIGZpbGw9IiNjNjJjMDMiLz48L3N2Zz4K') center/contain no-repeat;border:0;width:26px;height:26px;filter:drop-shadow(2px 3px 2px #71260247)}


/* Artwork changes on selection. The loom and timeline never capture scrolling. */
.skill-scene{min-height:calc(100svh - var(--head,var(--header)));display:flex;flex-direction:column;justify-content:center;padding-block:clamp(2.75rem,5vw,6rem);gap:1.7rem}
.loom{position:relative;display:grid;grid-template-columns:41% 59%;align-items:center}
.loom .cord{--weight:3px}
.skillsList{display:flex;align-items:flex-start;flex-direction:column;gap:.3rem}
.skillsList button{position:relative;z-index:1;text-align:left;font-family:var(--display);font-size:clamp(2.15rem,4.45vw,5.25rem);line-height:1.17;letter-spacing:-.048em;padding-block:.18em;min-height:44px}
.skillsList button[aria-pressed=true]{font-style:italic}
.skillsList button:hover{color:#b9dbff;transform:translateX(5px)}
.skillsList button span{display:inline-block}
.weave{position:relative;height:100%;min-height:min(33vw,33rem)}
.weave img{height:100%;width:100%;object-fit:contain;position:absolute;inset:0;opacity:0;transform:translateX(4%);transition:opacity .43s,transform .66s var(--ease);filter:drop-shadow(0 9px 6px #0006)}
.weave .visible{opacity:1;transform:none}
.weave .code{height:87%;top:6.5%}
.toolbelt{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;border-top:1px solid var(--hair);gap:1.75rem 3rem;padding-top:1.65rem;min-height:6.25rem}
.toolbelt .tags{margin:.46rem 0 0;font-size:clamp(1.1rem,1.72vw,2rem);color:inherit;max-width:65%}
.toolbelt .action{margin-right:1em;font-size:clamp(1.35rem,1.9vw,2.4rem)}
/* The train has a track of its own, independent of both rows of text. */
#experience{padding-block:clamp(3rem,5vw,6rem) 0}
#career{text-align:center}
.scene{position:relative;max-width:1980px;margin:1rem auto clamp(2.25rem,4vw,5rem)}
.scene img{filter:drop-shadow(.16vw .45vw .36vw #6845282c)}
.train{position:absolute;left:39%;top:60.7%;width:15%;transform:translate(52%,-97%);filter:drop-shadow(1px 2px 1px #08124d73)}
.track{width:100%;height:25%;bottom:-6%;--weight:5px;filter:drop-shadow(0 4px 2px #7e340951)}
.scene .knot{position:absolute;top:93.6%;transform:translate(-50%,-50%);width:clamp(.88rem,2.1vw,2.75rem);left:15%}
.scene .knot:last-child{left:84%}
.positions{display:grid;grid-template-columns:repeat(2,1fr);gap:2rem 7%;font-size:clamp(1.1rem,1.68vw,1.92rem)}
.positions h3{font-style:italic;margin:0 0 .18em -.03em;font-size:clamp(3.6rem,6.7vw,8.5rem)}
.positions strong{font-size:1.08em;line-height:1.3}
.positions p{margin-top:.25em}
.positions span:before{content:" / ";margin-inline:.4em}
.positions .textlink,.positions .current{font-size:max(1rem,.86em);margin-top:.72rem;color:var(--blue);min-height:40px;display:flex;align-items:center;width:fit-content}
.positions .current{font-weight:600}
.positions .current:before{content:"";display:block;width:1em;aspect-ratio:1;background:url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0yMyAtMjMgNDYgNDYiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0idG9uZSIgeDI9Ii4yMyIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiM5ODI1MDYiLz48c3RvcCBvZmZzZXQ9Ii4zNiIgc3RvcC1jb2xvcj0iI2Y2MzYwNiIvPjxzdG9wIG9mZnNldD0iLjYzIiBzdG9wLWNvbG9yPSIjZmY3MDE5Ii8+PHN0b3Agb2Zmc2V0PSIuODEiIHN0b3AtY29sb3I9IiNmZmJhNmMiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNlYjQzMDciLz48L2xpbmVhckdyYWRpZW50PjxnIGlkPSJsb29wIj48cGF0aCBkPSJNLTQgMVEtMTcgLTEgLTIwIC0xMEMtMTcgLTIwIDMgLTE5IDggLTRMMiAyUS01IC0xNSAtMTkgLTEwUS0xNSAtNCAtNCAxWiIgZmlsbD0idXJsKCN0b25lKSIgc3Ryb2tlPSIjYWQyNzAwIiBzdHJva2Utd2lkdGg9Ii41NSIvPjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmYjc1MiIgc3Ryb2tlLXdpZHRoPSIxIiBkPSJNLTE4IC0xMlEtNSAtMTcgNSAtLjgiLz48L2c+PC9kZWZzPjxlbGxpcHNlIHJ4PSIyMSIgcnk9IjE5IiBmaWxsPSIjYzYyYzAzIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMCkgc2NhbGUoLjkpIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMzYpIHNjYWxlKC45KSIvPjx1c2UgaHJlZj0iI2xvb3AiIHRyYW5zZm9ybT0icm90YXRlKDcyKSBzY2FsZSguOSkiLz48dXNlIGhyZWY9IiNsb29wIiB0cmFuc2Zvcm09InJvdGF0ZSgxMDgpIHNjYWxlKC45KSIvPjx1c2UgaHJlZj0iI2xvb3AiIHRyYW5zZm9ybT0icm90YXRlKDE0NCkgc2NhbGUoLjkpIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMTgwKSBzY2FsZSguOSkiLz48dXNlIGhyZWY9IiNsb29wIiB0cmFuc2Zvcm09InJvdGF0ZSgyMTYpIHNjYWxlKC45KSIvPjx1c2UgaHJlZj0iI2xvb3AiIHRyYW5zZm9ybT0icm90YXRlKDI1Mikgc2NhbGUoLjkpIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMjg4KSBzY2FsZSguOSkiLz48dXNlIGhyZWY9IiNsb29wIiB0cmFuc2Zvcm09InJvdGF0ZSgzMjQpIHNjYWxlKC45KSIvPjxwYXRoIGQ9Ik0tMTYgNFEtNSA5IDcgLTlRMTQgLTE0IDE4IC05UTEgMTYgLTE2IDhaIiBmaWxsPSJ1cmwoI3RvbmUpIi8+PGNpcmNsZSByPSIzLjUiIGZpbGw9IiNjNjJjMDMiLz48L3N2Zz4K') center/cover;margin-right:.48em}
.earlier{margin-top:clamp(3rem,6vw,7rem);border-block:1px solid var(--hair);padding:clamp(1.75rem,3vw,3.5rem) 0;display:grid;grid-template-columns:1fr 1.1fr 1.25fr;gap:2rem;font-size:clamp(1rem,1.28vw,1.5rem)}
.earlier h3{font-size:clamp(1.7rem,2.7vw,3.25rem);margin-bottom:.38em}
.earlier>a:not(.logo){display:flex;align-items:flex-start;flex-direction:column;gap:.21em}
.earlier time{color:var(--blue)}
.earlier span{text-decoration:underline;text-underline-offset:.3em;text-decoration-color:var(--hair)}
.earlier a:hover span{text-decoration-color:var(--orange)}
#contact{position:relative;overflow:clip}
#contact .wrap{display:flex;flex-direction:column;min-height:calc(100svh - var(--head,var(--header)))}
.closing{display:grid;grid-template-columns:1.04fr 1fr;align-items:center;gap:4%;padding-block:clamp(5rem,8vw,8rem) 4rem;flex:1}
.tea{position:relative;grid-area:1/2;max-width:min(100%,40rem,70svh)}
.tea img{filter:drop-shadow(4px 16px 7px #633f1a21);transition:transform .7s var(--ease)}
.tea:hover img{transform:translateY(-.45rem) rotate(1.2deg)}
.steam{inset:0;width:100%;height:100%;--weight:4.3px;filter:drop-shadow(2px 4px 2px #411b113a)}
.farewell{grid-area:1/1;font-size:clamp(1rem,1.48vw,1.6rem)}
.farewell h2{margin-left:-.04em;line-height:1.08}
.farewell p{max-width:33ch;margin-top:1.15em}
.farewell .action{margin-block:.65em .2em;font-size:1.97em}
.mail{display:flex;gap:.4rem;overflow-wrap:anywhere}
.mail button{width:44px;height:44px;display:grid;place-items:center;flex:none}
.mail button:hover{color:var(--blue);transform:rotate(-8deg)}
#copied{font-size:max(1rem,.85em);min-height:1.6em;margin:0;color:var(--blue)}
.social{display:flex;flex-wrap:wrap;font-size:.95em;gap:.25rem 1.55em;font-weight:500}
footer{display:flex;justify-content:space-between;flex-wrap:wrap;gap:.8rem 1.5rem;border-top:1px solid var(--hair);padding:1.1rem 0 max(1.1rem,env(safe-area-inset-bottom));font-size:clamp(.93rem,1.1vw,1.21rem)}
footer :is(button,a){min-height:44px}
@media (min-width:851px) and (max-width:1060px){
 .project{gap:2rem 4%;grid-template-columns:1.15fr 1fr}
 .intro{font-size:1.82cqw}
 .positions{column-gap:4%}
 .toolbelt .tags{max-width:60%}
}
@media(max-width:850px){
 .head{width:92%}
 .head nav{gap:1.6rem}
 .cover{height:100svh;min-height:39rem}
 .composition{height:min(71cqw,62%);top:47%;transform:translateY(-47%)}
 .intro{top:calc(47% + min(14%,10.65cqw));font-size:1rem}
 .intro strong{font-size:1em}
 .footline{left:4%;right:4%;bottom:4.5%}
 .footline div{gap:1.1em}
 .project{display:flex;flex-direction:column;align-items:stretch;min-height:0;gap:2.25rem}
 .project .description,.project .demo{width:min(100%,38rem);margin:auto}
 .description h3,#parcel h3{font-size:clamp(3.45rem,10vw,5.7rem)}
 .description p:not(.micro){max-width:none}
 .project .next{align-self:flex-end}
 .project .demo figcaption{max-width:100%}
 .source{margin-top:.8rem}
 .receipts{max-width:32rem}
 .boxArt,.scan{width:min(100%,26rem)}
 .toolbelt{min-height:8rem;gap:1rem}
 .toolbelt .tags{max-width:100%}
 .positions{font-size:1rem;column-gap:1.3rem}
 .earlier{grid-template-columns:1fr 1.2fr}
 .earlier div{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap}
 .earlier h3{margin-bottom:0}
 .closing{grid-template-columns:1.15fr 1fr;gap:1rem}
 .farewell h2{font-size:10.3vw}
 .social{font-size:1rem;column-gap:1em}
 .mail{font-size:.98rem}
}
@media(max-width:720px){
 .head{grid-template-columns:auto 1fr auto;font-size:.94rem}
 .head nav{justify-self:center;gap:1.05rem}
 .logo{width:2.45rem}
 .intro{max-width:30%;top:54%}
 .intro .action{font-size:1.08rem;margin-top:.36em}
 .footline{font-size:.9rem}
 .positions p span{display:block}
 .positions span:before{display:none}
 .positions h3{font-size:8.6vw}
 .closing{display:flex;flex-direction:column;gap:1.4rem;padding-block:5.2rem 2.6rem}
 .tea{width:min(100%,20rem)}
 .farewell{text-align:center}
 .farewell p{margin-inline:auto}
 .farewell h2{font-size:clamp(4rem,17vw,6rem)}
 .mail,.social{justify-content:center}
 .skill-scene{gap:1.5rem;min-height:0}
 .loom{grid-template-columns:1fr;gap:1.35rem}
 .loom .cord{display:none}
 .skillsList{display:grid;grid-template-columns:max-content max-content;gap:.25rem 1.6rem;justify-content:start}
 .skillsList button{font-size:clamp(1.37rem,6.2vw,2rem)}
 .skillsList button[aria-pressed=true] span{box-shadow:0 3px var(--orange)}
 .weave{height:min(61vw,19rem);width:100%}
 .toolbelt{min-height:10rem}
}
@media(max-width:600px){
 .thread{--header:6rem;--gutter:clamp(1.15rem,5.55vw,2rem)}
 .head{width:calc(100% - var(--gutter) * 2);grid-template-columns:1fr 1fr;grid-template-rows:auto auto;padding-block:.4rem .2rem;min-height:auto;gap:0;font-size:.96rem}
 .head nav{grid-row:2;grid-column:1/-1;justify-content:space-between;width:100%;gap:.1rem .8rem;flex-wrap:wrap}
 .logo{width:2.93rem}
 .resume{font-size:1rem}
 .cover{padding:calc(var(--head,var(--header)) + .6rem) 0 1rem;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;gap:1rem;height:auto;min-height:100svh}
 .composition{position:relative;top:auto;transform:none;height:clamp(20rem,min(106cqw,55svh),32.5rem);flex:none}
 .wings{top:0;left:21%;width:70%;height:45%}
 .first{left:4.3%;top:44%;height:26.5%;width:86%}
 .last{left:10.8%;width:80%;height:25%;top:73.8%}
 .intro{position:relative;top:auto;left:var(--gutter);max-width:84%;font-size:clamp(1rem,4.55vw,1.35rem);line-height:1.38}
 .intro .action{font-size:1.36em;margin-top:.42em}
 .footline{position:relative;bottom:0;left:auto;right:auto;width:calc(100% - 2 * var(--gutter));margin:auto auto 0;display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem 1.1rem;font-size:.96rem}
 #unravel{position:relative;order:-1;width:100%;justify-content:center;gap:.68em}
 .footline div{gap:1.15rem}
 .work-index{gap:.6rem;padding-block:2.5rem .9rem}
 .work-index nav{font-size:.92rem;justify-content:space-between;gap:.1rem .75rem;width:100%}
 .project{padding-block:2.8rem 2rem;gap:2rem}
 .micro{font-size:.98rem}
 .description h3,#parcel h3{font-size:clamp(2.85rem,13.9vw,5.2rem);margin-block:.28em .38em}
 .description p:not(.micro){font-size:1.025rem}
 .tags{font-size:.92rem;margin-top:1rem}
 .project .next{gap:.2em .65em}
 .next em{font-size:1.26em}
 .demo .sampleLine{gap:.14rem .8rem}
 .receipts{margin-bottom:2rem}
 .row{padding-inline:.1em}
 .receipt{padding-inline:2.8cqw}
 .receipt b{font-size:5.68cqw}
 .bill .row span+span:after{inset:-.33em -.3em}
 .sliders label{grid-template-columns:5.6em 1fr 3.6em;gap:.4rem}
 .toolbelt .tags{font-size:1.04rem}
 .positions,.earlier{grid-template-columns:1fr;gap:1.75rem}
 .positions h3{font-size:clamp(2.95rem,12vw,4.7rem)}
 .positions{font-size:1.08rem}
 .positions>div{border-left:2px solid var(--orange);padding-left:1.15rem;position:relative}
 .positions>div:before{content:"";position:absolute;background:url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0yMyAtMjMgNDYgNDYiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0idG9uZSIgeDI9Ii4yMyIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiM5ODI1MDYiLz48c3RvcCBvZmZzZXQ9Ii4zNiIgc3RvcC1jb2xvcj0iI2Y2MzYwNiIvPjxzdG9wIG9mZnNldD0iLjYzIiBzdG9wLWNvbG9yPSIjZmY3MDE5Ii8+PHN0b3Agb2Zmc2V0PSIuODEiIHN0b3AtY29sb3I9IiNmZmJhNmMiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNlYjQzMDciLz48L2xpbmVhckdyYWRpZW50PjxnIGlkPSJsb29wIj48cGF0aCBkPSJNLTQgMVEtMTcgLTEgLTIwIC0xMEMtMTcgLTIwIDMgLTE5IDggLTRMMiAyUS01IC0xNSAtMTkgLTEwUS0xNSAtNCAtNCAxWiIgZmlsbD0idXJsKCN0b25lKSIgc3Ryb2tlPSIjYWQyNzAwIiBzdHJva2Utd2lkdGg9Ii41NSIvPjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmYjc1MiIgc3Ryb2tlLXdpZHRoPSIxIiBkPSJNLTE4IC0xMlEtNSAtMTcgNSAtLjgiLz48L2c+PC9kZWZzPjxlbGxpcHNlIHJ4PSIyMSIgcnk9IjE5IiBmaWxsPSIjYzYyYzAzIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMCkgc2NhbGUoLjkpIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMzYpIHNjYWxlKC45KSIvPjx1c2UgaHJlZj0iI2xvb3AiIHRyYW5zZm9ybT0icm90YXRlKDcyKSBzY2FsZSguOSkiLz48dXNlIGhyZWY9IiNsb29wIiB0cmFuc2Zvcm09InJvdGF0ZSgxMDgpIHNjYWxlKC45KSIvPjx1c2UgaHJlZj0iI2xvb3AiIHRyYW5zZm9ybT0icm90YXRlKDE0NCkgc2NhbGUoLjkpIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMTgwKSBzY2FsZSguOSkiLz48dXNlIGhyZWY9IiNsb29wIiB0cmFuc2Zvcm09InJvdGF0ZSgyMTYpIHNjYWxlKC45KSIvPjx1c2UgaHJlZj0iI2xvb3AiIHRyYW5zZm9ybT0icm90YXRlKDI1Mikgc2NhbGUoLjkpIi8+PHVzZSBocmVmPSIjbG9vcCIgdHJhbnNmb3JtPSJyb3RhdGUoMjg4KSBzY2FsZSguOSkiLz48dXNlIGhyZWY9IiNsb29wIiB0cmFuc2Zvcm09InJvdGF0ZSgzMjQpIHNjYWxlKC45KSIvPjxwYXRoIGQ9Ik0tMTYgNFEtNSA5IDcgLTlRMTQgLTE0IDE4IC05UTEgMTYgLTE2IDhaIiBmaWxsPSJ1cmwoI3RvbmUpIi8+PGNpcmNsZSByPSIzLjUiIGZpbGw9IiNjNjJjMDMiLz48L3N2Zz4K') center/cover;width:1.1rem;height:1.1rem;left:calc(-.55rem - 1px);top:.7rem}
 .positions p span{display:inline}
 .positions p span:before{display:inline}
 .positions .textlink,.positions .current{margin-top:.25rem}
 #career{font-size:17.4vw}
 .scene{margin:1.8rem 0 2.5rem}
 .scene .track{--weight:9px}
 .earlier{margin-top:2.25rem;gap:1.65rem}
 .earlier div{gap:.25rem .8rem}
 .earlier h3{font-size:1.86rem}
 .earlier>a{border-top:1px dashed var(--hair);padding-top:1.15rem}
 footer{gap:.6rem 1.2rem}
 footer span:first-child{flex-basis:100%}
}
@media(max-width:370px){
 .head nav{font-size:.885rem}
 .row{font-size:.82rem}
 .footline,.mail{font-size:.88rem}
 .footline div{gap:.86rem}
 .steps{font-size:.92rem}
 .positions{font-size:1rem}
 .skillsList{column-gap:1rem}
 .social{font-size:.92rem}
}
@media(max-height:470px) and (orientation:landscape){
 .thread{--header:3.6rem}
 .cover{height:auto;min-height:30rem}
 .footline{bottom:1rem}
 #topbar .head{display:flex;justify-content:space-between;gap:.5rem;font-size:.9rem;min-height:unset;flex-wrap:wrap;padding-block:.32rem}
 #topbar .head nav{width:auto;gap:.8rem}
 .head .logo{width:2.5rem}
 .composition{top:48%;height:62%}
 .wings{top:0}
 .intro{top:57%;font-size:.96rem}
}
.still .scroller{scroll-behavior:auto}
.still *, .still *:before,.still *:after{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){
 .thread:not(.play) .scroller{scroll-behavior:auto}
 .thread:not(.play) *,.thread:not(.play) *:before,.thread:not(.play) *:after{animation:none!important;transition:none!important}
}


@media(min-width:601px) and (max-width:850px){
 .intro{top:57.6%;width:29%;max-width:none}
 .intro strong{display:block;line-height:1.2;margin-bottom:.34rem}
 .intro br{display:none}
 .intro .action{font-size:1.3rem;margin-top:.55em}
 .composition{top:44%}
}
@media(min-width:601px) and (max-width:850px) and (max-height:580px){
 .intro{top:56%;font-size:.92rem}
 .intro .action{margin-top:.25em}
}
@media(max-width:600px) and (orientation:landscape){
 .composition{height:19rem;top:0}
 .intro{top:auto}
 .cover{height:auto}
}

/* Size decoration to the available viewport. Text and controls can always expand. */
#topbar{transition:color 0s .11s}
#topbar:before{transition:opacity .2s,background-color .24s}
#topbar a{transition:transform .35s var(--ease)}
#home .cord use:last-child{animation:none}
#home .cord{filter:drop-shadow(1px 3px 2px #7e340943)}
#unravel .knot{position:relative}
#work .knot{position:relative;margin-left:.12em;width:.2em}
.work-index{position:relative}
#projects{position:relative}
#projects>.cord{height:12rem;filter:drop-shadow(1px 3px 2px #7e340943)}
#projects>.cord use:last-child{animation:none}
.receipts{isolation:isolate}
.bridge{position:absolute;left:40%;width:20%;height:12%;pointer-events:none;z-index:1;overflow:visible;fill:none;stroke-linecap:round;stroke-width:4.5;stroke:#043891;filter:drop-shadow(0 2px 1px #04052361);opacity:0;transition:opacity .3s}
.bridge use{stroke:#5aaaff;stroke-dasharray:3 4;stroke-width:2}
.bridge.active,.fixed .bridge{opacity:1}
.bridge.active path{animation:sew .6s var(--ease)}
@keyframes sew{from{stroke-dasharray:100;stroke-dashoffset:100}to{stroke-dasharray:100;stroke-dashoffset:0}}
.scan:not(.sample .scan) img{mask-image:radial-gradient(ellipse farthest-side,#000 85%,transparent 100%);mask-size:131% 125%;mask-position:center}
.boxArt.sample .target,.sample .target{top:41%;left:63%}
.boxArt{transition:transform .58s var(--ease)}
.boxArt:hover{transform:translateY(-4px)}
.description h3,.positions h3,.skillsList button,.farewell h2{word-spacing:.06em}
.weave .eye{object-fit:fill}
.scene .train{top:61.2%}
@media(min-width:721px){
 .skill-scene{padding-block:clamp(1.75rem,3.6svh,4rem);gap:clamp(1rem,2svh,2.2rem)}
 .skill-scene h2,#career{font-size:clamp(4.5rem,min(10.5vw,15svh),11.25rem)}
 .weave{min-height:clamp(16rem,min(33.5vw,45svh),34rem)}
 .skillsList button{font-size:clamp(2.15rem,min(4.55vw,6.4svh),5rem)}
 .toolbelt{gap:.65rem 1rem;min-height:5.9rem;padding-top:clamp(1rem,2.1svh,1.85rem)}
 .toolbelt .tags{font-size:clamp(1rem,min(1.66vw,2.4svh),1.95rem);margin-top:.5rem;max-width:66%}
 .toolbelt .action{font-size:clamp(1.28rem,min(1.85vw,2.95svh),2.25rem)}
 #experience{padding-top:clamp(2.1rem,3.85svh,4.5rem)}
 .scene{margin:clamp(.5rem,1.6svh,1.5rem) auto clamp(1.88rem,4svh,3rem)}
 .scene img{height:min(24.86vw,max(20.4vw,34svh),492px)}
 .positions h3{font-size:clamp(3.4rem,min(6.2vw,9.3svh),7.5rem)}
 .positions{font-size:clamp(1rem,min(1.63vw,2.53svh),1.82rem)}
 .positions :is(.textlink,.current){margin-top:.37rem}
 .earlier{margin-top:clamp(2.6rem,6.25svh,6.5rem)}
}
@media(min-width:851px){
 .project{gap:clamp(.75rem,2.3svh,2rem) 6.6%;padding-block:clamp(2.5rem,5svh,6rem) clamp(1.5rem,3svh,4rem)}
 .receipts{max-width:clamp(24rem,65svh,40rem)}
 .scan{width:min(95%,55svh,34rem)}
 .boxArt{width:min(95%,47svh,33rem)}
 .closing{padding-block:clamp(3rem,7svh,6rem) 2.5rem}
 .tea{max-width:min(100%,40rem,64svh)}
 .farewell h2{font-size:clamp(4.6rem,9.3vw,10.3rem)}
}
@media(max-width:720px){
 .skill-scene{padding-block:clamp(1.3rem,4svh,3.5rem);gap:clamp(.7rem,2.2svh,1.55rem)}
 .skill-scene h2{font-size:clamp(3.25rem,9.3svh,5rem)}
 .loom{gap:.75rem}
 .weave{height:min(58vw,30svh,18rem)}
 .toolbelt{min-height:8rem;padding-top:.63rem;gap:.45rem}
 .toolbelt .tags{font-size:1rem}
 .toolbelt .action{font-size:1.47rem}
 .positions h3{word-spacing:.045em}
}
@media(max-width:600px){
 .footline{padding-top:1.35rem}
 .cover{gap:.9rem}
 .composition{height:clamp(17.65rem,min(106cqw,54svh),32.5rem)}
 .tea{width:min(95%,35svh,19rem)}
 .closing{padding-block:3.2rem 2rem;gap:1rem}
 .farewell .action{margin-top:.48em}
 .farewell p{margin-top:.68em}
 .intro strong{letter-spacing:-.04em}
}
@media(max-width:370px){
 .intro{max-width:91%}
 .intro strong{font-size:1rem}
 .sliders{font-size:.95rem}
 .positions p{font-size:.97rem}
}
@media(min-width:1800px) and (min-aspect-ratio:2/1){
 .scene{max-width:min(1980px,178svh)}
 .scene img{height:auto}
}

/* The thread draws the bow as the last receipt row enters view. */
.bow path,.bow use:first-of-type{stroke-dasharray:1;stroke-dashoffset:var(--unwind,0)}
.bow use:last-of-type{stroke-dasharray:.005 .009;animation:none;opacity:var(--tied,1)}
.weave .visible{transform-origin:left 60%}
@media(hover:hover) and (pointer:fine){
 .weave:hover .visible{transform:scale(1.028) rotate(-.7deg)}
 .skillsList button:hover{transform:none}
 .skillsList button:not([aria-pressed=true]):hover{transform:translateX(4px)}
 .skillsList button:not([aria-pressed=true]):hover span:after{transform:scaleX(1)}
 .skillsList button span{position:relative}
 .skillsList button span:after{content:"";position:absolute;left:0;bottom:-2px;width:100%;height:1px;background:currentColor;transform-origin:left;transform:scaleX(0);transition:transform .36s var(--ease)}
}
.skill-scene .toolbelt{align-content:flex-start}
@media(min-width:721px){
 .toolbelt{min-height:clamp(6.25rem,12.5svh,8.55rem)}
}
@media(max-width:720px){
 .skillsList{width:100%;grid-template-columns:40% 60%;gap:.18rem 0}
 .skillsList button{width:fit-content;max-width:100%}
 .skill-scene{min-height:calc(100svh - var(--head,var(--header)))}
 .toolbelt{min-height:9.2rem}
}
@media(max-width:600px){
 .sliders label{min-height:48px}
 .demo .sampleLine:not(.xrayDemo .sampleLine){flex-direction:column;align-items:flex-start}
 .demo .sampleLine .action{margin-right:0}
 .steps{font-size:1rem}
 .skill-scene .toolbelt{flex-direction:column;align-items:flex-start;justify-content:flex-start}
}
@media(max-height:690px) and (max-width:600px){
 .skill-scene{gap:.78rem;padding-block:1rem}
 .skill-scene h2{font-size:3.25rem}
 .weave{height:max(7.75rem,23svh)}
 .weave .eye{object-fit:contain}
 .toolbelt{min-height:7.55rem}
}
@media(max-width:370px){
 .steps{font-size:.92rem}
}
@media(prefers-contrast:more){.thread{--paper:none}}

/* sitting inside the portfolio: room for the world switch, pictures that arrive as you near them */
picture{display:contents}
.head{width:calc(97% - 226px);margin:0 auto 0 3%;grid-template-columns:1fr auto auto 1fr;column-gap:clamp(1.3rem,3.6vw,4.5rem)}.head nav{gap:clamp(1.3rem,3.2vw,4rem)}
.logo{width:clamp(3rem,4.4vw,4.3rem)}
img[data-pic]{opacity:0}img.in{transition:opacity .35s}
.weave img[data-pic]{opacity:0}
@media(max-width:899px){.head{width:calc(97% - 142px)}.head nav{gap:1.3rem}}
.tags,.micro,.project .next,footer{font-size:max(1rem,var(--fs,1rem))}.micro{--fs:min(1.28vw,1.4rem)}.tags{--fs:min(1.16vw,1.28rem)}.project .next{--fs:min(1.16vw,1.3rem)}@media(max-width:600px){.footline{font-size:1rem}.skill-scene .tags{font-size:1.04rem}}@media(max-width:370px){.footline{font-size:.95rem;gap:.5rem .8rem}}
@media(max-width:600px){.head{width:calc(100% - var(--gutter) * 2);margin:auto;grid-template-columns:1fr auto;column-gap:0}.head .resume{margin-right:116px}}
@media(max-height:470px) and (orientation:landscape){#topbar .head{margin-left:3%;width:calc(97% - 142px);flex-wrap:nowrap}}

/* stitched icons: a satin fill with a running stitch round its edge */
.ic{width:1.35em;height:1.35em;flex:none;overflow:visible}.ic .f{fill:var(--blue);stroke:#6f97ee;stroke-width:1.1;stroke-dasharray:1.7 1.2;stroke-linejoin:round}.ic .l{fill:none;stroke:var(--blue);stroke-width:2;stroke-linecap:round;stroke-dasharray:2.4 1.6}.ic .c{fill:none;stroke:var(--cream);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.work-index nav a{gap:.5em}.work-index nav a:hover .f{fill:var(--orange);stroke:#ffb27e}
/* the rail */
.rail{position:absolute;z-index:6;left:calc((var(--gutter) - 44px)/2);top:calc(50% + var(--header)/2);width:44px;transform:translate(-70px,-50%);opacity:0;visibility:hidden;display:none;flex-direction:column;gap:15px;transition:transform .7s var(--ease),opacity .4s,visibility 0s .4s}.rail.out{transform:translate(0,-50%);opacity:1;visibility:visible;transition-delay:0s}
@media(min-width:1180px) and (min-height:560px){.rail{display:flex}}
.rail .spool{position:absolute;inset:0;width:100%;height:100%;overflow:visible;fill:none;stroke-linecap:round;pointer-events:none}.holes{stroke:#8a7b66;stroke-width:2.4;stroke-dasharray:.1 7}.rail .sewn{stroke:#a22f08;stroke-width:5}.rail .sheen{stroke:#ff8a3d;stroke-width:2.6;stroke-dasharray:5 3.4}.needle path{fill:#c9ced8;stroke:#5d6675;stroke-width:.7}.needle .eyelet{stroke:#333c4a;stroke-width:1.5;fill:none}
.thread .rail a{position:relative;display:grid;place-items:center;width:44px;height:38px;gap:0}.rail a::before{content:'';position:absolute;left:4px;top:1px;width:36px;height:36px;border-radius:50%;background:var(--cream);box-shadow:0 1px 2px #1b0d0d55,inset 0 0 0 1.5px var(--cream),inset 0 0 0 2.5px #d9c9b0;transition:transform .45s var(--ease),background .3s}.rail .ic{position:relative;width:20px;height:20px;transition:transform .45s var(--ease)}
.rail a:hover::before,.rail a:focus-visible::before{transform:scale(1.14)}.rail a:hover .ic{transform:scale(1.14) rotate(-6deg)}.rail [aria-current]::before{background:var(--orange);box-shadow:0 1px 3px #1b0d0d66,inset 0 0 0 1.5px var(--orange),inset 0 0 0 2.5px #ffb27e}.rail [aria-current] .f{fill:#fff;stroke:#ffd9bd}.rail [aria-current] .l{stroke:#fff}.rail [aria-current] .c{stroke:var(--orange)}.rail .past .f{fill:var(--orange);stroke:#ffb27e}.rail .past .l{stroke:var(--orange)}
.rail span{position:absolute;left:47px;top:50%;white-space:nowrap;padding:.36em .9em .42em 1em;background:var(--cream);color:var(--black);font:italic 400 21px/1.1 var(--display);letter-spacing:-.02em;box-shadow:0 2px 7px #1b0d0d3d;border-left:3px dashed var(--orange);opacity:0;visibility:hidden;transform:translate(-12px,-50%);transition:opacity .22s,transform .45s var(--ease),visibility 0s .22s}.rail a:hover span,.rail a:focus-visible span{opacity:1;visibility:visible;transform:translate(0,-50%);transition-delay:0s}
/* on small screens the same thread runs under the menu */
.hemline{position:absolute;left:0;bottom:-3px;width:100%;height:6px;overflow:visible;transform-origin:0 50%;transform:scaleX(0);pointer-events:none}.hemline path{stroke:var(--orange);stroke-width:4;vector-effect:non-scaling-stroke;fill:none}@media(min-width:1180px) and (min-height:560px){.hemline{display:none}}
/* the journey */
.scene .track:not(.holes){clip-path:inset(-60px calc(100% - var(--sewn,100%)) -60px 0)}.track.holes>path{stroke:#6d6152;stroke-width:3;stroke-dasharray:.1 9;transform:none}.scene .knot:last-of-type{transition:transform .5s var(--ease)}
.stops{position:absolute;left:0;right:0;top:101%;height:2.2em;margin:0;padding:0;list-style:none;font:italic 400 clamp(1.05rem,1.5vw,1.6rem)/1.1 var(--display);letter-spacing:-.02em}.stops li{position:absolute;top:0;transform:translate(-50%,14px);opacity:0;white-space:nowrap;transition:opacity .4s,transform .6s var(--ease)}.stops li.on{opacity:1;transform:translate(-50%,0)}.stops b{font-weight:400;color:var(--orange-ink,#b23205)}.thread .stops a{display:inline;border-bottom:2px dashed var(--orange)}.stops a:hover{color:var(--blue)}
.days{display:flex;align-items:baseline;justify-content:center;gap:.5em;margin:clamp(.4rem,1.2vw,1.2rem) auto clamp(1.8rem,3vw,3rem);font-size:clamp(1.05rem,1.3vw,1.45rem)}.days b{font:400 clamp(1.9rem,3vw,3.3rem)/1 var(--display);letter-spacing:-.04em;font-variant-numeric:lining-nums tabular-nums;min-width:4.4ch;text-align:right}.days.home b{color:#b23205}
.earlier .ic{width:2.1em;height:2.1em;margin-bottom:.35em}.earlier>a:hover .f{fill:var(--orange);stroke:#ffb27e}
@media(max-width:760px){.stops li:nth-child(n+2):nth-child(-n+4){display:none}.stops{top:103%}.days{margin-top:1.9rem;flex-wrap:wrap;gap:.1em .45em}.days b{min-width:0}}
@media(prefers-reduced-motion:reduce){.rail,.rail *{transition:none!important}}
.thread .rail a::after{display:none}.stops li:nth-child(3){top:.55em}.days{margin-top:clamp(1rem,2.2vw,2.4rem)}
@media(max-width:600px){.work-index nav{font-size:1rem}}
`;
