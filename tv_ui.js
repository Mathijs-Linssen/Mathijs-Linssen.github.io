document.addEventListener("DOMContentLoaded",()=>{
  const v=document.getElementById("tvp"); if(!v) return;
  const box=v.parentElement; box.style.cssText="max-width:980px;margin:16px auto;padding:12px;background:linear-gradient(145deg,#0f172a,#020617);border:1px solid #38bdf8;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,.5);position:relative";
  v.removeAttribute("controls"); v.style.cssText="width:100%;aspect-ratio:16/9;object-fit:contain;border-radius:10px;background:#000;display:block";
  const bar=box.querySelector("div");
  bar.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:4px;margin-top:8px;padding:6px 8px;background:#1e293b;border-radius:10px;overflow-x:auto;white-space:nowrap";
  const chs=[1,2,3,4,5,6,7,8,9].map(i=>`<button onclick="setTv('previews/testbeeld.mp4','NL-MTH-26-CH0${i}')" style="padding:5px 8px;font-size:12px;background:#0f172a;color:#e2e8f0;border:1px solid #334155;border-radius:6px;cursor:pointer">CH${i}</button>`).join("");
  bar.innerHTML=`<div style="display:flex;gap:4px">${chs}</div><div style="display:flex;align-items:center;gap:6px"><button id="bPlay" style="padding:5px 9px;background:#0284c7;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px">⏸</button><button id="bMute" style="padding:5px 9px;background:#334155;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px">🔇</button><button id="bOpt" style="padding:5px 9px;background:#334155;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px">⚙</button><button id="bFs" style="padding:5px 9px;background:#334155;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px">⛶</button><a href="index.html" style="padding:5px 9px;background:#0f172a;color:#38bdf8;border:1px solid #38bdf8;border-radius:6px;text-decoration:none;font-size:12px">Top 100</a><a href="film2games.html" style="padding:5px 9px;background:#0f172a;color:#38bdf8;border:1px solid #38bdf8;border-radius:6px;text-decoration:none;font-size:12px">3D</a></div>`;
  const opt=document.createElement("div"); opt.style.cssText="display:none;position:absolute;right:16px;bottom:62px;background:#0f172a;border:1px solid #38bdf8;border-radius:10px;padding:10px;z-index:99;font-size:13px;color:#fff;box-shadow:0 8px 20px rgba(0,0,0,.6)";
  opt.innerHTML=`<div style="margin-bottom:6px;font-weight:bold;color:#38bdf8">TV Opties</div><button onclick="setTv('offline')" style="display:block;width:100%;margin:4px 0;padding:5px;background:#1e293b;color:#fff;border:none;border-radius:5px;cursor:pointer">📺 Testbeeld</button><button onclick="const v=document.getElementById('tvp');v.style.objectFit=v.style.objectFit==='cover'?'contain':'cover'" style="display:block;width:100%;margin:4px 0;padding:5px;background:#1e293b;color:#fff;border:none;border-radius:5px;cursor:pointer">↔ Beeldvulling</button><button onclick="const v=document.getElementById('tvp');v.playbackRate=v.playbackRate===1?1.25:1" style="display:block;width:100%;margin:4px 0;padding:5px;background:#1e293b;color:#fff;border:none;border-radius:5px;cursor:pointer">⏩ Snelheid 1x / 1.25x</button>`;
  box.appendChild(opt);
  const wm=document.createElement("div"); wm.style.cssText="position:absolute;top:22px;right:24px;padding:5px 12px;background:rgba(15,23,42,.38);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border:1px solid rgba(56,189,248,.45);border-radius:999px;color:rgba(255,255,255,.92);font-weight:700;font-size:12px;letter-spacing:.8px;pointer-events:none;z-index:20"; wm.innerHTML="M@thys <span style='color:#38bdf8'>• ID</span>"; box.appendChild(wm);
  const warn=document.createElement("div"); warn.id="film-warn"; warn.style.cssText="display:none;position:absolute;inset:12px 12px 56px 12px;background:rgba(2,6,23,.88);backdrop-filter:blur(4px);border-radius:10px;color:#f8fafc;z-index:30;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;pointer-events:none";
  box.appendChild(warn);
  document.getElementById("bPlay").onclick=()=>{if(v.paused){v.play();bPlay.textContent="⏸"}else{v.pause();bPlay.textContent="▶"}};
  document.getElementById("bMute").onclick=()=>{v.muted=!v.muted;bMute.textContent=v.muted?"🔇":"🔊"};
  document.getElementById("bOpt").onclick=()=>{opt.style.display=opt.style.display==="none"?"block":"none"};
  document.getElementById("bFs").onclick=()=>{if(document.fullscreenElement){document.exitFullscreen()}else if(box.requestFullscreen){box.requestFullscreen()}else if(v.webkitEnterFullscreen){v.webkitEnterFullscreen()}};
});
window.startOfflineTestbeeld=()=>{const v=document.getElementById("tvp");if(!v)return;v.pause();let c=document.getElementById("tvc");if(!c){c=document.createElement("canvas");c.id="tvc";c.width=1280;c.height=720;c.style.cssText=v.style.cssText;v.parentElement.insertBefore(c,v)}v.style.display="none";c.style.display="block";const x=c.getContext("2d");["#cbd5e1","#eab308","#06b6d4","#22c55e","#d946ef","#ef4444","#3b82f6"].forEach((col,i)=>{x.fillStyle=col;x.fillRect(i*(1280/7),0,1280/7,520)});x.fillStyle="#0f172a";x.fillRect(0,520,1280,200);x.fillStyle="#38bdf8";x.font="bold 36px sans-serif";x.fillText("AUTOM@THYS TV • DATA-VRIJ TESTBEELD",60,595);x.fillStyle="#94a3b8";x.font="22px monospace";x.fillText("KANAAL STANDBY • 0 KB DATA • © M@THYS",60,645)};
window.setTv=(u,cid)=>{const v=document.getElementById("tvp"),c=document.getElementById("tvc"),w=document.getElementById("film-warn");if(!u||u==="offline"){startOfflineTestbeeld();return}if(c)c.style.display="none";v.style.display="block";v.onerror=()=>startOfflineTestbeeld();v.src=u;v.muted=false;v.play().catch(()=>startOfflineTestbeeld());if(w&&(u.includes("films/")||u.includes("film"))){w.innerHTML=`<div style="color:#38bdf8;font-weight:800;font-size:15px;margin-bottom:6px">RECHTEN & KOPIEERBEVEILIGING</div><div style="font-size:13px;max-width:520px">© AutoM@thys Studio • Geregistreerd Origineel (${cid||"NL-MTH-26-ORIG"})<br>Ongeautoriseerd kopiëren, heruploaden of verspreiden is verboden.</div>`;w.style.display="flex";setTimeout(()=>{w.style.display="none"},3000)}};
setTimeout(()=>{const v=document.getElementById("tvp");if(v&&(v.error||v.networkState===3))startOfflineTestbeeld()},800);
window.initFilm2GameTV=()=>{
  const v=document.getElementById("tvp"); if(!v) return; const box=v.parentElement;
  let ttsOn=true, chIdx=1;
  const fBtn=document.createElement("button"); fBtn.textContent="🎮"; fBtn.title="Film2Games & TV Chat";
  fBtn.style.cssText="padding:5px 9px;background:#10b981;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px";
  const bar=box.querySelector("div"); if(bar) bar.lastElementChild.prepend(fBtn);
  const deck=document.createElement("div"); deck.id="f2g-deck";
  deck.style.cssText="display:none;margin-top:8px;padding:10px;background:#0f172a;border:1px solid #10b981;border-radius:12px;color:#f8fafc;font-size:13px";
  deck.innerHTML=`<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between">
    <div style="display:flex;gap:4px;align-items:center"><b style="color:#10b981">🎮 Knuppel:</b>
      <button onclick="f2gAct('Links')" style="padding:5px 9px;background:#1e293b;color:#fff;border:1px solid #334155;border-radius:6px">◀</button>
      <button onclick="f2gAct('Omhoog')" style="padding:5px 9px;background:#1e293b;color:#fff;border:1px solid #334155;border-radius:6px">▲</button>
      <button onclick="f2gAct('Omlaag')" style="padding:5px 9px;background:#1e293b;color:#fff;border:1px solid #334155;border-radius:6px">▼</button>
      <button onclick="f2gAct('Rechts')" style="padding:5px 9px;background:#1e293b;color:#fff;border:1px solid #334155;border-radius:6px">▶</button>
      <button onclick="f2gAct('ACTIE!')" style="padding:5px 10px;background:#0284c7;color:#fff;border:none;border-radius:6px;font-weight:bold">A / OK</button>
    </div>
    <div id="f2g-choices" style="display:flex;gap:6px;flex-wrap:wrap"></div>
    <div style="display:flex;gap:4px;flex:1;min-width:240px">
      <input id="tvChatIn" placeholder="Typ TV-bericht (afstandsbediening)..." style="flex:1;padding:6px 8px;border-radius:6px;border:1px solid #334155;background:#020617;color:#fff">
      <button onclick="sendTvChat()" style="padding:6px 10px;background:#10b981;color:#fff;border:none;border-radius:6px;cursor:pointer">Stuur</button>
      <button id="bTts" onclick="this.dataset.on=this.dataset.on==='0'?'1':'0';this.textContent=this.dataset.on==='0'?'🔇 TTS':'🗣 TTS'" data-on="1" style="padding:6px 8px;background:#334155;color:#fff;border:none;border-radius:6px;cursor:pointer">🗣 TTS</button>
    </div></div><div id="tvChatLog" style="margin-top:8px;max-height:72px;overflow-y:auto;font-size:12px;color:#cbd5e1;background:#020617;padding:6px 8px;border-radius:8px"></div>`;
  box.appendChild(deck);
  fBtn.onclick=()=>{deck.style.display=deck.style.display==="none"?"block":"none"};
  window.f2gAct=(msg)=>{addTvChat("🎮 Speler",msg)};
  window.addTvChat=(who,txt)=>{const log=document.getElementById("tvChatLog");if(log){log.innerHTML=`<div><b>${who}:</b> ${txt}</div>`+log.innerHTML}const b=document.getElementById("bTts");if(b&&b.dataset.on==="1"&&"speechSynthesis"in window){const u=new SpeechSynthesisUtterance(txt);u.lang="nl-NL";speechSynthesis.speak(u)}};
  window.sendTvChat=()=>{const i=document.getElementById("tvChatIn");if(i&&i.value.trim()){addTvChat("📺 TV-Kijker",i.value.trim());i.value=""}};
  fetch("film2game_script.json?t="+Date.now()).then(r=>r.json()).then(d=>{const c=document.getElementById("f2g-choices");if(c&&d.acties)c.innerHTML=d.acties.map(a=>`<button onclick="addTvChat('🎬 Film2Game','${a.reactie}')" style="padding:5px 8px;background:#1e293b;color:#38bdf8;border:1px solid #38bdf8;border-radius:6px;cursor:pointer">${a.label}</button>`).join("")}).catch(()=>{});
  document.addEventListener("keydown",(e)=>{if(document.activeElement.tagName==="INPUT")return;if(e.key==="ArrowRight"){chIdx=chIdx%9+1;setTv("previews/testbeeld.mp4","NL-MTH-26-CH0"+chIdx)}else if(e.key==="ArrowLeft"){chIdx=(chIdx+7)%9+1;setTv("previews/testbeeld.mp4","NL-MTH-26-CH0"+chIdx)}else if(e.key==="0"){deck.style.display=deck.style.display==="none"?"block":"none"}});
};
setTimeout(initFilm2GameTV,300);
window.initGameGidsBoard=()=>{
  const v=document.getElementById("tvp"); if(!v) return; const box=v.parentElement;
  if(document.getElementById("gg-board")) return;
  const g=document.createElement("div"); g.id="gg-board";
  g.style.cssText="margin-top:12px;padding:12px;background:#0f172a;border:1px solid #38bdf8;border-radius:12px;color:#f8fafc;font-size:13px";
  g.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px">
    <b style="color:#facc15">🏆 VIDEO-GAME-CLIP VAN DE DAG / TOP 100 & LIVE SCOREBOARD</b>
    <div><button onclick="setTv('game_assets/film1_alien_ufo/s001.mp4','NL-MTH-26-R1001')" style="padding:4px 9px;background:#0284c7;color:#fff;border:none;border-radius:6px;cursor:pointer">▶ Clip van de Dag</button>
    <button onclick="setTv('previews/testbeeld.mp4','NL-MTH-26-R7001')" style="padding:4px 9px;background:#9333ea;color:#fff;border:none;border-radius:6px;cursor:pointer;margin-left:4px">🎙 Room 7 Annex Studio</button>
    <button onclick="setTv('previews/testbeeld.mp4','NL-MTH-26-R8001')" style="padding:4px 9px;background:#10b981;color:#fff;border:none;border-radius:6px;cursor:pointer;margin-left:4px">🌐 Room 8 Deel-Kanaal</button></div></div>
    <table style="width:100%;border-collapse:collapse;text-align:left;font-size:12px"><thead style="color:#38bdf8;border-bottom:1px solid #1e293b"><tr><th style="padding:4px">#</th><th>Speler</th><th>Bron-Room</th><th>Clip / Film</th><th>Score</th><th>Actie</th></tr></thead><tbody id="sb-rows"></tbody></table>`;
  box.appendChild(g);
  fetch("scoreboard.json?t="+Date.now()).then(r=>r.json()).then(rows=>{
    const tb=document.getElementById("sb-rows"); if(!tb) return;
    tb.innerHTML=rows.sort((a,b)=>b.score-a.score).map((r,i)=>`<tr style="border-bottom:1px solid #1e293b"><td style="padding:5px 4px"><b>${i+1}</b></td><td>${r.speler}</td><td>${r.room}</td><td>${r.clip} <span style="color:#64748b">(${r.id})</span></td><td style="color:#10b981"><b>${r.score}</b></td><td><a href="film2games.html" style="color:#38bdf8;text-decoration:none">🎮 Speel / Room 8</a></td></tr>`).join("");
  }).catch(()=>{});
};
setTimeout(initGameGidsBoard,400);