// Each scene is drawn in a 100 × 80 viewport. Artwork uses only local geometry.
const paper='#fff1cb',night='#152438',sun='#ffbf58',mint='#72e4b7',rose='#ff776e',sky='#78cdff',a='currentColor';
const path=(d,f=a,s='none',w=2)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const line=(d,s=paper,w=2)=>path(d,'none',s,w);
const dot=(x,y,r,f=a)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const rect=(x,y,w,h,f=a,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const group=(body,t='',cls='')=>`<g transform="${t}" class="${cls}">${body}</g>`;
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const stars=repeat(12,i=>dot(7+i*8,6+i*27%50,i%3===0?1.6:.8,paper));
const mountains=path('M0 64L28 21L53 49L72 15L100 61V80H0','#52719b')+path('M16 40L28 21L40 35L29 32L24 40M59 38L72 15L83 33L73 29L70 36',paper);
const leaves=path('M48 72Q0 66 8 25Q42 29 48 72M53 68Q47 11 86 6Q92 51 53 68',mint)+line('M22 43L50 74L74 26',night,2);
const waves=repeat(4,i=>line('M0 '+(48+i*8)+'q12 -10 25 0t25 0t25 0t25 0',i%2?sky:paper,3));
const wheel=(x,y)=>dot(x,y,7,night)+dot(x,y,3,paper);
const city=repeat(7,i=>rect(i*15,18+i*19%36,13,70,i%2?'#35416e':'#586785',0)+repeat(3,j=>rect(i*15+4,23+i*19%36+j*8,5,4,sun,0)));
const pixels=path('M18 22H30V14H70V22H82V30H90V61H80V70H68V59H32V70H20V61H10V30H18Z')+rect(27,32,12,14,night,0)+rect(61,32,12,14,night,0);
const crate=path('M10 26L49 7L89 25V59L50 78L10 59Z')+path('M10 26L50 44L89 25L49 7Z','#fff7')+path('M50 44L89 25V59L50 78','#0004')+path('M29 17L68 35V48L77 44V30L38 13Z',paper);
const truck=rect(6,23,54,39,a,6)+path('M62 30H79L94 48V62H62Z',sun)+path('M68 35H77L87 47H68Z',night)+wheel(24,62)+wheel(76,62);
const art=[
 ()=>dot(50,41,37,'#9bffe725')+leaves+line('M50 4L88 30L76 71H24L12 30Z M12 30H88L50 4L24 71L76 71L50 4',paper,1.3),
 ()=>dot(74,21,15,rose)+mountains+path('M0 70L56 34L100 77V80H0'),
 ()=>stars+dot(50,32,27,paper)+dot(61,23,24,'#1c2045')+waves,
 ()=>city+group(truck,'translate(9 17) scale(.8)'),
 ()=>path('M50 2L95 31L50 78L5 31Z')+path('M5 31H95L50 2Z','#fff8')+path('M50 78L70 31H95Z','#0005')+line('M28 31L50 3L70 31L50 78Z',paper),
 ()=>leaves+dot(66,51,13,rose)+dot(77,37,8,sun)+line('M13 68Q56 74 87 14',night),
 ()=>dot(66,30,22,sun)+path('M1 80Q16 3 62 25Q38 25 43 48Q49 70 100 48V80Z')+waves,
 ()=>path('M30 7H70L64 25Q100 67 62 76H38Q2 67 36 25Z','#cb714c')+line('M34 22H66M22 51Q50 68 78 51M24 43L36 51L50 42L63 51L77 43',paper,4),
 d=>repeat(30,i=>group(rect(48,2,4,10,i<Math.min(30,Math.max(1,d+1))?a:'#ffffff25',2),'rotate('+i*12+' 50 40)'))+dot(50,40,22,'#ffffff0d'),
 ()=>crate,
 ()=>rect(12,5,76,58,paper,12)+rect(18,13,64,28,night)+rect(48,12,4,30,paper)+dot(25,51,5,rose)+dot(75,51,5,rose)+line('M34 63L20 79M66 63L80 79M23 74H77',a,4),
 ()=>pixels+repeat(5,i=>rect(12+i*17,4,7,5,sun,0)),
 ()=>dot(50,40,38,paper)+dot(50,40,34,'#a4352e')+dot(50,40,30,paper)+path('M4 28H96L89 41L96 54H4L11 41Z','#236165'),
 ()=>rect(7,4,86,72,'#b67b50')+dot(45,40,34,'#10151f')+repeat(6,i=>dot(45,40,32-i*3,i%2?'#10151f':'#2e3441'))+dot(45,40,16)+line('M84 15V43L68 59',paper,4),
 ()=>group(rect(12,4,76,72,'white',1)+rect(17,9,66,54,'#ec9371',0)+group(mountains,'translate(17 11) scale(.66 .65)')+rect(36,1,29,12,'#ffc876bb',0),'rotate(-7 50 40)'),
 ()=>path('M16 27L27 17L36 20L43 7H57L64 20L73 17L84 27L80 36L92 44L85 59L73 57L65 72H35L27 57L15 59L8 44L20 36Z','#91a3ae')+dot(50,41,24,night)+dot(50,41,17,sun),
 ()=>rect(24,3,52,68,'#ff994433',24)+line('M27 63V27A23 23 0 0 1 73 27V63M34 24Q35 14 44 13',sun)+repeat(7,i=>line('M29 '+(23+i*5)+'h42','#ffbb552e'))+rect(20,62,60,12,'#9d5736'),
 ()=>group(rect(6,13,88,56,paper)+path('M6 13L50 50L94 13','#e5b97c')+line('M6 69L38 40M94 69L62 40','#af7a50')+dot(50,46,16,'#b03a35'),'rotate(6 50 40)'),
 ()=>stars+group(dot(50,40,29)+path('M22 37Q50 59 78 37Q65 78 38 66Z','#0003')+line('M20 33C-20 41 13 61 74 49S92 30 80 32',sun,6),'rotate(-23 50 40)'),
 ()=>group(path('M8 16H67L92 40L67 65H8Z',sun)+dot(74,40,6,night)+repeat(9,i=>rect(15+i*3,20,1+i%2,40,night,0))+line('M74 40Q95 9 99 32',paper),'rotate(-15 50 40)')
];
const stages=[
 [stars+path('M5 80Q50 60 95 80','#70668f'),path('M34 42L22 59L38 56M66 42L78 59L62 56',rose)+path('M42 54L50 78L58 54',sun)],
 [leaves, path('M60 25L64 4L76 14L94 8L91 31L77 42Z','#f4853a')+dot(72,24,2,night)+dot(84,24,2,night)+dot(78,33,3,night)],
 [waves+line('M12 69V7H87M12 28L44 7',sun,5),line('M50 -16V11L34 24M50 11L66 24',paper,2)],
 [stars+rect(22,54,56,22,rose),line('M50 55l-7 5 14 3-14 3 7 6',sun,3)],
 [city+line('M0 73H100',paper,3),rect(22,54,56,10,rose)+wheel(34,66)+wheel(66,66)],
 [rect(7,12,86,58,'#283756',16)+line('M11 46H28M89 46H72',sky,7),line('M50 26V9',paper)+dot(50,9,5,rose)],
 [stars+path('M23 54H77L70 78H30Z','#7447b6')+rect(14,52,72,6,paper),dot(28,16,3,sun)+dot(74,28,4,sky)],
 [leaves+line('M7 6H93',paper,4),line('M50 4L25 61H75L50 4',sun,3)],
 [waves+repeat(6,i=>dot(10+i*15,5+i*19%52,2+i%4,'#b3f5ff88')),path('M68 39L88 29V51Z',sun)+rect(26,22,48,38,'#b5efff40',16)],
 [mountains,line('M30 20L44 43M70 20L56 43',paper)+dot(32,18,14,rose)+dot(68,18,14,sky)+dot(50,14,14,sun)]
];
function illustration(n,index,d){
 const mark=symbols[index]||symbols[0];
 const badge=(x,y,scale,ink)=>group(line(mark,ink,2.4),`translate(${x} ${y}) scale(${scale}) translate(-25 -33)`);
 const positions=[[50,47,1.4,night],[49,59,1.5,night],[38,31,1,night],[35,49,1,night],[50,29,1.6,night],[43,46,1.4,night],[67,29,1.5,night],[50,33,1.2,paper],[50,40,1.7,a],[32,53,1,night],[34,27,1,paper],[50,49,.8,night],[50,41,1.3,paper],[45,40,1,night],[48,44,1,paper],[50,41,1,night],[50,40,1.6,sun],[49,46,1,paper],[50,36,1.4,night],[54,39,1.2,night]];
 if(n<20)return art[n](d)+badge(...positions[n]);
 const [scene,gear]=stages[n-20];
 const bodies=[
   path('M33 53V28Q50 -2 67 28V53L60 60H40Z')+rect(32,26,36,5,rose)+dot(50,43,13,paper),
   rect(32,27,34,32,a,10)+path('M28 29L32 20L47 24L61 19L70 29Z',sun)+line('M38 52Q49 59 60 52',night),
   rect(26,25,48,35,a,1)+rect(23,21,54,6,sun,1)+line('M31 29V55M36 29V55M64 29V55M69 29V55',night,2)+rect(39,30,22,25,paper),
   path('M29 27H71L66 59H34Z')+rect(26,21,48,7,sun)+path('M42 21L50 12L58 21Z',rose)+dot(50,43,13,paper),
   path('M23 33H77L70 54H30Z')+rect(20,29,60,6,sun)+line('M33 38L37 50M67 38L63 50',night,3),
   rect(30,22,40,40,a,7)+rect(34,24,32,9,night)+dot(42,28,2,mint)+dot(58,28,2,mint)+rect(27,35,5,16,sun)+rect(68,35,5,16,sun),
   path('M28 26H72L63 57Q50 65 37 57Z')+rect(26,22,48,5,sun)+path('M39 22Q29 5 50 16Q71 5 61 22Z',paper),
   path('M30 30H70L64 58H36Z')+rect(27,26,46,6,'#cf8357')+line('M35 26Q50 -1 65 26',paper,3),
   rect(24,28,49,32,a,16)+rect(32,23,36,8,sun)+dot(49,44,13,night)+dot(49,44,11,sky),
   path('M25 29H75L68 62H32Z')+rect(23,25,54,6,sun)+line('M33 36L38 58M67 36L62 58','#0006',3)
 ];
 const bin=bodies[n-20]+badge(49,n===25?46:43,n===24 ? .82 : 1,night);
 return scene+group(gear+(n===29?group(bin,'translate(16 26) scale(.68)'):bin),'','actor');
}
