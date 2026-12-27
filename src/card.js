const defaults={theme:'Control Room',language:'auto',animation_days:2,speed:18,columns:4,width:0,height:0,
 icon_size:52,name_size:14,primary_size:17,secondary_size:13,gap:4,icon_gap:5,padding:7,margin:0,radius:14,
 background_color:'#101920',background_opacity:0,show_border:false,show_primary:true,show_secondary:true,
 show_name:true,show_icon:true,show_light:true,items:[]};
const color=(s,f)=>/^#[0-9a-f]{6}$/i.test(s)?s:f;
const tr=(c,h)=>(da,en)=>((c.language==='auto'?h?.language:c.language)||'en').startsWith('da')?da:en;
const palettes=['#14343d','#edf2f6','#201f38','#17222f','#273439','#162b46','#d5f4e3','#171b23','#154678','#202123',
 '#383e43','#492828','#09231c','#e7d8b8','#482e20','#25194a','#393124','#171a1f','#ded1af','#31352d'];
const motions=[
 'translateY(-13%)','rotate(14deg)','scale(1.09)','translateY(-22%) rotate(-12deg)',
 'translateX(12%) rotate(9deg)','scale(1.14)','rotate(-15deg)','translateY(-9%)','translateX(-7%)','scale(1.12,.84)'
];
const css=`
ha-card{display:block;box-sizing:border-box;box-shadow:none;overflow:auto;container-type:inline-size}
section{display:grid;align-content:center;min-height:var(--grid-height,0);box-sizing:border-box}
button{position:relative;display:flex;flex-direction:column;justify-content:center;align-items:center;min-width:0;
 background:var(--base);color:var(--fg);border:0;font:500 14px/1.2 system-ui;cursor:pointer;overflow:hidden}
button:active{opacity:.83}button>*{flex:none}span,b,small{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
i{width:var(--size);height:auto;aspect-ratio:50/58;display:grid;place-items:center;color:var(--accent);transform-origin:50% 85%}
img,svg,ha-icon{width:100%;height:100%;object-fit:contain;--mdc-icon-size:var(--size)}
em{position:absolute;top:8%;right:9%;width:8px;height:8px;border-radius:50%;background:var(--led);box-shadow:0 0 7px var(--led),inset 0 1px 2px #fff9}
small{opacity:.8}b{font-variant-numeric:tabular-nums}
.t0{background:linear-gradient(155deg,color-mix(in srgb,var(--accent) 23%,var(--base)),var(--base) 75%)}
.t1{box-shadow:inset 0 -4px #0002}.t1 span,.t5 span,.t13 span,.t17 span{order:-1}
.t2 i,.t7 i{border-radius:50%;background:radial-gradient(circle,#fff2,transparent);outline:1px solid var(--accent)}
.t2 b,.t8 b,.t15 b{color:var(--accent)}
.t3{border-bottom:5px solid var(--accent)}.t3 b,.t6 b{background:#0002;border-radius:2em;padding:3px 6px}
.t4{background-position:center;background:linear-gradient(#364952,#1a2429)}
.t5{background:linear-gradient(135deg,#295983,#142137);box-shadow:inset 0 0 0 1px #fff2}
.t6{border-top:4px solid #48967b}.t7{background:transparent;outline:1px solid #ffffff30;outline-offset:-1px}
.t8{background-image:linear-gradient(#fff1 1px,transparent 1px),linear-gradient(90deg,#fff1 1px,transparent 1px);background-size:12px 12px}
.t9{border-left:3px solid var(--accent);align-items:flex-start}.t9 i{align-self:center}
.retro{font-family:monospace;box-shadow:inset 0 1px 1px #fff6,inset 0 -4px 3px #0006;outline:1px solid #0006;outline-offset:-1px}
.retro b{padding:3px 5px;border-radius:4px;background:linear-gradient(#333 48%,#070707 49%,#222 55%);color:#fff7dc;box-shadow:0 1px #fff4,inset 0 2px 3px #000}
.t10{background:linear-gradient(#495158,#262b30);border:3px solid #16191c}
.t11{background:radial-gradient(ellipse at top,#884834,#2b1513);border:4px double #cb9679}
.t12,.t12 b{color:#7dffa0;text-shadow:0 0 5px #46ff83;background:repeating-linear-gradient(#10291e 0 2px,#0c2016 2px 4px)}
.t13{background:linear-gradient(#eadfc5 28%,#cf6c40 28% 42%,#c39945 42% 52%,#eadfc5 52%)}
.t14{background:repeating-linear-gradient(86deg,#50321f,#66432c 4px,#532e1c 8px);border:3px ridge #966643}
.t15{border:3px outset #aa80dc;text-shadow:2px 2px #90367d}
.t16{border:4px ridge #bc995f;color:#ffdea6;font-family:Georgia}
.t17{border-top:5px solid #f9b743}.t17 b{color:#ffb33f;letter-spacing:1px}
.t18{border:3px solid #a68e64;background:linear-gradient(#ebdfc3,#c4b995)}.t18 b{background:#433727;color:#fcba69}
.t19{background:#333a30;border:2px dashed #93957b}.t19 b{background:#e2dabc;color:#302e22}
@media(prefers-reduced-motion:no-preference){
 .live i,.live.lid svg g{animation:move var(--speed) ease-in-out infinite}
 .live.lid i:has(svg){animation:none}.lid g{transform-origin:10px 15px}
 .live.beacon i{animation-name:glow}.live.shake i{animation-name:shake}.live.beat i{animation-name:beat}
}
:host([paused]) *{animation-play-state:paused!important}
@keyframes move{0%,65%,100%{transform:none}82%{transform:var(--motion)}}
@keyframes glow{50%{filter:drop-shadow(0 0 5px currentColor);transform:scale(1.08)}}
@keyframes shake{65%,80%{transform:translateX(-6%)}72%,87%{transform:translateX(6%)}}
@keyframes beat{60%,82%{transform:scale(1.12)}70%,95%{transform:none}}
`;
const symbols=[
 'M25 29Q15 23 19 36Q21 43 25 40Q30 44 31 34Q32 26 25 29M25 28Q24 24 29 23',
 'M22 24H28V28L30 32V41H20V32L22 28ZM21 34H29M22 37H28',
 'M18 26H28V38H18ZM22 30H25M22 33H25M31 29V41H21',
 'M18 25H25L24 32Q22 36 19 32ZM21 34V40M18 40H24M29 26H31V30L33 33V40H27V33L29 30Z'
];
function icon(item,index){
 const node=document.createElement('i');
 if(/^\/(local|affalddk)\/[\w./%-]+$/i.test(item.icon)){
   const img=new Image();img.src=item.icon;img.alt='';node.append(img);
 }else if(/^mdi:[\w-]+$/.test(item.icon)){
   const ha=document.createElement('ha-icon');ha.setAttribute('icon',item.icon);node.append(ha);
 }else{
   const mark=symbols[item.symbol===""?-1:Number(item.symbol)]||symbols[index%4];
   node.innerHTML=`<svg viewBox="0 0 50 58" fill="currentColor" aria-hidden="true">
   <path d="M10 15H40L37 49Q37 52 34 52H16Q13 52 13 49Z"/>
   <path d="M14 18H36L35 21H15Z" fill="#0003"/>
   <path d="M15 52v3m20-3v3" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
   <path d="${mark}" stroke="#122330" stroke-linejoin="round" fill="none" stroke-width="1.9"/>
   <g><rect x="7" y="9" width="36" height="5" rx="2"/><path d="M19 10V6H31V10" fill="none" stroke="currentColor" stroke-width="3"/></g></svg>`;
 }
 return node;
}
class TrashPulse extends HTMLElement{
 static getConfigElement(){return document.createElement('trashpulse-editor')}
 static getStubConfig(){return {theme:'Control Room',animation_days:2,items:[{entity:''}]}}
 constructor(){
   super();this.attachShadow({mode:'open'});
   this.observer=new IntersectionObserver(([e])=>this.toggleAttribute('paused',!e.isIntersecting));
 }
 connectedCallback(){
   this.observer.observe(this);
   this.timer=setInterval(()=>this.update(),60000);
   this.update();
 }
 disconnectedCallback(){clearInterval(this.timer);this.observer.disconnect()}
 getCardSize(){return Math.ceil((this.c?.height||150*Math.ceil((this.c?.items.length||1)/(this.c?.columns||4)))/50)}
 setConfig(config){
   this.c={...defaults,...config};
   if(!Array.isArray(this.c.items))throw Error('TrashPulse · items');
   this.key=null;this.update();
 }
 set hass(h){this.h=h;this.update()}
 update(){
   const c=this.c,h=this.h;
   if(!c||!h||!this.isConnected)return;
   const zone=h.config?.time_zone,now=new Date(),minute=Math.floor(+now/60000);
   if(this.minute!==minute||this.zone!==zone){
     this.today=calendarDay(now,zone);this.zone=zone;this.minute=minute;
   }
   const states=c.items.map(i=>h.states[i.entity]);
   const key=JSON.stringify([this.today,h.language,zone,...states.map((s,i)=>[s?.state,s?.attributes?.friendly_name,s?.attributes?.[c.items[i].attribute]])]);
   if(key===this.key)return;
   this.key=key;
   const t=tr(c,h),num=k=>Number.isFinite(+c[k])?Math.max(0,+c[k]):defaults[k];
   const theme=Math.max(0,themes.indexOf(c.theme)),style=theme%20,retro=style>=10;
   this.shadowRoot.innerHTML='<style>'+css+'</style><ha-card><section></section></ha-card>';
   const panel=this.shadowRoot.querySelector('ha-card'),grid=panel.firstChild;
   panel.style.cssText=`width:${num('width')?num('width')+'px':'100%'};max-width:100%;height:${num('height')?num('height')+'px':'auto'};background:color-mix(in srgb,${color(c.background_color,defaults.background_color)} ${num('background_opacity')}%,transparent);border:${c.show_border?'1px solid var(--divider-color,#8886)':'none'};border-radius:${num('radius')}px`;
   const cols=Math.max(1,Math.min(c.items.length,num('columns')||c.items.length));
   grid.style.cssText=`--grid-height:${num("height")?"100%":"0px"};grid-template-columns:repeat(${cols},minmax(0,1fr));gap:${num('gap')}px;padding:${num('margin')}px`;
   if(!c.items.length)grid.textContent=t('Tilføj en beholder','Add a bin');
   c.items.forEach((item,i)=>{
     const s=states[i],raw=item.attribute?s?.attributes?.[item.attribute]:s?.state;
     const d=['unknown','unavailable'].includes(s?.state)?null:days(raw,this.today,zone);
     const active=due(d,num('animation_days')),valid=d!==null&&d>=0;
     const b=document.createElement('button'),light=[1,6,13,18].includes(style);
     const accent=color(item.color,(light?['#238364','#be580d','#2365a8','#804db5']:['#65dca9','#ffb254','#79bfff','#c8a4ff'])[i%4]);
     const led=!valid?'#9099a6':d===0?'#ff5256':active?'#ffb32f':'#52e49f';
     b.className='t'+style+(retro?' retro':'')+(active&&theme>=20?' live '+({22:'beacon',23:'lid',25:'beat',28:'shake'}[theme]||''):'');
     b.style.cssText=`--base:${palettes[style]};--fg:${color(c.text_color,light?'#162630':'#f2f7fc')};--led:${led};--accent:${accent};--size:min(${num('icon_size')}px,100%);--speed:${Math.max(.5,num('speed')/10)}s;--motion:${motions[theme-20]||'none'};gap:${num('icon_gap')}px;border-radius:${num('radius')}px;padding:${num('padding')}px min(${num('padding')}px,1cqw)`;
     const name=item.name||s?.attributes?.friendly_name||item.entity||t('Vælg sensor','Select sensor');
     const primary=!valid?t('Ukendt','Unknown'):d===0?t('I dag','Today'):d===1?t('I morgen','Tomorrow'):d+t(' dage',' days');
     const date=valid?new Date((this.today+d)*86400000).toLocaleDateString(t('da-DK','en-GB'),{day:'numeric',month:'short',timeZone:'UTC'}):'—';
     function add(tag,value,size){
       const el=document.createElement(tag);el.textContent=value;
       el.style.fontSize='min('+num(size)+'px,'+(80/cols/Math.max(5,value.length*.65))+'cqw)';
       b.append(el);
     }
     if(c.show_light)b.append(document.createElement('em'));
     if(c.show_icon)b.append(icon(item,i));
     if(c.show_name)add('span',name,'name_size');
     if(c.show_primary)add('b',primary,'primary_size');
     if(c.show_secondary)add('small',date,'secondary_size');
     b.setAttribute('aria-label',[name,primary,date].join(', '));
     b.disabled=!item.entity;
     b.onclick=()=>this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:item.entity},bubbles:true,composed:true}));
     grid.append(b);
   });
 }
}
