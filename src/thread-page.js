import { icon } from './icons.js';
// The page itself. Pictures come in several sizes and formats, and the browser picks.
const set = (n, ws, f) => ws.map(w => `img/thread/${n}-${w}.${f} ${w}w`).join(', ');
export const fill = (p, n, ws) => { p.querySelector('source').srcset = set(n, ws, 'avif'); const i = p.querySelector('img'); i.srcset = set(n, ws, 'webp'); i.src = `img/thread/${n}-${ws.at(-1)}.webp`; return i; };
const pic = (n, ws, sizes, w, h, alt, cls, now, id) => `<picture><source type="image/avif" sizes="${sizes}"${now ? ` srcset="${set(n, ws, 'avif')}"` : ''}><img${id ? ` id="${id}"` : ''} width="${w}" height="${h}" sizes="${sizes}" alt="${alt}"${cls ? ` class="${cls}"` : ''}${now ? ` srcset="${set(n, ws, 'webp')}" src="img/thread/${n}-${ws.at(-1)}.webp" fetchpriority="high"` : ` data-pic="${n}" data-w="${ws}"`} decoding="async"></picture>`;
export const page = cvLink => ({
  defs: `<svg xmlns="http://www.w3.org/2000/svg" class="defs" width="0" height="0" aria-hidden="true"><defs>
<symbol id="file" viewBox="0 0 24 24"><path d="M6 2H14L19 7V22H5V2ZM14 2V8H19M8.5 12H15M8.5 16H15"/></symbol>
<symbol id="email" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="3.5"/><path d="m3 6 9 7 9-7"/></symbol>
<symbol id="pin" viewBox="0 0 24 24"><path d="M20 10C20 15 12 22 12 22S4 15 4 10A8 8 0 1 1 20 10Z"/><circle cx="12" cy="10" r="2.5"/></symbol>
<symbol id="clipboard" viewBox="0 0 24 24"><rect width="13" height="15" x="8" y="7" rx="2"/><path d="M16 7V4Q16 2 14 2H5Q3 2 3 4V15Q3 17 5 17H8"/></symbol>
<symbol id="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2V4M12 20V22M2 12H4M20 12H22M5 5 6 6M18 18 19 19M5 19 6 18M18 6 19 5"/></symbol>
<symbol id="pause" viewBox="0 0 24 24"><path d="M8 5V19M16 5V19" stroke-width="3"/></symbol>
<symbol id="play" viewBox="0 0 24 24"><path d="M6 4V20L20 12Z" fill="currentColor"/></symbol>
<symbol id="linkedin" viewBox="0 0 24 24"><path stroke="none" fill="currentColor" fill-rule="evenodd" d="M3 1H21Q23 1 23 3V21Q23 23 21 23H3Q1 23 1 21V3Q1 1 3 1ZM5 9V19H8V9ZM4.8 6a1.7 1.7 0 1 0 3.4 0 1.7 1.7 0 1 0-3.4 0ZM10 9V19H13V14Q13 11.6 14.8 11.6Q16.4 11.6 16.4 14V19H19.4V13.3Q19.4 8.7 15.8 8.7Q14 8.7 13 10.3V9Z"/></symbol>
<symbol id="github" viewBox="0 0 24 24"><path stroke="none" fill="currentColor" d="M12 .9a11.3 11.3 0 0 0-3.57 22c.57.1.78-.25.78-.55v-2.13c-3.16.69-3.82-1.35-3.82-1.35-.52-1.31-1.27-1.66-1.27-1.66-1.03-.7.08-.7.08-.7 1.14.08 1.74 1.17 1.74 1.17 1.02 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.5-2.52-.29-5.17-1.24-5.17-5.6 0-1.24.44-2.24 1.17-3.04-.12-.29-.5-1.43.11-2.99 0 0 .96-.31 3.12 1.15a10.85 10.85 0 0 1 5.68 0c2.16-1.46 3.11-1.15 3.11-1.15.62 1.56.23 2.71.12 2.99.73.8 1.17 1.8 1.17 3.04 0 4.37-2.66 5.31-5.19 5.59.41.36.78 1.05.78 2.12v3.13c0 .31.2.66.78.55A11.3 11.3 0 0 0 12 .9Z"/></symbol>
<symbol id="resetIcon" viewBox="0 0 24 24"><path d="M3.5 11a8.5 8.5 0 1 1 2 7M3.5 4v7h7"/></symbol>
<symbol id="check" viewBox="0 0 24 24"><path d="M4 12l5 5L20 6"/></symbol>
<symbol id="download" viewBox="0 0 24 24"><path d="M12 2v14m-6-6 6 6 6-6M2 16v4q0 2 2 2h16q2 0 2-2v-4"/></symbol>
</defs></svg>
`,
  head: `<a href="#projects" class="skip">Skip to work</a>
<header id="topbar">
 <div class="head">
  <a class="logo" href="#home" aria-label="Shivanshu Kaushik, home"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 72" fill="currentColor"><path d="M38 6L38 17H37C35 9 30 5 22 5C8 5 6 17 16 23L31 30C51 39 39 61 21 59Q14 59 6 55L5 43H6C10 56 17 57 24 57C36 57 40 43 28 38L15 32C-2 24 4 3 24 3Q31 3 38 6ZM34 13H52V14Q47 14 47 19V41L69 20Q74 14 65 14V13H81V14Q77 14 71 20L54 36L77 64Q79 67 84 67V68H71L49 40L47 43V62Q47 67 53 67V68H34V67Q40 67 40 62V19Q40 14 34 14Z"/><path d="M2 60L18 49M39 42C55 36 68 41 83 29" stroke="#f45218" stroke-width="3.5" stroke-linecap="round" fill="none"/></svg></a>
  <nav aria-label="Main">
   <a href="#projects">Work</a><a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
  </nav>
  <a class="resume" ${cvLink} aria-label="Download résumé as PDF">Résumé <svg aria-hidden="true"><use href="#download"/></svg></a>
 </div>
  <svg class="hemline" viewBox="0 0 1000 6" preserveAspectRatio="none" aria-hidden="true"><path d="M0 3H1000"/></svg>
</header>
<nav class="rail" aria-label="Along the thread">
 <svg class="spool" aria-hidden="true"><path class="holes"/><path class="sewn"/><path class="sheen"/><g class="needle"><path d="M0 -34C2.6 -32 2.6 -26 2 -20L.5 3H-.5L-2 -20C-2.6 -26 -2.6 -32 0 -34Z"/><path class="eyelet" d="M0 -30V-24"/></g></svg>
 ${[['home', 'sheet', 'Start'], ['invoice', 'invoice', 'Invoice auditor'], ['xray', 'xray', 'Pneumonia detection'], ['parcel', 'parcel', 'Parcel inspection'], ['skills', 'skills', 'Skills'], ['experience', 'route', 'Mysore to Noida'], ['contact', 'letter', 'Say hello']].map(([id, ic, n]) => `<a href="#${id}">${icon(ic)}<span>${n}</span></a>`).join('')}
</nav>
`,
  flow: `
<section id="home" data-nav="home" aria-labelledby="name">
 <div class="cover">
   <div class="composition">
    <h1 id="name"><img class="first" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjIwIDE5NCA5MTAgMzA4IiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBmaWxsPSIjMTAwZDFhIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgo8dGl0bGU+U2hpdmFuc2h1PC90aXRsZT4KPHBhdGggZD0iTTE0OCAyMTFMMTU0IDI4N0gxNTJDMTQyIDI0MCAxMjUgMTk4IDk1IDE5OEM3MCAxOTggNTMgMjE5IDUzIDI0N0M1MyAyNzggNzcgMzAwIDEwOSAzMjRDMTUxIDM1NiAxNjUgMzc4IDE2NSA0MTRDMTY1IDQ2MiAxMzQgNTAwIDkxIDUwMEM2NyA1MDAgNDUgNDkyIDI3IDQ3OEwyMSAzODBIMjNDMzEgNDI5IDU1IDQ5NyA5MSA0OTdDMTE5IDQ5NyAxMzQgNDc0IDEzNCA0NDJDMTM0IDQxMSAxMTcgMzkxIDg1IDM2NUM0NCAzMzAgMjkgMzEwIDI5IDI3MUMyOSAyMjUgNTggMTk1IDk3IDE5NUMxMTcgMTk1IDEzNCAyMDQgMTQ4IDIxMVoiLz4KPHBhdGggaWQ9ImgiIGQ9Ik0xNTkgNDkzVjQ5MVExNzMgNDkxIDE3MyA0NjlWMjQ4UTE3MyAyMzEgMTYyIDIzMVYyMjlMMTk0IDIxNEgxOTVWMzQwQzIwNSAzMjAgMjIwIDMwNiAyMzUgMzA2QzI1NCAzMDYgMjYxIDMyNSAyNjEgMzQ5VjQ2OVEyNjEgNDkxIDI3NSA0OTFWNDkzSDIyM1Y0OTFRMjM1IDQ5MCAyMzUgNDY4VjM1NEMyMzUgMzMzIDIzMyAzMjEgMjIxIDMyMUMyMTEgMzIxIDE5OSAzMzcgMTk1IDM0OFY0NjlRMTk1IDQ5MSAyMDggNDkxVjQ5M1oiLz4KPHBhdGggZD0iTTI3MyA0OTNWNDkxUTI4NSA0OTAgMjg1IDQ2OVYzMzdRMjg1IDMyMCAyNzMgMzIwVjMxOEwzMDggMzAySDMwOVY0NjlRMzA5IDQ5MSAzMjMgNDkxVjQ5M1pNMjc3IDI2M0MyNzcgMjM3IDMxMyAyMzcgMzEzIDI2M1MyNzcgMjkwIDI3NyAyNjNaIi8+CjxwYXRoIGQ9Ik0zMTIgMzA3SDM2M1YzMDlDMzUwIDMwOSAzNTEgMzIyIDM1NSAzMzhMMzgyIDQ0MEw0MDQgMzQxUTQxMiAzMDkgMzk0IDMwOVYzMDdINDMxVjMwOVE0MTYgMzEyIDQwOSAzNDJMMzcxIDQ5N0gzNzBMMzI3IDMzNFEzMjEgMzExIDMxMiAzMDlaIi8+CjxwYXRoIGQ9Ik00NzIgMzc0VjMzNUM0NzIgMzE2IDQ2NyAzMDggNDU3IDMwOEM0NDYgMzA4IDQ0MCAzMTkgNDQyIDMzMUM0NDUgMzQ5IDQ0NSAzNjMgNDI5IDM2NEM0MTAgMzY0IDQxNSAzMzEgNDMyIDMxNUM0NDkgMjk4IDQ5NyAyOTggNDk3IDM0MlY0NjVDNDk3IDQ4NyA1MDkgNDg1IDUxNSA0NjdMNTE3IDQ2OEM1MTMgNDg3IDUwMSA0OTYgNDg4IDQ5NkM0NzMgNDk2IDQ3MiA0ODAgNDcyIDQ2MEM0NjEgNDgwIDQ0NyA0OTYgNDMwIDQ5NkM0MTAgNDk2IDQwMCA0NzYgNDA2IDQ0NkM0MTIgNDE0IDQzNiAzOTUgNDcyIDM3NFpNNDcyIDM3OEM0NDAgMzk5IDQzMSA0MjIgNDMxIDQ1MUM0MzEgNDY5IDQzNSA0NzggNDQ1IDQ3OEM0NTQgNDc4IDQ2NiA0NjQgNDcyIDQ1NFoiLz4KPHBhdGggZD0iTTUwNyA0OTRWNDkyUTUyMCA0OTEgNTIwIDQ3MFYzMzlRNTIwIDMyMiA1MDkgMzIyVjMyMEw1NDMgMzA1SDU0NFYzNDBDNTUyIDMyMCA1NjcgMzA2IDU4MSAzMDZDNjAxIDMwNiA2MDkgMzI3IDYwOSAzNDlWNDcwUTYwOSA0OTIgNjI0IDQ5MlY0OTRINTcyVjQ5MlE1ODQgNDkxIDU4NCA0NjlWMzUwUTU4NCAzMjEgNTcwIDMyMUM1NTkgMzIxIDU0OCAzMzQgNTQ0IDM0N1Y0NzBRNTQ0IDQ5MiA1NTggNDkyVjQ5NFoiLz4KPHBhdGggZD0iTTY5NCAzMTRMNjk3IDM2Nkg2OTVDNjg1IDMyOCA2NzQgMzA4IDY1OCAzMDhDNjQ1IDMwOCA2NDAgMzE5IDY0MCAzMzNDNjQwIDM1MiA2NTMgMzY1IDY3NCAzODVDNjk2IDQwNiA3MDQgNDIzIDcwNCA0NDVDNzA0IDQ3MyA2ODcgNDk5IDY2MSA0OTlRNjM5IDQ5OSA2MjMgNDg1TDYxOCA0MThINjIwQzYyOCA0NTcgNjQyIDQ5NSA2NjIgNDk1QzY3NSA0OTUgNjgyIDQ4MyA2ODIgNDY3QzY4MiA0NTAgNjc1IDQzNiA2NTMgNDE0QzYzMyAzOTQgNjIyIDM3NSA2MjIgMzUwQzYyMiAzMjUgNjM2IDMwNCA2NTkgMzA0UTY3NyAzMDQgNjk0IDMxNFoiLz4KPHVzZSBocmVmPSIjaCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTM2IDApIHNjYWxlKDEuMDE4IDEuMDA1KSIvPgo8cGF0aCBkPSJNODEyIDMxNEw4NDYgMzA0SDg0N0w4NDggNDQ4Qzg0OCA0NzIgODUyIDQ4MyA4NjQgNDgzQzg3NSA0ODMgODg2IDQ2NyA4OTEgNDQ5VjMzNVE4OTEgMzE4IDg4MCAzMThWMzE2TDkxNSAzMDRMOTE2IDQ1OFE5MTYgNDc4IDkyNyA0NzdWNDc5TDg5MiA0OTdIODkxVjQ1OUM4ODYgNDc2IDg3NCA0OTkgODU1IDQ5OUM4MzMgNDk5IDgyNCA0ODEgODI0IDQ0OEw4MjMgMzM0UTgyMyAzMTcgODEyIDMxNloiLz4KPC9zdmc+Cg==" alt="Shivanshu"> <img class="last" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjUyOCA1MjYgOTkzIDI4OSIgcHJlc2VydmVBc3BlY3RSYXRpbz0ibm9uZSIgZmlsbD0iIzEwMGQxYSIgZmlsbC1ydWxlPSJldmVub2RkIj4KPHRpdGxlPkthdXNoaWs8L3RpdGxlPgo8cGF0aCBkPSJNNTI5IDgwNVY4MDNDNTUzIDgwMSA1NjIgNzkzIDU3NCA3NjhMNjYyIDU4MFE2NzcgNTQ2IDY0NSA1NDZWNTQ0SDczOFY1NDZRNzA5IDU0NiA2OTAgNTgzTDY0NiA2NzdDNzEwIDYzMSA3NjggNTg5IDc4OCA1NjNRODAyIDU0NiA3ODMgNTQ2VjU0NEg4NDhWNTQ2QzgyMCA1NTAgNzY3IDU5NiA2OTYgNjQ3QzcwMSA2OTEgNzE0IDczOCA3MjkgNzc0UTc0MyA4MDMgNzc1IDgwMkM3NjAgODA5IDcyNCA4MDggNzA5IDc5N0M2OTMgNzg2IDY4NiA3NTUgNjY0IDY2OEw2NDQgNjgyTDYwOSA3NTlRNTg3IDgwMyA2MzcgODAzVjgwNVoiLz4KPHBhdGggZD0iTTg4NSA2MzdRODkyIDYzMSA5MTUgNjI2Qzg5NiA2NjkgODYzIDc0MyA4NTggNzcwQzg1NCA3OTkgODgzIDc2MiA4OTYgNzM5TDg5OCA3NDBDODg2IDc2OCA4NTggODA4IDgzOSA4MDJDODIwIDc5OSA4MzIgNzY2IDg1MyA3MTVDODI1IDc2MyA3OTggODA0IDc3MCA4MDRDNzI4IDgwNCA3MzcgNzQ4IDc3NCA2OThDODAwIDY2MiA4NDQgNjI4IDg2NiA2MjhRODgxIDYyNyA4ODUgNjM3Wk04NjggNjMxQzg0NCA2MzEgODIwIDY2MSA3OTggNjk3Qzc3NyA3MzEgNzU3IDc4NyA3ODYgNzg3QzgwOCA3ODcgODYxIDY5OCA4NzUgNjYwUTg4NSA2MzEgODY4IDYzMVoiLz4KPHBhdGggZD0iTTkwNSA2NjdDOTIwIDY0MyA5NDIgNjI2IDk2MSA2MjZDOTg4IDYyNiA5NjkgNjUyIDk1NyA2ODFDOTM2IDczMCA5MDYgNzk4IDkzNCA3ODZDOTU3IDc3NiAxMDAzIDY5MSAxMDI5IDYzMEwxMDU5IDYyOEMxMDI5IDY5NSA5OTAgNzg3IDEwMDggNzgyUTEwMTcgNzgzIDEwNDUgNzM3TDEwNDcgNzM4QzEwMjcgNzc2IDEwMDYgODA1IDk4OSA4MDJDOTYzIDgwMSA5ODAgNzU0IDk5NyA3MDhDOTYyIDc3MCA5MzYgODA0IDkxNCA4MDJDODc4IDgwMSA4OTggNzQ3IDk0MiA2NThDOTU4IDYyMiA5MjYgNjQ1IDkwNyA2NjhaIi8+CjxwYXRoIGQ9Ik0xMTMxIDY1MUMxMTM2IDYzNSAxMTMxIDYyOCAxMTIwIDYyOEMxMTAyIDYyOCAxMDkwIDY0NiAxMDkxIDY2MkMxMDkzIDY4OCAxMTI4IDcxNSAxMTI4IDc1MkMxMTI4IDc4MiAxMTAzIDgwNyAxMDcyIDgwN0MxMDQ3IDgwNyAxMDMwIDc5NiAxMDMwIDc3OEMxMDMwIDc2NSAxMDQyIDc1MyAxMDUxIDc1M0MxMDY3IDc1MyAxMDQ4IDc3NCAxMDU2IDc5M1ExMDYxIDgwNSAxMDc2IDgwNEMxMDkzIDgwNCAxMTAzIDc5MSAxMTAzIDc3NEMxMTAzIDc0NSAxMDY1IDcxNCAxMDY1IDY4MEMxMDY1IDY0OCAxMDk0IDYyNSAxMTIyIDYyNUMxMTYwIDYyNSAxMTY1IDY1MSAxMTQ5IDY2NEMxMTM5IDY3MiAxMTI1IDY3MCAxMTMxIDY1MVoiLz4KPHBhdGggZD0iTTExMjQgODA0TDEyMDggNTYyUTEyMTcgNTQzIDExOTUgNTQzTDExOTYgNTQxTDEyNTAgNTI4QzEyMjQgNTg2IDEyMDMgNjQzIDExODIgNzEwQzEyMDEgNjY3IDEyMzggNjI1IDEyNjMgNjI1QzEzMDQgNjI1IDEyODAgNjcyIDEyNjMgNzE2QzEyNTUgNzM4IDEyMjcgODAxIDEyNDggNzg1UTEyNjAgNzc5IDEyODEgNzQyTDEyODMgNzQzQzEyNjQgNzgyIDEyNDAgODA4IDEyMjEgODA1QzExOTkgODAyIDEyMTQgNzcwIDEyMzcgNzEyQzEyNTYgNjY0IDEyNjUgNjMyIDEyNDYgNjM4QzEyMjYgNjQzIDExOTQgNjg3IDExNzcgNzMwTDExNTYgODAyWiIvPgo8cGF0aCBkPSJNMTI5MCA2NjNDMTMwMiA2NDEgMTMyNCA2MjUgMTM0MSA2MjVDMTM2OSA2MjUgMTM1MyA2NTUgMTMzNiA2OTlDMTMyMSA3MzcgMTI5OCA4MDAgMTMyMyA3ODNRMTMzMyA3NzYgMTM0NyA3NDhMMTM0OSA3NDlDMTMzMSA3ODYgMTMxMyA4MDUgMTI5NSA4MDNDMTI2MSA4MDEgMTMwNSA3MjMgMTMyNSA2NThDMTMzNyA2MTggMTMwNCA2NDYgMTI5MiA2NjRaTTEzMzkgNTg1QzEzNDMgNTYyIDEzNzMgNTU0IDEzNzkgNTc4QzEzODIgNjAyIDEzMzcgNjE4IDEzMzkgNTg1WiIvPgo8cGF0aCBkPSJNMTM0MCA4MDRMMTQyOCA1NjJRMTQzNyA1NDMgMTQxNSA1NDJMMTQxNiA1NDBMMTQ3MSA1MjhDMTQ0MCA1OTQgMTQyMiA2MzcgMTM5OSA3MDdDMTQyNyA2ODUgMTQ1OCA2MjUgMTQ5NyA2MjVDMTUyOSA2MjUgMTUyMyA2NjMgMTQ4MCA2NjlDMTQ5NSA2NTggMTQ5MiA2MzQgMTQ3NiA2NDFDMTQ1NiA2NDggMTQzMCA2ODggMTQxMCA3MDJDMTQ2MSA2OTYgMTQ0MCA4MDYgMTQ4NSA4MDJDMTQ5OSA4MDEgMTUxMCA3ODYgMTUxNyA3NzFMMTUxOSA3NzJDMTUwNCA4MDYgMTQ3OSA4MTMgMTQ2MSA4MTNDMTQxNiA4MTMgMTQyOSA3MzYgMTQwNCA3MDdMMTM5NyA3MTNRMTM4MyA3NTkgMTM3NCA4MDJaIi8+Cjwvc3ZnPgo=" alt="Kaushik"></h1>
    <div class="wings" aria-hidden="true">${pic('king', [480, 800, 1200, 1585], '(max-width:600px) 68vw, 53vw', 1585, 992, '', '', true, 'king')}</div>
   </div>
   <div class="intro">
    <p><strong>Specialist Programmer at Infosys</strong><br>AI agents &amp; computer vision</p>
    <a href="#projects" class="action">Explore my work</a>
   </div>
   <div class="footline">
    <span><svg aria-hidden="true"><use href="#pin"/></svg> Noida, India</span>
    <a href="#projects" id="unravel"><i class="knot"></i>Scroll to unravel</a>
    <div><a href="https://github.com/Shivanshu-Kaushik" target="_blank" rel="noopener">GitHub</a><a href="https://www.linkedin.com/in/shivanshu-kaushik/" target="_blank" rel="noopener">LinkedIn</a></div>
   </div>
 </div>
 <svg class="cord" aria-hidden="true"><path id="lead"/><use href="#lead"/><use href="#lead"/></svg>
</section>
<section id="projects" data-nav="projects" aria-labelledby="work">
 <svg class="cord" aria-hidden="true"><path id="seam"/><use href="#seam"/><use href="#seam"/></svg>
 <div class="work-index wrap">
   <h2 id="work">Selected <em>work</em><i class="knot"></i></h2>
   <nav aria-label="Jump to a project"><a href="#invoice">${icon('invoice')}Invoice auditor</a><a href="#xray">${icon('xray')}X-ray analysis</a><a href="#parcel">${icon('parcel')}Parcel inspection</a></nav>
 </div>
 <article id="invoice" aria-labelledby="invoiceTitle">
  <div class="project wrap">

   <div class="description">
    <p class="micro">Infosys &nbsp; / &nbsp; Training capstone</p>
    <h3 id="invoiceTitle">AI Invoice<br><em>Auditor</em></h3>
    <p class="sr">Which item did the supplier overcharge for?</p>
    <p>I connected four AI agents to read invoices, check prices against purchase orders and flag errors. I built the dashboard where reviewers correct them.</p>
    <ul class="tags"><li>Python</li><li>Google ADK</li><li>LangGraph</li><li>A2A</li><li>Streamlit</li></ul>
   </div>
   <figure class="demo invoiceDemo">
    <div class="receipts">
     <div class="receipt order">
 <b>Purchase order</b><i class="barcode"></i>
 <div class="row"><span>Sensor</span><span>₹6,000</span></div>
 <div class="row"><span>Lens</span><span>₹4,000</span></div>
 <div class="row"><span>Mount</span><span>₹2,000</span></div>
 <strong>₹12,000</strong>
</div>
     <div class="receipt bill">
 <b>Invoice</b><i class="barcode"></i>
 <button class="row" aria-label="Check sensor price"><span>Sensor</span><span>₹6,000</span></button>
 <button class="row" aria-label="Check lens price"><span>Lens</span><span>₹4,000</span></button>
 <button class="row" aria-label="Check mount price"><span>Mount</span><span id="charge">₹2,500</span></button>
 <strong id="total">₹12,500</strong>
</div>
     <svg class="bridge" aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none"><path id="st0" d="M25 9Q50 24 75 12" pathLength="100"/><use href="#st0"/></svg>
<svg class="bridge" aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none"><path id="st1" d="M25 9Q50 24 75 12" pathLength="100"/><use href="#st1"/></svg>
<svg class="bridge" aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none"><path id="st2" d="M25 9Q50 24 75 12" pathLength="100"/><use href="#st2"/></svg>
     <svg class="bow" aria-hidden="true" viewBox="0 0 330 120"><path id="tie" pathLength="1" d="M8 91C66 116 133 100 166 44C134 66 73 22 111 7C138 -5 155 39 166 44C172 13 204 1 218 8C252 26 192 56 166 44C206 103 252 60 300 92C311 99 322 99 327 91"/><use href="#tie"/><use href="#tie"/></svg>
    </div>
    <figcaption>
     <div class="sampleLine"><strong>Can you spot the ₹500 difference?</strong><button id="fix" class="action">Show me</button></div>
     <p id="auditResult" role="status">Choose a line on the sample invoice to check its price.</p>
     <div class="steps" role="group" aria-label="Explore the four stages of the audit"><button aria-pressed="false">Extract</button><button aria-pressed="false">Compare</button><button aria-pressed="false">Check</button><button aria-pressed="false">Report</button></div>
    </figcaption>
   </figure>
   <a class="next" href="#xray">Next project <em>Pneumonia Detection</em></a>
  </div>
 </article>
 <article id="xray" class="night" aria-labelledby="xrayTitle">
  <div class="project wrap">

   <div class="description">
    <p class="micro">IBM &nbsp; / &nbsp; Project internship</p>
    <h3 id="xrayTitle">Pneumonia<br><em>Detection</em></h3>
    <p class="sr">Can a model flag signs of pneumonia in a chest X-ray?</p>
    <p>I prepared DICOM scans for training and validation, then trained a DenseNet121 classifier. I built a Streamlit app that lets you upload an X-ray and see the prediction.</p>
    <ul class="tags"><li>TensorFlow</li><li>Keras</li><li>OpenCV</li><li>Streamlit</li></ul>
    <a class="source" href="https://github.com/Shivanshu-Kaushik/Pneumonia-Detection" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#github"/></svg> View code on GitHub</a>
   </div>
   <figure class="demo xrayDemo">
    <div class="scan">
     ${pic('xray', [360, 716], '(max-width:850px) min(92vw,416px), 34vw', 716, 724, 'Illustrative chest X-ray with a movable contrast divider', '', false, '')}
     ${pic('xray', [360, 716], '(max-width:850px) min(92vw,416px), 34vw', 716, 724, '', 'processed', false, '')}
     <span class="divider"><i class="knot"></i></span>
     <input id="split" type="range" aria-label="Compare original and high-contrast X-ray" min="0" max="100" value="48">
    </div>
    <figcaption>
     <div class="sampleLine"><span>Original</span><span>Processed</span></div>
     <p>Drag the thread to compare contrast on an illustration.</p>
     <div class="actions"><button class="view" aria-pressed="false">Show X-ray sample</button><button id="resetSplit" class="reset"><svg aria-hidden="true"><use href="#resetIcon"/></svg> Reset</button></div>
    </figcaption>
   </figure>
   <a class="next" href="#parcel">Next project <em>Conveyor Belt Inspection</em></a>
  </div>
 </article>
 <article id="parcel" aria-labelledby="parcelTitle">
  <div class="project wrap">

   <div class="description">
    <p class="micro">UPES &nbsp; / &nbsp; Computer vision</p>
    <h3 id="parcelTitle">Conveyor Belt<br><em>Inspection</em></h3>
    <p class="sr">Can you spot a crushed corner on a moving parcel?</p>
    <p>I built a dataset of manufacturing defects and trained a ResNet34 model to spot damage in real time. I processed images to reduce blur and uneven lighting.</p>
    <ul class="tags"><li>ResNet34</li><li>OpenCV</li><li>Python</li><li>Pandas</li></ul>
    <a class="source" href="https://github.com/Shivanshu-Kaushik/Damaged-object-detection-on-convare-belt" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#github"/></svg> View code on GitHub</a>
   </div>
   <figure class="demo" id="boxDemo">
    <div class="boxArt">
     ${pic('parcel', [360, 724], '(max-width:850px) min(92vw,416px), 34vw', 724, 724, 'A cardboard parcel on blue conveyor rollers', '', false, '')}
     <div class="target" hidden><i class="knot"></i></div>
    </div>
    <figcaption>
     <div class="sampleLine"><strong>Can you spot the crushed corner?</strong><button class="action" id="reveal" aria-pressed="false">Show damage</button></div>
     <div class="sliders">
      <label><span>Motion blur</span><input id="blur" type="range" aria-label="Motion blur" min="0" max="9" step=".5" value="0"><output for="blur" id="blurValue">0 px</output></label>
      <label><span>Lighting</span><input id="light" type="range" aria-label="Lighting" min="30" max="170" value="100"><output for="light" id="lightValue">100%</output></label>
     </div>
     <div class="actions"><button class="view" aria-pressed="false">Show parcel sample</button><button class="reset" id="resetParcel" aria-label="Reset inspection"><svg aria-hidden="true"><use href="#resetIcon"/></svg> Reset</button></div>
    </figcaption>
   </figure>
   <a class="next" href="#skills">Explore <em>Skills</em></a>
  </div>
 </article>
</section>
<section id="skills" data-nav="skills" class="night" aria-labelledby="tools">
 <div class="wrap skill-scene">
  <h2 id="tools">Skills<i class="knot"></i></h2>
  <div class="loom">
   <div class="skillsList" role="group" aria-label="Choose a skill group">
    <button aria-pressed="false" data-stack="LangGraph, LangChain, Google ADK, A2A, MCP, RAG, AWS Bedrock" data-project="invoice" data-title="See the invoice auditor"><span>AI agents</span></button>
    <button aria-pressed="true" data-stack="TensorFlow, Keras, OpenCV, Pandas" data-project="xray" data-title="See the X-ray project"><span>Computer vision</span></button>
    <button aria-pressed="false" data-stack="Python, SQL, C++, C" data-project="parcel" data-title="See parcel inspection"><span>Languages</span></button>
    <button aria-pressed="false" data-stack="FastAPI, Streamlit, Docker, PostgreSQL, Redis, Qdrant, Git" data-project="invoice" data-title="See the invoice auditor"><span>Apps &amp; data</span></button>
   </div>
   <div class="weave" aria-hidden="true">
    ${pic('agents', [360, 640], '(max-width:720px) 88vw, 50vw', 640, 440, '', 'agents', false, '')}
    ${pic('eye', [360, 612], '(max-width:720px) 88vw, 50vw', 612, 412, '', 'visible eye', false, '')}
    ${pic('code', [320, 610], '(max-width:720px) 60vw, 34vw', 610, 520, '', 'code', false, '')}
    ${pic('apps', [320, 638], '(max-width:720px) 60vw, 38vw', 638, 510, '', 'apps', false, '')}
   </div>
   <svg class="cord" aria-hidden="true"><path id="fiber"/><use href="#fiber"/><use href="#fiber"/></svg>
  </div>
  <div class="toolbelt" aria-live="polite" aria-atomic="true">
   <ul id="stack" class="tags"><li>TensorFlow</li><li>Keras</li><li>OpenCV</li><li>Pandas</li></ul>
   <a id="skillLink" class="action" href="#xray">See the X-ray project</a>
  </div>
 </div>
</section>
<section id="experience" data-nav="experience" aria-labelledby="career">
 <h2 id="career">Experience<i class="knot"></i></h2>
 <figure class="scene" aria-label="A stitched metro line connects my two Infosys roles">
  ${pic('skyline', [800, 1400, 2172], '100vw', 2172, 540, 'Mysore Palace and the Noida skyline, embroidered in blue', '', false, '')}
  <svg class="train" viewBox="0 0 362 56" aria-hidden="true"><defs>
<linearGradient id="coach" x2="0" y2="1"><stop stop-color="#2562c0"/><stop offset=".21" stop-color="#fffef6"/><stop offset=".67" stop-color="#fffbef"/><stop offset=".87" stop-color="#88aceb"/><stop offset="1" stop-color="#153574"/></linearGradient>
<linearGradient id="glass" x2="1" y2="1"><stop stop-color="#296fcd"/><stop offset=".6" stop-color="#092455"/><stop offset=".65" stop-color="#325fc0"/><stop offset=".8" stop-color="#0e2f67"/></linearGradient>
<pattern id="hatch" patternUnits="userSpaceOnUse" width="4" height="9" patternTransform="rotate(25)"><path d="M0 0V9" stroke="#eee2bd" stroke-width="1"/></pattern></defs>
<g fill="#061944"><circle cx="21" cy="48" r="7"/><circle cx="84" cy="48" r="7"/><circle cx="132" cy="48" r="7"/><circle cx="194" cy="48" r="7"/><circle cx="244" cy="48" r="7"/><circle cx="311" cy="48" r="7"/></g><path id="carriage" d="M2 47V14Q2 6 14 6H308Q335 6 348 21L357 33Q365 47 342 49H9Z" fill="url(#coach)" stroke="#092766" stroke-width="3"/><path d="M2 37H334L357 32" stroke="#14419c" stroke-width="4" fill="none"/><path d="M327 13Q344 15 353 30H336Z" fill="#071d44"/><path d="M108 9V47M216 9V47" stroke="#142858" stroke-width="6"/><g transform="translate(10,0)"><rect x="0" y="17" width="14" height="16" rx="2" fill="url(#glass)"/><rect x="18" y="17" width="14" height="16" rx="2" fill="url(#glass)"/><rect x="36" y="17" width="14" height="16" rx="2" fill="url(#glass)"/><rect x="54" y="17" width="14" height="16" rx="2" fill="url(#glass)"/><rect x="72" y="17" width="14" height="16" rx="2" fill="url(#glass)"/><path d="M17 16V43H35V16M53 16V43H71V16" fill="none" stroke="#4362a6" stroke-width="1.6"/></g><g transform="translate(118,0)"><rect x="0" y="17" width="14" height="16" rx="2" fill="url(#glass)"/><rect x="18" y="17" width="14" height="16" rx="2" fill="url(#glass)"/><rect x="36" y="17" width="14" height="16" rx="2" fill="url(#glass)"/><rect x="54" y="17" width="14" height="16" rx="2" fill="url(#glass)"/><rect x="72" y="17" width="14" height="16" rx="2" fill="url(#glass)"/><path d="M17 16V43H35V16M53 16V43H71V16" fill="none" stroke="#4362a6" stroke-width="1.6"/></g><g transform="translate(226,0)"><rect x="0" y="17" width="14" height="16" rx="2" fill="url(#glass)"/><rect x="18" y="17" width="14" height="16" rx="2" fill="url(#glass)"/><rect x="36" y="17" width="14" height="16" rx="2" fill="url(#glass)"/><rect x="54" y="17" width="14" height="16" rx="2" fill="url(#glass)"/><rect x="72" y="17" width="14" height="16" rx="2" fill="url(#glass)"/><path d="M17 16V43H35V16M53 16V43H71V16" fill="none" stroke="#4362a6" stroke-width="1.6"/></g><use href="#carriage" fill="url(#hatch)" opacity=".12"/><path d="M4 6H314M8 46H338" stroke="#19326c" stroke-width="2"/><path d="M4 12H323" stroke="#ed6428" stroke-width="2.5"/><path d="M348 41L355 38" stroke="#ffe7ae" stroke-width="4" stroke-linecap="round"/></svg>
  <svg class="track holes" viewBox="0 0 1600 105" preserveAspectRatio="none" aria-hidden="true"><path d="M-5 41 C220 72 424 28 522 47 S725 120 826 58 C907 6 757 -13 769 42 C780 102 1064 25 1219 46 S1422 56 1605 34"/></svg>
  <svg class="track" viewBox="0 0 1600 105" preserveAspectRatio="none" aria-hidden="true"><path id="route" d="M-5 41 C220 72 424 28 522 47 S725 120 826 58 C907 6 757 -13 769 42 C780 102 1064 25 1219 46 S1422 56 1605 34"/><use href="#route"/><use href="#route"/></svg>
  <i class="knot"></i><i class="knot"></i>
  <ol class="stops"><li style="left:15%"><b>3 Aug</b></li><li style="left:33%">Agentic AI stream</li><li style="left:50%"><a href="#invoice">AI Invoice Auditor</a></li><li style="left:67%">Training complete</li><li style="left:84%"><b>17 Dec</b></li></ol>
 </figure>
 <p class="days wrap" role="status"><b>Day 1</b> <span>of training at Mysore DC</span></p>
 <div class="wrap">
  <div class="positions">
   <div><h3>Mysore DC</h3><strong>Specialist Programmer Trainee</strong><p>Infosys <span>3 Aug – 16 Dec 2026</span></p><a href="#invoice" class="textlink">Agentic AI training capstone</a></div>
   <div><h3>Noida DC</h3><strong>Specialist Programmer</strong><p>Infosys <span>17 Dec 2026 – Present</span></p><p class="current">Permanent role</p></div>
  </div>
  <div class="earlier">
   <div><h3>Earlier milestones</h3><a class="textlink" ${cvLink}>Résumé (PDF) <svg aria-hidden="true"><use href="#download"/></svg></a></div>
   <a href="#xray">${icon('xray')}<time>Jun – Aug 2025</time><strong>Project Intern · IBM</strong><span>Chest X-ray classification</span></a>
   <a href="#parcel">${icon('study')}<time>Aug 2022 – Jun 2026</time><strong>B.Tech in Computer Science · UPES</strong><span>Dehradun · AI and machine learning</span></a>
  </div>
 </div>
</section>
<section id="contact" data-nav="contact" aria-labelledby="hello">
 <div class="wrap">
  <div class="closing">
   <div class="tea" aria-hidden="true">
    ${pic('chai', [380, 724], '(max-width:720px) 304px, 38vw', 724, 724, '', '', false, '')}
    <svg viewBox="0 0 724 724" class="steam"><path id="curl" d="M432 343C418 247 694 267 585 135C532 58 691 -38 587 -161C529 -232 569 -262 648 -346"/><use href="#curl"/><use href="#curl"/></svg>
   </div>
   <div class="farewell">
    <h2 id="hello">Over <em>chai?</em></h2>
    <p>Working on an AI agent or a computer vision problem? I’d love to hear about it.</p>
    <a href="mailto:shivanshukaushik.23o9@gmail.com" class="action">Email me</a>
    <div class="mail"><a id="address" href="mailto:shivanshukaushik.23o9@gmail.com">shivanshukaushik.23o9@<wbr>gmail.com</a><button type="button" id="copy" title="Copy email address" aria-label="Copy email address"><svg aria-hidden="true"><use href="#clipboard"/></svg></button></div>
    <p id="copied" role="status"></p>
    <div class="social"><a href="https://www.linkedin.com/in/shivanshu-kaushik/" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#linkedin"/></svg> LinkedIn</a><a href="https://github.com/Shivanshu-Kaushik" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#github"/></svg> GitHub</a><a ${cvLink}><svg aria-hidden="true"><use href="#file"/></svg> Résumé</a></div>
   </div>
  </div>
  <footer><span>© 2026 Shivanshu Kaushik</span><button id="motion" aria-pressed="false"><svg aria-hidden="true"><use href="#pause"/></svg> <span>Pause motion</span></button><a href="#home">Back to top</a></footer>
 </div>
</section>
`,
});
