window.MWARE_API='https://battery-lexmark-church-homepage.trycloudflare.com';
window.addEventListener('DOMContentLoaded',()=>{
  fetch(window.MWARE_API+'/api/ping',{method:'POST'}).catch(()=>{});
  let p=location.pathname.includes('/es/')?'../':'';
  let c=localStorage.getItem('mware_cred')||0,m=localStorage.getItem('mware_mail')||'Gast';
  let top=document.createElement('div');
  top.style='position:fixed;top:8px;right:10px;background:#0f172a;border:1px solid #38bdf8;color:#fff;padding:6px 12px;border-radius:8px;font-size:12px;z-index:9999;font-family:sans-serif';
  top.innerHTML='<b>'+m+'</b> | Saldo: <span style=color:#22c55e>'+c+' Cr</span> | <a href='+p+'bestellen.html style=color:#facc15;font-weight:bold>+Credits</a>';
  document.body.appendChild(top);
  let ch=[['1:Gids','tv_gids.html'],['2:Top100','top100.html'],['3:Muziek','filmmuziek.html'],['4:Game2D','film2games.html'],['5:3D-8','film2games_3d.html'],['6:Holo','hologram.html'],['7:Regie','regiekamer.html'],['8:Show','planeet_show.html']];
  let bar=document.createElement('div');
  bar.style='position:fixed;bottom:8px;left:50%;transform:translateX(-50%);background:rgba(2,6,23,0.92);border:1px solid #38bdf8;padding:6px 10px;border-radius:12px;z-index:9999;display:flex;gap:5px;flex-wrap:wrap;justify-content:center;font-family:sans-serif';
  bar.innerHTML='<a href='+p+'index.html style=color:#fff;background:#1e293b;padding:5px 8px;border-radius:6px;text-decoration:none;font-size:11px;font-weight:bold>0:HOME</a>'+ch.map(x=>'<a href='+p+x[1]+' style=color:#38bdf8;background:#0f172a;padding:5px 8px;border-radius:6px;text-decoration:none;font-size:11px;font-weight:bold>'+x[0]+'</a>').join('');
  document.body.appendChild(bar);
    let tts=document.createElement('button');tts.textContent='🔊 Lees voor';tts.style='background:#8b5cf6;color:#fff;border:none;padding:5px 10px;border-radius:6px;font-size:11px;font-weight:bold;cursor:pointer';
  tts.onclick=()=>{speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(document.body.innerText.slice(0,400));u.lang=location.pathname.includes('/es/')?'es-ES':'nl-NL';speechSynthesis.speak(u);};
  bar.appendChild(tts);
  let cast=document.createElement('button');cast.textContent='📺 Cast';cast.style='background:#0ea5e9;color:#000;border:none;padding:5px 10px;border-radius:6px;font-size:11px;font-weight:bold;cursor:pointer';
  cast.onclick=()=>{if(window.PresentationRequest){new PresentationRequest([location.href]).start().catch(()=>document.documentElement.requestFullscreen());}else{document.documentElement.requestFullscreen();}};
  bar.appendChild(cast);
  window.addEventListener('keydown',e=>{if(e.target.tagName=='INPUT')return;if(e.key=='0')location.href=p+'index.html';if(e.key>='1'&&e.key<='8')location.href=p+ch[e.key-1][1];if(e.key.toLowerCase()=='p')location.href=p+'bestellen.html';});
});

