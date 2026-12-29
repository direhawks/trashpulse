const sceneCSS=`
button.compact{padding:0!important;display:block}
.compact svg{display:block;width:100%;height:auto;aspect-ratio:112/108}
.panorama{grid-column:1/-1;width:100%;height:auto;display:block;aspect-ratio:480/204}
.panorama [data-bin]{cursor:pointer}
.beacon-glow{opacity:.35}
@media(prefers-reduced-motion:no-preference){
 .live .beacon-glow{animation:amber-flash .936s linear infinite}
 .live .reflector{animation:amber-spin .936s linear infinite}
 .live .act,.playing .motion{animation:var(--fx) calc(var(--speed)*1.56) ease-in-out infinite;transform-box:fill-box;transform-origin:center}
 .playing .motion{animation-duration:calc(var(--speed)*2.2)}
}
@keyframes amber-flash{
 0%,100%{opacity:.08} 26%,77%{opacity:.24} 43%,59%{opacity:.62} 50%{opacity:1}
}
@keyframes amber-spin{
 0%,18%{transform:translateX(-3px);opacity:0}
 34%{transform:translateX(-2.6px);opacity:.75}
 50%{transform:translateX(0);opacity:1}
 66%{transform:translateX(2.6px);opacity:.75}
 82%,100%{transform:translateX(3px);opacity:0}
}
@keyframes ride{0%,100%{transform:translateX(-22px)}50%{transform:translateX(21px)}}
@keyframes flip{40%,66%{transform:scaleY(1)}52%{transform:scaleY(.04)}}
@keyframes swing{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(14deg)}}
@keyframes dump{0%,12%,95%,100%{transform:none}48%,64%{transform:translateY(6px) rotate(-112deg)}}
@keyframes flow{to{transform:translateX(-58px)}}
@keyframes beam{50%{transform:translateY(29px)}}
@keyframes drive{0%,100%{transform:translateX(-9px)}50%{transform:translateX(10px)}}
@keyframes tilt{45%,65%{transform:rotate(9deg)}}
@keyframes tipper{0%,16%,95%,100%{transform:none}38%{transform:translate(-5px,-40px)}58%,70%{transform:translate(-46px,-71px) rotate(-144deg)}}
@keyframes blink{50%{opacity:.18}}
`;

