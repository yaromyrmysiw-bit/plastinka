// Run npm run prepare-app in desktop and serve app on localhost:8390. Requires playwright-core and Chrome.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{
let b=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{channel:'chrome'}),args:['--autoplay-policy=no-user-gesture-required']})
let p=await b.newPage({viewport:{width:1100,height:760},serviceWorkers:'block'})
let errors=[]
p.on('pageerror',e=>errors.push(e.message))
await p.addInitScript(()=>window.plastinkaNative=new Proxy({},{get:(_,key)=> (...args)=>{if(key==='desktop')window.opt=args[0];if(key==='onDesktop')window.cmd=args[0]}}))
await p.goto('http://localhost:8390/',{waitUntil:'domcontentloaded'})
await p.waitForFunction(()=>Plastinka.tracks.length===6)
await p.evaluate(()=>{Plastinka.set('lang','ru');Plastinka.openSettings('desktop')})
await p.waitForTimeout(300)

const btn=async id=>p.click('[data-do='+id+']',{timeout:3500})
const val=async()=>p.evaluate(()=>window.opt)
for(const name of ['freeze','hideInfo','quiet','eco','still','pauseLock','pauseSleep','keepTray','noKeys','focusImport']){
let before=(await val())[name];await btn(name);assert.equal((await val())[name],!before);console.log('PASS', name)
}
for (const [k,v] of [['cap',25],['gap',44],['opacity',60]]){
await p.locator('[data-desk-key='+k+']').evaluate((el,n)=>{el.value=n;el.dispatchEvent(new Event('input',{bubbles:true}))},v)
assert.equal((await val())[k],v)
}
await btn('save');let saved=await val()
await p.reload({waitUntil:'domcontentloaded'})
await p.waitForFunction(()=>Plastinka.tracks.length===6)
assert.deepEqual(saved,await val());console.log('PASS reload')
await p.evaluate(()=>{window.cmd('reset');window.cmd('load')})
assert.deepEqual(saved,await val()); console.log('PASS saved layout')
await p.evaluate(()=>Plastinka.play(0))
await p.waitForTimeout(500)
assert(await p.evaluate(()=>Plastinka.master.gain.value<.065 && Plastinka.playing))
console.log('PASS audio cap')
assert(await p.evaluate(()=>{
 const P=Plastinka
 const send=(key,opts)=>document.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true,cancelable:true,...opts}))
 send(' ',{repeat:true})
 if(!P.playing)return false
 send('m',{isComposing:true})
 if(P.s.muted)return false
 const before=P.s.volume
 send('ArrowDown',{repeat:true})
 return P.s.volume<before
}))
console.log('PASS held keys and composition')
await p.evaluate(()=>window.cmd('pauseLock'))
assert.equal(await p.evaluate(()=>Plastinka.playing),false)
await p.evaluate(()=>Plastinka.toggle())
await p.waitForTimeout(350)
await p.evaluate(()=>window.cmd('pauseSleep'))
assert.equal(await p.evaluate(()=>Plastinka.playing),false)
console.log('PASS lock and sleep callbacks')
await p.evaluate(()=>Plastinka.setSleep(.001));await p.waitForTimeout(550)
assert.equal(await p.evaluate(()=>Plastinka.sleep),null)
await p.evaluate(()=>Plastinka.toggle());await p.waitForTimeout(400)
await p.evaluate(()=>Plastinka.setSleep(.001)); await p.waitForTimeout(600)
await p.evaluate(()=>window.cmd('timerOff'));await p.waitForTimeout(6500)
assert(await p.evaluate(()=>Plastinka.playing && Plastinka.master.gain.value>.05))
console.log('PASS timer expiry on pause + cancelled fade')
await p.evaluate(()=>{window.cmd('night')});assert.equal((await val()).cap,25)
await p.evaluate(()=>{window.cmd('game')});assert(await p.evaluate(()=>Plastinka.s.miniLock))
await p.evaluate(()=>{window.cmd('stream')});assert(await p.evaluate(()=>Plastinka.pip.document.body.classList.contains('private-mini')))
assert(await p.evaluate(()=>{
const w=Plastinka.pip
return ['.pl-mini-meta b','.pl-mini-meta span','.pl-mp-list'].every(s=>{
 const el=w.document.querySelector(s)
 return el && w.getComputedStyle(el).visibility==='hidden'
})
}))
await p.evaluate(()=>{window.cmd('work')});assert.equal(await p.evaluate(()=>Plastinka.s.miniLock),false)
console.log('PASS profiles');assert.deepEqual(errors,[])
await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
