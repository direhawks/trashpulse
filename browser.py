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
      window.cfg={items,theme:'Kerbside'};
      window.h={language:'en',config:{time_zone:'Europe/Copenhagen'},states:Object.fromEntries(items.map(({entity},i)=>[entity,{state:['1','2','7','11'][i]}]))};
      card.setConfig(cfg);editor.setConfig(cfg);card.hass=editor.hass=h;
      window.themes=[...editor.shadowRoot.querySelectorAll('optgroup option')].map(e=>e.value);
      editor.addEventListener('config-changed',e=>card.setConfig(e.detail.config));
    }""")
    if '--capture' in sys.argv:
        page.locator('trashpulse-card').screenshot(path='assets/trashpulse.png')
    assert page.evaluate('themes.length')==40
    for width in [320,480,640]:
        page.evaluate("""w=>{
         card.style.width=w+'px';
         for(const theme of themes){
          card.setConfig({...cfg,theme});
          const root=card.shadowRoot;
          if(root.querySelectorAll('.live').length!==(themes.indexOf(theme)>=20?2:0))throw Error(theme);
          if(root.querySelectorAll('button').length!==4||[...root.querySelectorAll('button')].some(b=>!!b.getAnimations({subtree:true}).length!==b.classList.contains('live')))throw Error("motion "+theme);
          if(root.querySelector('section').scrollWidth>w)throw Error('overflow '+theme);
         }
        }""",width)
    page.locator('trashpulse-editor input[type=range]').first.fill('0')
    assert page.locator('trashpulse-card .live').count()==0
    page.evaluate("h.states['sensor.demo_0'].state='unavailable';card.hass=h")
    assert page.locator('trashpulse-card b').first.inner_text()=='Unknown'
    page.evaluate("""()=>{
      for(const theme of themes){
        card.setConfig({...cfg,theme,theme_color:'#123456',theme_opacity:37});
        const b=card.shadowRoot.querySelector('button'),bg=getComputedStyle(b,'::before');
        if(bg.backgroundColor!=='rgb(18, 52, 86)'||+bg.opacity!==.37||getComputedStyle(b).opacity!=='1')throw Error(theme);
      }
    }""")
    assert not errors,errors
    page.emulate_media(reduced_motion="reduce")
    assert page.evaluate("card.setConfig({...cfg,theme:themes[30]});card.shadowRoot.getAnimations().length")==0
    browser.close()
