// Desktop-only settings. Playback data stays separate from layout snapshots.
(() => {
  const P = window.Plastinka, bridge = window.plastinkaNative;
  if (!bridge) return;
  const defaults = { corner:'free', gap:12, opacity:100, eco:false, still:false,
    quiet:false, pauseLock:false, pauseSleep:false, cap:100, hideInfo:false,
    freeze:false, keepTray:false, noKeys:false, focusImport:true };
  const presets = {
    game: {corner:'tr', opacity:75, quiet:true, eco:true, lock:true, type:'vinyl', width:210},
    stream: {corner:'bl', quiet:true, hideInfo:true, lock:true, type:'vinyl', width:240},
    work: {corner:'br', eco:true, pauseLock:true, lock:false, type:'bar', width:360},
    night: {corner:'br', quiet:true, still:true, eco:true, lock:false, type:'card', width:240}
  };
  const T = (en,ru,uk) => ({ru,uk}[P.s.lang] || en);
  const title = () => T('Desktop','Рабочий стол','Робочий стіл');
  let root, history, dimmed = false;
  const options = () => ({...defaults,...P.s.desktop});
  function sync() {
    const d = options();
    bridge.desktop(d);
    const doc = P.pip?._native && !P.pip.closed ? P.pip.document : null;
    doc?.body.classList.toggle('private-mini',d.hideInfo);
    if(root?.isConnected) paint();
  }
  function change(patch) {
    const previous = options();
    const d = {...previous,...patch};
    P.set('desktop', d);
    if (previous.noKeys !== d.noKeys) bridge.setGlobalKeys(d.noKeys ? [] : P.GKEYS);
    sync();
  }
  function snapshot() {
    return { ...options(), type:P.s.miniType||'bar', lock:!!P.s.miniLock, sizes:{...P.s.miniW} };
  }
  function apply(layout) {
    const {type,lock,width,sizes,...d} = layout;
    history = snapshot();
    P.s.miniW = sizes || {...P.s.miniW,[type]:width};
    P.setMini(type);
    P.setMiniLock(lock);
    change(d);
  }
  function command(id) {
    const d = options();
    if (Object.hasOwn(presets,id)) {
      apply({...d,cap:id==='night'?Math.min(d.cap,35):d.cap,still:false,freeze:false,hideInfo:false,quiet:false,eco:false,...presets[id]});
      if(!P.pip) P.openPiP();
    } else if (id==='undo' && history) apply(history);
    else if (id==='reset') apply({...defaults,type:'bar',lock:false,sizes:{}});
    else if (id==='save') { P.set('savedDesktop',snapshot()); sync(); }
    else if (id==='load' && P.s.savedDesktop) apply(P.s.savedDesktop);
    else if (id==='lock') P.setMiniLock(!P.s.miniLock);
    else if (id==='unlock') P.setMiniLock(false);
    else if (id==='recover') {
      change({corner:'br',opacity:100,freeze:false});
      P.setMiniLock(false);
      if(!P.pip) P.openPiP();
      bridge.recoverMini();
    }
    else if (id==='pauseLock' || id==='pauseSleep') {
      if(d[id] && P.playing) P.toggle();
    }
    else if (id==='duck') { dimmed=!dimmed; P.setDuck(dimmed); }
    else if (id==='keys') change({noKeys:!d.noKeys});
    else if (id==='settings') P.openSettings('desktop');
    else if (id==='free') change({corner:'free'});
    else if (id==='mini') P.openPiP();
    else if (id==='timerEnd') P.setSleep('end');
    else if (id==='timerOff') P.setSleep(0);
    else if (id==='timer30') P.setSleep(30);
    else if (id==='timer60') P.setSleep(60);
    if(root?.isConnected) paint();
  }
  const flags = [
    ['freeze','Fix position','Закрепить положение','Закріпити положення'],
    ['hideInfo','Hide titles and covers in mini','Скрыть названия и обложки в миниплеере','Приховати назви й обкладинки в мініплеєрі'],
    ['quiet','Silence app notifications','Без уведомлений плеера','Без сповіщень плеєра'],
    ['eco','Limit animation to 24 FPS','Ограничить анимацию до 24 кадров/с','До 24 кадрів/с'],
    ['still','Stop record rotation','Остановить вращение','Зупинити обертання'],
    ['pauseLock','Pause on PC lock','Пауза при блокировке ПК','Пауза при блокуванні ПК'],
    ['pauseSleep','Pause before sleep','Пауза перед сном ПК','Пауза перед сном ПК'],
    ['keepTray','Keep in tray when paused','Оставлять в трее даже на паузе','Залишати в треї на паузі'],
    ['noKeys','Disable global shortcuts','Отключить глобальные сочетания','Вимкнути глобальні комбінації'],
    ['focusImport','Show window on external import','Показывать окно при открытии файла извне','Показувати вікно при імпорті ззовні']
  ];
  function paint() {
    const d=options();
    root.querySelectorAll('[data-desk-key]').forEach(el=>{
      const k=el.dataset.deskKey;
      if(el.type==='range'){
        el.value=d[k]; el.nextElementSibling.textContent=d[k]+(k==='gap'?' px':'%');
      }else el.setAttribute('aria-pressed',String(k==='lock'?!!P.s.miniLock:k==='duck'?dimmed:
        el.hasAttribute('data-choice')?d[k]===el.dataset.choice:!!d[k]));
    });
    root.querySelector('[data-do="undo"]').disabled=!history;
    root.querySelector('[data-do="load"]').disabled=!P.s.savedDesktop;
  }
  function corners() {
    return [
      ['free', T('Free','Свободно','Вільно')],
      ['tl', T('Top left','Сверху слева','Вгорі ліворуч')],
      ['tr', T('Top right','Сверху справа','Вгорі праворуч')],
      ['bl', T('Bottom left','Снизу слева','Внизу ліворуч')],
      ['br', T('Bottom right','Снизу справа','Внизу праворуч')]
    ].map(([k,label])=>{
      const arrow = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20"><path transform="rotate('+({tl:0,tr:90,br:180,bl:270}[k]||0)+' 10 10)" d="M4 13V4H13M4 4L16 16" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
      return '<button class="chip" data-desk-key="corner" data-choice="'+k+'" title="'+label+'" aria-label="'+label+'">'+(k==='free'?label:arrow)+'</button>';
    }).join('');
  }
  function mount(el) {
    root=el;
    const h = (...s)=>'<h3>'+T(...s)+'</h3>';
    const button = (id,label,k='')=>'<button type="button" class="chip" data-do="'+id+'" '+(k?'data-desk-key="'+k+'"':'')+'>'+label+'</button>';
    const row = content=>'<div class="chips desk-row">'+content+'</div>';
    const range = (k,label,min,max,step)=>'<label class="pl-sr"><span>'+label+'</span><input class="range" type="range" data-desk-key="'+k+'" min="'+min+'" max="'+max+'" step="'+step+'"><output></output></label>';
    el.innerHTML='<h2>'+title()+'</h2>'+
      row(button('game',T('Game','Игра','Гра'))+button('stream',T('Stream','Стрим','Стрим'))+button('work',T('Work','Работа','Робота'))+button('night',T('Night','Ночь','Ніч')))+
      '<p class="pl-hint">'+T('Game and Stream pass clicks through. Unlock from the tray or Ctrl+Alt+K.','Игра и Стрим пропускают клики. Разблокировка через трей или Ctrl+Alt+K.','Гра і Стрим пропускають кліки. Розблокування через трей або Ctrl+Alt+K.')+'</p>'+
      row(button('save',T('Save layout','Сохранить набор','Зберегти набір'))+button('load',T('Restore','Загрузить','Завантажити'))+button('undo',T('Undo preset','Отменить пресет','Скасувати пресет'))+button('reset',T('Reset desktop','Сбросить раздел','Скинути розділ')))+
      h('Mini player','Миниплеер','Мініплеєр')+
      row(button('mini',T('Open / close','Открыть / закрыть','Відкрити / закрити'))+button('lock',T('Pass clicks through','Пропускать клики','Пропускати кліки'),'lock')+button('recover',T('Rescue window','Вернуть окно','Повернути вікно')))+
      row(corners())+
      range('gap',T('Inset','Отступ','Відступ'),0,64,2)+range('opacity',T('Opacity','Видимость','Видимість'),35,100,5)+
      h('Audio','Звук','Звук')+range('cap',T('Volume limit','Лимит громкости','Ліміт гучності'),5,100,5)+
      row(button('duck',T('Quiet for call','Приглушить для звонка','Стишити для дзвінка'),'duck'))+
      h('Behaviour','Поведение','Поведінка')+
      flags.map(([k,...names])=>row(button(k,T(...names),k))).join('');
    el.oninput=e=>{if(e.target.type==='range')change({[e.target.dataset.deskKey]:Number(e.target.value)});};
    el.onclick=e=>{
      const b=e.target.closest('button'); if(!b)return;
      const k=b.dataset.deskKey;
      if(k==='corner')change({corner:b.dataset.choice});
      else if(flags.some(f=>f[0]===k))change({[k]:!options()[k]});
      else command(b.dataset.do);
    };
    paint();
  }
  P.desktop={title,mount,command,sync};
  P.on('state',()=>{ if(root?.isConnected) paint(); else root=null; });
  bridge.onDesktop(command);
  sync();
})();
