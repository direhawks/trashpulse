const defaults={theme:'Terrarium',language:'auto',animation_days:2,speed:18,columns:4,width:0,height:0,
 icon_size:86,name_size:14,primary_size:17,secondary_size:13,gap:4,icon_gap:5,padding:7,margin:0,radius:14,
 theme_opacity:100,background_color:'#101920',background_opacity:0,show_border:false,show_primary:true,show_secondary:true,
 show_name:true,show_icon:true,show_light:true,items:[]};
const color=(s,f)=>/^#[0-9a-f]{6}$/i.test(s)?s:f;
const tr=(c,h)=>(da,en)=>((c.language==='auto'?h?.language:c.language)||'en').startsWith('da')?da:en;
const palettes='14343d e4efff 1c2045 182039 31274a e1f1db 092d49 f3dec3 0c151e f2eee6 29333e 2d1841 22504c 321e22 f5ebda 35434b 291b18 fff2cc 211a38 eed5a5 141933 194032 104767 6a233e 191d38 111d36 261138 1d433a 041f38 20345b 132531 191f3d 232528 48294c 191f3d 191f3d 232528 48294c'.split(' ').map(v=>'#'+v);
const actions='lift peek hoist spring run scan spell swing swim glide'.split(' ');
const css=`${sceneCSS}
button{isolation:isolate}
button::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--base);opacity:var(--tile-alpha)}
button.custom-bg::before{background:var(--custom-bg)!important}

ha-card{display:block;box-sizing:border-box;box-shadow:none;overflow:auto;container-type:inline-size}
section{display:grid;align-content:center;min-height:var(--grid-height,0);box-sizing:border-box}
button{position:relative;display:flex;flex-direction:column;justify-content:center;align-items:center;min-width:0;
 background:transparent;color:var(--fg);border:0;font:500 14px/1.2 system-ui;cursor:pointer;overflow:hidden}
button:active{opacity:.83}button>*{flex:none}span,b,small{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
i{width:var(--size);height:auto;aspect-ratio:5/4;display:grid;place-items:center;color:var(--accent);transform-origin:50% 85%}
img,svg,ha-icon{width:100%;height:100%;object-fit:contain;--mdc-icon-size:var(--size)}
em{position:absolute;top:8%;right:9%;width:8px;height:8px;border-radius:50%;background:var(--led);box-shadow:0 0 7px var(--led),inset 0 1px 2px #fff9}
small{opacity:.8}b{font-variant-numeric:tabular-nums}
.t0::before{background:radial-gradient(ellipse at top,#26675c,var(--base))}.t0{border:1px solid #65dca94d}
.t1 i,.t3 i,.t6 i,.t21 i,.t24 i,.t27 i,.t29 i{order:5;margin-bottom:calc(-1 * var(--pad))}
.t1,.t6,.t24,.t29{justify-content:space-between}
.t1 b,.t5 b,.t10 b,.t17 b,.t22 b,.t28 b{order:-2}
.t2::before{background:radial-gradient(ellipse at 50% 20%,#36377a,var(--base) 70%)}.t2{border:1px solid #c9caff40}
.t2 small,.t8 small,.t13 small,.t18 small{letter-spacing:1px;color:var(--accent)}
.t3::before{background:linear-gradient(to top,#38486e,var(--base) 75%)}
.t3 span,.t11 span,.t15 span,.t20 span,.t24 span{background:var(--accent);color:#112237;padding:2px 6px;border-radius:4px}
.t4::before{background:linear-gradient(130deg,#ffffff22,transparent 42%,#0002 43%),var(--base)}.t4{border-left:3px solid var(--accent)}
.t4 b,.t8 b,.t13 b,.t20 b,.t26 b{color:var(--accent)}
.t5,.t7,.t12,.t14,.t17,.t19{font-family:Georgia,serif}
.t5 i{order:3}.t5 span{font-style:italic}
.t6::before{background:linear-gradient(#164563,var(--base))}
.t7::before{background:repeating-linear-gradient(45deg,#ffffff0b 0 2px,transparent 2px 6px),var(--base)}.t7{border:3px double #b47451}
.t7 span,.t9 span,.t12 span,.t14 span,.t16 span,.t18 span,.t23 span,.t25 span,.t26 span{order:-1}
.t8{border:1px solid #ffffff26}.t8 b,.t23 b,.t25 b,.t27 b{background:#ffffff16;border-radius:30px;padding:2px 6px}
.t9{border:1px dashed #7e94ab}.t9 small,.t19 small{border-top:1px dashed currentColor;width:90%;padding-top:4px}
.retro{font-family:monospace}
.t10{border:3px solid #485058;box-shadow:inset 0 0 12px #000}
.t10 b,.t15 b{color:#fff3dc;background:linear-gradient(#343434 48%,#010101 49%,#262626 55%);padding:4px;box-shadow:0 1px #fff5,inset 0 1px 3px #000}
.t11::before{background:repeating-linear-gradient(#0003 0 1px,transparent 1px 4px),var(--base)}.t11{border:3px outset #aa72e9;text-shadow:2px 2px #4e2068;}
.t11 span{text-shadow:none}.t11 b{color:#ffdc60}.t12{border:4px double #ffe3b4;box-shadow:inset 0 0 10px #0007}
.t13::before{background:linear-gradient(160deg,transparent 30%,#bb573b 30% 34%,#ce8e43 34% 38%,#eac670 38% 42%,transparent 42%),var(--base)}
.t13 i{order:-1}.t14{border:5px solid white;box-shadow:inset 0 0 6px #0002}.t14 b{font-style:italic}
.t15::before{background:repeating-linear-gradient(100deg,#ffffff08 0 2px,transparent 2px 5px),var(--base)}.t15{border:4px ridge #697583;}
.t16{border:1px solid #784019}.t16 b{color:#ffab56;text-shadow:0 0 8px #fa6100;letter-spacing:1px}
.t17{outline:2px dashed #b14c37;outline-offset:-4px}.t17 small{font-style:italic}
.t18::before{background:radial-gradient(ellipse at bottom,#653868,var(--base) 80%)}.t18 b{font-style:italic}
.t19{border-top:6px solid #ae5929}.t19 i{order:3}
.t20::before{background:radial-gradient(ellipse at bottom,#4e3161,var(--base))}
.t21{border:2px solid #80ba76}.t21 b{border-bottom:2px solid var(--accent)}
.t22{border-top:5px dashed #ffbf58}.t22 small,.t24 small{font-family:monospace}
.t23::before{background:radial-gradient(#ffeebe25 1px,transparent 1px) 0 0/9px 9px,var(--base)}
.t24{border-bottom:4px double #abb0cd}.t25{border:3px groove #7286ac;font-family:monospace}
.t26::before{background:radial-gradient(#683b80,var(--base) 75%)}.t26{font-family:Georgia,serif;}
.t27{border-top:4px solid #acd19c}.t28::before{background:linear-gradient(#0d6577,var(--base))}
.t29::before{background:linear-gradient(#324b78,var(--base))}
.actor{transform-origin:50px 40px}
@media(prefers-reduced-motion:no-preference){
 .live .actor,.live i:has(img),.live i:has(ha-icon){animation:var(--action) var(--speed) ease-in-out infinite}
}
:host([paused]) *{animation-play-state:paused!important}
@keyframes lift{45%{transform:translateY(4px)}65%{transform:translateY(-13px)}}
@keyframes peek{40%,70%{transform:translateX(-9px) rotate(-8deg)}}
@keyframes hoist{50%{transform:translateY(-14px)}75%{transform:rotate(5deg)}}
@keyframes spring{40%{transform:translateY(8px) scaleY(.65)}56%{transform:translateY(-9px) scaleY(1.13)}75%{transform:scaleY(.9)}}
@keyframes run{0%{transform:translateX(-85%)}35%,55%{transform:none}100%{transform:translateX(85%)}}
@keyframes scan{25%{transform:translateX(10px)}50%{transform:translateX(10px) rotate(12deg)}75%{transform:translateX(-10px) rotate(-12deg)}}
@keyframes spell{40%{transform:translateY(18px) scale(.25);opacity:.2}70%{transform:translateY(-7px) rotate(360deg)}100%{transform:rotate(360deg)}}
@keyframes swing{0%,100%{transform:rotate(-18deg)}50%{transform:rotate(18deg)}}
.t27 .actor{transform-origin:50px 4px}
@keyframes swim{25%{transform:translate(-9px,-6px) rotate(-9deg)}75%{transform:translate(8px,8px) rotate(9deg)}}
@keyframes glide{33%{transform:translate(-8px,6px) rotate(-6deg)}66%{transform:translate(7px,-3px)}}
`;
const symbols=[
 'M25 29Q15 23 19 36Q21 43 25 40Q30 44 31 34Q32 26 25 29M25 28Q24 24 29 23',
 'M22 24H28V28L30 32V41H20V32L22 28ZM21 34H29M22 37H28',
 'M18 26H28V38H18ZM22 30H25M22 33H25M31 29V41H21',
 'M18 25H25L24 32Q22 36 19 32ZM21 34V40M18 40H24M29 26H31V30L33 33V40H27V33L29 30Z'
];
function icon(item,index,theme,d){
 const node=document.createElement('i');
 if(/^\/(local|affalddk)\/[\w./%-]+$/i.test(item.icon)){
   const img=new Image();img.src=item.icon;img.alt='';node.append(img);
 }else if(/^mdi:[\w-]+$/.test(item.icon)){
   const ha=document.createElement('ha-icon');ha.setAttribute('icon',item.icon);node.append(ha);
 }else{
   const symbol=item.symbol===''?index%4:Number(item.symbol);
   node.innerHTML=`<svg viewBox="0 0 100 80" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${illustration(theme,Number.isInteger(symbol)?symbol:index%4,d)}</svg>`;
 }
 return node;
}
class TrashPulse extends HTMLElement{
 static get themeNames(){return [...themes]}
 static resolveTheme(name){return Object.hasOwn(retiredTrash,name)?retiredTrash[name]:name}
 static getConfigElement(){return document.createElement('trashpulse-editor')}
 static getStubConfig(){return {theme:'Terrarium',animation_days:2,items:[{entity:''}]}}
 constructor(){
   super();this.attachShadow({mode:'open'});
   this.visibility=()=>{
     this.toggleAttribute('paused',document.hidden||this.offscreen);
     if(!document.hidden&&!this.offscreen)this.update();
   };
   this.observer=new IntersectionObserver(entries=>{
     this.offscreen=!entries.at(-1).isIntersecting;this.visibility();
   });
 }
 connectedCallback(){
   document.addEventListener('visibilitychange',this.visibility);
   this.visibility();this.observer.observe(this);
   this.timer=setInterval(()=>{if(!document.hidden&&!this.offscreen)this.update()},60000);
   this.update();
 }
 disconnectedCallback(){document.removeEventListener('visibilitychange',this.visibility);clearInterval(this.timer);this.observer.disconnect()}
 getCardSize(){return Math.ceil((this.c?.height||150*Math.ceil((this.c?.items.length||1)/(this.c?.columns||4)))/50)}
 setConfig(config){
   this.c={...defaults,...config};
   if(Object.hasOwn(retiredTrash,this.c.theme))this.c.theme=retiredTrash[this.c.theme];
   if(!themes.includes(this.c.theme))this.c.theme=this.c.theme==='Lid Lift'?'Jack in the Box':themes[0];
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
   const theme=Math.max(0,themes.indexOf(c.theme)),style=theme,retro=style>=10&&style<20;
   this.shadowRoot.innerHTML='<style>'+css+'</style><ha-card><section></section></ha-card>';
   const panel=this.shadowRoot.querySelector('ha-card'),grid=panel.firstChild;
   panel.style.cssText=`width:${num('width')?num('width')+'px':'100%'};max-width:100%;height:${num('height')?num('height')+'px':'auto'};background:color-mix(in srgb,${color(c.background_color,defaults.background_color)} ${num('background_opacity')}%,transparent);border:${c.show_border?'1px solid var(--divider-color,#8886)':'none'};border-radius:${num('radius')}px`;
   const cols=Math.max(1,Math.min(c.items.length,num('columns')||c.items.length));
   grid.style.cssText=`--grid-height:${num("height")?"100%":"0px"};grid-template-columns:repeat(${cols},minmax(0,1fr));gap:${num('gap')}px;padding:${num('margin')}px`;
   if(!c.items.length)grid.textContent=t('Tilføj en beholder','Add a bin');
   const entries=[],da=t(true,false);
   c.items.forEach((item,i)=>{
     const s=states[i],raw=item.attribute?s?.attributes?.[item.attribute]:s?.state;
     const d=['unknown','unavailable'].includes(s?.state)?null:days(raw,this.today,zone);
     const active=due(d,num('animation_days')),valid=d!==null&&d>=0;
     const b=document.createElement('button'),light=[1,5,7,9,14,17,19].includes(style);
     const accent=color(item.color,(light?['#238364','#be580d','#2365a8','#804db5']:['#65dca9','#ffb254','#79bfff','#c8a4ff'])[i%4]);
     const led=!valid?'#9099a6':d===0?'#ff5256':active?'#ffb32f':'#52e49f';
     b.className='t'+style+(theme>30?' compact':'')+(color(c.theme_color,'')?' custom-bg':'')+(retro?' retro':'')+(active&&theme>=20?' live':'');
     b.style.cssText=`--tile-alpha:${Math.min(100,num('theme_opacity'))/100};--custom-bg:${color(c.theme_color,'transparent')};--base:${palettes[style]};--fg:${color(c.text_color,light?'#162630':'#f2f7fc')};--led:${led};--accent:${accent};--size:min(${num('icon_size')}px,100%);--speed:${Math.max(.5,num('speed')/10)}s;--pad:${num('padding')}px;--action:${actions[theme-20]||'none'};gap:${num('icon_gap')}px;border-radius:${num('radius')}px;padding:${num('padding')}px min(${num('padding')}px,1cqw)`;
     const name=item.name||s?.attributes?.friendly_name||item.entity||t('Vælg sensor','Select sensor');
     const primary=!valid?t('Ukendt','Unknown'):d===0?t('I dag','Today'):d===1?t('I morgen','Tomorrow'):d+t(' dage',' days');
     const date=valid?new Date((this.today+d)*86400000).toLocaleDateString(t('da-DK','en-GB'),{day:'numeric',month:'short',timeZone:'UTC'}):'—';
     const fraction=Number(item.symbol);
     const type=item.symbol!==''&&item.symbol!=null&&Number.isInteger(fraction)&&fraction>=0&&fraction<=3?fraction:i%4;
     if(theme===30){
       entries.push({name,primary,date,d:valid?d:null,live:active,accent});return;
     }
     function add(tag,value,size){
       const el=document.createElement(tag);el.textContent=value;
       el.style.fontSize='min('+num(size)+'px,'+(80/cols/Math.max(5,value.length*.65))+'cqw)';
       b.append(el);
     }
     if(theme>30&&c.show_icon){
       b.innerHTML=compact(theme-31,type,accent,c.show_name?name:'',c.show_primary?primary:'',c.show_secondary?date:'',valid?d:null,da,c.show_light,led,active,i);
     }else{
     if(c.show_light)b.append(document.createElement('em'));
     if(c.show_icon)b.append(icon(item,i,theme,d));
     if(c.show_name)add('span',name,'name_size');
     if(c.show_primary)add('b',primary,'primary_size');
     if(c.show_secondary)add('small',date,'secondary_size');
     }
     b.setAttribute('aria-label',[name,primary,date].join(', '));
     b.disabled=!item.entity;
     b.onclick=()=>this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:item.entity},bubbles:true,composed:true}));
     grid.append(b);
   });
   if(entries.length){
     grid.style.setProperty('--speed',Math.max(.5,num('speed')/10)+'s');
     grid.innerHTML=panorama(entries,da);
     grid.querySelectorAll('[data-bin]').forEach(el=>{
       const i=+el.dataset.bin,v=entries[i];
       el.setAttribute('aria-label',[v.name,v.primary,v.date].join(', '));
       el.onclick=()=>{if(c.items[i].entity)this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:c.items[i].entity},bubbles:true,composed:true}))};
       el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.onclick()}};
     });
   }
 }
}
