from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,os
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv("CHROME_BIN"))
    page=browser.new_page(device_scale_factor=2)
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.set_content('<!doctype html><body style="background:#12161a"><trashpulse-card style="display:block;width:480px"></trashpulse-card><trashpulse-editor></trashpulse-editor>')
    page.add_script_tag(type='module',path='dist/trashpulse-card.js')
    page.evaluate("""async()=>{
      await customElements.whenDefined('trashpulse-card');
      window.card=document.querySelector('trashpulse-card');
      window.editor=document.querySelector('trashpulse-editor');
      const items=['Food','Plastic','Paper','Glass'].map((name,i)=>({name,entity:'sensor.demo_'+i}));
      window.cfg={items,theme:'Fraktionsbåndet'};
      window.h={language:'en',config:{time_zone:'Europe/Copenhagen'},states:Object.fromEntries(items.map(({entity},i)=>[entity,{state:['1.0','2.0','7','11'][i]}]))};
      card.setConfig(cfg);editor.setConfig(cfg);card.hass=editor.hass=h;
      window.themes=[...editor.shadowRoot.querySelectorAll('optgroup option')].map(e=>e.value);
      editor.addEventListener('config-changed',e=>card.setConfig(e.detail.config));
    }""")
    if '--capture' in sys.argv:
        page.locator('trashpulse-card').screenshot(path='assets/trashpulse.png')
    assert page.evaluate('themes.length')==38
    for width in [320,480,640]:
        page.evaluate("""w=>{
         card.style.width=w+'px';
         for(const theme of themes){
          card.setConfig({...cfg,theme});
          const root=card.shadowRoot;
          if(theme==='Morgenruten'){
            if(root.querySelectorAll('[data-bin]').length!==4||!root.getAnimations().length)throw Error(theme);
            continue;
          }
          if(root.querySelectorAll('.live').length!==(themes.indexOf(theme)>=20?2:0))throw Error(theme);
          if(root.querySelectorAll('button').length!==4||[...root.querySelectorAll('button')].some(b=>!!b.getAnimations({subtree:true}).length!==b.classList.contains('live')))throw Error("motion "+theme);
          if(root.querySelector('section').scrollWidth>w)throw Error('overflow '+theme);
         }
        }""",width)
    page.locator('trashpulse-editor input[type=range]').first.fill('0')
    assert page.locator('trashpulse-card .live').count()==0
    page.evaluate("h.states['sensor.demo_0'].state='unavailable';card.hass=h")
    assert 'Unknown' in page.locator('trashpulse-card button').first.get_attribute('aria-label')
    page.evaluate("""()=>{
      for(const theme of themes){
        if(theme==='Morgenruten')continue;
        card.setConfig({...cfg,theme,theme_color:'#123456',theme_opacity:37});
        const b=card.shadowRoot.querySelector('button'),bg=getComputedStyle(b,'::before');
        if(bg.backgroundColor!=='rgb(18, 52, 86)'||+bg.opacity!==.37||getComputedStyle(b).opacity!=='1')throw Error(theme);
      }
    }""")
    page.evaluate("""()=>{
      for(const theme of themes.slice(30)){
        card.setConfig({...cfg,theme,animation_days:0});
        if(card.shadowRoot.getAnimations().length)throw Error('idle '+theme);
      }
      card.setConfig(cfg);
      const old=card.shadowRoot.firstChild;
      for(let i=0;i<100;i++)card.hass={...h};
      if(old!==card.shadowRoot.firstChild)throw Error('redundant render');
      card.style.transform='translateY(2000px)';
    }""")
    page.wait_for_function("card.hasAttribute('paused') && card.shadowRoot.getAnimations().every(a=>a.playState==='paused')",timeout=5000)
    page.evaluate("card.style.transform=''")
    page.wait_for_function("!card.hasAttribute('paused')",timeout=5000)
    page.evaluate("""()=>{
      const root=card.shadowRoot;
      card.setConfig({...cfg,theme:'Varevognen',animation_days:2,show_light:false});
      for(const [i,state] of ['3','2','0','unavailable'].entries()) h.states[cfg.items[i].entity].state=state;
      card.hass=h;
      const lights=[...root.querySelectorAll('button')].map(b=>!!b.querySelector('.reflector'));
      if(String(lights)!=='false,true,true,false')throw Error('beacon threshold');
      if(root.querySelectorAll('radialGradient').length!==2)throw Error('idle graphics');
      const moving=root.getAnimations();
      if(moving.length!==6)throw Error('expected two active trucks');
      for(let i=0;i<100;i++)card.hass={...h};
      if(!root.getAnimations().includes(moving[0]))throw Error('restarted animation');
      card.style.transform='translateY(2000px)';
    }""")
    page.wait_for_function("card.hasAttribute('paused') && card.shadowRoot.getAnimations().every(a=>a.playState==='paused')",timeout=5000)
    page.evaluate("card.style.transform=''")
    page.wait_for_function("card.shadowRoot.getAnimations().length===6 && card.shadowRoot.getAnimations().every(a=>a.playState==='running')",timeout=5000)
    assert not errors,errors
    page.emulate_media(reduced_motion="reduce")
    assert page.evaluate("card.shadowRoot.getAnimations().length")==0
    assert page.evaluate("card.setConfig({...cfg,theme:themes[30]});card.shadowRoot.getAnimations().length")==0
    browser.close()
