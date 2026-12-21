// Serve desktop/app at localhost:8390 after npm run prepare-app.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
(async()=>{
  const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{channel:'chrome'});
  try {
    const page=await browser.newPage({viewport:{width:1100,height:760}});
    const errors=[], external=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',req=>{if(/^https?:/.test(req.url()) && new URL(req.url()).hostname!=='localhost') external.push(req.url());});
    await page.goto('http://localhost:8390/');
    await page.waitForFunction(()=>Plastinka.tracks.length===6);
    await page.evaluate(()=>{
      const p=Plastinka;
      p.set('lang','ru');
      p.like(p.tracks[0],true);
      p.newPlaylist('Ночь • Ніч',[p.tracks[1].key,p.tracks[0].key]);
      p.openSettings('lib');
    });
    const pane=page.locator('[data-collection]');
    const [download]=await Promise.all([page.waitForEvent('download'),pane.locator('button').first().click()]);
    const path=await download.path();
    const raw=await fs.readFile(path,'utf8');
    assert.equal(JSON.parse(raw).playlists.length,1);
    await page.evaluate(()=>{
      const p=Plastinka;
      p.deletePlaylist(p.lib.playlists[0].id);
      p.like(p.tracks[0],false);
      p.newPlaylist('Keep',[]);
    });
    const input=pane.locator('input');
    for(let i=0;i<2;i++){
      await input.setInputFiles(path);
      await page.waitForFunction(i=>document.querySelector('[data-collection] [role=status]').textContent.includes('списков '+(1-i)),i);
    }
    await page.reload();
    await page.waitForFunction(()=>Plastinka.tracks.length===6);
    assert.deepEqual(await page.evaluate(()=>[Plastinka.lib.playlists.map(p=>p.name),Plastinka.isLiked(Plastinka.tracks[0])]),[['Keep','Ночь • Ніч'],true]);
    assert.deepEqual(errors,[]); assert.deepEqual(external,[]);
    console.log('PASS JSON UI round trip, duplicate import, likes after reload, zero external HTTP requests');
  } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
