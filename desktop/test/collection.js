module.exports = async (page,check) => {
  const report = await page.evaluate(()=>{
    const P=Plastinka, c=P.collection;
    const tracks=P.tracks.filter(t=>t.file);
    const list=P.newPlaylist('Night • Ніч',[tracks[1].key,tracks[0].key]);
    const raw=c.snapshot();
    P.deletePlaylist(list.id);
    const first=c.merge(raw), again=c.merge(raw);
    const saved=c.snapshot();
    let rejected=0;
    for(const input of ['{',raw.replace('"version":1','"version":2'),raw.replace('"keys":[','"keys":[false,')]){
      try { c.merge(input); } catch { rejected++; }
    }
    return {first,again,rejected,unchanged:c.snapshot()===saved,order:JSON.stringify(P.lib.playlists.at(-1).keys)===JSON.stringify(list.keys)};
  });
  check('playlist restore, duplicate protection and validation',report.first.added===1 && report.again.added===0 && report.rejected===3 && report.order && report.unchanged,report);
};
