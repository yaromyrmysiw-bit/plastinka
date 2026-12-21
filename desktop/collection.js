(() => {
  const P = window.Plastinka;
  const text = (en,ru,uk)=>({ru,uk}[P.s.lang]||en);
  const limit = 4*1024*1024;
  const signature = p => JSON.stringify([p.name,p.keys]);
  function snapshot() {
    return JSON.stringify({format:'plastinka-collection',version:1,liked:P.lib.liked,
      playlists:P.lib.playlists.map(({name,keys})=>({name,keys}))});
  }
  function parse(raw) {
    if (typeof raw!=='string' || raw.length>limit) throw Error('size');
    const data = JSON.parse(raw);
    const validKeys = a => Array.isArray(a) && a.every(k=>typeof k==='string' && k.length<2048 && /^(demo|f):./.test(k));
    if (data?.format!=='plastinka-collection' || data.version!==1 || !validKeys(data.liked) ||
        !Array.isArray(data.playlists) || data.playlists.length>2000 ||
        !data.playlists.every(p=>typeof p?.name==='string' && p.name.trim() && p.name.length<=256 && validKeys(p.keys))) throw Error('format');
    return data;
  }
  function merge(raw) {
    const data = parse(raw);
    const playlists = P.lib.playlists.slice();
    const seen = new Set(playlists.map(signature));
    for (const p of data.playlists) {
      const key=signature(p);
      if (seen.has(key)) continue;
      seen.add(key);
      playlists.push({id:'p'+crypto.randomUUID(),name:p.name,keys:p.keys});
    }
    const liked = [...new Set([...P.lib.liked,...data.liked])];
    const available = new Set(P.tracks.map(t=>t.key));
    const references = new Set([...data.liked,...data.playlists.flatMap(p=>p.keys)]);
    const result = {added:playlists.length-P.lib.playlists.length, likes:liked.length-P.lib.liked.length,
      missing:[...references].filter(k=>!available.has(k)).length};
    // Commit before touching the in-memory library. A quota error must leave both unchanged.
    localStorage.setItem('plastinka:lib',JSON.stringify({...P.lib,liked,playlists}));
    Object.assign(P.lib,{liked,playlists});
    P.emit('lib'); P.emit('state');
    return result;
  }
  function mount(el) {
    el.dataset.notr='';
    const title=document.createElement('h3'), note=document.createElement('p'), row=document.createElement('div');
    const save=document.createElement('button'), load=document.createElement('button'), file=document.createElement('input');
    const status=document.createElement('p');
    title.textContent=text('Playlists and likes','Плейлисты и избранное','Плейлисти й обране');
    note.textContent=text('JSON includes file names, not audio. Import the same music files first. Existing playlists are kept.',
      'JSON содержит имена файлов и списки без аудио. Сначала добавьте исходную музыку. Текущие плейлисты сохранятся.',
      'JSON містить імена файлів і списки без аудіо. Спочатку додайте оригінальну музику. Поточні плейлисти залишаться.');
    note.className='pl-hint'; row.className='chips'; save.className=load.className='chip';
    save.textContent=text('Export JSON','Экспорт JSON','Експорт JSON');
    load.textContent=text('Merge from JSON','Добавить из JSON','Додати з JSON');
    file.type='file'; file.accept='.json'; file.hidden=true; status.setAttribute('role','status');
    row.append(save,load,file); el.append(title,note,row,status);
    save.onclick=()=>{
      try {
        const raw=snapshot(); parse(raw);
        const blob=new Blob([raw],{type:'application/json'});
        if(blob.size>limit) throw Error('size');
        const a=document.createElement('a');
        a.href=URL.createObjectURL(blob); a.download='Plastinka-'+new Date().toISOString().slice(0,10)+'.json';
        a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      } catch {
        status.textContent=text('Cannot export. Limit 4 MiB and 2000 playlists.','Экспорт невозможен. Лимит 4 МиБ и 2000 списков.','Експорт неможливий. Ліміт 4 МіБ і 2000 списків.');
      }
    };
    load.onclick=()=>file.click();
    file.onchange=async()=>{
      const f=file.files[0]; if(!f)return;
      file.value='';
      try {
        if(f.size>limit) throw Error('size');
        const {added,likes,missing}=merge(await f.text());
        status.textContent=text('Playlists +'+added+', likes +'+likes+', unmatched tracks '+missing,
          'Добавлено списков '+added+', отметок '+likes+'. Не найдено треков '+missing,
          'Додано списків '+added+', позначок '+likes+'. Не знайдено треків '+missing);
      } catch {
        status.textContent=text('No changes. Check the JSON file and disk space.','Без изменений. Проверьте JSON и место на диске.','Без змін. Перевірте JSON і місце на диску.');
      }
    };
  }
  P.collection={snapshot,merge,mount};
})();
