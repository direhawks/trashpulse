class TrashEditor extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'})}
 set hass(h){
   const old=this.h;this.h=h;
   if(!old||old.language!==h.language)this.render();
   else this.shadowRoot.querySelectorAll('ha-entity-picker').forEach(el=>el.hass=h);
 }
 setConfig(config){
   if(JSON.stringify(this.config)===JSON.stringify(config))return;
   this.config=structuredClone(config);this.render();
 }
 publish(refresh=false){
   this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:structuredClone(this.config)},bubbles:true,composed:true}));
   if(refresh)this.render();
 }
 render(){
   if(!this.config||!this.h)return;
   const c={...defaults,...this.config},t=tr(c,this.h),root=this.shadowRoot;
   if(Object.hasOwn(retiredTrash,c.theme))c.theme=retiredTrash[c.theme];
   if(!themes.includes(c.theme))c.theme=c.theme==='Lid Lift'?'Jack in the Box':themes[0];
   const open=[...root.querySelectorAll('details')].map(e=>e.open);
   root.innerHTML=`<style>
   :host{display:block;color:var(--primary-text-color)}
   details{border:1px solid var(--divider-color,#8885);border-radius:12px;margin:9px 0;padding:12px}
   summary{font-weight:600;cursor:pointer}label{display:grid;grid-template-columns:42% 1fr;align-items:center;margin:12px 0;gap:4px}
   input,select,button{box-sizing:border-box;min-width:0;max-width:100%;border:1px solid var(--divider-color,#8885);border-radius:8px;color:inherit;background:var(--card-background-color,#222);padding:8px;font:inherit;accent-color:var(--primary-color)}
   input[type=range]{width:100%;padding:0}input[type=checkbox]{justify-self:end;width:20px;height:20px}
   button{cursor:pointer;margin:4px;color:var(--primary-color)}.remove{color:var(--error-color,#f55)}
   ha-entity-picker{display:block;margin:10px 0}</style>`;
   let box,index=0;
   function el(tag,parent,text){
     const n=document.createElement(tag);if(text!=null)n.textContent=text;parent.append(n);return n;
   }
   function group(title){
     box=el('details',root);box.open=open[index]??(index===0);index++;el('summary',box,title);
   }
   const field=(key,label,type='text',obj=c)=>{
     const row=el('label',box),caption=el('span',row,label);
     const select=Array.isArray(type),range=typeof type==='number';
     const e=el(select?'select':'input',row);
     if(select){
       let parent=e;
       type.forEach((v,j)=>{
         if(key==='theme'&&j%10===0){
           parent=el('optgroup',e);parent.label=[t('Moderne','Modern'),'Retro',t('Animeret','Animated'),t('Tømning','Collection')][j/10];
         }
         el('option',parent,Array.isArray(v)?v[1]:v).value=Array.isArray(v)?v[0]:v;
       });
     }else e.type=range?'range':type;
     if(range){e.min=key==='columns'?1:key==='speed'?5:0;e.max=type}
     if(type==='checkbox')e.checked=obj[key];else e.value=obj[key]??'';
     const show=()=>{if(range)caption.textContent=label+' · '+(+e.value||(['width','height'].includes(key)?'Auto':0))};
     show();
     e.oninput=()=>{
       show();const value=type==='checkbox'?e.checked:range?+e.value:e.value;
       (obj===c?this.config:obj)[key]=value;
       this.publish(key==='language');
     };
   };
   const button=(title,fn)=>{const b=el('button',box,title);b.onclick=()=>{fn();this.publish(true)};return b};
   group(t('Tema og sprog','Theme and language'));
   field('language',t('Sprog','Language'),[['auto','Auto'],['da','Dansk'],['en','English']]);
   field('theme',t('Tema','Theme'),themes);
   field('animation_days',t('Dage før tømning','Days before pickup'),60);
   field('speed',t('Varighed (0,1 s)','Duration (0.1 s)'),60);
   group(t('Størrelse og afstand','Size and spacing'));
   for(const [k,da,en,max] of [
     ['columns','Kolonner','Columns',12],['width','Bredde','Width',1600],['height','Højde','Height',1200],
     ['icon_size','Ikon','Icon',140],['name_size','Navn','Name',40],['primary_size','Dage','Days',50],
     ['secondary_size','Dato','Date',40],['padding','Indre margen','Padding',48],['margin','Ydre margen','Outer spacing',48],
     ['gap','Afstand','Gap',40],['icon_gap','Ikonafstand','Icon gap',32],['radius','Afrunding','Radius',60]
   ])field(k,t(da,en),max);
   group(t('Farver og synlighed','Colours and visibility'));
   field('theme_color',t('Temabaggrund','Theme background'),'color');
   field('theme_opacity',t('Temaopacitet','Theme opacity'),100);
   button(t('Gendan temabaggrund','Restore theme background'),()=>{delete this.config.theme_color;delete this.config.theme_opacity});
   field('background_color',t('Baggrund','Background'),'color');
   field('background_opacity',t('Opacitet','Opacity'),100);
   field('text_color',t('Tekst','Text'),'color');
   button(t('Nulstil farver','Reset colours'),()=>{for(const k of ['theme_color','theme_opacity','background_color','text_color','background_opacity'])delete this.config[k]});
   ['border','icon','name','primary','secondary','light'].forEach((v,j)=>field('show_'+v,t(['Kant','Ikon','Navn','Dage','Dato','Statuslys'][j],['Border','Icon','Name','Days','Date','Light'][j]),'checkbox'));
   const list=this.config.items??=[];
   list.forEach((item,i)=>{
     group((i+1)+' · '+(item.name||item.entity||t('Beholder','Bin')));
     const picker=el('ha-entity-picker',box);picker.hass=this.h;picker.includeDomains=['sensor','input_datetime'];picker.value=item.entity;
     picker.addEventListener('value-changed',ev=>{ev.stopPropagation();item.entity=ev.detail.value||'';this.publish(true)});
     field('entity',t('Entitet','Entity'),'text',item);
     field('attribute',t('Attribut (valgfri)','Attribute (optional)'),'text',item);
     field('name',t('Navn','Name'),'text',item);
     field('symbol',t('Symbol','Symbol'),[['', 'Auto'],['0',t('Mad','Food')],['1',t('Plast','Plastic')],['2',t('Papir','Paper')],['3',t('Glas','Glass')]],item);
     field('icon',t('Ikon eller sti','Icon or path'),'text',item);
     field('color',t('Farve','Colour'),'color',item);
     if(i)button('↑',()=>list.splice(i-1,0,...list.splice(i,1)));
     if(i<list.length-1)button('↓',()=>list.splice(i+1,0,...list.splice(i,1)));
     button(t('Fjern','Remove'),()=>list.splice(i,1)).className='remove';
   });
   box=root;button(t('+ Tilføj beholder','+ Add bin'),()=>list.push({entity:''}));
 }
}
if(!customElements.get('trashpulse-card')){
 customElements.define('trashpulse-editor',TrashEditor);
 customElements.define('trashpulse-card',TrashPulse);
 (window.customCards??=[]).push({type:'trashpulse-card',name:'TrashPulse',description:'Waste collection countdown · Affaldstømning',preview:true});
}
