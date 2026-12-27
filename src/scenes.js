// Fixed 180 × 112 stage. Only small moving assemblies use the shared CSS clock.
let sceneId=0;
function collection(n,symbol){
 const id='tp'+(++sceneId);
 const gradient=(key,colors)=>`<linearGradient id="${id+key}" x2="0" y2="1">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
 const paint=k=>'url(#'+id+k+')';
 const steel=paint('s'),glass=paint('g'),coat=paint('c'),rubber='#111923',white='#effaff',gold='#ffad25';
 const skies=[['#56b2ea','#ffe3aa'],['#151a3c','#835393'],['#678eb3','#fed49e'],['#3c454b','#918675'],['#134353','#86c8bc'],['#9b6681','#ffbc75'],['#80bed3','#ffe8b7'],['#476989','#d3e2ed'],['#3e94be','#ffd5a1'],['#263046','#d38555']];
 const defs='<defs>'+gradient('s',['#fff','#8b9eaa','#475567','#bbcbd7'])+gradient('g',['#a9efff','#2a6580','#10253c'])+gradient('c',['#fff','currentColor','currentColor','#243744'])+gradient('h',skies[n])+'</defs>';
 const move=(name,body)=>group(body,'','part '+name);
 const badge=(x,y)=>dot(x,y,12,white)+group(line(symbols[symbol]||symbols[0],rubber,2.4),'translate('+x+' '+y+') scale(.91) translate(-25 -33)');
 const tyre=(x,y,r=11)=>dot(x,y,r,rubber)+dot(x,y,r*.64,steel)+dot(x,y,r*.32,'#33414b')+dot(x,y,1.7,white);
 const stripe=(x,y,num)=>repeat(num,i=>path('M'+(x+9*i)+' '+y+'h5l-4 7h-5Z',gold));
 const ground=rect(0,83,180,29,'#3b4550',0)+rect(0,83,180,4,steel,0)+repeat(6,i=>rect(32*i,105,19,2,'#efe5c3',0));
 const skyline=repeat(8,i=>group(rect(0,0,24,80,'#283a55',0)+repeat(6,j=>rect(4+j%2*10,6+Math.floor(j/2)*10,5,5,(i+j)%3?'#617285':'#ffd584',0)),'translate('+i*23+' '+(18+i*19%46)+')'));
 const firs=repeat(10,i=>path('M'+(i*20-10)+' 88l16 -'+(32+i*13%36)+' 16 '+(32+i*13%36)+'Z',i%2?'#285456':'#397361'));
 const backdrop=rect(0,0,180,112,paint('h'),0)+dot(n%2?141:38,21,12,n===1?white:'#ffe3a2')+
   ([0,6,7].includes(n)?group(mountains,'scale(1.8 1.1)')+firs:skyline)+ground+
   '<ellipse cx="92" cy="99" rx="80" ry="5" fill="#080b1888"/>';
 const beacon=move('lamp',dot(29,35,10,'#ffc50044')+rect(24,30,10,7,gold)+rect(26,31,5,3,white));
 const cab=rect(10,77,121,12,rubber)+path('M6 80V60L17 37H49V83H6Z',steel)+
  path('M9 61L19 41H40V61Z',glass)+line('M23 41V61M14 66H47M43 40V78',rubber,2)+
  rect(4,73,10,5,paper)+rect(7,81,12,7,steel)+rect(34,65,6,2,rubber)+beacon+tyre(30,88);
 const box=path('M51 79V31H112L130 49V78Z',coat)+rect(50,30,64,5,steel)+
   repeat(3,i=>rect(55+i*6,39,3,34,'#0003'))+badge(89,54)+line('M113 36L124 55L116 74',steel,5)+
   rect(50,73,80,6,steel)+stripe(60,73,7)+tyre(91,88)+tyre(116,88);
 const bin=path('M139 65H165L162 96H143Z',coat)+rect(136,61,31,5,rubber)+line('M146 70L148 90M156 70V90','#ffffff75',2)+tyre(146,95,4);
 const bale=rect(0,0,42,30,'#ce914f')+repeat(5,i=>line('M2 '+(3+5*i)+'h38','#82512c',2))+line('M9 0V30M33 0V30',steel,4)+badge(21,15);
 const water=rect(0,80,180,32,'#126184',0)+repeat(13,i=>rect(i*29%165,85+i*11%25,15,2,'#90dcf5aa'));
 const gantry=rect(8,10,11,79,steel)+rect(6,7,158,9,gold)+line('M14 49L52 13M14 37L43 13',gold,4);
 const belt=rect(0,76,180,20,steel)+repeat(14,i=>tyre(i*14,85,6));
 const scraps=repeat(5,i=>rect(110+i*4,32-i%3*6,5,6,[paper,mint,rose][i%3],1));
 const loader=rect(49,69,55,18,coat)+rect(49,40,9,38,steel)+rect(94,35,7,44,steel)+rect(45,34,57,6,rubber)+
  rect(60,52,10,22,rubber)+line('M85 70V55L79 50',rubber,4)+tyre(89,87,13);
 const scenes=[
  ()=>cab+box+move('tip',line('M126 51L141 71',steel,6)+bin)+dot(126,51,5,rubber)+move('spill',scraps),
  ()=>cab+box+move('raise',line('M120 59H151V67',gold,5)+bin)+move('flash',path('M9 73L0 67V90L9 79Z','#fff7a4aa')),
  ()=>water+gantry+move('hook',line('M91 -32V38L62 54M91 38L120 54',rubber,3)+rect(52,51,79,35,coat)+repeat(10,i=>rect(55+7*i,54,3,28,'#0003'))+badge(91,68))+rect(81,8,21,12,steel),
  ()=>rect(17,8,146,91,rubber)+rect(31,18,118,69,'#566878')+move('squash',repeat(3,i=>group(bale,'translate('+(31+i*39)+' 57)')))+move('piston',rect(78,-36,24,60,steel)+rect(30,23,120,12,steel)+stripe(39,26,12))+rect(14,4,152,15,coat)+belt,
  ()=>belt+move('bottles',repeat(10,i=>group(path('M7 0H15V12L22 20V46H0V20L7 12Z',[mint,sky,sun][i%3])+rect(6,0,10,5,steel)+rect(1,23,20,15,white)+line('M4 20V41','#ffffff80',2),'translate('+(32*i-109)+' 29)')))+rect(67,9,45,17,steel)+rect(69,12,41,9,rubber)+move('flash',path('M78 21H102L122 74H58Z','#55ffd88c'))+badge(90,86),
  ()=>group(cab+path('M50 45H102L118 77H50Z',coat)+badge(79,61)+tyre(95,88),'translate(36 0)')+line('M52 80L28 88',steel,5)+move('brush',repeat(12,i=>group(rect(26,74,6,16,i%2?gold:white),'rotate('+30*i+' 29 88)')))+dot(29,88,7,steel)+move('dust',repeat(7,i=>dot(7+i*7,92-i%3*3,2,paper))),
  ()=>cab+loader+rect(104,13,7,83,steel)+move('fork',line('M109 58V90H171',steel,5)+repeat(3,i=>rect(115,59+i*10,57,9,'#bc7139')+repeat(4,j=>rect(120+j*12,60+i*10,4,7,'#673c26')))+badge(142,73)),
  ()=>cab+tyre(104,88)+move('skip',path('M53 45H144L126 77H70Z',coat)+rect(51,42,95,6,steel)+badge(98,60)+stripe(77,70,6))+dot(126,78,4,steel),
  ()=>water+move('boat',path('M6 69H140L125 91H26Z',coat)+rect(22,39,40,30,steel)+rect(17,35,50,5,rubber)+rect(27,43,30,17,glass)+badge(92,72)+line('M109 55L158 90',gold,5)+move('net',line('M145 83L166 93L176 76',white,4)))+move('floaters',repeat(4,i=>rect(145+i*12,87+i%2*5,9,5,i%2?rose:mint))),
  ()=>rect(6,10,168,75,'#344354')+rect(13,15,154,69,rubber)+move('depart',group(cab+box,'translate(18 0)'))+move('door',repeat(10,i=>rect(11,14+7*i,158,6,steel,0))+stripe(16,76,17))+rect(4,5,172,12,gold)
 ];
 return defs+backdrop+scenes[n]();
}
const sceneCSS=`
.scene i{aspect-ratio:180/112;overflow:hidden;border-radius:7px}
.scene em{z-index:1;box-shadow:0 0 0 2px #17202a,0 0 6px var(--led)}
.scene b{color:var(--accent)}
.scene .part{animation-name:none}
.tip{--motion:dump;transform-origin:126px 51px}
.raise{--motion:raise;transform-origin:135px 63px}
.hook{--motion:hoistLoad}.spill{--motion:pour;opacity:0}
.lamp,.flash{--motion:blink}.piston{--motion:press}
.squash{--motion:flatten;transform-origin:90px 87px}
.bottles{--motion:sort}.brush{--motion:sweep;transform-origin:29px 88px}
.dust{--motion:dust}.fork{--motion:forklift}.skip{--motion:unload;transform-origin:126px 77px}
.boat{--motion:rock;transform-origin:80px 80px}.floaters{--motion:floaters}
.net{--motion:fish;transform-origin:150px 84px}.door{--motion:open;transform:translateY(-65px)}.depart{--motion:depart}
@media(prefers-reduced-motion:no-preference){
 .live .part{animation:var(--motion) calc(var(--speed)*2.6) ease-in-out infinite}
 .live .lamp,.live .flash{animation-duration:var(--speed)}
 .live .brush,.live .bottles{animation-timing-function:linear}
}
@keyframes dump{0%,15%,90%,100%{transform:none}46%,60%{transform:translateY(7px) rotate(-143deg)}}
@keyframes raise{22%,77%{transform:translateY(-19px)}45%,57%{transform:translateY(-17px) rotate(-140deg)}}
@keyframes pour{0%,43%,64%,100%{opacity:0}44%{transform:translate(1px,-9px);opacity:1}59%{opacity:1;transform:translate(-3px,11px)}}
@keyframes blink{50%{opacity:.25}}
@keyframes hoistLoad{35%,60%{transform:translateY(-29px)}50%{transform:translateY(-27px) rotate(2deg)}}
@keyframes press{45%,62%{transform:translateY(34px)}}
@keyframes flatten{0%,26%,95%,100%{transform:none}45%,62%{transform:scaleY(.6)}}
@keyframes sort{to{transform:translateX(96px)}}
@keyframes sweep{to{transform:rotate(-720deg)}}
@keyframes dust{55%{transform:translate(22px,-12px);opacity:0}}
@keyframes forklift{40%,65%{transform:translateY(-39px)}}
@keyframes unload{40%,60%{transform:rotate(31deg)}}
@keyframes rock{50%{transform:translateY(-4px) rotate(3deg)}}
@keyframes fish{45%,66%{transform:rotate(-54deg)}}
@keyframes floaters{60%{transform:translateX(-22px);opacity:0}}
@keyframes open{0%,8%,92%,100%{transform:none}30%,74%{transform:translateY(-70px)}}
@keyframes depart{30%,70%{transform:none}50%{transform:translateX(-20px)}}
`;
