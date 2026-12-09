import{A as e,rt as t}from"./three-CuxInaW_.js";import{B as n,I as r,L as i,M as a,R as o,b as s,g as c,m as l,o as u,p as d,x as f,z as p}from"./vfx-CgHqQgg0.js";var m=e=>{for(let t of Object.values(e))t&&typeof t==`object`&&!Object.isFrozen(t)&&m(t);return Object.freeze(e)};function h(e,t,r=p){return{id:`main`,wall:`north`,x:e.door.centerX,z:e.minZ,inward:[0,1],width:e.door.width,height:e.door.height,lane:t,vestibule:`minZ`in r?r:n(e,r)}}function g(e,t){let n=t({room:e,N:e.minZ,W:e.minX,S:e.maxZ,E:e.maxX}),r=n.entries??[h(e,n.entry)];if(!r.length)throw Error(`defineLevel(${n.id}): a floor needs at least one entry`);return m({...n,room:e,entries:r,dummySpawns:n.dummySpawns??[]})}var ee=g(r,({room:e,N:t,W:n,S:r,E:i})=>{let a=[[`bed`,-7.5,-3.2,0],[`bed`,-7.5,.6,0],[`bed`,5.5,-5.5,-Math.PI/2],[`ivStand`,-8.25,-2.15,.3],[`ivStand`,-8.25,1.65,1.1],[`ivStand`,6.6,-6.25,.6],[`ivStand`,-3.4,4.6,2],[`cart`,-2.5,-5.8,0],[`cart`,7.9,1.6,Math.PI/2],[`cart`,-7.55,-.85,0],[`chair`,-2.9,.4,.6],[`chair`,3.3,-2.7,2.4],[`chair`,-4.6,-4.2,-.8],[`chair`,4.4,3.9,3.6],[`oxygenTank`,7.75,-6.15,0],[`oxygenTank`,8.25,-5.7,.7],[`oxygenTank`,-5.9,2,0],[`oxygenTank`,1.9,-1.5,.4],[`wetSign`,0,-5,0],[`wetSign`,-1.3,-1.4,.5],[`parkedWheelchair`,1.85,-6.3,-Math.PI/2],[`parkedWheelchair`,2.6,-6.3,-Math.PI/2],[`parkedWheelchair`,-1.9,3.9,2.3],[`trashBin`,4.3,-6.6,0],[`trashBin`,-6.4,-6.4,.6],[`stool`,-6.5,-4.4,0],[`stool`,4,-4.7,0],[`screen`,-5.85,-1.3,Math.PI/2],[`screen`,6.9,-3.4,0],[`chartCart`,7.85,-1.4,Math.PI/2]],s=a.filter(([e])=>e===`bed`),c=[[`nurseStation`,-5.5,r-2.3,0],[`supplyCabinet`,-1.6,r-.3,Math.PI],[`waitingSeats`,5.7,r-.34,Math.PI],[`waitingSeats`,i-.34,4,-Math.PI/2],[`coffeeTable`,6.1,5.15,0],[`waterCooler`,i-.3,2.6,-Math.PI/2],[`pottedPlant`,4.2,r-.4,0]],l=3.5,u={x:e.door.centerX,z:t+.65,width:2.2};return{id:`er`,floor:1,name:`急诊抢救室`,layout:a,furniture:c,floorZones:{bays:[[-9,-4.75,-5.75,2.35],[4.35,-7,7,-3.95]],oxygen:[7.15,-6.9,8.9,-5],keepClear:[-1.3,-6.95,1.3,-6.4],routes:[{color:0xe5483f,pts:[[-.32,-6.3],[-.32,-4],[-5.5,-4]],label:[`抢救区 RESUS`,-3.3,-2.95]},{color:4030424,pts:[[.32,-6.3],[.32,-3.55],[5.6,-3.55],[5.6,-3.8]],label:[`留观区 OBS`,1.6,-2.85]}],pools:[[-6.9,-1.3,2.6],[5.7,-5.4,2.2],[0,1,3.2],[-2.8,4.6,2.4],[4.8,3.4,2.4]],casterArcs:a.filter(([e])=>e===`cart`).map(([,e,t])=>[e,t]),tape:[[-5.3,1.1,.4],[2.6,.8,-.7],[6.2,4.9,1.2],[-3.9,5.6,.2],[1.4,-2.6,2.1]],drain:[l,t+.55]},fixtures:{board:{wall:`north`,along:-4.6,y:1.78},firstAid:{wall:`north`,along:n+.7,y:1.62},poster:{wall:`north`,along:-2.75,y:1.72},sanitiser:{wall:`north`,along:2.25,y:1.22},sink:{wall:`north`,along:l,y:0},monitor:{wall:`north`,along:5.5,y:1.95},cabinet:{wall:`north`,along:7.8,y:1.9},clock:{wall:`west`,along:t+2,y:2.4},xray:{wall:`west`,along:-1.3,y:1.85},namePlate:{wall:`west`,along:3.6,y:2.3},window:{wall:`west`,along:5.6,y:1.8}},gasPanels:s.map(([,e,r])=>e-n<r-t?{wall:`west`,along:r}:{wall:`north`,along:e}),lights:{doorRed:[e.door.centerX,e.wallHeight,t+.7],firstAid:[n+.7,1.7,t+.7]},entry:u,entries:[h(e,u,o)],internSpawn:[1.7,0,3.1],dummySpawns:[[-3.8,2.6],[0,-2.8],[4.7,.3]]}});Object.freeze([ee]);var te=ee,_=e=>{for(let t of Object.values(e))t&&typeof t==`object`&&_(t);return Object.freeze(e)},ne=_({maxHp:100,reviveHpFraction:.5,friendlyDamageMul:.5,bothDownReviveSeconds:3,bothDownText:`救活了！`,reviveHop:.6,downedTwitchHz:1.7}),re=_({name:`实习生小张`,kind:`intern`,team:`doctor`,scale:.86,speedMul:.95,mass:58,radius:.37,look:{cap:5093036,capTiltDeg:18,badge:0xffd60a,badgeText:`实习生`,eyeScale:1.35,gunAccent:8280002},mistakeChance:.25,clumsyChance:.8,thinkInterval:.22,keyDelay:[.11,.24],aimError:.55,reactionDelay:[.25,.55],follow:{min:2,max:3.6,catchUpSpeed:1},rescue:{burningCastRange:5,downedCastRange:4.5,adrenalineChance:.35,adrenalineCooldown:7,lowHpFraction:.5,mobbedCount:3,mobbedRadius:3.2,ignorePuddleChance:.25,nearRadius:5.5,threatRadius:6.5,maxDeferSeconds:6},attack:{range:[3,6.5],preferNovaWhenCrowded:.55,crowdRadius:2.6,slots:[2,3],cooldown:[.9,1.9]},panic:{hugRadius:1.1,rollChance:.6,selfCastChance:.4,cooldown:1.2},bubble:{seconds:1.8,cooldown:4},lines:Object.freeze({rescue:[`我来救你！`,`特调来了！`],mistake:[`按错了！`,`不是盐水？！`,`别跑啊！`],blame:[`不怪我！`,`医学奇迹？`,`要挂科了…`],frozen:[`冻住啦！`],shocked:[`麻了麻了！`],flying:[`起飞——！`],attack:[`请配合！`,`看我的！`],revived:[`我还行…`],smash:[`不是我砸的！`,`手滑了…`,`公物损坏…`],witness:[`要赔钱的！`,`医闹啊？`],ultimate:[`全体除颤！`,`都给我起来！`]})}),ie=_({enemy:[`谁放这的！`,`我的腰！`,`挡路了！`],boss:[`扣你奖金！`,`谁砸的？`],seconds:1.6,enemyCooldown:3,internCooldown:2.5,witnessChance:.5}),ae=_({feverPatient:{name:`狂躁发热病人`,hp:45,mass:50,radius:.36,height:1.25,speed:4.6,accel:24,turnSharpness:10,attackRange:.9,attackCooldown:1.1,lunge:{speed:7.5,duration:.26},damage:9,knockback:240,iceSlip:{chance:.85,seconds:1.3},impulseMul:1,damageTakenMul:{},colors:{stripeA:0xf3f8ff,stripeB:6000601,cheeks:0xff5a5a,icePackA:0xe53935,icePackB:0xffffff}},germ:{name:`变异喷嚏病菌`,hp:28,mass:14,radius:.34,height:.95,speed:2.8,accel:10,hoverHeight:.45,bounceHz:2.2,keepDistance:[4,7],chargeSeconds:.5,cooldown:[2.2,3.4],projectile:{speed:7.5,gravity:3.5,radius:.18,damage:8,slowSeconds:2.2,range:11},impulseMul:1.5,damageTakenMul:{FIRE:2.5,ALCOHOL:1.5},colors:{body:7798586,spikes:3392512,goo:9240383}},wheelchair:{name:`暴走石膏轮椅大爷`,hp:150,mass:160,radius:.58,height:1.45,speed:1.5,accel:6,turnSharpness:3,chargeEvery:[3.5,5.5],chargeWindup:.7,chargeSpeed:11,chargeDistance:13,chargeDamage:22,chargeKnockback:900,chargePropShove:2.4,dizzySeconds:1.5,iceSpinRate:9,impulseMul:.35,damageTakenMul:{},colors:{cast:0xf4f1ea,chair:3622735,beaconA:0xff1744,beaconB:0xffd600,warning:0xff1744}}}),oe=Object.freeze([`feverPatient`,`germ`,`wheelchair`]),se=_({hpMul:2.5,damageMul:1.4,scale:1.3,massMul:1.6,color:0xffc62b,glow:.35,prefix:`精英·`}),ce=_({DOWNED:{id:`DOWNED`,name:`倒地`,icon:`🚑`,color:0xff1744,stun:!0,fx:`downed`},CHARRED:{id:`CHARRED`,name:`烧焦`,icon:`♨️`,color:2236962,duration:2.5,fx:`charred`},DIZZY:{id:`DIZZY`,name:`头晕`,icon:`💫`,color:0xffd600,duration:1.5,stun:!0,fx:`dizzy`},SLIMED:{id:`SLIMED`,name:`黏液减速`,icon:`🦠`,color:9240383,duration:2.2,slow:.55,fx:`slimed`}}),le=_({REVIVE:{name:`除颤复苏`,popup:`⚡ 电活了！`,consume:[`DOWNED`],blockedBy:[`SOAKED_ALCOHOL`],healFraction:.5,blockBase:!0,world:{particles:`spark`},sound:`revive`,shake:.2}});_({SHOCK:{DOWNED:`REVIVE`}});var ue=Object.freeze([`IGNITE`,`IGNITE_CHAIN`,`FIREBOMB`,`FAN_FLAMES`]),de=_({door:te.entries[0].lane,walkIn:1.4,stagger:.45,group:[[`feverPatient`,2],[`germ`,2],[`wheelchair`,1]],stream:{interval:5,min:2,max:3,cap:10,weights:{feverPatient:.45,germ:.35,wheelchair:.2}},dummiesVisibleByDefault:!1}),fe=_({restitution:.45,damageSpeed:4,damagePerMps:5,maxDamage:35,staggerPerMps:.08,frozenCritSpeed:3.5,frozenCritDamage:45,heavyMass:100,launchedSpeedMul:1.5,soundMinSpeed:2.5}),pe=`quacker.keybinds.v1`,v=Object.freeze([{id:`up`,icon:`⬆️`,label:`上`,code:`KeyW`},{id:`down`,icon:`⬇️`,label:`下`,code:`KeyS`},{id:`left`,icon:`⬅️`,label:`左`,code:`KeyA`},{id:`right`,icon:`➡️`,label:`右`,code:`KeyD`},{id:`roll`,icon:`🌀`,label:`翻滚`,code:`ShiftLeft`},{id:`self`,icon:`🙋`,label:`自用`,code:`Space`},{id:`slot1`,icon:`🧴`,label:`酒精`,code:`KeyQ`},{id:`slot2`,icon:`💧`,label:`盐水`,code:`KeyE`},{id:`slot3`,icon:`⚡`,label:`电击`,code:`KeyR`},{id:`slot4`,icon:`❄️`,label:`液氮`,code:`KeyF`},{id:`slot5`,icon:`💉`,label:`肾上腺素`,code:`KeyC`},{id:`clear`,icon:`♻️`,label:`清空`,code:`KeyX`},{id:`emergency`,icon:`🚨`,label:`急救`,code:`KeyG`}].map(e=>Object.freeze(e))),y=Object.freeze(Object.fromEntries(v.map(e=>[e.id,e.code]))),b=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),me=Object.freeze({ArrowUp:`up`,ArrowDown:`down`,ArrowLeft:`left`,ArrowRight:`right`,ShiftRight:`roll`,Digit1:`slot1`,Digit2:`slot2`,Digit3:`slot3`,Digit4:`slot4`,Digit5:`slot5`}),he=new Set([`Escape`,`F1`,`Backquote`,`Tab`,`ControlLeft`,`ControlRight`,`AltLeft`,`AltRight`,`MetaLeft`,`MetaRight`,`OSLeft`,`OSRight`,`ContextMenu`,`CapsLock`,`NumLock`,`F5`,`F11`,`F12`,`Unidentified`]),ge=Object.freeze({Escape:`Esc`,Tab:`Tab`,Backquote:"`",CapsLock:`Caps`,ControlLeft:`Ctrl`,ControlRight:`Ctrl`,AltLeft:`Alt`,AltRight:`Alt`,MetaLeft:`Win`,MetaRight:`Win`,Space:`Space`,ShiftLeft:`Shift`,ShiftRight:`RShift`,ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`,Backspace:`⌫`,Enter:`Enter`,Comma:`,`,Period:`.`,Slash:`/`,Semicolon:`;`,Quote:`'`,BracketLeft:`[`,BracketRight:`]`,Minus:`-`,Equal:`=`,Backslash:`\\`,IntlBackslash:`\\`});function x(e){let t=String(e??``);if(b(ge,t))return ge[t];let n=/^Key([A-Z])$/.exec(t);return n||(n=/^Digit(\d)$/.exec(t),n)?n[1]:(n=/^Numpad(.+)$/.exec(t),n?`Num${n[1]}`:t)}var S=e=>typeof e==`string`&&e.length>0&&!he.has(e),C=Object.freeze(Object.fromEntries(v.map(e=>[e.id,x(e.code)])));function _e(){try{return globalThis.localStorage??null}catch{return null}}var ve=class{constructor({storage:e=_e()}={}){this.storage=e,this._map={...y},this._handlers=new Set,this._load(),this._index()}code(e){return this._map[e]??null}label(e){return x(this._map[e])}labels(){return Object.fromEntries(v.map(e=>[e.id,x(this._map[e.id])]))}get isDefault(){return v.every(e=>this._map[e.id]===e.code)}actionFor(e){return this._byCode.get(e)??(b(me,e)?me[e]:null)}set(e,t){if(!b(y,e)||!S(t))return{ok:!1,swapped:null};if(this._map[e]===t)return{ok:!0,swapped:null};let n=this._assign(e,t);return this._index(),this._save(),this._emit(),{ok:!0,swapped:n}}reset(){this._map={...y},this._index();try{this.storage?.removeItem?.(pe)}catch{}this._emit()}on(e,t){return e!==`change`||typeof t!=`function`?()=>{}:(this._handlers.add(t),()=>this._handlers.delete(t))}_assign(e,t){let n=this._map[e],r=Object.keys(this._map).find(n=>n!==e&&this._map[n]===t)??null;return r&&(this._map[r]=n),this._map[e]=t,r}_index(){this._byCode=new Map(Object.entries(this._map).map(([e,t])=>[t,e]))}_load(){let e=null;try{e=JSON.parse(this.storage?.getItem?.(`quacker.keybinds.v1`)??`null`)}catch{e=null}if(e&&typeof e==`object`)for(let t of v)S(e[t.id])&&this._assign(t.id,e[t.id])}_save(){try{this.storage?.setItem?.(pe,JSON.stringify(this._map))}catch{}}_emit(){let e=this.labels();for(let t of this._handlers)t(e)}},ye=`ultimate-hud-style`,be=`
.em-ult { position:absolute; z-index:12; right:14px; bottom:103px; width:228px; max-width:calc(100vw - 24px); display:flex; flex-direction:column; gap:5px; font:700 12px/1.3 'Microsoft YaHei',system-ui,sans-serif; color:#fff6cc; pointer-events:none; }
.em-ult * { box-sizing:border-box; }
.em-ult .em-row { display:grid; grid-template-columns:auto auto 1fr auto; align-items:center; gap:7px; padding:5px 9px; background:rgba(22,32,42,.92); border:1px solid #3d5560; border-left:4px solid #ff3d57; border-radius:7px; box-shadow:0 3px 0 #050c1066; }
.em-ult .em-row[hidden] { display:none; }
.em-ult .em-intern { border-left-color:#5ad8ff; }
.em-ult kbd, .em-ult .em-auto { display:inline-block; padding:0 5px; color:#203b3d; background:#e2eee9; border-bottom:2px solid #a8c7bd; border-radius:3px; font:700 11px/1.6 Consolas,monospace; }
.em-ult .em-auto { font-family:'Microsoft YaHei',system-ui,sans-serif; font-size:10px; }
.em-ult strong { white-space:nowrap; font-size:12px; }
.em-ult .em-bar { height:7px; background:#0b1a22; border-radius:4px; overflow:hidden; }
.em-ult .em-fill { display:block; height:100%; width:0; background:linear-gradient(90deg,#ff8a3d,#ffc62b); transition:width .12s linear; }
.em-ult .em-intern .em-fill { background:linear-gradient(90deg,#2f9bff,#5ad8ff); }
.em-ult .em-state { min-width:46px; text-align:right; font-size:11px; color:#d5eee7; }
.em-ult .is-ready { border-color:#ffc62b; animation:em-ready-pulse 1s ease-in-out infinite; }
.em-ult .is-ready .em-state { color:#ffc62b; }
@keyframes em-ready-pulse { 50% { box-shadow:0 0 0 3px #ffc62b55, 0 3px 0 #050c1066; } }
@media(max-width:700px) { .em-ult { top:174px; bottom:auto; right:10px; width:184px; } }
@media(max-height:560px) and (min-width:701px) { .em-ult { bottom:90px; } }
@media(prefers-reduced-motion:reduce) { .em-ult .is-ready { animation:none; } .em-ult .em-fill { transition:none; } }
`,xe=e=>Number.isFinite(e)?Math.min(1,Math.max(0,e)):0;function w(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!=null&&(r.textContent=n),r}var Se=class{constructor({container:e=document.body,hud:t,magicks:n,internUltimate:r=null}={}){if(this.hud=t,this.magicks=n,this.internUltimate=r,this._disposed=!1,this._labels={...C},this._caps=[],!document.getElementById(ye)){let e=w(`style`);e.id=ye,e.textContent=be,document.head.append(e)}this.note=w(`div`,`em-ult`),this.doctorRow=this._row(`em-doc`,this._cap(e=>e.emergency),`🚑 120`),this.internRow=this._row(`em-intern`,w(`span`,`em-auto`,`自动`),`⚡ 除颤`),this.label=this.doctorRow.state,this.internRow.root.hidden=!r,this.note.append(this.doctorRow.root,this.internRow.root),(t?.bar??e).append(this.note),this.update()}_row(e,t,n){let r=w(`div`,`em-row ${e}`),i=w(`span`,`em-bar`),a=w(`span`,`em-fill`),o=w(`span`,`em-state`);return i.append(a),r.append(t,w(`strong`,``,n),i,o),{root:r,fill:a,state:o,stamp:``}}_paint(e,t,n,r){let i=Math.round(xe(t)*100),a=`${i}|${n}|${r}`;a!==e.stamp&&(e.stamp=a,e.fill.style&&(e.fill.style.width=`${i}%`),e.root.classList?.toggle?.(`is-ready`,n),e.state.textContent=r)}update(){if(this._disposed)return;let e=this.magicks,t=!!e?.ready,n=Math.max(0,Number(e?.cooldown?.())||0);this._paint(this.doctorRow,e?.energy??+!!t,t,t?`按 ${this._labels.emergency}！`:`${Math.ceil(n)}s`);let r=this.internUltimate;r&&this._paint(this.internRow,r.energy,!!r.charged,r.charged?`就绪`:`${Math.ceil(Math.max(0,Number(r.remaining)||0))}s`)}_cap(e){let t=w(`kbd`,``,e(this._labels));return this._caps.push([t,e]),t}setKeyLabels(e={}){if(!this._disposed){this._labels={...C,...e};for(let[e,t]of this._caps){let n=String(t(this._labels));e.textContent!==n&&(e.textContent=n)}this.doctorRow.stamp=``,this.update()}}dispose(){this._disposed||(this._disposed=!0,this.note.remove())}},Ce=`keybind-panel-style`,we=`
.kb-panel{display:flex;flex-direction:column;gap:9px;padding-top:11px;border-top:2px dashed #c9ddd6}
.kb-head{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.kb-head .shift-button{min-height:34px;padding:6px 13px;font-size:12px}
.kb-head .kb-reset[disabled]{opacity:.45;cursor:default}
.kb-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 14px}
.kb-row{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;font-size:12px}
.kb-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.kb-key{appearance:none;flex:none;min-width:58px;margin:0;padding:3px 9px;border:1px solid #9dbfb5;border-bottom:3px solid #7caba0;border-radius:7px;background:#eef7f3;color:#16202a;font:800 12px/1.4 Consolas,'Microsoft YaHei',monospace;cursor:pointer;touch-action:manipulation}
.kb-key:hover{background:#dff0ea}
.kb-key:focus-visible{outline:3px solid #16202a;outline-offset:2px}
.kb-key.is-changed{border-bottom-color:#3a8f87;background:#e2f4ee}
.kb-key[aria-pressed='true']{border-color:#c79a00;background:#ffd54f;animation:kb-wait .9s ease-in-out infinite}
.kb-status{margin:0;min-height:1.5em;font-size:11px;color:#3c5757}
.kb-status[data-tone='warn']{color:#bd2422;font-weight:700}
@keyframes kb-wait{50%{filter:brightness(1.12)}}
@media(max-width:540px){.kb-grid{grid-template-columns:minmax(0,1fr)}}
@media(prefers-reduced-motion:reduce){.kb-key[aria-pressed='true']{animation:none}}
`,T=Object.freeze(Object.fromEntries(v.map(e=>[e.id,e.label]))),Te=(e,t)=>{let n=String(t??``);e.textContent!==n&&(e.textContent=n)},E=(e,t,n)=>{let r=String(n);e.getAttribute(t)!==r&&e.setAttribute(t,r)},Ee=class{constructor({bindings:e,document:t=globalThis.document,window:n=globalThis.window}={}){this.bindings=e,this.document=t,this.window=n,this._capturing=null,this._swallow=null,this._disposed=!1,this._style=null;let r=(e,n,r)=>{let i=t.createElement(e);return n&&(i.className=n),r!=null&&(i.textContent=r),i},i=(e,t)=>{let n=r(`button`,e,t);return n.type=`button`,n};t.getElementById?.(Ce)||(this._style=r(`style`),this._style.id=Ce,this._style.textContent=we,(t.head??t.body).append(this._style)),this.root=r(`section`,`kb-panel`),this.root.setAttribute(`aria-label`,`键位设置`);let a=r(`div`,`kb-head`);this.toggle=i(`shift-button kb-toggle`,`⌨️ 改键`),this.toggle.setAttribute(`aria-expanded`,`false`),this.resetButton=i(`shift-button kb-reset`,`↺ 默认`),this.resetButton.hidden=!0,a.append(this.toggle,this.resetButton),this.grid=r(`div`,`kb-grid`),this.grid.hidden=!0,this.rows=new Map;for(let e of v){let t=r(`div`,`kb-row`),n=i(`kb-key`);n.setAttribute(`data-bind`,e.id),t.append(r(`span`,`kb-name`,`${e.icon} ${e.label}`),n),this.grid.append(t),this.rows.set(e.id,{key:n,def:e})}this.status=r(`p`,`kb-status`),this.status.setAttribute(`role`,`status`),this.status.setAttribute(`aria-live`,`polite`),this.status.hidden=!0,this.root.append(a,this.grid,this.status),this._click=e=>this._handleClick(e),this._down=e=>this._handleKeyDown(e),this._up=e=>this._handleKeyUp(e),this._blur=()=>this.cancel(),this.root.addEventListener(`click`,this._click),n?.addEventListener?.(`keydown`,this._down,!0),n?.addEventListener?.(`keyup`,this._up,!0),n?.addEventListener?.(`blur`,this._blur),this._off=e?.on?.(`change`,()=>this.render())??null,this.render()}get open(){return!this.grid.hidden}setOpen(e){this._disposed||(e=!!e,e||this.cancel(),this.grid.hidden=!e,this.resetButton.hidden=!e,this.status.hidden=!e,E(this.toggle,`aria-expanded`,e),e||this._say(``))}capture(e){!this._disposed&&this.rows.has(e)&&(this._capturing=e,this._say(`按一个键给「${T[e]}」· Esc 取消`),this.render())}cancel(){this._capturing&&(this._capturing=null,this._say(``),this.render())}render(){if(this._disposed)return;let e=this.bindings;for(let[t,{key:n,def:r}]of this.rows){let i=this._capturing===t,a=e.label(t);Te(n,i?`按键…`:a),E(n,`aria-pressed`,i),E(n,`aria-label`,`${r.label}：${i?`等待按键`:a}`),n.classList.toggle(`is-changed`,e.code(t)!==r.code)}this.resetButton.disabled=e.isDefault}_say(e,t=``){Te(this.status,e),E(this.status,`data-tone`,t)}_handleClick(e){if(this._disposed)return;let t=e.target?.closest?.(`button`);if(t&&this.root.contains(t)){if(t===this.toggle)this.setOpen(!this.open);else if(t===this.resetButton)this.cancel(),this.bindings.reset(),this._say(`已恢复默认`);else{let e=t.getAttribute(`data-bind`);if(!e)return;this._capturing===e?this.cancel():this.capture(e)}}}_handleKeyDown(e){let t=this._capturing;if(!t||this._disposed||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||(e.preventDefault?.(),e.stopImmediatePropagation?.(),e.stopPropagation?.(),e.repeat))return;let n=e.code;if(n===`Escape`){this.cancel();return}if(!S(n)){this._say(`${x(n)} 不能用`,`warn`);return}this._capturing=null,this._swallow=n;let{ok:r,swapped:i}=this.bindings.set(t,n);if(this.render(),!r)return;let a=this.bindings.label(t);this._say(i?`${T[t]} → ${a} · ${T[i]} 换成 ${this.bindings.label(i)}`:`${T[t]} → ${a}`)}_handleKeyUp(e){this._swallow&&e.code===this._swallow&&(this._swallow=null,e.preventDefault?.())}dispose(){this._disposed||(this._capturing=null,this._disposed=!0,this._off?.(),this.root.removeEventListener(`click`,this._click),this.window?.removeEventListener?.(`keydown`,this._down,!0),this.window?.removeEventListener?.(`keyup`,this._up,!0),this.window?.removeEventListener?.(`blur`,this._blur),this.root.remove(),this._style?.remove())}},D=`spell-hud-style`,De=24,Oe=1.1,ke=70,Ae=.25,je=1.5,Me=.1,Ne=new Set([`danger`,`warn`,`info`]),Pe=`QERFC 配药`,O=s.ADRENALINE?.maxStacks??3,Fe=u.maxSlots??3,Ie=2*Math.PI*15,Le=2*Math.PI*9,k=new t,Re=new t,A=e=>`#${(Number(e)>>>0&0xffffff).toString(16).padStart(6,`0`)}`,j=e=>Number.isFinite(e)?Math.min(1,Math.max(0,e)):0;function M(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!=null&&(r.textContent=n),r}function N(e,t){let n=typeof document.createElementNS==`function`?document.createElementNS(`http://www.w3.org/2000/svg`,e):document.createElement(e);for(let[e,r]of Object.entries(t))n.setAttribute?.(e,String(r));return n}function ze(e){let t=s[e]?.color??d[e]?.color;return t==null?i.accent:A(t)}var Be=`
.sh-root {
  --sh-font: ${i.font}; --sh-panel: ${i.panelBg}; --sh-accent: ${i.accent};
  --sh-danger: ${A(a.emergencyRed)}; --sh-warn: ${A(a.warningYellow)};
  --sh-ink: #eef7f4; --sh-dim: rgba(232, 243, 240, 0.6); --sh-outline: #0c1319;
  --sh-w: 672px; --sh-scale: 1;
  position: absolute; inset: 0; z-index: 9; overflow: hidden;
  pointer-events: none; user-select: none; -webkit-user-select: none;
  font-family: var(--sh-font); color: var(--sh-ink); line-height: 1.2;
}
.sh-root *, .sh-root *::before, .sh-root *::after { box-sizing: border-box; pointer-events: none; }
.sh-bar {
  position: absolute; bottom: 16px; width: var(--sh-w);
  left: max(calc(var(--sh-w) * var(--sh-scale) / 2 + 8px),
            min(50%, calc(100% - 300px - var(--sh-w) * var(--sh-scale) / 2)));
  transform: translateX(-50%) scale(var(--sh-scale)); transform-origin: 50% 100%;
  display: flex; align-items: center; gap: 12px; height: 66px; padding: 8px 12px 8px 10px;
  border-radius: 999px; background: var(--sh-panel);
  -webkit-backdrop-filter: blur(14px) saturate(1.4); backdrop-filter: blur(14px) saturate(1.4);
  border: 1px solid color-mix(in srgb, var(--sh-accent) 50%, transparent);
  box-shadow: 0 16px 38px rgba(4, 10, 16, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08),
              0 0 0 4px color-mix(in srgb, var(--sh-accent) 9%, transparent);
}
.sh-sep { flex: none; width: 1px; height: 38px; background: linear-gradient(transparent, rgba(255,255,255,0.16), transparent); }

/* remedy keys */
.sh-keys { display: flex; gap: 5px; flex: none; }
.sh-key {
  position: relative; flex: none; width: 56px; height: 48px; padding: 5px 4px 0;
  display: flex; flex-direction: column; align-items: center; gap: 3px;
  border-radius: 16px; background: rgba(255, 255, 255, 0.045);
  border: 1px solid color-mix(in srgb, var(--c) 34%, transparent);
  transition: background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.25s ease;
}
.sh-key::after {
  content: ''; position: absolute; left: 14px; right: 14px; bottom: 3px; height: 3px; border-radius: 3px;
  background: var(--c); opacity: 0.55; box-shadow: 0 0 6px var(--c);
}
.sh-key-top { display: flex; align-items: center; gap: 4px; height: 19px; }
.sh-key-num {
  display: grid; place-items: center; width: 16px; height: 16px; border-radius: 6px;
  background: var(--c); color: #10181e; font: 800 11px/1 var(--sh-font);
  box-shadow: inset 0 -2px 0 rgba(0, 0, 0, 0.22);
}
.sh-key-icon { font-size: 15px; line-height: 1; filter: drop-shadow(0 1px 2px rgba(0,0,0,0.4)); }
.sh-key-name { font-size: 11px; font-weight: 600; letter-spacing: 0.02em; color: var(--sh-dim); white-space: nowrap; }
.sh-key.is-used {
  background: color-mix(in srgb, var(--c) 17%, transparent);
  border-color: color-mix(in srgb, var(--c) 80%, transparent);
  box-shadow: 0 0 14px color-mix(in srgb, var(--c) 35%, transparent);
}
.sh-key.is-used .sh-key-name { color: var(--sh-ink); }
.sh-key.is-used::after { opacity: 1; }
.sh-key-count {
  position: absolute; top: -6px; right: -4px; min-width: 18px; height: 16px; padding: 0 4px;
  border-radius: 999px; background: var(--c); color: #10181e; font: 800 10.5px/16px var(--sh-font);
  text-align: center; box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35); display: none;
}
.sh-key.is-multi .sh-key-count { display: block; }
`,Ve=`
/* liquid vials: liquid layer + a dark rotating rounded blob whose lower edge is the wavy surface */
.sh-mix { position: relative; flex: none; display: flex; align-items: center; }
.sh-vials { display: flex; gap: 8px; padding: 0 2px; }
.sh-vial {
  --empty: 1; position: relative; width: 30px; height: 46px; border-radius: 15px; overflow: hidden;
  background: #0f1b24; border: 1.5px solid rgba(255, 255, 255, 0.2);
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.55);
  transition: border-color 0.2s ease, box-shadow 0.3s ease;
}
.sh-vial.is-filled {
  --empty: 0.2;
  border-color: color-mix(in srgb, var(--c) 80%, white 20%);
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.3), 0 0 14px color-mix(in srgb, var(--c) 55%, transparent);
}
.sh-liquid {
  position: absolute; inset: 0; opacity: 0; transition: opacity 0.3s ease;
  background: linear-gradient(180deg, color-mix(in srgb, var(--c) 62%, white 38%), var(--c) 42%,
              color-mix(in srgb, var(--c) 72%, black 28%));
}
.sh-vial.is-filled .sh-liquid { opacity: 1; }
.sh-liquid::before { /* rising bubbles, hidden under the blob above the surface */
  content: ''; position: absolute; inset: 0 0 -40px;
  background:
    radial-gradient(circle at 28% 70%, rgba(255,255,255,0.6) 0 1.6px, transparent 2.2px),
    radial-gradient(circle at 66% 52%, rgba(255,255,255,0.5) 0 1.2px, transparent 1.8px),
    radial-gradient(circle at 46% 88%, rgba(255,255,255,0.45) 0 1px, transparent 1.6px);
  animation: sh-bubbles 1.7s linear infinite;
}
.sh-tilt { position: absolute; inset: 0; transform-origin: 50% 40%; }
.sh-tilt::after {
  content: ''; position: absolute; left: -20px; width: 70px; height: 70px; border-radius: 38%;
  top: calc(var(--empty) * 46px - 66px); background: #0f1b24;
  transition: top 0.45s cubic-bezier(0.3, 1.35, 0.5, 1);
  animation: sh-wave 3.2s linear infinite;
}
.sh-vial::after { /* glass highlight */
  content: ''; position: absolute; left: 5px; top: 6px; width: 5px; height: 24px; border-radius: 4px;
  background: linear-gradient(rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0)); z-index: 3;
}
.sh-vial-icon {
  position: absolute; left: 50%; top: 60%; z-index: 2; font-size: 15px; line-height: 1;
  transform: translate(-50%, -50%) scale(0); transition: transform 0.32s cubic-bezier(0.3, 1.8, 0.5, 1);
  filter: drop-shadow(0 1px 1.5px rgba(0, 0, 0, 0.55));
}
.sh-vial.is-filled .sh-vial-icon { transform: translate(-50%, -50%) scale(1); }

/* recipe title, empty hint and hazard sticker above the vials */
.sh-head {
  position: absolute; bottom: calc(100% + 18px); left: 50%; transform: translateX(-50%);
  display: flex; flex-direction: column; align-items: center; gap: 7px; white-space: nowrap;
}
.sh-title {
  display: none; align-items: center; gap: 7px; padding: 4px 12px 5px; border-radius: 999px;
  background: rgba(12, 20, 27, 0.62); border: 1px solid color-mix(in srgb, var(--rc) 60%, transparent);
  box-shadow: 0 6px 16px rgba(4, 10, 16, 0.35), 0 0 16px color-mix(in srgb, var(--rc) 30%, transparent);
}
.sh-head.has-recipe .sh-title { display: inline-flex; }
.sh-title-icon { font-size: 17px; line-height: 1; }
.sh-title-name {
  font-size: 15px; font-weight: 800; letter-spacing: 0.05em; color: color-mix(in srgb, var(--rc) 55%, white 45%);
  text-shadow: 0 0 10px color-mix(in srgb, var(--rc) 70%, transparent), 0 1px 0 rgba(0, 0, 0, 0.6);
}
.sh-title-tag {
  display: none; padding: 2px 6px; border-radius: 6px; font-size: 10.5px; font-weight: 700;
  background: color-mix(in srgb, var(--rc) 26%, transparent); color: var(--sh-ink); font-variant-numeric: tabular-nums;
}
.sh-title-tag.is-on { display: inline-block; }
.sh-hint {
  font-size: 12px; letter-spacing: 0.06em; color: var(--sh-dim); padding: 4px 12px; border-radius: 999px;
  background: rgba(12, 20, 27, 0.42); text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
}
.sh-head.has-recipe .sh-hint { display: none; }
.sh-hazard {
  --hz: var(--sh-danger); display: none; padding: 5px 13px 6px; border-radius: 10px; rotate: -4deg;
  font-size: 15px; font-weight: 900; letter-spacing: 0.04em; color: #fff;
  background: repeating-linear-gradient(-45deg, var(--hz) 0 9px, color-mix(in srgb, var(--hz) 80%, black) 9px 18px);
  border: 2.5px solid var(--sh-outline);
  box-shadow: 0 3px 0 var(--sh-outline), 0 0 22px color-mix(in srgb, var(--hz) 65%, transparent);
  text-shadow: -1.5px -1.5px 0 var(--sh-outline), 1.5px -1.5px 0 var(--sh-outline),
               -1.5px 1.5px 0 var(--sh-outline), 1.5px 1.5px 0 var(--sh-outline), 0 3px 0 var(--sh-outline);
}
.sh-hazard.is-on { display: block; }
.sh-hazard.lv-warn { --hz: var(--sh-warn); rotate: 3deg; }
.sh-hazard.lv-info {
  --hz: var(--sh-accent); rotate: -2deg;
  background: linear-gradient(180deg, color-mix(in srgb, var(--hz) 75%, white 25%), var(--hz));
}
`,He=`
/* cooldown ring + doctor hp */
.sh-vitals { flex: 1; min-width: 0; display: flex; align-items: center; gap: 10px; }
.sh-cd { position: relative; flex: none; width: 40px; height: 40px; }
.sh-cd svg { display: block; width: 100%; height: 100%; transform: rotate(-90deg); overflow: visible; }
.sh-cd-track { fill: rgba(255, 255, 255, 0.05); stroke: rgba(255, 255, 255, 0.13); stroke-width: 3.5; }
.sh-cd-arc {
  fill: none; stroke: var(--sh-accent); stroke-width: 3.5; stroke-linecap: round;
  stroke-dasharray: ${Ie.toFixed(2)}; stroke-dashoffset: 0;
  filter: drop-shadow(0 0 3px var(--sh-accent));
}
.sh-cd.is-cooling .sh-cd-arc { stroke: rgba(238, 247, 244, 0.62); filter: none; }
.sh-cd-label {
  position: absolute; inset: 0; display: grid; place-items: center;
  font-size: 10px; font-weight: 800; letter-spacing: 0.02em; color: var(--sh-accent);
}
.sh-cd.is-cooling .sh-cd-label { color: var(--sh-dim); }
.sh-hp { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; }
.sh-hp-row { display: flex; justify-content: space-between; align-items: baseline; gap: 6px; }
.sh-hp-label { font-size: 11px; letter-spacing: 0.08em; color: var(--sh-dim); white-space: nowrap; }
.sh-hp-val { font-size: 12px; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }
.sh-hp-bar {
  position: relative; height: 10px; border-radius: 999px; overflow: hidden;
  background: rgba(255, 255, 255, 0.08); box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.55);
}
.sh-hp-trail, .sh-hp-fill { position: absolute; left: 0; top: 0; bottom: 0; width: 100%; border-radius: inherit; }
.sh-hp-trail { background: rgba(255, 240, 230, 0.55); transition: width 0.55s ease 0.25s; }
.sh-hp-fill {
  background: linear-gradient(90deg, var(--sh-accent), color-mix(in srgb, var(--sh-accent) 55%, white 45%));
  box-shadow: 0 0 10px color-mix(in srgb, var(--sh-accent) 60%, transparent); transition: width 0.16s ease-out;
}
.sh-hp-fill::after {
  content: ''; position: absolute; left: 4px; right: 4px; top: 2px; height: 2px; border-radius: 2px;
  background: rgba(255, 255, 255, 0.45);
}
.sh-hp.is-mid .sh-hp-fill { background: linear-gradient(90deg, var(--sh-warn), color-mix(in srgb, var(--sh-warn) 60%, white 40%)); }
.sh-hp.is-low .sh-hp-fill { background: linear-gradient(90deg, var(--sh-danger), color-mix(in srgb, var(--sh-danger) 60%, white 40%)); }
.sh-hp.is-low .sh-hp-val { color: var(--sh-danger); animation: sh-low 0.7s ease-in-out infinite; }
`,Ue=`
/* overhead status chips that follow entities */
.sh-world { position: absolute; inset: 0; overflow: hidden; }
.sh-over { position: absolute; left: 0; top: 0; display: none; will-change: transform; }
.sh-over.is-on { display: block; }
.sh-over-in {
  transform: translate(-50%, -100%) scale(max(var(--sh-scale), 0.8)); transform-origin: 50% 100%; display: flex; flex-direction: column; align-items: center; gap: 3px; }
.sh-chips { display: flex; gap: 3px; }
.sh-chip {
  display: none; align-items: center; gap: 3px; height: 24px; padding: 0 2px; border-radius: 999px;
  background: rgba(12, 20, 27, 0.74); border: 1.5px solid color-mix(in srgb, var(--c) 80%, white 20%);
  box-shadow: 0 0 10px color-mix(in srgb, var(--c) 45%, transparent), 0 2px 4px rgba(0, 0, 0, 0.4);
}
.sh-chip.is-on { display: inline-flex; animation: sh-chip-in 0.3s cubic-bezier(0.3, 1.8, 0.5, 1); }
.sh-chip-ic { position: relative; width: 19px; height: 19px; display: grid; place-items: center; font-size: 12.5px; line-height: 1; }
.sh-chip-ic svg { position: absolute; inset: -1px; width: 21px; height: 21px; transform: rotate(-90deg); overflow: visible; }
.sh-chip-ring {
  fill: none; stroke: var(--c); stroke-width: 2; stroke-linecap: round; opacity: 0.9;
  stroke-dasharray: ${Le.toFixed(2)}; stroke-dashoffset: 0;
}
.sh-chip.no-ring .sh-chip-ring { display: none; }
.sh-chip-txt {
  display: none; padding-right: 5px; font-size: 11.5px; font-weight: 800; letter-spacing: 0.02em;
  color: color-mix(in srgb, var(--c) 45%, white 55%); font-variant-numeric: tabular-nums; white-space: nowrap;
}
.sh-chip.has-txt .sh-chip-txt { display: inline; }
.sh-chip-meter {
  display: none; position: relative; width: 18px; height: 5px; margin-right: 4px; border-radius: 3px;
  background: rgba(255, 255, 255, 0.14); overflow: hidden;
}
.sh-chip.has-meter .sh-chip-meter { display: block; }
.sh-chip-meter i {
  position: absolute; left: 0; top: 0; bottom: 0; width: 0; border-radius: inherit;
  background: linear-gradient(90deg, #e0f7fa, var(--c)); box-shadow: 0 0 5px var(--c); transition: width 0.15s linear;
}
.sh-chip.is-critical { background: color-mix(in srgb, var(--sh-danger) 55%, rgba(12, 20, 27, 0.8)); animation: sh-critical 0.28s ease-in-out infinite; }
.sh-mini-hp {
  display: none; position: relative; width: 54px; height: 6px; border-radius: 999px; overflow: hidden;
  background: rgba(12, 20, 27, 0.72); box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.22), 0 2px 4px rgba(0, 0, 0, 0.35);
}
.sh-over.is-dummy .sh-mini-hp { display: block; }
.sh-mini-hp i { position: absolute; left: 0; top: 0; bottom: 0; width: 100%; border-radius: inherit; }
.sh-mini-hp .sh-mini-trail { background: rgba(255, 240, 230, 0.6); transition: width 0.5s ease 0.2s; }
.sh-mini-hp .sh-mini-fill { background: var(--sh-accent); transition: width 0.14s ease-out, background-color 0.2s; }
.sh-mini-hp.is-mid .sh-mini-fill { background: var(--sh-warn); }
.sh-mini-hp.is-low .sh-mini-fill { background: var(--sh-danger); }
/* Round 6: squad name plate + hp bar over the doctor and the intern */
.sh-plate {
  display: none; align-items: center; gap: 4px; height: 22px; padding: 0 8px; border-radius: 999px;
  background: rgba(12, 20, 27, 0.8); border: 1.5px solid var(--sh-accent); font-size: 12px; font-weight: 800; white-space: nowrap;
}
.sh-plate-cross { color: #72e5c8; }
.sh-plate-num { font-variant-numeric: tabular-nums; }
.sh-over.is-squad .sh-plate { display: inline-flex; }
.sh-over.is-squad .sh-mini-hp { display: block; width: 100%; min-width: 54px; }
.sh-over.is-down .sh-plate { border-color: var(--sh-danger); color: #ffd0d6; animation: sh-low 0.7s ease-in-out infinite; }

/* floating comic popups (transform/opacity written per frame) */
.sh-pop {
  position: absolute; left: 0; top: 0; display: none; will-change: transform, opacity;
  font-size: calc(22px * max(var(--sh-scale), 0.75)); font-weight: 900; letter-spacing: 0.03em; white-space: nowrap; color: var(--pc, #fff);
  text-shadow: -2px -2px 0 var(--sh-outline), 2px -2px 0 var(--sh-outline), -2px 2px 0 var(--sh-outline),
               2px 2px 0 var(--sh-outline), 0 -2px 0 var(--sh-outline), 0 2px 0 var(--sh-outline),
               -2px 0 0 var(--sh-outline), 2px 0 0 var(--sh-outline), 0 5px 0 var(--sh-outline),
               0 0 16px color-mix(in srgb, var(--pc, #fff) 55%, transparent);
}
.sh-pop.is-on { display: block; }
`,P=(e,t)=>`@keyframes ${e}-a {${t}}\n@keyframes ${e}-b {${t}}\n`,We=`
@keyframes sh-wave { to { transform: rotate(360deg); } }
@keyframes sh-bubbles { from { transform: translateY(0); } to { transform: translateY(-40px); } }
@keyframes sh-chip-in { 0% { transform: scale(0.3); } 70% { transform: scale(1.18); } 100% { transform: scale(1); } }
@keyframes sh-critical { 0%, 100% { transform: scale(1) rotate(-3deg); } 50% { transform: scale(1.16) rotate(3deg); } }
@keyframes sh-low { 50% { opacity: 0.45; } }
${P(`sh-slosh`,`0% { transform: rotate(0); } 18% { transform: rotate(-13deg); } 38% { transform: rotate(9deg); } 58% { transform: rotate(-5deg); } 78% { transform: rotate(2deg); } 100% { transform: rotate(0); }`)}
${P(`sh-pop`,`0% { transform: scale(0.6); } 60% { transform: scale(1.12); } 100% { transform: scale(1); }`)}
${P(`sh-press`,`0% { transform: translateY(0) scale(1); } 35% { transform: translateY(-5px) scale(1.14); } 100% { transform: translateY(0) scale(1); }`)}
${P(`sh-hz-in`,`0% { transform: translateY(14px) scale(0.3); opacity: 0; } 65% { transform: translateY(-3px) scale(1.18); opacity: 1; } 100% { transform: none; }`)}
${P(`sh-shake-hard`,`0%, 100% { transform: none; } 10% { transform: translate(-7px, 1px) rotate(-4deg); } 20% { transform: translate(7px, -2px) rotate(4deg); } 30% { transform: translate(-6px, 2px) rotate(-3deg); } 40% { transform: translate(6px, -1px) rotate(3deg); } 55% { transform: translate(-4px, 1px) rotate(-2deg); } 70% { transform: translate(3px, 0) rotate(1.5deg); } 85% { transform: translate(-2px, 0) rotate(-1deg); }`)}
${P(`sh-tremble`,`0%, 100% { transform: translate(0, 0); } 25% { transform: translate(-1.6px, 0.8px) rotate(-0.8deg); } 50% { transform: translate(1.4px, -0.8px) rotate(0.8deg); } 75% { transform: translate(-1px, -0.6px); }`)}
${P(`sh-shake-soft`,`0%, 100% { transform: none; } 20% { transform: translateX(-3px) rotate(-1deg); } 45% { transform: translateX(3px) rotate(1deg); } 70% { transform: translateX(-2px); } 88% { transform: translateX(1px); }`)}
${P(`sh-bounce`,`0%, 100% { transform: none; } 30% { transform: translateY(-8px) scale(1.04); } 55% { transform: translateY(0) scale(0.98, 1.02); } 75% { transform: translateY(-3px); }`)}
${P(`sh-wiggle`,`0%, 100% { transform: none; } 15% { transform: translateX(-8px); } 32% { transform: translateX(7px); } 50% { transform: translateX(-5px); } 68% { transform: translateX(3px); } 84% { transform: translateX(-1.5px); }`)}
${P(`sh-ready`,`0% { transform: scale(1); } 40% { transform: scale(1.22); } 100% { transform: scale(1); }`)}

.sh-key.press-a { animation: sh-press-a 0.34s ease-out; }
.sh-key.press-b { animation: sh-press-b 0.34s ease-out; }
.sh-vial.slosh-a .sh-tilt { animation: sh-slosh-a 0.95s ease-out; }
.sh-vial.slosh-b .sh-tilt { animation: sh-slosh-b 0.95s ease-out; }
.sh-title.pop-a { animation: sh-pop-a 0.3s ease-out; }
.sh-title.pop-b { animation: sh-pop-b 0.3s ease-out; }
.sh-mix.nudge-a { animation: sh-wiggle-a 0.38s ease-out; }
.sh-mix.nudge-b { animation: sh-wiggle-b 0.38s ease-out; }
.sh-cd.ready-a { animation: sh-ready-a 0.32s ease-out; }
.sh-cd.ready-b { animation: sh-ready-b 0.32s ease-out; }
.sh-vials.lv-danger.beat-a { animation: sh-shake-hard-a 0.55s ease-out, sh-tremble-a 0.3s linear 0.55s infinite; }
.sh-vials.lv-danger.beat-b { animation: sh-shake-hard-b 0.55s ease-out, sh-tremble-b 0.3s linear 0.55s infinite; }
.sh-vials.lv-warn.beat-a { animation: sh-shake-soft-a 0.6s ease-out; }
.sh-vials.lv-warn.beat-b { animation: sh-shake-soft-b 0.6s ease-out; }
.sh-vials.lv-info.beat-a { animation: sh-bounce-a 0.55s ease-out; }
.sh-vials.lv-info.beat-b { animation: sh-bounce-b 0.55s ease-out; }
.sh-hazard.lv-danger.beat-a { animation: sh-hz-in-a 0.28s ease-out, sh-shake-hard-a 0.55s ease-out 0.28s, sh-tremble-a 0.3s linear 0.83s infinite; }
.sh-hazard.lv-danger.beat-b { animation: sh-hz-in-b 0.28s ease-out, sh-shake-hard-b 0.55s ease-out 0.28s, sh-tremble-b 0.3s linear 0.83s infinite; }
.sh-hazard.lv-warn.beat-a { animation: sh-hz-in-a 0.3s ease-out, sh-shake-soft-a 0.6s ease-out 0.3s; }
.sh-hazard.lv-warn.beat-b { animation: sh-hz-in-b 0.3s ease-out, sh-shake-soft-b 0.6s ease-out 0.3s; }
.sh-hazard.lv-info.beat-a { animation: sh-hz-in-a 0.3s ease-out, sh-bounce-a 0.55s ease-out 0.3s; }
.sh-hazard.lv-info.beat-b { animation: sh-hz-in-b 0.3s ease-out, sh-bounce-b 0.55s ease-out 0.3s; }
`,Ge=`
@media (max-width: 1240px) { .sh-root { --sh-scale: 0.88; } }
@media (max-width: 1020px) { .sh-root { --sh-scale: 0.76; } }
@media (max-width: 860px) { .sh-root { --sh-scale: 0.64; } }
@media (max-width: 700px) { .sh-root { --sh-scale: 0.54; } }
@media (max-width: 560px) { .sh-root { --sh-scale: 0.46; } }
@media (max-height: 560px) { .sh-bar { bottom: 8px; } }
@media (prefers-reduced-motion: reduce) {
  .sh-tilt::after, .sh-liquid::before { animation: none; }
  .sh-vials[class*='beat-'], .sh-hazard[class*='beat-'] { animation-iteration-count: 1; }
}
`;function Ke(){if(document.getElementById?.(D))return;let e=M(`style`);e.id=D,e.textContent=Be+Ve+He+Ue+We+Ge,(document.head??document.body??document.documentElement)?.appendChild(e)}function F(e,t){let n=`${t}-a`,r=`${t}-b`,i=e.classList.contains(n)?r:n;e.classList.remove(n,r),e.classList.add(i)}function I(e,t){e.textContent!==t&&(e.textContent=t)}var qe=Object.freeze({ALCOHOL:`<path d='M10 2h4v4l2.5 3.5V21a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V9.5L10 6z'/>`,SALINE:`<path d='M12 2C9 7 5.5 10.5 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10.5 15 7 12 2z'/>`,SHOCK:`<path d='M13.5 1.5 4.5 14h6l-1.5 8.5 9.5-13h-6z'/>`,CRYO:`<path d='M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7' fill='none' stroke='#0c1319' stroke-width='2.6' stroke-linecap='round'/>`,ADRENALINE:`<path d='M3 21l3.5-3.5M17 3l4 4M19 5l-3.5 3.5M15.5 4.5l4 4L9 19l-4-4z' fill='none' stroke='#0c1319' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/>`});function Je(e){let t=qe[e];if(!t)return`none`;let n=`<svg xmlns='http://www.w3.org/2000/svg' width='26' height='26' viewBox='0 0 26 26'><g fill='#0c1319' opacity='.22'><g transform='translate(1 1) scale(.46)'>${t}</g><g transform='translate(14 14) scale(.46) rotate(-20 12 12)'>${t}</g></g></svg>`;return`url("data:image/svg+xml,${encodeURIComponent(n)}")`}function Ye(){let e=M(`div`,`sh-keys`),t=new Map;for(let n of l){let r=d[n];if(!r)continue;let i=M(`div`,`sh-key`);i.style.setProperty(`--c`,r.css??A(r.color)),i.style.setProperty(`--pat`,Je(n)),i.title=`${r.hotkey??r.key} · ${r.name}`;let a=M(`div`,`sh-key-top`),o=M(`span`,`sh-key-num`,r.hotkey??r.key);a.append(o,M(`span`,`sh-key-icon`,r.icon));let s=M(`span`,`sh-key-count`);i.append(a,M(`span`,`sh-key-name`,r.short??r.name),s),e.append(i),t.set(n,{node:i,count:s,num:o,def:r,value:0})}return{root:e,keys:t}}function Xe(){let e=M(`div`,`sh-vial`),t=M(`span`,`sh-vial-icon`);return e.append(M(`div`,`sh-liquid`),M(`div`,`sh-tilt`),t),{node:e,icon:t,element:null}}function Ze(){let e=M(`div`,`sh-head`),t=M(`div`,`sh-hazard`),n=M(`div`,`sh-title`),r=M(`span`,`sh-title-icon`),i=M(`span`,`sh-title-name`),a=M(`span`,`sh-title-tag`);return n.append(r,i,a),e.append(t,n,M(`div`,`sh-hint`,Pe)),{root:e,hazard:t,title:n,icon:r,name:i,tag:a}}function Qe(){let e=M(`div`,`sh-vitals`),t=M(`div`,`sh-cd is-ready`),n=N(`svg`,{viewBox:`0 0 36 36`,"aria-hidden":`true`}),r=N(`circle`,{class:`sh-cd-arc`,cx:18,cy:18,r:15});n.append(N(`circle`,{class:`sh-cd-track`,cx:18,cy:18,r:15}),r);let i=M(`span`,`sh-cd-label`,`就绪`);t.append(n,i);let a=M(`div`,`sh-hp`),o=M(`div`,`sh-hp-row`),s=M(`span`,`sh-hp-val`,`100 / 100`);o.append(M(`span`,`sh-hp-label`,`✚ 医生`),s);let c=M(`div`,`sh-hp-bar`),l=M(`div`,`sh-hp-trail`),u=M(`div`,`sh-hp-fill`);return c.append(l,u),a.append(o,c),e.append(t,a),{root:e,cd:t,arc:r,cdLabel:i,hp:a,hpValue:s,trail:l,fill:u}}var L=40,$e=30,et=100,tt=Object.freeze([]),nt=class{constructor(e){this.id=e,this.node=M(`span`,`sh-chip no-ring`),this.node.style.setProperty(`--c`,ze(e)),this.node.title=s[e]?.name??e;let t=M(`span`,`sh-chip-ic`),n=N(`svg`,{viewBox:`0 0 22 22`,"aria-hidden":`true`});this.ring=N(`circle`,{class:`sh-chip-ring`,cx:11,cy:11,r:9}),n.append(this.ring),t.append(n,M(`span`,null,s[e]?.icon??`❔`));let r=M(`span`,`sh-chip-meter`);this.meterFill=M(`i`),r.append(this.meterFill),this.text=M(`span`,`sh-chip-txt`),this.node.append(t,r,this.text),this.flags={"is-on":!1,"no-ring":!0,"has-txt":!1,"has-meter":!1,"is-critical":!1},this.ringQ=-1,this.meterQ=-1,this.stamp=-1}flag(e,t){this.flags[e]!==t&&(this.flags[e]=t,this.node.classList.toggle(e,t))}setRing(e){let t=e!=null&&Number.isFinite(e);if(this.flag(`no-ring`,!t),!t)return;let n=Math.round(j(e)*L);n!==this.ringQ&&(this.ringQ=n,this.ring.style.setProperty(`stroke-dashoffset`,(Le*(1-n/L)).toFixed(2)))}setMeter(e){let t=e!=null&&Number.isFinite(e);if(this.flag(`has-meter`,t),!t)return;let n=Math.round(j(e)*$e);n!==this.meterQ&&(this.meterQ=n,this.meterFill.style.width=`${(n/$e*100).toFixed(1)}%`)}setLabel(e){this.flag(`has-txt`,e!==``),I(this.text,e)}apply(e,t){let n=s[this.id],r=Number.isFinite(e.stacks)?Math.max(0,Math.round(e.stacks)):1,i=Number.isFinite(e.duration)&&e.duration>0&&Number.isFinite(e.remaining)?e.remaining/e.duration:null;if(this.id===`ADRENALINE`){this.setLabel(`${Math.min(r,O)}/${O}`),this.setMeter(null);let e=t&&t.duration>0?1-t.t/t.duration:null;this.setRing(e??i),this.flag(`is-critical`,!!t||r>=O)}else{if(n?.meter){let t=n.freezeAt>0?n.freezeAt:1;this.setMeter(Number.isFinite(e.meter)?e.meter/t:0),this.setRing(null)}else this.setMeter(null),this.setRing(i);this.setLabel(r>1?`×${r}`:``),this.flag(`is-critical`,!1)}}},rt=class{constructor(e,t,{label:n=``}={}){this.entity=e,this.isDummy=e?.kind===`dummy`,this.isSquad=!this.isDummy&&(e?.team===`doctor`||e?.kind===`doctor`||e?.kind===`intern`),this.showHp=this.isDummy||this.isSquad,this.node=M(`div`,this.isDummy?`sh-over is-dummy`:this.isSquad?`sh-over is-squad`:`sh-over`);let r=M(`div`,`sh-over-in`),i=M(`div`,`sh-chips`);this.chips=new Map;for(let e of f){if(!s[e])continue;let t=new nt(e);this.chips.set(e,t),i.append(t.node)}r.append(i),this.isSquad&&(this.plate=M(`div`,`sh-plate`),this.plateNum=M(`span`,`sh-plate-num`),this.plate.append(M(`span`,`sh-plate-cross`,`✚`),M(`span`,`sh-plate-name`,n||`队友`),this.plateNum),r.append(this.plate)),this.showHp&&(this.hp=M(`div`,`sh-mini-hp`),this.hpTrail=M(`i`,`sh-mini-trail`),this.hpFill=M(`i`,`sh-mini-fill`),this.hp.append(this.hpTrail,this.hpFill),r.append(this.hp)),this.node.append(r),t.append(this.node),this.stamp=0,this.hpQ=-1,this.hpLevel=``,this.down=!1,this.visible=!1,this.x=NaN,this.y=NaN}refresh(){let e=this.entity?.status,t=typeof e?.list==`function`?e.list()??tt:tt,n=e?.overdose??null,r=++this.stamp,i=0;for(let e=0;e<t.length;e++){let a=t[e],o=a&&this.chips.get(a.id);o&&(o.stamp=r,o.apply(a,a.id===`ADRENALINE`?n:null),i++)}for(let e of this.chips.values())e.flag(`is-on`,e.stamp===r);return this.showHp&&this.refreshHp(e),i>0||this.showHp}refreshHp(e){let t=Number(e?.maxHp),n=Number(e?.hp);this.plate&&this.refreshPlate(e,n);let r=t>0&&Number.isFinite(n)?j(n/t):1,i=Math.round(r*et);if(i===this.hpQ)return;this.hpQ=i;let a=`${i}%`;this.hpFill.style.width=a,this.hpTrail.style.width=a;let o=i<=25?`is-low`:i<=50?`is-mid`:``;o!==this.hpLevel&&(this.hpLevel&&this.hp.classList.remove(this.hpLevel),o&&this.hp.classList.add(o),this.hpLevel=o)}refreshPlate(e,t){let n=!!(e?.has?.(`DOWNED`)||this.entity?.mods?.downed);I(this.plateNum,n?`⚡ 电我！`:String(Math.max(0,Math.ceil(Number.isFinite(t)?t:0)))),n!==this.down&&(this.down=n,this.node.classList.toggle(`is-down`,n))}anchor(e){let t=this.entity,n=t?.position;if(!n||!Number.isFinite(n.x)||!Number.isFinite(n.y)||!Number.isFinite(n.z))return null;let r=Number(t.rig?.height);r>0||(r=je);let i=Number(t.mods?.scaleMul);return i>0&&Number.isFinite(i)&&(r*=Math.min(3,Math.max(.5,i))),this.isDummy&&t.isDown&&(r*=.45),e.set(n.x,n.y+r+Ae,n.z)}setVisible(e){e!==this.visible&&(this.visible=e,this.node.classList.toggle(`is-on`,e))}place(e,t){Math.abs(e-this.x)<.25&&Math.abs(t-this.y)<.25||(this.x=e,this.y=t,this.node.style.transform=`translate3d(${e.toFixed(1)}px, ${t.toFixed(1)}px, 0)`)}dispose(){this.node.remove?.()}},R=.09,it=.13,at=.62,ot=24,st=.35;function ct(e){return typeof e==`number`&&Number.isFinite(e)?A(e):typeof e==`string`&&e.length>0&&e.length<64?e:null}var lt=class{constructor(e,n){this.items=[];for(let r=0;r<n;r++){let n=M(`div`,`sh-pop`);e.append(n),this.items.push({node:n,position:new t,active:!1,shown:!1,age:0,rot:0,drift:0,lift:0})}}spawn(e,t,n){let r=null,i=null,a=0;for(let e of this.items)e.active?(e.age<st&&a++,(!i||e.age>i.age)&&(i=e)):r??=e;r??=i,r&&(r.active=!0,r.age=0,r.position.copy(t),r.rot=(Math.random()*2-1)*9,r.drift=(Math.random()*2-1)*22,r.lift=a%4*ot,I(r.node,e),r.node.style.setProperty(`--pc`,ct(n)??`#ffffff`),r.node.style.opacity=`0`)}update(e,t){for(let n of this.items){if(!n.active)continue;n.age+=e;let r=n.age/Oe,i=r<1?t(n.position):null;if(!i){r>=1&&(n.active=!1),n.shown&&(n.shown=!1,n.node.classList.remove(`is-on`));continue}n.shown||(n.shown=!0,n.node.classList.add(`is-on`));let a=n.age,o=a<R?.35+a/R*.95:a<.22?1.3-.3*((a-R)/it):1,s=1-(1-r)*(1-r),c=i.x+n.drift*s,l=i.y-ke*s-n.lift,u=r<at?1:1-(r-at)/.38;n.node.style.transform=`translate3d(${c.toFixed(1)}px, ${l.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${n.rot.toFixed(1)}deg) scale(${o.toFixed(3)})`,n.node.style.opacity=u.toFixed(3)}}clear(){for(let e of this.items)e.active=!1,e.shown&&(e.shown=!1,e.node.classList.remove(`is-on`))}},z={x:0,y:0},ut=e=>e!=null&&Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.z),dt=class{constructor({container:e,camera:t}={}){this.camera=t??null,this.container=e??document.body,Ke(),this.root=M(`div`,`sh-root`),this.world=M(`div`,`sh-world`),this.bar=M(`div`,`sh-bar`);let n=Ye();this.keys=n.keys,this.mix=M(`div`,`sh-mix`),this.head=Ze(),this.vialRow=M(`div`,`sh-vials`),this.vials=[];for(let e=0;e<Fe;e++){let e=Xe();this.vials.push(e),this.vialRow.append(e.node)}this.mix.append(this.head.root,this.vialRow),this.vitals=Qe(),this.bar.append(n.root,M(`div`,`sh-sep`),this.mix,M(`div`,`sh-sep`),this.vitals.root),this.root.append(this.world,this.bar),this.container.append(this.root),this.popups=new lt(this.world,De),this.bars=new Map,this.slots=[],this.recipeKey=null,this.titleKey=``,this.hazardLevel=``,this.cooldownQ=0,this.cooling=!1,this.hpText=``,this.hpQ=-1,this.hpLevel=``,this.project=e=>this.toScreen(e),this.width=1,this.height=1,this.measure=this.measure.bind(this),this.measure(),typeof ResizeObserver==`function`?(this.resizeObserver=new ResizeObserver(this.measure),this.resizeObserver.observe(this.container)):globalThis.addEventListener?.(`resize`,this.measure),this.setRecipe([],null)}measure(){let e=Number(this.container?.clientWidth)||Number(globalThis.innerWidth)||1,t=Number(this.container?.clientHeight)||Number(globalThis.innerHeight)||1;this.width=Math.max(1,e),this.height=Math.max(1,t)}setRecipe(e,t){let n=Array.isArray(e)?e.filter(e=>d[e]).slice(0,Fe):[],r=n.length>0?t?.hazards?.[0]??null:null,i=`${n.join(`,`)}|${t?.id??``}|${t?.name??``}|${+!!t?.overclock}|${r?.id??``}`;if(i===this.recipeKey)return;let a=this.slots,o=n.length>a.length&&a.every((e,t)=>n[t]===e)?n.length-1:-1;this.recipeKey=i,this.slots=n,this.renderVials(n,o),this.renderKeys(n,o),this.renderTitle(n,t),this.renderHazard(r)}renderVials(e,t){for(let n=0;n<this.vials.length;n++){let r=this.vials[n],i=e[n]??null;if(i!==r.element){if(r.element=i,i){let e=d[i];r.node.style.setProperty(`--c`,e.css??A(e.color)),I(r.icon,e.icon),r.node.classList.add(`is-filled`)}else r.node.classList.remove(`is-filled`)}n===t&&F(r.node,`slosh`)}}renderKeys(e,t){for(let[n,r]of this.keys){let i=0;for(let t=0;t<e.length;t++)e[t]===n&&i++;i!==r.value&&(r.value=i,r.node.classList.toggle(`is-used`,i>0),r.node.classList.toggle(`is-multi`,i>1),I(r.count,`×${i}`)),t>=0&&e[t]===n&&F(r.node,`press`)}}setKeyLabels(e={}){for(let[t,n]of this.keys){let r=e[`slot${l.indexOf(t)+1}`]??n.def.hotkey??n.def.key;I(n.num,r);let i=`${r} · ${n.def.name}`;n.node.title!==i&&(n.node.title=i)}}renderTitle(e,t){let n=e.length>0&&t?.kind!==`EMPTY`;if(this.head.root.classList.toggle(`has-recipe`,n),!n){this.titleKey=``;return}let r=d[e[0]],i=typeof t?.name==`string`&&t.name?t.name:e.map(e=>d[e].short??d[e].name).join(` + `),a=typeof t?.icon==`string`&&t.icon?t.icon:r.icon,o=ct(t?.color)??r.css??A(r.color),s=[];t?.overclock&&s.push(`${c.icon} 射速×${c.rateMul}`);let l=Number(t?.power);Number.isFinite(l)&&Math.abs(l-1)>.01&&s.push(`威力×${Math.round(l*100)/100}`);let u=s.join(` · `),f=`${i}|${a}|${o}|${u}`;if(f===this.titleKey)return;let p=!this.titleKey.startsWith(`${i}|`);this.titleKey=f,this.head.title.style.setProperty(`--rc`,o),I(this.head.icon,a),I(this.head.name,i),I(this.head.tag,u),this.head.tag.classList.toggle(`is-on`,u!==``),p&&F(this.head.title,`pop`)}renderHazard(e){let{hazard:t}=this.head,n=e?Ne.has(e.level)?e.level:`warn`:``;n!==this.hazardLevel&&(this.hazardLevel&&(t.classList.remove(`lv-${this.hazardLevel}`),this.vialRow.classList.remove(`lv-${this.hazardLevel}`)),n&&(t.classList.add(`lv-${n}`),this.vialRow.classList.add(`lv-${n}`)),this.hazardLevel=n),t.classList.toggle(`is-on`,!!e),e&&(I(t,String(e.text??``)),F(t,`beat`),F(this.vialRow,`beat`))}nudge(){F(this.mix,`nudge`)}setCooldown(e){let t=Math.round(j(Number(e))*60);if(t===this.cooldownQ)return;this.cooldownQ=t;let{cd:n,arc:r,cdLabel:i}=this.vitals;r.style.setProperty(`stroke-dashoffset`,(t/60*Ie).toFixed(2));let a=t>0;a!==this.cooling&&(this.cooling=a,n.classList.toggle(`is-cooling`,a),I(i,a?`冷却`:`就绪`),a||F(n,`ready`))}setHealth(e,t){let n=Number(t)>0?Number(t):100,r=Number.isFinite(Number(e))?Math.min(n,Math.max(0,Number(e))):0,i=`${Math.ceil(r)} / ${Math.round(n)}`,{hp:a,hpValue:o,fill:s,trail:c}=this.vitals;i!==this.hpText&&(this.hpText=i,I(o,i));let l=Math.round(r/n*200);if(l===this.hpQ)return;this.hpQ=l;let u=`${(l/2).toFixed(1)}%`;s.style.width=u,c.style.width=u;let d=l<=50?`is-low`:l<=100?`is-mid`:``;d!==this.hpLevel&&(this.hpLevel&&a.classList.remove(this.hpLevel),d&&a.classList.add(d),this.hpLevel=d)}track(e,t={}){return!e||typeof e!=`object`?()=>{}:(this.bars.has(e)||this.bars.set(e,new rt(e,this.world,t)),()=>this.untrack(e))}untrack(e){let t=this.bars.get(e);t&&(t.dispose(),this.bars.delete(e))}popup(e,t,n){if(e==null||!ut(t))return;let r=String(e).trim();r&&this.popups.spawn(r,t,n)}toScreen(e){let t=this.camera;if(!t||(k.copy(e).project(t),!Number.isFinite(k.x)||!Number.isFinite(k.y)||k.z<-1||k.z>1))return null;let n=1.15;return Math.abs(k.x)>n||Math.abs(k.y)>n?null:(z.x=(k.x*.5+.5)*this.width,z.y=(.5-k.y*.5)*this.height,z)}update(e){let t=Number.isFinite(e)&&e>0?Math.min(e,Me):0;this.camera?.updateMatrixWorld?.();for(let e of this.bars.values()){let t=e.refresh()?e.anchor(Re):null,n=t?this.toScreen(t):null;e.setVisible(n!==null),n&&e.place(n.x,n.y)}this.popups.update(t,this.project)}dispose(){this.resizeObserver?.disconnect(),globalThis.removeEventListener?.(`resize`,this.measure);for(let e of this.bars.values())e.dispose();this.bars.clear(),this.popups.clear(),this.root.remove?.()}};function B(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}function ft(){if(document.getElementById(`ecosystem-hud-style`))return;let e=B(`style`);e.id=`ecosystem-hud-style`,e.textContent=`
    .ec-team{position:absolute;left:20px;top:20px;width:218px;display:grid;gap:7px;pointer-events:none;color:#f4fffd;font-family:var(--ui-font,sans-serif)}
    .ec-patient{border:1px solid #74cfcf70;border-radius:11px;padding:9px 11px;background:#12222de8;box-shadow:0 4px 14px #0004;transition:border-color .2s,background .2s}
    .ec-patient-head{display:flex;align-items:center;gap:7px;font-size:12px;font-weight:800;letter-spacing:.03em}
    .ec-cross{color:#72e5c8;font-size:17px;line-height:1}.ec-patient-name{flex:1}.ec-patient-number{font-size:11px;font-variant-numeric:tabular-nums;color:#bde1df}
    .ec-health-track{height:8px;margin-top:7px;position:relative;border-radius:5px;background:#06151b;overflow:hidden}
    .ec-health-fill{height:100%;width:100%;border-radius:inherit;background:linear-gradient(90deg,#30a997,#83e4cf);transition:width .18s linear,background .2s}
    .ec-health-track:after{content:'';position:absolute;inset:0;opacity:.72;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 20'%3E%3Cpath d='M0 10h35l5-5 5 10 6-17 7 20 5-8h37' fill='none' stroke='white' stroke-width='1.3'/%3E%3C/svg%3E") center/100% 100% no-repeat}
    .ec-patient.is-low .ec-health-fill{background:#f6b852}.ec-patient.is-down{border-color:#ff667e;background:#3a1c2be8}
    .ec-patient.is-down .ec-cross{color:#ff667e;animation:ec-blink .75s infinite alternate}.ec-patient.is-down .ec-patient-number{color:#ff9bad}
    .ec-flatline{display:none;height:1px;background:#ff778f;position:absolute;top:50%;left:0;right:0}.is-down .ec-flatline{display:block}
    .ec-enemy-hp{position:absolute;top:0;left:0;width:47px;height:5px;border:1px solid #07151edb;border-radius:5px;background:#19232b;box-shadow:0 1px 2px #0008;transform:translate(-9999px,-9999px);pointer-events:none}
    .ec-enemy-hp-fill{height:100%;background:#ff697b;border-radius:inherit;transition:width .12s linear}
    .ec-banner{position:absolute;left:50%;top:28%;max-width:85vw;white-space:nowrap;transform:translate(-50%,-50%);padding:14px 24px;border:3px solid #0c2028;border-radius:18px;background:#f0fff3;color:#163c3b;font-size:clamp(18px,3vw,30px);font-weight:950;box-shadow:6px 7px 0 #10252d88;opacity:0;pointer-events:none}
    .ec-banner.is-on{opacity:1;animation:ec-banner-in .4s cubic-bezier(.2,1.8,.4,1)}
    @keyframes ec-blink{from{opacity:1}to{opacity:.35}}
    @keyframes ec-banner-in{from{transform:translate(-50%,-50%) scale(.35) rotate(-5deg)}to{transform:translate(-50%,-50%) scale(1) rotate(0)}}
    @media(max-width:700px){.ec-team{left:10px;top:10px;width:177px}.ec-patient{padding:7px 9px}.ec-patient-head{font-size:11px}}
    @media(max-width:480px){.ec-team{top:54px}}
    @media(prefers-reduced-motion:reduce){.ec-team *,.ec-banner{animation:none!important;transition:none!important}}
  `,document.head.append(e)}var pt=class extends dt{constructor(e={}){super(e),ft(),this.teamRoot=B(`section`,`ec-team`),this.teamRoot.setAttribute(`aria-label`,`医疗队生命值`),this.bannerNode=B(`div`,`ec-banner`),this.bannerNode.setAttribute(`role`,`status`),this.root.append(this.teamRoot,this.bannerNode),this.teamRows=new Map,this.enemyRows=new Map,this.enemyPool=[],this._enemyAnchor=new t,this._bannerLeft=0}setTeam(t){let n=new Set;for(let r of t||[]){n.add(r.key);let t=this.teamRows.get(r.key);if(!t){let e=B(`article`,`ec-patient`),n=B(`div`,`ec-patient-head`),i=B(`span`,`ec-patient-name`),a=B(`span`,`ec-patient-number`),o=B(`div`,`ec-health-track`),s=B(`div`,`ec-health-fill`);o.setAttribute(`role`,`progressbar`),n.append(B(`span`,`ec-cross`,`✚`),i,a),o.append(s,B(`span`,`ec-flatline`)),e.append(n,o),this.teamRoot.append(e),t={node:e,name:i,number:a,track:o,fill:s},this.teamRows.set(r.key,t)}let i=Number.isFinite(r.maxHp)&&r.maxHp>0?r.maxHp:100,a=Number.isFinite(r.hp)?e.clamp(r.hp,0,i):0;t.name.textContent=r.name||r.key,t.number.textContent=r.downed?`⚡ 电我！`:`${Math.ceil(a)} / ${Math.round(i)}`,t.fill.style.width=`${100*a/i}%`,t.track.setAttribute(`aria-valuemax`,String(i)),t.track.setAttribute(`aria-valuenow`,String(Math.ceil(a))),t.track.setAttribute(`aria-label`,r.name||r.key),t.node.classList.toggle(`is-down`,!!r.downed),t.node.classList.toggle(`is-low`,a>0&&a<i*.5)}for(let[e,t]of this.teamRows)n.has(e)||(t.node.remove(),this.teamRows.delete(e))}_takeEnemyBar(){let e=this.enemyPool.pop();if(e)return e.node.style.display=`none`,e.node.style.opacity=`0`,e.node.style.transform=`translate(-9999px,-9999px)`,e.fill.style.width=`0%`,this.world.append(e.node),e;let t=B(`div`,`ec-enemy-hp`),n=B(`div`,`ec-enemy-hp-fill`);return t.append(n),t.style.display=`none`,this.world.append(t),{node:t,fill:n}}trackEnemy(e){if(!e||this.enemyRows.has(e))return()=>this.untrack(e);super.track(e);let{node:t,fill:n}=this._takeEnemyBar(),r={node:t,fill:n,remaining:0,hp:e.status?.hp??0,off:null};return r.off=e.status?.on?.(`damaged`,()=>{r.remaining=2.5}),this.enemyRows.set(e,r),()=>this.untrack(e)}untrack(e){let t=this.enemyRows?.get(e);t&&(t.off?.(),t.node.remove(),t.node.style.display=`none`,this.enemyRows.delete(e),this.enemyPool.push(t)),super.untrack(e)}banner(e,t=1.6){this.bannerNode.textContent=String(e),this._bannerLeft=Number.isFinite(t)?Math.max(.1,t):1.6,this.bannerNode.classList.remove(`is-on`),this.bannerNode.offsetWidth,this.bannerNode.classList.add(`is-on`)}update(e){super.update(e);let t=Number.isFinite(e)?Math.max(0,Math.min(e,.1)):0;this._bannerLeft=Math.max(0,this._bannerLeft-t),this.bannerNode.classList.toggle(`is-on`,this._bannerLeft>0);for(let[e,n]of this.enemyRows){let r=e.status;r?.hp<n.hp&&(n.remaining=2.5),n.hp=r?.hp??0,n.remaining=Math.max(0,n.remaining-t);let i=e?.position,a=Number.isFinite(i?.x)&&Number.isFinite(i?.y)&&Number.isFinite(i?.z),o=n.remaining>0&&e.alive!==!1&&e.root?.visible!==!1&&a;a&&this._enemyAnchor.set(i.x,i.y+(e.rig?.height||1.4)+.45,i.z);let s=o?this.toScreen(this._enemyAnchor):null;n.node.style.display=s?``:`none`,s&&(n.node.style.transform=`translate3d(${s.x-23}px,${s.y}px,0)`,n.node.style.opacity=String(Math.min(1,n.remaining*3)),n.fill.style.width=`${100*Math.max(0,Math.min(1,n.hp/(r?.maxHp||100)))}%`)}}resetTransient(){this._bannerLeft=0,this.bannerNode.textContent=``,this.bannerNode.classList.remove(`is-on`),this.popups.clear()}dispose(){for(let e of this.enemyRows.keys())this.untrack(e);this.teamRows.clear(),this.enemyPool.length=0,super.dispose()}},mt=`quack-speech-bubbles-style`,V=(e,t=0)=>Number.isFinite(e)?e:t;function ht(e){if(e.getElementById(mt))return;let t=e.createElement(`style`);t.id=mt,t.textContent=`
    .qd-speech-bubble-layer { position:absolute; inset:0; overflow:hidden; pointer-events:none; z-index:30; }
    .qd-speech-bubble { position:absolute; left:0; top:0; max-width:min(250px, 42vw); padding:8px 13px 9px;
      transform:translate(-50%,-100%); rotate:var(--qd-tilt); transform-origin:50% 100%; border:3px solid #151515; border-radius:18px;
      background:#fff; color:#171717; box-shadow:2px 4px 0 rgba(0,0,0,.2); font:900 15px/1.28 "Arial Rounded MT Bold", "Trebuchet MS", sans-serif;
      text-align:center; white-space:normal; word-break:keep-all; pointer-events:none; will-change:transform,opacity; }
    .qd-speech-bubble::after { content:""; position:absolute; left:50%; bottom:-12px; width:16px; height:13px;
      background:#fff; border-right:3px solid #151515; border-bottom:3px solid #151515; transform:translateX(-50%) rotate(45deg); }
    .qd-speech-bubble.qd-enter { animation:qd-bubble-pop .35s cubic-bezier(.2,1.7,.45,1) both; }
    .qd-speech-bubble.qd-exit { animation:qd-bubble-exit .24s ease-in both; }
    .qd-speech-bubble:not(.qd-enter):not(.qd-exit) { animation:qd-bubble-wobble 1.35s ease-in-out infinite alternate; }
    @keyframes qd-bubble-wobble { from{translate:0 0} to{translate:0 -2px} }
    @keyframes qd-bubble-pop { 0%{opacity:0;scale:0} 58%{opacity:1;scale:1.18} 78%{scale:.95} 100%{opacity:1;scale:1} }
    @keyframes qd-bubble-exit { to{opacity:0;scale:.72} }
  `,e.head.appendChild(t)}var gt=class{constructor({container:e,camera:n,audio:r}={}){if(this.container=e??null,this.camera=n??null,this.audio=r??null,this.active=new Map,this.cooldowns=new Map,this.pool=[],this.disposed=!1,this._point=new t,this.layer=null,this.container?.ownerDocument){let e=this.container.ownerDocument;ht(e),this.layer=e.createElement(`div`),this.layer.className=`qd-speech-bubble-layer`,this.container.appendChild(this.layer),e.defaultView?.getComputedStyle?.(this.container)?.position===`static`&&(this.container.style.position=`relative`)}}say(e,t,{seconds:n=2.2,priority:r=0}={}){if(this.disposed||!this.layer||!e||!String(t??``).trim())return!1;r=V(r);let i=this.active.get(e);if(i){if(r<=i.priority)return!1;this._release(e,i,!1)}else if((this.cooldowns.get(e)??0)>0)return!1;let a=this.pool.pop()??this._makeNode();a.textContent=String(t),a.style.setProperty(`--qd-tilt`,`${(Math.random()*6-3).toFixed(1)}deg`),a.classList.remove(`qd-enter`,`qd-exit`),a.hidden=!1,a.style.opacity=`1`,this.layer.appendChild(a),this._project(e,a),a.offsetWidth,a.classList.add(`qd-enter`),this.active.set(e,{node:a,priority:r,age:0,left:Math.max(.15,V(n,2.2)),exiting:!1});try{this.audio?.playBubblePop?.()}catch{}return!0}_makeNode(){let e=this.container.ownerDocument.createElement(`div`);return e.className=`qd-speech-bubble`,e.hidden=!0,e}update(e){if(this.disposed)return;let t=Math.max(0,V(e)),n=new Set(this.cooldowns.keys()),r=this.active.size>0?this.container.getBoundingClientRect():null;for(let[e,n]of this.active)n.left-=t,n.age+=t,n.age>=.35&&n.node.classList.remove(`qd-enter`),n.left<=0?this._release(e,n,!0):(n.left<=.25&&!n.exiting&&(n.exiting=!0,n.node.classList.remove(`qd-enter`),n.node.classList.add(`qd-exit`)),this._project(e,n.node,r));for(let[e,r]of this.cooldowns){if(!n.has(e))continue;let i=r-t;i<=0?this.cooldowns.delete(e):this.cooldowns.set(e,i)}}_project(e,t,n=null){let r=e.position;if(!r||!this.camera||!Number.isFinite(r.x)||!Number.isFinite(r.z)){t.hidden=!0;return}let i=V(e.root?.scale?.y,1)*V((e.rig?.visual??e.visual)?.scale?.y,1);this._point.set(V(r.x),V(r.y),V(r.z)+0),this._point.y=V(r.y)+V(e.rig?.height,1.4)*i+.45,this._point.project(this.camera),n??=this.container.getBoundingClientRect();let a=(this._point.x*.5+.5)*n.width,o=(-this._point.y*.5+.5)*n.height,s=n.width>0&&n.height>0&&Number.isFinite(a)&&Number.isFinite(o)&&this._point.z>=-1&&this._point.z<=1&&a>=0&&o>=0&&a<=n.width&&o<=n.height;t.hidden=!s,s&&(t.style.left=`${a}px`,t.style.top=`${o}px`)}_release(e,t,n){this.active.delete(e),t.node.hidden=!0,t.node.remove(),t.node.classList.remove(`qd-enter`,`qd-exit`),t.node.style.removeProperty(`left`),t.node.style.removeProperty(`top`),this.pool.push(t.node),n&&this.cooldowns.set(e,Math.max(0,V(re.bubble.cooldown,1.6)))}clear(){for(let[e,t]of this.active)this._release(e,t,!1);this.cooldowns.clear()}dispose(){this.disposed||=(this.clear(),this.layer?.remove(),this.layer=null,this.pool.length=0,!0)}},H=e=>`#${e.toString(16).padStart(6,`0`)}`,_t=new Set([`title`,`briefing`,`paused`,`victory`,`defeat`]),U=new Set([`wave`,`clearing`,`intermission`,`boss`,`sandbox`]),W=new WeakMap,vt=0,G=(e,t)=>{let n=String(t??``);e.textContent!==n&&(e.textContent=n)},K=(e,t,n)=>{let r=String(n);e.getAttribute(t)!==r&&e.setAttribute(t,r)},q=(e,t)=>{e.hidden!==t&&(e.hidden=t)},yt=(...e)=>e.join(e.every(e=>String(e).length===1)?``:` `),bt=Object.freeze([[e=>yt(e.up,e.left,e.down,e.right),`🏃 移动`],[`鼠标`,`🎯 瞄准`],[e=>e.roll,`🌀 翻滚`],[e=>[e.slot1,e.slot2,e.slot3,e.slot4,e.slot5].join(` `),`🧪 配药`],[`LMB`,`💦 喷射`],[`RMB`,`💥 爆发`],[e=>e.self,`💉 自用`],[e=>e.clear,`♻️ 清空`],[e=>e.emergency,`🚨 预案`]]),J=e=>Number.isFinite(e)?Math.max(0,e):0,Y=e=>{let t=Math.floor(J(e));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`},xt=(e,t)=>[[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]].map(([n,r])=>`${n*e}px ${r*e}px 0 ${t}`).join(`,`),St=`
.shift-root,.shift-status,.shift-announcer{--shift-paper:${H(a.paperWhite)};--shift-ink:${H(a.background)};--shift-mint:${H(a.scrubTeal)};--shift-red:${H(a.oxygenRed)};--shift-yellow:${H(a.warningYellow)};font-family:${i.font};line-height:1.5;box-sizing:border-box}
.shift-root *,.shift-root *::before,.shift-root *::after,.shift-status *{box-sizing:border-box}
.shift-root[hidden],.shift-status[hidden],.shift-root [hidden],.shift-status [hidden]{display:none!important}
.shift-root{position:absolute;inset:0;z-index:30;display:grid;place-items:center;padding:16px;overflow:hidden;background:rgba(22,32,42,.22);color:var(--shift-ink);pointer-events:auto;cursor:auto}
.shift-board{position:relative;width:min(620px,100%);min-width:0;max-height:calc(100% - 8px);max-height:calc(100dvh - 40px);overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#3a8f87 var(--shift-paper);border:6px solid var(--shift-mint);border-radius:25px;background:var(--shift-paper);box-shadow:0 0 0 2px var(--shift-ink),0 6px 0 #3a8f87,0 18px 40px #07151b66;transform:rotate(-.35deg);outline:none;scroll-padding:16px}
.shift-board::before{content:'';display:block;width:90px;height:10px;margin:0 auto 0;border:2px solid #3a8f87;border-top:0;border-radius:0 0 7px 7px;background:${H(a.plasticWhite)};box-shadow:0 2px 0 #16202a22}
.shift-paper{padding:10px 24px 22px;min-width:0;display:flex;flex-direction:column;gap:13px}
.shift-document-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-bottom:10px;border-bottom:2px solid ${H(a.floorGrout)}}
.shift-unit{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:800;min-width:0}
.shift-cross{font-size:24px;line-height:1;color:var(--shift-red)}
.shift-heading{margin:0;font-size:29px;font-weight:900;line-height:1.15;overflow-wrap:anywhere;scroll-margin-top:14px}
.shift-root[data-phase='title'] .shift-heading{font-size:clamp(38px,6vw,62px);font-weight:950;letter-spacing:-.035em;white-space:nowrap}
.shift-intro{margin:0;font-size:13px;color:#3c5757;overflow-wrap:anywhere}
.shift-actions{display:flex;gap:10px;flex-wrap:wrap;padding:2px 0 5px}
.shift-button{appearance:none;display:inline-flex;justify-content:center;align-items:center;gap:6px;min-height:42px;padding:9px 17px;margin:0;border:2px solid var(--shift-ink);border-radius:13px;background:${H(a.plasticWhite)};color:var(--shift-ink);font:800 13px/1.2 ${i.font};box-shadow:0 3px 0 #16202a;cursor:pointer;touch-action:manipulation;transition:transform .1s ease,box-shadow .1s ease,background-color .1s ease;text-decoration:none}
.shift-button:hover{background:#e8f4f0}.shift-button:active{transform:translateY(2px);box-shadow:0 1px 0 #16202a}
.shift-button.is-primary{background:var(--shift-mint);padding-inline:24px;font-size:16px}.shift-button.is-primary:hover{background:#78ccc1}
.shift-button:focus-visible,.shift-heading:focus-visible{outline:3px solid var(--shift-ink);outline-offset:4px}
.shift-button[data-action='sound']{min-height:34px;flex:none;padding:6px 10px;font-size:11px;border-radius:10px;box-shadow:0 2px 0 #16202a}
.shift-button[data-action='sound'][aria-pressed='true']{background:var(--shift-yellow)}
.shift-section-title{margin:0 0 8px;font-size:13px;font-weight:900}
.shift-instructions{border-top:2px solid ${H(a.floorGrout)};padding-top:11px}
.shift-controls{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px 12px;margin:0}
.shift-control{display:flex;flex-wrap:wrap;align-items:baseline;gap:3px 6px;min-width:0;font-size:11px}
.shift-control dt,.shift-control dd{margin:0}.shift-control dd{color:#3c5757}
.shift-root kbd{display:inline-block;border:1px solid #9dbfb5;border-bottom:2px solid #7caba0;border-radius:5px;background:${H(a.floorTileA)};padding:1px 5px;color:var(--shift-ink);font:800 11px/1.5 ${i.font};white-space:nowrap}
.shift-recipes{margin-top:13px;border-top:2px solid ${H(a.floorGrout)};padding-top:10px}
.shift-recipe{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:5px 0;font-size:11px;border-bottom:1px solid ${H(a.floorGrout)}}
.shift-recipe-name{font-weight:800;min-width:0;overflow-wrap:anywhere}.shift-sequence{flex:none;white-space:nowrap;font-weight:800;font-size:11px}
.shift-note{margin:9px 0 0;color:#3c5757;font-size:11px;overflow-wrap:anywhere}
.shift-warning{border-left:5px solid var(--shift-yellow);padding:7px 10px;background:#fff1bd;color:var(--shift-ink);font-size:12px;margin:0}
.shift-briefing-head{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 14px;border:2px solid var(--shift-ink);border-radius:15px;background:${H(a.floorTileA)}}
.shift-wave-title{margin:0 0 3px;font-size:18px;font-weight:900;overflow-wrap:anywhere}.shift-brief-objective{margin:0;font-size:12px;overflow-wrap:anywhere}
.shift-countdown-box{text-align:center;flex:none}.shift-countdown-label{display:block;font-size:11px}.shift-countdown{display:block;font-size:50px;line-height:1.05;font-weight:950;font-variant-numeric:tabular-nums}
.shift-pause-note{padding:12px 0;border-top:2px solid ${H(a.floorGrout)};font-size:13px}
.shift-tip{position:absolute;left:50%;bottom:132px;z-index:13;max-width:min(520px,calc(100% - 40px));padding:7px 15px;border:3px solid #0c1319;border-radius:14px;background:#16202a;color:#ffe2b0;font:900 14px/1.25 ${i.font};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 4px 0 #0c1319,0 0 18px rgba(255,152,0,.4);pointer-events:none;opacity:0;transform:translateX(-50%)}
.shift-tip[hidden]{display:none}
.shift-tip[data-tick='a']{animation:shift-tip-a 5.5s ease forwards}.shift-tip[data-tick='b']{animation:shift-tip-b 5.5s ease forwards}
@keyframes shift-tip-a{0%{opacity:0;transform:translate(-50%,8px)}8%,78%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,0)}}
@keyframes shift-tip-b{0%{opacity:0;transform:translate(-50%,8px)}8%,78%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,0)}}
.shift-report{border-top:2px solid var(--shift-ink);padding-top:9px}.shift-report-meta{display:flex;justify-content:space-between;gap:10px;font-size:11px;margin-bottom:8px;color:#3c5757}
.shift-report-table{border-collapse:collapse;width:100%;table-layout:fixed;font-size:13px}.shift-report-table th,.shift-report-table td{border:1px solid #aecbc2;padding:7px 11px;overflow-wrap:anywhere;vertical-align:top}.shift-report-table th{width:48%;font-weight:700;text-align:left;background:${H(a.floorTileA)}}
.shift-report-table td{text-align:right;font-weight:800;font-variant-numeric:tabular-nums}
.shift-signoff{display:flex;align-items:center;gap:14px;padding-top:14px}.shift-stamp{flex:none;max-width:48%;padding:8px 12px;border:3px solid var(--shift-red);outline:1px solid var(--shift-red);outline-offset:3px;border-radius:9px;color:#bd2422;font-size:24px;font-weight:950;line-height:1.2;transform:rotate(-5deg);overflow-wrap:anywhere;text-align:center}.shift-comment{margin:0;font-size:12px;overflow-wrap:anywhere;min-width:0}.shift-assisted{margin:14px 0 0}
.shift-root[data-phase='victory'] .shift-actions,.shift-root[data-phase='defeat'] .shift-actions{order:5;padding-top:5px}
.shift-root[data-phase='paused'] .shift-board{width:min(440px,100%)}
.shift-root[data-enter='a'] .shift-board{animation:shift-board-a .22s cubic-bezier(.2,.8,.3,1.12)}.shift-root[data-enter='b'] .shift-board{animation:shift-board-b .22s cubic-bezier(.2,.8,.3,1.12)}
.shift-root[data-phase='victory'] .shift-stamp,.shift-root[data-phase='defeat'] .shift-stamp{animation:shift-stamp .24s cubic-bezier(.2,.8,.3,1.2) both}
@keyframes shift-board-a{from{opacity:.3;transform:translateY(6px) scale(.985)}to{opacity:1;transform:rotate(-.35deg)}}
@keyframes shift-board-b{from{opacity:.3;transform:translateY(6px) scale(.985)}to{opacity:1;transform:rotate(-.35deg)}}
@keyframes shift-stamp{from{opacity:0;transform:rotate(-5deg) scale(1.18)}to{opacity:1;transform:rotate(-5deg) scale(1)}}
.shift-status{position:absolute;top:max(12px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);width:min(460px,calc(100% - 500px));z-index:14;pointer-events:none;color:#eef7f4;font-size:12px;user-select:none}
.shift-status-main{padding:8px 11px;border:1px solid #4db6ac80;border-radius:15px;background:${i.panelBg};box-shadow:0 5px 16px #06121a40,inset 0 1px 0 #ffffff10;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
.shift-status-row{display:flex;align-items:center;gap:8px;min-width:0}.shift-status-title{flex:1;min-width:0;font-weight:800;font-size:12px;overflow-wrap:anywhere}.shift-status-time{font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}.shift-status-objective{margin:4px 0 0;font-size:11px;color:#d3eae2;overflow-wrap:anywhere;line-height:1.4}.shift-status-counts{display:flex;align-items:center;gap:9px;margin-top:5px;font-size:11px;font-variant-numeric:tabular-nums;flex-wrap:wrap}.shift-status-tools{margin-left:auto;display:flex;gap:6px}
.shift-status .shift-button{pointer-events:auto;min-height:30px;padding:4px 8px;border-radius:8px;font-size:11px;box-shadow:none;border:1px solid #4db6ac88;background:#16202ae6;color:#eef7f4;font-weight:700}.shift-status .shift-button:hover{background:#29433f}.shift-status .shift-button:focus-visible{outline-color:var(--shift-yellow)}.shift-status .shift-button[data-action='sound'][aria-pressed='true']{color:var(--shift-yellow);background:#16202a}
.shift-boss{padding:7px 11px;margin-top:6px;border:1px solid #e5393599;border-radius:12px;background:#16202aeb;box-shadow:0 4px 14px #07151b44}.shift-boss-head{display:flex;gap:7px;justify-content:space-between;align-items:baseline;font-weight:800;font-size:12px}.shift-boss-name{overflow-wrap:anywhere;min-width:0}.shift-boss-hp{flex:none;white-space:nowrap;font-size:11px;font-variant-numeric:tabular-nums}.shift-boss-track{height:8px;margin:5px 0;border:1px solid #fffdf54d;border-radius:5px;overflow:hidden;background:#07151b}.shift-boss-fill{height:100%;width:100%;transform-origin:left;background:var(--shift-red);border-radius:inherit}.shift-boss-label{margin:0;font-size:11px;color:#fff1bd;overflow-wrap:anywhere}
.shift-announcer,.shift-sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0;pointer-events:none}
@media(max-width:1080px){.shift-status{top:120px;width:min(460px,calc(100% - 24px))}}
@media(max-width:540px){.shift-root{padding:12px}.shift-board{max-height:calc(100% - 6px);max-height:calc(100dvh - 32px);border-width:5px;border-radius:20px;transform:none}.shift-paper{padding:9px 15px 17px;gap:11px}.shift-heading{font-size:25px}.shift-root[data-phase='title'] .shift-heading{font-size:clamp(32px,9.4vw,46px)}.shift-controls{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.shift-button{padding-inline:13px}.shift-button.is-primary{padding-inline:20px}.shift-recipe{align-items:flex-start}.shift-recipe-name{max-width:43%}.shift-sequence{font-size:10px}.shift-root kbd{padding-inline:4px}.shift-stamp{font-size:20px}.shift-signoff{gap:12px}.shift-report-table th,.shift-report-table td{padding:6px 8px}.shift-root[data-enter] .shift-board{animation-name:none}}
@media(max-width:480px){.shift-status{top:164px}.shift-status-main{padding:7px 9px}.shift-status-title{font-size:11px}.shift-status-objective{font-size:10px}.shift-status-time{font-size:11px}}
@media(max-height:440px){.shift-root{padding:10px}.shift-board{max-height:calc(100% - 6px);max-height:calc(100dvh - 26px);transform:none;border-width:4px}.shift-paper{padding:6px 16px 14px;gap:9px}.shift-board::before{height:6px}.shift-document-head{padding-bottom:6px}.shift-heading{font-size:24px}.shift-root[data-phase='title'] .shift-heading{font-size:38px}.shift-controls{grid-template-columns:repeat(3,minmax(0,1fr))}.shift-root[data-enter] .shift-board{animation-name:none}.shift-status{top:8px;left:auto;right:10px;transform:none;width:min(310px,calc(100% - 230px))}.shift-status-objective{font-size:10px;line-height:1.3}.shift-status-main{padding:6px 8px}.shift-status-counts{gap:6px;margin-top:4px}.shift-boss{padding:5px 8px;margin-top:4px}.shift-boss-track{margin:4px 0;height:7px}}
.shift-count,.shift-go{--o:#0c1319;position:absolute;inset:0;z-index:13;display:grid;place-items:center;pointer-events:none;user-select:none;font-family:${i.font};line-height:1.2;box-sizing:border-box}
.shift-count[hidden],.shift-go[hidden]{display:none!important}
.shift-go{place-items:start center;padding-top:clamp(72px,13vh,150px)}
.shift-count-in{display:flex;flex-direction:column;align-items:center;gap:4px;margin-top:-10vh;text-align:center}
.shift-count-label{padding:5px 18px 7px;border:3px solid var(--o);border-radius:14px;background:${H(a.scrubTeal)};color:var(--o);font-size:clamp(17px,2.2vw,26px);font-weight:900;letter-spacing:.06em;box-shadow:0 4px 0 var(--o);rotate:-2deg}
.shift-count-num{font-size:clamp(120px,26vh,260px);line-height:1;font-weight:950;font-variant-numeric:tabular-nums;color:${H(a.warningYellow)};text-shadow:${xt(6,`#0c1319`)},0 13px 0 #0c1319,0 22px 34px #04101888}
.shift-count[data-urgent='true'] .shift-count-num{color:#ff5a5f}
.shift-count[data-tick='a'] .shift-count-num{animation:shift-tick-a .45s cubic-bezier(.2,1.7,.4,1)}.shift-count[data-tick='b'] .shift-count-num{animation:shift-tick-b .45s cubic-bezier(.2,1.7,.4,1)}
.shift-count-next{max-width:88vw;padding:5px 16px 6px;border:2px solid var(--o);border-radius:11px;background:#16202ae6;color:#eef7f4;font-size:clamp(16px,1.9vw,22px);font-weight:900;box-shadow:0 3px 0 var(--o);overflow-wrap:anywhere}
.shift-go-text{padding:8px 30px 12px;border:4px solid var(--o);border-radius:22px;background:${H(a.warningYellow)};color:var(--o);font-size:clamp(36px,5.6vw,72px);font-weight:950;line-height:1.1;white-space:nowrap;box-shadow:0 8px 0 var(--o),0 20px 40px #04101866;rotate:-3deg;opacity:0;animation:shift-go 1.1s cubic-bezier(.2,.9,.3,1) both}
.shift-go[data-kind='boss'] .shift-go-text{background:${H(a.oxygenRed)};color:#fff;text-shadow:${xt(3,`#0c1319`)}}
@keyframes shift-tick-a{0%{opacity:.2;transform:scale(1.7)}55%{opacity:1;transform:scale(.93)}100%{transform:scale(1)}}
@keyframes shift-tick-b{0%{opacity:.2;transform:scale(1.7)}55%{opacity:1;transform:scale(.93)}100%{transform:scale(1)}}
@keyframes shift-go{0%{opacity:0;transform:scale(2.3)}16%{opacity:1;transform:scale(.92)}26%{transform:scale(1.05)}34%{transform:scale(1)}78%{opacity:1;transform:scale(1)}100%{opacity:0;transform:translateY(-24px) scale(1.1)}}
@keyframes shift-go-fade{0%,100%{opacity:0}12%,80%{opacity:1}}
@media(prefers-reduced-motion:reduce){.shift-count-num{animation:none!important}.shift-go-text{animation-name:shift-go-fade}}
/* Round 6 terse UI: icons + numbers, empty lines collapse, the report is three big stats. */
.shift-intro:empty,.shift-status-objective:empty,.shift-status-remaining:empty{display:none}
.shift-status-time::before{content:'⏱ '}
.shift-stats{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin:16px 0 6px}
.shift-stat{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:92px;padding:9px 14px 10px;border:3px solid #0c1319;border-radius:16px;background:#fff8e1;box-shadow:0 5px 0 #0c1319}
.shift-stat-icon{font-size:28px;line-height:1}
.shift-stat-value{font-size:32px;line-height:1.1;font-weight:950;font-variant-numeric:tabular-nums;color:#0c1319}
@media(prefers-reduced-motion:reduce){.shift-root *,.shift-status *{animation:none!important;transition:none!important}.shift-board{transform:none}}
`;function Ct(e){let t=W.get(e);if(!t){let n=e.createElement(`style`);n.id=`shift-hud-style`,n.textContent=St,(e.head??e.body).append(n),t={node:n,count:0},W.set(e,t)}return t.count++,()=>{--t.count===0&&(t.node.remove(),W.delete(e))}}var wt=class{constructor({container:e=document.body,onStart:t,onRetry:n,onTitle:r,onSandbox:i,onResume:a,onPause:o,onSound:s}={}){this.container=e,this.document=e.ownerDocument??document,this._releaseStyle=Ct(this.document),this._disposed=!1,this._phase=null,this._muted=!1,this._enter=!1,this._labels={...C},this._caps=[],this._callbacks={start:t,retry:n,title:r,sandbox:i,resume:a,pause:o,sound:s},this._el=(e,t,n)=>{let r=this.document.createElement(e);return t&&(r.className=t),n!=null&&(r.textContent=String(n)),r};let c=this._el,l=`shift-hud-${++vt}`;this.root=c(`div`,`shift-root`),this.root.hidden=!0,this.dialog=c(`section`,`shift-board`),this.dialog.tabIndex=-1;let u=c(`div`,`shift-paper`),d=c(`div`,`shift-document-head`),f=c(`div`,`shift-unit`),p=c(`span`,`shift-cross`,`✚`);p.setAttribute(`aria-hidden`,`true`),f.append(p,c(`span`,``,`急诊夜班`)),this.modalSound=this._button(`sound`,`🔊`),this.soundHeader=d,d.append(f,this.modalSound),this.heading=c(`h1`,`shift-heading`),this.heading.id=`${l}-heading`,this.heading.tabIndex=-1,this.intro=c(`p`,`shift-intro`),this.intro.id=`${l}-intro`,this.dialog.setAttribute(`aria-labelledby`,this.heading.id),this.dialog.setAttribute(`aria-describedby`,this.intro.id),this.actions=c(`div`,`shift-actions`),this.buttons={};for(let[e,t]of[[`start`,`开始`],[`sandbox`,`练习`],[`resume`,`继续`],[`retry`,`再来`],[`title`,`返回`]]){let n=this._button(e,t);n.hidden=!0,this.buttons[e]=n,this.actions.append(n)}this.titleContent=this._guide(),this.briefingContent=c(`div`,`shift-briefing`);let m=c(`div`,`shift-briefing-head`),h=c(`div`);this.briefWave=c(`p`,`shift-wave-title`),this.briefObjective=c(`p`,`shift-brief-objective`),h.append(this.briefWave,this.briefObjective);let g=c(`div`,`shift-countdown-box`);this.countdown=c(`span`,`shift-countdown`),this.countdown.setAttribute(`aria-live`,`off`),g.append(c(`span`,`shift-countdown-label`,`开班`),this.countdown),m.append(h,g),this.briefingContent.append(m),this.pauseContent=c(`p`,`shift-pause-note`,`Esc 继续`),this.pauseExtra=c(`div`,`shift-pause-extra`),this.pauseExtra.hidden=!0,this.reportContent=this._report(),u.append(d,this.heading,this.intro,this.actions,this.titleContent,this.briefingContent,this.pauseContent,this.pauseExtra,this.reportContent),this.dialog.append(u),this.root.append(this.dialog),this._buildStatus(),this._buildCount(),this.announcer=c(`div`,`shift-announcer`),this.announcer.setAttribute(`role`,`status`),this.announcer.setAttribute(`aria-live`,`polite`),this.announcer.setAttribute(`aria-atomic`,`true`),this._click=e=>this._handleClick(e),this._key=e=>this._handleKey(e),this.root.addEventListener(`click`,this._click),this.statusRoot.addEventListener(`click`,this._click),this.root.addEventListener(`keydown`,this._key),e.append(this.statusRoot,this.countRoot,this.goRoot,this.tipRoot,this.root,this.announcer),this.render({phase:`title`,muted:!1})}mountPause(e){!this._disposed&&e&&this.pauseExtra.append(e)}setKeyLabels(e={}){if(!this._disposed){this._labels={...C,...e};for(let[e,t]of this._caps)G(e,t(this._labels))}}_cap(e){let t=typeof e==`function`,n=this._el(`kbd`,``,t?e(this._labels):e);return t&&this._caps.push([n,e]),n}_button(e,t){let n=this._el(`button`,`shift-button`,t);return n.type=`button`,n.setAttribute(`data-action`,e),n}_guide(){let e=this._el,t=e(`section`,`shift-instructions`),n=e(`dl`,`shift-controls`);for(let[t,r]of bt){let i=e(`div`,`shift-control`),a=e(`dt`);a.append(this._cap(t)),i.append(a,e(`dd`,``,r)),n.append(i)}return t.append(n,this._recipes()),t}_recipes(){let e=this._el,t=e(`section`,`shift-recipes`),n=e(`div`,`shift-recipe`),r=e(`span`,`shift-sequence`);r.append(this._cap(e=>e.emergency)),n.append(e(`span`,`shift-recipe-name`,`🚑 120 大招`),r);let i=e(`div`,`shift-recipe`);return i.append(e(`span`,`shift-recipe-name`,`⚡ 群体除颤`),e(`span`,`shift-sequence`,`实习生自动`)),t.append(n,i),t}_report(){let e=this._el,t=e(`div`,`shift-report`);this.reportFields={};let n=e(`div`,`shift-signoff`);this.stamp=e(`div`,`shift-stamp`),this.stamp.setAttribute(`data-field`,`rank`),this.comment=e(`p`,`shift-comment`),this.comment.setAttribute(`data-field`,`comment`),n.append(this.stamp,this.comment);let r=e(`div`,`shift-stats`);for(let[t,n,i]of[[`seconds`,`⏱`,`用时`],[`kills`,`👾`,`击倒`],[`friendlyDamage`,`🤕`,`误伤`]]){let a=e(`div`,`shift-stat`),o=e(`span`,`shift-stat-icon`,n),s=e(`span`,`shift-stat-value`,`—`);a.setAttribute(`aria-label`,i),o.setAttribute(`aria-hidden`,`true`),s.setAttribute(`data-field`,t),this.reportFields[t]=s,a.append(o,s),r.append(a)}return this.assisted=e(`p`,`shift-warning shift-assisted`,`练习不计分`),this.assisted.setAttribute(`data-field`,`assisted`),this.assisted.hidden=!0,t.append(n,r,this.assisted),t}_buildStatus(){let e=this._el;this.statusRoot=e(`section`,`shift-status`),this.statusRoot.hidden=!0,this.statusRoot.setAttribute(`aria-label`,`值班进度`);let t=e(`div`,`shift-status-main`),n=e(`div`,`shift-status-row`);this.statusTitle=e(`span`,`shift-status-title`),this.statusTitle.setAttribute(`data-field`,`wave`),this.time=e(`span`,`shift-status-time`),this.time.setAttribute(`data-field`,`time`),this.time.setAttribute(`aria-live`,`off`),n.append(this.statusTitle,this.time),this.objective=e(`p`,`shift-status-objective`),this.objective.setAttribute(`data-field`,`objective`);let r=e(`div`,`shift-status-counts`);this.remaining=e(`span`,`shift-status-remaining`),this.remaining.setAttribute(`data-field`,`remaining`),this.statusCountdown=e(`span`,`shift-status-countdown`),this.statusCountdown.setAttribute(`aria-live`,`off`);let i=e(`div`,`shift-status-tools`);this.statusTools=i,this.playSound=this.modalSound,this.pause=this._button(`pause`,`暂停`),i.append(this.pause),r.append(this.remaining,this.statusCountdown,i),t.append(n,this.objective,r),this.bossRoot=e(`section`,`shift-boss`),this.bossRoot.hidden=!0,this.bossRoot.setAttribute(`aria-label`,`查房主任生命值`);let a=e(`div`,`shift-boss-head`);this.bossName=e(`span`,`shift-boss-name`),this.bossHp=e(`span`,`shift-boss-hp`),a.append(this.bossName,this.bossHp),this.bossTrack=e(`div`,`shift-boss-track`),this.bossTrack.setAttribute(`role`,`progressbar`),this.bossTrack.setAttribute(`aria-valuemin`,`0`),this.bossFill=e(`div`,`shift-boss-fill`),this.bossTrack.append(this.bossFill),this.bossLabel=e(`p`,`shift-boss-label`),this.bossRoot.append(a,this.bossTrack,this.bossLabel),this.statusRoot.append(t,this.bossRoot)}_buildCount(){let e=this._el;this.countRoot=e(`div`,`shift-count`),this.countRoot.hidden=!0,this.countRoot.setAttribute(`aria-hidden`,`true`);let t=e(`div`,`shift-count-in`);this.countNum=e(`div`,`shift-count-num`),this.countNum.setAttribute(`data-field`,`countdown`),this.countNext=e(`div`,`shift-count-next`),this.countNext.setAttribute(`data-field`,`next-wave`),t.append(e(`div`,`shift-count-label`,`下一关`),this.countNum,this.countNext),this.countRoot.append(t),this.goRoot=e(`div`,`shift-go`),this.goRoot.hidden=!0,this.goRoot.setAttribute(`aria-hidden`,`true`),this.goText=e(`div`,`shift-go-text`),this.goRoot.append(this.goText),this._tick=!1,this._countValue=null,this.tipRoot=e(`div`,`shift-tip`),this.tipRoot.hidden=!0,this.tipRoot.setAttribute(`aria-hidden`,`true`),this._tipText=null,this._tipTick=!1}_renderCount(e){let t=Math.max(1,Math.ceil(J(e.countdown)));t!==this._countValue&&(this._countValue=t,this._tick=!this._tick,K(this.countRoot,`data-tick`,this._tick?`a`:`b`)),G(this.countNum,t),K(this.countRoot,`data-urgent`,t<=3);let n=Math.max(1,Math.floor(J(e.waveIndex)||1)),r=Math.max(n+1,Math.floor(J(e.levelCount??e.waveCount)||3));G(this.countNext,`第 ${n+1} / ${r} 关`)}get modalOpen(){return!this._disposed&&_t.has(this._phase)}render(e={}){if(this._disposed)return;let t=e.phase??`title`,n=t!==this._phase;this._muted=!!e.muted;for(let e of[this.modalSound])G(e,this._muted?`🔇`:`🔊`),K(e,`aria-pressed`,this._muted),K(e,`aria-label`,this._muted?`开启声音`:`关闭声音`);n&&this._setPhase(t),n&&!this.goRoot.hidden&&G(this.goText,t===`boss`?`主任查房！`:e.waveElite?`精英来袭！`:`第 ${Math.max(1,Math.floor(J(e.waveIndex)||1))} 关！`),t===`briefing`&&(G(this.briefWave,e.waveTitle??`急诊夜班`),G(this.briefObjective,e.objective??`撑到天亮`),G(this.countdown,Math.ceil(J(e.countdown)))),U.has(t)&&this._renderStatus(e),t===`intermission`&&this._renderCount(e),(t===`victory`||t===`defeat`)&&this._renderReport(e.report,t);let r=t===`wave`?`第 ${e.waveIndex??1} 关：${e.waveTitle??`急诊接诊`}`:t===`clearing`?`本关清场！`:t===`intermission`?`本关结束，休整后继续接诊。`:t===`boss`?`${e.boss?.name??`查房主任`} 到场。注意黄线与红圈预警。`:t===`sandbox`?`急诊演练已开始。`:``;G(this.announcer,r),n&&this.modalOpen&&(this.dialog.scrollTop=0,(t===`title`?this.buttons.start:t===`paused`?this.buttons.resume:this.heading).focus({preventScroll:!0}))}_setPhase(e){let t=this._phase;this._phase=e,K(this.root,`data-phase`,e),K(this.statusRoot,`data-phase`,e);let n=_t.has(e);q(this.root,!n),q(this.statusRoot,!U.has(e)),q(this.bossRoot,e!==`boss`),q(this.countRoot,e!==`intermission`),e!==`intermission`&&(this._countValue=null),!U.has(e)&&e!==`paused`&&(q(this.tipRoot,!0),this._tipText=null);let r=(e===`wave`||e===`boss`)&&t!=null&&t!==`paused`;q(this.goRoot,!r),K(this.goRoot,`data-kind`,e);let i=n?this.soundHeader:this.statusTools;this.modalSound.parentElement!==i&&(n?i.append(this.modalSound):i.insertBefore(this.modalSound,this.pause)),n?(K(this.dialog,`role`,`dialog`),K(this.dialog,`aria-modal`,`true`),this._enter=!this._enter,K(this.root,`data-enter`,this._enter?`a`:`b`)):(this.dialog.removeAttribute(`aria-modal`),this.dialog.removeAttribute(`role`)),q(this.titleContent,e!==`title`),q(this.briefingContent,e!==`briefing`),q(this.pauseContent,e!==`paused`),q(this.reportContent,e!==`victory`&&e!==`defeat`),q(this.pauseExtra,e!==`paused`);let a=e===`title`?[`start`,`sandbox`]:e===`paused`?[`resume`,`retry`,`title`]:e===`victory`||e===`defeat`?[`retry`,`title`]:[],o=a[0];this._defaultAction=o??null;for(let[e,t]of Object.entries(this.buttons))q(t,!a.includes(e)),t.classList.toggle(`is-primary`,e===o);q(this.actions,a.length===0);let s={title:[`对症下错药`,`第一层 · 六关`],briefing:[`准备接诊`,``],paused:[`暂停`,``],victory:[`下班啦！`,``],defeat:[`全员倒地`,``]}[e];s&&(G(this.heading,s[0]),G(this.intro,s[1])),!n&&this.root.contains(this.document.activeElement)&&this.document.activeElement?.blur?.()}_renderStatus(e){let t=e.phase,n=Math.max(1,Math.floor(J(e.waveIndex)||1)),r=Math.max(n,Math.floor(J(e.levelCount??e.waveCount)||3));G(this.statusTitle,t===`sandbox`?`练习`:t===`boss`?`👑 主任`:`🚨 ${n} / ${r}`),G(this.objective,t===`sandbox`?`F1 调试`:e.objective??``);let i=t===`sandbox`?``:String(e.objective??``);i!==this._tipText&&(this._tipText=i,G(this.tipRoot,i),i&&(this._tipTick=!this._tipTick,K(this.tipRoot,`data-tick`,this._tipTick?`a`:`b`))),q(this.tipRoot,!i),G(this.time,Y(e.time)),K(this.time,`aria-label`,`值班用时 ${Y(e.time)}`),G(this.remaining,t===`sandbox`?``:`👾 ${Math.ceil(J(e.remaining))}`),q(this.statusCountdown,t!==`intermission`),t===`intermission`&&G(this.statusCountdown,`⏳ ${Math.ceil(J(e.countdown))}`);let a=t===`boss`?e.boss:null;if(q(this.bossRoot,!a),a){let e=Math.max(1,J(a.maxHp)),t=Math.min(e,J(a.hp));G(this.bossName,a.name??`查房主任`),G(this.bossHp,`${Math.ceil(t)} / ${Math.ceil(e)}`),G(this.bossLabel,a.label??``),K(this.bossTrack,`aria-label`,`${a.name??`查房主任`}生命值`),K(this.bossTrack,`aria-valuemax`,e),K(this.bossTrack,`aria-valuenow`,Math.ceil(t));let n=`scaleX(${(t/e).toFixed(3)})`;this.bossFill.style.transform!==n&&(this.bossFill.style.transform=n)}}_renderReport(e){let t=e=>Number.isFinite(e)?String(Math.round(J(e))):`—`;G(this.reportFields.seconds,Number.isFinite(e?.seconds)?Y(e.seconds):`—`),G(this.reportFields.kills,t(e?.kills)),G(this.reportFields.friendlyDamage,t(e?.friendlyDamage)),G(this.stamp,e?.rank??`待归档`),G(this.comment,e?.comment??``),q(this.assisted,!e?.assisted)}_usable(e,t){if(e.disabled)return!1;for(let n=e;n;n=n.parentElement){if(n.hidden||n.getAttribute(`aria-hidden`)===`true`)return!1;if(n===t)return!0}return!1}_handleClick(e){if(this._disposed)return;let t=e.target?.closest?.(`button[data-action]`),n=this.root.contains(t)?this.root:this.statusRoot;if(!t||!n.contains(t)||!this._usable(t,n))return;let r=t.getAttribute(`data-action`);e.detail>0&&t.blur?.(),e.stopPropagation(),this._callbacks[r]?.()}_handleKey(e){if(this.modalOpen&&!e.isComposing){if(e.key===`Tab`){let t=Array.from(this.dialog.querySelectorAll(`button`)).filter(e=>e.tabIndex>=0&&this._usable(e,this.root));if(e.preventDefault(),e.stopPropagation(),!t.length){this.dialog.focus();return}let n=t.indexOf(this.document.activeElement);t[n<0?e.shiftKey?t.length-1:0:(n+(e.shiftKey?-1:1)+t.length)%t.length].focus()}else if(e.key===`Enter`&&!e.altKey&&!e.ctrlKey&&!e.metaKey){if(e.repeat){e.preventDefault();return}if(e.target?.closest?.(`button,a,input,textarea,select,[contenteditable]`))return;this._defaultAction&&(e.preventDefault(),e.stopPropagation(),this.buttons[this._defaultAction].click())}}}dispose(){this._disposed||(this._disposed=!0,(this.root.contains(this.document.activeElement)||this.statusRoot.contains(this.document.activeElement))&&this.document.activeElement?.blur?.(),this.root.removeEventListener(`click`,this._click),this.statusRoot.removeEventListener(`click`,this._click),this.root.removeEventListener(`keydown`,this._key),this.root.remove(),this.statusRoot.remove(),this.countRoot.remove(),this.goRoot.remove(),this.tipRoot.remove(),this.announcer.remove(),this._releaseStyle(),this._callbacks={})}},Tt=new WeakMap,X=`#0c1319`,Z=`#16202a`,Q=`html body `,$=`-webkit-backdrop-filter:none;backdrop-filter:none`,Et=[[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]].map(([e,t])=>`${e*1.5}px ${t*1.5}px 0 ${X}`).join(`,`)+`,0 3px 0 ${X}`,Dt=`
${Q}.hud-hint{background:${Z};border:2px solid ${X};box-shadow:0 4px 0 ${X};${$};font-size:13.5px;font-weight:800;letter-spacing:.03em}
${Q}.sh-bar{border-radius:24px;background:${Z};border:3px solid ${X};${$};box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--sh-accent) 45%,transparent),0 6px 0 ${X},0 16px 30px rgba(4,10,16,.45)}
${Q}.sh-key{background:#1f2d38;border-width:2px;border-radius:14px}
${Q}.sh-key-name{font-size:12.5px;font-weight:800;letter-spacing:0;color:#d4e7e2}
${Q}.sh-key-num{width:18px;height:18px;font-size:12px;box-shadow:inset 0 -2px 0 rgba(0,0,0,.25),0 0 0 1.5px ${X}}
${Q}.sh-key-count{min-width:20px;height:18px;line-height:15px;font-size:12px;border:1.5px solid ${X}}
${Q}.sh-vial{border-width:2px}
${Q}.sh-hint{font-size:14px;font-weight:800;letter-spacing:.02em;color:#eef7f4;background:${Z};border:2px solid ${X};box-shadow:0 3px 0 ${X};text-shadow:none}
${Q}.sh-title{padding:5px 14px 6px;background:${Z};border:3px solid ${X};box-shadow:0 4px 0 ${X},0 0 18px color-mix(in srgb,var(--rc) 35%,transparent)}
${Q}.sh-title-name{font-size:18px;font-weight:900;letter-spacing:.02em}
${Q}.sh-title-tag{font-size:12px;font-weight:800}
${Q}.sh-cd-label{font-size:11px;font-weight:900}
${Q}.sh-hp-label{font-size:13px;font-weight:800;letter-spacing:.02em;color:#d4e7e2}
${Q}.sh-hp-val{font-size:15px;font-weight:900}
${Q}.sh-hp-bar{height:14px;background:#0a141a;box-shadow:0 0 0 2px ${X},inset 0 1px 2px rgba(0,0,0,.55)}
${Q}.sh-chip{height:26px;background:${Z};border-width:2px;box-shadow:0 0 0 1.5px ${X},0 0 10px color-mix(in srgb,var(--c) 45%,transparent)}
${Q}.sh-chip-txt{font-size:13px;font-weight:900}
${Q}.sh-mini-hp{width:62px;height:8px;background:#0a141a;box-shadow:0 0 0 2px ${X}}
${Q}.ec-team{width:236px;gap:9px}
${Q}.ec-patient{border-width:2px;border-radius:14px;padding:9px 12px 10px;box-shadow:0 0 0 3px ${X},0 6px 0 2px ${X}}
${Q}.ec-patient-head{font-size:15px;font-weight:900;letter-spacing:.02em}
${Q}.ec-cross{font-size:19px}
${Q}.ec-patient-number{font-size:13.5px;font-weight:800;color:#e1f4f1}
${Q}.ec-health-track{height:12px;margin-top:8px;box-shadow:0 0 0 2px ${X}}
${Q}.ec-enemy-hp{height:7px;border-width:2px}
${Q}.ec-banner{font-size:clamp(26px,4vw,48px);border-width:4px;box-shadow:0 7px 0 ${X},0 18px 36px #04101866}
${Q}.shift-status-main{padding:9px 13px 10px;background:${Z};border:3px solid ${X};border-radius:16px;${$};box-shadow:inset 0 0 0 2px #4db6ac55,0 5px 0 ${X},0 14px 26px #04101855}
${Q}.shift-status-title{font-size:15px;font-weight:900}
${Q}.shift-status-time{font-size:15px;font-weight:900}
${Q}.shift-status-objective{font-size:13.5px;line-height:1.4;color:#e4f3ee}
${Q}.shift-status-counts{font-size:13.5px;font-weight:800}
${Q}.shift-status .shift-button{font-size:12.5px;font-weight:800;border:2px solid ${X};box-shadow:0 2px 0 ${X}}
${Q}.shift-boss{background:${Z};border:3px solid ${X};border-radius:14px;box-shadow:inset 0 0 0 2px #e5393588,0 5px 0 ${X}}
${Q}.shift-boss-head{font-size:15px;font-weight:900}
${Q}.shift-boss-hp{font-size:13px}
${Q}.shift-boss-track{height:13px;border:2px solid ${X}}
${Q}.shift-boss-label{font-size:13.5px;font-weight:800}
${Q}.em-ready{font-size:15.5px;font-weight:800;box-shadow:0 0 0 2px ${X},0 4px 0 2px ${X}}
${Q}.em-ready small{font-size:12.5px}
${Q}.em-note{font-size:13px}
${Q}.em-note strong{font-size:13px}
${Q}.em-note kbd{font-size:12px}
/* ---- Round 6 HUD focus: a thin top strip + one bottom console; the centre is left to the fight ---- */
${Q}.sh-root{--sh-w:820px}
${Q}.sh-root::before{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 74% 70% at 50% 54%,transparent 55%,rgba(4,9,13,.42) 100%)}
${Q}.ec-team,${Q}.sh-hint{display:none}
${Q}.sh-bar{height:78px;gap:12px;padding:8px 14px}
${Q}.sh-keys{gap:6px}
${Q}.sh-key,${Q}.sh-key.is-used{width:62px;height:58px;padding:7px 0 8px;justify-content:space-between;align-items:center;border:2px solid ${X};border-radius:14px;background-color:var(--c);background-image:linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,0) 48%),var(--pat,none);background-size:100% 100%,26px 26px;background-repeat:no-repeat,repeat}
${Q}.sh-key{box-shadow:inset 0 -4px 0 rgba(0,0,0,.22),inset 0 0 0 2px rgba(255,255,255,.22),0 3px 0 ${X};filter:saturate(.8) brightness(.86);transition:transform .12s ease,filter .12s ease,box-shadow .12s ease}
${Q}.sh-key.is-used{filter:none;transform:translateY(-3px);box-shadow:inset 0 -4px 0 rgba(0,0,0,.22),inset 0 0 0 2px rgba(255,255,255,.55),0 6px 0 ${X},0 0 16px color-mix(in srgb,var(--c) 70%,transparent)}
${Q}.sh-key::after,${Q}.sh-key-icon{display:none}
${Q}.sh-key-top{height:auto;justify-content:center}
${Q}.sh-key-num{width:auto;height:auto;border-radius:0;background:none;color:#fff;font:700 19px/1 ${i.font};box-shadow:none;text-shadow:${Et}}
${Q}.sh-key-name,${Q}.sh-key.is-used .sh-key-name{font-size:12.5px;font-weight:900;line-height:14px;color:${X};text-shadow:0 1px 0 rgba(255,255,255,.45)}
${Q}.sh-plate{height:24px;padding:0 9px;background:${Z};border:2px solid #4db6ac;box-shadow:0 0 0 1.5px ${X},0 0 10px rgba(77,182,172,.45);font-size:13px;font-weight:900}
${Q}.sh-over.is-down .sh-plate{border-color:#ff667e;background:#3a1c2b}
${Q}.sh-bar .em-note{position:relative;inset:auto;z-index:auto;flex:none;width:auto;max-width:none;max-height:none;overflow:visible;color:#eef7f4;pointer-events:auto}
${Q}.sh-bar .em-note *{pointer-events:auto}
${Q}.sh-bar .em-note summary{display:grid;grid-template-rows:1fr 14px;justify-items:center;align-items:center;gap:4px;width:70px;height:58px;padding:7px 0 8px;border:2px solid rgba(255,198,43,.5);border-radius:14px;background:#1f2d38;box-shadow:inset 4px 0 0 rgba(255,61,87,.65),0 3px 0 ${X};color:#fff6cc;font-size:12px;font-weight:900;line-height:14px;text-align:center}
${Q}.sh-bar .em-note summary::after{content:none}
${Q}.sh-bar .em-note summary kbd{min-width:20px;padding:0 5px;border:0;border-radius:5px;background:#ffc62b;color:${X};font:700 13px/20px ${i.font};box-shadow:inset 0 -2px 0 rgba(0,0,0,.25),0 0 0 1.5px ${X}}
${Q}.sh-bar .em-note summary:hover,${Q}.sh-bar .em-note[open] summary{border-color:#ffc62b;box-shadow:inset 4px 0 0 #ff3d57,0 3px 0 ${X},0 0 14px rgba(255,198,43,.45)}
${Q}.sh-bar .em-note .em-sheet{position:absolute;right:-10px;bottom:calc(100% + 18px);width:280px;padding:10px 13px;border:3px solid ${X};border-radius:14px;background:${Z};box-shadow:inset 0 0 0 2px rgba(255,198,43,.35),0 5px 0 ${X};color:#eef7f4}
${Q}.sh-bar .em-note .em-prescription{border-top-color:rgba(212,231,226,.22)}
${Q}.sh-bar .em-note .em-prescription:first-child{border-top:0}
${Q}.sh-bar .em-note .em-cd{color:#a8f0e2}
${Q}.sh-bar .em-note .em-sheet kbd{background:#e8f4f0;color:${X};border-bottom-color:#7caba0}
${Q}.shift-status{left:0;right:0;width:auto;transform:none;display:flex;flex-direction:column;align-items:center;gap:8px}
${Q}.shift-status-main{display:flex;align-items:center;gap:14px;height:42px;width:max-content;max-width:calc(100% - 160px);padding:0 18px;font-variant-numeric:tabular-nums}
${Q}.shift-status-row,${Q}.shift-status-counts{display:contents}
${Q}.shift-status-title{flex:none;order:1}${Q}.shift-status-remaining{order:2}${Q}.shift-status-countdown{order:3}${Q}.shift-status-time{order:4;min-width:3.2em}
${Q}.shift-status-remaining:empty,${Q}.shift-status-objective{display:none}
${Q}.shift-status-tools{position:absolute;top:0;right:14px;margin:0;gap:8px}
${Q}.shift-status .shift-button{min-width:42px;height:42px;min-height:42px;padding:0 11px;border-radius:12px;background:#1f2d38;color:#eef7f4;box-shadow:inset 0 0 0 1.5px rgba(77,182,172,.4),0 3px 0 ${X};pointer-events:auto}
${Q}.shift-boss{width:min(460px,calc(100% - 40px))}
${Q}.shift-heading,${Q}.shift-go-text,${Q}.shift-count-num,${Q}.shift-countdown,${Q}.shift-stamp,${Q}.ec-banner,${Q}.sh-title-name{font-family:${i.displayFont};font-weight:700;font-synthesis:none}
@media(max-width:700px){${Q}.ec-team{width:190px}${Q}.ec-patient-head{font-size:12.5px}${Q}.shift-status-title,${Q}.shift-status-time{font-size:13px}${Q}.shift-status-objective,${Q}.shift-status-counts{font-size:12px}${Q}.em-note{font-size:11.5px}}
`;function Ot(e=globalThis.document){if(!e)return null;let t=Tt.get(e);return t||(t=e.createElement(`style`),t.id=`game-skin-style`,t.textContent=Dt,(e.head??e.body).append(t),Tt.set(e,t)),t}export{de as _,Ee as a,ue as c,ae as d,oe as f,ce as g,le as h,pt as i,fe as l,re as m,wt as n,Se as o,ie as p,gt as r,ve as s,Ot as t,se as u,ne as v,te as y};