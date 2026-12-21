// Run with node test/tray-unit.js. Stub only the native boundary, without opening a desktop.
const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const events = new EventEmitter(), messages = [];
const monitor = {workArea:{x:-1920,y:0,width:1920,height:1040}};
let tray, menu, position, shown=false;
class Tray extends EventEmitter {
  constructor(){super(); tray=this;}
  setToolTip(){}
  setContextMenu(){}
  popUpContextMenu(items){menu=items;}
}
const electron = {
  Tray, ipcMain:events, screen:{getPrimaryDisplay:()=>monitor,getDisplayMatching:()=>monitor},
  app:Object.assign(new EventEmitter(),{commandLine:{appendSwitch(){}},getPath:()=>'.',requestSingleInstanceLock:()=>false,exit(){}}),
  nativeImage:{createFromPath(){}}, Menu:{buildFromTemplate:items=>items}
};
const webContents={send:(...msg)=>messages.push(msg)};
const main={webContents,isDestroyed:()=>false,isMinimized:()=>false,show(){shown=true;},focus(){}};
const child={isDestroyed:()=>false,getBounds:()=>({width:320,height:240}),setOpacity(){},setPosition(x,y){position=[x,y];}};
const dir=path.resolve(__dirname,'..');
const src=fs.readFileSync(path.join(dir,'main.js'),'utf8');
vm.runInNewContext(src+'\nwin=main; mini=child; makeTray();', {
  __dirname:dir,main,child,process:{platform:'win32',on(){}},
  require:id=>id==='electron'?electron:require(id)
});
function click(label,channel,id) {
  tray.emit('right-click');
  const item=menu.flatMap(x=>x.submenu||[x]).find(x=>x.label===label);
  assert(item,label);
  item.click();
  assert.deepEqual(messages.pop(),[channel,id]);
}
for(const [label,id] of Object.entries({
  'Mute / unmute':'mute','Volume up':'volUp','Volume down':'volDown','Back 5 s':'back',
  'Forward 5 s':'fwd','Like / unlike':'like', Shuffle:'shuffle',Repeat:'repeat',Play:'play',
  'Next track':'next','Previous track':'prev','Mini player':'mini'
})) click(label,'global-key',id);
events.emit('playing',{},true);
click('Pause','global-key','play');
events.emit('desktop-options',{sender:webContents},{corner:'br',gap:12,noKeys:true});
assert.deepEqual(position,[-332,788]);
for(const [label,id] of Object.entries({
  'Enable global shortcuts':'keys','Unlock mini player':'unlock','Bring back to primary screen':'recover',
  Game:'game',Stream:'stream',Work:'work',Night:'night','My layout':'load',
  'Quiet for call / restore':'duck','After this track':'timerEnd','30 min':'timer30',
  '60 min':'timer60',Cancel:'timerOff','Desktop settings':'settings'
})) click(label,'desktop-command',id);
assert(shown);
events.emit('desktop-options',{sender:webContents},{corner:'tl',gap:20});
assert.deepEqual(position,[-1900,20]);
events.emit('desktop-options',{sender:{}},{corner:'br',gap:5});
assert.deepEqual(position,[-1900,20]);
console.log('PASS tray routing, paused and playing labels, disabled shortcuts, negative monitor coordinates, sender validation');
