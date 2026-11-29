/* Sala compartida fuera de Claude: imita la interfaz db/user de los artefactos sobre Supabase (REST + sondeo cada 8 s). */
(function(){
  if(window.claude)return;
  var SB='https://jpuzbsffkxmlhkjrsrkj.supabase.co',KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpwdXpic2Zma3htbGhranJzcmtqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI5MjEyNjAsImV4cCI6MjEwODQ5NzI2MH0.3ze0FCX_rFgaDUlWovZW73BKXSPi65Ix219gIzyr5HE';
  var H={apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json'};
  var ls={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
  function rnd(n){var a=new Uint8Array(n);crypto.getRandomValues(a);return Array.from(a,function(b){return 'abcdefghijklmnopqrstuvwxyz0123456789'[b%36]}).join('')}
  var pid=ls.get('p29.pid');if(!pid){pid='u-'+rnd(20);ls.set('p29.pid',pid)}
  var tok=ls.get('p29.tok');if(!tok){tok=rnd(32);ls.set('p29.tok',tok)}
  try{var u=new URL(location.href);var hk=u.searchParams.get('anfitrion');if(hk){ls.set('p29.host',hk);u.searchParams.delete('anfitrion');history.replaceState(null,'',u.pathname+(u.search||'')+u.hash)}}catch(e){}
  var hostKey=ls.get('p29.host')||'',hostOK=null;
  async function rpc(fn,body){
    var r;try{r=await fetch(SB+'/rest/v1/rpc/'+fn,{method:'POST',headers:H,body:JSON.stringify(body)})}catch(e){throw {code:'unavailable',message:String(e)}}
    if(!r.ok){var m='';try{m=(await r.json()).message||''}catch(e){}throw {code:r.status>=500?'unavailable':'invalid_argument',message:m}}
    var t=await r.text();return t?JSON.parse(t):null;
  }
  async function get(path){var r=await fetch(SB+'/rest/v1/'+path,{headers:H,cache:'no-store'});if(!r.ok)throw {code:'unavailable'};return r.json()}
  var META={fromCache:false,hasPendingWrites:false};
  function snapDoc(id,data){return {id:id,exists:!!data,data:function(){return data||undefined},metadata:META}}
  var LP=new Set(),LR=new Set(),sigP=null,sigR=null,snapP=null,snapR=null,timer=null;
  async function poll(){
    try{var rows=await get('p29_porras?select=id,data&order=updated_at.asc');var s=JSON.stringify(rows);
      if(s!==sigP){sigP=s;var docs=rows.map(function(r){return snapDoc(r.id,r.data)});snapP={docs:docs,size:docs.length,empty:!docs.length,docChanges:function(){return []},metadata:META};LP.forEach(function(f){f(snapP)})}}catch(e){}
    try{var rr=await get('p29_resultados?select=data&id=eq.oficial');var d=rr[0]?rr[0].data:null;var s2=JSON.stringify(d);
      if(s2!==sigR){sigR=s2;snapR=snapDoc('oficial',d);LR.forEach(function(f){f(snapR)})}}catch(e){}
  }
  function start(){if(timer)return;poll();timer=setInterval(function(){if(!document.hidden)poll()},8000);document.addEventListener('visibilitychange',function(){if(!document.hidden)poll()})}
  var db={
    collection:function(){return {onSnapshot:function(next){LP.add(next);if(snapP)next(snapP);start();return function(){LP.delete(next)}}}},
    doc:function(path){var parts=path.split('/'),col=parts[0],id=parts[1];return {
      onSnapshot:function(next){LR.add(next);if(snapR)next(snapR);start();return function(){LR.delete(next)}},
      set:async function(data){
        if(col==='porras'){if(id===pid)await rpc('p29_upsert_porra',{p_id:id,p_token:tok,p_data:data});else await rpc('p29_host_import',{p_key:hostKey,p_id:id,p_data:data})}
        else await rpc('p29_set_results',{p_key:hostKey,p_data:data});
        poll();
      },
      delete:async function(){
        if(col==='porras')await rpc('p29_host_delete',{p_key:hostKey,p_id:id});else await rpc('p29_set_results',{p_key:hostKey,p_data:null});
        poll();
      }}}
  };
  async function checkHost(){if(!hostKey)return false;if(hostOK!==null)return hostOK;try{hostOK=!!(await rpc('p29_check_host',{p_key:hostKey}))}catch(e){hostOK=false}return hostOK}
  var user={id:async function(){return pid},isOwner:checkHost,canEdit:checkHost,can:async function(){return Date.now()<Date.UTC(2026,10,29,20,0,0)},me:async function(){return {id:pid}}};
  var CQ='p29_chat?select=id,uid,n,e,m,created_at';
  window.P29_CHAT={uid:pid,isHost:checkHost,
    list:async function(after){var q=after?CQ+'&id=gt.'+(+after)+'&order=id.asc&limit=100':CQ+'&order=id.desc&limit=80';var r;
      try{r=await fetch(SB+'/rest/v1/'+q,{headers:H,cache:'no-store'})}catch(e){throw {code:'unavailable'}}
      if(r.status===404||r.status===400){throw {code:'missing'}}if(!r.ok)throw {code:'unavailable'};var rows=await r.json();return after?rows:rows.reverse()},
    send:function(n,e,m){return rpc('p29_chat_send',{p_id:pid,p_token:tok,p_n:n,p_e:e,p_m:m})},
    del:function(id){return rpc('p29_chat_delete',{p_key:hostKey,p_msg:id})},
    upload:async function(file,ext){var path='m/'+pid+'/'+Date.now()+'-'+rnd(6)+'.'+ext;var r;
      try{r=await fetch(SB+'/storage/v1/object/p29chat/'+path,{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':file.type||'application/octet-stream','x-upsert':'false','cache-control':'31536000'},body:file})}catch(e){throw {code:'unavailable',message:'Sin conexión'}}
      if(!r.ok){var m='';try{var j=await r.json();m=j.message||j.error||''}catch(e){}throw {code:(r.status===404||/bucket/i.test(m))?'nobucket':(r.status===413||/size|large/i.test(m))?'toobig':'invalid_argument',message:m}}
      return path},
    mediaURL:function(path){return SB+'/storage/v1/object/public/p29chat/'+path}};
  window.P29_WEB=true;
  var probe=null;
  function ready(){if(!probe)probe=(async function(){try{var c=new AbortController();var t=setTimeout(function(){c.abort()},7000);var r=await fetch(SB+'/rest/v1/p29_porras?select=id&limit=1',{headers:H,cache:'no-store',signal:c.signal});clearTimeout(t);return r.ok}catch(e){return false}})();return probe}
  window.claude={use:async function(n){if(n==='db')return (await ready())?db:null;return n==='user'?user:null}};
})();
