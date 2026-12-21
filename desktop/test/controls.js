module.exports = async ({page, app, check, sleep, wins, shot}) => {
  const cmd = id => page.evaluate(id=>Plastinka.desktop.command(id),id);
  const state = () => page.evaluate(()=>({...Plastinka.s.desktop, type:Plastinka.s.miniType,lock:Plastinka.s.miniLock}));
  const mini = () => wins().find(w=>w.title==='Plastinka mini');
  await cmd('settings');
  const panel = page.locator('[data-pane=desktop]');
  await panel.waitFor({timeout:5000});
  check('desktop preferences',await panel.isVisible());
  shot('desktop-preferences');
  const click = k=>panel.locator('[data-do="'+k+'"]').click({timeout:5000});
  await click('game'); await sleep(600);
  let d=await state();
  check('game click-through',d.lock && d.quiet && d.eco && mini()?.transparent);
  await click('stream');
  check('private artwork',await page.evaluate(()=>{
    const w=Plastinka.pip;
    return w.getComputedStyle(w.document.querySelector('.pl-label')).visibility==='hidden';
  }));
  await click('work'); await sleep(500);
  d=await state();
  check('work unlocked',!d.lock && d.type==='bar' && d.pauseLock && !d.hideInfo);
  await click('save');
  await click('night');
  d=await state();
  check('night limit',d.cap<=35 && d.still && d.type==='card');
  await click('undo');
  check('undo restores work', (await state()).type==='bar');
  await click('reset');
  await click('load');
  check('saved layout survives reset',(await state()).pauseLock);
  await click('reset');
  await sleep(400);
  const area=await app.evaluate(({screen})=>screen.getPrimaryDisplay().workArea);
  for(const key of ['tl','bl','br','tr']){
    await panel.locator('[data-choice="'+key+'"]').click({timeout:5000});
    await sleep(300);
    const [x,y,r,b]=mini().rect;
    check('dock '+key,Math.abs((key.endsWith('l')?x-area.x:area.x+area.width-r)-12)<=2 &&
      Math.abs((key.startsWith('t')?y-area.y:area.y+area.height-b)-12)<=2,[x,y,r,b]);
  }
  await click('lock'); await click('recover');
  d=await state();
  check('rescue unlocks',!d.lock && !d.freeze && d.opacity===100 && d.corner==='br');
  const before=await page.evaluate(()=>Plastinka.s.volume);
  await click('duck'); await sleep(350);
  const quiet=await page.evaluate(()=>Plastinka.master.gain.value);
  await click('duck'); await sleep(350);
  check('call attenuation restores volume',await page.evaluate(({before,quiet})=>Plastinka.s.volume===before && Plastinka.master.gain.value>quiet*3,{before,quiet}));
  for(const [id,expected] of [['timer30',30],['timer60',60],['timerEnd','end'],['timerOff',null]]){
    await cmd(id);
    check(id, await page.evaluate(()=>Plastinka.sleep?.end?'end':Plastinka.sleep?.min||null)===expected);
  }
  await cmd('keys');
  check('release shortcuts',await app.evaluate(({globalShortcut})=>!globalShortcut.isRegistered('Control+Alt+K')));
  await cmd('keys');
  check('restore shortcuts',await app.evaluate(({globalShortcut})=>globalShortcut.isRegistered('Control+Alt+K')));
  await click('reset');
  await page.keyboard.press('Escape');
};
