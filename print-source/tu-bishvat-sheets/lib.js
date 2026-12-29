const R=(n,f)=>[...Array(n)].map((_,i)=>f(i)).join('');
const at=(x,y,k,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})" stroke-width="${(W0/k).toFixed(1)}">${s}</g>`;let W0=10;
const tx=(t,x,y,z,o='')=>`<text x="${x}" y="${y}" font-family="Fr" font-size="${z}" text-anchor="middle" direction="rtl" fill="#111" stroke="none" ${o}>${t}</text>`;
const leafP='M0 0C30 -42 80 -36 100 0C80 36 30 42 0 0ZM12 0H72';
const lf=(x,y,k,a)=>at(x,y,k,`<path d="${leafP}"/>`,a);
const fl=(x,y,r)=>`<g transform="translate(${x} ${y})">${R(5,i=>`<ellipse cy="${-r}" rx="${r*.62}" ry="${r*.8}" transform="rotate(${i*72})"/>`)}<circle r="${r*.45}"/></g>`;
const smile=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><g fill="#111" stroke="none"><circle cx="-38" cy="-14" r="13"/><circle cx="38" cy="-14" r="13"/></g><path fill="none" stroke-width="${W0/k}" d="M-44 22Q0 72 44 22"/></g>`;
const sun=(x,y,r)=>R(14,i=>`<path d="M0 ${-r*1.2}V${-r*1.62}" transform="translate(${x} ${y}) rotate(${i*360/14})"/>`)+`<circle cx="${x}" cy="${y}" r="${r}"/>`+smile(x,y,r/100);
const cloud=(x,y,k)=>at(x,y,k,'<path d="M60 150C-10 150 -10 60 56 58C60 -20 180 -30 206 30C270 0 330 50 300 100C330 130 300 150 280 150Z"/>');
const ground=(y,b=2560)=>`<path d="M60 ${y}Q560 ${y-130} 1080 ${y-30}T2040 ${y-50}V${b-60}Q2040 ${b} 1980 ${b}H120Q60 ${b} 60 ${b-60}Z"/>`;
const crown='M-390 80C-560 90 -590 -130 -440 -210C-530 -400 -380 -560 -210 -520C-150 -700 110 -750 230 -620C400 -720 620 -590 590 -410C760 -330 750 -90 610 -50C580 110 420 200 290 130C180 250 0 230 -60 140C-170 240 -340 200 -390 80Z';
const trunk=h=>`<path d="M-140 ${h}C-60 ${h-120} -50 ${h*.45} -96 40H150C104 ${h*.45} 116 ${h-120} 210 ${h}C130 ${h-18} 100 ${h+30} 20 ${h+6}C-50 ${h+30} -70 ${h-18} -140 ${h}Z"/><path fill="none" d="M4 ${h-100}Q30 ${h*.6} 16 260M74 ${h-150}Q60 ${h*.6} 78 330"/>`;
const tree=(x,y,k,h,inn='')=>at(x,y,k,trunk(h)+`<path d="${crown}"/>`+inn);
// fruit, each in about a 200 unit box around 0,0
const FR={
apricot:`<circle r="86" cy="10"/><path fill="none" d="M4 -74Q-46 10 6 94"/><g transform="translate(6 -76) rotate(-30)"><path d="${leafP}"/></g>`,
plum:`<ellipse rx="76" ry="92" cy="10"/><path fill="none" d="M0 -80Q38 10 0 100M0 -80V-116"/>`,
date:`<rect x="-50" y="-80" width="100" height="180" rx="50"/><path fill="none" d="M-18 -44V54M17 -34V62M0 -80V-116"/>`,
fig:`<path d="M0 -112C16 -70 90 -30 90 34C90 82 48 102 0 102S-90 82 -90 34C-90 -30 -16 -70 0 -112Z"/><path fill="none" d="M-36 -10Q-60 34 -38 76M36 -10Q60 34 38 76M0 -42V78"/>`,
pome:`<path d="M-34 -78L-52 -128L-20 -106L0 -134L20 -106L52 -128L34 -78"/><circle r="92" cy="8"/><path d="M-40 -14C-10 -44 50 -36 58 4C62 50 10 76 -28 56C-58 40 -60 6 -40 -14Z"/><circle cx="-18" cy="6" r="13"/><circle cx="16" cy="-8" r="13"/><circle cx="34" cy="20" r="13"/><circle cx="4" cy="30" r="13"/><circle cx="-26" cy="36" r="11"/>`,
orange:`<circle r="90" cy="8"/><path fill="none" d="M-10 -74Q0 -64 12 -74"/><path d="M0 -76V-104"/><g transform="translate(2 -88) rotate(-22)"><path d="${leafP}"/></g><g fill="#111" stroke="none"><circle cx="-34" cy="22" r="5"/><circle cx="24" cy="44" r="5"/><circle cx="34" cy="-8" r="5"/><circle cx="-10" cy="60" r="5"/></g>`,
grape:`<path d="M0 -84V-128"/><g transform="translate(0 -96) rotate(-24)"><path d="${leafP}"/></g>${[[-60,-54],[0,-60],[60,-54],[-32,-6],[32,-6],[-62,2],[62,2],[0,42],[-34,48],[34,48],[0,92]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="33"/>`).join('')}`,
olive:`<path fill="none" d="M-110 -70Q0 -110 116 -66"/>${[[-90,-78,200],[-40,-94,240],[30,-96,300],[88,-78,340]].map(([x,y,a])=>`<path transform="translate(${x} ${y}) rotate(${a}) scale(.8 .6)" d="${leafP}"/>`).join('')}<path d="M-46 -90V-50M48 -88V-34"/><ellipse cx="-46" cy="6" rx="42" ry="56"/><ellipse cx="48" cy="24" rx="42" ry="56"/>`,
wheat:`<path fill="none" d="M0 110V-60"/>${R(4,i=>`<ellipse cx="-24" cy="${-50+i*36}" rx="15" ry="27" transform="rotate(-28 -24 ${-50+i*36})"/><ellipse cx="24" cy="${-50+i*36}" rx="15" ry="27" transform="rotate(28 24 ${-50+i*36})"/>`)}<ellipse cy="-92" rx="15" ry="30"/>`,
barley:`<path fill="none" d="M0 110V-40M-30 -40L-70 -132M-14 -60L-28 -138M0 -90V-142M14 -60L28 -138M30 -40L70 -132M-34 -4L-84 -84M34 -4L84 -84"/>${R(4,i=>`<ellipse cx="-20" cy="${-30+i*32}" rx="13" ry="25" transform="rotate(-24 -20 ${-30+i*32})"/><ellipse cx="20" cy="${-30+i*32}" rx="13" ry="25" transform="rotate(24 20 ${-30+i*32})"/>`)}<ellipse cy="-66" rx="13" ry="27"/>`,
apple:`<path d="M0 -58C-40 -92 -104 -62 -96 10C-90 74 -40 116 0 94C40 116 90 74 96 10C104 -62 40 -92 0 -58Z"/><path fill="none" d="M0 -58Q2 -96 22 -112"/><g transform="translate(10 -86) rotate(-14) scale(.8)"><path d="${leafP}"/></g>`};
const can=`<path d="M-6 26C-92 -24 -92 112 -4 98"/><path fill="none" d="M-8 52C-46 30 -46 82 -6 74"/><path d="M0 0H140L152 134H-10Z"/><path d="M-10 -16H150V4H-10Z"/><path d="M142 92L238 12L258 34L150 124Z"/><path d="M220 -8L282 46L262 64L202 8Z"/><circle cx="66" cy="66" r="26"/>`;
const pot=`<path d="M-100 60H100L76 220H-76Z"/><path d="M-116 26H116V76H-116Z"/>`;
const sprout=`<path fill="none" d="M0 30V-60"/><g transform="translate(0 -34) rotate(-36)"><path d="${leafP}"/></g><g transform="translate(0 -20) rotate(-144)"><path d="${leafP}"/></g>`;
const seedl=sprout+`<path d="M0 -60C-46 -92 -36 -148 0 -176C36 -148 46 -92 0 -60Z"/><path fill="none" d="M0 -176V-90"/>`;
const bfly=`<path d="M0 0C-90 -110 -150 -10 -20 20C-110 50 -70 130 0 40C70 130 110 50 20 20C150 -10 90 -110 0 0Z"/><path fill="none" d="M0 -20V70M0 -20L-26 -66M0 -20L26 -66"/><circle cx="-62" cy="-18" r="14"/><circle cx="62" cy="-18" r="14"/>`;
const bee=`<path d="M-10 -40C-70 -130 -130 -90 -50 -30ZM20 -40C20 -140 100 -130 50 -30Z"/><ellipse rx="96" ry="60" cy="12"/><path fill="none" d="M-30 -44Q-14 12 -30 68M14 -46Q30 12 14 70"/><circle cx="104" cy="4" r="44"/><path fill="none" d="M96 -38Q96 -70 76 -84M120 -36Q134 -66 124 -86"/><g fill="#111" stroke="none"><circle cx="96" cy="0" r="7"/><circle cx="124" cy="0" r="7"/></g><path fill="none" d="M94 18Q110 32 126 18"/><path d="M-94 4L-126 12L-94 22"/>`;
const basket=(w,h)=>`<path fill="none" d="M${-w*.8} 0C${-w*.7} ${-h*1.5} ${w*.7} ${-h*1.5} ${w*.8} 0"/>`;
const basketF=(w,h)=>`<path d="M${-w} 0H${w}L${w*.76} ${h}Q${w*.74} ${h+20} ${w*.68} ${h+20}H${-w*.68}Q${-w*.74} ${h+20} ${-w*.76} ${h}Z"/><path fill="none" d="M${-w*.93} ${h*.34}H${w*.93}M${-w*.85} ${h*.67}H${w*.85}${R(6,i=>`M${-w*.72+i*w*.288} 0L${-w*.55+i*w*.22} ${h+18}`)}"/><rect x="${-w-26}" y="-34" width="${w*2+52}" height="66" rx="33"/>`;
const bunny=(x,y,h)=>`<image href="bunny.png" x="${x}" y="${y}" width="${h*.484}" height="${h}"/>`;
const badge=(x,y,h)=>{const X=x+h*.242,Y=y+h*.7;return `<g stroke-width="7">${R(10,i=>`<path d="M0 ${-h*.041}V${-h*.058}" transform="translate(${X} ${Y}) rotate(${i*36})"/>`)}<circle cx="${X}" cy="${Y}" r="${h*.034}"/></g>`};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// perfect maze: exactly one way through. in at the top right, out at the bottom left
function maze(c,r,x,y,sz,seed){const g=rng(seed),V=[...Array(r)].map(()=>Array(c).fill(0)),E=new Set(),st=[[c-1,0]];V[0][c-1]=1;
while(st.length){const[a,b]=st[st.length-1],n=[[1,0],[-1,0],[0,1],[0,-1]].map(([i,j])=>[a+i,b+j]).filter(([i,j])=>i>=0&&j>=0&&i<c&&j<r&&!V[j][i]);if(!n.length){st.pop();continue}const q=n[g()*n.length|0];V[q[1]][q[0]]=1;E.add([a,b,...q].join());E.add([...q,a,b].join());st.push(q)}
let d='';for(let j=0;j<r;j++)for(let i=0;i<c;i++){if(i<c-1&&!E.has([i,j,i+1,j].join()))d+=`M${x+(i+1)*sz} ${y+j*sz}v${sz}`;if(j<r-1&&!E.has([i,j,i,j+1].join()))d+=`M${x+i*sz} ${y+(j+1)*sz}h${sz}`}
d+=`M${x} ${y}H${x+(c-1)*sz}M${x+c*sz} ${y}V${y+r*sz}H${x+sz}M${x} ${y+r*sz}V${y}`;
const D={'c':0},Q=[[c-1,0]],P={[(c-1)+','+0]:null};while(Q.length){const[a,b]=Q.shift();for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(a+i)+','+(b+j);if(E.has([a,b,a+i,b+j].join())&&!(k in P)){P[k]=a+','+b;Q.push([a+i,b+j])}}}
let k='0,'+(r-1),len=0;while(k){len++;k=P[k]}(window.MZ=window.MZ||[]).push([c,r,Object.keys(P).length,len]);return `<path fill="none" stroke-width="13" stroke-linecap="square" d="${d}"/>`}
