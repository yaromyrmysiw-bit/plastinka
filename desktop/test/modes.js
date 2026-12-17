const { chromium } = require('playwright-core');
const { pathToFileURL } = require('node:url');
const path = require('node:path');

module.exports = async function modes({ app, page, ps, wins, shot, sleep, check }) {
  const size = () => app.evaluate(({screen}) => {
    const {width,height} = screen.getPrimaryDisplay().size;
    return width+'x'+height;
  });
  const original = await size();
  const audio = () => page.evaluate(() => {
    const p = Plastinka;
    return { t:p.active().el.currentTime, key:p.cur.key, playing:p.playing, mini:!!p.pip };
  });
  const visible = rows => {
    const m = rows.find(w => w.title === 'Plastinka mini');
    const fg = rows.find(w => w.fg);
    return !!(m?.topmost && fg && m.z < fg.z);
  };
  const measure = async (label, action) => {
    const before = await audio();
    const result = await action();
    const after = await audio();
    const advanced = after.playing && after.mini && (after.key !== before.key || after.t > before.t + 0.1);
    check(label, advanced && result.ok, { ...result, advanced });
  };
  console.log('Original display',original);
  const rect = rows => rows.find(w=>w.title==='Plastinka mini').rect;
  const [l,t,r,b] = rect(wins());
  const point = [Math.round((l+r)/2),Math.round(t+(b-t)*0.28)];
  await page.evaluate(()=>{
    window.dragTrace=[];
    for (const name of ['pointerdown','pointermove','pointerup','lostpointercapture']) {
      Plastinka.pip.document.addEventListener(name,e=>{
        if(name!=='pointermove'||e.buttons) window.dragTrace.push([name,e.buttons,e.target.className?.toString()]);
      },true);
    }
  });
  const [moved,released] = ps('drag',point.join(',')).split(/\r?\n/).map(line=>rect(JSON.parse(line)));
  console.log('Drag trace',JSON.stringify(await page.evaluate(()=>window.dragTrace.slice(0,20))));
  check('Physical drag and release', moved[0]<l-50 && moved[0]===released[0],{l,moved,released});
  await app.evaluate(({BrowserWindow,screen})=>{
    const mini = BrowserWindow.getAllWindows().find(w=>w.getTitle()==='Plastinka mini');
    const wa = screen.getPrimaryDisplay().workArea;
    mini.setPosition(wa.x+wa.width-mini.getBounds().width,wa.y+50);
  });
  const browser = await chromium.launch({ channel:'chrome', headless:false, args:['--window-position=0,0','--window-size=850,640'] });
  try {
    const ctx = await browser.newContext({viewport:null});
    const tabs = await ctx.newPage();
    await tabs.setContent('<title>PlOther</title><h1>Second tab</h1>');
    const video = await ctx.newPage();
    await video.goto(pathToFileURL(path.join(__dirname,'video.html')).href);
    await video.waitForFunction(()=>document.querySelector('video').currentTime > .1);
    const v = video.locator('video');
    const clock = () => v.evaluate(el=>el.currentTime);
    const videoMode = async full => {
      const t = await clock();
      await sleep(900);
      const rows = wins(), fg = rows.find(w=>w.fg);
      const playing = Math.abs(await clock()-t) > .1;
      const fullscreen = await video.evaluate(()=>!!document.fullscreenElement);
      const over = visible(rows);
      return {ok: playing && over && fullscreen===full && fg?.title.startsWith('PlVideo'), playing,fullscreen,over,foreground:fg?.title};
    };
    await app.evaluate(({BrowserWindow})=>BrowserWindow.getAllWindows().find(w=>w.isMinimizable()).minimize());
    await measure('Chrome windowed video',()=>videoMode(false));
    await v.click();
    await measure('Chrome fullscreen video',()=>videoMode(true));
    shot('video-full');
    await video.evaluate(async()=>{if(document.fullscreenElement) await document.exitFullscreen()});
    await sleep(600);
    for(const modifier of ['ctrl','alt']) {
      await measure(modifier+'+Tab x10',async()=>{
        const frames = [wins(), ...ps('switch',modifier).split(/\r?\n/).map(s=>JSON.parse(s))];
        const titles = frames.map(rows=>rows.find(w=>w.fg)?.title || '');
        const changes = titles.slice(1).filter((t,i)=>t && t!==titles[i]).length;
        const over = frames.slice(1).filter(visible).length;
        const tabsOK = modifier!=='ctrl'||titles.every(t=>/^Pl(Video|Other)/.test(t));
        return {ok:changes===10 && over===10 && tabsOK,changes,over,titles};
      });
    }
    const modes = new Set([original]);
    for (const target of ['1920x1080','1280x720','1024x768']) {
      const code = ps('resize',target);
      await sleep(1200);
      const actual = await size();
      console.log('Display request',target,code,actual);
      if(actual!==target) continue;
      modes.add(actual);
      await measure('Display '+actual,async()=>{
        const rows=wins(), mini=rows.find(w=>w.title==='Plastinka mini');
        const [w,h]=actual.split('x').map(Number);
        const [x,y,r,b]=mini?.rect||[];
        return {ok:visible(rows)&&x>=0&&y>=0&&r<=w&&b<=h,rect:mini?.rect};
      });
      shot('display-'+actual);
    }
    check('Multiple desktop resolutions',modes.size>1,[...modes]);
  } finally {
    await browser.close();
    await app.evaluate(({BrowserWindow})=>BrowserWindow.getAllWindows().find(w=>w.isMinimized())?.restore());
    if(await size()!==original) ps('resize',original);
  }
};