function compact(n,i,c,name,left,date,d,da,showLight,led,active,slot){
const D='#111b2b',W='#fff7e6',Y='#ffd173',F=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),q=(x,y,w,h,c,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`,o=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,p=(d,c,s='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`,l=(d,s,w=2)=>p(d,'none',s,w),t=(y,v,size=12,c=W,b=600,x=56)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" font-size="${size}" font-weight="${b}">${String(v).replaceAll('&','&amp;')}</text>`,a=(body,origin='center')=>`<g class="act" style="transform-origin:${origin}">${body}</g>`,wheel=x=>o(x,99,6,D)+o(x,99,3,W);
 const title=t(18,name,12,c),number=t(40,left,16),when=t(56,date,12,'#d0d5e0',400),chip=q(13,5,86,18,c,4)+t(18,name,12,D),std=chip+number+when;
 const sky=[0,3,5,6].includes(n)&&F(12,j=>q(j*10,66+j*19%20,9,40,'#ffffff20',0)+q(j*10+3,72+j*19%20,3,4,Y,0));
 const m=(fx,body,origin='center')=>a(body,origin).replace('style="','style="--fx:'+fx+';');
 const h=(x,y,k,s)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
 const red='#ff6252',steel='#aebfd1',green='#4fd68e',ice='#6ce0ff';
 const goods=n<4?[]:(compact.goods??=[
 p('M9 10L6 3L13 5L18 2L15 10Q32 29 13 29Q-7 29 9 10','#414d5f',W,1.3)+l('M7 10H17',Y,3)+l('M8 16L6 22','#99abc1'),
 p('M12 10C-2 2 -2 23 7 28L12 27L17 28C28 19 25 3 12 10',red)+p('M12 8Q11 0 22 1Q21 8 12 8',green)+l('M6 14L5 18',W),
 p('M8 4H16V9Q23 13 20 17L19 20Q24 29 17 29H7Q0 29 5 20L4 17Q1 13 8 9Z',ice)+q(7,1,10,5,red)+q(4,14,16,8,W)+q(7,16,9,4,'#168aca'),
 p('M4 28L2 6H14V13H19V5H22V28Z','#f5824c')+q(3,10,13,16,'#ff9344')+q(7,1,10,6,Y)+q(6,15,12,8,W)+o(12,19,3,'#e26f3d'),
 p('M1 9L12 3L24 9V24L12 30L1 24Z','#d68643')+p('M1 9L12 3L24 9L12 15Z','#ffda91')+p('M12 15L24 9V24L12 30Z','#aa542b')+p('M5 6L17 13V20L21 18V10L9 5Z',W),
 q(0,7,21,23,steel,1)+q(3,3,21,24,W,1)+q(6,6,15,4,'#334d70',0)+q(6,13,7,10,'#5790c4',0)+F(3,j=>q(15,13+j*4,6,2,D,0)),
 q(3,3,18,25,steel,4)+q(3,8,18,16,red,1)+q(5,1,14,3,W)+q(5,27,14,2,W)+p('M4 20L20 10V14L4 24Z',W),
 p('M9 3H15V12Q21 15 20 20V29H4V20Q3 15 9 12Z',green)+q(8,1,8,4,Y)+q(4,17,16,9,'#f9e3a8')+l('M7 16L7 25','#fff9')
 ]);
 const obj=(j,x,y,k=1)=>h(x,y,k,goods[i*2+j%2]);
 const pair=(x,y,k)=>h(x,y,k,obj(0,0,0)+obj(1,27,0));
 const road=n>=3&&q(0,102,112,6,'#4e5867')+F(6,j=>q(j*21,104,10,1,W));
 const belt=n===4&&q(0,94,112,14,'#536378')+F(10,j=>o(6+j*11,100,5,D)+o(6+j*11,100,2,steel));
 const beacon=n===5?`<g transform="translate(78 73)">
   ${q(-5,1.5,10,1.6,D,.6)+q(-4,-2.5,8,4.5,'#916743',1.6)+q(-3,-2,6,1,'#e1b06b',.5)}
   ${active?`<defs><radialGradient id="amber${slot}">
    <stop stop-color="#fff5a2"/><stop offset=".23" stop-color="#ffab13" stop-opacity=".95"/>
    <stop offset=".56" stop-color="#ff8400" stop-opacity=".46"/><stop offset="1" stop-color="#ff6600" stop-opacity="0"/>
   </radialGradient></defs>
   ${q(-4,-2.5,8,4.5,'#ff8500',1.6)}
   <g class="beacon-glow">
     ${o(0,0,14,'url(#amber'+slot+')')}
     <ellipse rx="23" ry="3" fill="url(#amber${slot})"/>
     ${q(-3.8,-2,7.6,3.8,'#ffe05a',1)}
   </g>
   <g class="reflector">${q(-1.1,-2,2.2,3.7,'#ffffdf',1)}</g>`:''}
 </g>`:q(74,72,8,4,Y);
 const cab=n>=5&&p('M69 76H86L98 88V98H69Z',c)+p('M74 79H84L92 88H74Z',D)+beacon+q(10,94,90,6,steel)+wheel(24)+wheel(43)+wheel(83);
 const fx=['ride','flip','swing','dump','flow','drive','tilt'][n];
 const art=[
 ()=>std+sky+q(0,103,112,3,'#98a5be')+a(q(22,76,43,21,c)+p('M66 79H79L90 90V98H66Z','#ff725a')+p('M70 82H77L85 90H70Z',D)+q(21,73,45,4,W)+t(92,'ECO',10,D,800,44)+wheel(33)+wheel(76)+o(73,76,3,Y)),
 ()=>title+q(7,26,98,53,'#0b0c0d',5)+F(2,j=>q(10+47*j,29,45,46,'#393c40',4)+a(t(67,!left?'':(d===null?'––':String(d).padStart(2,'0'))[j],d>99?0:43,W,800,32+47*j))+l('M'+(10+47*j)+' 52h45','#000a',2))+t(92,!left?'':d===null?'—':d>99?left:da?(d===0?'I DAG':d===1?'DAG':'DAGE'):(d===0?'TODAY':d===1?'DAY':'DAYS'),10,c)+t(105,date,11,W,400),
 ()=>o(90,25,15,'#ffb989')+p('M0 85L19 49L45 80L81 42L112 84V110H0Z','#996082')+p('M0 96L35 69L64 90L94 63L112 88V110H0Z','#242943')+l('M0 6H112',W)+a(l('M56 5V24',W,4)+q(11,21,90,73,c,15)+q(15,28,82,42,D,9)+t(45,name,12)+t(62,date,12,W,400)+t(86,left,15,D),'50% 0')+o(56,6,5,D),
 ()=>sky+road+q(7,74,21,22,W)+p('M9 85L15 77H24V85Z',D)+q(28,66,42,30,c)+q(31,69,32,4,'#fff7')+t(90,'♻',19,D,700,48)+q(5,93,67,5,'#566379')+wheel(18)+wheel(56)+m('dump',l('M69 79L86 91',Y,4)+p('M79 83H99L96 99H81Z',c)+q(77,81,23,4,W)+o(84,100,2,D),'0 0')+o(69,79,3,W),
 ()=>belt+m('flow',F(6,j=>obj(j,j*29,63)))+m('beam',q(0,63,112,2,'#acffff88')),
 ()=>sky+road+m('drive',q(10,62,59,33,c,5)+q(13,64,53,28,D)+pair(16,65,.89)+cab),
 ()=>sky+road+cab+m('tilt',pair(16,60,.86)+p('M5 80H68L62 94H14Z',c)+q(4,79,66,4,W)+F(6,j=>q(17+j*7,84,4,8,'#0004')),'100% 100%'),
 ][n]();
 return `<svg viewBox="0 0 112 108" aria-hidden="true" style="--fx:${fx}">${n>=3?std:''}${art}${showLight?o(104,9,3,led):''}</svg>`;
}
function panorama(items,da){
 const W='#f9f4e3',D='#111d2b',Y='#ffcc54',center='middle';
 const C=items.map(v=>v.accent);
 const P=path,L=line,O=dot,Q=rect,F=repeat;
 const T=(x,y,v,size=15,c=W,weight=700,align='start',font='Arial')=>`<text x="${x}" y="${y}" text-anchor="${align}" fill="${c}" font-family="${font},sans-serif" font-size="${size}" font-weight="${weight}">${String(v).replaceAll('&','&amp;').replaceAll('<','&lt;')}</text>`;
 const A=(fx,s,on=true,style='')=>on?`<g class="motion" style="--fx:${fx};${style}">${s}</g>`:s;
 const H=(x,y,s,k=1)=>group(s,`translate(${x} ${y}) scale(${k})`);
 const j=items.reduce((b,v,i)=>(v.d??Infinity)<(items[b].d??Infinity)?i:b,0),u=items[j];
 const hit=(i,s)=>group(s).replace('<g ',`<g data-bin="${i}" tabindex="0" role="button" `);
 const each=f=>items.map((v,i)=>hit(i,f(v,i))).join('');
 const gradient=(id,colors)=>`<linearGradient id="${id}" x2="0" y2="1">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
 const grad=id=>'url(#'+id+')';
 const defs=gradient('metal',['#eee6da','#888f91','#394144','#afb1af'])+gradient('sky',['#e77b54','#ffd690']);
 const wheel=(x,y,r)=>O(x,y,r,'#10151c')+O(x,y,r*.68,grad('metal'))+O(x,y,r*.36,D)+F(6,i=>O(x+r*.49*Math.cos(i*1.047),y+r*.49*Math.sin(i*1.047),1.2,W));
 const bin=(x,y,c,k=1)=>H(x,y,P('M2 7H42L38 53H7Z',c,D,2)+P('M32 9H41L37 52H30Z','#0003')+Q(0,1,44,8,D)+Q(4,1,35,3,c)+Q(15,-3,14,4,D)+L('M10 15L13 43M17 15L19 43','#fff8',2)+O(11,53,4,D)+O(34,53,4,D),k);
 const footer=(y,c,fg=W)=>Q(0,y,480,204-y,c,0)+each((v,i)=>group(`<svg x="${i*480/items.length}" y="${y}" width="${480/items.length}" height="56" viewBox="0 0 120 56">${(i?L('M0 8V48',fg+'44',1):'')+Q(8,7,104,40,'transparent')+T(60,20,v.name,14,fg,700,center)+T(60,40,v.primary,15,v.live?Y:fg,700,center)}</svg>`));
 const scene=Q(0,0,480,147,grad('sky'))+O(226,43,33,'#fff0bf')+F(14,i=>Q(i*37,59+i*37%52,38,86,'#ab635b'))+Q(0,129,480,25,'#494353')+
 H(8,12,Q(10,91,251,19,D)+P('M8 96V68L28 30H83V104H8Z',W)+P('M14 68L32 36H68V68Z','#18425a')+L('M38 37V68M74 33V93M26 76H65',D,3)+P('M28 66L51 36H61L38 66Z','#fff3')+Q(6,87,18,8,Y)+Q(49,72,16,4,D)+A('blink',Q(35,21,23,10,Y))+P('M86 10H218L257 44V99H86Z','#157c70')+P('M90 14H216L236 38H90Z','#48ba93')+Q(90,41,131,43,'#37ac89')+F(4,i=>Q(99+i*9,21,4,58,'#134c4b77'))+L('M220 19L239 61L221 95',grad('metal'),8)+T(172,66,'ECO',26,W,900,center)+Q(85,85,169,9,D)+F(12,i=>P('M'+(92+i*13)+' 85h7l-6 9h-7Z',Y))+wheel(47,104,22)+wheel(163,104,22)+wheel(214,104,22)+O(250,79,8,D)+A('tipper',bin(264,65,C[j]),u.live))+
 Q(334,10,137,123,'#172736',12)+T(347,33,da?'NÆSTE STOP':'NEXT STOP',12,Y)+T(347,59,u.name,17)+T(347,92,u.primary,23)+T(347,116,u.date,16,W,400)+footer(148,'#132531');
 return `<svg class="panorama ${u.live?'playing':''}" viewBox="0 0 480 204"><defs>${defs}</defs>${scene}</svg>`;
}
