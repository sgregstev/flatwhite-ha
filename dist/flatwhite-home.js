var Ve="/local/flatwhite-home/photos";function Ue(e){if(e)Ve=e.replace(/\/$/,"")}function W(e){return`${Ve}/${e}`}var je=new Map;function ae(e){let t=je.get(e);if(!t)t=new Promise((i)=>{let r=new Image;r.onload=()=>i(!0),r.onerror=()=>i(!1),r.src=e}),je.set(e,t);return t}function U(e,t,i){if(e.dataset.photo===t)return;if(e.dataset.photo=t,e.hidden=!0,i)i.hidden=!1;ae(t).then((r)=>{if(e.dataset.photo!==t)return;if(e.hidden=!r,i)i.hidden=r;if(r)e.src=t})}var Ce={micra:"Linea Micra",mini:"Linea Mini","mini-r":"Linea Mini R"};var Te={cream:"Cream",black:"Black",white:"White",red:"Red",blue:"Blue (2026)",satin:"Satin metal (Micra)",grey:"Grey (Mini)",brushed:"Brushed stainless",stainless:"Stainless steel","light-blue":"Light blue",yellow:"Yellow"},Ee={micra:["cream","black","white","red","blue","satin","brushed"],mini:["stainless","black","white","red","light-blue","yellow"],"mini-r":["cream","black","white","red","blue","grey","brushed"]};function Ge(e,t){if(e==="micra"||e==="mini"||e==="mini-r")return e;let i=t?.toLowerCase().replace(/[_-]+/g," ").trim()??"";if(/mini\s*r\b/.test(i))return"mini-r";return i.includes("mini")?"mini":"micra"}function wt(e,t){return Ee[e].includes(t)}function xt(e){return e==="mini"?"stainless":"cream"}function ze(e,t){return t&&wt(e,t)?t:xt(e)}var qe={steamPower:["switch","steam_boiler",["steam_boiler_enable","steam_boiler"]],steamLevel:["select","steam_level",["steam_temp_select","steam_level"]],coffeeTarget:["number","coffee_target_temperature",["coffee_temp","coffee_target_temperature"]],coffeeReady:["sensor","coffee_boiler_ready_time",["coffee_boiler_ready_time"]],steamReady:["sensor","steam_boiler_ready_time",["steam_boiler_ready_time"]],brewing:["binary_sensor","brewing_active",["brew_active","brewing_active"]],brewStart:["sensor","brewing_start_time",["brewing_start_time"]],water:["binary_sensor","water_tank_empty",["water_tank","water_tank_empty"]],shots:["sensor","total_coffees_made",["drink_stats_coffee","total_coffees_made"]]};function Ke(e,t,i){let r=e.split(".").slice(1).join("."),a={};for(let o of Object.keys(qe)){let[l,s,c]=qe[o],d=t?i.filter((h)=>h.device_id===t&&!h.disabled_by&&h.entity_id.startsWith(l+".")&&c.some((m)=>h.unique_id?.endsWith("_"+m))):[],p=r?`${l}.${r}_${s}`:"",g=i.find((h)=>h.entity_id===p),u=!g||!g.disabled_by&&(!t||g.device_id===t);a[o]=d.length===1?d[0].entity_id:d.length>1||!u?"":p}return a}function de(e){if(!e||e==="unavailable"||e==="unknown")return;let t=Date.parse(e);return Number.isFinite(t)?t:void 0}function Z(e){return!!e&&e!=="unavailable"&&e!=="unknown"}function Ae(e,t){let i=Math.max(0,Math.ceil((e-t)/1000));return i>=60?`${Math.ceil(i/60)} min`:`${i} s`}function Ne(e,t,i){if(e==="off")return"Off";if(e!=="on")return"Unavailable";if(t===void 0)return"On";return t>i?`Ready in ${Ae(t,i)}`:"Ready"}function Ye(e,t){if(e===void 0||e>t)return;let i=Math.floor((t-e)/1000);return`${Math.floor(i/60).toString().padStart(2,"0")}:${(i%60).toString().padStart(2,"0")}`}function He(e){return e==="Ready"||e==="On"||e.startsWith("Ready in")?"ready":"inactive"}function Je(e){return e==="off"?"OK":e==="on"?"Refill needed":"Unavailable"}function n(e,t="",i){let r=document.createElement(e);if(t)r.className=t;if(i!==void 0)r.textContent=i;return r}function M(e){let t=document.createElement("ha-icon");return t.setAttribute("icon",e),t}function G(e,t,i,r="icon-button"){let a=n("button",r);return a.type="button",a.setAttribute("aria-label",e),a.title=e,a.append(M(t)),a.addEventListener("click",i),a}function D(e,t){if(t)e.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}function q(e){return!e||e==="unknown"||e==="unavailable"?"Unavailable":e.replace(/_/g," ").replace(/^./,(t)=>t.toUpperCase())}function P(e){return!!e&&e.connection?.connected!==!1}function X(e,t){e.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}function Me(e){try{return JSON.parse(localStorage.getItem(e)||"{}")}catch{return{}}}function le(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function te(e){let t=e;if(!t||t.tagName!=="INPUT"||t.type!=="range")return;let i=Number(t.min||0),r=Number(t.max||100);t.style.setProperty("--v",`${Math.max(0,Math.min(100,(Number(t.value)-i)/(r-i||1)*100))}%`)}function Se(e){for(let t of e.querySelectorAll("input[type=range]"))te(t)}function ce(e,t=300){let i=0,r,a=0;return(o,l=!1)=>{if(a=o,r!==void 0)clearTimeout(r),r=void 0;let s=()=>{i=Date.now(),r=void 0,e(a)},c=t-(Date.now()-i);if(l||c<=0)s();else r=window.setTimeout(s,c)}}var Qe=':host{display:block;height:100%;min-height:328px;container-type:inline-size;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:var(--primary-text-color)}*{box-sizing:border-box}button,select{font:inherit}ha-card{height:100%;min-height:328px;border-radius:28px;display:grid;grid-template-rows:auto minmax(100px,1fr) auto auto;gap:14px;padding:22px;border:1px solid transparent;box-shadow:none;overflow:hidden}.signature.light{--fg:#29241f;--muted:#686057;--face:#f8f8ee;--well:#e8e4da;--line:#ded8ce;--success:#35834e;--warning:#9c6f0d;--danger:#9b342a}.signature.dark{--fg:#f5eadb;--muted:#c6b6a7;--face:#302621;--well:#514036;--line:#675344;--success:#80b88c;--warning:#e1ba69;--danger:#ffb4a5}.glass.light{--fg:#202a36;--muted:#546170;--face:#ffffffa8;--well:#ffffff7a;--line:#ffffffb3;--success:#287941;--warning:#966810;--danger:#a02f30}.glass.dark{--fg:#f6f8fb;--muted:#c0c9d7;--face:#253247a8;--well:#ffffff12;--line:#ffffff26;--success:#8bcb9a;--warning:#e6c16d;--danger:#ffb5ad}ha-card{background:var(--face);color:var(--fg);border-color:var(--line)}.glass{backdrop-filter:blur(24px)}header{display:flex;align-items:center;gap:10px}.heading{flex:1;min-width:0}h2{margin:0;font-size:25px;line-height:1.1;overflow-wrap:anywhere}.wordmark{display:block;width:148px;height:27px;background:var(--fg);mask:left center/contain no-repeat}.maker{display:block;width:80px;height:14px;margin-top:5px;background:var(--muted);mask:left center/contain no-repeat}.icon-button{border:1px solid var(--line);background:var(--well);color:var(--fg);height:38px;width:38px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;cursor:pointer}.settings{border-color:transparent;background:transparent;width:30px}.power.on{background:var(--fg);color:var(--face)}ha-icon{--mdc-icon-size:19px}button:disabled{opacity:.4;cursor:default}button:focus-visible,select:focus-visible{outline:3px solid var(--fg);outline-offset:3px}.body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:center;min-height:0}.read{min-width:0}.status{font-size:18px;font-weight:650;letter-spacing:-.025em;line-height:1.2}.detail{color:var(--muted);font-size:12px;margin-top:4px;line-height:1.3}.detail:empty{display:none}.reading{display:flex;align-items:baseline;margin-top:20px;font-variant-numeric:tabular-nums;white-space:nowrap}.value{font-size:48px;line-height:1;letter-spacing:-.04em;font-weight:500}.unit{font-size:25px;letter-spacing:-.025em}.caption{font-size:12px;color:var(--muted);margin-top:7px}.photo{width:100%;height:100%;max-height:190px;min-height:0;object-fit:contain}.controls{display:grid;gap:9px}.control-row{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px}.segmented{display:flex;border-radius:24px;background:var(--well);border:1px solid var(--line);padding:3px}.segment{height:33px;min-width:38px;padding:0 10px;background:transparent;color:var(--fg);border:0;border-radius:20px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}.segment.selected{background:var(--fg);color:var(--face)}.segment+.segment{margin-left:2px}footer{display:flex;justify-content:space-between;gap:12px}.indicator{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--muted)}.dot{height:6px;width:6px;border-radius:50%;background:var(--muted)}.dot[data-state=ready]{background:var(--success)}.dot[data-state=waiting]{background:var(--warning)}.error{font-size:12px;color:var(--danger);margin:0}dialog{color:var(--primary-text-color,#253042);background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#d4dae2);border-radius:24px;padding:24px;width:min(360px,calc(100vw - 32px));box-shadow:0 16px 60px #0003}dialog::backdrop{background:#10182766;backdrop-filter:blur(8px)}.sheet-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h3{font-size:18px;margin:0}.sheet-header .icon-button{color:inherit;border-color:var(--divider-color,#ddd);background:transparent}label{display:grid;gap:7px;margin-top:16px;font-size:13px;font-weight:600}select{width:100%;padding:11px 12px;border-radius:12px;border:1px solid var(--divider-color,#c7ced8);background:var(--secondary-background-color,#f4f6f9);color:inherit;font-weight:400}.sheet-note{font-size:12px;line-height:1.5;color:var(--secondary-text-color,#606b78);margin-bottom:0}@container(min-width:500px){.controls{grid-template-columns:1fr 1fr;gap:26px}.value{font-size:58px}.status{font-size:22px}.photo{max-height:200px}}@container(max-width:320px){ha-card{padding:16px;gap:12px}.wordmark{width:128px;height:24px}.settings{width:24px}.value{font-size:38px}.status{font-size:16px}.segment{min-width:30px;padding:0 7px}.photo{max-height:155px}.maker{display:none}}@media(prefers-reduced-motion:no-preference){button{transition:background .18s,color .18s,opacity .18s}.dot{transition:background .2s}}\n\n/* Text fallbacks when no wordmark/logo files are supplied. */\nh2:not(.wordmark){font-size:24px;font-weight:650;letter-spacing:-.025em}\n.maker:not(.logo){width:auto;height:auto;background:none;mask:none;-webkit-mask:none;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}\n.photo[hidden]{display:none}\n\n/* Polish: a bigger machine fills the card\'s middle, and no label under 12px. */\n.photo{max-height:250px}\n.indicator{font-size:12px}\n.maker:not(.logo){font-size:12px}\n';var B=`/*
 * Flatwhite Liquid Glass: the shared material, appended after every card's own CSS.
 * Glass is a lens over the backdrop: blur + saturation, a faint body tint,
 * and a specular rim that is brightest where the light comes from (top-left).
 */

.light, .glass.light, .signature.light {
  --fg: #12161d;
  --muted: #434b58;
  --glass: rgba(255, 255, 255, .46);
  --glass-strong: rgba(255, 255, 255, .7);
  --well: rgba(255, 255, 255, .42);
  --well-hover: rgba(255, 255, 255, .62);
  --raised: rgba(255, 255, 255, .86);
  --rim: rgba(255, 255, 255, .95);
  --rim-soft: rgba(255, 255, 255, .5);
  --rim-low: rgba(255, 255, 255, .2);
  --drop: rgba(70, 20, 10, .32);
  --contact: rgba(60, 20, 10, .16);
  --thick: rgba(255, 255, 255, .16);
  --spec: rgba(255, 255, 255, .42);
  --sheen: rgba(255, 255, 255, .18);
  --bevel-hi: rgba(255, 255, 255, .95);
  --bevel-lo: rgba(40, 30, 20, .1);
  --reflect: rgba(255, 255, 255, .22);
  --border: rgba(255, 255, 255, .55);
  --panel: var(--glass);
  --track: rgba(20, 26, 36, .1);
  --slider: #ffffff;
  --active: #ffb648;
  --active-fg: #2b1a02;
  --glow: rgba(255, 170, 60, .55);
  --primary: #12161d;
  --primary-fg: #ffffff;
  --focus: #0a6cdf;
  --ok: #1f7a3d;
  --warn: #a3321f;
  --water: #2f7fe0;
  --map: rgba(255, 255, 255, .3);
  --face: var(--glass);
  --line: var(--rim-low);
  --success: #1f7a3d;
  --warning: #8a5d05;
  --danger: #a3321f;
  --wheel: #23272d;
  --shadow: rgba(0, 0, 0, .18);
}

.dark, .glass.dark, .signature.dark {
  --fg: #faf3ec;
  --muted: rgba(240, 226, 212, .72);
  --glass: rgba(40, 29, 23, .5);
  --glass-strong: rgba(66, 50, 41, .66);
  --well: rgba(255, 238, 220, .09);
  --well-hover: rgba(255, 238, 220, .16);
  --raised: rgba(255, 236, 216, .2);
  --rim: rgba(255, 255, 255, .42);
  --rim-soft: rgba(255, 255, 255, .2);
  --rim-low: rgba(255, 255, 255, .09);
  --drop: rgba(0, 0, 0, .55);
  --contact: rgba(0, 0, 0, .4);
  --thick: rgba(255, 255, 255, .05);
  --spec: rgba(255, 255, 255, .13);
  --sheen: rgba(255, 255, 255, .05);
  --bevel-hi: rgba(255, 255, 255, .38);
  --bevel-lo: rgba(0, 0, 0, .35);
  --reflect: rgba(255, 255, 255, .1);
  --border: rgba(255, 255, 255, .14);
  --panel: var(--glass);
  --track: rgba(255, 236, 216, .13);
  --slider: rgba(255, 255, 255, .92);
  --active: #ffbf5e;
  --active-fg: #2b1a02;
  --glow: rgba(255, 176, 70, .45);
  --primary: #faf3ec;
  --primary-fg: #24170f;
  --focus: #7cb6ff;
  --ok: #7fd39a;
  --warn: #ffab98;
  --water: #7ab6ff;
  --map: rgba(255, 255, 255, .06);
  --face: var(--glass);
  --line: var(--rim-low);
  --success: #7fd39a;
  --warning: #f1c56f;
  --danger: #ffab98;
  --wheel: #0f1216;
  --shadow: rgba(0, 0, 0, .45);
}

/* The panel material: a slab of glass lit by one light (see light.ts).
 * Layers, back to front: tinted lens (blur + saturation) → edge thickness glow → specular
 * hotspot where the light falls (::after) → rim brightest on the side facing the light (::before).
 * Shadows fall away from the light: a tight contact shadow and a wide, soft ambient one. */
.tv, .vacuum, .dishwasher, .printer, .network, .tesla, .energy, .school, .screentime, .weather, ha-card.coffee {
  position: relative;
  isolation: isolate;
  color: var(--fg);
  background: var(--glass);
  -webkit-backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  border: 0;
  border-radius: 34px;
  box-shadow:
    inset 0 0 0 1px var(--rim-low),
    inset calc(var(--sx, 0) * 2.5px) calc(var(--sy, 1) * 2.5px) 2px -1px var(--bevel-hi),
    inset calc(var(--sx, 0) * -3px) calc(var(--sy, 1) * -3px) 6px -2px var(--bevel-lo),
    inset 0 0 26px var(--thick),
    calc(var(--sx, 0) * 4px) calc(var(--sy, 1) * 4px + 3px) 8px -2px var(--contact),
    calc(var(--sx, 0) * 16px) calc(var(--sy, 1) * 16px + 12px) 26px -10px var(--contact),
    calc(var(--sx, 0) * 34px) calc(var(--sy, 1) * 34px + 30px) 70px -20px var(--drop);
}
.tv::before, .vacuum::before, .dishwasher::before, .printer::before, .network::before, .tesla::before, .energy::before, .school::before, .screentime::before, .weather::before, ha-card.coffee::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.6px;
  background: conic-gradient(from calc(var(--ang, 315deg) - 90deg),
    var(--rim-low) 0deg, var(--rim) 62deg, var(--rim) 118deg, var(--rim-low) 175deg,
    transparent 215deg, var(--rim-low) 290deg, var(--rim-soft) 330deg, var(--rim-low) 360deg);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  z-index: 3;
}
.tv::after, .vacuum::after, .dishwasher::after, .printer::after, .network::after, .tesla::after, .energy::after, .school::after, .screentime::after, .weather::after, ha-card.coffee::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 0;
  background:
    radial-gradient(440px circle at var(--px, 20%) var(--py, -30%), var(--spec) 0%, transparent 60%),
    linear-gradient(180deg, var(--sheen) 0%, transparent 34%);
  mix-blend-mode: normal;
}
.tv > *, .vacuum > *, .dishwasher > *, .printer > *, .network > *, .tesla > *, .energy > *, .school > *, .screentime > *, .weather > *, ha-card.coffee > * { position: relative; z-index: 1; }
.tv > .error, .vacuum > .error, .dishwasher > .error, .printer > .error, .tesla > .error { position: relative; }

/* Product photos stand on a faint glossy floor. They never move. */
.car img, .dishwasher .product {
  -webkit-box-reflect: below 2px linear-gradient(transparent 80%, var(--reflect));
}

/* Wells, chips and segmented groups: glass on glass, lighter and flatter. */
.chip, .program, .app, .modes, .options, .source, .secondary, .segmented {
  box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 1px 0 var(--rim-low);
}
.chip, .program, .app, .source, .secondary { background: var(--well); }
.program, .app, .chip { border-radius: 999px; }
@media (hover: hover) { .program:hover:not(:disabled), .app:hover:not(:disabled), .secondary:hover:not(:disabled) { background: var(--well-hover); } }
.program.selected, .app.selected {
  background: var(--active); color: var(--active-fg);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .55), 0 6px 18px -8px var(--glow);
}
.modes, .options { background: var(--well); border-radius: 999px; }
.options { border-radius: 24px; }
.mode, .option { border-radius: 999px; }
.mode.selected, .option.selected { background: var(--raised); color: var(--fg); box-shadow: inset 0 1px 0 var(--rim-soft), 0 4px 12px -6px var(--drop); }
.source { border-radius: 999px; }

/* Round glass buttons. */
.round, .power, .icon-button {
  border: 0;
  background: var(--well);
  color: var(--fg);
  box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
}
@media (hover: hover) { .round:hover:not(:disabled), .power:hover:not(:disabled), .icon-button:hover:not(:disabled) { background: var(--well-hover); } }
.power.active, .power.on {
  background: var(--active); color: var(--active-fg);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .6), 0 8px 22px -8px var(--glow);
}

/* Capsule buttons. */
.primary, .secondary { border-radius: 999px; }
.primary { box-shadow: inset 0 1px 0 rgba(255, 255, 255, .22), 0 10px 22px -12px var(--drop); }

/* Pill sliders: a thick capsule that fills, no thumb. --v is kept in sync by fillRanges(). */
input[type=range] {
  -webkit-appearance: none;
  appearance: none;
  height: var(--h, 30px);
  border-radius: 999px;
  margin: 0;
  cursor: pointer;
  background: linear-gradient(90deg, var(--fill, var(--slider)) 0 var(--v, 0%), var(--track) var(--v, 0%) 100%);
  box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 1px 2px rgba(0, 0, 0, .06);
  accent-color: var(--fg);
}
input[type=range]::-webkit-slider-runnable-track { height: var(--h, 30px); background: transparent; border: 0; }
input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 2px; height: var(--h, 30px); background: transparent; border: 0; box-shadow: none; }
input[type=range]::-moz-range-track { height: var(--h, 30px); background: transparent; border: 0; }
input[type=range]::-moz-range-thumb { width: 0; height: 0; border: 0; background: transparent; }

h2 { letter-spacing: -.022em; }
::selection { background: var(--active); color: var(--active-fg); }

@media (prefers-reduced-motion: no-preference) {
  .round, .power, .icon-button, .chip, .program, .app, .option, .mode, .primary, .secondary {
    transition: background-color .25s cubic-bezier(.2, .8, .2, 1), color .25s, box-shadow .35s cubic-bezier(.2, .8, .2, 1), transform .2s;
  }
  button:active:not(:disabled) { transform: scale(.96); }
}

/* Accessibility settings (System Settings → Accessibility → Display).
 * Reduce transparency: the glass turns frosted-solid, so text never sits on a busy backdrop.
 * Increase contrast: near-solid panels, darker secondary text and a defined edge. */
@media (prefers-reduced-transparency: reduce) {
  .light, .glass.light, .signature.light { --glass: rgba(246, 242, 237, .97); --glass-strong: rgba(250, 247, 243, .98); --well: rgba(20, 26, 36, .05); }
  .dark, .glass.dark, .signature.dark { --glass: rgba(41, 30, 24, .97); --glass-strong: rgba(48, 36, 29, .98); --well: rgba(255, 255, 255, .06); }
  .tv, .vacuum, .dishwasher, .printer, .network, .tesla, .energy, .school, .screentime, .weather, ha-card.coffee { -webkit-backdrop-filter: none; backdrop-filter: none; }
}
@media (prefers-contrast: more) {
  .light, .glass.light, .signature.light { --glass: rgba(255, 255, 255, .95); --glass-strong: #fff; --muted: #2a313b; --rim-low: rgba(18, 22, 29, .38); }
  .dark, .glass.dark, .signature.dark { --glass: rgba(30, 22, 18, .96); --glass-strong: rgba(38, 28, 23, .98); --muted: #ece2d8; --rim-low: rgba(255, 255, 255, .5); }
}

/* Lite: for slow screens (Echo Show's Silk, old iPads). No live blur, no motion; panels go nearly opaque. */
:host([lite]) *, :host([lite]) *::before, :host([lite]) *::after {
  -webkit-backdrop-filter: none !important; backdrop-filter: none !important;
  animation: none !important; transition: none !important;
}
:host([lite]) .light { --glass: rgba(255, 255, 255, .78); --panel: rgba(255, 255, 255, .78); }
:host([lite]) .dark { --glass: rgba(38, 30, 26, .88); --panel: rgba(38, 30, 26, .88); }
`;class pe extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;registry=[];registryLoaded=!1;loadingRegistry=!1;preferences={};pending=!1;error="";timer;nodes={};levels=[];modelSelect;finishSelect;styleSelect;sheet;setConfig(e){if(!e.entity?.startsWith("switch."))throw Error("Select the La Marzocco power switch.");let t=this.config.entity!==e.entity;if(this.config={...e},t)this.preferences=Me("flatwhite-coffee:"+e.entity),this.registryLoaded=!1,this.registry=[];this.ensureDOM(),this.update()}set hass(e){this.data=e,this.ensureDOM(),this.loadRegistry(),this.update()}get hass(){return this.data}connectedCallback(){this.ensureDOM(),this.update()}disconnectedCallback(){if(this.timer)clearInterval(this.timer);this.timer=void 0}getCardSize(){return 7}getGridOptions(){return{columns:12,rows:6,min_columns:6,min_rows:5}}static getStubConfig(e){return{entity:Object.keys(e.states).find((t)=>t.startsWith("switch.")&&/lmlm|coffee_machine/.test(t))||"switch.coffee_machine",model:"auto",finish:"cream",style:"signature"}}async loadRegistry(){if(this.registryLoaded||this.loadingRegistry||!this.data?.callWS)return;this.loadingRegistry=!0;try{this.registry=await this.data.callWS({type:"config/entity_registry/list"}),this.registryLoaded=!0}catch{this.registryLoaded=!0}finally{this.loadingRegistry=!1,this.update()}}get deviceId(){return this.registry.find((e)=>e.entity_id===this.config.entity)?.device_id||this.data?.entities?.[this.config.entity]?.device_id}get model(){return Ge(this.preferences.model||this.config.model||"auto",this.data?.devices?.[this.deviceId||""]?.model)}get finish(){return ze(this.model,this.preferences.finish||this.config.finish)}get cardStyle(){return this.preferences.style||this.config.style||"signature"}get bindings(){return Ke(this.config.entity,this.deviceId,this.registry)}entity(e){return this.data?.states[e]}get key(){return"flatwhite-coffee:"+this.config.entity}ensureDOM(){if(this.nodes.card)return;let e=n("style");e.textContent=Qe+B,this.root.append(e);let t=n("ha-card","coffee");this.nodes.card=t,this.root.append(t);let i=n("header"),r=n("div","heading"),a=n("h2");this.nodes.title=a,r.append(a);let o=n("span","maker");o.setAttribute("role","img"),o.setAttribute("aria-label","La Marzocco"),o.textContent="La Marzocco",ae(W("la-marzocco.svg")).then((f)=>{if(!f)return;o.textContent="",o.classList.add("logo"),o.style.maskImage=`url("${W("la-marzocco.svg")}")`}),r.append(o),i.append(r);let l=G("Machine appearance","mdi:dots-horizontal",()=>this.openSettings(),"icon-button settings");i.append(l),this.nodes.power=G("Turn machine on","mdi:power",()=>void this.power(),"icon-button power"),i.append(this.nodes.power),t.append(i);let s=n("div","body"),c=n("div","read");this.nodes.status=n("div","status"),this.nodes.status.setAttribute("role","status"),this.nodes.detail=n("div","detail");let d=n("div","reading");this.nodes.value=n("span","value","—"),this.nodes.unit=n("span","unit"),d.append(this.nodes.value,this.nodes.unit),this.nodes.caption=n("div","caption","Coffee target"),c.append(this.nodes.status,this.nodes.detail,d,this.nodes.caption),this.nodes.photo=n("img","photo"),s.append(c,this.nodes.photo),t.append(s);let p=n("div","controls"),g=n("div","control-row");this.nodes.tempLabel=n("span","","Temperature");let u=n("div","segmented");this.nodes.lower=G("Lower coffee target","mdi:minus",()=>void this.temperature(-1),"segment"),this.nodes.raise=G("Raise coffee target","mdi:plus",()=>void this.temperature(1),"segment"),u.append(this.nodes.lower,this.nodes.raise),g.append(this.nodes.tempLabel,u);let h=n("div","control-row");h.append(n("span","","Steam")),this.nodes.steam=n("div","segmented steam"),this.nodes.steam.setAttribute("role","group"),this.nodes.steam.setAttribute("aria-label","Steam boiler"),h.append(this.nodes.steam),p.append(g,h),t.append(p);let m=n("footer");for(let f of["coffee","steam","water"]){let x=n("span","indicator"),w=n("span","dot");w.setAttribute("aria-hidden","true");let y=n("span","",f[0].toUpperCase()+f.slice(1));x.append(w,y),m.append(x),this.nodes[f+"Dot"]=w,this.nodes[f+"Indicator"]=x}t.append(m),this.nodes.error=n("p","error"),this.nodes.error.setAttribute("role","alert"),t.append(this.nodes.error);let b=n("dialog");this.sheet=b,b.setAttribute("aria-label","Machine appearance");let v=n("div","sheet-header");v.append(n("h3","","Machine appearance"),G("Close appearance settings","mdi:close",()=>b.close())),b.append(v);for(let[f,x]of[["model","Machine"],["finish","Finish"],["style","Style"]]){let w=n("label");w.append(n("span","",x));let y=n("select");if(y.setAttribute("aria-label",x),w.append(y),b.append(w),f==="model")this.modelSelect=y;if(f==="finish")this.finishSelect=y;if(f==="style")this.styleSelect=y;y.addEventListener("change",()=>{if(this.preferences[f]=y.value,f==="model")this.preferences.finish=ze(this.model,this.preferences.finish||this.config.finish);le(this.key,this.preferences),this.update(),this.syncSettings()})}b.append(n("p","sheet-note","Appearance saves on this browser. Configure the power entity in the card editor.")),b.addEventListener("click",(f)=>{if(f.target===b){let x=b.getBoundingClientRect(),w=f;if(w.clientX<x.left||w.clientX>x.right||w.clientY<x.top||w.clientY>x.bottom)b.close()}}),this.root.append(b)}openSettings(){this.syncSettings(),this.sheet?.showModal()}syncSettings(){let e=(t,i,r)=>{if(!t)return;t.replaceChildren(...Object.entries(i).map(([a,o])=>{let l=n("option","",o);return l.value=a,l})),t.value=r};e(this.modelSelect,{auto:"Automatic (Home Assistant)",...Ce},this.preferences.model||this.config.model||"auto"),e(this.finishSelect,Object.fromEntries(Ee[this.model].map((t)=>[t,Te[t]])),this.finish),e(this.styleSelect,{signature:"La Marzocco · cream / brown",glass:"Liquid Glass"},this.cardStyle)}update(){if(!this.nodes.card||!this.config.entity)return;let e=this.data,t=this.bindings,i=this.entity(this.config.entity),r=i?.state==="on",a=P(e)&&Z(i?.state),o=this.entity(t.coffeeTarget),l=this.entity(t.steamPower),s=this.entity(t.steamLevel),c=this.entity(t.water),d=Date.now(),p=de(this.entity(t.coffeeReady)?.state),g=r&&this.entity(t.brewing)?.state==="on",u=c?.state==="on",h=de(this.entity(t.brewStart)?.state),m=this.getAttribute("appearance")?this.getAttribute("appearance")==="dark":e?.themes?.darkMode??matchMedia("(prefers-color-scheme:dark)").matches;this.nodes.card.className=`coffee ${m?"dark":"light"} ${this.cardStyle==="glass"?"glass":"signature"}`;let b=this.config.title||Ce[this.model],v=W(`wordmark-${this.model}.svg`),f=this.nodes.title;if(f.textContent=b,f.style.maskImage="none",f.classList.remove("wordmark"),!this.config.title){let T=this.model;ae(v).then((H)=>{if(!H||this.model!==T||this.config.title)return;f.textContent="",f.style.maskImage=`url("${v}")`,f.classList.add("wordmark"),f.setAttribute("aria-label",b)})}let x=this.nodes.photo;U(x,W(`coffee-${this.model}-${this.finish}.webp`)),x.alt=`La Marzocco ${Ce[this.model]} in ${Te[this.finish].toLowerCase()}`,this.nodes.status.textContent=!a?"Unavailable":u?"Refill water":!r?"Standby":g?"Brewing":p===void 0?"Powered on":p>d?"Warming up":"Ready to brew",this.nodes.detail.textContent=!a?"Check the Home Assistant connection":u?"Fill the water tank to continue":r&&p&&p>d?`Coffee ready in ${Ae(p,d)}`:r&&p&&!g?"Coffee boiler ready":"";let w=Z(o?.state)?Number(o?.state):NaN,y=g&&!u?Ye(h,d):void 0;this.nodes.value.textContent=y||(g&&!u?"—":Number.isFinite(w)?String(w):"—"),this.nodes.unit.textContent=g&&!u?"":Number.isFinite(w)?o?.attributes.unit_of_measurement||e?.config?.unit_system?.temperature||"°C":"",this.nodes.caption.textContent=g&&!u?"Shot time":"Coffee target",this.nodes.tempLabel.textContent=g&&Number.isFinite(w)?`Temperature · ${w}${o?.attributes.unit_of_measurement||"°C"}`:"Temperature";let k=(T,H)=>{T.disabled=H};k(this.nodes.power,!a||this.pending),this.nodes.power.setAttribute("aria-label",r?"Turn machine off":"Turn machine on"),this.nodes.power.title=r?"Turn machine off":"Turn machine on",this.nodes.power.setAttribute("aria-pressed",String(r)),this.nodes.power.classList.toggle("on",r),k(this.nodes.lower,!a||!Number.isFinite(w)||this.pending),k(this.nodes.raise,!a||!Number.isFinite(w)||this.pending);let S=s?["off","1","2","3"]:["off","on"];if(this.levels.map((T)=>T.dataset.value).join()!==S.join())this.levels=S.map((T)=>{let H=n("button","segment",T==="off"?"Off":T==="on"?"On":T);return H.type="button",H.dataset.value=T,H.setAttribute("aria-label",T==="off"?"Turn steam off":T==="on"?"Turn steam on":`Steam level ${T}`),H.addEventListener("click",()=>void this.setSteam(T)),H}),this.nodes.steam.replaceChildren(...this.levels);for(let T of this.levels){let H=l?.state==="on"?s?s.state:"on":"off";T.setAttribute("aria-pressed",String(T.dataset.value===H)),T.classList.toggle("selected",T.dataset.value===H),T.disabled=!a||!Z(l?.state)||!!s&&!Z(s.state)||this.pending}let E=a?Ne(i?.state,p,d):"Unavailable",_=a?Ne(!r?"off":l?.state,de(this.entity(t.steamReady)?.state),d):"Unavailable",L=a?Je(c?.state):"Unavailable";for(let[T,H,K]of[["coffee",E,He(E)],["steam",_,He(_)],["water",L,L==="OK"?"ready":L==="Refill needed"?"waiting":"inactive"]])this.nodes[T+"Dot"].dataset.state=K,this.nodes[T+"Indicator"].title=`${T}: ${H}`,this.nodes[T+"Indicator"].setAttribute("aria-label",`${T}: ${H}`);this.nodes.error.textContent=this.error,this.nodes.error.hidden=!this.error;let A=de(this.entity(t.steamReady)?.state),z=a&&r&&(g||p!==void 0&&p>d||A!==void 0&&A>d);if(z&&!this.timer&&this.isConnected)this.timer=setInterval(()=>this.update(),1000);if(!z&&this.timer)clearInterval(this.timer),this.timer=void 0}async perform(e){if(this.pending)return;this.pending=!0,this.error="",this.update();try{await e()}catch{this.error="Could not update the machine. Try again."}finally{this.pending=!1,this.update()}}async power(){if(!P(this.data)||!Z(this.entity(this.config.entity)?.state))return;await this.perform(()=>this.data.callService("switch",this.entity(this.config.entity)?.state==="on"?"turn_off":"turn_on",{entity_id:this.config.entity}))}async temperature(e){let t=this.bindings,i=this.entity(t.coffeeTarget);if(!P(this.data)||!Z(i?.state))return;let r=Number(i.state);if(!Number.isFinite(r))return;let a=Number(i.attributes.min??85),o=Number(i.attributes.max??104),l=Number(i.attributes.step??0.5),s=Math.min(o,Math.max(a,Math.round((r+e*l)*100)/100));if(s===r)return;await this.perform(()=>this.data.callService("number","set_value",{entity_id:t.coffeeTarget,value:s}))}async setSteam(e){let t=this.bindings,i=this.entity(t.steamPower),r=this.entity(t.steamLevel);if(!P(this.data)||!Z(i?.state)||r&&!Z(r.state))return;await this.perform(async()=>{if(e==="off"||e==="on")return this.data.callService("switch",e==="off"?"turn_off":"turn_on",{entity_id:t.steamPower});if(!r||!["1","2","3"].includes(e)||Array.isArray(r.attributes.options)&&!r.attributes.options.includes(e))throw Error("Unsupported level");await this.data.callService("switch","turn_on",{entity_id:t.steamPower}),await this.data.callService("select","select_option",{entity_id:t.steamLevel,option:e})})}}var kt=0;function _t(){let e=navigator.userAgentData?.brands;return(e?e.some((i)=>/Chromium/.test(i.brand)):/\bChrome\/\d/.test(navigator.userAgent))&&!matchMedia("(prefers-reduced-transparency: reduce)").matches}function Ct(e,t,i,r){let a=document.createElement("canvas");a.width=e,a.height=t;let o=a.getContext("2d"),l=o.createImageData(e,t),s=e/2,c=t/2,d=Math.min(i,s,c);for(let p=0;p<t;p++)for(let g=0;g<e;g++){let u=g+0.5-s,h=p+0.5-c,m=Math.abs(u)-(s-d),b=Math.abs(h)-(c-d),v=Math.max(m,0),f=Math.max(b,0),x=Math.hypot(v,f),w=d-x-Math.min(Math.max(m,b),0),y,k;if(x>0)y=v/x,k=f/x;else if(m>b)y=1,k=0;else y=0,k=1;y*=Math.sign(u)||1,k*=Math.sign(h)||1;let S=Math.max(0,1-w/r),E=S*S*(3-2*S),_=(p*e+g)*4;l.data[_]=128-y*E*127,l.data[_+1]=128-k*E*127,l.data[_+2]=128,l.data[_+3]=255}return o.putImageData(l,0,0),a.toDataURL("image/png")}function Fe(e,t,i={}){if(!_t()||/[?&]nolens/.test(location.search))return()=>{};let{bezel:r=16,scale:a=34,blur:o=10,saturate:l=1.7}=i,s=`fw-lens-${++kt}`,c=document.createElementNS("http://www.w3.org/2000/svg","svg");c.setAttribute("width","0"),c.setAttribute("height","0"),c.setAttribute("aria-hidden","true"),c.style.cssText="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";let d=document.createElementNS("http://www.w3.org/2000/svg","filter");d.id=s,d.setAttribute("filterUnits","userSpaceOnUse"),d.setAttribute("primitiveUnits","userSpaceOnUse"),d.setAttribute("color-interpolation-filters","sRGB"),d.setAttribute("x","0"),d.setAttribute("y","0");let p=document.createElementNS("http://www.w3.org/2000/svg","feGaussianBlur");p.setAttribute("in","SourceGraphic"),p.setAttribute("stdDeviation",String(o)),p.setAttribute("result","frost");let g=document.createElementNS("http://www.w3.org/2000/svg","feImage");g.setAttribute("x","0"),g.setAttribute("y","0"),g.setAttribute("preserveAspectRatio","none"),g.setAttribute("result","map");let u=document.createElementNS("http://www.w3.org/2000/svg","feDisplacementMap");u.setAttribute("in","frost"),u.setAttribute("in2","map"),u.setAttribute("scale",String(a)),u.setAttribute("xChannelSelector","R"),u.setAttribute("yChannelSelector","G"),u.setAttribute("result","bent");let h=document.createElementNS("http://www.w3.org/2000/svg","feColorMatrix");h.setAttribute("in","bent"),h.setAttribute("type","saturate"),h.setAttribute("values",String(l)),d.append(p,g,u,h),c.append(d),t.append(c);let m="",b=()=>{let f=Math.round(e.offsetWidth),x=Math.round(e.offsetHeight);if(!f||!x||`${f}x${x}`===m)return;m=`${f}x${x}`;let w=parseFloat(getComputedStyle(e).borderTopLeftRadius)||0;for(let y of[d,g])y.setAttribute("width",String(f)),y.setAttribute("height",String(x));g.setAttribute("href",Ct(f,x,w,r)),e.style.setProperty("backdrop-filter",`url(#${s})`),e.style.setProperty("-webkit-backdrop-filter",`url(#${s})`),e.classList.add("lensed")},v=new ResizeObserver(()=>requestAnimationFrame(b));return v.observe(e),b(),()=>{v.disconnect(),c.remove(),e.classList.remove("lensed"),e.style.removeProperty("backdrop-filter"),e.style.removeProperty("-webkit-backdrop-filter")}}var Xe=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
button { font: inherit; cursor: pointer; }
button:disabled { cursor: default; opacity: .45; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 20px; }

.tesla.dark {
  --fg: #f3f6fc; --muted: #b0bdd0; --panel: #263951a8; --raised: #3c4c63b3; --well: #ffffff10;
  --border: #ffffff15; --active: #d8b674; --active-fg: #302717; --focus: #b7d3ff;
  --ok: #8bcb9a; --warn: #ffb5a3; --track: #ffffff1c; --wheel: #0f1216; --rim: #6d7680; --shadow: #00000066;
}

.tesla {
  height: 100%;
  min-height: 356px;
  display: grid;
  grid-template-rows: auto minmax(110px, 1fr) auto auto auto auto;
  gap: 14px;
  padding: 22px;
  color: var(--fg);
  background: var(--panel);
  backdrop-filter: blur(24px);
  border: 1px solid var(--border);
  border-radius: 28px;
  min-width: 0;
}

header { display: flex; align-items: flex-start; gap: 12px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.status { margin: 4px 0 0; font-size: 13px; color: var(--muted); }
.chip {
  font-size: 12px; font-weight: 600; color: var(--muted);
  background: var(--well); border-radius: 999px; padding: 6px 11px; white-space: nowrap;
}

.stage { display: grid; place-items: center; min-height: 0; }
.car { position: relative; width: min(100%, 440px); transition: filter .4s ease, opacity .4s ease; }
.car img { display: block; width: 100%; height: auto; filter: drop-shadow(0 14px 10px rgba(0, 0, 0, .22)); }
.car.asleep { opacity: .86; filter: saturate(.8); }
.charging-badge {
  position: absolute; left: 6%; top: 8%;
  display: none; align-items: center; gap: 4px;
  font-size: 12px; font-weight: 650; color: #fff;
  background: var(--ok); border-radius: 999px; padding: 5px 10px 5px 7px;
}
.charging-badge ha-icon { --mdc-icon-size: 15px; }
.car.charging .charging-badge { display: inline-flex; }
@media (prefers-reduced-motion: no-preference) {
  .car.charging .charging-badge ha-icon { animation: pulse 1.6s ease-in-out infinite; }
}
@keyframes pulse { 50% { opacity: .35; } }

.battery { display: flex; align-items: center; gap: 22px; }
.gauge { position: relative; width: 128px; height: 128px; flex: none; --g: var(--fg); }
.gauge.charging { --g: #30d158; }
.gauge.low { --g: #ff453a; }
.gauge svg { width: 100%; height: 100%; overflow: visible; }
.g-track, .g-fill { fill: none; stroke-width: 9; stroke-linecap: round; transform: rotate(135deg); transform-origin: 60px 60px; }
.g-track { stroke: var(--track); stroke-dasharray: 270 360; }
.g-fill { stroke: var(--g); stroke-dasharray: 0 360; filter: drop-shadow(0 0 6px color-mix(in srgb, var(--g) 45%, transparent)); transition: stroke-dasharray .9s cubic-bezier(.16, 1, .3, 1), stroke .4s ease; }
.g-limit { stroke: var(--muted); stroke-width: 2.5; stroke-linecap: round; transform-origin: 60px 60px; }
.g-centre { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; gap: 2px; padding-top: 6px; }
.level { font-size: 36px; font-weight: 300; letter-spacing: -.04em; line-height: 1; font-variant-numeric: tabular-nums; }
.level::after { content: '%'; font-size: 13px; font-weight: 600; letter-spacing: 0; vertical-align: super; margin-left: 2px; color: var(--muted); }
.g-icon { color: var(--g); }
.g-icon ha-icon { --mdc-icon-size: 20px; }
.readout { display: grid; gap: 2px; min-width: 0; }
.r-label { font-size: 15px; font-weight: 600; color: var(--muted); }
.range { font-size: 40px; font-weight: 700; letter-spacing: -.035em; line-height: 1.05; font-variant-numeric: tabular-nums; }
.charge { margin: 4px 0 0; font-size: 14px; color: var(--muted); }
.charge:empty { display: none; }
.facts { display: flex; gap: 12px; font-size: 13px; color: var(--muted); margin-top: 2px; }
.facts:empty, .fact[hidden] { display: none; }
.divider { border: 0; height: 1px; margin: 2px 0; background: var(--rim-low); }

.actions { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px; }
.action { -webkit-appearance: none; appearance: none; display: grid; justify-items: center; gap: 6px; border: 0; background: none; padding: 0; color: var(--fg); }
.action .ring {
  width: 52px; height: 52px; display: grid; place-items: center; border-radius: 50%;
  background: var(--well); box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
  transition: background-color .25s ease, color .25s ease, box-shadow .35s ease;
}
.action .ring ha-icon { --mdc-icon-size: 22px; }
@media (hover: hover) { .action:hover:not(:disabled) .ring { background: var(--well-hover); } }
.action .label { font-size: 11.5px; font-weight: 600; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
.action.active .ring { background: var(--active); color: var(--active-fg); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .55), 0 8px 20px -8px var(--glow); }
.action.active .label { color: var(--fg); }
.action.armed .ring { background: #ff453a; color: #fff; box-shadow: 0 8px 20px -8px #ff453a; }
.action.armed .label { color: #ff453a; }
.action.busy { opacity: .6; }

.error { margin: 0; font-size: 13px; color: var(--warn); }

@container (max-width: 440px) {
  .actions { grid-template-columns: repeat(3, minmax(0, 1fr)); row-gap: 14px; }
  .gauge { width: 112px; height: 112px; }
  .level { font-size: 34px; }
  .range { font-size: 32px; }
  .battery { gap: 16px; }
}

/* Values served from history while the car sleeps. */
.tesla.stale .gauge, .tesla.stale .range { opacity: .6; }

/* Without a car photo: a large glyph on the stage. */
.car-fallback { display: grid; place-items: center; height: 150px; color: var(--muted); }
.car-fallback ha-icon { --mdc-icon-size: 96px; opacity: .55; }
.car-fallback[hidden], .car img[hidden] { display: none; }
`;var St=4000;class he extends HTMLElement{root=this.attachShadow({mode:"open"});config={prefix:""};data;nodes={};actionButtons={};armed="";armedTimer;busy="";static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.prefix)throw Error("Set the Tesla entity prefix, e.g. my_model_3.");this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}disconnectedCallback(){if(this.armedTimer)clearTimeout(this.armedTimer)}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}static getStubConfig(e){return{prefix:(Object.keys(e.states).find((i)=>i.startsWith("sensor.")&&i.endsWith("_battery_range"))||"sensor.tesla_battery_range").slice(7,-14),name:"Model 3"}}eid(e,t){return`${e}.${this.config.prefix}_${t}`}e(e,t){let i=this.eid(e,t),r=this.data?.states[i];if(r&&re(r.state))return r;let a=this.lastKnown[i];if(!a)return r;return this.staleSince=Math.min(this.staleSince,a.t),{...r??{entity_id:i,attributes:{}},state:a.s}}lastKnown={};staleSince=1/0;historyAsked=!1;async loadHistory(){if(this.historyAsked||!this.data?.callWS)return;this.historyAsked=!0;let e=[["sensor","battery_level"],["sensor","battery_range"],["number","charge_limit"],["lock","lock"],["sensor","charging"],["switch","sentry_mode"],["device_tracker","location"]].map(([t,i])=>this.eid(t,i));try{let t=await this.data.callWS({type:"history/history_during_period",start_time:new Date(Date.now()-1814400000).toISOString(),entity_ids:e,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});for(let i of e){let r=t?.[i]??[];for(let a=r.length-1;a>=0;a--){let o=r[a].s??r[a].state;if(!re(o))continue;let l=r[a].lu??r[a].lc;this.lastKnown[i]={s:o,t:l?l*1000:Date.parse(r[a].last_updated??"")||Date.now()};break}}this.update()}catch{}}num(e,t){let i=Number.parseFloat(this.e(e,t)?.state??"");return Number.isFinite(i)?i:void 0}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.prefix)return;let e=n("style");e.textContent=Xe+B;let t=n("article","tesla light");this.nodes.card=t;let i=n("header"),r=n("div","titles");this.nodes.name=n("h2"),this.nodes.status=n("p","status"),r.append(this.nodes.name,this.nodes.status),this.nodes.where=n("span","chip"),i.append(r,this.nodes.where);let a=n("div","stage");this.nodes.car=n("div","car");let o=n("img");U(o,W("car.webp"),this.nodes.carFallback=n("span","car-fallback")),this.nodes.carFallback.append(M("mdi:car-electric-outline")),o.alt="",o.decoding="async";let l=n("span","charging-badge");l.append(M("mdi:lightning-bolt"),n("span","","Charging")),this.nodes.car.append(o,this.nodes.carFallback,l),a.append(this.nodes.car);let s=n("section","battery"),c=n("div","gauge");c.setAttribute("role","meter"),c.setAttribute("aria-label","Battery"),c.setAttribute("aria-valuemin","0"),c.setAttribute("aria-valuemax","100"),this.nodes.bar=c,c.innerHTML=`<svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="g-track" cx="60" cy="60" r="50" pathLength="360" />
      <circle class="g-fill" cx="60" cy="60" r="50" pathLength="360" />
      <line class="g-limit" x1="60" y1="4" x2="60" y2="18" />
    </svg>`;let d=n("div","g-centre");this.nodes.level=n("span","level"),this.nodes.gaugeIcon=n("span","g-icon"),d.append(this.nodes.level,this.nodes.gaugeIcon),c.append(d),this.nodes.fill=c.querySelector(".g-fill"),this.nodes.limit=c.querySelector(".g-limit");let p=n("div","readout");this.nodes.range=n("span","range"),this.nodes.charge=n("p","charge");let g=n("div","facts");this.nodes.cabin=n("span","fact"),this.nodes.outside=n("span","fact"),g.append(this.nodes.cabin,this.nodes.outside),p.append(n("span","r-label","Range"),this.nodes.range,this.nodes.charge,g),s.append(c,p);let u=n("div","actions");this.nodes.actions=u,this.nodes.error=n("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(i,a,s,n("hr","divider"),u,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}actions(){let e=this.e("lock","lock")?.state,t=e==="locked",i=re(e),r=this.e("climate","climate")?.state,a=re(r)&&r!=="off",o=this.e("switch","sentry_mode")?.state==="on",l=this.e("cover","charge_port_door")?.state==="open",s=(c,d,p,g={})=>()=>this.data.callService(c,d,{entity_id:p,...g});return[{id:"lock",label:!i?"Lock":t?"Locked":"Unlocked",glyph:!i?"mdi:lock-question":t?"mdi:lock":"mdi:lock-open-variant",active:t,run:s("lock",t?"unlock":"lock",this.eid("lock","lock")),confirm:t?"Tap again to unlock":void 0},{id:"climate",label:a?"Climate on":"Climate",glyph:"mdi:fan",active:a,run:s("climate",a?"turn_off":"turn_on",this.eid("climate","climate"))},{id:"sentry",label:"Sentry",glyph:"mdi:shield-car",active:o,run:s("switch",o?"turn_off":"turn_on",this.eid("switch","sentry_mode"))},{id:"port",label:l?"Port open":"Charge port",glyph:"mdi:ev-plug-type2",active:l,run:s("cover",l?"close_cover":"open_cover",this.eid("cover","charge_port_door"))},{id:"frunk",label:"Frunk",glyph:"mdi:car-select",run:s("cover","open_cover",this.eid("cover","frunk")),confirm:"Tap again to open the frunk"},this.data?.states[this.eid("binary_sensor","status")]?.state==="on"?{id:"utility",label:"Flash",glyph:"mdi:car-light-high",run:s("button","press",this.eid("button","flash_lights"))}:{id:"utility",label:"Wake",glyph:"mdi:power-sleep",run:s("button","press",this.eid("button","wake"))}]}async press(e){if(this.busy)return;if(e.confirm&&this.armed!==e.id){if(this.armed=e.id,this.armedTimer)clearTimeout(this.armedTimer);this.armedTimer=setTimeout(()=>{this.armed="",this.update()},St),this.update();return}this.armed="",this.busy=e.id,this.setError(""),this.update();try{await e.run()}catch(t){let i=`${e.label} didn't go through: ${t?.message||"the car may be asleep"}`;this.setError(i),X(this,i)}finally{this.busy="",this.update()}}setError(e){if(!this.nodes.error)return;this.nodes.error.textContent=e,this.nodes.error.hidden=!e}renderActions(){let e=this.actions(),t=this.nodes.actions;for(let i of e){let r=this.actionButtons[i.id];if(!r){r=n("button","action"),r.type="button";let l=n("span","ring");l.append(M(i.glyph)),r.append(l,n("span","label")),t.append(r),this.actionButtons[i.id]=r}r.onclick=()=>void this.press(i);let a=this.armed===i.id;r.classList.toggle("active",!!i.active),r.classList.toggle("armed",a),r.querySelector("ha-icon")?.setAttribute("icon",i.glyph);let o=a&&i.confirm?"Confirm":i.label;r.querySelector(".label").textContent=o,r.setAttribute("aria-label",a&&i.confirm?i.confirm:i.label),r.setAttribute("aria-pressed",String(!!i.active)),r.disabled=!P(this.data)||!!this.busy&&this.busy!==i.id,r.classList.toggle("busy",this.busy===i.id)}}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes;if(!re(this.data.states[this.eid("sensor","battery_level")]?.state))this.loadHistory();this.staleSince=1/0;let t=this.num("sensor","battery_level"),i=this.num("number","charge_limit"),r=this.e("sensor","battery_range"),a=this.num("sensor","battery_range"),o=r?.attributes.unit_of_measurement||"km",l=(this.e("sensor","charging")?.state??"").toLowerCase(),s=l==="charging"||l==="starting",c=this.e("binary_sensor","status")?.state,d=c==="on",p=this.e("lock","lock")?.state,g=p==="locked",u=this.e("switch","sentry_mode")?.state==="on",h=this.e("device_tracker","location")?.state;e.name.textContent=this.config.name||"Tesla";let m=[d?"Awake":c==="off"||this.staleSince<1/0?"Asleep":"Not reporting"];if(m.push(!re(p)?"Lock state unknown":g?"Locked":"Unlocked"),u)m.push("Sentry on");if(this.staleSince<1/0){let x=new Date(this.staleSince),w=x.toDateString()===new Date().toDateString();m.push(`as of ${new Intl.DateTimeFormat(this.data.locale?.language||void 0,w?{hour:"2-digit",minute:"2-digit"}:{weekday:"short",hour:"2-digit",minute:"2-digit"}).format(x)}`)}e.status.textContent=m.join(" · "),e.card.classList.toggle("stale",this.staleSince<1/0),e.where.textContent=h==="home"?"Home":h==="not_home"?"Away":h?h.replace(/_/g," "):"",e.where.hidden=!h||h==="unknown"||h==="unavailable",e.car.classList.toggle("charging",s),e.car.classList.toggle("asleep",!d);let b=Math.max(0,Math.min(100,t??0));if(e.level.textContent=t!==void 0?String(Math.round(t)):"–",e.range.textContent=a!==void 0?`${Math.round(a)} ${o}`:"–",e.fill.style.strokeDasharray=`${b/100*270} 360`,e.bar.classList.toggle("low",t!==void 0&&t<=20),e.bar.classList.toggle("charging",s),e.gaugeIcon.replaceChildren(M(s?"mdi:lightning-bolt":t!==void 0&&t<=20?"mdi:battery-alert-variant-outline":"mdi:battery-high")),e.limit.style.display=i===void 0?"none":"",i!==void 0)e.limit.style.transform=`rotate(${-135+Math.max(0,Math.min(100,i))/100*270}deg)`;e.bar.setAttribute("aria-valuenow",String(Math.round(t??0))),e.bar.setAttribute("aria-valuetext",t!==void 0?`${Math.round(t)}%${i!==void 0?`, limit ${Math.round(i)}%`:""}`:"Unknown"),e.charge.textContent=this.chargeLine(l,i);let v=this.num("sensor","inside_temperature"),f=this.num("sensor","outside_temperature");e.cabin.textContent=v!==void 0?`Cabin ${Math.round(v)}°`:"",e.outside.textContent=f!==void 0?`Outside ${Math.round(f)}°`:"",e.cabin.hidden=v===void 0,e.outside.hidden=f===void 0,this.renderActions()}chargeLine(e,t){let i=t!==void 0?` · limit ${Math.round(t)}%`:"";if(e==="charging"||e==="starting"){let r=this.num("sensor","charger_power"),a=this.e("sensor","time_to_full_charge")?.state,o=a&&!Number.isNaN(Date.parse(a))?new Date(a).toLocaleTimeString(this.data?.locale?.language||void 0,{hour:"2-digit",minute:"2-digit"}):"";return["Charging",r?`${r} kW`:"",o?`full at ${o}`:""].filter(Boolean).join(" · ")}if(e==="complete")return`Charged${i}`;if(e==="stopped")return`Plugged in, not charging${i}`;if(e==="disconnected"||e==="no_power")return`Not plugged in${i}`;return i?`Charge limit ${Math.round(t)}%`:""}}function re(e){return!!e&&e!=="unknown"&&e!=="unavailable"}var Ze=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
button { font: inherit; cursor: pointer; }
button:disabled { cursor: default; opacity: .45; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }

.vacuum.dark {
  --fg: #f3f6fc; --muted: #b0bdd0; --panel: #263951a8; --raised: #3c4c63b3; --well: #ffffff10;
  --border: #ffffff15; --active: #d8b674; --active-fg: #302717; --focus: #b7d3ff;
  --primary: #f3f6fc; --primary-fg: #192536; --warn: #ffb5a3; --map: #ffffff0d;
}

.vacuum {
  height: 100%;
  min-height: 356px;
  display: grid;
  grid-template-rows: auto minmax(280px, 1fr) auto auto auto auto auto;
  gap: 12px;
  padding: 22px;
  color: var(--fg);
  background: var(--panel);
  backdrop-filter: blur(24px);
  border: 1px solid var(--border);
  border-radius: 28px;
  min-width: 0;
}

header { display: flex; align-items: center; gap: 12px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
h3 { margin: 0; font-size: 14px; font-weight: 650; }
.status { margin: 4px 0 0; font-size: 13px; color: var(--muted); }
.chip {
  font-size: 12px; font-weight: 600; color: var(--muted);
  background: var(--well); border-radius: 999px; padding: 6px 11px; white-space: nowrap;
}
.product { height: 84px; margin: -8px 0; width: auto; display: block; filter: drop-shadow(0 6px 8px rgba(0, 0, 0, .18)); }
.product[hidden] { display: none; }

.map {
  position: relative; min-height: 300px; height: 100%; max-height: 420px; border-radius: 22px; overflow: hidden;
  background: var(--map); display: grid; place-items: center; cursor: pointer;
  box-shadow: inset 0 0 0 1px var(--rim-low);
}
.map img { position: absolute; display: block; max-width: none; }
.pins { position: absolute; inset: 0; pointer-events: none; }
.pin {
  -webkit-appearance: none; appearance: none; position: absolute; transform: translate(-50%, -50%); pointer-events: auto;
  border: 0; background: none; padding: 0; width: 40px; height: 40px; display: grid; place-items: center; cursor: pointer;
}
.pin-dot {
  width: 16px; height: 16px; border-radius: 50%; display: grid; place-items: center; color: transparent;
  background: rgba(255, 255, 255, .35); box-shadow: 0 0 0 1.5px rgba(255, 255, 255, .9), 0 2px 6px rgba(0, 0, 0, .25);
  -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
  transition: transform .35s cubic-bezier(.3, 1.4, .5, 1), background-color .2s ease;
}
.pin-dot svg { width: 11px; height: 11px; display: block; }
@media (hover: hover) { .pin:hover .pin-dot { transform: scale(1.15); } }
.pin.selected .pin-dot { background: var(--active); color: var(--active-fg); transform: scale(1.45); box-shadow: 0 0 0 2px #fff, 0 0 0 6px color-mix(in srgb, var(--active) 35%, transparent), 0 4px 12px var(--glow); }
.pin-label {
  position: absolute; bottom: calc(100% - 4px); left: 50%; transform: translateX(-50%); white-space: nowrap;
  font-size: 11.5px; font-weight: 700; color: var(--active-fg); background: var(--active); padding: 3px 8px; border-radius: 999px;
  box-shadow: 0 4px 10px -4px var(--glow); opacity: 0; pointer-events: none; transition: opacity .2s ease;
}
.pin.selected .pin-label, .pin:focus-visible .pin-label { opacity: 1; }
@media (hover: hover) { .pin:hover .pin-label { opacity: 1; } }
@media (hover: hover) { .pin:not(.selected):hover .pin-label { color: var(--fg); background: var(--raised); } }
.pin:disabled { cursor: default; opacity: .5; }
.clear { -webkit-appearance: none; appearance: none; border: 0; background: var(--well); color: var(--fg); font-size: 12px; font-weight: 650; padding: 5px 11px; border-radius: 999px; cursor: pointer; }
.map img[hidden] { display: none; }
.map-empty { display: grid; justify-items: center; gap: 6px; color: var(--muted); font-size: 13px; }
.map-empty[hidden] { display: none; }
.map-empty ha-icon { --mdc-icon-size: 26px; }
.progress {
  position: absolute; left: 10px; bottom: 10px; font-size: 12px; font-weight: 600;
  background: var(--raised); border-radius: 999px; padding: 5px 10px;
}
.progress[hidden] { display: none; }

.rooms-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 26px; }
.hint { font-size: 13px; font-weight: 600; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rooms { display: flex; flex-wrap: wrap; gap: 7px; }
.room {
  display: inline-flex; align-items: center; gap: 6px;
  border: 1px solid transparent; border-radius: 999px; padding: 7px 12px 7px 9px;
  font-size: 12.5px; font-weight: 600; color: var(--fg); background: var(--well);
  transition: background-color .2s ease, color .2s ease;
}
.room.selected { background: var(--active); color: var(--active-fg); }
.room.here { border-color: var(--active); }
.room ha-icon { --mdc-icon-size: 16px; }

.modes { display: flex; gap: 6px; background: var(--well); border-radius: 14px; padding: 4px; }
.mode {
  flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 5px;
  border: 0; border-radius: 10px; padding: 7px 6px; font-size: 12px; font-weight: 600;
  color: var(--muted); background: transparent; white-space: nowrap; min-width: 0;
}
.mode span { overflow: hidden; text-overflow: ellipsis; }
.mode.selected { background: var(--raised); color: var(--fg); }
.mode[hidden] { display: none; }

.actions { display: grid; grid-template-columns: 2fr 1fr; gap: 8px; }
.primary, .secondary {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  border: 0; border-radius: 16px; padding: 12px; font-weight: 650; font-size: 14px;
}
.primary { background: var(--primary); color: var(--primary-fg); }
.secondary { background: var(--well); color: var(--fg); }

.error { margin: 0; font-size: 13px; color: var(--warn); }

@container (max-width: 420px) {
  .mode span { display: none; }
}

/* Intensity: suction, water, route. */
.settings { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 6px; }
.setting {
  -webkit-appearance: none; appearance: none; border: 0; cursor: pointer; text-align: left; min-width: 0;
  display: grid; gap: 2px; padding: 9px 12px 10px; border-radius: 18px; color: var(--fg);
  background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low);
  transition: background-color .2s ease, transform .2s;
}
@media (hover: hover) { .setting:hover:not(:disabled) { background: var(--well-hover); } }
.setting:active:not(:disabled) { transform: scale(.97); }
.setting-top { display: flex; align-items: center; gap: 5px; font-size: 11.5px; font-weight: 600; color: var(--muted); }
.setting-top ha-icon { --mdc-icon-size: 14px; }
.setting-value { font-size: 14px; font-weight: 650; letter-spacing: -.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.bars { display: flex; gap: 3px; margin-top: 4px; }
.bars i { flex: 1; height: 4px; border-radius: 999px; background: var(--track); transition: background-color .25s ease; }
.bars i.on { background: var(--active); box-shadow: 0 0 6px -1px var(--glow); }
.settings[hidden], .setting[hidden] { display: none; }

/* Stevens: floors and mop water. Flex column so optional rows can hide without shifting the map's row. */
.vacuum { display: flex; flex-direction: column; }
.vacuum > .map { flex: 1 1 280px; }
.floors { display: flex; gap: 6px; background: var(--well); border-radius: 14px; padding: 4px; }
.floors[hidden] { display: none; }
.floor {
  -webkit-appearance: none; appearance: none; border: 0; background: none; color: var(--muted);
  flex: 1; min-width: 0; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  padding: 8px 10px; border-radius: 10px; font: inherit; font-size: 13px; font-weight: 650; cursor: pointer; white-space: nowrap;
}
.floor span { overflow: hidden; text-overflow: ellipsis; }
.floor.selected { background: var(--raised); color: var(--fg); box-shadow: inset 0 1px 0 var(--rim-soft), 0 4px 12px -6px var(--drop); }
.floor .here-dot { flex: none; width: 7px; height: 7px; border-radius: 50%; background: #30d158; box-shadow: 0 0 0 3px color-mix(in srgb, #30d158 25%, transparent); }
.water { display: grid; gap: 8px; padding: 10px 12px 12px; border-radius: 16px; background: var(--well); }
.water[hidden] { display: none; }
.water-top { display: flex; align-items: center; gap: 6px; font-size: 11.5px; font-weight: 600; color: var(--muted); }
.water-top ha-icon { --mdc-icon-size: 14px; }
.water-value { margin-left: auto; font-size: 14px; font-weight: 650; color: var(--fg); }
.water input { width: 100%; --h: 22px; --fill: var(--water, #2f7fe0); }
.water.off input { opacity: .4; cursor: default; }
.water-hint { font-size: 12px; color: var(--muted); }
.water-hint[hidden] { display: none; }
.primary.armed { background: #ff9f0a; color: #1d1200; }

/* Needs attention: water, tanks, consumables. */
.care { display: flex; flex-wrap: wrap; gap: 6px; }
.care[hidden] { display: none; }
.care-chip {
  -webkit-appearance: none; appearance: none; border: 0; cursor: pointer; font: inherit;
  display: inline-flex; align-items: center; gap: 5px; padding: 5px 10px 5px 8px; border-radius: 999px;
  font-size: 12px; font-weight: 650; color: var(--fg); background: var(--well);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--tone) 38%, transparent);
}
.care-chip ha-icon { --mdc-icon-size: 15px; color: var(--tone); }
.care-chip.tone-red { --tone: #ff453a; }
.care-chip.tone-amber { --tone: #ff9f0a; }

/* Routines: big, two-tap buttons for the cleans the house actually runs. */
.routines { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; }
.routines[hidden] { display: none; }
.routine {
  -webkit-appearance: none; appearance: none; border: 0; cursor: pointer; font: inherit; text-align: left;
  display: flex; align-items: center; gap: 9px; padding: 10px 12px; border-radius: 18px; min-height: 58px;
  color: var(--fg); background: var(--well);
  box-shadow: inset 0 1px 0 var(--rim-low);
  transition: background .2s ease, transform .2s cubic-bezier(.2,1.4,.4,1);
}
.routine:active:not(:disabled) { transform: scale(.97); }
@media (hover: hover) { .routine:hover:not(:disabled) { background: var(--well-hover); } }
.routine:disabled { cursor: default; opacity: .55; }
.routine.live { opacity: 1; background: color-mix(in srgb, #30d158 16%, var(--well)); }
.routine.armed { background: var(--primary); color: var(--primary-fg); }
.routine.armed .routine-detail { color: inherit; opacity: .8; }
.routine-icon { flex: none; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: var(--raised); }
.routine.armed .routine-icon { background: color-mix(in srgb, var(--primary-fg) 18%, transparent); }
.routine-icon ha-icon { --mdc-icon-size: 19px; }
.routine-text { display: grid; gap: 1px; min-width: 0; }
.routine-name { font-size: 13.5px; font-weight: 650; line-height: 1.2; }
.routine-detail { font-size: 11.5px; color: var(--muted); line-height: 1.25; }
.water.off { padding-top: 8px; padding-bottom: 8px; }
.water-top[hidden], .water input[hidden] { display: none; }

/* Room buttons under the map: the reliable way to pick rooms on a phone. */
.room-list { display: flex; flex-wrap: wrap; gap: 8px; }
.room-list[hidden] { display: none; }
.room-list .room {
  -webkit-appearance: none; appearance: none; cursor: pointer; font: inherit;
  min-height: 40px; padding: 9px 15px; font-size: 13.5px; font-weight: 650;
}
.room-list .room:disabled { cursor: default; opacity: .5; }
.rooms-actions { display: flex; align-items: center; gap: 8px; flex: none; }
.passes {
  -webkit-appearance: none; appearance: none; border: 0; cursor: pointer; font: inherit;
  padding: 5px 11px; border-radius: 999px; font-size: 12.5px; font-weight: 650; color: var(--fg); background: var(--well);
}
.passes[hidden] { display: none; }

/* Map zoom: glide between the whole floor and the robot's room. */
.map img { transition: width .45s cubic-bezier(.3,.7,.2,1), height .45s cubic-bezier(.3,.7,.2,1), left .45s cubic-bezier(.3,.7,.2,1), top .45s cubic-bezier(.3,.7,.2,1); }
.map .pin { transition: left .45s cubic-bezier(.3,.7,.2,1), top .45s cubic-bezier(.3,.7,.2,1); }
@media (prefers-reduced-motion: reduce) { .map img, .map .pin { transition: none; } }
.zoom {
  -webkit-appearance: none; appearance: none; border: 0; cursor: pointer; font: inherit;
  position: absolute; top: 10px; right: 10px; z-index: 2; width: 40px; height: 40px; border-radius: 50%;
  display: grid; place-items: center; color: var(--fg); background: var(--raised);
  box-shadow: 0 2px 8px rgba(0,0,0,.16), inset 0 0 0 1px var(--rim-low);
}
.zoom[hidden] { display: none; }
.zoom ha-icon { --mdc-icon-size: 22px; }
.map.zoomed .pin:not(.here):not(.selected) { opacity: .35; }
`;function Re(e,t,i="the vacuum"){let r=(h)=>`sensor.${t}_${h}`,a=(h)=>{let m=e[r(h)]?.state;return m&&m!=="unknown"&&m!=="unavailable"?m:""},o=[],l=a("error");if(l&&!/^no.?error$/i.test(l))o.push({key:"error",text:`${i}: ${q(l)}`,tone:"red",glyph:"mdi:alert-circle-outline",entity:r("error")});let s=a("clean_water_tank_status"),c=a("low_water_warning");if(/no_water|empty|lack/.test(s))o.push({key:"water",text:`Fill ${i}'s clean water`,tone:"red",glyph:"mdi:water-alert-outline",entity:r("clean_water_tank_status")});else if(/low/.test(s))o.push({key:"water",text:`Top up ${i}'s clean water`,tone:"amber",glyph:"mdi:water-alert-outline",entity:r("clean_water_tank_status")});else if(c&&!/no.?warning/.test(c))o.push({key:"water",text:`${i}: ${q(c)}`,tone:"amber",glyph:"mdi:water-alert-outline",entity:r("low_water_warning")});let d=a("dirty_water_tank_status");if(/full/.test(d))o.push({key:"dirty",text:`Empty ${i}'s dirty water`,tone:"red",glyph:"mdi:water-remove-outline",entity:r("dirty_water_tank_status")});else if(/not.?installed/.test(d))o.push({key:"dirty",text:`${i}'s dirty water tank is out`,tone:"red",glyph:"mdi:water-remove-outline",entity:r("dirty_water_tank_status")});let p=a("dust_bag_status");if(/full/.test(p))o.push({key:"bag",text:`Change ${i}'s dust bag`,tone:"amber",glyph:"mdi:delete-outline",entity:r("dust_bag_status")});else if(/not.?installed|check/.test(p))o.push({key:"bag",text:`Check ${i}'s dust bag`,tone:"amber",glyph:"mdi:delete-outline",entity:r("dust_bag_status")});let g=a("detergent_status");if(/low|empty|no_/.test(g))o.push({key:"detergent",text:`${i} is low on detergent`,tone:"amber",glyph:"mdi:bottle-tonic-outline",entity:r("detergent_status")});let u=[["sensor_dirty_left","Wipe the sensors","mdi:eye-outline"],["filter_left","Replace the filter","mdi:air-filter"],["main_brush_left","Replace the main brush","mdi:brush"],["side_brush_left","Replace the side brush","mdi:brush-variant"],["mop_pad_left","Replace the mop pads","mdi:water-outline"],["silver_ion_left","Replace the silver-ion module","mdi:shimmer"]];for(let[h,m,b]of u){let v=Number.parseFloat(a(h));if(Number.isFinite(v)&&v<=10)o.push({key:h,text:`${i}: ${m.charAt(0).toLowerCase()}${m.slice(1)} (${Math.round(v)}%)`,tone:v<=0?"red":"amber",glyph:b,entity:r(h)})}return o}var et=[{key:"suction_level",label:"Suction",glyph:"mdi:fan",names:{quiet:"Quiet",standard:"Standard",strong:"Strong",turbo:"Turbo"}},{key:"mop_pad_humidity",label:"Water",glyph:"mdi:water-outline",names:{slightly_dry:"Slightly dry",moist:"Moist",wet:"Wet"}},{key:"cleaning_route",label:"Route",glyph:"mdi:vector-polyline",names:{quick:"Quick",standard:"Standard",intensive:"Intensive",deep:"Deep"}},{key:"mop_wash_level",label:"Mop wash",glyph:"mdi:water-sync",names:{deep:"Deep",daily:"Daily",water_saving:"Water saving"}}],tt=[{value:"sweeping",label:"Vacuum",glyph:"mdi:broom"},{value:"mopping",label:"Mop",glyph:"mdi:water"},{value:"sweeping_and_mopping",label:"Both",glyph:"mdi:broom"},{value:"mopping_after_sweeping",label:"Then mop",glyph:"mdi:water-plus"}],$t={docked:"Docked",cleaning:"Cleaning",paused:"Paused",returning:"Heading home",idle:"Idle",error:"Needs attention",unavailable:"Unavailable"};function Tt(e){let t=e;if(typeof e==="string")try{t=JSON.parse(e.replace(/'/g,'"').replace(/\bTrue\b/g,"true").replace(/\bFalse\b/g,"false").replace(/\bNone\b/g,"null"))}catch{return{}}if(!t||typeof t!=="object")return{};let i=(a)=>(Array.isArray(a)?a:[]).filter((o)=>o&&typeof o.id==="number"&&typeof o.name==="string").map((o)=>({id:o.id,name:o.name,icon:o.icon}));if(Array.isArray(t))return{"":i(t)};let r={};for(let[a,o]of Object.entries(t))r[a]=i(o);return r}class ge extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};roomChips=new Map;roomButtons=new Map;passes=1;zoomPref="auto";zoomRoom;wasRunning=!1;modeButtons=new Map;selected=new Set;busy=!1;startWatch=0;mapSrc="";viewMap="";armedSwitch=0;waterDragging=!1;floorSig="";routineSig="";careSig="";armedRoutine="";armedAt=0;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.entity?.startsWith("vacuum."))throw Error("Select a vacuum entity.");this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}static getStubConfig(e){return{entity:Object.keys(e.states).find((t)=>t.startsWith("vacuum."))||"vacuum.robot"}}get object(){return this.config.entity.split(".")[1]??""}e(e,t=""){return this.data?.states[t?`${e}.${this.object}_${t}`:this.config.entity]}currentMap(){return this.e("select","selected_map")?.state??""}maps(){let e=this.e("select","selected_map")?.attributes.options;return Array.isArray(e)?e.filter((t)=>t&&t!=="unavailable"):[]}viewed(){let e=this.currentMap();return this.viewMap&&this.viewMap!==e?this.viewMap:e}offFloor(){let e=this.currentMap();return!!this.viewMap&&!!e&&this.viewMap!==e}floorLabel(e){return this.config.floors?.[e]??e}camFor(e){let t=this.data?.states[`camera.${this.object}_map`];if(!e||e===this.currentMap())return t;let i=`camera.${this.object}_map_`;return Object.values(this.data?.states??{}).find((r)=>r.entity_id.startsWith(i)&&!r.entity_id.endsWith("_data")&&(r.attributes.map_name===e||r.attributes.friendly_name===e))??t}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.entity)return;let e=n("style");e.textContent=Ze+B;let t=n("article","vacuum light");this.nodes.card=t;let i=n("header"),r=n("div","titles");this.nodes.name=n("h2"),this.nodes.status=n("p","status"),r.append(this.nodes.name,this.nodes.status),this.nodes.battery=n("span","chip");let a=n("img","product");a.alt="",U(a,W("vacuum.webp")),i.append(r,this.nodes.battery,a),this.nodes.care=n("div","care"),this.nodes.care.setAttribute("aria-label","Needs attention"),this.nodes.routines=n("div","routines"),this.nodes.routines.setAttribute("role","group"),this.nodes.routines.setAttribute("aria-label","Routines"),this.nodes.floors=n("div","floors"),this.nodes.floors.setAttribute("role","tablist"),this.nodes.floors.setAttribute("aria-label","Floors");let o=n("div","map"),l=n("img");l.alt="Cleaning map",l.decoding="async",this.nodes.map=l,this.nodes.mapEmpty=n("div","map-empty"),this.nodes.mapEmpty.append(M("mdi:map-outline"),n("span","","Map not available yet")),this.nodes.progress=n("div","progress"),this.nodes.rooms=n("div","pins"),this.nodes.rooms.setAttribute("role","group"),this.nodes.rooms.setAttribute("aria-label","Rooms to clean"),this.nodes.zoom=n("button","zoom"),this.nodes.zoom.type="button",this.nodes.zoom.hidden=!0,this.nodes.zoom.addEventListener("click",(b)=>{b.stopPropagation(),this.zoomPref=this.zoomRoom?"out":"in",this.update()}),o.append(l,this.nodes.rooms,this.nodes.mapEmpty,this.nodes.progress,this.nodes.zoom),this.nodes.mapBox=o,l.addEventListener("load",()=>this.layoutMap()),o.addEventListener("click",(b)=>{if(b.target.closest(".pin"))return;this.pickAt(b)}),this.resize=new ResizeObserver(()=>this.layoutMap()),this.resize.observe(o);let s=n("div","rooms-head");this.nodes.roomsHint=n("span","hint"),this.nodes.clear=n("button","clear","Clear"),this.nodes.clear.type="button",this.nodes.clear.addEventListener("click",()=>{this.selected.clear(),this.update()}),this.nodes.passes=n("button","passes"),this.nodes.passes.type="button",this.nodes.passes.addEventListener("click",()=>{this.passes=this.passes>=3?1:this.passes+1,this.update()});let c=n("div","rooms-actions");c.append(this.nodes.passes,this.nodes.clear),s.append(this.nodes.roomsHint,c),this.nodes.roomList=n("div","room-list"),this.nodes.roomList.setAttribute("role","group"),this.nodes.roomList.setAttribute("aria-label","Rooms to clean");let d=n("div","modes");d.setAttribute("role","radiogroup"),d.setAttribute("aria-label","Cleaning mode");for(let b of tt){let v=n("button","mode");v.type="button",v.setAttribute("role","radio"),v.append(M(b.glyph),n("span","",b.label)),v.addEventListener("click",()=>void this.setMode(b.value)),d.append(v),this.modeButtons.set(b.value,v)}this.nodes.modes=d;let p=n("div","settings");for(let b of et){let v=n("button","setting");v.type="button";let f=n("span","setting-top");f.append(M(b.glyph),n("span","setting-label",b.label));let x=n("span","bars");x.setAttribute("aria-hidden","true"),v.append(f,n("span","setting-value"),x),v.addEventListener("click",()=>void this.stepSetting(b.key)),p.append(v),this.settingButtons.set(b.key,v)}this.nodes.settings=p;let g=n("div","water"),u=n("div","water-top");this.nodes.waterValue=n("span","water-value"),u.append(M("mdi:water-outline"),n("span","","Mop water"),this.nodes.waterValue);let h=n("input");h.type="range",h.min="1",h.max="32",h.step="1",h.setAttribute("aria-label","Mop water level"),h.addEventListener("input",()=>{this.waterDragging=!0,te(h),this.nodes.waterValue.textContent=`${h.value} of ${h.max}`}),h.addEventListener("change",()=>{this.waterDragging=!1,this.call("number","set_value",{entity_id:`number.${this.object}_wetness_level`,value:Number(h.value)})}),this.nodes.waterRange=h,this.nodes.waterHint=n("span","water-hint","Mop water: choose Mop, Both or Then mop to set it"),g.append(u,h,this.nodes.waterHint),this.nodes.water=g;let m=n("div","actions");this.nodes.primary=n("button","primary"),this.nodes.primary.type="button",this.nodes.primary.addEventListener("click",()=>void this.primary()),this.nodes.dock=n("button","secondary"),this.nodes.dock.type="button",this.nodes.dock.append(M("mdi:home-import-outline"),n("span","","Dock")),this.nodes.dock.addEventListener("click",()=>void this.call("vacuum","return_to_base",{entity_id:this.config.entity})),m.append(this.nodes.primary,this.nodes.dock),this.nodes.error=n("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(i,this.nodes.care,this.nodes.floors,this.nodes.routines,o,s,this.nodes.roomList,d,p,g,m,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,i){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{if(await this.data.callService(e,t,i),e==="dreame_vacuum")this.selected.clear();if(t==="vacuum_clean_segment"||e==="vacuum"&&t==="start"||e==="script")this.startWatch=Date.now(),setTimeout(()=>this.update(),46000)}catch(r){let a=`The vacuum didn't respond: ${r?.message||"try again"}`;this.setError(a),X(this,a)}finally{this.busy=!1,this.update()}}primary(){let e=this.e("vacuum")?.state;if(this.offFloor()&&e!=="cleaning"&&e!=="paused"){if(Date.now()-this.armedSwitch>4000){this.armedSwitch=Date.now(),this.update(),setTimeout(()=>this.update(),4100);return}this.armedSwitch=0;let t=this.viewMap;return this.call("select","select_option",{entity_id:`select.${this.object}_selected_map`,option:t}).then(()=>{this.viewMap="",this.mapSrc="",this.update()})}if(e==="cleaning")return this.call("vacuum","pause",{entity_id:this.config.entity});if(e==="paused")return this.call("vacuum","start",{entity_id:this.config.entity});if(this.selected.size)return this.call("dreame_vacuum","vacuum_clean_segment",{entity_id:this.config.entity,segments:[...this.selected],repeats:this.passes});return this.call("vacuum","start",{entity_id:this.config.entity})}settingButtons=new Map;stepSetting(e){let t=this.e("select",e),i=(t?.attributes.options??[]).filter((a)=>a!=="unavailable");if(!t||!i.length)return;let r=i[(i.indexOf(t.state)+1)%i.length];return this.call("select","select_option",{entity_id:`select.${this.object}_${e}`,option:r})}setMode(e){return this.call("select","select_option",{entity_id:`select.${this.object}_cleaning_mode`,option:e})}setError(e){if(!this.nodes.error)return;this.nodes.error.textContent=e,this.nodes.error.hidden=!e}resize;mapRooms=[];calib;readMapRooms(e){let t=this.camFor(this.viewed()),i=t?.attributes.rooms;this.calib=Et(t?.attributes.calibration_points);let r=new Map(e.map((a)=>[a.id,a]));this.mapRooms=i?Object.values(i).filter((a)=>Number.isFinite(a.x)).map((a)=>({id:a.room_id,name:r.get(a.room_id)?.name??a.name??`Room ${a.room_id}`,icon:r.get(a.room_id)?.icon??a.icon??"mdi:floor-plan",x:a.x,y:a.y,x0:Math.min(a.x0,a.x1),x1:Math.max(a.x0,a.x1),y0:Math.min(a.y0,a.y1),y1:Math.max(a.y0,a.y1)})):[]}layoutMap(){let e=this.nodes.mapBox,t=this.nodes.map;if(!e||!t.naturalWidth)return;let{clientWidth:i,clientHeight:r}=e,a=0,o=0,{naturalWidth:l,naturalHeight:s}=t,c=(h,m)=>{let b=h.flatMap((y)=>[this.calib.toImage(y.x0,y.y0),this.calib.toImage(y.x1,y.y1)]),v=b.map((y)=>y.x),f=b.map((y)=>y.y),x=Math.max(0,Math.min(...v)-m),w=Math.max(0,Math.min(...f)-m);return{x,y:w,w:Math.min(t.naturalWidth,Math.max(...v)+m)-x,h:Math.min(t.naturalHeight,Math.max(...f)+m)-w}},d=1/0;if(this.calib&&this.mapRooms.length){let h=c(this.mapRooms,18);if({x:a,y:o,w:l,h:s}=h,this.zoomRoom){let m=this.zoomRoom,b=this.calib.toImage(m.x0,m.y0),v=this.calib.toImage(m.x1,m.y1),f=Math.max(14,0.18*Math.max(Math.abs(v.x-b.x),Math.abs(v.y-b.y)));({x:a,y:o,w:l,h:s}=c([m],f)),d=4*Math.min(i/h.w,r/h.h)}}let p=Math.min(i/l,r/s,d),g=(i-l*p)/2-a*p,u=(r-s*p)/2-o*p;Object.assign(t.style,{width:`${t.naturalWidth*p}px`,height:`${t.naturalHeight*p}px`,left:`${g}px`,top:`${u}px`}),this.mapScale={k:p,ox:g,oy:u};for(let h of this.mapRooms){let m=this.roomChips.get(h.id);if(!m||!this.calib)continue;let b=this.calib.toImage(h.x,h.y);m.style.left=`${g+b.x*p}px`,m.style.top=`${u+b.y*p}px`}}mapScale;pickAt(e){if(!this.calib||!this.mapScale||this.nodes.card.classList.contains("locked"))return;let t=this.nodes.mapBox.getBoundingClientRect(),i=(e.clientX-t.left-this.mapScale.ox)/this.mapScale.k,r=(e.clientY-t.top-this.mapScale.oy)/this.mapScale.k,a=this.calib.toVacuum(i,r),o=this.mapRooms.filter((l)=>a.x>=l.x0&&a.x<=l.x1&&a.y>=l.y0&&a.y<=l.y1).sort((l,s)=>(l.x1-l.x0)*(l.y1-l.y0)-(s.x1-s.x0)*(s.y1-s.y0))[0];if(!o)return;this.toggleRoom(o.id)}toggleRoom(e){if(this.selected.has(e))this.selected.delete(e);else this.selected.add(e);this.update()}renderRooms(e,t,i){this.readMapRooms(e);let r=this.mapRooms.length&&this.calib?this.mapRooms:[],a=new Set(r.map((h)=>h.id));for(let[h,m]of this.roomChips)if(!a.has(h))m.remove(),this.roomChips.delete(h);for(let h of[...this.selected])if(!e.some((m)=>m.id===h))this.selected.delete(h);for(let h of r){let m=this.roomChips.get(h.id);if(!m){m=n("button","pin"),m.type="button";let v=n("span","pin-dot");v.innerHTML='<svg viewBox="3 3 18 18" aria-hidden="true"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" fill="currentColor"/></svg>',m.append(v,n("span","pin-label",h.name)),m.addEventListener("click",()=>this.toggleRoom(h.id)),this.nodes.rooms.append(m),this.roomChips.set(h.id,m)}let b=this.selected.has(h.id);m.classList.toggle("selected",b),m.classList.toggle("here",!!t&&t===h.name),m.setAttribute("aria-pressed",String(b)),m.setAttribute("aria-label",`${h.name}${b?", selected":""}`),m.disabled=i}let o=!this.offFloor()&&t?this.mapRooms.find((h)=>h.name===t):void 0,l=o&&(this.zoomPref==="in"||this.zoomPref==="auto"&&this.wasRunning)?o:void 0;if(l?.id!==this.zoomRoom?.id)this.zoomRoom=l,this.nodes.mapBox.classList.toggle("zoomed",!!l);let s=this.nodes.zoom;s.hidden=!o,s.replaceChildren(M(this.zoomRoom?"mdi:magnify-minus-outline":"mdi:magnify-plus-outline")),s.setAttribute("aria-label",this.zoomRoom?"Show the whole floor":`Zoom in on ${o?.name??"the room"}`),s.title=s.getAttribute("aria-label")||"";let c=this.camFor(this.viewed()),d=new Set,p=c?.attributes.rooms;if(p&&typeof p==="object"){for(let h of Object.values(p))if(h?.visibility==="Hidden")d.add(Number(h.room_id))}let g=e.filter((h)=>!d.has(h.id)),u=new Set(g.map((h)=>h.id));for(let[h,m]of this.roomButtons)if(!u.has(h))m.remove(),this.roomButtons.delete(h);for(let h of g){let m=this.roomButtons.get(h.id);if(!m)m=n("button","room"),m.type="button",m.textContent=h.name,m.addEventListener("click",()=>this.toggleRoom(h.id)),this.nodes.roomList.append(m),this.roomButtons.set(h.id,m);let b=this.selected.has(h.id);m.classList.toggle("selected",b),m.classList.toggle("here",!!t&&t===h.name),m.setAttribute("aria-pressed",String(b)),m.disabled=i}this.nodes.roomList.hidden=!g.length,this.nodes.passes.hidden=!this.selected.size,this.nodes.passes.textContent=this.passes===1?"1 pass":`${this.passes} passes`,this.nodes.passes.setAttribute("aria-label",`${this.passes} ${this.passes===1?"pass":"passes"}, tap to change`),this.nodes.card.classList.toggle("locked",i),this.layoutMap()}renderCare(){let e=this.nodes.care,t=this.data?Re(this.data.states,this.object,this.config.name||"the vacuum"):[];e.hidden=!t.length;let i=JSON.stringify(t.map((a)=>[a.key,a.text,a.tone]));if(i===this.careSig)return;this.careSig=i;let r=this.config.name||"the vacuum";e.replaceChildren(...t.map((a)=>{let o=n("button",`care-chip tone-${a.tone}`);o.type="button";let l=a.text.replace(`${r}'s `,"").replace(`${r}: `,"").replace(`${r} is `,"");return o.append(M(a.glyph),n("span","",l.charAt(0).toUpperCase()+l.slice(1))),o.addEventListener("click",()=>D(this,a.entity)),o}))}renderRoutines(e){let t=this.nodes.routines,i=this.viewed(),r=(this.config.routines||[]).filter((c)=>!c.floor||!i||c.floor===i);if(t.hidden=!r.length,!r.length)return;let a=this.offFloor(),o=Date.now()-this.armedAt<=4000?this.armedRoutine:"",l=(c)=>!!c.script&&this.data?.states[c.script]?.state==="on",s=JSON.stringify([i,a,o,e,this.busy,P(this.data),r.map((c)=>[c.name,l(c)])]);if(s===this.routineSig)return;this.routineSig=s,t.replaceChildren(...r.map((c)=>{let d=c.script||`${c.floor}:${c.mode}:${c.name}`,p=l(c),g=o===d,u=n("button","routine");u.type="button",u.classList.toggle("armed",g),u.classList.toggle("live",p);let h=n("span","routine-icon");h.append(M(p?"mdi:progress-clock":c.icon||(c.mode?.includes("mop")?"mdi:water-plus":"mdi:broom")));let m=n("span","routine-text");return m.append(n("span","routine-name",c.name),n("span","routine-detail",g?"Tap again to start":p?"Running":a?`Dusty is on ${this.floorLabel(this.currentMap())}`:c.detail||"")),u.append(h,m),u.disabled=p||a||this.busy||!P(this.data)||e&&!p,u.setAttribute("aria-label",g?`Confirm: start ${c.name}`:`Start ${c.name}`),u.addEventListener("click",()=>void this.runRoutine(c,d)),u}))}async runRoutine(e,t){if(this.armedRoutine!==t||Date.now()-this.armedAt>4000){this.armedRoutine=t,this.armedAt=Date.now(),this.routineSig="",this.update(),setTimeout(()=>{this.routineSig="",this.update()},4100);return}if(this.armedRoutine="",this.armedAt=0,e.script){await this.call("script","turn_on",{entity_id:e.script});return}if(e.mode)await this.call("select","select_option",{entity_id:`select.${this.object}_cleaning_mode`,option:e.mode}),await new Promise((i)=>setTimeout(i,1500));await this.call("vacuum","start",{entity_id:this.config.entity})}renderFloors(){let e=this.nodes.floors,t=this.maps();if(e.hidden=t.length<2,t.length<2)return;let i=this.currentMap(),r=this.viewed(),a=t.join("|")+"#"+i+"#"+r+"#"+JSON.stringify(this.config.floors||{});if(a===this.floorSig)return;this.floorSig=a,e.replaceChildren(...t.map((o)=>{let l=n("button","floor");if(l.type="button",l.setAttribute("role","tab"),l.setAttribute("aria-selected",String(o===r)),l.classList.toggle("selected",o===r),o===i){let s=n("span","here-dot");s.title="Dusty is here",l.append(s)}return l.append(n("span","",this.floorLabel(o))),l.addEventListener("click",()=>{this.viewMap=o===this.currentMap()?"":o,this.armedSwitch=0,this.selected.clear(),this.update()}),l}))}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=this.e("vacuum"),i=t?.state??"unavailable";if(this.startWatch){if(["cleaning","returning","paused"].includes(i))this.startWatch=0;else if(Date.now()-this.startWatch>45000)this.startWatch=0,this.setError("Dusty didn't start. The command didn't reach it, which usually means it dropped off Wi-Fi for a moment. Try again.")}let r=Number.parseFloat(this.e("sensor","battery_level")?.state??t?.attributes.battery_level??""),a=this.e("binary_sensor","charging_state")?.state==="on",o=this.e("sensor","current_room")?.state??"",l=i==="cleaning"||i==="returning",s=i==="paused",c=i==="cleaning"||s;if(c!==this.wasRunning)this.wasRunning=c,this.zoomPref="auto";e.name.textContent=this.config.name||"Robot vacuum";let d=i==="cleaning"&&o&&o!=="unknown"?` · ${o}`:"";e.status.textContent=($t[i]??q(i))+d,e.battery.textContent=Number.isFinite(r)?`${Math.round(r)}%${a?" ⚡":""}`:"",e.battery.hidden=!Number.isFinite(r),this.renderFloors(),this.renderCare(),this.renderRoutines(l||s);let p=this.camFor(this.viewed()),g=p?.attributes.entity_picture??"",u=!g?"":g.startsWith("data:")?g:`${g}${g.includes("?")?"&":"?"}t=${encodeURIComponent(p.state)}`;if(u!==this.mapSrc)this.mapSrc=u,e.map.src=u||"";e.map.hidden=!u,e.mapEmpty.hidden=!!u;let h=this.e("sensor","cleaned_area")?.state,m=this.e("sensor","cleaning_time")?.state,b=l||s?[h&&h!=="unknown"?`${h} m²`:"",m&&m!=="unknown"?`${m} min`:""].filter(Boolean):[];e.progress.textContent=b.join(" · "),e.progress.hidden=!b.length;let v=Tt(t?.attributes.rooms),f=this.viewed(),x=v[f]??v[""]??Object.values(v)[0]??[],w=this.offFloor();if(w)this.selected.clear();this.renderRooms(x,w?"":o,l||this.busy||w);let y=x.filter((N)=>this.selected.has(N.id)).map((N)=>N.name);e.roomsHint.textContent=w?`${x.map((N)=>N.name).join(" · ")||this.floorLabel(f)}. Dusty is on ${this.floorLabel(this.currentMap())}.`:y.length?y.join(", "):this.mapRooms.length?"Tap rooms to clean just those":"",e.clear.hidden=!y.length;let k=this.e("select","cleaning_mode")?.state??"",S=this.e("select","cleaning_mode")?.attributes.options??tt.map((N)=>N.value);for(let[N,C]of this.modeButtons)C.hidden=!S.includes(N),C.classList.toggle("selected",k===N),C.setAttribute("aria-checked",String(k===N)),C.disabled=l||this.busy||!P(this.data);let E=k!=="mopping",_=k!=="sweeping";for(let N of et){let C=this.settingButtons.get(N.key),R=this.e("select",N.key),F=(R?.attributes.options??[]).filter(($e)=>$e!=="unavailable"),I=F.indexOf(R?.state??""),Q=N.key==="suction_level"?E:N.key==="mop_pad_humidity"||N.key==="mop_wash_level"?_:!0,Y=N.key==="mop_pad_humidity"&&!!this.e("number","wetness_level");C.hidden=!R||!F.length||!Q||Y;let V=I>=0?N.names[F[I]]??F[I].replace(/_/g," "):"–";C.querySelector(".setting-value").textContent=V;let oe=C.querySelector(".bars");if(oe.childElementCount!==F.length)oe.replaceChildren(...F.map(()=>n("i")));[...oe.children].forEach(($e,bt)=>$e.classList.toggle("on",bt<=I));let ne=F.length?F[(I+1)%F.length]:"";C.setAttribute("aria-label",`${N.label}: ${V}. Change to ${N.names[ne]??ne.replace(/_/g," ")}`),C.disabled=this.busy||!P(this.data)||R?.state==="unavailable"}e.settings.hidden=[...this.settingButtons.values()].every((N)=>N.hidden);let L=this.e("number","wetness_level");if(e.water.hidden=!L,L){let N=L.state!=="unavailable"&&L.state!=="unknown",C=e.waterRange;if(C.min=String(L.attributes.min??1),C.max=String(L.attributes.max??32),!this.waterDragging)C.value=N?L.state:C.min;if(C.disabled=!N||this.busy||l||!P(this.data),te(C),!this.waterDragging)e.waterValue.textContent=N?`${Math.round(Number(C.value))} of ${C.max}`:"";e.waterHint.hidden=N,e.water.classList.toggle("off",!N),C.hidden=!N,e.water.querySelector(".water-top").hidden=!N}let A=e.primary,z=this.offFloor()&&!l&&!s,T=z&&Date.now()-this.armedSwitch<=4000,H=i==="cleaning"?"Pause":s?"Resume":z?T?`Tap again: Dusty is on ${this.floorLabel(this.viewMap)}`:`Switch to ${this.floorLabel(this.viewMap)}`:this.selected.size?`Clean ${this.selected.size} room${this.selected.size>1?"s":""}`:"Clean all",K=i==="cleaning"?"mdi:pause":z?"mdi:swap-vertical":"mdi:play";A.replaceChildren(M(K),n("span","",H)),A.classList.toggle("armed",T),A.disabled=this.busy||!P(this.data)||i==="unavailable"||i==="returning",e.dock.disabled=this.busy||!P(this.data)||i==="docked"||i==="returning";let j=this.e("sensor","error")?.state;if(!this.busy&&j&&!/^no.?error$/i.test(j)&&j!=="unknown"&&j!=="unavailable")this.setError(q(j));else if(!this.busy&&e.error.textContent&&!e.error.textContent.startsWith("The vacuum didn't"))this.setError("")}}function Et(e){if(!Array.isArray(e)||e.length<3)return;let[t,i,r]=e,a=i.vacuum.x-t.vacuum.x,o=r.vacuum.y-t.vacuum.y;if(!a||!o)return;let l=(i.map.x-t.map.x)/a,s=(i.map.y-t.map.y)/a,c=(r.map.x-t.map.x)/o,d=(r.map.y-t.map.y)/o,p=l*d-c*s;return{toImage:(g,u)=>({x:t.map.x+l*(g-t.vacuum.x)+c*(u-t.vacuum.y),y:t.map.y+s*(g-t.vacuum.x)+d*(u-t.vacuum.y)}),toVacuum:(g,u)=>{let h=g-t.map.x,m=u-t.map.y;return{x:t.vacuum.x+(d*h-c*m)/p,y:t.vacuum.y+(-s*h+l*m)/p}}}}var it=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
}
:host([hidden]) { display: none !important; }
* { box-sizing: border-box; }
button { font: inherit; cursor: pointer; color: inherit; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }

.school {
  height: 100%;
  display: grid;
  align-content: start;
  gap: 14px;
  padding: 22px;
  color: var(--fg);
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 28px;
  min-width: 0;
}
header { display: flex; align-items: flex-start; gap: 12px; }
.titles { flex: 1; min-width: 0; display: grid; gap: 2px; }
.kicker { font-size: 12px; font-weight: 650; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.sub { margin: 2px 0 0; font-size: 14px; font-weight: 600; color: var(--fg); font-variant-numeric: tabular-nums; }
.sub:empty { display: none; }
.badge {
  -webkit-appearance: none; appearance: none; border: 0; flex: none;
  width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center;
  color: #fff; background: #5e5ce6; box-shadow: inset 0 1px 0 rgba(255,255,255,.4), 0 8px 18px -8px #5e5ce6;
}
.badge ha-icon { --mdc-icon-size: 24px; }
.forecast { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; font-size: 14px; color: var(--muted); }
.forecast[hidden] { display: none; }
.w-text { color: var(--fg); font-weight: 600; }
.w-temps { font-variant-numeric: tabular-nums; }
.tips, .bed { display: flex; flex-wrap: wrap; gap: 6px; }
.bed[hidden] { display: none; }
.tip, .bedtime {
  display: inline-flex; align-items: center; gap: 6px; padding: 7px 12px 7px 9px; border-radius: 999px;
  font-size: 13px; font-weight: 650; background: var(--well);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--tone, transparent) 40%, transparent);
}
.tip ha-icon { color: var(--tone); }
.tone-red { --tone: #ff453a; } .tone-amber { --tone: #ff9f0a; } .tone-blue { --tone: #0a84ff; } .tone-green { --tone: #30d158; }
.bedtime { --tone: #5e5ce6; }
.bedtime ha-icon { color: var(--tone); }
.bedtime.past { opacity: .5; }

/* Wide: one slim banner across the dashboard. */
@container (min-width: 760px) {
  .school { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 22px; padding: 16px 22px; }
  header { flex: 0 0 auto; flex-direction: row-reverse; align-items: center; gap: 14px; }
  .forecast { flex: 0 1 auto; }
  .tips, .bed { flex: 0 1 auto; }
}
`;var Le=(e)=>{let t=/^(\d{1,2}):(\d{2})/.exec(e||"");return t?Number(t[1])*60+Number(t[2]):void 0};class ue extends HTMLElement{root=this.attachShadow({mode:"open"});config={today:"",tomorrow:""};data;nodes={};sig="";timer;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.today||!e.tomorrow)throw Error("Set today and tomorrow (school-day binary sensors).");this.config={...e},this.nodes={},this.sig="",this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){if(this.build(),this.update(),!this.timer)this.timer=setInterval(()=>this.update(),30000)}disconnectedCallback(){if(this.timer)clearInterval(this.timer);this.timer=void 0}getCardSize(){return 3}getGridOptions(){return{columns:12,rows:3,min_columns:6,min_rows:2}}get mode(){let e=(a)=>this.data?.states[a]?.state,t=new Date,i=t.getHours()*60+t.getMinutes(),r=Le(this.config.ready_by)??480;if(e(this.config.today)==="on"&&i>=240&&i<=r+60)return"today";if(e(this.config.tomorrow)==="on"&&i>=(this.config.evening_from??12)*60)return"tomorrow";return""}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card)return;let e=n("style");e.textContent=it+B;let t=n("article","school light");this.nodes.card=t;let i=n("header"),r=n("div","titles");this.nodes.kicker=n("span","kicker"),this.nodes.title=n("h2"),this.nodes.sub=n("p","sub"),r.append(this.nodes.kicker,this.nodes.title,this.nodes.sub),this.nodes.badge=n("button","badge"),this.nodes.badge.type="button",this.nodes.badge.addEventListener("click",()=>D(this,this.mode==="today"?this.config.today:this.config.tomorrow)),i.append(r,this.nodes.badge),this.nodes.weather=n("div","forecast"),this.nodes.tips=n("div","tips"),this.nodes.bed=n("div","bed"),t.append(i,this.nodes.weather,this.nodes.tips,this.nodes.bed),this.root.replaceChildren(e,t),this.applyAppearance()}day(e){let t=this.config.forecast,i=(o)=>t?this.data?.states[`${t}${o}_${e}`]:void 0,r=(o)=>{let l=Number.parseFloat(i(o)?.state??"");return Number.isFinite(l)?l:void 0},a=i("short_text")?.state;return{max:r("temp_max"),min:r("temp_min"),rain:r("rain_chance"),uv:r("uv_max_index"),text:a&&a!=="unknown"&&a!=="unavailable"?a.replace(/\.$/,""):""}}tips(e){let t=[];if(e.uv!==void 0&&e.uv>=3)t.push({glyph:"mdi:hat-fedora",tone:e.uv>=8?"red":"amber",text:`Hat and sunscreen · UV ${Math.round(e.uv)}${e.uv>=11?" extreme":e.uv>=8?" very high":""}`});if(e.rain!==void 0&&e.rain>=40)t.push({glyph:"mdi:umbrella-outline",tone:"blue",text:`Raincoat · ${Math.round(e.rain)}% rain`});else if(e.rain!==void 0&&e.rain>=20)t.push({glyph:"mdi:weather-partly-rainy",tone:"blue",text:`Maybe a raincoat · ${Math.round(e.rain)}%`});if(e.min!==void 0&&e.min<=9||e.max!==void 0&&e.max<=16)t.push({glyph:"mdi:tshirt-crew-outline",tone:"blue",text:`Jumper · ${e.min!==void 0&&e.min<=9?`${Math.round(e.min)}° start`:`top of ${Math.round(e.max)}°`}`});if(e.max!==void 0&&e.max>=32)t.push({glyph:"mdi:cup-water",tone:"amber",text:`Extra water · ${Math.round(e.max)}°`});return t}update(){if(!this.nodes.card)return;let e=this.data?this.mode:"";if(this.toggleAttribute("hidden",!e),!e){this.sig="";return}let t=new Date,i=t.getHours()*60+t.getMinutes(),r=this.data?.locale?.language||void 0,a=this.day(e==="today"?0:1),o=this.tips(a),l=Le(this.config.ready_by),s="";if(e==="today"&&l!==void 0){let u=l-i,h=this.config.ready_by.replace(/^0/,"");s=u>0?`Out the door by ${h} · ${u>=60?`${Math.floor(u/60)} h ${u%60} min`:`${u} min`}`:`${h} has passed`}else if(e==="tomorrow"){let u=new Date(t.getTime()+86400000);s=new Intl.DateTimeFormat(r,{weekday:"long",day:"numeric",month:"long"}).format(u)}let c=e==="tomorrow"&&i>=960?this.config.bedtimes||[]:[],d=JSON.stringify([e,s,a,o,c,i>=0?c.map((u)=>(Le(u.time)??0)<=i):[]]);if(d===this.sig)return;this.sig=d;let p=this.nodes;p.kicker.textContent=e==="today"?"This morning":"Tomorrow",p.title.textContent=e==="today"?"School today":"School tomorrow",p.sub.textContent=s,p.badge.replaceChildren(M("mdi:school-outline")),p.badge.setAttribute("aria-label","School day details");let g=[a.max!==void 0?`${Math.round(a.max)}°`:"",a.min!==void 0?`${Math.round(a.min)}°`:""].filter(Boolean).join(" / ");if(p.weather.replaceChildren(),a.text||g){if(p.weather.append(n("span","w-text",a.text||""),n("span","w-temps",g)),a.rain!==void 0)p.weather.append(n("span","w-rain",`${Math.round(a.rain)}% rain`))}p.weather.hidden=!p.weather.childElementCount,p.tips.replaceChildren(...(o.length?o:[{glyph:"mdi:check-circle-outline",tone:"green",text:"Nothing extra to pack"}]).map((u)=>{let h=n("span",`tip tone-${u.tone}`);return h.append(M(u.glyph),n("span","",u.text)),h})),p.bed.replaceChildren(...c.map((u)=>{let h=(Le(u.time)??0)<=i,m=n("span",`bedtime${h?" past":""}`),[b,v]=u.time.split(":").map(Number);return m.append(M("mdi:bed-outline"),n("span","",`${u.name} ${(b+11)%12+1}:${String(v).padStart(2,"0")}`)),m})),p.bed.hidden=!c.length}}var nt=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
button { font: inherit; cursor: pointer; color: inherit; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 20px; }

.screentime {
  height: 100%;
  display: grid;
  align-content: start;
  gap: 14px;
  padding: 22px;
  color: var(--fg);
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 28px;
  min-width: 0;
}
header { display: flex; align-items: flex-end; gap: 12px; }
.titles { flex: 1; min-width: 0; display: grid; gap: 2px; }
.kicker { font-size: 12px; font-weight: 650; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.total { font-size: 24px; font-weight: 650; letter-spacing: -.02em; font-variant-numeric: tabular-nums; white-space: nowrap; }

.rows { display: grid; gap: 8px; }
.row {
  -webkit-appearance: none; appearance: none; border: 0; text-align: left;
  display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 12px;
  min-height: 56px; padding: 10px 14px 10px 10px; border-radius: 18px;
  background: var(--well);
}
.bubble {
  width: 36px; height: 36px; border-radius: 12px; display: grid; place-items: center; flex: none;
  color: #fff; background: var(--tone);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.35), 0 6px 14px -8px var(--tone);
}
.text { display: grid; gap: 2px; min-width: 0; }
.name { font-size: 15px; font-weight: 650; }
.detail { font-size: 12.5px; line-height: 1.35; color: var(--muted); overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.detail[hidden] { display: none; }
.value { font-size: 16px; font-weight: 650; font-variant-numeric: tabular-nums; white-space: nowrap; }
.row.zero .value { color: var(--muted); font-weight: 600; }
.row.zero .bubble { opacity: .55; }
.row.live .detail { color: var(--fg); font-weight: 600; }
.row.live .detail::before {
  content: ""; display: inline-block; width: 7px; height: 7px; margin-right: 6px; border-radius: 50%;
  background: #30d158; box-shadow: 0 0 0 3px color-mix(in srgb, #30d158 25%, transparent);
  vertical-align: 1px;
}
@media (prefers-reduced-motion: no-preference) {
  .row.live .bubble { animation: glow 2.4s ease-in-out infinite; }
  @keyframes glow { 50% { box-shadow: inset 0 1px 0 rgba(255,255,255,.35), 0 0 0 5px color-mix(in srgb, var(--tone) 22%, transparent); } }
}
:host([lite]) .row.live .bubble { animation: none; }

/* Today / This week */
.tabs { display: flex; gap: 6px; background: var(--well); border-radius: 14px; padding: 4px; }
.tab {
  -webkit-appearance: none; appearance: none; border: 0; background: none; color: var(--muted);
  flex: 1; min-width: 0; min-height: 36px; padding: 8px 10px; border-radius: 10px;
  font-size: 13px; font-weight: 650; white-space: nowrap;
}
.tab.selected { background: var(--raised); color: var(--fg); box-shadow: inset 0 1px 0 var(--rim-soft), 0 4px 12px -6px var(--drop); }

/* Week chart: one stacked bar per day. */
.chart { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px; align-items: end; height: 150px; padding: 4px 2px 0; }
.chart[hidden] { display: none; }
.chart-loading { grid-column: 1 / -1; align-self: center; justify-self: center; font-size: 13px; color: var(--muted); }
.col { display: grid; grid-template-rows: 16px 1fr 18px; gap: 4px; height: 100%; min-width: 0; text-align: center; }
.col-value { font-size: 11px; font-weight: 650; color: var(--muted); white-space: nowrap; font-variant-numeric: tabular-nums; }
.bar {
  display: flex; flex-direction: column-reverse; justify-content: flex-start; gap: 2px;
  min-height: 0; height: 100%; border-radius: 8px; background: var(--well); overflow: hidden;
}
.seg { display: block; width: 100%; min-height: 3px; border-radius: 4px; }
.col-day { font-size: 11.5px; font-weight: 600; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.col.today .col-day, .col.today .col-value { color: var(--fg); }
.col.today .bar { box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--fg) 22%, transparent); }
.note { margin: -4px 0 0; font-size: 12px; color: var(--muted); }
.note[hidden] { display: none; }
`;var at=new Set(["","unknown","unavailable","none","None","off","idle"]),rt=86400000;function ee(e){let t=Math.max(0,Math.round(e));return t>=60?`${Math.floor(t/60)} h${t%60?` ${t%60} min`:""}`:`${t} min`}function Nt(e){let t=Math.max(0,Math.round(e));return t>=60?`${Math.floor(t/60)}h${t%60?` ${t%60}m`:""}`:`${t}m`}var me=(e)=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`,fe=(e=new Date)=>{let t=new Date(e);return t.setHours(0,0,0,0),t};function Ht(e){let t=Number.parseFloat(e?.state??"");if(!Number.isFinite(t))return;let i=String(e?.attributes?.unit_of_measurement??"min");return i==="h"?t*60:i==="s"?t/60:i==="d"?t*1440:t}class be extends HTMLElement{root=this.attachShadow({mode:"open"});config={items:[]};data;nodes={};rows=[];tabs=[];titles=new Map;loading=new Set;week;weekLoading=!1;view="today";sig="";timer;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e?.items?.length)throw Error("Add at least one item (name and entity).");this.config={...e,items:[...e.items]};try{if(sessionStorage.getItem("flatwhite-screentime-view")==="week")this.view="week"}catch{}this.nodes={},this.rows=[],this.sig="",this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){if(this.build(),this.update(),!this.timer)this.timer=setInterval(()=>this.update(),60000)}disconnectedCallback(){if(this.timer)clearInterval(this.timer);this.timer=void 0}getCardSize(){return 4}getGridOptions(){return{columns:6,rows:4,min_columns:4,min_rows:3}}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card)return;let e=n("style");e.textContent=nt+B;let t=n("article","screentime light");this.nodes.card=t;let i=n("header"),r=n("div","titles");this.nodes.kicker=n("span","kicker"),r.append(this.nodes.kicker,n("h2","",this.config.title||"Screen time")),this.nodes.total=n("span","total"),i.append(r,this.nodes.total);let a=n("div","tabs");a.setAttribute("role","group"),a.setAttribute("aria-label","Period"),this.tabs=["today","week"].map((l)=>{let s=n("button","tab",l==="today"?"Today":"This week");return s.type="button",s.addEventListener("click",()=>{this.view=l;try{sessionStorage.setItem("flatwhite-screentime-view",l)}catch{}this.sig="",this.update()}),a.append(s),s}),this.nodes.chart=n("div","chart"),this.nodes.chart.setAttribute("role","img"),this.nodes.note=n("p","note");let o=n("div","rows");this.rows=this.config.items.map((l)=>{let s=n("button","row");s.type="button",s.style.setProperty("--tone",l.color||"#5e5ce6"),s.addEventListener("click",()=>D(this,l.entity));let c=n("span","bubble");c.append(M(l.icon||"mdi:television-play"));let d=n("span","text"),p=n("span","detail");d.append(n("span","name",l.name),p);let g=n("span","value");return s.append(c,d,g),o.append(s),{cfg:l,row:s,value:g,detail:p}}),t.append(i,a,this.nodes.chart,this.nodes.note,o),this.root.replaceChildren(e,t),this.applyAppearance()}loadTitles(e){let t=this.data?.callWS;if(!t||this.loading.has(e))return;let i=this.data?.states[e],r=`${i?.state}|${i?.last_changed}`,a=this.titles.get(e),o=fe();if(a&&a.key===r&&Date.now()-a.at<120000&&a.at>=o.getTime())return;this.loading.add(e),t({type:"history/history_during_period",start_time:o.toISOString(),entity_ids:[e],minimal_response:!0,no_attributes:!0}).then((l)=>{let s=l?.[e]||[],c=new Map,d=Date.now()/1000;s.forEach((g,u)=>{let h=Math.max(g.lc??g.lu??d,o.getTime()/1000),m=s[u+1],b=m?m.lc??m.lu??d:d;if(at.has(String(g.s)))return;c.set(g.s,(c.get(g.s)||0)+Math.max(0,b-h)/60)});let p=[...c.entries()].filter(([,g])=>g>=1).sort((g,u)=>u[1]-g[1]);this.titles.set(e,{list:p,at:Date.now(),key:r})}).catch(()=>this.titles.set(e,{list:[],at:Date.now(),key:r})).finally(()=>{this.loading.delete(e),this.sig="",this.update()})}loadWeek(){let e=this.data?.callWS;if(!e||this.weekLoading)return;let t=fe();if(this.week&&Date.now()-this.week.at<600000&&this.week.days[6]?.date.getTime()===t.getTime())return;this.weekLoading=!0;let i=new Date(t.getTime()-6*rt+3600000);i.setHours(0,0,0,0);let r=this.config.items.map((s)=>s.entity),a=e({type:"recorder/statistics_during_period",start_time:i.toISOString(),end_time:new Date().toISOString(),statistic_ids:r,period:"day",types:["change"],units:{duration:"min"}}).catch(()=>({})),o=[...new Set(this.config.items.map((s)=>s.log).filter(Boolean))],l=Promise.all(o.map((s)=>e({type:"todo/item/list",entity_id:s}).then((c)=>[s,c?.items||[]]).catch(()=>[s,[]])));Promise.all([a,l]).then(([s,c])=>{let d=[];for(let h=0;h<7;h++){let m=new Date(i);m.setDate(i.getDate()+h),d.push({date:fe(m),values:r.map(()=>0)})}let p=new Map(d.map((h,m)=>[me(h.date),m])),g;r.forEach((h,m)=>{for(let b of s[h]||[]){let v=new Date(typeof b.start==="number"?b.start:Date.parse(b.start)),f=p.get(me(v));if(f===void 0)continue;let x=Number(b.change);if(Number.isFinite(x))d[f].values[m]=Math.max(0,x);if(!g||v<g)g=fe(v)}});let u=new Map;this.config.items.forEach((h,m)=>{if(!h.log)return;let b=c.find(([f])=>f===h.log)?.[1]||[],v=new Map;for(let f of b)try{let x=JSON.parse(f.description||"");if(x?.kind!=="game"||!x.title)continue;if(!(Date.parse(x.start)>=i.getTime()))continue;v.set(x.title,(v.get(x.title)||0)+Number(x.minutes||0))}catch{}u.set(m,[...v.entries()].filter(([,f])=>f>=1).sort((f,x)=>x[1]-f[1]))}),this.week={days:d,titles:u,first:g,at:Date.now()}}).finally(()=>{this.weekLoading=!1,this.sig="",this.update()})}update(){if(!this.nodes.card||!this.data)return;let e=this.view==="week",t=this.rows.map((c)=>Ht(this.data.states[c.cfg.entity]));for(let c of this.rows)if(c.cfg.games)this.loadTitles(c.cfg.games);if(e)this.loadWeek();let i=this.week?.days.map((c,d,p)=>d===p.length-1?{...c,values:t.map((g,u)=>g??c.values[u])}:c),r=[e],a=0;for(let[c,d]of this.rows.entries()){let p,g="",u=!1;if(!e){if(p=t[c],d.cfg.games){let h=this.data.states[d.cfg.games]?.state??"";u=!at.has(h);let m=this.titles.get(d.cfg.games)?.list||[];if(u){let b=m.find(([f])=>f===h),v=m.filter(([f])=>f!==h).slice(0,2).map(([f,x])=>`${f} ${ee(x)}`);g=[`Playing ${h}${b?` ${ee(b[1])}`:""}`,...v].join(" · ")}else{let b=m.slice(0,3).map(([v,f])=>`${v} ${ee(f)}`);if(m.length>3)b.push(`+${m.length-3} more`);g=b.length?b.join(" · "):"Nothing played yet"}}}else if(i){p=i.reduce((m,b)=>m+b.values[c],0);let h=this.week?.titles.get(c)||[];if(h.length)g=h.slice(0,3).map(([m,b])=>`${m} ${ee(b)}`).join(" · ")+(h.length>3?` · +${h.length-3} more`:"");else if(p>=1)g=`About ${ee(p/Ft(i,this.week?.first))} a day`}if(p!==void 0)a+=p;r.push([p===void 0?null:Math.round(p),g,u]),d.value.textContent=p===void 0?e?"":"–":ee(p),d.detail.textContent=g,d.detail.hidden=!g,d.row.classList.toggle("live",u),d.row.classList.toggle("zero",!p),d.row.setAttribute("aria-label",`${d.cfg.name}: ${p===void 0?"unavailable":ee(p)} ${e?"this week":"today"}${g?`. ${g}`:""}`)}r.push(i?.map((c)=>c.values.map(Math.round)),this.week?.first?.getTime());let o=JSON.stringify([Math.round(a),r]);if(o===this.sig)return;if(this.sig=o,this.nodes.kicker.textContent=e?"Last 7 days":"Today",this.nodes.total.textContent=e&&!i?"":ee(a),this.tabs.forEach((c,d)=>{let p=d===1===e;c.classList.toggle("selected",p),c.setAttribute("aria-pressed",String(p))}),this.nodes.chart.hidden=!e,this.nodes.note.hidden=!0,!e)return;if(!i){this.nodes.chart.replaceChildren(n("span","chart-loading","Loading…"));return}this.renderChart(i);let l=this.week?.first,s=fe();if(!l||l.getTime()>i[0].date.getTime()){let c=l&&l<s?l:s;this.nodes.note.textContent=`Tracking started ${new Intl.DateTimeFormat(this.data.locale?.language||void 0,{weekday:"long",day:"numeric",month:"short"}).format(c)}. Earlier days fill in as they're recorded.`,this.nodes.note.hidden=!1}}renderChart(e){let t=e.map((s)=>s.values.reduce((c,d)=>c+d,0)),i=Math.max(30,...t),r=this.data?.locale?.language||void 0,a=new Intl.DateTimeFormat(r,{weekday:"short"}),o=me(new Date),l=e.map((s,c)=>{let d=n("div",`col${me(s.date)===o?" today":""}`),p=n("div","bar");return s.values.forEach((g,u)=>{if(g<0.5)return;let h=n("span","seg");h.style.height=`${g/i*100}%`,h.style.background=this.config.items[u].color||"#5e5ce6",p.append(h)}),d.append(n("span","col-value",t[c]>=1?Nt(t[c]):""),p,n("span","col-day",me(s.date)===o?"Today":a.format(s.date))),d});this.nodes.chart.replaceChildren(...l),this.nodes.chart.setAttribute("aria-label",`Screen time over the last 7 days: ${e.map((s,c)=>`${a.format(s.date)} ${ee(t[c])}`).join(", ")}`)}}function Ft(e,t){let i=t?Math.max(t.getTime(),e[0].date.getTime()):e[e.length-1].date.getTime();return Math.max(1,Math.round((e[e.length-1].date.getTime()-i)/rt)+1)}var st=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
button, select { font: inherit; cursor: pointer; }
button:disabled, select:disabled, input:disabled { cursor: default; opacity: .45; }
button:focus-visible, select:focus-visible, input:focus-visible, a:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }

.tv.dark {
  --fg: #f3f6fc; --muted: #b0bdd0; --panel: #263951a8; --raised: #3c4c63b3; --well: #ffffff10;
  --border: #ffffff15; --active: #d8b674; --active-fg: #302717; --focus: #b7d3ff; --warn: #ffb5a3;
}

.tv {
  height: 100%;
  display: grid;
  grid-template-rows: auto 1fr;
  gap: 12px;
  padding: 22px;
  color: var(--fg);
  background: var(--panel);
  backdrop-filter: blur(24px);
  border: 1px solid var(--border);
  border-radius: 28px;
  min-width: 0;
}

header { display: flex; align-items: center; gap: 12px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.status { margin: 4px 0 0; font-size: 13px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.power {
  width: 42px; height: 42px; border-radius: 50%; border: 0;
  display: grid; place-items: center; background: var(--well); color: var(--fg);
  transition: background-color .2s ease, color .2s ease;
}
.power.active { background: var(--active); color: var(--active-fg); }

.set { display: grid; justify-items: center; align-content: center; gap: 8px; min-height: 0; }
.frame { position: relative; width: min(100%, 440px); }
.photo { display: block; width: 100%; height: auto; filter: drop-shadow(0 14px 12px rgba(0, 0, 0, .22)); }
.screen { position: absolute; overflow: hidden; border-radius: 2px; background: #050506; }
.art {
  width: 100%; height: 100%; object-fit: cover; display: block;
  opacity: .35; filter: saturate(.6) brightness(.7);
  transition: opacity .5s ease, filter .5s ease;
}
.art[hidden] { display: none; }
.tv.on .art { opacity: 1; filter: none; }
.caption {
  font-size: 12px; font-weight: 600; color: var(--muted); text-decoration: none;
  max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
@media (hover: hover) { .caption:hover { color: var(--fg); } }

.controls { display: flex; align-items: center; gap: 10px; }
.round {
  width: 38px; height: 38px; flex: none; border-radius: 50%; border: 0;
  display: grid; place-items: center; background: var(--well); color: var(--fg);
}
.volume { flex: 1; min-width: 0; --h: 10px; }
.volume-label { width: 38px; font-size: 12px; font-weight: 600; color: var(--muted); text-align: right; font-variant-numeric: tabular-nums; }

.source {
  width: 100%; border: 0; border-radius: 14px; padding: 10px 12px;
  background: var(--well); color: var(--fg); font-size: 13px; font-weight: 600;
}
.source[hidden] { display: none; }

.error { margin: 0; font-size: 13px; color: var(--warn); }
.error[hidden] { display: none; }

.apps { display: flex; flex-wrap: wrap; gap: 7px; }
.app {
  border: 0; border-radius: 999px; padding: 8px 13px;
  font-size: 12.5px; font-weight: 600; color: var(--fg); background: var(--well);
  transition: background-color .2s ease, color .2s ease;
}
.app.selected { background: var(--active); color: var(--active-fg); }
.apps[hidden] { display: none; }

/* No TV photo: a drawn panel on a slim stand. */
.frame.drawn { aspect-ratio: 16 / 9.4; padding: 1.2%; border-radius: 10px; background: linear-gradient(160deg, #2a2d33, #0d0e10); box-shadow: 0 18px 26px -16px rgba(0, 0, 0, .45), inset 0 0 0 1px rgba(255, 255, 255, .08); margin-bottom: 14px; }
.frame.drawn::after { content: ''; position: absolute; left: 38%; right: 38%; bottom: -12px; height: 8px; border-radius: 0 0 6px 6px; background: linear-gradient(#3a3d44, #1c1e22); }
.frame.drawn .screen { inset: 1.2%; border-radius: 4px; }
.photo[hidden] { display: none; }
/* What's on, when there is no daily picture: the app or show artwork, softly lit. */
.now-art { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .92; }
.now-art[hidden] { display: none; }
.frame:not(.drawn) .screen { background: transparent; }
/* Now showing from Plex: blurred backdrop, poster, title and time left. */
.now-show { position: absolute; inset: 0; overflow: hidden; background: #050506; }
.now-show[hidden] { display: none; }
.now-backdrop { position: absolute; inset: -12%; background-size: cover; background-position: center; filter: blur(18px) brightness(.55) saturate(1.2); }
.now-poster { position: absolute; left: 6%; top: 8%; height: 84%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 4px; box-shadow: 0 6px 18px rgba(0,0,0,.5); }
.now-poster[hidden] { display: none; }
.now-info { position: absolute; left: calc(6% + 84% * 2 / 3 * 0.56 + 6%); right: 6%; bottom: 12%; display: grid; gap: 3px; color: #fff; text-shadow: 0 1px 6px rgba(0,0,0,.6); }
.now-title { font-size: clamp(11px, 3.4cqi, 18px); font-weight: 700; line-height: 1.15; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.now-left { font-size: clamp(10px, 2.6cqi, 14px); font-weight: 600; opacity: .85; }

/* Two TVs in one card: a switch under the title. */
.tv.has-tabs { grid-template-rows: auto auto 1fr; }
.tv-tabs { display: flex; gap: 6px; background: var(--well); border-radius: 14px; padding: 4px; }
.tv-tab {
  -webkit-appearance: none; appearance: none; border: 0; background: none; color: var(--muted);
  flex: 1; min-width: 0; min-height: 36px; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  padding: 8px 10px; border-radius: 10px; font: inherit; font-size: 13px; font-weight: 650; cursor: pointer; white-space: nowrap;
}
.tv-tab span:last-child { overflow: hidden; text-overflow: ellipsis; }
.tv-tab.selected { background: var(--raised); color: var(--fg); box-shadow: inset 0 1px 0 var(--rim-soft), 0 4px 12px -6px var(--drop); }
.tv-tab .on-dot { display: none; flex: none; width: 7px; height: 7px; border-radius: 50%; background: #30d158; box-shadow: 0 0 0 3px color-mix(in srgb, #30d158 25%, transparent); }
.tv-tab.on .on-dot { display: inline-block; }
`;var Dt={left:0.833,top:1.689,width:98.333,height:90.203},Pt=[["Netflix","Netflix"],["YouTube AdFree","YouTube"],["YouTube","YouTube"],["Prime Video","Prime"],["Disney+","Disney+"],["Apple TV","Apple TV"],["NOW","NOW"],["Live TV","Live TV"]],Bt=new Set(["a","an","and","of","the","in","on","at","to","for","with","by","or"]);function It(e){return e.replace(/\.webp$/i,"").replace(/^\d+-/,"").split("-").map((t,i)=>i>0&&Bt.has(t)?t:t.charAt(0).toUpperCase()+t.slice(1)).join(" ")}class se extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};busy=!1;dailyDay="";setVolume=ce((e)=>void this.call("volume_set",{volume_level:e/100}));choices=[];pick=0;pinned=!1;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){let t=(e.choices||[]).filter((i)=>i.entity?.startsWith("media_player."));if(t.length>1){this.choices=t,this.pinned=!1,this.pick=Math.max(0,this.bestPick()),this.show(this.pick);return}if(!e.entity?.startsWith("media_player."))throw Error("Select the TV media player.");this.choices=[],this.config={...e},this.build(),this.update()}isOn(e){let t=this.data?.states[e]?.state;return!!t&&!["off","unavailable","standby","unknown"].includes(t)}bestPick(){let e=this.choices.findIndex((t)=>(t.plex||[]).some((i)=>["playing","paused"].includes(this.data?.states[i]?.state??"")));return e>=0?e:this.choices.findIndex((t)=>this.isOn(t.entity))}show(e){this.pick=e,this.config={...this.choices[e],daily:this.choices[e].daily},this.nodes={},this.dailyDay="",this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}tick;connectedCallback(){if(this.build(),this.update(),!this.tick)this.tick=setInterval(()=>{if(this.config.plex?.length)this.update()},30000)}disconnectedCallback(){if(this.tick)clearInterval(this.tick);this.tick=void 0}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}get tv(){return this.data?.states[this.config.entity]}get site(){return(this.config.daily||"").replace(/\/$/,"")}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.entity)return;let e=n("style");e.textContent=st+B;let t=n("article","tv light");this.nodes.card=t;let i=n("header"),r=n("div","titles");this.nodes.name=n("h2"),this.nodes.status=n("p","status"),r.append(this.nodes.name,this.nodes.status),this.nodes.power=n("button","power"),this.nodes.power.type="button",this.nodes.power.append(M("mdi:power")),this.nodes.power.addEventListener("click",()=>void this.togglePower()),i.append(r,this.nodes.power);let a;if(this.choices.length>1)a=n("div","tv-tabs"),a.setAttribute("role","group"),a.setAttribute("aria-label","Which TV"),this.choices.forEach((w,y)=>{let k=n("button",`tv-tab${y===this.pick?" selected":""}`);k.type="button",k.setAttribute("aria-pressed",String(y===this.pick)),k.append(n("span","on-dot"),n("span","",(w.name||"TV").replace(/\s+TV$/i,""))),k.addEventListener("click",()=>{if(this.pinned=!0,y!==this.pick)this.show(y)}),a.append(k)}),this.nodes.tabs=a,t.classList.add("has-tabs");let o=n("div","set"),l=n("div","frame drawn"),s=n("img","photo");s.alt="",s.hidden=!0;let c=n("div","screen"),d=W(this.config.photo||"tv.webp");ae(d).then((w)=>{if(!w)return;let y=this.config.screen??Dt;s.src=d,s.hidden=!1,l.classList.remove("drawn"),c.style.left=`${y.left}%`,c.style.top=`${y.top}%`,c.style.width=`${y.width}%`,c.style.height=`${y.height}%`});let p=n("img","art");p.alt="",p.decoding="async",p.addEventListener("error",()=>{p.hidden=!0}),p.addEventListener("load",()=>{p.hidden=!1}),this.nodes.art=p;let g=n("img","now-art");g.alt="",g.hidden=!0,g.addEventListener("error",()=>{g.hidden=!0}),this.nodes.nowArt=g;let u=n("div","now-show");u.hidden=!0;let h=n("div","now-backdrop"),m=n("img","now-poster");m.alt="";let b=n("div","now-info");this.nodes.nowTitle=n("span","now-title"),this.nodes.nowLeft=n("span","now-left"),b.append(this.nodes.nowTitle,this.nodes.nowLeft),u.append(h,m,b),this.nodes.nowShow=u,this.nodes.nowBackdrop=h,this.nodes.nowPoster=m,c.append(p,g,u),l.append(s,c),o.append(l),this.nodes.caption=n("a","caption"),this.nodes.caption.href=this.site,this.nodes.caption.target="_blank",this.nodes.caption.rel="noopener",o.append(this.nodes.caption);let v=n("div","controls");this.nodes.mute=n("button","round"),this.nodes.mute.type="button",this.nodes.mute.addEventListener("click",()=>void this.call("volume_mute",{is_volume_muted:!this.tv?.attributes.is_volume_muted}));let f=n("input","volume");f.type="range",f.min="0",f.max="100",f.setAttribute("aria-label","Volume"),f.addEventListener("input",()=>{this.nodes.volumeLabel.textContent=`${f.value}%`,te(f),this.setVolume(Number(f.value))}),f.addEventListener("change",()=>this.setVolume(Number(f.value),!0)),this.nodes.volume=f,this.nodes.volumeLabel=n("span","volume-label"),this.nodes.play=n("button","round"),this.nodes.play.type="button",this.nodes.play.addEventListener("click",()=>void this.call("media_play_pause")),v.append(this.nodes.mute,f,this.nodes.volumeLabel,this.nodes.play);let x=n("select","source");x.setAttribute("aria-label","Source"),x.addEventListener("change",()=>{if(x.value)this.call("select_source",{source:x.value})}),this.nodes.source=x,this.nodes.apps=n("div","apps"),this.nodes.error=n("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(i,...a?[a]:[],o,v,this.nodes.apps,x,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance(),this.loadDaily()}async loadDaily(){let e=new Date().toISOString().slice(0,10);if(e===this.dailyDay)return;if(!this.site){this.nodes.caption.hidden=!0,this.nodes.art.hidden=!0,this.dailyDay=e;return}this.dailyDay=e,this.nodes.art.src=`${this.site}/latest.webp?d=${e}`,this.nodes.caption.textContent="Two of a Kind";try{let i=await(await fetch(`${this.site}/history.json?d=${e}`,{cache:"no-store"})).json(),r=i[i.length-1];if(r?.file)this.nodes.caption.textContent=`Two of a Kind · ${It(r.file)}`}catch{}}async call(e,t={}){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService("media_player",e,{entity_id:this.config.entity,...t})}catch(i){let r=`The TV didn't respond: ${i?.message||"try again"}`;this.setError(r),X(this,r)}finally{this.busy=!1,this.update()}}togglePower(){return this.call(this.tv?.state==="off"||this.tv?.state==="unavailable"?"turn_on":"turn_off")}setError(e){if(!this.nodes.error)return;this.nodes.error.textContent=e,this.nodes.error.hidden=!e}update(){if(!this.nodes.card||!this.data)return;if(this.choices.length>1){if(!this.pinned&&!this.isOn(this.config.entity)){let w=this.bestPick();if(w>=0&&w!==this.pick){this.show(w);return}}this.nodes.tabs?.querySelectorAll(".tv-tab").forEach((w,y)=>w.classList.toggle("on",this.isOn(this.choices[y].entity)))}this.loadDaily();let e=this.nodes,t=this.tv,i=t?.state??"unavailable",r=i!=="off"&&i!=="unavailable"&&i!=="standby",a=t?.attributes??{};e.name.textContent=this.config.name||"TV";let o=a.media_title||a.app_name||a.source;e.status.textContent=r?["On",o].filter(Boolean).join(" · "):i==="unavailable"?"Unavailable":"Off",e.card.classList.toggle("on",r);let l=(this.config.plex||[]).map((w)=>this.data.states[w]).find((w)=>w&&(w.state==="playing"||w.state==="paused"));{let w=e.nowShow,y=l?.attributes??{},k=l?y.entity_picture||"":"";if(w.hidden=!l,l){let S=e.nowPoster;if(k&&S.getAttribute("src")!==k)S.src=k,e.nowBackdrop.style.backgroundImage=`url("${k}")`;S.hidden=!k;let E=y.media_series_title?`${y.media_series_title}${y.media_title?` · ${y.media_title}`:""}`:y.media_title||"Plex";e.nowTitle.textContent=E;let _=Number(y.media_duration),L=Number(y.media_position),A="";if(Number.isFinite(_)&&Number.isFinite(L)&&_>0){let z=l.state==="playing"&&y.media_position_updated_at?(Date.now()-new Date(y.media_position_updated_at).getTime())/1000:0,T=Math.max(0,_-L-z),H=Math.round(T/60);A=H>=60?`${Math.floor(H/60)} h ${H%60} min left`:`${H} min left`}e.nowLeft.textContent=l.state==="paused"?["Paused",A].filter(Boolean).join(" · "):A,e.status.textContent=`Playing · ${E}`}}{let w=e.nowArt,y=!this.site&&r&&!l?a.entity_picture||"":"";if(y&&w.getAttribute("src")!==y)w.src=y;w.hidden=!y}e.power.classList.toggle("active",r),e.power.setAttribute("aria-label",r?"Turn the TV off":"Turn the TV on"),e.power.setAttribute("aria-pressed",String(r)),e.power.disabled=this.busy||!P(this.data)||i==="unavailable";let s=Math.round(Number(a.volume_level??0)*100),c=e.volume,d=this.root.activeElement===c||c.matches(":active");if(!d)c.value=String(s);e.volumeLabel.textContent=`${d?c.value:s}%`,c.disabled=!r||!P(this.data);let p=!!a.is_volume_muted;e.mute.replaceChildren(M(p?"mdi:volume-off":"mdi:volume-high")),e.mute.setAttribute("aria-label",p?"Unmute":"Mute"),e.mute.disabled=!r||this.busy;let g=i==="playing";e.play.replaceChildren(M(g?"mdi:pause":"mdi:play")),e.play.setAttribute("aria-label",g?"Pause":"Play"),e.play.disabled=!r||this.busy;let u=a.source_list??[],h=e.source,m=u.join("|");if(h.dataset.sig!==m){h.dataset.sig=m;let w=n("option","","More sources");w.value="",w.disabled=!0,h.replaceChildren(w,...u.map((y)=>{let k=n("option","",y);return k.value=y,k}))}h.hidden=!u.length;let b=Pt.filter(([w])=>u.includes(w)),v=new Set,f=b.filter(([,w])=>v.has(w)?!1:(v.add(w),!0)),x=f.map(([w])=>w).join("|");if(e.apps.dataset.sig!==x)e.apps.dataset.sig=x,e.apps.replaceChildren(...f.map(([w,y])=>{let k=n("button","app",y);return k.type="button",k.dataset.source=w,k.addEventListener("click",()=>void this.call("select_source",{source:w})),k}));for(let w of e.apps.querySelectorAll(".app"))w.classList.toggle("selected",w.dataset.source===a.source),w.disabled=!r||this.busy;e.apps.hidden=!f.length,Se(this.root),h.value=a.source&&u.includes(a.source)&&!f.some(([w])=>w===a.source)?a.source:"",h.disabled=!r||this.busy}}var ot=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
button { font: inherit; cursor: pointer; }
button:disabled { cursor: default; opacity: .45; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }
[hidden] { display: none !important; }

.dishwasher.dark {
  --fg: #f3f6fc; --muted: #b0bdd0; --panel: #263951a8; --raised: #3c4c63b3; --well: #ffffff10;
  --border: #ffffff15; --active: #d8b674; --active-fg: #302717; --focus: #b7d3ff;
  --primary: #f3f6fc; --primary-fg: #192536; --warn: #ffb5a3; --track: #ffffff14; --water: #8dbcf0;
}

.dishwasher {
  height: 100%;
  display: grid;
  grid-template-rows: auto minmax(96px, 1fr) auto auto auto auto;
  gap: 14px;
  padding: 22px;
  color: var(--fg);
  background: var(--panel);
  backdrop-filter: blur(24px);
  border: 1px solid var(--border);
  border-radius: 28px;
  min-width: 0;
}

header { display: flex; align-items: center; gap: 14px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.status { margin: 4px 0 0; font-size: 13px; font-weight: 600; color: var(--fg); }
.detail { margin: 2px 0 0; font-size: 12.5px; color: var(--muted); }
.chip {
  font-size: 12px; font-weight: 600; color: var(--muted); align-self: flex-start;
  background: var(--well); border-radius: 999px; padding: 6px 11px; white-space: nowrap;
}
.chip.warn { color: var(--warn); }
.stage { display: grid; place-items: center; min-height: 0; }
.product { height: clamp(150px, 46cqi, 230px); width: auto; display: block; filter: drop-shadow(0 16px 14px rgba(0, 0, 0, .22)); }

.ring {
  --p: 0;
  width: 64px; height: 64px; flex: none; border-radius: 50%; position: relative;
  display: grid; place-items: center;
  background: conic-gradient(var(--water) calc(var(--p) * 1%), var(--track) 0);
  transition: background .6s ease;
}
.ring::after { content: ''; position: absolute; inset: 6px; border-radius: 50%; background: var(--raised); }
.ring-icon, .ring-percent { position: relative; z-index: 1; }
.ring-icon ha-icon { --mdc-icon-size: 26px; color: var(--muted); }
.ring-percent { display: none; font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; }
.ring.show-percent .ring-icon { display: none; }
.ring.show-percent .ring-percent { display: block; }
.dishwasher[data-state="finished"] .ring-icon ha-icon { color: var(--water); }

.programs { display: flex; flex-wrap: wrap; gap: 7px; }
.program {
  border: 0; border-radius: 999px; padding: 8px 13px;
  font-size: 12.5px; font-weight: 600; color: var(--fg); background: var(--well);
  transition: background-color .2s ease, color .2s ease;
}
.program.selected { background: var(--active); color: var(--active-fg); }
.program.selected:disabled { opacity: 1; }

.options { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; background: var(--well); border-radius: 14px; padding: 4px; }
.option {
  display: inline-flex; align-items: center; justify-content: center; gap: 5px; min-width: 0;
  border: 0; border-radius: 10px; padding: 8px 6px; font-size: 12px; font-weight: 600;
  color: var(--muted); background: transparent; white-space: nowrap;
}
.option span { overflow: hidden; text-overflow: ellipsis; }
.option.selected { background: var(--raised); color: var(--fg); }

.actions { display: grid; grid-template-columns: 2fr 1fr; gap: 8px; }
.primary, .secondary {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  border: 0; border-radius: 16px; padding: 12px; font-weight: 650; font-size: 14px;
}
.primary { background: var(--primary); color: var(--primary-fg); }
.secondary { background: var(--well); color: var(--fg); }
.secondary.confirm { background: var(--warn); color: var(--primary-fg); }

.error { margin: 0; font-size: 13px; color: var(--warn); }

@container (max-width: 440px) {
  .options { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

.product-fallback { color: var(--muted); opacity: .5; }
.product-fallback ha-icon { --mdc-icon-size: 88px; }
.product[hidden], .product-fallback[hidden] { display: none; }
`;var Wt={intensiv_70:"Intensive 70°",auto_2:"Auto",eco_50:"Eco 50°",pre_rinse:"Pre-rinse",quick_65:"Quick 65°",quick_45:"Quick 45°",machine_care:"Machine care",glas_40:"Glass 40°",night_wash:"Silence"},jt=[["extra_dry","Extra dry","mdi:weather-sunny"],["vario_speed","Speed+","mdi:fast-forward"],["intensive_zone","Intensive zone","mdi:arrow-collapse-down"],["hygiene","Hygiene+","mdi:shield-check-outline"]],dt={inactive:"Off",ready:"Ready",delayedstart:"Delayed start",run:"Washing",pause:"Paused",actionrequired:"Needs attention",finished:"Finished",error:"Error",aborting:"Stopping"},De=4000;function lt(e){let t=e.replace(/^.*_program_/,"");return Wt[t]??t.replace(/_/g," ").replace(/^./,(i)=>i.toUpperCase())}class we extends HTMLElement{root=this.attachShadow({mode:"open"});config={prefix:""};data;nodes={};optionButtons=[];busy=!1;confirmStop=0;confirmTimer;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.prefix)throw Error('Set the dishwasher entity prefix, e.g. "dishwasher".');this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}disconnectedCallback(){if(this.confirmTimer)clearTimeout(this.confirmTimer)}getCardSize(){return 5}getGridOptions(){return{columns:12,rows:4,min_columns:6,min_rows:3}}eid(e,t){return`${e}.${this.config.prefix}_${t}`}e(e,t){return this.data?.states[this.eid(e,t)]}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.prefix)return;let e=n("style");e.textContent=ot+B;let t=n("article","dishwasher light");this.nodes.card=t;let i=n("header"),r=n("div","ring");r.setAttribute("role","img"),this.nodes.ring=r;let a=n("span","ring-icon");a.append(M("mdi:dishwasher")),this.nodes.percent=n("span","ring-percent"),r.append(a,this.nodes.percent);let o=n("div","titles");this.nodes.name=n("h2"),this.nodes.status=n("p","status"),this.nodes.detail=n("p","detail"),o.append(this.nodes.name,this.nodes.status,this.nodes.detail),this.nodes.door=n("span","chip");let l=n("img","product"),s=n("span","product-fallback");s.append(M("mdi:dishwasher")),U(l,W("dishwasher.webp"),s),l.alt="",i.append(r,o,this.nodes.door);let c=n("div","stage");c.append(l,s),this.nodes.programs=n("div","programs"),this.nodes.programs.setAttribute("role","radiogroup"),this.nodes.programs.setAttribute("aria-label","Program");let d=n("div","options");for(let[g,u,h]of jt){let m=n("button","option");m.type="button",m.append(M(h),n("span","",u)),m.addEventListener("click",()=>{let b=this.e("switch",g)?.state==="on";this.call("switch",b?"turn_off":"turn_on",{entity_id:this.eid("switch",g)})}),this.optionButtons.push({key:g,button:m}),d.append(m)}this.nodes.options=d;let p=n("div","actions");this.nodes.start=n("button","primary"),this.nodes.start.type="button",this.nodes.start.addEventListener("click",()=>void this.start()),this.nodes.stop=n("button","secondary"),this.nodes.stop.type="button",this.nodes.stop.addEventListener("click",()=>void this.stop()),p.append(this.nodes.start,this.nodes.stop),this.nodes.error=n("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(i,c,this.nodes.programs,d,p,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,i){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService(e,t,i)}catch(r){let a=`The dishwasher didn't respond: ${r?.message||"try again"}`;this.setError(a),X(this,a)}finally{this.busy=!1,this.update()}}selected(){return this.e("select","selected_program")?.state??""}start(){let e=this.selected();if(!e||e==="unknown"){this.setError("Pick a program first.");return}return this.call("select","select_option",{entity_id:this.eid("select","active_program"),option:e})}stop(){if(Date.now()-this.confirmStop>De){if(this.confirmStop=Date.now(),this.confirmTimer)clearTimeout(this.confirmTimer);this.confirmTimer=setTimeout(()=>{this.confirmStop=0,this.update()},De),this.update();return}return this.confirmStop=0,this.call("button","press",{entity_id:this.eid("button","stop_program")})}setError(e){if(!this.nodes.error)return;this.nodes.error.textContent=e,this.nodes.error.hidden=!e}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=P(this.data),i=this.e("sensor","operation_state")?.state??"unavailable",r=i==="run"||i==="pause"||i==="delayedstart"||i==="aborting",a=Number(this.e("sensor","program_progress")?.state),o=Number.isFinite(a)?Math.max(0,Math.min(100,a)):r?0:i==="finished"?100:NaN,l=new Date(this.e("sensor","program_finish_time")?.state??""),s=this.e("sensor","door")?.state,c=this.e("binary_sensor","remote_start")?.state==="on",d=this.e("select","active_program")?.state;e.name.textContent=this.config.name||"Dishwasher",e.card.dataset.state=i,e.status.textContent=[dt[i]??(i==="unavailable"?"Unavailable":i),r&&d&&d!=="unknown"?lt(d):""].filter(Boolean).join(" · ");let p="";if(r&&!Number.isNaN(l.getTime())){let w=Math.max(0,Math.round((l.getTime()-Date.now())/60000)),y=new Intl.DateTimeFormat(this.data.locale?.language||navigator.language,{hour:"2-digit",minute:"2-digit"}).format(l);p=`${w>=60?`${Math.floor(w/60)}h ${w%60}m`:`${w} min`} left · done at ${y}`}else if(i==="finished")p="Ready to unload";else if(!r&&!c&&i!=="unavailable")p="Turn on Remote Start on the dishwasher to start it from here";e.detail.textContent=p,e.detail.hidden=!p;let g=Number.isNaN(o)?0:o;e.ring.style.setProperty("--p",String(g)),e.ring.classList.toggle("show-percent",r&&!Number.isNaN(o)),e.ring.hidden=!r&&i!=="finished",e.percent.textContent=`${Math.round(g)}%`,e.ring.setAttribute("aria-label",r?`${Math.round(g)}% done`:dt[i]??i),e.door.textContent=s==="open"?"Door open":s==="locked"?"Locked":s==="closed"?"Door closed":"",e.door.hidden=!e.door.textContent,e.door.classList.toggle("warn",s==="open");let u=this.e("select","selected_program"),h=u?.attributes.options??[],m=h.join("|");if(e.programs.dataset.sig!==m)e.programs.dataset.sig=m,e.programs.replaceChildren(...h.map((w)=>{let y=n("button","program",lt(w));return y.type="button",y.dataset.option=w,y.setAttribute("role","radio"),y.addEventListener("click",()=>void this.call("select","select_option",{entity_id:this.eid("select","selected_program"),option:w})),y}));let b=r&&d&&d!=="unknown"?d:u?.state;for(let w of e.programs.querySelectorAll(".program")){let y=w.dataset.option===b;w.classList.toggle("selected",y),w.setAttribute("aria-checked",String(y)),w.disabled=r||this.busy||!t}e.programs.hidden=!h.length;for(let{key:w,button:y}of this.optionButtons){let k=this.e("switch",w);y.hidden=!k;let S=k?.state==="on";y.classList.toggle("selected",S),y.setAttribute("aria-pressed",String(S)),y.disabled=r||this.busy||!t||!k||k.state==="unavailable"}let v=e.start;v.replaceChildren(M(r?"mdi:progress-clock":"mdi:play"),n("span","",r?i==="pause"?"Paused":"Running":"Start")),v.disabled=r||this.busy||!t||!c||s==="open"||i==="unavailable";let f=Date.now()-this.confirmStop<De,x=e.stop;x.replaceChildren(M("mdi:stop"),n("span","",f?"Tap to stop":"Stop")),x.classList.toggle("confirm",f),x.disabled=!r||this.busy||!t}}var ct=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}
* { box-sizing: border-box; }
button { font: inherit; color: inherit; cursor: pointer; }
button:disabled { cursor: default; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }
[hidden] { display: none !important; }

.printer {
  height: 100%;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto auto;
  gap: 16px;
  padding: 22px;
  color: var(--fg);
  border-radius: 28px;
  min-width: 0;
}

header { display: flex; align-items: flex-start; gap: 14px; }
.product[hidden] { display: none; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.status { margin: 4px 0 0; font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.detail { margin: 2px 0 0; font-size: 12.5px; color: var(--muted); }
.chip { font-size: 12px; font-weight: 600; color: var(--muted); background: var(--well); border-radius: 999px; padding: 6px 11px; white-space: nowrap; }
.chip.warn { color: var(--warn); }

/* Body: stage over the details; side by side once the card is wide (the overview strip). */
.body { display: grid; gap: 16px; min-height: 0; grid-template-rows: auto auto; align-content: start; }
.side { display: grid; gap: 14px; align-content: start; min-width: 0; }

.stage {
  -webkit-appearance: none; appearance: none; border: 0; padding: 0;
  position: relative; display: block; height: clamp(170px, 46cqi, 250px); overflow: hidden;
  border-radius: 20px; background: transparent;
}
.stage:disabled { cursor: default; }
.view { position: absolute; inset: 0; width: 100%; height: 100%; }
.view { object-fit: contain; padding: 10px; filter: drop-shadow(0 12px 16px rgba(0, 0, 0, .22)); }
.stage.camera { background: #0d0d0f; box-shadow: inset 0 0 0 1px var(--rim-low); }
.stage.camera .view { object-fit: cover; padding: 0; filter: none; }
.product { height: 84px; margin: -8px 0; width: auto; display: block; flex: none; object-fit: contain; filter: drop-shadow(0 16px 14px rgba(0, 0, 0, .22)); }
.badge {
  position: absolute; top: 10px; left: 10px; font-size: 11.5px; font-weight: 700; letter-spacing: .02em;
  padding: 4px 9px; border-radius: 999px; color: #fff; background: rgba(0, 0, 0, .45);
  -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
}
.stage.camera .badge::before { content: ''; display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: #ff453a; margin-right: 6px; vertical-align: 1px; }

.progress { display: grid; gap: 8px; }
.meta { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.pct { font-size: 30px; font-weight: 300; letter-spacing: -.04em; line-height: 1; font-variant-numeric: tabular-nums; }
.layers { font-size: 12.5px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; }
.bar { height: 10px; border-radius: 999px; background: var(--track); overflow: hidden; }
.fill { height: 100%; border-radius: 999px; background: var(--active); box-shadow: 0 0 12px -2px var(--glow); transition: width .6s cubic-bezier(.16, 1, .3, 1); }
.printer[data-state="finish"] .fill { background: #30d158; box-shadow: none; }

.temps { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.temp { display: grid; gap: 4px; padding: 10px 12px; border-radius: 16px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.temp-label { display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; color: var(--muted); }
.temp-label ha-icon { --mdc-icon-size: 15px; }
.temp-reading { display: flex; align-items: baseline; gap: 6px; font-variant-numeric: tabular-nums; }
.temp-value { font-size: 18px; font-weight: 650; letter-spacing: -.02em; }
.temp-target { font-size: 12.5px; font-weight: 600; color: var(--muted); }
.temp.heating .temp-value { color: #f08c00; }

.ams { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
.slot { display: grid; justify-items: start; gap: 6px; padding: 10px; border-radius: 16px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); min-width: 0; }
.swatch {
  width: 24px; height: 24px; border-radius: 50%;
  background: var(--c, transparent);
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .18), inset 0 2px 3px rgba(255, 255, 255, .5), 0 3px 6px -2px rgba(0, 0, 0, .3);
}
.slot.empty .swatch { box-shadow: none; border: 1.5px dashed var(--muted); opacity: .6; }
.slot-name { font-size: 12.5px; font-weight: 650; max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.slot-meta { font-size: 12px; font-weight: 600; color: var(--muted); }
.slot.empty .slot-name { color: var(--muted); }
.slot.active { box-shadow: inset 0 0 0 2px var(--active); }

.actions { display: flex; gap: 18px; }
.action { display: grid; justify-items: center; gap: 6px; }
.round {
  -webkit-appearance: none; appearance: none; border: 0;
  width: 52px; height: 52px; display: grid; place-items: center; border-radius: 50%;
  background: var(--well); color: var(--fg); box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
  transition: background-color .25s ease, color .25s ease, box-shadow .35s ease;
}
.round ha-icon { --mdc-icon-size: 22px; }
.round:disabled { opacity: .45; }
@media (hover: hover) { .round:hover:not(:disabled) { background: var(--well-hover); } }
.round.lit { background: var(--active); color: var(--active-fg); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .55), 0 8px 20px -8px var(--glow); }
.round.confirm { background: #ff453a; color: #fff; }
.action-label { font-size: 12px; font-weight: 600; color: var(--muted); }

.error { margin: 0; font-size: 13px; color: var(--warn); }

/* Wide (the overview strip): stage on the left, details on the right, actions under them. */
@container (min-width: 760px) {
  .printer { grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: auto auto auto; }
  .printer > header { grid-column: 1; }
  .printer > .actions { grid-column: 2; grid-row: 1; align-self: start; gap: 14px; }
  .printer > .body, .printer > .error { grid-column: 1 / -1; }
  .round { width: 44px; height: 44px; }
  .body { grid-template-columns: minmax(220px, 300px) minmax(0, 1fr); grid-template-rows: none; align-items: stretch; }
  .side { grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); grid-template-rows: auto auto; column-gap: 20px; align-content: center; }
  .progress { grid-column: 1 / -1; }
  .stage { height: 200px; }
}
@container (max-width: 380px) {
  .ams { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

`;var Ut={running:"Printing",pause:"Paused",finish:"Finished",failed:"Failed",idle:"Idle",prepare:"Preparing",slicing:"Slicing",init:"Starting",offline:"Offline",unknown:"Unknown"},Gt=new Set(["running","pause","prepare","slicing","init"]),Pe=4000,qt=1e4;function Be(e){return e.replace(/_/g," ").replace(/^./,(t)=>t.toUpperCase())}function Kt(e){return e&&/^#[0-9a-f]{6}/i.test(e)&&!/^#[0-9a-f]{6}00$/i.test(e)?e.slice(0,7):""}class xe extends HTMLElement{root=this.attachShadow({mode:"open"});config={prefix:""};data;nodes={};busy=!1;confirmStop=0;confirmTimer;cameraTimer;showModel=!1;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.prefix)throw Error('Set the printer entity prefix, e.g. "p1s_01p00a3b0800406".');this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update(),this.cameraTimer=setInterval(()=>this.refreshCamera(),qt)}disconnectedCallback(){if(this.confirmTimer)clearTimeout(this.confirmTimer);if(this.cameraTimer)clearInterval(this.cameraTimer)}getCardSize(){return 5}getGridOptions(){return{columns:12,rows:4,min_columns:6,min_rows:3}}eid(e,t){return`${e}.${this.config.prefix}_${t}`}e(e,t){return this.data?.states[this.eid(e,t)]}st(e){return this.e("sensor",e)?.state}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.prefix)return;let e=n("style");e.textContent=ct+B;let t=n("article","printer light");this.nodes.card=t;let i=n("header"),r=n("div","titles");this.nodes.name=n("h2"),this.nodes.status=n("p","status"),this.nodes.detail=n("p","detail"),r.append(this.nodes.name,this.nodes.status,this.nodes.detail),this.nodes.chip=n("span","chip");let a=n("img","product");a.alt="",U(a,W("printer.webp")),i.append(r,this.nodes.chip,a);let o=n("button","stage");o.type="button",o.addEventListener("click",()=>{this.showModel=!this.showModel,this.update()}),this.nodes.stage=o,this.nodes.view=n("img","view"),this.nodes.view.alt="",this.nodes.badge=n("span","badge"),o.append(this.nodes.view,this.nodes.badge);let l=n("div","progress"),s=n("div","bar");this.nodes.fill=n("div","fill"),s.append(this.nodes.fill);let c=n("div","meta");this.nodes.pct=n("span","pct"),this.nodes.layers=n("span","layers"),c.append(this.nodes.pct,this.nodes.layers),l.append(c,s),this.nodes.progress=l;let d=n("div","temps");for(let[m,b,v]of[["nozzle","Nozzle","mdi:printer-3d-nozzle-heat-outline"],["bed","Bed","mdi:radiator"]]){let f=n("div","temp"),x=n("span","temp-label");x.append(M(v),n("span","",b)),this.nodes[`${m}Value`]=n("span","temp-value"),this.nodes[`${m}Target`]=n("span","temp-target");let w=n("span","temp-reading");w.append(this.nodes[`${m}Value`],this.nodes[`${m}Target`]),f.append(x,w),d.append(f)}this.nodes.ams=n("div","ams"),this.nodes.ams.setAttribute("aria-label","Filament");let p=n("div","actions"),g=(m,b,v,f)=>{let x=n("button",`round ${m}`);x.type="button",x.setAttribute("aria-label",v),x.title=v,x.append(M(b)),x.addEventListener("click",f);let w=n("div","action");return w.append(x,n("span","action-label",v)),p.append(w),x};this.nodes.light=g("light-btn","mdi:lightbulb-outline","Light",()=>{let m=this.e("light","chamber_light")?.state==="on";this.call("light",m?"turn_off":"turn_on",{entity_id:this.eid("light","chamber_light")})}),this.nodes.camera=g("camera-btn","mdi:cctv","Camera",()=>D(this,this.eid("camera","camera"))),this.nodes.pause=g("pause-btn","mdi:pause","Pause",()=>{let m=this.st("print_status")==="pause";this.call("button","press",{entity_id:this.eid("button",m?"resume_printing":"pause_printing")})}),this.nodes.stop=g("stop-btn","mdi:stop","Stop",()=>void this.stop()),this.nodes.error=n("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0;let u=n("div","body"),h=n("div","side");h.append(l,d,this.nodes.ams),u.append(o,h),t.append(i,u,p,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,i){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService(e,t,i)}catch(r){let a=`The printer didn't respond: ${r?.message||"try again"}`;this.setError(a),X(this,a)}finally{this.busy=!1,this.update()}}stop(){if(Date.now()-this.confirmStop>Pe){if(this.confirmStop=Date.now(),this.confirmTimer)clearTimeout(this.confirmTimer);this.confirmTimer=setTimeout(()=>{this.confirmStop=0,this.update()},Pe),this.update();return}return this.confirmStop=0,this.call("button","press",{entity_id:this.eid("button","stop_printing")})}setError(e){if(!this.nodes.error)return;this.nodes.error.textContent=e,this.nodes.error.hidden=!e}refreshCamera(){let e=this.nodes.view;if(!e||e.dataset.kind!=="camera"||document.hidden)return;let t=this.e("camera","camera")?.attributes.entity_picture;if(t)e.src=`${t}${t.includes("?")?"&":"?"}t=${Date.now()}`}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=P(this.data),i=this.st("print_status")??"unavailable",r=this.e("binary_sensor","online")?.state!=="off"&&i!=="offline"&&i!=="unavailable",a=Gt.has(i),o=this.st("current_stage")??"idle",l=this.st("task_name"),s=!!l&&!["unknown","unavailable",""].includes(l),c=Math.max(0,Math.min(100,Number(this.st("print_progress"))||0)),d=Number(this.st("current_layer")),p=Number(this.st("total_layer_count")),g=new Date(this.st("end_time")??""),u=Number(this.st("remaining_time")),h=this.data.locale?.language||navigator.language;e.card.dataset.state=i,e.name.textContent=this.config.name||this.st("printer_name")||"Printer";let m=Ut[i]??Be(i);e.status.textContent=[r?m:"Offline",s&&i!=="idle"?l:""].filter(Boolean).join(" · ");let b="";if(a&&i!=="pause"){let C=Number.isFinite(u)?Math.round(u*60):NaN,R=!Number.isNaN(g.getTime())?new Intl.DateTimeFormat(h,{hour:"2-digit",minute:"2-digit"}).format(g):"";if(i==="running"&&Number.isFinite(C)&&C>0)b=`${C>=60?`${Math.floor(C/60)}h ${C%60}m`:`${C} min`} left${R?` · done at ${R}`:""}`;else if(o!=="idle")b=Be(o)}else if(i==="pause")b=o.startsWith("paused_")?Be(o.replace(/^paused_/,"")):"Paused";else if(i==="finish"&&!Number.isNaN(g.getTime()))b=`Finished at ${new Intl.DateTimeFormat(h,{hour:"2-digit",minute:"2-digit"}).format(g)}`;else if(i==="finish")b="Ready for the next print";else if(r)b="Ready to print";e.detail.textContent=b,e.detail.hidden=!b;let v=this.e("binary_sensor","hms_errors")?.state==="on"||this.e("binary_sensor","print_error")?.state==="on";e.chip.textContent=v?"Needs attention":r?"":"Offline",e.chip.hidden=!e.chip.textContent,e.chip.classList.toggle("warn",v);let f=this.e("camera","camera"),x=this.e("image","cover_image"),w=a&&!!f&&f.state!=="unavailable"&&!this.showModel,y=s?x?.attributes.entity_picture:void 0,k=w?f?.attributes.entity_picture:y,S=e.view,E=w?"camera":"model";if(k){if(S.dataset.kind!==E||E==="model"&&S.dataset.src!==k)S.dataset.kind=E,S.dataset.src=k,S.src=E==="camera"?`${k}${k.includes("?")?"&":"?"}t=${Date.now()}`:k}else S.removeAttribute("src"),delete S.dataset.kind,delete S.dataset.src;S.hidden=!k,e.stage.classList.toggle("camera",w),e.stage.hidden=!k,e.badge.textContent=w?"Live":k&&a?"Model":"",e.badge.hidden=!e.badge.textContent,e.stage.setAttribute("aria-label",w?"Camera. Tap to show the model":"Model preview"),e.stage.disabled=!a;let _=a||i==="finish";e.progress.hidden=!_,e.fill.style.width=`${i==="finish"?100:c}%`,e.pct.textContent=`${Math.round(i==="finish"?100:c)}%`,e.layers.textContent=Number.isFinite(d)&&Number.isFinite(p)&&p>0?`Layer ${d} of ${p}`:"";for(let C of["nozzle","bed"]){let R=Number(this.st(`${C}_temperature`)),F=Number(this.st(`${C}_target_temperature`));e[`${C}Value`].textContent=Number.isFinite(R)?`${Math.round(R)}°`:"–",e[`${C}Target`].textContent=Number.isFinite(F)&&F>0?`→ ${Math.round(F)}°`:"",e[`${C}Value`].parentElement.parentElement.classList.toggle("heating",Number.isFinite(F)&&F>0)}let L=[1,2,3,4].map((C)=>this.e("sensor",`ams_1_tray_${C}`)).filter(Boolean),A=this.e("sensor","externalspool_external_spool"),z=L.length?L:A?[A]:[],T=z.map((C)=>`${C.state}|${C.attributes.color}|${C.attributes.active}|${C.attributes.remain}`).join(";");if(e.ams.dataset.sig!==T)e.ams.dataset.sig=T,e.ams.replaceChildren(...z.map((C,R)=>{let F=C.attributes,I=F.empty===!0||C.state==="Empty",Q=n("div",`slot${I?" empty":""}${F.active?" active":""}`),Y=n("span","swatch"),V=Kt(F.color);if(V)Y.style.setProperty("--c",V);let oe=I?"Empty":String(F.name||C.state).replace(/^Bambu\s+/,""),ne=Number(F.remain);return Q.append(Y,n("span","slot-name",oe),n("span","slot-meta",I?`Slot ${F.slot??R+1}`:ne>=0?`${ne}%`:String(F.type||""))),Q.title=I?`Slot ${F.slot??R+1}: empty`:`${F.name||C.state}${ne>=0?`, ${ne}% left`:""}`,Q}));e.ams.hidden=!z.length;let H=this.e("light","chamber_light");e.light.parentElement.hidden=!H,e.light.classList.toggle("lit",H?.state==="on"),e.light.setAttribute("aria-pressed",String(H?.state==="on")),e.light.disabled=!t||this.busy||!H||H.state==="unavailable",e.camera.parentElement.hidden=!f;let K=!!this.e("button","pause_printing")||!!this.e("button","resume_printing");e.pause.parentElement.hidden=!K||!a;let j=i==="pause";e.pause.replaceChildren(M(j?"mdi:play":"mdi:pause")),e.pause.parentElement.querySelector(".action-label").textContent=j?"Resume":"Pause",e.pause.disabled=!t||this.busy;let N=Date.now()-this.confirmStop<Pe;e.stop.parentElement.hidden=!this.e("button","stop_printing")||!a,e.stop.classList.toggle("confirm",N),e.stop.parentElement.querySelector(".action-label").textContent=N?"Tap again":"Stop",e.stop.disabled=!t||this.busy}}var pt=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}
* { box-sizing: border-box; }
button { font: inherit; color: inherit; cursor: pointer; -webkit-appearance: none; appearance: none; border: 0; background: none; padding: 0; text-align: left; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }
[hidden] { display: none !important; }

.network { height: 100%; display: grid; grid-template-rows: auto auto 1fr; align-content: start; gap: 12px; padding: 22px; color: var(--fg); border-radius: 28px; min-width: 0; }

header { display: flex; align-items: flex-start; gap: 14px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.status { display: inline-flex; align-items: center; gap: 7px; margin-top: 4px; font-size: 13px; font-weight: 600; border-radius: 8px; }
.glyph { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: var(--well); color: var(--muted); box-shadow: inset 0 0 0 1px var(--rim-low); }
.glyph ha-icon { --mdc-icon-size: 22px; }

.dot { width: 8px; height: 8px; border-radius: 50%; flex: none; background: var(--muted); opacity: .5; }
.network[data-internet="up"] .status .dot { background: #30d158; opacity: 1; box-shadow: 0 0 0 3px rgba(48, 209, 88, .18); }
.network[data-internet="down"] .status .dot { background: #ff453a; opacity: 1; box-shadow: 0 0 0 3px rgba(255, 69, 58, .2); }
.network[data-internet="down"] .status { color: #ff453a; }

.speeds { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.reading { display: grid; gap: 2px; padding: 8px 12px; border-radius: 16px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); min-width: 0; }
.reading-label { display: flex; align-items: center; gap: 5px; font-size: 12px; font-weight: 600; color: var(--muted); }
.reading-label ha-icon { --mdc-icon-size: 15px; }
.reading-line { display: flex; align-items: baseline; gap: 4px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.reading-value { font-size: 20px; font-weight: 600; letter-spacing: -.03em; }
.reading-unit { font-size: 12px; font-weight: 600; color: var(--muted); }
.caption-row { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin: 6px 2px 0; }
.caption { font-size: 12px; font-weight: 600; color: var(--muted); }
.link { font-size: 12px; font-weight: 650; color: var(--fg); padding: 2px 4px; border-radius: 6px; }
.link:disabled { color: var(--muted); cursor: default; }
@media (hover: hover) { .link:hover:not(:disabled) { text-decoration: underline; } }

.dns { display: flex; align-items: center; gap: 10px; padding: 8px 10px 8px 8px; border-radius: 16px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.dns-icon { width: 34px; height: 34px; flex: none; border-radius: 50%; display: grid; place-items: center; background: rgba(48, 209, 88, .16); color: #1f9d48; }
.dns.off .dns-icon { background: var(--well); color: var(--muted); }
.dns-text { display: grid; flex: 1; min-width: 0; }
.dns-title { font-size: 14px; font-weight: 650; }
.dns-sub { font-size: 12px; font-weight: 500; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pill { flex: none; font-size: 12px; font-weight: 650; padding: 7px 11px; border-radius: 999px; background: var(--raised, rgba(255,255,255,.7)); box-shadow: inset 0 0 0 1px var(--rim-low); white-space: nowrap; }
.pill:disabled { opacity: .5; }
.toggle { flex: none; width: 44px; height: 26px; border-radius: 999px; padding: 3px; background: var(--track); transition: background-color .25s ease; }
.toggle .knob { display: block; width: 20px; height: 20px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, .3); transition: transform .25s cubic-bezier(.2, .8, .2, 1); }
.toggle.on { background: #30d158; }
.toggle.on .knob { transform: translateX(18px); }
.toggle:disabled { opacity: .5; }

.section-head { display: flex; justify-content: space-between; align-items: baseline; font-size: 13px; font-weight: 650; margin: 0 2px 6px; }
.muted { color: var(--muted); font-weight: 600; font-size: 12px; }
.devices { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
.device { display: flex; align-items: center; gap: 10px; padding: 6px 10px; min-width: 0; border-radius: 14px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.device-icon { width: 30px; height: 30px; flex: none; border-radius: 50%; display: grid; place-items: center; background: var(--well); color: var(--muted); }
.device.on .device-icon { color: var(--fg); }
.device-text { display: grid; min-width: 0; flex: 1; }
.device-name { font-size: 14px; font-weight: 650; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.device-sub { font-size: 12px; font-weight: 500; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.device.on .dot { background: #30d158; opacity: 1; }
.device.warn .device-sub { color: var(--warn); }

/* Wide (a full-width strip): speed on the left, devices on the right. */
@container (min-width: 760px) {
  .network { grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); grid-template-rows: auto auto 1fr; column-gap: 28px; }
  header { grid-column: 1 / -1; }
  .speed { align-self: start; }
  .dns { grid-column: 1; grid-row: 3; align-self: start; }
  .tailscale { grid-column: 2; grid-row: 2 / span 2; }
}
@container (max-width: 360px) { .devices { grid-template-columns: minmax(0, 1fr); } }
`;var Jt=300000,Qt=14;function Xt(e){let t=Math.round(e/60000);if(t<60)return`${t} min ago`;let i=Math.round(t/60);if(i<48)return`${i}h ago`;return`${Math.round(i/24)} days ago`}class ve extends HTMLElement{root=this.attachShadow({mode:"open"});config={};data;nodes={};rows=[];tick;testing=0;busy=!1;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){this.config={...e},this.nodes={},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update(),this.tick=setInterval(()=>this.update(),60000)}disconnectedCallback(){if(this.tick)clearInterval(this.tick)}getCardSize(){return 4}getGridOptions(){return{columns:6,rows:4,min_columns:4,min_rows:3}}s(e){return e?this.data?.states[e]:void 0}pingBase(){return this.config.ping?.replace(/^binary_sensor\./,"")??""}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card)return;let e=n("style");e.textContent=pt+B;let t=n("article","network light");this.nodes.card=t;let i=n("header"),r=n("div","titles");this.nodes.name=n("h2");let a=n("button","status");a.type="button",a.addEventListener("click",()=>D(this,this.config.ping??"")),this.nodes.dot=n("span","dot"),this.nodes.statusText=n("span"),a.append(this.nodes.dot,this.nodes.statusText),this.nodes.status=a,r.append(this.nodes.name,a);let o=n("span","glyph");o.append(M("mdi:router-wireless")),i.append(r,o);let l=n("section","speed"),s=n("div","speeds");for(let[b,v,f,x]of[["download","Download","mdi:arrow-down","Mb/s"],["upload","Upload","mdi:arrow-up","Mb/s"],["ping","Ping","mdi:timer-outline","ms"]]){let w=n("button","reading");w.type="button",w.addEventListener("click",()=>D(this,`sensor.${this.config.speedtest}_${b}`));let y=n("span","reading-label");y.append(M(f),n("span","",v)),this.nodes[`${b}Value`]=n("span","reading-value");let k=n("span","reading-line");k.append(this.nodes[`${b}Value`],n("span","reading-unit",x)),w.append(y,k),s.append(w)}let c=n("div","caption-row");this.nodes.speedWhen=n("span","caption"),this.nodes.run=n("button","link"),this.nodes.run.type="button",this.nodes.run.textContent="Run test",this.nodes.run.addEventListener("click",()=>void this.runTest()),c.append(this.nodes.speedWhen,this.nodes.run),l.append(s,c),this.nodes.speed=l;let d=n("section","dns"),p=n("span","dns-icon");p.append(M("mdi:shield-check-outline"));let g=n("div","dns-text");this.nodes.dnsTitle=n("span","dns-title"),this.nodes.dnsSub=n("span","dns-sub"),g.append(this.nodes.dnsTitle,this.nodes.dnsSub),this.nodes.pause=n("button","pill"),this.nodes.pause.type="button",this.nodes.pause.textContent="Pause 5 min",this.nodes.pause.addEventListener("click",()=>void this.call("button","press",{entity_id:`button.${this.config.dns}_disable_ad_blocking_for_5_minutes`})),this.nodes.toggle=n("button","toggle"),this.nodes.toggle.type="button",this.nodes.toggle.setAttribute("role","switch"),this.nodes.toggle.setAttribute("aria-label","Ad blocking"),this.nodes.toggle.append(n("span","knob")),this.nodes.toggle.addEventListener("click",()=>{let b=this.s(`switch.${this.config.dns}_enable_ad_blocking`)?.state==="on";this.call("switch",b?"turn_off":"turn_on",{entity_id:`switch.${this.config.dns}_enable_ad_blocking`})}),d.append(p,g,this.nodes.pause,this.nodes.toggle),this.nodes.dns=d;let u=n("section","tailscale"),h=n("div","section-head");h.append(n("span","","Tailscale")),this.nodes.tsSummary=n("span","muted"),h.append(this.nodes.tsSummary);let m=n("ul","devices");this.rows=(this.config.devices??[]).map((b)=>{let v=n("li","device"),f=n("span","device-icon");f.append(M(b.icon||"mdi:devices"));let x=n("span","device-text"),w=n("span","device-sub");x.append(n("span","device-name",b.name||b.prefix),w);let y=n("span","dot");return v.append(f,x,y),m.append(v),{device:b,row:v,sub:w,dot:y}}),u.append(h,m),this.nodes.tailscale=u,t.append(i,l,d,u),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,i){if(this.busy||!this.data)return;this.busy=!0,this.update();try{await this.data.callService(e,t,i)}catch{}finally{this.busy=!1,this.update()}}async runTest(){if(!this.data||this.testing)return;this.testing=Date.now(),this.update();try{await this.data.callService("homeassistant","update_entity",{entity_id:`sensor.${this.config.speedtest}_download`})}catch{}setTimeout(()=>{this.testing=0,this.update()},60000)}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=this.data.locale?.language||navigator.language;e.name.textContent=this.config.name||"Network";let i=this.s(this.config.ping),r=this.pingBase(),a=Number(this.s(`sensor.${r}_round_trip_time_average`)?.state),o=Number(this.s(`sensor.${r}_packet_loss`)?.state),l=i?.state==="on",s=!!i&&!["unavailable","unknown"].includes(i.state);e.status.hidden=!i,e.card.dataset.internet=s?l?"up":"down":"unknown",e.statusText.textContent=!s?"Checking…":l?["Online",Number.isFinite(a)?`${Math.round(a)} ms`:"",Number.isFinite(o)&&o>0?`${Math.round(o)}% loss`:""].filter(Boolean).join(" · "):"Internet down";let c=this.config.speedtest,d=this.s(c?`sensor.${c}_download`:void 0);e.speed.hidden=!d;let p=0;for(let b of["download","upload","ping"]){let v=this.s(`sensor.${c}_${b}`),f=Number(v?.state);e[`${b}Value`].textContent=Number.isFinite(f)?b==="ping"?String(Math.round(f)):f>=100?String(Math.round(f)):f.toFixed(1):"–";let x=new Date(v?.last_changed??"").getTime();if(Number.isFinite(x))p=Math.max(p,x)}if(this.testing&&p>this.testing)this.testing=0;e.run.textContent=this.testing?"Testing…":"Run test",e.run.disabled=!!this.testing,e.speedWhen.textContent=p?`Speed test · ${new Intl.DateTimeFormat(t,{hour:"2-digit",minute:"2-digit"}).format(new Date(p))}`:"Speed test · waiting for the first run";let g=this.config.dns,u=this.s(g?`switch.${g}_enable_ad_blocking`:void 0);if(e.dns.hidden=!u,u){let b=u.state==="on",v=Number(this.s(`sensor.${g}_total_queries`)?.state),f=Number(this.s(`sensor.${g}_blocked_queries`)?.state),x=new Intl.NumberFormat(t);e.dnsTitle.textContent=b?"Ad blocking on":u.state==="off"?"Ad blocking paused":"Ad blocking",e.dnsSub.textContent=Number.isFinite(f)&&Number.isFinite(v)&&v>0?`${x.format(f)} blocked in 24h · ${Math.round(f/v*100)}%`:"Technitium",e.dns.classList.toggle("off",!b),e.toggle.classList.toggle("on",b),e.toggle.setAttribute("aria-checked",String(b)),e.toggle.disabled=this.busy||u.state==="unavailable",e.pause.hidden=!b||!this.s(`button.${g}_disable_ad_blocking_for_5_minutes`),e.pause.disabled=this.busy}let h=0,m=0;for(let b of this.rows){let v=this.s(`sensor.${b.device.prefix}_last_seen`);if(b.row.hidden=!v,!v)continue;m++;let f=new Date(v.state).getTime(),x=!Number.isFinite(f),w=!x&&Date.now()-f<Jt;if(w)h++;let y=new Date(this.s(`sensor.${b.device.prefix}_expires`)?.state??"").getTime(),k=this.s(`binary_sensor.${b.device.prefix}_key_expiry_disabled`)?.state==="on",S=Number.isFinite(y)?Math.ceil((y-Date.now())/86400000):NaN,E=this.s(`binary_sensor.${b.device.prefix}_client`)?.state==="on",_=x?"Unavailable":w?b.device.role||"Online":`Last seen ${Xt(Date.now()-f)}`,L=!1;if(!k&&Number.isFinite(S)&&S<=0)_="Key expired",L=!0;else if(!k&&Number.isFinite(S)&&S<=Qt)_+=` · key expires in ${S} day${S===1?"":"s"}`,L=!0;else if(E&&w)_="Update available";b.sub.textContent=_,b.row.classList.toggle("on",w),b.row.classList.toggle("warn",L),b.dot.title=w?"Online":"Offline"}e.tailscale.hidden=!m,e.tsSummary.textContent=m?`${h} of ${m} online`:""}}var ht=`:host { display: block; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
* { box-sizing: border-box; }
button, input, select { font: inherit; color: inherit; }
button { cursor: pointer; }
button:disabled, input:disabled { cursor: default; opacity: .42; }
ha-icon { --mdc-icon-size: 22px; }
button:focus-visible, input:focus-visible, select:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
[hidden] { display: none !important; }

/* ---------- Page and backdrop ---------- */
.home {
  position: relative;
  isolation: isolate;
  min-height: calc(100dvh - 56px);
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 28px;
  padding: 28px 32px 28px 22px;
  color: var(--fg);
  --ha-card-border-width: 0;
}
.backdrop { position: absolute; inset: 0; z-index: -1; background: #8d8a86; }
.backdrop-view { position: sticky; top: 0; height: min(100dvh, 100%); overflow: hidden; }
.backdrop-view > * { position: absolute; inset: 0; opacity: 0; }
.home.bd-sky .bd-sky-layer, .home.bd-stone .bd-stone-layer, .home.bd-coffee .bd-coffee-layer { opacity: 1; }
.bd-sky-layer {
  background:
    radial-gradient(58% 64% at 12% 14%, var(--c1) 0%, transparent 70%),
    radial-gradient(52% 60% at 88% 10%, var(--c2) 0%, transparent 70%),
    radial-gradient(64% 70% at 84% 92%, var(--c3) 0%, transparent 72%),
    radial-gradient(56% 60% at 8% 96%, var(--c4) 0%, transparent 70%),
    var(--c0);
}
.bd-stone-layer { background: radial-gradient(90% 70% at 30% 0%, #f4f1ec 0%, transparent 60%), radial-gradient(80% 80% at 100% 100%, #a39d94 0%, transparent 70%), linear-gradient(160deg, #dcd7cf, #b9b3aa); }
.dark .bd-stone-layer { background: radial-gradient(90% 70% at 30% 0%, #4d443d 0%, transparent 60%), radial-gradient(80% 80% at 100% 100%, #110d0b 0%, transparent 70%), linear-gradient(160deg, #2e2824, #191512); }
/* Coffee: latte by day, espresso with a crema glow by night. */
.bd-coffee-layer { background: radial-gradient(75% 60% at 18% 0%, #fbf1e4 0%, transparent 62%), radial-gradient(60% 55% at 92% 100%, #b98a62 0%, transparent 70%), linear-gradient(165deg, #e6d3bc, #c9a585); }
.dark .bd-coffee-layer { background: radial-gradient(70% 55% at 20% 0%, rgba(201, 142, 84, .42) 0%, transparent 62%), radial-gradient(65% 60% at 95% 100%, #4a2a1b 0%, transparent 70%), radial-gradient(50% 45% at 70% 35%, rgba(120, 70, 40, .35) 0%, transparent 70%), linear-gradient(165deg, #2d1e16, #130c08); }
.scrim { opacity: 1 !important; background: linear-gradient(180deg, rgba(250, 248, 244, .34) 0%, rgba(250, 248, 244, .08) 34%, rgba(250, 248, 244, 0) 100%); }
.dark .scrim { background: linear-gradient(180deg, rgba(14, 9, 6, .5) 0%, rgba(14, 9, 6, .28) 40%, rgba(14, 9, 6, .38) 100%); }

/* ---------- Shared glass for shell elements (same recipe as glass.css) ---------- */
.rail, .dock, .media-card, .rooms-card, .light-tile, .glance, .empty-room, .weather-compact {
  position: relative;
  isolation: isolate;
  background: var(--glass);
  -webkit-backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  border: 0;
  box-shadow:
    inset 0 0 0 1px var(--rim-low),
    inset calc(var(--sx, 0) * 2.5px) calc(var(--sy, 1) * 2.5px) 2px -1px var(--bevel-hi),
    inset calc(var(--sx, 0) * -3px) calc(var(--sy, 1) * -3px) 6px -2px var(--bevel-lo),
    inset 0 0 26px var(--thick),
    calc(var(--sx, 0) * 4px) calc(var(--sy, 1) * 4px + 3px) 8px -2px var(--contact),
    calc(var(--sx, 0) * 16px) calc(var(--sy, 1) * 16px + 12px) 26px -10px var(--contact),
    calc(var(--sx, 0) * 34px) calc(var(--sy, 1) * 34px + 30px) 70px -20px var(--drop);
}
.rail::before, .dock::before, .media-card::before, .rooms-card::before, .light-tile::before, .glance::before, .empty-room::before, .weather-compact::before {
  content: ''; position: absolute; inset: 0; border-radius: inherit; padding: 1.6px; pointer-events: none; z-index: 3;
  background: conic-gradient(from calc(var(--ang, 315deg) - 90deg),
    var(--rim-low) 0deg, var(--rim) 62deg, var(--rim) 118deg, var(--rim-low) 175deg,
    transparent 215deg, var(--rim-low) 290deg, var(--rim-soft) 330deg, var(--rim-low) 360deg);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude;
}
.rail::after, .dock::after, .media-card::after, .rooms-card::after, .light-tile::after, .glance::after, .empty-room::after, .weather-compact::after {
  content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 0;
  background: radial-gradient(360px circle at var(--px, 20%) var(--py, -30%), var(--spec) 0%, transparent 60%), linear-gradient(180deg, var(--sheen) 0%, transparent 34%);
  mix-blend-mode: normal;
}
.rail > *, .dock > *, .media-card > *, .rooms-card > *, .light-tile > *, .glance > *, .empty-room > *, .weather-compact > * { position: relative; z-index: 1; }

/* Depth: panels are slabs that lean toward the pointer and sink when pressed. */
.tiltable { transform: translateZ(0) scale(var(--press, 1)); }
.tiltable.pressed { --press: .978; }
.dock, .rail { box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 0 22px var(--thick), calc(var(--sx, 0) * 4px) calc(var(--sy, 1) * 4px + 3px) 8px -2px var(--contact), calc(var(--sx, 0) * 30px) calc(var(--sy, 1) * 30px + 26px) 60px -16px var(--drop); }

/* ---------- Rail (appearance + backdrop) ---------- */
.rail { position: sticky; top: 24px; align-self: start; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 9px; border-radius: 999px; }
.rail-divider { width: 22px; height: 1px; background: var(--rim-low); margin: 2px 0; }
.theme-button {
  width: 44px; height: 44px; border-radius: 50%; border: 0; display: grid; place-items: center;
  background: var(--well); box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
}
@media (hover: hover) { .theme-button:hover { background: var(--well-hover); } }
.swatch {
  width: 34px; height: 34px; border-radius: 50%; border: 0; padding: 0; background-size: cover; background-position: center;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .45), 0 2px 6px rgba(0, 0, 0, .18);
}
.swatch.selected { box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .5), 0 0 0 2.5px var(--glass-strong), 0 0 0 4.5px var(--fg); }
.swatch-sky { background: radial-gradient(70% 70% at 20% 20%, #9be7ff, transparent 70%), radial-gradient(70% 70% at 90% 90%, #ff8fb1, transparent 70%), #7b5cff; }
.swatch-stone { background: linear-gradient(160deg, #e7e3dc, #a8a299); }
.dark .swatch-stone { background: linear-gradient(160deg, #5a514a, #1f1a16); }
.swatch-coffee { background: radial-gradient(70% 70% at 30% 20%, #fbf1e4, transparent 70%), linear-gradient(160deg, #d8bfa2, #a87d58); }
.dark .swatch-coffee { background: radial-gradient(70% 70% at 30% 20%, rgba(214, 156, 96, .8), transparent 70%), linear-gradient(160deg, #4a2f20, #160d09); }

/* ---------- Main and header ---------- */
main { min-width: 0; width: 100%; max-width: 1480px; display: flex; flex-direction: column; container-type: inline-size; }
.page-header { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin: 4px 4px 26px; }
.date { font-size: 15px; font-weight: 600; color: var(--muted); margin-bottom: 6px; }
h1 { font-size: 40px; font-weight: 700; letter-spacing: -.035em; line-height: 1.05; margin: 0; text-wrap: balance; }
.summary { color: var(--muted); font-size: 15px; margin-top: 8px; }
.header-right { display: flex; align-items: flex-end; gap: 14px; }
.clock { font-size: 64px; line-height: .9; font-weight: 300; letter-spacing: -.045em; font-variant-numeric: tabular-nums; margin-right: 4px; }
.weather-compact {
  display: grid; grid-template-columns: auto auto; align-items: center; gap: 0 8px; text-align: left;
  padding: 10px 16px 10px 12px; border-radius: 22px; color: var(--fg);
}
@media (hover: hover) { .weather-compact:hover:not(:disabled) { background: var(--glass-strong); } }
.weather-compact ha-icon { --mdc-icon-size: 26px; color: var(--active); filter: drop-shadow(0 2px 6px var(--glow)); }
.weather-temperature { font-size: 22px; font-weight: 600; letter-spacing: -.03em; white-space: nowrap; font-variant-numeric: tabular-nums; }
.weather-description { grid-column: 1 / -1; color: var(--muted); font-size: 12px; margin-top: 2px; white-space: nowrap; }

/* ---------- Bento ---------- */
.bento { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 20px; align-items: stretch; }
.bento > * { grid-column: span 4; min-width: 0; }
.bento > .lights-section, .bento > .glances, .bento > .empty-room { grid-column: 1 / -1; }
flatwhite-coffee-card, .media-card { min-height: 380px; }
/* Overview composition: weather wide beside the rooms; listening, coffee and TV; lights; dishwasher, car, vacuum. */
.bento > flatwhite-weather-card { order: 1; grid-column: span 8; }
.bento > .rooms-card { order: 2; }
.bento > .media-card { order: 3; } .bento > flatwhite-coffee-card { order: 4; } .bento > flatwhite-tv-card { order: 5; }
.bento > .lights-section { order: 6; }
.bento > flatwhite-dishwasher-card { order: 7; } .bento > flatwhite-tesla-card { order: 8; } .bento > flatwhite-vacuum-card { order: 9; }
/* Stevens: energy takes the coffee slot; with no speakers or coffee, the vacuum joins energy and the TV in the second row. */
.bento > flatwhite-energy-card { order: 4; }
.bento:not(.room-page):not(:has(> flatwhite-coffee-card)) > flatwhite-vacuum-card { order: 5; }
.bento > .glances { order: 10; }
/* The printer is a fourth appliance. With four, the appliance row is four across on a wide screen and
 * two-by-two otherwise (dishwasher + car, vacuum + printer), so no card is ever left alone on a row. */
.bento > flatwhite-printer-card { order: 9; }
.bento:not(.room-page):has(> flatwhite-printer-card) > :is(flatwhite-dishwasher-card, flatwhite-tesla-card, flatwhite-vacuum-card, flatwhite-printer-card) { grid-column: span 6; }
@container (min-width: 1360px) { .bento:not(.room-page):has(> flatwhite-printer-card) > :is(flatwhite-dishwasher-card, flatwhite-tesla-card, flatwhite-vacuum-card, flatwhite-printer-card) { grid-column: span 3; } }
.bento.room-page > flatwhite-printer-card { grid-column: span 6; }
/* Network: beside the lights on the overview, spanning from the Lights heading to the bottom of the tiles
 * (the tiles stretch to meet it); a full-width strip when the overview drops to two columns. */
.bento > flatwhite-network-card { order: 6; }
.bento:not(.room-page):has(> flatwhite-network-card) > .lights-section { grid-column: span 8; display: flex; flex-direction: column; }
.bento:not(.room-page):has(> flatwhite-network-card) > .lights-section > .lights-grid { flex: 1; grid-auto-rows: 1fr; }
@container (max-width: 1060px) {
  .bento:not(.room-page):has(> flatwhite-network-card) > .lights-section { grid-column: 1 / -1; }
  .bento:not(.room-page) > flatwhite-network-card { grid-column: 1 / -1; }
}
.bento.room-page > * { grid-column: span 6; }
.bento.room-page > .lights-section, .bento.room-page > .glances, .bento.room-page > .empty-room, .bento.room-page > :only-child { grid-column: 1 / -1; }
.bento.room-page > .lights-section { order: 9; }

/* ---------- Listening ---------- */
.media-card { border-radius: 34px; padding: 24px; display: flex; flex-direction: column; min-width: 0; }
.media-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
h2 { font-size: 20px; letter-spacing: -.022em; font-weight: 650; margin: 0; }
/* legacy select kept for reference */
.media-selector {
  max-width: 170px; border: 0; color: var(--fg); background: var(--well); font-size: 13px; font-weight: 600;
  padding: 8px 12px; border-radius: 999px; text-overflow: ellipsis; box-shadow: inset 0 0 0 1px var(--rim-low);
}
.media-selector option { background: #fff; color: #12161d; }
.media-display { display: flex; align-items: center; gap: 18px; margin: 26px 0 20px; min-width: 0; }
.album { flex: 0 0 96px; height: 96px; display: grid; place-items: center; background: var(--well); border-radius: 22px; overflow: hidden; box-shadow: 0 14px 28px -14px var(--drop), inset 0 0 0 1px var(--rim-low); }
.album img { width: 100%; height: 100%; object-fit: cover; }
.album-fallback { color: var(--muted); display: grid; place-items: center; }
.album-fallback ha-icon { --mdc-icon-size: 38px; }
.track { min-width: 0; }
.track-title { font-size: 21px; letter-spacing: -.025em; font-weight: 650; line-height: 1.22; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.track-artist { color: var(--muted); font-size: 14px; margin-top: 6px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.transport { display: flex; align-items: center; justify-content: center; gap: 22px; margin: auto 0 18px; }
.transport .icon-button { width: 48px; height: 48px; border-radius: 50%; border: 0; background: transparent; display: grid; place-items: center; }
@media (hover: hover) { .transport .icon-button:hover:not(:disabled) { background: var(--well); } }
.transport ha-icon { --mdc-icon-size: 28px; }
.play-button {
  width: 64px; height: 64px; border-radius: 50%; border: 0; display: grid; place-items: center;
  background: var(--raised); color: var(--fg);
  box-shadow: inset 0 1px 0 var(--rim), inset 0 0 0 1px var(--rim-low), 0 12px 26px -12px var(--drop);
}
.play-button ha-icon { --mdc-icon-size: 30px; }
.volume { display: flex; align-items: center; gap: 12px; color: var(--muted); }
.volume input { flex: 1; min-width: 0; --h: 10px; }
.volume-value { font-size: 12px; font-weight: 600; min-width: 34px; text-align: right; font-variant-numeric: tabular-nums; }
.open-player { align-self: center; margin-top: 14px; font-size: 12px; font-weight: 600; border: 0; background: none; color: var(--muted); padding: 6px 10px; border-radius: 999px; }
@media (hover: hover) { .open-player:hover { background: var(--well); color: var(--fg); } }

/* ---------- Lights ---------- */
.lights-section { margin-top: 6px; }
.section-heading { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; margin: 0 6px 14px; }
.section-heading h2 { font-size: 22px; }
.section-heading > span { font-size: 14px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; }
.lights-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(176px, 1fr)); gap: 16px; }
.light-tile { border-radius: 30px; padding: 16px; min-height: 172px; display: flex; flex-direction: column; overflow: hidden; }
.tile-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; margin-bottom: 14px; }
.power-toggle {
  width: 50px; height: 50px; border-radius: 50%; border: 0; display: grid; place-items: center; color: var(--fg);
  background: var(--well); box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
}
.power-toggle ha-icon { --mdc-icon-size: 24px; }
@media (hover: hover) { .power-toggle:hover:not(:disabled) { background: var(--well-hover); } }
.device-state { font-size: 13px; font-weight: 600; color: var(--muted); padding-top: 6px; font-variant-numeric: tabular-nums; }
.device-name { color: var(--fg); font-size: 16px; line-height: 1.22; font-weight: 650; letter-spacing: -.018em; text-align: left; border: 0; background: transparent; padding: 0; }
@media (hover: hover) { .device-name:hover { text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; } }
.brightness { display: flex; align-items: center; margin-top: auto; padding-top: 14px; min-width: 0; }
.brightness input { width: 100%; min-width: 0; --fill: var(--track); }
.level { display: none; }
.plug-caption { font-size: 12px; color: var(--muted); padding-top: 14px; margin-top: auto; }
.light-tile.on { background: linear-gradient(165deg, rgba(255, 200, 120, .5) 0%, rgba(255, 200, 120, .12) 58%, transparent 100%), var(--glass-strong); }
.dark .light-tile.on { background: linear-gradient(165deg, rgba(255, 178, 80, .34) 0%, rgba(255, 178, 80, .08) 58%, transparent 100%), var(--glass-strong); }
.light-tile.on .power-toggle { background: var(--active); color: var(--active-fg); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .6), 0 0 0 1px rgba(255, 255, 255, .2), 0 10px 26px -6px var(--glow); }
.light-tile.on .brightness input { --fill: var(--active); }
.light-tile.on {
  box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 0 22px var(--thick),
    calc(var(--sx, 0) * 3px) calc(var(--sy, 1) * 3px + 2px) 6px -2px var(--contact),
    0 22px 60px -16px var(--glow), 0 6px 22px -10px var(--glow);
}
.light-tile.on::after {
  background: radial-gradient(160px circle at 41px 41px, rgba(255, 196, 110, .9), transparent 70%), radial-gradient(360px circle at var(--px, 20%) var(--py, -30%), var(--spec) 0%, transparent 60%);
}
.light-tile.on .device-state { color: var(--fg); }

/* ---------- Glances, empty, errors ---------- */
.glances { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
.glance { display: flex; align-items: center; gap: 12px; text-align: left; color: var(--fg); padding: 16px 18px; border-radius: 26px; min-width: 0; }
.glance-icon { color: var(--muted); }
.glance-name { font-size: 12px; color: var(--muted); display: block; }
.glance-state { font-size: 15px; font-weight: 650; margin-top: 3px; }
.glance-detail { margin-left: auto; font-size: 12px; color: var(--muted); max-width: 35%; overflow-wrap: anywhere; }
.empty-room { padding: 72px 20px; text-align: center; color: var(--muted); border-radius: 34px; }
.empty-room ha-icon { --mdc-icon-size: 44px; margin-bottom: 16px; }
.empty-room h2 { color: var(--fg); }
.empty-room p { font-size: 15px; }
.service-error { margin-top: 18px; padding: 14px 18px; border-radius: 20px; background: #a3321f; color: #fff; font-size: 14px; font-weight: 600; }

/* ---------- Room dock ---------- */
.dock {
  position: sticky; bottom: 28px; z-index: 5; align-self: center; margin-top: 30px;
  display: flex; gap: 4px; padding: 6px; border-radius: 999px; max-width: 100%; overflow-x: auto; scrollbar-width: none;
}
/* Short pages (a room with one or two cards): the page column fills the screen and the dock sits at its foot,
 * so it stays at the bottom everywhere instead of riding up under the last card. */
main { align-self: stretch; }
main > .dock { margin-top: auto; }
main > :has(+ .dock) { margin-bottom: 30px; }
/* The hidden error line sits between the cards and the dock, so the cards keep their own gap. */
main > .bento { margin-bottom: 30px; }
/* The dock floats over scrolling content: denser frost so cards passing underneath don't show as dark patches behind the names. */
.dock { background: var(--glass-strong); -webkit-backdrop-filter: blur(40px) saturate(160%); backdrop-filter: blur(40px) saturate(160%); }
.dock::-webkit-scrollbar { display: none; }
.nav-item {
  -webkit-appearance: none; appearance: none; box-shadow: none; -webkit-tap-highlight-color: transparent;
  flex-shrink: 0; border: 0; background: transparent; color: var(--fg); min-height: 44px; padding: 0 18px;
  border-radius: 999px; display: inline-flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 600; letter-spacing: -.01em; white-space: nowrap;
}
@media (hover: hover) { .nav-item:hover:not(.active) { background: var(--well); } }
.nav-item.active { background: transparent; }
.dock > .dock-pill {
  position: absolute; z-index: 0; top: 6px; height: 44px; left: 0; width: 0; border-radius: 999px; pointer-events: none;
  background: var(--raised);
  box-shadow: inset 0 1px 0 var(--rim), inset 0 0 0 1px var(--rim-low), inset 0 -6px 12px -8px rgba(255, 255, 255, .5), 0 8px 18px -8px var(--drop), 0 1px 3px var(--contact);
}
.dock > .nav-item { z-index: 1; }
.room-count {
  min-width: 18px; height: 18px; border-radius: 999px; padding: 0 5px; display: inline-grid; place-items: center;
  font-size: 11px; font-weight: 700; background: var(--active); color: var(--active-fg); font-variant-numeric: tabular-nums;
}
.room-count:empty { display: none; }

/* ---------- Responsive (by available width, not device) ---------- */
@container (max-width: 1060px) {
  .bento > * { grid-column: span 6; }
  .bento > flatwhite-weather-card { grid-column: 1 / -1; }
  .clock { font-size: 52px; }
}
@container (max-width: 680px) {
  .bento.bento > *, .bento.room-page > * { grid-column: 1 / -1; }
  h1 { font-size: 30px; }
  .clock { display: none; }
  .page-header { flex-wrap: wrap; align-items: flex-start; }
}
@media (max-width: 760px) {
  .home { grid-template-columns: minmax(0, 1fr); padding: 16px 14px; gap: 12px; }
  .rail { position: static; flex-direction: row; justify-self: end; padding: 6px; }
  .rail-divider { width: 1px; height: 22px; margin: 0 2px; }
  .theme-button { width: 38px; height: 38px; }
  .swatch { width: 30px; height: 30px; }
  .lights-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .dock { bottom: 16px; }
}

@media (prefers-reduced-motion: no-preference) {
  .backdrop-view > * { transition: opacity .9s cubic-bezier(.2, .8, .2, 1); }
  .tiltable { transition: transform .65s cubic-bezier(.16, 1, .3, 1), background .45s cubic-bezier(.2, .8, .2, 1), box-shadow .6s cubic-bezier(.16, 1, .3, 1); }
  .tiltable.pressed { transition-duration: .12s; }
  .power-toggle, .nav-item, .theme-button, .swatch, .weather-compact, .open-player, .transport .icon-button, .play-button {
    transition: background-color .25s cubic-bezier(.2, .8, .2, 1), color .25s, box-shadow .35s cubic-bezier(.2, .8, .2, 1), transform .2s;
  }
  button:active:not(:disabled) { transform: scale(.95); }
}

/* ---------- Speaker picker and now-playing glow ---------- */
.media-card { overflow: hidden; }
.media-card > .media-glow {
  position: absolute; inset: -20%; width: 140%; height: 140%; object-fit: cover; z-index: 0; pointer-events: none;
  /* A tint from the cover, never a wash: brightened, and fading out down the card so the glass keeps its colour. */
  filter: blur(54px) saturate(1.8) brightness(1.45); opacity: .32;
  -webkit-mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, .5) 40%, transparent 72%); mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, .5) 40%, transparent 72%);
}
.dark .media-card > .media-glow { filter: blur(54px) saturate(1.6) brightness(1); opacity: .3; }
@media (prefers-reduced-motion: no-preference) { .media-card > .media-glow { transition: opacity .6s ease; } }
.speakers { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 4px; padding: 4px; margin-top: 16px; border-radius: 22px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.speaker {
  -webkit-appearance: none; appearance: none; border: 0; background: transparent; color: var(--muted);
  display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 10px 6px 8px; border-radius: 18px; min-width: 0; font-size: 12px; font-weight: 600;
}
.speaker-photo { height: 40px; width: 56px; object-fit: contain; flex: none; filter: drop-shadow(0 4px 5px rgba(0, 0, 0, .24)); }
.speaker-name { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
@media (hover: hover) { .speaker:hover:not(.selected) { background: var(--well-hover); } }
.speaker.selected { background: var(--raised); color: var(--fg); box-shadow: inset 0 1px 0 var(--rim), 0 6px 16px -8px var(--drop); }
.speaker.playing .speaker-name::after { content: ''; display: inline-block; width: 6px; height: 6px; margin-left: 6px; border-radius: 50%; background: var(--active); vertical-align: middle; box-shadow: 0 0 8px var(--glow); }
.media-display { margin: 20px 0 18px; }

/* ---------- Live activities ---------- */
.activities { display: flex; gap: 10px; margin: -8px 0 24px; overflow-x: auto; padding: 4px 4px 12px; scrollbar-width: none; }
.activities::-webkit-scrollbar { display: none; }
.activity {
  position: relative; isolation: isolate; flex: none; display: flex; align-items: center; gap: 4px; padding: 6px; border-radius: 999px;
  background: var(--glass); -webkit-backdrop-filter: blur(26px) saturate(190%); backdrop-filter: blur(26px) saturate(190%);
  box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 1px 0 var(--rim-soft), 0 2px 4px -1px var(--contact), 0 14px 30px -14px var(--drop);
}
.activity-main { -webkit-appearance: none; appearance: none; border: 0; background: none; display: flex; align-items: center; gap: 12px; padding: 0 12px 0 0; text-align: left; max-width: 280px; }
.activity-icon { width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; flex: none; color: #fff; background: var(--tone); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .45), 0 6px 16px -6px var(--tone); }
.activity-icon ha-icon { --mdc-icon-size: 24px; }
.activity-icon.art { background: var(--well); overflow: hidden; }
.activity-icon.art img { width: 100%; height: 100%; object-fit: cover; }
.activity-text { display: grid; min-width: 0; }
.activity-title { font-size: 15px; font-weight: 650; letter-spacing: -.015em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; }
.activity-detail { font-size: 12.5px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.activity-control { -webkit-appearance: none; appearance: none; width: 42px; height: 42px; border-radius: 50%; border: 0; display: grid; place-items: center; background: var(--well); color: var(--fg); box-shadow: inset 0 0 0 1px var(--rim-low); margin-right: 2px; }
@media (hover: hover) { .activity-control:hover { background: var(--well-hover); } }
.tone-amber { --tone: #ff9f0a; } .tone-blue { --tone: #0a84ff; } .tone-teal { --tone: #30b0c7; } .tone-green { --tone: #30d158; }
.tone-red { --tone: #ff453a; } .tone-indigo { --tone: #5e5ce6; } .tone-crema { --tone: #b9814a; } .tone-media { --tone: rgba(0, 0, 0, .3); }

/* ---------- Rooms overview ---------- */
.rooms-card { border-radius: 34px; padding: 22px 16px 14px 22px; display: flex; flex-direction: column; min-width: 0; }
.rooms-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; padding-right: 8px; margin-bottom: 8px; }
.rooms-summary { font-size: 13px; font-weight: 600; color: var(--muted); }
.rooms-list { display: grid; align-content: start; flex: 1; overflow-y: auto; scrollbar-width: none; margin-right: -6px; padding-right: 6px; }
.rooms-list::-webkit-scrollbar { display: none; }
.room-row { display: flex; align-items: center; gap: 8px; padding: 5px 0; }
.room-row + .room-row { border-top: 1px solid var(--rim-low); }
.room-open { -webkit-appearance: none; appearance: none; flex: 1; min-width: 0; border: 0; background: none; display: flex; align-items: center; gap: 12px; padding: 4px 6px 4px 0; text-align: left; border-radius: 14px; }
@media (hover: hover) { .room-open:hover .room-name { text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; } }
.room-icon {
  width: 34px; height: 34px; flex: none; border-radius: 11px; display: grid; place-items: center; color: #fff;
  background: linear-gradient(160deg, color-mix(in srgb, var(--room) 82%, #fff), var(--room));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .45), 0 4px 10px -4px var(--room);
}
.room-icon ha-icon { --mdc-icon-size: 19px; }
.room-row:not(.lit):not(.busy) .room-icon { filter: saturate(.35) brightness(1.05); opacity: .8; }
.room-text { display: grid; min-width: 0; }
.room-name { font-size: 15px; font-weight: 650; letter-spacing: -.015em; }
.room-detail { font-size: 12.5px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.room-lights {
  min-width: 26px; height: 22px; padding: 0 7px; border-radius: 999px; display: inline-grid; place-items: center; flex: none;
  font-size: 12px; font-weight: 700; color: var(--active-fg); background: var(--active); box-shadow: 0 4px 12px -4px var(--glow); font-variant-numeric: tabular-nums;
}
.room-toggle {
  -webkit-appearance: none; appearance: none; width: 36px; height: 36px; flex: none; border-radius: 50%; border: 0; display: grid; place-items: center;
  color: var(--muted); background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low);
}
.room-toggle ha-icon { --mdc-icon-size: 19px; }
@media (hover: hover) { .room-toggle:hover:not(:disabled) { background: var(--well-hover); color: var(--fg); } }
.room-toggle.on { color: var(--active-fg); background: var(--active); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .55), 0 6px 16px -6px var(--glow); }

.speaker-glyph { height: 40px; display: grid; place-items: center; color: var(--muted); }
.speaker-glyph ha-icon { --mdc-icon-size: 30px; }
.speaker-photo[hidden], .speaker-glyph[hidden] { display: none; }

/* Rooms sits beside the weather: let the weather set the row's height and scroll the room list inside it. */
.bento > .rooms-card { height: 0; min-height: 100%; }
.rooms-list { min-height: 0; }
@container (max-width: 680px) { .bento > .rooms-card { height: auto; min-height: 0; } }

@media (prefers-reduced-transparency: reduce) {
  .rail, .dock, .media-card, .rooms-card, .light-tile, .glance, .empty-room, .weather-compact, .activity { -webkit-backdrop-filter: none; backdrop-filter: none; }
}

/* Lensed glass (Chromium; see lens.ts): the backdrop is bent at the rim, so the material can be
 * clearer than the frosted fallback and still read as a solid slab. */
/* Same density as the frosted fallback: cards scrolling underneath must never read as shapes behind the names. */
.dock.lensed { background: var(--glass-strong); }

/* ---------- Polish pass ---------- */
/* Lights fill whole rows (8 lights → 4 + 4, never 6 + an orphan 2). Narrow screens keep their own columns. */
@container (min-width: 900px) { .lights-grid { grid-template-columns: repeat(var(--cols, 6), minmax(0, 1fr)); } }
/* An off light's empty track reads as a disabled bar; keep it, but quieter. */
.light-tile:not(.on) .brightness { opacity: .5; }
/* Every card title the same size as the appliance cards. */
.media-card h2 { font-size: 22px; letter-spacing: -.02em; }
/* Listening: the track sits in the middle of the space instead of leaving a hole above the controls. */
.media-display { margin: auto 0; }
.album { flex-basis: 112px; height: 112px; border-radius: 24px; }
.transport { margin: 0 0 18px; }
/* The live strip fades out at the edge instead of chopping a capsule in half. */
.activities { -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 56px), transparent); mask-image: linear-gradient(90deg, #000 calc(100% - 56px), transparent); padding-right: 56px; }
.room-count { font-size: 12px; }

/* Door sensor on a light tile (e.g. a wardrobe whose light follows its door). */
.door-chip { align-self: flex-start; margin-top: 6px; font-size: 12px; font-weight: 600; color: var(--muted); display: inline-flex; align-items: center; gap: 5px; }
.door-chip::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor; opacity: .55; }
.door-chip.open { color: #c46f00; }
.door-chip.open::before { background: #ff9f0a; opacity: 1; box-shadow: 0 0 0 3px rgba(255, 159, 10, .2); }

/* ---------- Needs attention ---------- */
.attention { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: -10px 0 18px; padding: 0 4px; }
.attention[hidden] { display: none; }
.attention-label { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: var(--muted); margin-right: 4px; }
.attention-label ha-icon { --mdc-icon-size: 16px; }
.attention-chip {
  -webkit-appearance: none; appearance: none; border: 0; font: inherit; color: var(--fg); text-align: left; cursor: pointer;
  display: inline-flex; align-items: center; gap: 8px; padding: 5px 14px 5px 5px; border-radius: 999px;
  background: var(--glass); -webkit-backdrop-filter: blur(22px) saturate(180%); backdrop-filter: blur(22px) saturate(180%);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--tone) 45%, transparent), inset 0 1px 0 var(--rim-soft), 0 10px 24px -14px var(--drop);
}
.att-icon { width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; flex: none; color: #fff; background: var(--tone); }
.att-icon ha-icon { --mdc-icon-size: 17px; }
.att-text { display: grid; min-width: 0; }
.att-title { font-size: 13px; font-weight: 650; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 260px; }
.att-detail { font-size: 11.5px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 260px; }

/* ---------- Room scenes and readings ---------- */
.scenes-card { position: relative; }
.scenes-card {
  isolation: isolate; border-radius: 30px; padding: 20px; display: grid; gap: 14px; align-content: start;
  background: var(--glass); -webkit-backdrop-filter: blur(26px) saturate(190%) brightness(1.04); backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 1px 0 var(--rim-soft), 0 3px 8px -2px var(--contact), 0 30px 70px -20px var(--drop);
}
.bento > .scenes-card { order: 0; }
.bento.room-page > .scenes-card { grid-column: 1 / -1; }
.scenes-head h2 { margin: 0; }
.scenes { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 10px; }
.scene {
  -webkit-appearance: none; appearance: none; border: 0; font: inherit; color: var(--fg); text-align: left; cursor: pointer;
  display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 20px; min-height: 64px;
  background: var(--well); box-shadow: inset 0 1px 0 var(--rim-low); transition: background .2s ease, transform .2s cubic-bezier(.2,1.4,.4,1);
}
.scene:active:not(:disabled) { transform: scale(.97); }
@media (hover: hover) { .scene:hover:not(:disabled) { background: var(--well-hover); } }
.scene-icon { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; flex: none; background: var(--raised); }
.scene-icon ha-icon { --mdc-icon-size: 22px; }
.scene.on .scene-icon, .scene.running .scene-icon { background: var(--active); color: var(--active-fg); box-shadow: 0 0 22px var(--glow); }
.scene-text { display: grid; gap: 1px; min-width: 0; }
.scene-name { font-size: 15px; font-weight: 650; }
.scene-detail { font-size: 12px; color: var(--muted); }
.scene-detail:empty { display: none; }
.readings { display: flex; flex-wrap: wrap; gap: 8px; }
.reading {
  -webkit-appearance: none; appearance: none; border: 0; font: inherit; color: var(--fg); cursor: pointer; text-align: left;
  display: inline-flex; align-items: center; gap: 8px; padding: 7px 14px 7px 8px; border-radius: 999px; background: var(--well);
}
.reading-icon { width: 28px; height: 28px; display: grid; place-items: center; border-radius: 50%; background: var(--raised); }
.reading-icon ha-icon { --mdc-icon-size: 16px; }
.reading-text { display: grid; }
.reading-value { font-size: 14px; font-weight: 650; font-variant-numeric: tabular-nums; }
.reading-name { font-size: 11px; color: var(--muted); }

/* ---------- School ---------- */
.bento > flatwhite-school-card { order: 3; grid-column: 1 / -1; }
.bento > flatwhite-screen-time-card { order: 5; }

/* ---------- Wall screens ---------- */
.home.wall .rail { display: none; }
.home.wall { grid-template-columns: minmax(0, 1fr); }
.home.lite .backdrop-view { filter: none; }
.night {
  -webkit-appearance: none; appearance: none; border: 0; font: inherit; cursor: pointer;
  position: fixed; inset: 0; z-index: 50; display: grid; place-content: center; justify-items: center; gap: 10px;
  background: #000; color: #b9a99a; text-align: center;
}
.night[hidden] { display: none; }
.night-time { font-size: clamp(120px, 24vw, 300px); font-weight: 250; letter-spacing: -.04em; line-height: .9; font-variant-numeric: tabular-nums; }
.night-date { font-size: clamp(20px, 3vw, 32px); font-weight: 500; opacity: .7; }
.night-note { font-size: clamp(16px, 2.2vw, 24px); opacity: .55; }
.night-note:empty { display: none; }
@container (max-width: 680px) {
  .attention { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; margin-right: -14px; padding: 2px 14px 6px 4px; }
  .attention::-webkit-scrollbar { display: none; }
  .attention-label { display: none; }
  .attention-chip { flex: none; }
}

/* ---------- Who's home ---------- */
.people { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.people[hidden] { display: none; }
.person {
  -webkit-appearance: none; appearance: none; border: 0; font: inherit; cursor: pointer; color: var(--fg);
  display: inline-flex; align-items: center; gap: 7px; padding: 3px 12px 3px 3px; border-radius: 999px;
  background: var(--well); font-size: 12.5px; font-weight: 600;
}
.avatar { width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; background: var(--raised) center / cover no-repeat; font-size: 11px; font-weight: 700; color: var(--muted); opacity: .6; filter: grayscale(1); }
.person.is-home .avatar { opacity: 1; filter: none; box-shadow: 0 0 0 2px #30d158; }
.person-where { color: var(--muted); font-weight: 500; }

/* ---------- Comfort ---------- */
.bento > .comfort-card { order: 7; grid-column: 1 / -1; }
.comfort-card {
  isolation: isolate; border-radius: 30px; padding: 16px 20px; display: grid; gap: 12px;
  background: var(--glass); -webkit-backdrop-filter: blur(26px) saturate(190%) brightness(1.04); backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 1px 0 var(--rim-soft), 0 3px 8px -2px var(--contact), 0 30px 70px -20px var(--drop);
}
.comfort-head { display: flex; align-items: center; gap: 8px; color: var(--muted); }
.comfort-head h2 { margin: 0; font-size: 17px; color: var(--fg); }
.comfort-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(118px, 1fr)); gap: 8px; }
.comfort-tile {
  -webkit-appearance: none; appearance: none; border: 0; font: inherit; color: var(--fg); cursor: pointer; text-align: left;
  display: grid; gap: 2px; padding: 10px 12px; border-radius: 18px; background: var(--well);
}
.comfort-name { font-size: 12px; font-weight: 650; color: var(--muted); }
.comfort-temp { font-size: 22px; font-weight: 650; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.comfort-hum { font-size: 11.5px; color: var(--muted); min-height: 1em; }
.comfort-tile.warmest { box-shadow: inset 0 0 0 1.5px #ff9f0a; }
.comfort-tile.warmest .comfort-temp { color: #d97706; }
.comfort-tile.coolest { box-shadow: inset 0 0 0 1.5px #0a84ff; }
.comfort-tile.coolest .comfort-temp { color: #2563eb; }
.comfort-tile.outdoor { background: transparent; box-shadow: inset 0 0 0 1px var(--rim-low); }

.scene.armed { box-shadow: inset 0 0 0 2px var(--active); }
.scene.armed .scene-detail { color: var(--fg); font-weight: 650; }
.bento:not(.room-page) > .scenes-card { grid-column: 1 / -1; }

/* Wall screens: an at-a-glance overview. Weather, solar, battery, grid; then quick actions and lights. */
.wall-glance { display: none; }
.home.wall .bento:not(.room-page) > .wall-glance { display: grid; order: -1; grid-column: 1 / -1; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 12px; }
.gl-tile {
  -webkit-appearance: none; appearance: none; border: 1px solid var(--border); font: inherit; color: var(--fg); text-align: left; cursor: pointer;
  display: flex; align-items: center; gap: 14px; min-height: 104px; padding: 16px 18px; border-radius: 24px; background: var(--panel);
}
.gl-icon { width: 52px; height: 52px; flex: none; border-radius: 50%; display: grid; place-items: center; background: var(--well); }
.gl-icon ha-icon { --mdc-icon-size: 28px; }
.gl-text { display: grid; gap: 1px; min-width: 0; }
.gl-label { font-size: 12px; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: var(--muted); }
.gl-value { font-size: 34px; font-weight: 700; letter-spacing: -.03em; line-height: 1.05; font-variant-numeric: tabular-nums; }
.gl-detail { font-size: 13px; color: var(--muted); }
.gl-icon[data-feel="hot"] { background: #ff9f0a; color: #fff; }
.gl-icon[data-feel="cold"] { background: #0a84ff; color: #fff; }
.glance-solar .gl-icon { background: #ffb340; color: #fff; }
.glance-battery .gl-icon { background: #30d158; color: #fff; }
.glance-battery .gl-icon[data-level="low"] { background: #ff9f0a; }
.gl-icon[data-flow="in"] { background: #ff6961; color: #fff; }
.gl-icon[data-flow="out"] { background: #30d158; color: #fff; }
/* The full cards stay below the glance row and quick actions; the big weather card goes last since the glance row covers it. */
.home.wall .bento:not(.room-page) > flatwhite-weather-card { order: 11; }
.home.wall .bento:not(.room-page) > .rooms-card { display: none; }
.home.wall .bento:not(.room-page) > flatwhite-vacuum-card { order: 1; }
.home.wall .page-header h1, .home.wall .page-header .summary { display: none; }
.home.wall .page-header { margin-bottom: 14px; align-items: center; }
.home.wall .page-header .clock { font-size: 34px; }
.home.wall .activities { display: none; }

/* Glance tiles, second pass: icon and number on top, the detail line below at full width. */
.home.wall .bento:not(.room-page) > .wall-glance { grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; }
.gl-tile { display: flex; flex-direction: column; align-items: stretch; justify-content: flex-start; gap: 8px; min-height: 0; padding: 14px 16px; }
.gl-top { display: flex; align-items: center; gap: 12px; }
.gl-text { display: grid; gap: 0; min-width: 0; }
.gl-icon { width: 46px; height: 46px; }
.gl-value { font-size: 30px; white-space: nowrap; }
.gl-detail { font-size: 13px; line-height: 1.35; color: var(--muted); margin: 0; }
.gl-next { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; padding-top: 8px; border-top: 1px solid var(--border); }
.gl-next[hidden] { display: none; }
.gl-next ha-icon { --mdc-icon-size: 18px; flex: none; }
.glance-sea .gl-icon { background: #32ade6; color: #fff; }
.glance-sea .gl-icon[data-sea="0"] { background: #30d158; }
.glance-sea .gl-icon[data-sea="2"] { background: #ff9f0a; }
.glance-sea .gl-icon[data-sea="3"] { background: #ff453a; }
@container (min-width: 900px) { .home.wall .bento:not(.room-page) > .wall-glance { grid-template-columns: repeat(5, minmax(0, 1fr)); } }
/* Wall screens: one header row (date left, clock right), no who's-home or needs-attention up top. */
.home.wall .people, .home.wall .attention { display: none; }
.home.wall .page-header { margin: 0 4px 10px; }
.home.wall .page-header .date { font-size: 20px; font-weight: 650; color: var(--fg); }
.home.wall .page-header .clock { font-size: 26px; }
/* Quick actions on a wall screen: coloured icons, tighter tiles. */
.home.wall .scenes { grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); }
.home.wall .scene-icon { background: var(--active); color: var(--active-fg); }

.gl-detail { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.gl-label { white-space: nowrap; }

/* Wall screens, third pass: weather, tomorrow and the sea share one strip across the top; an energy flow card sits beside the quick actions. */
.home.wall .bento:not(.room-page) > .wall-glance {
  display: flex; flex-wrap: wrap; gap: 0; padding: 6px; border-radius: 26px; background: var(--panel); border: 1px solid var(--border);
}
.wall-glance .gl-tile { flex: 1 1 230px; flex-direction: row; align-items: center; gap: 14px; padding: 10px 16px; background: none; border: 0; border-radius: 20px; min-width: 0; }
.wall-glance .gl-tile[hidden] { display: none; }
.wall-glance .gl-tile + .gl-tile { box-shadow: -1px 0 0 var(--border); border-radius: 0; }
.wall-glance .gl-top { flex: none; }
.wall-glance .gl-detail { flex: 1; min-width: 0; white-space: normal; overflow: visible; font-size: 14px; line-height: 1.3; }

.wall-flow { display: none; }
.home.wall .bento:not(.room-page) > .wall-flow {
  display: flex; flex-direction: column; gap: 6px; order: 0; grid-column: span 6; isolation: isolate; border-radius: 30px; padding: 20px;
  background: var(--glass); -webkit-backdrop-filter: blur(26px) saturate(190%) brightness(1.04); backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 1px 0 var(--rim-soft), 0 3px 8px -2px var(--contact), 0 30px 70px -20px var(--drop);
}
.home.wall .bento:not(.room-page):has(> .wall-flow) > .scenes-card { grid-column: span 6; }
.home.wall .bento:not(.room-page):has(> .wall-flow) > .scenes-card .scenes { grid-template-columns: repeat(2, minmax(0, 1fr)); }
@container (max-width: 760px) {
  .home.wall .bento:not(.room-page) > .wall-flow, .home.wall .bento:not(.room-page):has(> .wall-flow) > .scenes-card { grid-column: 1 / -1; }
}
.flow-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.flow-head h2 { margin: 0; }
.flow-rate { font-size: 13px; font-weight: 600; color: var(--muted); padding: 5px 12px; border-radius: 999px; box-shadow: inset 0 0 0 1px var(--rim-low); white-space: nowrap; }
.flow-rate:empty { display: none; }
.flow-rate[data-band="free"], .flow-rate[data-band="cheap"] { color: #1f8a3b; }
.flow-rate[data-band="peak"] { color: #d93a30; }
.flow-stage { position: relative; width: 100%; max-width: 520px; aspect-ratio: 440 / 260; margin: 0 auto; }
.flow-lines { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.flow-line { fill: none; stroke: var(--muted); stroke-opacity: .28; stroke-width: 2; vector-effect: non-scaling-stroke; }
.flow-line.on { stroke-opacity: .7; stroke-width: 2.5; }
.flow-line.on[data-src="solar"], .flow-dot[data-src="solar"] { stroke: #ff9f0a; fill: #ff9f0a; }
.flow-line.on[data-src="grid"], .flow-dot[data-src="grid"] { stroke: #5e8bff; fill: #5e8bff; }
.flow-line.on[data-src="battery"], .flow-dot[data-src="battery"] { stroke: #30d158; fill: #30d158; }
.flow-line { fill: none !important; }
.flow-dot { stroke: none !important; }
.flow-node {
  -webkit-appearance: none; appearance: none; border: 0; background: none; padding: 0; font: inherit; color: var(--fg); cursor: pointer;
  position: absolute; transform: translate(-50%, -50%); width: 84px; height: 84px; display: block;
}
.flow-solar { left: 50%; top: 18.46%; } .flow-grid { left: 14.55%; top: 50%; } .flow-house { left: 85.45%; top: 50%; } .flow-battery { left: 50%; top: 81.54%; }
.flow-ring {
  width: 84px; height: 84px; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px;
  background: var(--glass-strong, #fff); box-shadow: inset 0 0 0 3px var(--ring, var(--muted));
}
.flow-icon { display: grid; place-items: center; color: var(--ring, var(--muted)); }
.flow-icon ha-icon { --mdc-icon-size: 22px; }
.flow-value { font-size: 16px; font-weight: 700; letter-spacing: -.02em; line-height: 1.1; font-variant-numeric: tabular-nums; white-space: nowrap; }
.flow-cap { position: absolute; font-size: 12.5px; font-weight: 600; color: var(--muted); white-space: nowrap; }
.flow-solar .flow-cap, .flow-battery .flow-cap { left: 100%; top: 50%; transform: translateY(-50%); margin-left: 8px; background: var(--glass-strong, #fff); padding: 2px 8px; border-radius: 999px; }
.flow-grid .flow-cap, .flow-house .flow-cap { top: 100%; left: 50%; transform: translateX(-50%); margin-top: 4px; }
.flow-solar { --ring: #ff9f0a; } .flow-solar.idle { --ring: var(--muted); }
.flow-battery { --ring: #30d158; } .flow-battery[data-level="low"] { --ring: #ff9f0a; }
.flow-house { --ring: var(--fg); }
.flow-grid { --ring: #8e8e93; } .flow-grid[data-flow="in"] { --ring: #5e8bff; } .flow-grid[data-flow="out"] { --ring: #30d158; }
.flow-summary { margin: 0; text-align: center; font-size: 14px; font-weight: 600; color: var(--muted); }
.flow-summary[hidden] { display: none; }
/* Rings and caption pills are solid so the lines and dots pass behind them. */
.flow-ring, .flow-solar .flow-cap, .flow-battery .flow-cap { background: #f8f5f0; }
.home.dark .flow-ring, .home.dark .flow-solar .flow-cap, .home.dark .flow-battery .flow-cap { background: #2f2621; }
`;class Ie{host;panels=[];rects=new Map;light={x:0,y:0};target={x:0,y:0};raf=0;dirty=!0;pointerInside=!1;release;canHover=matchMedia("(hover: hover) and (pointer: fine)").matches;still=matchMedia("(prefers-reduced-motion: reduce)").matches;constructor(e){this.host=e;let t=this.restPoint();this.light={...t},this.target={...t},e.addEventListener("pointermove",this.onMove,{passive:!0}),e.addEventListener("pointerleave",this.onLeave,{passive:!0}),e.addEventListener("pointerdown",this.onDown,{passive:!0}),document.addEventListener("scroll",this.invalidate,{passive:!0,capture:!0}),window.addEventListener("resize",this.invalidate,{passive:!0})}destroy(){cancelAnimationFrame(this.raf),this.host.removeEventListener("pointermove",this.onMove),this.host.removeEventListener("pointerleave",this.onLeave),this.host.removeEventListener("pointerdown",this.onDown),document.removeEventListener("scroll",this.invalidate,{capture:!0}),window.removeEventListener("resize",this.invalidate)}setPanels(e){this.panels=e,this.invalidate()}rest(){if(this.release)return;if(this.canHover&&this.pointerInside)return;this.target=this.restPoint(),this.kick()}restPoint(){let e=new Date,t=Math.max(0,Math.min(1,(e.getHours()+e.getMinutes()/60-7)/13));return{x:innerWidth*(0.08+0.84*t),y:-innerHeight*(0.12+0.3*Math.sin(Math.PI*t))}}invalidate=()=>{this.dirty=!0,this.kick(!0)};onMove=(e)=>{if(e.pointerType==="mouse"&&this.canHover)this.pointerInside=!0,this.target={x:e.clientX,y:e.clientY-120},this.kick()};onLeave=()=>{this.pointerInside=!1,this.target=this.restPoint(),this.kick()};onDown=(e)=>{if(e.pointerType==="mouse")return;if(this.target={x:e.clientX,y:e.clientY-60},this.release)clearTimeout(this.release);this.release=setTimeout(()=>{this.release=void 0,this.target=this.restPoint(),this.kick()},1400),this.kick()};rect(e){let t=this.rects.get(e);if(!t||this.dirty){if(this.dirty)this.rects.clear(),this.dirty=!1;t=e.getBoundingClientRect(),this.rects.set(e,t)}return t}kick(e=!1){if(this.raf)return;this.raf=requestAnimationFrame(()=>this.frame(e))}frame(e){this.raf=0;let t=this.still?1:0.16;this.light.x+=(this.target.x-this.light.x)*t,this.light.y+=(this.target.y-this.light.y)*t;for(let r of this.panels){if(!r.isConnected)continue;let a=this.rect(r);if(a.bottom<-200||a.top>innerHeight+200)continue;let o=a.left+a.width/2,l=a.top+a.height/2,s=o-this.light.x,c=l-this.light.y,d=Math.hypot(s,c)||1,p=r.style;p.setProperty("--px",`${(this.light.x-a.left).toFixed(1)}px`),p.setProperty("--py",`${(this.light.y-a.top).toFixed(1)}px`),p.setProperty("--ang",`${(Math.atan2(-c,-s)*180/Math.PI+90).toFixed(1)}deg`),p.setProperty("--sx",(s/d).toFixed(3)),p.setProperty("--sy",(c/d).toFixed(3))}if(Math.abs(this.target.x-this.light.x)+Math.abs(this.target.y-this.light.y)>0.6&&!e)this.kick()}}var gt=`:host { display: block; height: 100%; container-type: inline-size; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
* { box-sizing: border-box; }
button { font: inherit; color: inherit; cursor: pointer; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
[hidden] { display: none !important; }

.weather {
  height: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: 22px 28px;
  padding: 24px 26px;
  min-width: 0;
}
.left { display: flex; flex-direction: column; gap: 16px; min-width: 0; }

/* Now */
.now { -webkit-appearance: none; appearance: none; border: 0; background: none; padding: 0; text-align: left; display: flex; align-items: center; gap: 18px; border-radius: 22px; }
.glyph { width: 84px; height: 84px; flex: none; display: grid; place-items: center; color: var(--tint); filter: drop-shadow(0 8px 18px color-mix(in srgb, var(--tint) 55%, transparent)); }
.glyph ha-icon { --mdc-icon-size: 76px; }
.reading { display: grid; min-width: 0; }
.temp { font-size: 64px; line-height: .95; font-weight: 300; letter-spacing: -.05em; font-variant-numeric: tabular-nums; }
.cond { font-size: 18px; font-weight: 650; letter-spacing: -.02em; margin-top: 6px; }
.range { font-size: 14px; font-weight: 600; color: var(--muted); margin-top: 2px; white-space: pre; font-variant-numeric: tabular-nums; }

.facts { display: flex; flex-wrap: wrap; gap: 8px; }
.fact { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; padding: 7px 12px 7px 9px; border-radius: 999px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); font-variant-numeric: tabular-nums; }
.fact ha-icon { --mdc-icon-size: 17px; color: var(--muted); transition: transform .6s cubic-bezier(.16, 1, .3, 1); }

/* Hours */
.hours { margin-top: auto; display: grid; grid-auto-flow: column; grid-auto-columns: minmax(46px, 1fr); gap: 2px; overflow-x: auto; scrollbar-width: none; padding: 12px 6px; border-radius: 22px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.hours::-webkit-scrollbar { display: none; }
.hour { display: grid; justify-items: center; gap: 4px; font-variant-numeric: tabular-nums; }
.htime { font-size: 12px; font-weight: 600; color: var(--muted); }
.hour:first-child .htime { color: var(--fg); }
.hglyph { color: var(--tint); }
.hglyph ha-icon { --mdc-icon-size: 24px; }
.rain { font-size: 11.5px; font-weight: 700; color: var(--water); min-height: 13px; }
.htemp { font-size: 15px; font-weight: 650; }

/* Days */
.days { display: grid; align-content: center; gap: 4px; min-width: 0; }
.day { display: grid; grid-template-columns: 52px 30px 44px 30px minmax(60px, 1fr) 30px; align-items: center; gap: 8px; padding: 8px 4px; font-variant-numeric: tabular-nums; }
.day + .day { border-top: 1px solid var(--rim-low); }
.dname { font-size: 15px; font-weight: 650; }
.dglyph { color: var(--tint); display: grid; place-items: center; }
.dglyph ha-icon { --mdc-icon-size: 24px; }
.drain { font-size: 12px; font-weight: 700; color: var(--water); }
.dlow { font-size: 15px; font-weight: 600; color: var(--muted); text-align: right; }
.dhigh { font-size: 15px; font-weight: 650; }
.bar { position: relative; height: 6px; border-radius: 999px; background: var(--track); }
.fill { position: absolute; top: 0; bottom: 0; border-radius: 999px; box-shadow: 0 0 10px -2px rgba(255, 255, 255, .5); }
.dot { position: absolute; top: 50%; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 2px var(--glass-strong), 0 1px 4px rgba(0, 0, 0, .3); }

@container (max-width: 640px) {
  .weather { grid-template-columns: 1fr; }
  .hours { margin-top: 0; }
}
@container (max-width: 380px) {
  .temp { font-size: 52px; }
  .glyph { width: 64px; height: 64px; }
  .glyph ha-icon { --mdc-icon-size: 58px; }
  .day { grid-template-columns: 44px 26px 36px 26px minmax(40px, 1fr) 26px; gap: 6px; }
}
`;var ti={sunny:["mdi:weather-sunny","mdi:weather-night","#ffb340"],"clear-night":["mdi:weather-night","mdi:weather-night","#b7c4ff"],partlycloudy:["mdi:weather-partly-cloudy","mdi:weather-night-partly-cloudy","#ffb340"],cloudy:["mdi:weather-cloudy","mdi:weather-cloudy","#9aa7b9"],fog:["mdi:weather-fog","mdi:weather-fog","#9aa7b9"],rainy:["mdi:weather-rainy","mdi:weather-rainy","#3d9bff"],pouring:["mdi:weather-pouring","mdi:weather-pouring","#2f7fe0"],lightning:["mdi:weather-lightning","mdi:weather-lightning","#ffcc00"],"lightning-rainy":["mdi:weather-lightning-rainy","mdi:weather-lightning-rainy","#ffcc00"],snowy:["mdi:weather-snowy","mdi:weather-snowy","#9fd4ff"],"snowy-rainy":["mdi:weather-snowy-rainy","mdi:weather-snowy-rainy","#9fd4ff"],hail:["mdi:weather-hail","mdi:weather-hail","#9fd4ff"],windy:["mdi:weather-windy","mdi:weather-windy","#7fd1c7"],"windy-variant":["mdi:weather-windy-variant","mdi:weather-windy-variant","#7fd1c7"],exceptional:["mdi:alert-circle-outline","mdi:alert-circle-outline","#ff6b5a"]},ii={sunny:"Sunny","clear-night":"Clear",partlycloudy:"Partly cloudy",cloudy:"Cloudy",fog:"Fog",rainy:"Rain",pouring:"Heavy rain",lightning:"Thunder","lightning-rainy":"Thunderstorms",snowy:"Snow","snowy-rainy":"Sleet",hail:"Hail",windy:"Windy","windy-variant":"Windy",exceptional:"Severe weather"};function ut(e){let t=[[-5,[94,92,230]],[3,[90,200,250]],[10,[52,199,89]],[16,[255,214,10]],[22,[255,159,10]],[30,[255,69,58]]];if(e<=t[0][0])return`rgb(${t[0][1]})`;for(let i=1;i<t.length;i++){let[r,a]=t[i],[o,l]=t[i-1];if(e<=r){let s=(e-o)/(r-o);return`rgb(${l.map((c,d)=>Math.round(c+(a[d]-c)*s)).join(",")})`}}return`rgb(${t[t.length-1][1]})`}function ni(e){let t=e.getHours();return t<7||t>=19}class ye extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};daily=[];hourly=[];fetchedFor="";fetchedAt=0;timer;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.entity?.startsWith("weather."))throw Error("Select a weather entity.");this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){if(this.build(),this.update(),!this.timer)this.timer=setInterval(()=>{this.fetchedAt=0,this.update()},1800000)}disconnectedCallback(){if(this.timer)clearInterval(this.timer);this.timer=void 0}getCardSize(){return 5}get entity(){return this.data?.states[this.config.entity]}get locale(){return this.data?.locale?.language||navigator.language}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.entity)return;let e=n("style");e.textContent=gt+B;let t=n("article","weather light");this.nodes.card=t;let i=n("button","now");i.type="button",i.setAttribute("aria-label","Open weather details"),i.addEventListener("click",()=>D(this,this.config.entity)),this.nodes.glyph=n("span","glyph");let r=n("div","reading");this.nodes.temp=n("span","temp"),this.nodes.cond=n("span","cond"),this.nodes.range=n("span","range"),r.append(this.nodes.temp,this.nodes.cond,this.nodes.range),i.append(this.nodes.glyph,r),this.nodes.facts=n("div","facts"),this.nodes.hours=n("div","hours"),this.nodes.hours.setAttribute("aria-label","Next hours");let a=n("div","left");a.append(i,this.nodes.facts,this.nodes.hours),this.nodes.days=n("div","days"),this.nodes.days.setAttribute("aria-label","Next days"),t.append(a,this.nodes.days),this.root.replaceChildren(e,t),this.applyAppearance()}async fetchForecasts(){let e=this.entity;if(!e||!this.data?.callWS)return;let t=`${this.config.entity}|${e.last_changed??""}`;if(this.fetchedFor===t&&Date.now()-this.fetchedAt<1800000)return;this.fetchedFor=t,this.fetchedAt=Date.now();let i=async(r)=>{try{return(await this.data.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:r},target:{entity_id:this.config.entity},return_response:!0}))?.response?.[this.config.entity]?.forecast??[]}catch{return[]}};[this.daily,this.hourly]=await Promise.all([i("daily"),i("hourly")]),this.render()}update(){if(!this.nodes.card||!this.data)return;this.fetchForecasts(),this.render()}look(e="",t=new Date){let[i,r,a]=ti[e]??["mdi:weather-cloudy","mdi:weather-cloudy","#9aa7b9"];return{glyph:ni(t)?r:i,tint:a}}render(){let e=this.nodes,t=this.entity;if(!e.card||!t)return;let i=t.attributes,r=i.temperature_unit||"°C",a=new Date,o=t.state,l=this.look(o,a);e.glyph.replaceChildren(M(l.glyph)),e.glyph.style.setProperty("--tint",l.tint),e.temp.textContent=Number.isFinite(Number(i.temperature))?`${Math.round(Number(i.temperature))}°`:"–",e.cond.textContent=ii[o]??o.replace(/-/g," ");let s=this.daily[0];e.range.textContent=s?`H ${Math.round(s.temperature??0)}°  L ${Math.round(s.templow??0)}°`:"";let c=[];if(Number.isFinite(Number(i.wind_speed))){let f=n("span","fact"),x=M("mdi:navigation");x.style.transform=`rotate(${(Number(i.wind_bearing)||0)+180}deg)`,f.append(x,n("span","",`${Math.round(Number(i.wind_speed))} ${i.wind_speed_unit||"km/h"}`)),f.title="Wind",c.push(f)}if(Number.isFinite(Number(i.humidity))){let f=n("span","fact");f.append(M("mdi:water-percent"),n("span","",`${Math.round(Number(i.humidity))}%`)),f.title="Humidity",c.push(f)}if(Number.isFinite(Number(i.uv_index))){let f=n("span","fact");f.append(M("mdi:sun-wireless-outline"),n("span","",`UV ${Math.round(Number(i.uv_index))}`)),f.title="UV index",c.push(f)}e.facts.replaceChildren(...c);let d=new Intl.DateTimeFormat(this.locale,{hour:"2-digit"}),p=this.hourly.filter((f)=>new Date(f.datetime).getTime()>a.getTime()-1800000).slice(0,10);e.hours.replaceChildren(...p.map((f,x)=>{let w=new Date(f.datetime),y=n("div","hour"),k=this.look(f.condition,w),S=n("span","hglyph");S.style.setProperty("--tint",k.tint),S.append(M(k.glyph));let E=(f.precipitation??0)>=0.2?n("span","rain",`${(f.precipitation??0).toFixed(1)}`):n("span","rain","");return y.append(n("span","htime",x===0?"Now":d.format(w)),S,E,n("span","htemp",`${Math.round(f.temperature??0)}°`)),y})),e.hours.hidden=!p.length;let g=this.daily.slice(0,6),u=Math.min(...g.map((f)=>f.templow??f.temperature??0)),h=Math.max(...g.map((f)=>f.temperature??0)),m=Math.max(1,h-u),b=new Intl.DateTimeFormat(this.locale,{weekday:"short"}),v=Number(i.temperature);e.days.replaceChildren(...g.map((f,x)=>{let w=new Date(f.datetime),y=n("div","day"),k=this.look(f.condition,new Date(w.setHours(12))),S=n("span","dglyph");S.style.setProperty("--tint",k.tint),S.append(M(k.glyph));let E=f.templow??f.temperature??0,_=f.temperature??0,L=n("span","bar"),A=n("span","fill");if(A.style.left=`${(E-u)/m*100}%`,A.style.right=`${100-(_-u)/m*100}%`,A.style.background=`linear-gradient(90deg, ${ut(E)}, ${ut(_)})`,L.append(A),x===0&&Number.isFinite(v)){let T=n("span","dot");T.style.left=`${Math.max(0,Math.min(100,(v-u)/m*100))}%`,T.title=`Now ${Math.round(v)}°`,L.append(T)}let z=(f.precipitation??0)>=0.5?`${Math.round(f.precipitation??0)} mm`:"";return y.append(n("span","dname",x===0?"Today":b.format(new Date(f.datetime))),S,n("span","drain",z),n("span","dlow",`${Math.round(E)}°`),L,n("span","dhigh",`${Math.round(_)}°`)),y})),e.days.hidden=!g.length,e.card.setAttribute("aria-label",`Weather: ${e.temp.textContent}${r.replace("°","")}, ${e.cond.textContent}`)}}var mt=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
button { font: inherit; cursor: pointer; color: inherit; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 20px; }

.energy {
  height: 100%;
  min-height: 356px;
  display: grid;
  grid-template-rows: auto 1fr auto auto auto auto;
  gap: 16px;
  padding: 22px;
  color: var(--fg);
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 28px;
  min-width: 0;
  --sun: #ff9f0a;
  --charge: #30d158;
  --discharge: #0a84ff;
  --import: #ff453a;
  --export: #30d158;
}
.energy.dark { --charge: #4cd964; --discharge: #64b5ff; --import: #ff6961; }

header { display: flex; align-items: flex-start; gap: 12px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.status { margin: 4px 0 0; font-size: 13px; color: var(--muted); }
.status:empty { display: none; }
.chip {
  -webkit-appearance: none; appearance: none; border: 0;
  font-size: 12px; font-weight: 650; color: var(--muted);
  background: var(--well); border-radius: 999px; padding: 6px 11px; white-space: nowrap;
}
.band.free, .band.cheap { color: #fff; background: #248a3d; }
.band.peak { color: #fff; background: #c4321f; }
.dark .band.free, .dark .band.cheap { background: #2f9e4f; }
.band[hidden] { display: none; }

.battery { display: flex; align-items: center; gap: 22px; }
.battery[hidden] { display: none; }
.gauge {
  -webkit-appearance: none; appearance: none; border: 0; background: none; padding: 0;
  position: relative; width: 128px; height: 128px; flex: none; --g: var(--fg); color: var(--fg);
}
.gauge.charging { --g: var(--charge); }
.gauge.discharging { --g: var(--discharge); }
.gauge.low:not(.charging) { --g: var(--import); }
.gauge svg { width: 100%; height: 100%; overflow: visible; }
.g-track, .g-fill { fill: none; stroke-width: 9; stroke-linecap: round; transform: rotate(135deg); transform-origin: 60px 60px; }
.g-track { stroke: var(--track); stroke-dasharray: 270 360; }
.g-fill { stroke: var(--g); stroke-dasharray: 0 360; filter: drop-shadow(0 0 6px color-mix(in srgb, var(--g) 45%, transparent)); transition: stroke-dasharray .9s cubic-bezier(.16, 1, .3, 1), stroke .4s ease; }
.g-limit { stroke: var(--muted); stroke-width: 2.5; stroke-linecap: round; transform-origin: 60px 60px; }
.g-centre { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; gap: 2px; padding-top: 6px; }
.level { font-size: 36px; font-weight: 300; letter-spacing: -.04em; line-height: 1; font-variant-numeric: tabular-nums; }
.level::after { content: '%'; font-size: 13px; font-weight: 600; letter-spacing: 0; vertical-align: super; margin-left: 2px; color: var(--muted); }
.g-icon { color: var(--g); }
@media (prefers-reduced-motion: no-preference) {
  .gauge.charging .g-icon ha-icon { animation: pulse 1.6s ease-in-out infinite; }
}
@keyframes pulse { 50% { opacity: .35; } }

.readout { display: grid; gap: 2px; min-width: 0; }
.r-label { font-size: 15px; font-weight: 600; color: var(--muted); }
.stored { font-size: 40px; font-weight: 700; letter-spacing: -.035em; line-height: 1.05; font-variant-numeric: tabular-nums; }
.flow { margin: 4px 0 0; font-size: 14px; color: var(--muted); }

.tiles { display: grid; grid-template-columns: repeat(var(--n, 4), minmax(0, 1fr)); gap: 8px; }
.tile {
  -webkit-appearance: none; appearance: none; border: 0;
  display: grid; justify-items: center; gap: 4px; padding: 12px 6px 10px;
  border-radius: 20px; background: var(--well);
  box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
  --t: var(--muted);
  transition: background-color .25s ease;
}
@media (hover: hover) { .tile:hover { background: var(--well-hover); } }
.tile .ring { width: 38px; height: 38px; display: grid; place-items: center; border-radius: 50%; color: var(--t); background: color-mix(in srgb, var(--t) 14%, transparent); transition: color .3s ease, background-color .3s ease; }
.tile .value { font-size: 17px; font-weight: 650; letter-spacing: -.02em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.tile .label { font-size: 11.5px; font-weight: 600; color: var(--muted); white-space: nowrap; }
.tile-solar.on { --t: var(--sun); }
.tile-home { --t: var(--fg); }
.tile-grid.import { --t: var(--import); }
.tile-grid.export { --t: var(--export); }
.tile-batt.charge { --t: var(--charge); }
.tile-batt.discharge { --t: var(--discharge); }
.tile.on .ring, .tile.import .ring, .tile.export .ring, .tile.charge .ring, .tile.discharge .ring {
  box-shadow: 0 0 18px -4px color-mix(in srgb, var(--t) 70%, transparent);
}

.divider { border: 0; height: 1px; margin: 0; background: var(--rim-low); }
.facts { display: flex; flex-wrap: wrap; gap: 8px; }
.fact {
  -webkit-appearance: none; appearance: none; border: 0;
  font-size: 13px; font-weight: 600; color: var(--muted);
  background: var(--well); border-radius: 999px; padding: 7px 12px;
}
.fact[hidden] { display: none; }

@container (max-width: 440px) {
  .gauge { width: 112px; height: 112px; }
  .level { font-size: 34px; }
  .stored { font-size: 32px; }
  .battery { gap: 16px; }
  .tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

.head-side { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
.head-side .product { width: 54px; height: 64px; object-fit: contain; filter: drop-shadow(0 10px 14px var(--drop)); margin-top: -2px; }
.head-side .product[hidden] { display: none; }

/* When: what to do with power right now. */
.plan { display: grid; gap: 6px; }
.plan[hidden] { display: none; }
.plan-row { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 16px; background: var(--well); }
.plan-icon { flex: none; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; color: #fff; background: var(--tone); }
.plan-icon ha-icon { --mdc-icon-size: 17px; }
.plan-text { display: grid; gap: 1px; min-width: 0; }
.plan-title { font-size: 13.5px; font-weight: 650; line-height: 1.2; }
.plan-detail { font-size: 12px; color: var(--muted); line-height: 1.25; }
.plan-row.tone-free { --tone: #248a3d; }
.plan-row.tone-cheap { --tone: #3a6fd8; }
.plan-row.tone-standard { --tone: #8a8f99; }
.plan-row.tone-peak { --tone: #c4321f; }
`;var ri={free:{label:"Free power",tone:"free"},cheap:{label:"Cheap power",tone:"cheap"},standard:{label:"Standard rate",tone:"standard"},expensive:{label:"Peak rate",tone:"peak"},peak:{label:"Peak rate",tone:"peak"}},J=0.05;class ke extends HTMLElement{root=this.attachShadow({mode:"open"});config={};data;nodes={};tiles={};static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.battery_soc&&!e.solar&&!e.grid)throw Error("Set at least one of battery_soc, solar or grid.");this.config={...e},this.nodes={},this.tiles={},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}state(e){return e?this.data?.states[e]:void 0}num(e){let t=Number.parseFloat(this.state(e)?.state??"");return Number.isFinite(t)?t:void 0}kw(e,t=!1){let i=this.state(e),r=this.num(e);if(!i||r===void 0)return;let a=String(i.attributes.unit_of_measurement||"W").toLowerCase(),o=a==="kw"?r:a==="mw"?r*1000:r/1000;return t?-o:o}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card)return;let e=n("style");e.textContent=mt+B;let t=n("article","energy light");this.nodes.card=t;let i=n("header"),r=n("div","titles");this.nodes.name=n("h2"),this.nodes.status=n("p","status"),r.append(this.nodes.name,this.nodes.status),this.nodes.band=n("button","chip band"),this.nodes.band.type="button",this.nodes.band.addEventListener("click",()=>D(this,this.config.price||this.config.status||""));let a=n("div","head-side");if(a.append(this.nodes.band),this.config.photo!==!1&&this.config.battery_soc){let g=n("img","product");g.alt="",U(g,W("battery.webp")),a.append(g)}i.append(r,a);let o=n("section","battery"),l=n("button","gauge");l.type="button",l.setAttribute("role","meter"),l.setAttribute("aria-label","Home battery"),l.setAttribute("aria-valuemin","0"),l.setAttribute("aria-valuemax","100"),l.addEventListener("click",()=>D(this,this.config.battery_soc||"")),l.innerHTML=`<svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="g-track" cx="60" cy="60" r="50" pathLength="360" />
      <circle class="g-fill" cx="60" cy="60" r="50" pathLength="360" />
      <line class="g-limit" x1="60" y1="4" x2="60" y2="18" />
    </svg>`;let s=n("div","g-centre");this.nodes.level=n("span","level"),this.nodes.gaugeIcon=n("span","g-icon"),s.append(this.nodes.level,this.nodes.gaugeIcon),l.append(s),this.nodes.gauge=l,this.nodes.fill=l.querySelector(".g-fill"),this.nodes.reserve=l.querySelector(".g-limit");let c=n("div","readout");this.nodes.stored=n("span","stored"),this.nodes.flow=n("p","flow"),c.append(n("span","r-label","Home battery"),this.nodes.stored,this.nodes.flow),o.append(l,c),this.nodes.battery=o;let d=n("div","tiles");for(let[g,u,h,m]of[["solar","Solar","mdi:solar-power-variant",this.config.solar],["home","House","mdi:home-lightning-bolt-outline",this.config.home],["grid","Grid","mdi:transmission-tower",this.config.grid],["batt","Battery","mdi:home-battery-outline",this.config.battery_power]]){if(!m)continue;let b=n("button",`tile tile-${g}`);b.type="button";let v=n("span","ring");v.append(M(h));let f=n("span","value"),x=n("span","label",u);b.append(v,f,x),b.addEventListener("click",()=>D(this,m)),d.append(b),this.tiles[g]={root:b,value:f,label:x,entity:m}}d.style.setProperty("--n",String(Math.max(1,Object.keys(this.tiles).length)));let p=n("div","facts");this.nodes.cost=n("button","fact"),this.nodes.cost.addEventListener("click",()=>D(this,this.config.cost_today||"")),this.nodes.forecast=n("button","fact"),this.nodes.forecast.addEventListener("click",()=>D(this,this.config.forecast||"")),p.append(this.nodes.cost,this.nodes.forecast),this.nodes.plan=n("div","plan"),this.nodes.plan.setAttribute("aria-label","When to use power"),t.append(i,o,d,this.nodes.plan,n("hr","divider"),p),this.root.replaceChildren(e,t),this.applyAppearance()}fmtKw(e){if(e===void 0)return"–";let t=Math.abs(e);return t<1?`${Math.round(t*1000)} W`:`${t.toFixed(t<10?1:0)} kW`}clock(e){let t=new Date(Date.now()+e*3600000);return new Intl.DateTimeFormat(this.data?.locale?.language||void 0,{hour:"numeric",minute:"2-digit"}).format(t)}hourLabel(e){let t=(e%24+24)%24;if(t===0)return"midnight";if(t===12)return"midday";let i=Math.floor(t),r=Math.round((t-i)*60);return`${i%12||12}${r?`:${String(r).padStart(2,"0")}`:""} ${i<12?"am":"pm"}`}until(e,t){let i=e-t;if(i<=0)i+=24;let r=Math.round(i*60);return r<60?`in ${r} min`:`in ${Math.floor(r/60)} h${r%60?` ${r%60} min`:""}`}plan(e,t,i,r){let a=this.config,o={free:[11,14],cheap:[0,6],peak:[15,21],...a.tariff||{}},l=new Date,s=l.getHours()+l.getMinutes()/60,c=(m)=>s>=m[0]&&s<m[1],d=[],p=t!==void 0&&t<-1?-t:0,g=e==="free"||c(o.free),u=e==="expensive"||e==="peak"||c(o.peak);if(g)d.push({glyph:"mdi:washing-machine",tone:"free",title:"Run big loads now",detail:c(o.free)?`Free until ${this.hourLabel(o.free[1])} · ${this.until(o.free[1],s).replace("in ","")} left`:`${p.toFixed(1)} kW of solar to spare`});else if(u)d.push({glyph:"mdi:timer-sand",tone:"peak",title:"Hold big loads",detail:`Peak until ${this.hourLabel(o.peak[1])} · delay-start to ${this.hourLabel(o.cheap[0])} for the cheap rate`});else if(c(o.cheap))d.push({glyph:"mdi:weather-night",tone:"cheap",title:"Cheap rate now",detail:`Until ${this.hourLabel(o.cheap[1])} · free from ${this.hourLabel(o.free[0])}`});else if(s<o.free[0])d.push({glyph:"mdi:clock-outline",tone:"standard",title:`Free power from ${this.hourLabel(o.free[0])}`,detail:`${this.until(o.free[0],s)} · until ${this.hourLabel(o.free[1])}`});else if(s<o.peak[0])d.push({glyph:"mdi:clock-alert-outline",tone:"standard",title:`Peak starts ${this.hourLabel(o.peak[0])}`,detail:`${this.until(o.peak[0],s)} · start anything big before then`});else d.push({glyph:"mdi:weather-night",tone:"standard",title:`Cheap rate from ${this.hourLabel(o.cheap[0])}`,detail:`${this.until(o.cheap[0],s)} · delay-start the dishwasher and washing`});if(a.car&&(g||p>=2))d.push({glyph:"mdi:car-electric-outline",tone:"free",title:`Plug ${a.car} in`,detail:c(o.free)?`Free power until ${this.hourLabel(o.free[1])}`:`${p.toFixed(1)} kW of solar to spare`});let h=a.battery_capacity;if(h&&r!==void 0){let m=Math.max(0,h*(r-(a.battery_reserve??0))/100),b=a.evening_load??1.5,v=o.peak[1]-o.peak[0];if(s<o.peak[0]&&s>=o.cheap[1]){let f=b*v,x=h*(100-(a.battery_reserve??0))/100,w=this.kw(a.battery_power,!!a.battery_invert),y=w!==void 0&&w<-0.05?-w:0,k=Math.min(x,m+y*(o.peak[0]-s)),S=`${this.hourLabel(o.peak[0])}–${this.hourLabel(o.peak[1])}`;if(m>=f)d.push({glyph:"mdi:home-battery-outline",tone:"free",title:"Battery ready for the peak",detail:`${m.toFixed(0)} kWh covers ${S} at ~${b} kW`});else if(y&&k>=f)d.push({glyph:"mdi:battery-charging-outline",tone:"free",title:"Battery on track for the peak",detail:`Charging · about ${k.toFixed(0)} kWh by ${this.hourLabel(o.peak[0])}, ~${f.toFixed(0)} needed`});else d.push({glyph:"mdi:home-battery-outline",tone:"standard",title:"Battery short for the peak",detail:`About ${k.toFixed(0)} of ~${f.toFixed(0)} kWh by ${this.hourLabel(o.peak[0])} · go easy ${S}`})}else if(c(o.peak)){let f=o.peak[1]-s,x=Math.max(0.3,i??b),w=m/x;d.push(w>=f?{glyph:"mdi:home-battery-outline",tone:"free",title:"Battery covers the peak",detail:`${m.toFixed(1)} kWh left · peak ends ${this.hourLabel(o.peak[1])}`}:{glyph:"mdi:battery-alert-variant-outline",tone:"peak",title:`Battery runs out ~${this.clock(w)}`,detail:`Before the peak ends at ${this.hourLabel(o.peak[1])} · go easy on big loads`})}}return d}planSig="";update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=this.config;e.name.textContent=t.name||"Energy";let i=this.kw(t.solar),r=this.kw(t.grid,!!t.grid_invert),a=this.kw(t.battery_power,!!t.battery_invert),o=this.kw(t.home),l=o!==void 0&&t.home_includes_battery&&a!==void 0?Math.max(0,o+a):o,s=this.num(t.battery_soc),c=t.battery_capacity,d=t.battery_reserve??0;if(e.battery.hidden=!t.battery_soc,t.battery_soc){let w=Math.max(0,Math.min(100,s??0)),y=a!==void 0&&a<-J,k=a!==void 0&&a>J;e.level.textContent=s!==void 0?String(Math.round(s)):"–",e.fill.style.strokeDasharray=`${w/100*270} 360`,e.gauge.classList.toggle("charging",y),e.gauge.classList.toggle("discharging",k),e.gauge.classList.toggle("low",s!==void 0&&s<=d+5),e.gaugeIcon.replaceChildren(M(y?"mdi:lightning-bolt":k?"mdi:home-export-outline":"mdi:battery-high"));let S=e.reserve;S.style.display=d>0?"":"none",S.style.transform=`rotate(${-135+Math.max(0,Math.min(100,d))/100*270}deg)`,e.gauge.setAttribute("aria-valuenow",String(Math.round(s??0))),e.gauge.setAttribute("aria-valuetext",s!==void 0?`${Math.round(s)}%`:"Unknown");let E=c&&s!==void 0?Math.max(0,c*(s-d)/100):void 0;e.stored.textContent=E!==void 0?`${E.toFixed(E<10?1:0)} kWh`:s!==void 0?`${Math.round(s)}%`:"–",e.stored.title="Usable energy above the reserve";let _="Idle";if(y&&a!==void 0){let L=c&&s!==void 0?c*(100-s)/100/Math.abs(a):void 0;_=`Charging ${this.fmtKw(a)}`+(L!==void 0&&L<=8&&s<99?` · full about ${this.clock(L)}`:"")}else if(k&&a!==void 0){let L=E!==void 0?E/a:void 0;_=`Powering the house ${this.fmtKw(a)}`+(L!==void 0&&L<48?` · lasts ~${L<1?`${Math.max(1,Math.round(L*60))} min`:`${Math.round(L)} h`}`:"")}else if(s!==void 0&&s<=d+0.5)_="At reserve";else if(s!==void 0&&s>=99.5)_="Full";e.flow.textContent=_}let p=(w,y,k,S)=>{let E=this.tiles[w];if(!E)return;if(E.value.textContent=y,S)E.label.textContent=S;for(let _ of["on","import","export","charge","discharge"])E.root.classList.toggle(_,k.includes(_))};if(p("solar",this.fmtKw(i),i!==void 0&&i>J?["on"]:[]),p("home",this.fmtKw(l),[]),r!==void 0)p("grid",this.fmtKw(r),r>J?["import"]:r<-J?["export"]:[],r>J?"Importing":r<-J?"Exporting":"Grid");else p("grid","–",[]);if(a!==void 0)p("batt",this.fmtKw(a),a<-J?["charge"]:a>J?["discharge"]:[],a<-J?"Charging":a>J?"Discharging":"Battery");else p("batt","–",[]);let g="";if(r!==void 0&&r>0.3)g="Drawing from the grid";else if(a!==void 0&&a>0.3)g="Running on the battery";else if(i!==void 0&&i>0.3)g=r!==void 0&&r<-0.3?"Solar covering the house, exporting the rest":"Solar covering the house";else if(r!==void 0)g="Ticking over";e.status.textContent=g;let u=this.state(t.status)?.state,h=this.num(t.price),m=u?ri[u]:void 0;e.band.hidden=!m&&h===void 0,e.band.textContent=[m?.label,h!==void 0?`${(h*100).toFixed(h*100<10?1:0)}c/kWh`:""].filter(Boolean).join(" · ");for(let w of["free","cheap","standard","peak"])e.band.classList.toggle(w,m?.tone===w);let b=this.plan(u,r,l,s),v=JSON.stringify(b);if(v!==this.planSig)this.planSig=v,e.plan.replaceChildren(...b.map((w)=>{let y=n("div",`plan-row tone-${w.tone}`),k=n("span","plan-icon");k.append(M(w.glyph));let S=n("span","plan-text");return S.append(n("span","plan-title",w.title),n("span","plan-detail",w.detail)),y.append(k,S),y}));e.plan.hidden=!b.length;let f=this.num(t.cost_today);e.cost.hidden=f===void 0,e.cost.textContent=f!==void 0?`Grid today $${f.toFixed(2)}`:"";let x=this.num(t.forecast);e.forecast.hidden=x===void 0,e.forecast.textContent=x!==void 0?`Solar tomorrow ${Math.round(x)} kWh`:""}}function si(e){let t=(e.entity+" "+e.name).toLowerCase();return t.includes("homepod")?{file:"homepod-mini.webp",glyph:"mdi:speaker"}:t.includes("sonos")?{file:"sonos-one.webp",glyph:"mdi:speaker"}:/(^|[^a-z])tv([^a-z]|$)/.test(t)?{file:"tv.webp",glyph:"mdi:television"}:{file:"speaker.webp",glyph:"mdi:speaker"}}var ft=["#ff9f0a","#30d158","#bf5af2","#0a84ff","#64d2ff","#ff6482","#5e5ce6","#8e8e93"],Oe=[["stone","Stone"],["coffee","Coffee"],["sky","Time of day"]];function oi(e){if(e>=21||e<5)return["#0c1030","#3a2a7a","#14407a","#5a2a6e","#07091c"];if(e<8)return["#ffb49a","#c8a6ff","#8fc6ff","#ffd8a8","#e9b8c8"];if(e<17)return["#5fb0ff","#a6ecff","#b7a0ff","#ffd2e2","#8fbff5"];return["#6a45ff","#d04fd8","#ff7d98","#2f6df2","#7b4fe0"]}class We extends HTMLElement{root=this.attachShadow({mode:"open"});config={};data;room="home";prefs=Me("flatwhite-home");nodes={};lightTiles=[];navs=[];coffee;tesla;vacuumCard;printerCard;networkCard;tvCards=[];energyCard;dishCard;selectedMedia="";mediaSelect;pending=new Set;mediaNodes={};glanceNodes=[];swatches=[];lighting;weatherCard;roomRows=[];speakerButtons=[];actSig="";armedAll=0;shownRoom="";pillFrom;litBefore=new Map;clock;revision="";schoolCard;screenCard;sceneNodes=[];armedScene;armedSceneAt=0;wallGlance;flowNodes;flowDots;flowLines={};flowSig="";glanceFc=[];glanceFcAt=0;glanceBusy=!1;seaHours=[];seaAt=0;seaBusy=!1;readingNodes=[];attSig="";peopleSig="";comfortNodes=[];wokeAt=0;lastTouch=Date.now();setConfig(e){Ue(e.photos),this.config={...e},this.selectedMedia=e.media?.[0]?.entity||"",this.revision="",this.build(),this.update()}set hass(e){this.data=e,this.build(),this.update()}connectedCallback(){if(this.build(),this.update(),!this.clock)this.clock=setInterval(()=>{this.update(),this.lighting?.rest()},15000)}disconnectedCallback(){if(this.clock)clearInterval(this.clock);this.clock=void 0,this.lighting?.destroy(),this.lighting=void 0}getCardSize(){return 16}getGridOptions(){return{columns:36,rows:14}}wall(){let e=this.config.wall;if(!e)return!1;let t=new URLSearchParams(location.search);if(t.has("wall"))return t.get("wall")!=="0";let i=this.data?.user?.name;return!!i&&(e.users||[]).includes(i)||/\bSilk\//.test(navigator.userAgent)}lite(){let e=new URLSearchParams(location.search);if(e.has("lite"))return e.get("lite")!=="0";let t=this.config.wall?.lite??"auto";if(t!=="auto")return!!t;let i=navigator.userAgent,r=/OS (\d+)_\d+(_\d+)? like Mac OS X/.exec(i);return/\bSilk\//.test(i)||!!r&&Number(r[1])<16}calm(){return this.lite()||matchMedia("(prefers-reduced-motion: reduce)").matches}nightNow(){let e=this.config.wall?.night;if(!this.wall()||e===!1)return!1;let t=(s)=>{let c=/^(\d{1,2}):(\d{2})/.exec(s);return c?Number(c[1])*60+Number(c[2]):NaN},i=t(e?.start||"21:30"),r=t(e?.end||"06:00"),a=new Date,o=a.getHours()*60+a.getMinutes();return(i<=r?o>=i&&o<r:o>=i||o<r)&&Date.now()-this.wokeAt>180000}go(e){history.pushState(null,"",e),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}dark(){return this.prefs.appearance==="dark"||this.prefs.appearance!=="light"&&(this.data?.themes?.darkMode??matchMedia("(prefers-color-scheme:dark)").matches)}pillState;springPill(e,t,i,r){let a=this.pillState,o=(m,b,v=1)=>{e.style.left=m+"px",e.style.width=Math.max(8,b-m)+"px",e.style.transform=v===1?"":`scaleY(${v})`};if(a?.raf)cancelAnimationFrame(a.raf);if(!a||r||Math.abs(a.l-t)<0.5&&Math.abs(a.r-i)<0.5&&!a.vl&&!a.vr){this.pillState={l:t,r:i,vl:0,vr:0},o(t,i);return}o(a.l,a.r);let l=(m,b)=>({k:(2*Math.PI/m)**2,c:4*Math.PI*b/m}),s=l(0.3,0.8),c=l(0.46,0.9),d=t>a.l,p=d?c:s,g=d?s:c,u=performance.now(),h=(m)=>{let b=Math.min(0.25,(m-u)/1000);u=m;while(b>0){let f=Math.min(0.004166666666666667,b);b-=f,a.vl+=(-p.k*(a.l-t)-p.c*a.vl)*f,a.l+=a.vl*f,a.vr+=(-g.k*(a.r-i)-g.c*a.vr)*f,a.r+=a.vr*f}let v=Math.abs(a.vl+a.vr)/2;if(Math.abs(a.l-t)<0.3&&Math.abs(a.r-i)<0.3&&Math.abs(a.vl)<6&&Math.abs(a.vr)<6){a.l=t,a.r=i,a.vl=a.vr=0,a.raf=void 0,o(t,i);return}o(a.l,a.r,1-Math.min(0.12,v/8000)),a.raf=requestAnimationFrame(h)};a.raf=requestAnimationFrame(h)}lenses=[];build(){let e=JSON.stringify(this.config)+this.room;if(this.revision===e)return;this.revision=e;{let _=this.root.querySelector(".dock-pill");if(_)this.pillFrom={left:_.offsetLeft,width:_.offsetWidth}}this.lighting?.destroy();for(let _ of this.lenses)_();this.lenses=[],this.root.replaceChildren(),this.nodes={},this.lightTiles=[],this.navs=[],this.mediaNodes={},this.glanceNodes=[],this.swatches=[];let t=n("style");t.textContent=ht+B,this.root.append(t);let i=n("div","home");this.nodes.page=i,this.root.append(i),i.addEventListener("touchstart",()=>{},{passive:!0}),i.addEventListener("input",(_)=>te(_.composedPath()[0]));let r=n("div","backdrop"),a=n("div","bd-sky-layer");this.nodes.sky=a;let o=n("div","backdrop-view");o.append(a,n("div","bd-stone-layer"),n("div","bd-coffee-layer"),n("div","scrim")),r.append(o),i.append(r);let l=n("aside","rail");l.setAttribute("aria-label","Appearance");let s=G("Change appearance","mdi:theme-light-dark",()=>{let _=this.prefs.appearance==="dark"?"light":this.dark()?"light":"dark",L=()=>{this.prefs.appearance=_,le("flatwhite-home",this.prefs),this.update()},A=document;if(A.startViewTransition&&!this.calm())A.startViewTransition(L);else L()},"theme-button");this.nodes.theme=s,l.append(s,n("span","rail-divider"));for(let[_,L]of Oe){let A=n("button",`swatch swatch-${_}`);A.type="button",A.title=L,A.setAttribute("aria-label",`Backdrop: ${L}`),A.addEventListener("click",()=>{this.prefs.backdrop=_,le("flatwhite-home",this.prefs),this.update()}),this.swatches.push({id:_,button:A}),l.append(A)}i.append(l);let c=n("main");i.append(c);let d=n("header","page-header"),p=n("div");this.nodes.date=n("div","date"),this.nodes.greeting=n("h1"),this.nodes.summary=n("div","summary"),this.nodes.people=n("div","people"),this.nodes.people.setAttribute("aria-label","Who is home"),this.peopleSig="",p.append(this.nodes.date,this.nodes.greeting,this.nodes.summary,this.nodes.people);let g=n("div","header-right");this.nodes.clock=n("div","clock"),this.nodes.clock.setAttribute("aria-hidden","true"),this.nodes.weather=n("button","weather-compact"),this.nodes.weather.setAttribute("aria-label","Open weather"),this.nodes.weather.addEventListener("click",()=>D(this,this.config.weather||"")),g.append(this.nodes.clock,this.nodes.weather),d.append(p,g),c.append(d),this.nodes.connection=n("span"),this.nodes.attention=n("section","attention"),this.nodes.attention.setAttribute("aria-label","Needs attention"),this.nodes.attention.hidden=!0,this.attSig="",c.append(this.nodes.attention),this.nodes.activities=n("section","activities"),this.nodes.activities.setAttribute("aria-label","Happening now"),this.actSig="",c.append(this.nodes.activities);let u=n("div","bento");c.append(u);let h=this.room==="home";if(this.weatherCard=void 0,h&&this.config.weather?.startsWith("weather.")){if(this.weatherCard=new ye,this.weatherCard.setConfig({entity:this.config.weather}),this.data)this.weatherCard.hass=this.data;u.append(this.weatherCard)}if(this.nodes.weather.hidden=!!this.weatherCard,this.schoolCard=void 0,this.config.school?.today&&(h||this.room===this.place("school"))){if(this.schoolCard=new ue,this.schoolCard.setConfig(this.config.school),this.data)this.schoolCard.hass=this.data;u.append(this.schoolCard)}if(this.screenCard=void 0,this.config.screen_time?.items?.length&&(h||this.room===this.place("screen_time"))){if(this.screenCard=new be,this.screenCard.setConfig(this.config.screen_time),this.data)this.screenCard.hass=this.data;u.append(this.screenCard)}if(this.roomRows=[],h&&(this.config.rooms||[]).length)u.append(this.buildRooms());let m=!!this.config.coffee?.entity&&(h||this.room===this.place("coffee")),b=(this.config.media||[]).some((_)=>h||_.room===this.room);if(m){if(this.coffee=new pe,this.coffee.setConfig({...this.config.coffee,style:"glass"}),this.data)this.coffee.hass=this.data;u.append(this.coffee)}else this.coffee=void 0;if(this.energyCard=void 0,this.config.energy&&(h||this.room===this.place("energy"))){if(this.energyCard=new ke,this.energyCard.setConfig(this.config.energy),this.data)this.energyCard.hass=this.data;u.append(this.energyCard)}if(b)this.selectedMedia=(this.config.media||[]).find((_)=>_.entity===this.selectedMedia&&(h||_.room===this.room))?.entity||(this.config.media||[]).find((_)=>h||_.room===this.room)?.entity||"",u.append(this.buildMedia());if(this.wallGlance=void 0,this.flowNodes=void 0,h&&this.config.wall){u.append(this.buildGlance());let _=this.config.energy;if(_&&(_.solar||_.grid))u.append(this.buildFlow())}this.sceneNodes=[],this.readingNodes=[];{let _=this.buildScenes();if(_)u.append(_)}if(this.comfortNodes=[],h&&this.config.comfort?.length)u.append(this.buildComfort());let v=(this.config.lights||[]).filter((_)=>h||_.room===this.room);if(v.length){let _=n("section","lights-section"),L=n("div","section-heading");L.append(n("h2","",h?"Lights":"Room lights")),this.nodes.lightCount=n("span"),L.append(this.nodes.lightCount),_.append(L);let A=n("div","lights-grid");{let z=Math.ceil(v.length/6);A.style.setProperty("--cols",String(Math.ceil(v.length/z)))}for(let z of v){let T=n("article","light-tile"),H=n("div","tile-top"),K=G(`Turn ${z.name} on`,z.icon||"mdi:lightbulb-outline",()=>void this.toggleLight(z),"power-toggle"),j=n("div","device-state");H.append(K,j);let N=n("button","device-name",z.name);N.addEventListener("click",()=>D(this,z.entity));let C=z.door?n("span","door-chip"):void 0;if(T.append(H,N),C)T.append(C);let R,F;if(z.entity.startsWith("light.")){let I=n("div","brightness");R=n("input"),R.type="range",R.min="1",R.max="100",R.step="1",R.setAttribute("aria-label",`${z.name} brightness`),R.addEventListener("input",()=>{if(j.textContent=R.value+"%",F)F.textContent=R.value+"%";this.dim(z.entity,Number(R.value))}),R.addEventListener("change",()=>this.dim(z.entity,Number(R.value),!0)),F=n("span","level"),I.append(R,F),T.append(I)}else T.append(n("div","plug-caption","Smart plug"));A.append(T),this.lightTiles.push({element:T,config:z,state:j,toggle:K,range:R,level:F,door:C})}_.append(A),u.append(_)}this.tesla=void 0,this.vacuumCard=void 0,this.printerCard=void 0,this.networkCard=void 0,this.tvCards=[],this.dishCard=void 0;{let _=this.tvList(),L=(z)=>({entity:z.entity,name:z.name||"TV",daily:this.config.daily,screen:z.screen||this.config.tv_screen,photo:z.photo,plex:z.plex}),A=_.filter((z)=>z.overview);if(h&&A.length>1){let z=new se;if(z.setConfig({...L(A[0]),choices:A.map(L)}),this.data)z.hass=this.data;u.append(z),this.tvCards.push(z)}else{let z=h?_.slice(0,1):_.filter((T)=>T.room===this.room);for(let T of z){let H=new se;if(H.setConfig(L(T)),this.data)H.hass=this.data;u.append(H),this.tvCards.push(H)}}}let f=this.dishPrefix();if((h||this.room===this.place("dishwasher"))&&f){if(this.dishCard=new we,this.dishCard.setConfig({prefix:f,name:"Dishwasher"}),this.data)this.dishCard.hass=this.data;u.append(this.dishCard)}if((h||this.room===this.place("tesla"))&&this.config.tesla?.prefix){if(this.tesla=new he,this.tesla.setConfig(this.config.tesla),this.data)this.tesla.hass=this.data;u.append(this.tesla)}if((h||this.room===this.place("vacuum"))&&this.config.vacuum?.startsWith("vacuum.")){if(this.vacuumCard=new ge,this.vacuumCard.setConfig({entity:this.config.vacuum,name:this.config.vacuum_name||"Robot vacuum",floors:this.config.vacuum_floors,routines:this.config.vacuum_routines}),this.data)this.vacuumCard.hass=this.data;u.append(this.vacuumCard)}{let _=this.config.printer?.prefix;if((h||this.room===this.place("printer"))&&_){if(this.printerCard=new xe,this.printerCard.setConfig({prefix:_,name:this.config.printer?.name}),this.data)this.printerCard.hass=this.data;u.append(this.printerCard)}if(this.config.network&&(h||this.room===this.place("network"))){if(this.networkCard=new ve,this.networkCard.setConfig(this.config.network),this.data)this.networkCard.hass=this.data;u.append(this.networkCard)}}let x=n("section","glances");if((h||this.room===this.place("dishwasher"))&&this.config.dishwasher&&!this.dishPrefix())this.glance(x,"Dishwasher","mdi:dishwasher",this.config.dishwasher,"dishwasher");if((h||this.room===this.place("vacuum"))&&this.config.vacuum&&!this.config.vacuum.startsWith("vacuum."))this.glance(x,"Robot vacuum","mdi:robot-vacuum",this.config.vacuum,"vacuum");if((h||this.room===this.place("tesla"))&&this.config.car_battery&&!this.config.tesla?.prefix)this.glance(x,"Tesla","mdi:car-electric-outline",this.config.car_battery,"car");if(x.childElementCount)u.append(x);if(!u.childElementCount){let _=n("div","empty-room");_.append(M("mdi:home-outline"),n("h2","","Nothing to control here yet"),n("p","","Devices assigned to this room will appear as we add them.")),u.append(_)}u.classList.toggle("room-page",!h);let w=n("div","service-error");w.hidden=!0,w.setAttribute("role","alert"),this.nodes.error=w,c.append(w);let y=n("nav","dock");y.setAttribute("aria-label","Rooms");let k=[{id:"home",name:"Overview",icon:""},...this.config.rooms||[]];for(let _ of k){let L=n("button","nav-item");L.type="button",L.append(n("span","nav-name",_.name));let A=n("span","room-count");A.setAttribute("aria-label","lights on"),L.append(A),L.classList.toggle("active",this.room===_.id),L.setAttribute("aria-current",this.room===_.id?"page":"false"),L.addEventListener("click",()=>{this.room=_.id,this.build(),this.update(),this.navs.find((z)=>z.id===_.id)?.button.focus()}),this.navs.push({button:L,id:_.id,count:A}),y.append(L)}let S=n("span","dock-pill");S.setAttribute("aria-hidden","true"),y.prepend(S),c.append(y);let E=n("button","night");E.type="button",E.hidden=!0,E.setAttribute("aria-label","Wake the screen"),this.nodes.nightTime=n("div","night-time"),this.nodes.nightDate=n("div","night-date"),this.nodes.nightNote=n("div","night-note"),E.append(this.nodes.nightTime,this.nodes.nightDate,this.nodes.nightNote),E.addEventListener("click",()=>{this.wokeAt=Date.now(),this.update()}),this.nodes.night=E,i.append(E),i.addEventListener("pointerdown",()=>{this.lastTouch=Date.now()},{capture:!0}),this.finishBuild(i,u,y,S)}finishBuild(e,t,i,r){let a=[...e.querySelectorAll(".rail,.dock,.weather-compact,.light-tile,.glance,.media-card,.rooms-card,.scenes-card,.comfort-card"),...t.querySelectorAll(":scope>flatwhite-weather-card,:scope>flatwhite-school-card,:scope>flatwhite-coffee-card,:scope>flatwhite-energy-card,:scope>flatwhite-tv-card,:scope>flatwhite-dishwasher-card,:scope>flatwhite-tesla-card,:scope>flatwhite-vacuum-card,:scope>flatwhite-printer-card,:scope>flatwhite-network-card")];for(let c of a)if(!c.matches(".rail,.dock"))c.classList.add("tiltable");if(e.addEventListener("pointerdown",(c)=>{let d=c.composedPath().find((g)=>g instanceof HTMLElement&&g.classList?.contains("tiltable"));if(!d)return;d.classList.add("pressed");let p=()=>{d.classList.remove("pressed"),removeEventListener("pointerup",p),removeEventListener("pointercancel",p)};addEventListener("pointerup",p),addEventListener("pointercancel",p)}),this.lite())this.lighting=void 0;else this.lighting=new Ie(e),this.lighting.setPanels(a);let o=this.calm(),l=this.pillFrom,s=this.shownRoom!==this.room;this.shownRoom=this.room,requestAnimationFrame(()=>{let c=i.querySelector(".nav-item.active");if(!c)return;let d=()=>{c.scrollIntoView({block:"nearest",inline:"center"}),this.springPill(r,c.offsetLeft,c.offsetLeft+c.offsetWidth,o)};if(c.offsetWidth)d();else{let g=new ResizeObserver(()=>{if(c.offsetWidth&&c.isConnected)g.disconnect(),d()});g.observe(c)}let p=e.querySelector(".rail");if(!this.lite()){if(this.lenses.push(Fe(i,this.root,{bezel:11,scale:44,blur:22})),p)this.lenses.push(Fe(p,this.root,{bezel:12,scale:44,blur:18}))}if(s&&!o)[...e.querySelector(".page-header").children,...t.children].forEach((u,h)=>u.animate([{opacity:0,transform:"translate3d(0,22px,0) scale(.965)",filter:"blur(10px)"},{opacity:1,transform:"none",filter:"blur(0)"}],{duration:760,delay:Math.min(h,9)*55,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"}))})}activities(){let e=[],t=(s)=>s?this.entity(s)?.state:void 0,i=(this.config.lights||[]).filter((s)=>t(s.entity)==="on");if(i.length){let s=Date.now()-this.armedAll<4000;e.push({key:"lights",tone:"amber",icon:"mdi:lightbulb-on",title:`${i.length} ${i.length===1?"light":"lights"} on`,detail:s?"Tap again to turn all off":i.map((c)=>c.name).slice(0,2).join(", ")+(i.length>2?` +${i.length-2}`:""),control:{glyph:s?"mdi:check":"mdi:power",label:s?"Confirm: turn all lights off":"Turn all lights off",run:()=>{if(Date.now()-this.armedAll>4000){this.armedAll=Date.now(),this.actSig="",this.update(),setTimeout(()=>{this.actSig="",this.update()},4100);return}this.armedAll=0;for(let c of i)this.run(c.entity,()=>this.data.callService(c.entity.split(".")[0],"turn_off",{entity_id:c.entity}))}}})}for(let s of this.config.media||[]){let c=this.entity(s.entity);if(c?.state!=="playing"||/tv/i.test(s.entity))continue;e.push({key:"media-"+s.entity,tone:"media",image:c.attributes.entity_picture,icon:"mdi:music",title:c.attributes.media_title||"Playing",detail:[c.attributes.media_artist,s.name].filter(Boolean).join(" · "),target:".media-card",control:{glyph:"mdi:pause",label:`Pause ${s.name}`,run:()=>void this.run(s.entity,()=>this.data.callService("media_player","media_pause",{entity_id:s.entity}))}});break}for(let s of this.tvList()){let c=this.entity(s.entity),d=(s.plex||[]).map((p)=>this.entity(p)).find((p)=>p&&(p.state==="playing"||p.state==="paused"));if(d){let p=d.attributes;e.push({key:"tv-"+s.entity,tone:"indigo",icon:"mdi:movie-open-play-outline",title:d.state==="paused"?"Paused":"Now showing",detail:String(p.media_series_title?`${p.media_series_title} · ${p.media_title||""}`:p.media_title||s.name||"Plex"),target:"flatwhite-tv-card"});continue}if(c&&!["off","unavailable","unknown","standby"].includes(c.state))e.push({key:"tv-"+s.entity,tone:"indigo",icon:"mdi:television",title:`${s.name||"TV"} on`,detail:c.attributes.media_title||c.attributes.source||"",target:"flatwhite-tv-card"})}{let s=this.config.energy;if(s){let d=((u)=>{let h=u?this.entity(u):void 0,m=Number.parseFloat(h?.state??"");if(!h||!Number.isFinite(m))return;return String(h.attributes.unit_of_measurement||"W").toLowerCase()==="kw"?m:m/1000})(s.battery_power);if(d!==void 0&&s.battery_invert)d=-d;let p=Number.parseFloat(t(s.battery_soc)??"");if(d!==void 0&&Math.abs(d)>0.2)e.push({key:"battery",tone:d<0?"green":"blue",icon:d<0?"mdi:battery-charging":"mdi:home-battery-outline",title:`Battery ${d<0?"charging":"powering the house"}`,detail:[Number.isFinite(p)?`${Math.round(p)}%`:"",`${Math.abs(d).toFixed(1)} kW`].filter(Boolean).join(" · "),target:"flatwhite-energy-card"});let g=t(s.status);if(g==="expensive"||g==="peak")e.push({key:"price",tone:"red",icon:"mdi:currency-usd",title:"Peak power",detail:"Hold off on big loads",target:"flatwhite-energy-card"});else if(g==="free")e.push({key:"price",tone:"green",icon:"mdi:currency-usd-off",title:"Free power",detail:"Good time for big loads",target:"flatwhite-energy-card"})}}let r=this.dishPrefix();if(r){let s=t(`sensor.${r}_operation_state`),c=new Date(t(`sensor.${r}_program_finish_time`)||""),d=Number(t(`sensor.${r}_program_progress`));if(s==="run"||s==="pause"||s==="delayedstart"){let p=Number.isNaN(c.getTime())?NaN:Math.max(0,Math.round((c.getTime()-Date.now())/60000));e.push({key:"dish",tone:"blue",icon:"mdi:dishwasher",title:s==="pause"?"Dishwasher paused":s==="delayedstart"?"Dishwasher starts later":Number.isNaN(p)?"Dishwasher running":`${p>=60?`${Math.floor(p/60)}h ${p%60}m`:`${p} min`} left`,detail:["Dishwasher",Number.isFinite(d)?`${Math.round(d)}%`:""].filter(Boolean).join(" · "),target:"flatwhite-dishwasher-card"})}else if(s==="finished")e.push({key:"dish",tone:"blue",icon:"mdi:dishwasher",title:"Dishwasher finished",detail:"Ready to unload",target:"flatwhite-dishwasher-card"})}for(let s of this.config.lights||[])if(s.door&&t(s.door)==="on"){let c=(this.config.rooms||[]).find((d)=>d.id===s.room)?.name||s.name;e.push({key:`door-${s.door}`,tone:"amber",icon:"mdi:door-open",title:`${c} door open`,detail:s.name,target:".light-tile"})}{let s=this.config.printer?.prefix,c=s?t(`sensor.${s}_print_status`):void 0;if(s&&(c==="running"||c==="pause"||c==="prepare")){let d=Number(t(`sensor.${s}_print_progress`)),p=Number(t(`sensor.${s}_remaining_time`)),g=Number.isFinite(p)?Math.round(p*60):NaN;e.push({key:"print",tone:"teal",icon:"mdi:printer-3d-nozzle",title:c==="pause"?"Print paused":c==="prepare"?"Print starting":Number.isFinite(g)&&g>0?`${g>=60?`${Math.floor(g/60)}h ${g%60}m`:`${g} min`} left`:"Printing",detail:["3D printer",Number.isFinite(d)?`${Math.round(d)}%`:""].filter(Boolean).join(" · "),target:"flatwhite-printer-card"})}}let a=this.entity(this.config.vacuum);if(a&&["cleaning","returning","paused","error"].includes(a.state)){let s=this.config.vacuum.split(".")[1],c=t(`sensor.${s}_current_room`);e.push({key:"vac",tone:a.state==="error"?"red":"teal",icon:"mdi:robot-vacuum",title:a.state==="cleaning"?"Vacuum cleaning":a.state==="returning"?"Vacuum heading home":a.state==="paused"?"Vacuum paused":"Vacuum needs help",detail:ie(c)?c:"Robot vacuum",target:"flatwhite-vacuum-card"})}if(this.entity(this.config.coffee?.entity)?.state==="on")e.push({key:"coffee",tone:"crema",icon:"mdi:coffee",title:"Linea Micra on",detail:"Coffee machine",target:"flatwhite-coffee-card"});let l=this.config.tesla?.prefix;if(l){let s=(t(`sensor.${l}_charging`)||"").toLowerCase(),c=Number(t(`sensor.${l}_battery_level`));if(s==="charging"||s==="starting")e.push({key:"tesla",tone:"green",icon:"mdi:ev-station",title:`Charging${Number.isFinite(c)?` · ${Math.round(c)}%`:""}`,detail:this.config.tesla?.name||"Tesla",target:"flatwhite-tesla-card"});else if(Number.isFinite(c)&&c<=20)e.push({key:"tesla",tone:"red",icon:"mdi:battery-alert-variant-outline",title:`Battery ${Math.round(c)}%`,detail:this.config.tesla?.name||"Tesla",target:"flatwhite-tesla-card"})}return e}attention(){let e=[];if(!this.data)return e;let t=this.data.states,i=this.config.attention||{},r=this.config.vacuum;if(r?.startsWith("vacuum.")){let o=r.split(".")[1];for(let l of Re(t,o,this.config.vacuum_name||"the vacuum"))e.push({key:"vac-"+l.key,tone:l.tone,glyph:l.glyph,text:l.text.charAt(0).toUpperCase()+l.text.slice(1),go:()=>{let s=this.root.querySelector("flatwhite-vacuum-card");if(s)s.scrollIntoView({behavior:"smooth",block:"center"});else D(this,l.entity)}})}let a=this.config.energy;if(a?.battery_soc){let o=Number.parseFloat(t[a.battery_soc]?.state??""),l=a.battery_reserve??0;if(Number.isFinite(o)&&l>0&&o<=l+1)e.push({key:"home-batt",tone:"amber",glyph:"mdi:home-battery-outline",text:`Home battery at reserve · ${Math.round(o)}%`,detail:"Running on the grid",go:()=>D(this,a.battery_soc)})}for(let o of i.offline||[]){let l=t[o.entity]?.state;if(!l||l==="unavailable")e.push({key:"off-"+o.entity,tone:"red",glyph:"mdi:lan-disconnect",text:`${o.name} is offline`,go:()=>D(this,o.entity)})}if(i.batteries!==!1){let o=typeof i.batteries==="number"?i.batteries:15,l=new RegExp(i.ignore||"iphone|ipad|phone|watch|macbook|_soc|minsoc|foxess","i"),s=r?.split(".")[1]||"#",c=Object.values(t).filter((d)=>d.entity_id.startsWith("sensor.")&&d.attributes.device_class==="battery"&&d.attributes.unit_of_measurement==="%"&&!l.test(d.entity_id)&&!d.entity_id.includes(s)&&d.entity_id!==a?.battery_soc&&Number.isFinite(Number.parseFloat(d.state))&&Number.parseFloat(d.state)<=o);if(c.length){let d=(p)=>String(p.attributes.friendly_name||p.entity_id).replace(/\s*battery$/i,"");e.push({key:"batts",tone:"amber",glyph:"mdi:battery-low",text:c.length===1?`${d(c[0])} battery ${Math.round(Number(c[0].state))}%`:`${c.length} batteries low`,detail:c.length>1?c.map(d).slice(0,3).join(", "):void 0,go:()=>D(this,c[0].entity_id)})}}if(i.updates!==!1&&this.data.user?.is_admin){let o=Object.values(t).filter((l)=>l.entity_id.startsWith("update.")&&l.state==="on");if(o.length)e.push({key:"updates",tone:"blue",glyph:"mdi:package-up",text:`${o.length} ${o.length===1?"update":"updates"} ready`,detail:o.map((l)=>String(l.attributes.title||l.attributes.friendly_name||"").replace(/\s*(firmware|update)$/i,"")).filter(Boolean).slice(0,2).join(", "),go:()=>this.go("/config/updates")})}return e}renderAttention(){let e=this.nodes.attention;if(!e)return;let t=this.room==="home"?this.attention():[],i=JSON.stringify(t.map((a)=>[a.key,a.text,a.detail,a.tone]));if(i===this.attSig)return;if(this.attSig=i,e.hidden=!t.length,!t.length){e.replaceChildren();return}let r=n("span","attention-label");r.append(M("mdi:bell-badge-outline"),n("span","","Needs attention")),e.replaceChildren(r,...t.map((a)=>{let o=n("button",`attention-chip tone-${a.tone}`);o.type="button";let l=n("span","att-icon");l.append(M(a.glyph));let s=n("span","att-text");if(s.append(n("span","att-title",a.text)),a.detail)s.append(n("span","att-detail",a.detail));if(o.append(l,s),a.go)o.addEventListener("click",a.go);return o}))}buildScenes(){let e=(this.config.actions||[]).filter((r)=>r.room===this.room),t=(this.config.readings||[]).filter((r)=>r.room===this.room);if(!e.length&&!t.length)return;let i=n("article","scenes-card");if(e.length){let r=n("div","scenes-head");r.append(n("h2","",this.room==="home"?"Quick actions":"Scenes")),i.append(r);let a=n("div","scenes");for(let o of e){let l=n("button","scene");l.type="button";let s=n("span","scene-icon");s.append(M(o.icon||"mdi:play-circle-outline"));let c=n("span","scene-text"),d=n("span","scene-detail",o.detail||"");c.append(n("span","scene-name",o.name),d),l.append(s,c),l.addEventListener("click",()=>{if(o.confirm&&!(this.armedScene===o&&Date.now()-this.armedSceneAt<4000)){this.armedScene=o,this.armedSceneAt=Date.now(),this.renderScenes(),setTimeout(()=>this.renderScenes(),4100);return}this.armedScene=void 0,this.runScene(o)}),a.append(l),this.sceneNodes.push({cfg:o,button:l,detail:d})}i.append(a)}if(t.length){let r=n("div","readings");for(let a of t){let o=n("button","reading");o.type="button",o.addEventListener("click",()=>D(this,a.entity));let l=n("span","reading-icon"),s=this.data?.states[a.entity];l.append(M(a.icon||(s?.attributes.device_class==="temperature"?"mdi:thermometer":s?.attributes.device_class==="humidity"?"mdi:water-percent":s?.attributes.device_class==="illuminance"?"mdi:brightness-6":s?.attributes.device_class==="battery"?"mdi:battery-outline":s?.attributes.device_class==="motion"||s?.attributes.device_class==="occupancy"?"mdi:motion-sensor":"mdi:gauge")));let c=n("span","reading-value"),d=n("span","reading-text");d.append(c,n("span","reading-name",a.name||String(s?.attributes.friendly_name||a.entity))),o.append(l,d),r.append(o),this.readingNodes.push({cfg:a,value:c})}i.append(r)}return i}async runScene(e){let t=e.entity.split(".")[0],[i,r]=(e.service||(t==="script"?"script.turn_on":t==="scene"?"scene.turn_on":t==="automation"?"automation.trigger":"homeassistant.toggle")).split("."),a=this.sceneNodes.find((o)=>o.cfg===e);a?.button.classList.add("running"),await this.run("scene-"+e.entity,()=>this.data.callService(i,r,{entity_id:e.entity,...e.data||{}})),setTimeout(()=>{a?.button.classList.remove("running")},1200)}renderScenes(){for(let e of this.sceneNodes){let t=e.cfg.state||(e.cfg.entity.startsWith("script.")?e.cfg.entity:""),i=t?this.entity(t)?.state:void 0,r=i==="on"||i==="playing";e.button.classList.toggle("on",r),e.button.disabled=!P(this.data)||this.pending.has("scene-"+e.cfg.entity);let a=this.armedScene===e.cfg&&Date.now()-this.armedSceneAt<4000;e.button.classList.toggle("armed",a),e.detail.textContent=a?"Tap again to start":e.cfg.state?r?"On":"Off":r?"Running":e.cfg.detail||""}for(let e of this.readingNodes){let t=this.entity(e.cfg.entity),i=t?.state,r=t?.attributes.unit_of_measurement||"",a=t?.attributes.device_class,o="—";if(ie(i))if(e.cfg.entity.startsWith("binary_sensor."))o=a==="motion"||a==="occupancy"||a==="presence"?i==="on"?"Someone in":"Clear":a==="door"||a==="window"||a==="opening"?i==="on"?"Open":"Closed":i==="on"?"On":"Off";else if(_e(i)){let l=Number(i);o=`${a==="temperature"?l.toFixed(1):Math.round(l)}${r==="%"?"%":r?` ${r}`.replace(" °","°"):""}`}else o=q(i);e.value.textContent=o}}renderWall(){let e=this.nodes.page,t=this.wall(),i=this.lite();e.classList.toggle("wall",t),e.classList.toggle("lite",i),this.toggleAttribute("lite",i);for(let o of[this.coffee,this.tesla,this.vacuumCard,this.printerCard,this.networkCard,...this.tvCards,this.energyCard,this.dishCard,this.weatherCard,this.schoolCard,this.screenCard])o?.toggleAttribute("lite",i);let r=this.nodes.night,a=this.nightNow();if(r.hidden=!a,e.classList.toggle("night-on",a),a){let o=new Date,l=this.data?.locale?.language||navigator.language;this.nodes.nightTime.textContent=new Intl.DateTimeFormat(l,{hour:"numeric",minute:"2-digit"}).format(o).replace(/\s?[ap]\.?m\.?$/i,""),this.nodes.nightDate.textContent=new Intl.DateTimeFormat(l,{weekday:"long",day:"numeric",month:"long"}).format(o);let s=this.entity(this.config.weather),c=_e(s?.attributes.temperature)?`${Math.round(Number(s.attributes.temperature))}°`:"",d=this.config.school&&this.entity(this.config.school.tomorrow)?.state==="on"&&o.getHours()>=12?"School tomorrow":"";this.nodes.nightNote.textContent=[c,d].filter(Boolean).join(" · ")}if(t&&this.room!=="home"&&Date.now()-this.lastTouch>(this.config.wall?.home_after??120)*1000)this.room="home",this.build(),this.update()}renderPeople(){let e=this.nodes.people;if(!e)return;let i=(this.config.people||[]).map((a)=>this.entity(a)).filter((a)=>!!a),r=JSON.stringify(i.map((a)=>[a.entity_id,a.state,a.attributes.entity_picture]));if(r===this.peopleSig)return;this.peopleSig=r,e.hidden=!i.length,e.replaceChildren(...i.map((a)=>{let o=String(a.attributes.friendly_name||a.entity_id.split(".")[1]),l=a.state==="home",s=n("button",`person${l?" is-home":""}`);s.type="button",s.addEventListener("click",()=>D(this,a.entity_id));let c=n("span","avatar"),d=a.attributes.entity_picture;if(d)c.style.backgroundImage=`url("${d}")`;else c.textContent=o.charAt(0).toUpperCase();let p=l?"Home":a.state==="not_home"?"Away":q(a.state);return s.append(c,n("span","person-name",o),n("span","person-where",p)),s.setAttribute("aria-label",`${o}: ${p}`),s}))}buildComfort(){let e=n("article","comfort-card"),t=n("div","comfort-head");t.append(M("mdi:home-thermometer-outline"),n("h2","","Comfort"));let i=n("div","comfort-row");for(let r of this.config.comfort||[]){let a=n("button",`comfort-tile${r.outdoor?" outdoor":""}`);a.type="button",a.addEventListener("click",()=>D(this,r.temperature));let o=n("span","comfort-temp"),l=n("span","comfort-hum");a.append(n("span","comfort-name",r.name),o,l),i.append(a),this.comfortNodes.push({cfg:r,tile:a,temp:o,hum:l})}return e.append(t,i),e}buildGlance(){let e=n("section","wall-glance");e.setAttribute("aria-label","At a glance");let t={},i=(r,a,o,l)=>{let s=n(l?"button":"div",`gl-tile glance-${r}`);if(l)s.type="button";let c=n("span","gl-top"),d=n("span","gl-icon");d.append(M(a)),t[r+"Icon"]=d;let p=n("span","gl-text");if(t[r+"Label"]=n("span","gl-label",o),t[r]=n("span","gl-value","–"),p.append(t[r+"Label"],t[r]),c.append(d,p),t[r+"Detail"]=n("span","gl-detail"),s.append(c,t[r+"Detail"]),l)s.addEventListener("click",()=>D(this,l));return e.append(s),s};if(i("weather","mdi:weather-partly-cloudy","Today",this.config.weather),t.tomorrowTile=i("tomorrow","mdi:weather-partly-cloudy","Tomorrow",this.config.weather),this.config.sea)i("sea","mdi:waves","Sea");return this.wallGlance=t,e}loadGlanceForecast(){let e=this.config.weather;if(!e||this.glanceBusy||!this.data?.callWS||Date.now()-this.glanceFcAt<1800000)return;this.glanceBusy=!0,this.data.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:"daily"},target:{entity_id:e},return_response:!0}).then((t)=>{this.glanceFc=t?.response?.[e]?.forecast??[],this.glanceFcAt=Date.now()}).catch(()=>{this.glanceFcAt=Date.now()-1500000}).finally(()=>{this.glanceBusy=!1,this.renderGlance()})}loadSea(){let e=this.config.sea;if(!e||this.seaBusy||Date.now()-this.seaAt<3600000)return;this.seaBusy=!0;let t=`latitude=${e.latitude}&longitude=${e.longitude}&timezone=auto&forecast_days=2`;Promise.all([fetch(`https://api.open-meteo.com/v1/forecast?${t}&hourly=wind_speed_10m,wind_gusts_10m&wind_speed_unit=kn`).then((i)=>i.json()),fetch(`https://marine-api.open-meteo.com/v1/marine?${t}&hourly=wind_wave_height`).then((i)=>i.json()).catch(()=>({}))]).then(([i,r])=>{let a=i?.hourly?.time||[];this.seaHours=a.map((o,l)=>({time:new Date(o),wind:Number(i.hourly.wind_speed_10m?.[l]),gust:Number(i.hourly.wind_gusts_10m?.[l]),wave:Number(r?.hourly?.wind_wave_height?.[l])})),this.seaAt=Date.now()}).catch(()=>{this.seaAt=Date.now()-3300000}).finally(()=>{this.seaBusy=!1,this.renderGlance()})}renderGlance(){let e=this.wallGlance;if(!e||!this.wall())return;this.loadGlanceForecast(),this.loadSea();let t=(u)=>{let h=this.entity(u),m=Number.parseFloat(h?.state??"");if(!Number.isFinite(m))return;return String(h?.attributes.unit_of_measurement||"")==="W"?m/1000:m},i=(u)=>`${Math.abs(u)<10?Math.abs(u).toFixed(1):Math.round(Math.abs(u))} kW`,r=new Date,a=(u)=>{let h=new Date(r);return h.setDate(h.getDate()+u),this.glanceFc.find((m)=>{let b=new Date(m.datetime);return b.getFullYear()===h.getFullYear()&&b.getMonth()===h.getMonth()&&b.getDate()===h.getDate()})},o=this.entity(this.config.weather),l={sunny:"mdi:weather-sunny","clear-night":"mdi:weather-sunny",partlycloudy:"mdi:weather-partly-cloudy",cloudy:"mdi:weather-cloudy",rainy:"mdi:weather-rainy",pouring:"mdi:weather-pouring",lightning:"mdi:weather-lightning","lightning-rainy":"mdi:weather-lightning-rainy",fog:"mdi:weather-fog",windy:"mdi:weather-windy","windy-variant":"mdi:weather-windy",hail:"mdi:weather-hail",snowy:"mdi:weather-snowy","snowy-rainy":"mdi:weather-snowy-rainy",exceptional:"mdi:alert-circle-outline"},s=(u)=>u?{partlycloudy:"Partly cloudy","clear-night":"Clear","lightning-rainy":"Storms",pouring:"Heavy rain",rainy:"Rain",sunny:"Sunny",cloudy:"Cloudy",fog:"Fog",windy:"Windy","windy-variant":"Windy",lightning:"Storms"}[u]||q(u):"",c=(u)=>u>=35?"Very hot":u>=29?"Hot":u>=23?"Warm":u>=17?"Mild":u>=12?"Cool":"Cold",d=a(0),p=Number.parseFloat(String(o?.attributes.temperature??""));if(d&&Number.isFinite(Number(d.temperature))){let u=Math.round(Number(d.temperature));e.weather.textContent=`${u}°`;let h=[c(u),Number(d.precipitation_probability)>=30?`${Math.round(Number(d.precipitation_probability))}% rain`:s(d.condition)];e.weatherDetail.textContent=h.filter(Boolean).join(" · "),e.weatherIcon.replaceChildren(M(l[d.condition||""]||"mdi:weather-partly-cloudy")),e.weatherIcon.dataset.feel=u>=29?"hot":u<17?"cold":"mild"}else if(Number.isFinite(p))e.weather.textContent=`${Math.round(p)}°`,e.weatherDetail.textContent=`${s(o?.state)} · now`,e.weatherIcon.replaceChildren(M(l[o?.state||""]||"mdi:weather-partly-cloudy"));else e.weather.textContent="–",e.weatherDetail.textContent=this.glanceFcAt?"No forecast yet":"Loading…";let g=a(1);if(g&&Number.isFinite(Number(g.temperature))){let u=Math.round(Number(g.temperature));e.tomorrow.textContent=`${u}°`,e.tomorrowDetail.textContent=[c(u),Number(g.precipitation_probability)>=30?`${Math.round(Number(g.precipitation_probability))}% rain`:s(g.condition)].filter(Boolean).join(" · "),e.tomorrowIcon.replaceChildren(M(l[g.condition||""]||"mdi:weather-partly-cloudy")),e.tomorrowIcon.dataset.feel=u>=29?"hot":u<17?"cold":"mild",e.tomorrowTile.hidden=!1}else e.tomorrowTile.hidden=!0;if(e.sea){let u=(x)=>{let w=Number.isFinite(x.wave)?x.wave:0;return x.wind<7&&w<0.15?0:x.wind<11&&w<0.3?1:x.wind<17&&w<0.6?2:3},h=["Flat","Slight chop","Choppy","Rough"],m=(x)=>new Intl.DateTimeFormat(this.data?.locale?.language||void 0,{hour:"numeric"}).format(x).replace(/\s/g," ").toLowerCase(),b=(x,w,y)=>{let k=new Date(r);return k.setDate(k.getDate()+x),this.seaHours.filter((S)=>S.time.getDate()===k.getDate()&&S.time.getHours()>=w&&S.time.getHours()<y&&Number.isFinite(S.wind))},v=b(0,Math.max(6,r.getHours()),19),f=b(1,7,13);if(v.length){let x=u(v[0]),w=v.find((k)=>u(k)!==x),y=Math.round(Math.max(...v.map((k)=>k.wind)));e.sea.textContent=h[x],e.seaDetail.textContent=w?`${h[u(w)]} from ${m(w.time)}`:"All day",e.seaIcon.dataset.sea=String(x)}else if(f.length)e.sea.textContent="–",e.seaDetail.textContent="Dark now",delete e.seaIcon.dataset.sea;else e.sea.textContent="–",e.seaDetail.textContent=this.seaAt?"No forecast":"Loading…"}this.renderFlow()}buildFlow(){let e=this.config.energy||{},t=n("article","wall-flow"),i={},r=n("div","flow-head");i.rate=n("span","flow-rate"),r.append(n("h2","","Energy"),i.rate);let a=n("div","flow-stage"),o="http://www.w3.org/2000/svg",l=document.createElementNS(o,"svg");l.setAttribute("viewBox","0 0 440 260"),l.setAttribute("class","flow-lines"),l.setAttribute("aria-hidden","true");let s={sh:"M220 48 Q376 48 376 130",sg:"M220 48 Q64 48 64 130",sb:"M220 48 L220 212",gh:"M64 130 L376 130",bh:"M220 212 Q376 212 376 130",gb:"M64 130 Q64 212 220 212"};this.flowLines={};let c={sh:!!e.solar,sg:!!(e.solar&&e.grid),sb:!!(e.solar&&e.battery_power),gh:!!e.grid,bh:!!e.battery_power,gb:!!(e.grid&&e.battery_power)};for(let p of Object.keys(s)){if(!c[p])continue;let g=document.createElementNS(o,"path");g.setAttribute("d",s[p]),g.setAttribute("class","flow-line"),l.append(g),this.flowLines[p]=g}this.flowDots=document.createElementNS(o,"g"),l.append(this.flowDots),a.append(l);let d=(p,g,u,h)=>{let m=n(h?"button":"div",`flow-node flow-${p}`);if(h)m.type="button",m.addEventListener("click",()=>D(this,h));let b=n("span","flow-ring");i[p+"Icon"]=n("span","flow-icon"),i[p+"Icon"].append(M(g)),i[p]=n("span","flow-value","–"),b.append(i[p+"Icon"],i[p]),i[p+"Cap"]=n("span","flow-cap",u),m.append(b,i[p+"Cap"]),i[p+"Node"]=m,a.append(m)};if(e.solar)d("solar","mdi:solar-power-variant","Solar",e.solar);if(e.grid)d("grid","mdi:transmission-tower","Grid",e.grid);if(d("house","mdi:home","Home",e.home),e.battery_soc||e.battery_power)d("battery","mdi:home-battery","Battery",e.battery_soc||e.battery_power);return i.line=n("p","flow-summary"),t.append(r,a,i.line),this.flowNodes=i,this.flowSig="",t}renderFlow(){let e=this.flowNodes;if(!e||!this.wall())return;let t=this.config.energy||{},i=0.05,r=(C,R=!1)=>{let F=this.entity(C),I=Number.parseFloat(F?.state??"");if(!F||!Number.isFinite(I))return;let Q=String(F.attributes.unit_of_measurement||"W").toLowerCase(),Y=Q==="kw"?I:Q==="mw"?I*1000:I/1000;return R?-Y:Y},a=(C)=>`${Math.abs(C)<10?Math.abs(C).toFixed(1):Math.round(Math.abs(C))} kW`,o=r(t.solar),l=r(t.grid,!!t.grid_invert),s=r(t.battery_power,!!t.battery_invert),c=r(t.home),d=Math.max(0,o??0),p=l??0,g=s??0,u=Math.max(0,d+p+g),h=c!==void 0?t.home_includes_battery&&s!==void 0?Math.max(0,c+s):c:u,m=Math.max(0,-p),b=Math.max(0,p),v=Math.max(0,-g),f=Math.max(0,g),x=Math.min(d,m),w=d-x,y=Math.min(w,v);w-=y;let k=w,S=Math.min(b,Math.max(0,v-y)),E=b-S,_=Math.min(f,Math.max(0,m-x)),L=f-_,A=[{edge:"sh",kw:k,src:"solar"},{edge:"sg",kw:x,src:"solar"},{edge:"sb",kw:y,src:"solar"},{edge:"gh",kw:E,src:"grid"},{edge:"bh",kw:L,src:"battery"},{edge:"gb",kw:S,src:"grid"},{edge:"gb",kw:_,src:"battery",rev:!0}].filter((C)=>C.kw>i&&this.flowLines[C.edge]),z=(C)=>C>=4?1.6:C>=2?2.3:C>=0.8?3.2:4.6,T=A.map((C)=>`${C.edge}${C.rev?"r":""}${z(C.kw)}`).join("|");if(T!==this.flowSig&&this.flowDots){this.flowSig=T;let C="http://www.w3.org/2000/svg";this.flowDots.replaceChildren();for(let R of Object.keys(this.flowLines)){let F=A.find((I)=>I.edge===R);if(this.flowLines[R].classList.toggle("on",!!F),F)this.flowLines[R].dataset.src=F.src;else delete this.flowLines[R].dataset.src}for(let R of A){let F=this.flowLines[R.edge].getAttribute("d")||"",I=z(R.kw);for(let Q of[0,I/2]){let Y=document.createElementNS(C,"circle");Y.setAttribute("r","5"),Y.setAttribute("class","flow-dot"),Y.dataset.src=R.src;let V=document.createElementNS(C,"animateMotion");if(V.setAttribute("dur",`${I}s`),V.setAttribute("repeatCount","indefinite"),V.setAttribute("path",F),V.setAttribute("begin",`${-Q}s`),V.setAttribute("calcMode","linear"),R.rev)V.setAttribute("keyPoints","1;0"),V.setAttribute("keyTimes","0;1");Y.append(V),this.flowDots.append(Y)}}}if(e.solar)e.solar.textContent=o===void 0?"–":a(d),e.solarNode.classList.toggle("idle",d<=i),e.solarCap.textContent=o!==void 0&&d<=i?"Solar · off":"Solar";if(e.house.textContent=c===void 0&&o===void 0&&l===void 0?"–":a(h),e.houseCap.textContent="Home",e.grid)e.grid.textContent=l===void 0?"–":Math.abs(p)<=i?"0 kW":a(p),e.gridCap.textContent=l===void 0||Math.abs(p)<=i?"Grid":p>0?"Buying":"Selling",e.gridNode.dataset.flow=l===void 0||Math.abs(p)<=i?"none":p>0?"in":"out";if(e.battery){let C=Number.parseFloat(this.entity(t.battery_soc)?.state??"");e.battery.textContent=Number.isFinite(C)?`${Math.round(C)}%`:s===void 0?"–":a(g),e.batteryCap.textContent=s===void 0||Math.abs(g)<=i?Number.isFinite(C)&&C<=(t.battery_reserve??10)+0.5?"At reserve":Number.isFinite(C)&&C>=99.5?"Full":"Idle":g<0?`Charging ${a(g)}`:`Using ${a(g)}`,e.batteryIcon.replaceChildren(M(s!==void 0&&g<-i?"mdi:battery-charging":!Number.isFinite(C)?"mdi:home-battery":C>=80?"mdi:battery-high":C>=40?"mdi:battery-medium":"mdi:battery-low")),e.batteryNode.dataset.level=Number.isFinite(C)&&C<=20?"low":"ok"}let H=Number.parseFloat(this.entity(t.price)?.state??""),K=this.entity(t.status)?.state,j=K?{free:"Free power",cheap:"Cheap rate",standard:"Standard rate",peak:"Peak rate"}[K]||q(K):"";e.rate.textContent=[j,Number.isFinite(H)?H===0?"":`${(H*100).toFixed(H*100<10?1:0)}c/kWh`:""].filter(Boolean).join(" · "),e.rate.dataset.band=K||"";let N="";if(k>i)N=y>i&&x>i?"Solar is running the house, charging the battery and selling the rest":y>i?"Solar is running the house and charging the battery":x>i?"Solar is running the house and selling the rest":L>i&&E>i?"Solar, battery and grid are sharing the house":L>i?"Solar and battery are running the house":E>i?"Solar and grid are running the house":"Solar is running the house";else if(L>i)N=E>i?"Battery and grid are running the house":"The battery is running the house";else if(E>i)N=S>i?"The grid is running the house and charging the battery":"The grid is running the house";else if(y>i)N="Solar is charging the battery";e.line.textContent=N,e.line.hidden=!N}renderComfort(){if(!this.comfortNodes.length)return;let e=(l)=>{let s=Number.parseFloat(this.entity(l)?.state??"");return Number.isFinite(s)?s:void 0},t=this.comfortNodes.map((l)=>({n:l,t:e(l.cfg.temperature)})),i=t.filter((l)=>!l.n.cfg.outdoor&&l.t!==void 0),r=Math.max(...i.map((l)=>l.t)),a=Math.min(...i.map((l)=>l.t)),o=i.length>1&&r-a>=1;for(let{n:l,t:s}of t){l.temp.textContent=s===void 0?"–":`${s.toFixed(1)}°`;let c=e(l.cfg.humidity);l.hum.textContent=c===void 0?"":`${Math.round(c)}% humidity`,l.tile.classList.toggle("warmest",o&&!l.cfg.outdoor&&s===r),l.tile.classList.toggle("coolest",o&&!l.cfg.outdoor&&s===a)}}renderActivities(){let e=this.nodes.activities;if(!e)return;let t=this.room==="home"?this.activities():[],i=JSON.stringify(t.map((a)=>[a.key,a.title,a.detail,a.image,a.control?.glyph]));if(i===this.actSig)return;this.actSig=i;let r=new Set([...e.children].map((a)=>a.dataset.key));e.replaceChildren(...t.map((a)=>{let o=n("div",`activity tone-${a.tone}`);o.dataset.key=a.key;let l=n("button","activity-main");l.type="button";let s=n("span","activity-icon");if(a.image){let d=n("img");d.alt="",d.src=a.image,s.append(d),s.classList.add("art")}else s.append(M(a.icon||"mdi:circle"));let c=n("span","activity-text");if(c.append(n("span","activity-title",a.title),n("span","activity-detail",a.detail)),l.append(s,c),l.addEventListener("click",()=>{if(a.target)this.root.querySelector(a.target)?.scrollIntoView({behavior:"smooth",block:"center"})}),o.append(l),a.control){let d=G(a.control.label,a.control.glyph,a.control.run,"activity-control");o.append(d)}if(!r.has(a.key)&&r.size+t.length>0&&!this.calm())o.animate([{opacity:0,transform:"scale(.82)",filter:"blur(6px)"},{opacity:1,transform:"none",filter:"blur(0)"}],{duration:520,easing:"cubic-bezier(.3,1.35,.5,1)"});return o})),e.hidden=!t.length}buildRooms(){let e=n("article","rooms-card"),t=n("div","rooms-head");t.append(n("h2","","Rooms")),this.nodes.roomsSummary=n("span","rooms-summary"),t.append(this.nodes.roomsSummary),e.append(t);let i=n("div","rooms-list");return(this.config.rooms||[]).forEach((r,a)=>{let o=n("div","room-row");o.style.setProperty("--room",ft[a%ft.length]);let l=n("button","room-open");l.type="button",l.setAttribute("aria-label",`Open ${r.name}`);let s=n("span","room-icon");s.append(M(r.icon));let c=n("span","room-text"),d=n("span","room-detail");c.append(n("span","room-name",r.name),d),l.append(s,c),l.addEventListener("click",()=>{this.room=r.id,this.build(),this.update(),window.scrollTo({top:0,behavior:"smooth"})});let p=n("span","room-lights"),g=G(`Switch ${r.name} lights`,"mdi:lightbulb-group-outline",()=>void this.toggleRoom(r.id),"room-toggle");o.append(l,p,g),i.append(o),this.roomRows.push({id:r.id,row:o,detail:d,count:p,toggle:g})}),e.append(i),e}roomActivity(e){let t=[],i=(r)=>r?this.entity(r)?.state:void 0;for(let r of this.config.media||[]){if(r.room!==e)continue;let a=i(r.entity);if(a==="playing")t.push(`${r.name.replace(/^Living room /,"")} playing`);else if(/tv/i.test(r.entity)&&a&&!["off","unavailable","unknown","standby"].includes(a))t.push("TV on")}if(this.config.tvs)for(let r of this.config.tvs){if(r.room!==e)continue;let a=i(r.entity);if(a&&!["off","unavailable","unknown","standby"].includes(a))t.push(`${r.name||"TV"} on`)}for(let r of this.config.lights||[])if(r.room===e&&r.door&&i(r.door)==="on")t.push("Door open");if(e===this.place("coffee")||e===this.place("dishwasher")){if(e===this.place("coffee")&&i(this.config.coffee?.entity)==="on")t.push("Coffee on");let r=e===this.place("dishwasher")?this.dishPrefix():void 0,a=r?i(`sensor.${r}_operation_state`):void 0;if(a==="run")t.push("Dishwasher running");else if(a==="finished")t.push("Dishwasher finished")}{let r=this.config.printer?.prefix;if(r&&e===this.place("printer")){let a=i(`sensor.${r}_print_status`),o=Number(i(`sensor.${r}_print_progress`));if(a==="running")t.push(Number.isFinite(o)?`Printing ${Math.round(o)}%`:"Printing");else if(a==="pause")t.push("Print paused")}}if(e===this.place("vacuum")){let r=i(this.config.vacuum);if(r&&["cleaning","returning","paused","error"].includes(r))t.push(r==="cleaning"?"Vacuum cleaning":r==="returning"?"Vacuum heading home":r==="paused"?"Vacuum paused":"Vacuum needs help")}if(e===this.place("tesla")&&this.config.tesla?.prefix){let r=(i(`sensor.${this.config.tesla.prefix}_charging`)||"").toLowerCase();if(r==="charging"||r==="starting")t.push(`${this.config.tesla.name||"Car"} charging`)}return t}async toggleRoom(e){let t=(this.config.lights||[]).filter((a)=>a.room===e&&ie(this.entity(a.entity)?.state));if(!t.length||!P(this.data))return;let i=t.some((a)=>this.entity(a.entity)?.state==="on"),r=t.filter((a)=>this.entity(a.entity)?.state==="on"===i);this.nodes.error.hidden=!0;for(let a of r)this.intend(a.entity,i?"off":"on");this.update(),await Promise.all(r.map((a)=>this.send(a.entity,i?"turn_off":"turn_on")))}renderRooms(){if(!this.roomRows.length)return;let e=0;for(let t of this.roomRows){let i=(this.config.lights||[]).filter((l)=>l.room===t.id),r=i.filter((l)=>this.entity(l.entity)?.state==="on"),a=this.roomActivity(t.id);if(r.length||a.length)e++;t.row.classList.toggle("lit",r.length>0),t.row.classList.toggle("busy",a.length>0),t.count.textContent=r.length?String(r.length):"",t.count.setAttribute("aria-label",`${r.length} of ${i.length} lights on`),t.count.hidden=!r.length;let o=[...a];if(r.length)o.unshift(r.length===i.length&&i.length>1?"All lights on":`${r.length} ${r.length===1?"light":"lights"} on`);t.detail.textContent=o.join(" · ")||(i.length?`${i.length} ${i.length===1?"light":"lights"}, all off`:"Quiet"),t.toggle.hidden=!i.length,t.toggle.classList.toggle("on",r.length>0),t.toggle.setAttribute("aria-pressed",String(r.length>0)),t.toggle.setAttribute("aria-label",r.length?`Turn off ${i.length===1?"the light":"all lights"} in ${t.id.replace(/_/g," ")}`:`Turn on ${i.length===1?"the light":"all lights"} in ${t.id.replace(/_/g," ")}`),t.toggle.title=t.toggle.getAttribute("aria-label"),t.toggle.disabled=!P(this.data)}if(this.nodes.roomsSummary)this.nodes.roomsSummary.textContent=e?`${e} active`:"All quiet"}buildMedia(){let e=n("article","media-card"),t=n("div","media-head");t.append(n("h2","","Listening")),e.append(t);let i=n("div","speakers");i.setAttribute("role","radiogroup"),i.setAttribute("aria-label","Speaker"),this.speakerButtons=[];for(let h of this.config.media||[]){if(this.room!=="home"&&h.room!==this.room)continue;let m=n("button","speaker");m.type="button",m.setAttribute("role","radio");let b=n("img","speaker-photo");b.alt="";let v=si(h),f=n("span","speaker-glyph");f.append(M(v.glyph)),U(b,W(v.file),f),m.append(b,f,n("span","speaker-name",h.name.replace(/^Living room /,""))),m.addEventListener("click",()=>{this.selectedMedia=h.entity,this.update()}),this.speakerButtons.push({entity:h.entity,button:m}),i.append(m)}i.hidden=this.speakerButtons.length<2,e.append(i);let r=n("div","media-display"),a=n("div","album"),o=n("img");o.alt="Current album artwork",o.hidden=!0;let l=n("span","album-fallback");l.append(M("mdi:music")),a.append(o,l);let s=n("div","track");this.mediaNodes.title=n("div","track-title"),this.mediaNodes.artist=n("div","track-artist"),s.append(this.mediaNodes.title,this.mediaNodes.artist),r.append(a,s),e.append(r),this.mediaNodes.art=o,this.mediaNodes.fallback=l;let c=n("div","transport");this.mediaNodes.previous=G("Previous track","mdi:skip-previous",()=>void this.media("media_previous_track")),this.mediaNodes.play=G("Play / pause","mdi:play",()=>void this.media("media_play_pause"),"play-button"),this.mediaNodes.next=G("Next track","mdi:skip-next",()=>void this.media("media_next_track")),c.append(this.mediaNodes.previous,this.mediaNodes.play,this.mediaNodes.next),e.append(c);let d=n("div","volume");d.append(M("mdi:volume-low"));let p=n("input");p.type="range",p.min="0",p.max="100",p.step="1",p.setAttribute("aria-label","Speaker volume");let g=ce((h)=>void this.data?.callService("media_player","volume_set",{entity_id:this.selectedMedia,volume_level:h/100}).catch(()=>{}));p.addEventListener("input",()=>{this.mediaNodes.volumeText.textContent=p.value+"%",g(Number(p.value))}),p.addEventListener("change",()=>g(Number(p.value),!0)),this.mediaNodes.volume=p,this.mediaNodes.volumeText=n("span","volume-value"),d.append(p,this.mediaNodes.volumeText),e.append(d);let u=n("button","open-player","Open player");return u.addEventListener("click",()=>D(this,this.selectedMedia)),e.append(u),e}glance(e,t,i,r,a){let o=n("button","glance");o.type="button",o.addEventListener("click",()=>D(this,r));let l=n("span","glance-icon");l.append(M(i));let s=n("div"),c=n("div","glance-state");s.append(n("span","glance-name",t),c);let d=n("span","glance-detail");o.append(l,s,d),e.append(o),this.glanceNodes.push({id:r,state:c,detail:d,kind:a})}optimistic=new Map;entity(e){let t=e?this.data?.states[e]:void 0,i=e?this.optimistic.get(e):void 0;if(!i||!t)return t;let r=i.brightness;if(t.state===i.state&&(r===void 0||i.state!=="on"||Math.abs(Number(t.attributes.brightness||0)-r)<=3)||Date.now()>i.until)return this.optimistic.delete(e),t;return{...t,state:i.state,attributes:{...t.attributes,...r!==void 0?{brightness:r}:{}}}}intend(e,t,i){this.optimistic.set(e,{state:t,brightness:i,until:Date.now()+4000})}async send(e,t,i={}){try{await this.data.callService(e.split(".")[0],t,{entity_id:e,...i})}catch{this.optimistic.delete(e),this.nodes.error.textContent="That light did not respond. Please try again.",this.nodes.error.hidden=!1,this.update()}}dimmers=new Map;dim(e,t,i=!1){let r=this.entity(e)?.state==="on";if(this.intend(e,"on",Math.round(t*2.55)),!r)this.update();let a=this.dimmers.get(e);if(!a)a=ce((o)=>void this.send(e,"turn_on",{brightness_pct:o})),this.dimmers.set(e,a);if(a(t,i),i)this.update()}place(e){return this.config.placement?.[e]??{tv:"living_room",coffee:"kitchen",dishwasher:"kitchen",vacuum:"studio",tesla:"garage",printer:"studio",network:"hallway",energy:"garage",school:"",screen_time:""}[e]}tvList(){if(this.config.tvs?.length)return this.config.tvs;let e=this.tvEntity();return e?[{entity:e,name:"TV",room:this.place("tv")}]:[]}tvEntity(){if(this.config.tv)return this.config.tv;return(this.config.media||[]).find((e)=>/(^|[._ ])tv($|[._ ])/i.test(e.entity)||/\bTV\b/.test(e.name))?.entity}dishPrefix(){return this.config.dishwasher?.match(/^sensor\.(.+)_operation_state$/)?.[1]}update(){if(!this.nodes.page)return;let e=this.dark();this.nodes.page.classList.toggle("dark",e),this.nodes.page.classList.toggle("light",!e),this.nodes.page.style.colorScheme=e?"dark":"light";let t=Oe.some(([d])=>d===this.prefs.backdrop)?this.prefs.backdrop:"stone";for(let[d]of Oe)this.nodes.page.classList.toggle(`bd-${d}`,d===t);for(let d of this.swatches)d.button.classList.toggle("selected",d.id===t),d.button.setAttribute("aria-pressed",String(d.id===t));{let d=oi(new Date().getHours()),p=this.nodes.sky;d.forEach((g,u)=>p.style.setProperty(`--c${(u+1)%5}`,g))}if(this.nodes.theme.setAttribute("aria-label",e?"Switch to light mode":"Switch to dark mode"),this.nodes.theme.title=e?"Switch to light mode":"Switch to dark mode",this.coffee){if(this.coffee.setAttribute("appearance",e?"dark":"light"),this.data)this.coffee.hass=this.data}if(this.tesla){if(this.tesla.setAttribute("appearance",e?"dark":"light"),this.data)this.tesla.hass=this.data}if(this.vacuumCard){if(this.vacuumCard.setAttribute("appearance",e?"dark":"light"),this.data)this.vacuumCard.hass=this.data}if(this.printerCard){if(this.printerCard.setAttribute("appearance",e?"dark":"light"),this.data)this.printerCard.hass=this.data}if(this.networkCard){if(this.networkCard.setAttribute("appearance",e?"dark":"light"),this.data)this.networkCard.hass=this.data}for(let d of[...this.tvCards,this.energyCard,this.dishCard,this.weatherCard,this.schoolCard,this.screenCard]){if(!d)continue;if(d.setAttribute("appearance",e?"dark":"light"),this.data)d.hass=this.data}let i=new Date,r=this.data?.locale?.language||navigator.language;this.nodes.date.textContent=new Intl.DateTimeFormat(r,{weekday:"long",day:"numeric",month:"long"}).format(i);let a=i.getHours(),o=this.room==="home"?`${a<12?"Good morning":a<18?"Good afternoon":"Good evening"}${((d)=>d?`, ${d}`:"")(this.config.name||this.data?.user?.name?.split(" ")[0]||"")}.`:(this.config.rooms||[]).find((d)=>d.id===this.room)?.name||"Home";this.nodes.greeting.textContent=o,this.nodes.clock.textContent=new Intl.DateTimeFormat(r,{hour:"2-digit",minute:"2-digit"}).format(i);let l=(this.config.lights||[]).filter((d)=>this.entity(d.entity)?.state==="on").length;this.nodes.summary.textContent=!P(this.data)?"Home Assistant is disconnected. Controls are unavailable.":this.room==="home"?`${l?`${l} ${l===1?"light is":"lights are"} on`:"All lights are off"}`:(()=>{let d=(this.config.lights||[]).filter((u)=>u.room===this.room),p=d.filter((u)=>this.entity(u.entity)?.state==="on").length,g=(this.config.media||[]).filter((u)=>u.room===this.room).length;return[d.length?`${p?`${p} on`:"No lights on"} · ${d.length} ${d.length===1?"light":"lights"}`:"",g?`${g} ${g===1?"speaker or screen":"speakers and screens"}`:""].filter(Boolean).join(" · ")||"Nothing connected here yet"})(),this.nodes.connection.textContent=P(this.data)?"Home Assistant":"Disconnected";for(let d of this.navs)d.count.textContent=d.id==="home"?"":String((this.config.lights||[]).filter((p)=>p.room===d.id&&this.entity(p.entity)?.state==="on").length||"");let s=this.entity(this.config.weather),c=s?.state==="sunny"?"mdi:weather-sunny":s?.state==="rainy"||s?.state==="pouring"?"mdi:weather-rainy":s?.state==="clear-night"?"mdi:weather-night":"mdi:weather-partly-cloudy";this.nodes.weather.replaceChildren(M(c),n("span","weather-temperature",_e(s?.attributes.temperature)?`${Math.round(Number(s?.attributes.temperature))}${s?.attributes.temperature_unit||"°C"}`:"—"),n("span","weather-description",{partlycloudy:"Partly cloudy","clear-night":"Clear night",lightning:"Thunderstorms","lightning-rainy":"Thunderstorms",snowy:"Snow",rainy:"Rain",pouring:"Heavy rain",snowy_rainy:"Sleet",windy:"Windy",fog:"Fog"}[s?.state||""]||q(s?.state))),this.nodes.weather.disabled=!s;for(let d of this.lightTiles){let p=this.entity(d.config.entity),g=P(this.data)&&ie(p?.state),u=p?.state==="on",h=this.litBefore.get(d.config.entity);if(this.litBefore.set(d.config.entity,u),h===!1&&u&&!this.calm())d.toggle.animate([{boxShadow:"0 0 0 0 rgba(255,182,72,.75)"},{boxShadow:"0 0 0 34px rgba(255,182,72,0)"}],{duration:900,easing:"cubic-bezier(.16,1,.3,1)"}),d.element.animate([{filter:"brightness(1.25)"},{filter:"brightness(1)"}],{duration:900,easing:"cubic-bezier(.16,1,.3,1)"});if(d.element.classList.toggle("on",u),d.state.textContent=g?u?d.range&&typeof p?.attributes.brightness==="number"&&p.attributes.brightness>0?Math.round(p.attributes.brightness/255*100)+"%":"On":"Off":"Unavailable",d.toggle.disabled=!g,d.door){let m=this.entity(d.config.door)?.state;d.door.textContent=m==="on"?"Door open":m==="off"?"Door closed":"",d.door.hidden=!d.door.textContent,d.door.classList.toggle("open",m==="on")}if(d.toggle.setAttribute("aria-label",`Turn ${d.config.name} ${u?"off":"on"}`),d.toggle.setAttribute("aria-pressed",String(u)),d.range){let m=p?.attributes.supported_color_modes,b=Array.isArray(m)?m.some((f)=>f!=="onoff"):typeof p?.attributes.brightness==="number",v=Math.round(Number(p?.attributes.brightness||0)/255*100);if(d.range.disabled=!g||!b,!d.range.matches(":active"))d.range.value=String(Math.max(1,v));if(d.range.parentElement.hidden=!b,d.level&&!d.range.matches(":active"))d.level.textContent=u?v>0?v+"%":"On":"Off"}}if(this.nodes.lightCount)this.nodes.lightCount.textContent=`${this.lightTiles.filter((d)=>this.entity(d.config.entity)?.state==="on").length} on`;if(this.mediaNodes.title){let d=this.entity(this.selectedMedia),p=P(this.data)&&ie(d?.state),g=d?.state==="playing",u=!!d?.attributes.media_title;this.mediaNodes.title.textContent=d?.attributes.media_title||(!p?"Unavailable":d?.state==="off"?"Player is off":"Nothing playing"),this.mediaNodes.artist.textContent=d?.attributes.media_artist||d?.attributes.media_album_name||(this.config.media||[]).find((x)=>x.entity===this.selectedMedia)?.name||"";for(let x of this.speakerButtons){let w=x.entity===this.selectedMedia;x.button.classList.toggle("selected",w),x.button.setAttribute("aria-checked",String(w));let y=this.entity(x.entity)?.state;x.button.classList.toggle("playing",y==="playing")}let h=d?.attributes.entity_picture,m=this.mediaNodes.art;if(m.hidden=!h,h&&m.getAttribute("src")!==h)m.src=h;this.mediaNodes.fallback.hidden=!!h;let b=Number(d?.attributes.supported_features||0);for(let[x,w]of[["previous",16],["next",32],["play",g?1:16384]]){let y=this.mediaNodes[x];y.disabled=!p||this.pending.has(this.selectedMedia)||!(b&w)||!g&&!u&&d?.state!=="paused"}this.mediaNodes.play.replaceChildren(M(g?"mdi:pause":"mdi:play")),this.mediaNodes.play.setAttribute("aria-label",g?"Pause playback":"Resume playback");let v=this.mediaNodes.volume,f=Math.round(Number(d?.attributes.volume_level||0)*100);if(v.disabled=!p||!(b&4),this.root.activeElement!==v&&!v.matches(":active"))v.value=String(f),this.mediaNodes.volumeText.textContent=p?f+"%":"—"}for(let d of this.glanceNodes){let p=this.entity(d.id);if(d.state.textContent=q(p?.state),d.detail.textContent="",d.kind==="dishwasher"){let g=this.entity(this.config.dishwasher_progress);if(p?.state?.toLowerCase().includes("run")&&ie(g?.state))d.detail.textContent=g.state+"%"}if(d.kind==="vacuum"){let g=p?.attributes.battery_level;d.state.textContent=q(p?.state),d.detail.textContent=_e(g)?g+"%":""}if(d.kind==="car")d.state.textContent=_e(p?.state)?p.state+"% battery":"Unavailable",d.detail.textContent=q(this.entity(this.config.car_charging)?.state)}this.renderActivities(),this.renderRooms(),this.renderAttention(),this.renderScenes(),this.renderPeople(),this.renderComfort(),this.renderWall(),this.renderGlance(),Se(this.root)}async run(e,t){if(this.pending.has(e)||!P(this.data))return;this.pending.add(e),this.nodes.error.hidden=!0,this.update();try{await t()}catch{this.nodes.error.textContent="That control did not respond. Please try again.",this.nodes.error.hidden=!1}finally{this.pending.delete(e),this.update()}}async toggleLight(e){let t=this.entity(e.entity);if(!ie(t?.state)||!P(this.data))return;let i=t.state!=="on";this.nodes.error.hidden=!0,this.intend(e.entity,i?"on":"off"),this.update(),await this.send(e.entity,i?"turn_on":"turn_off")}async media(e){if(!ie(this.entity(this.selectedMedia)?.state))return;await this.run(this.selectedMedia,()=>this.data.callService("media_player",e,{entity_id:this.selectedMedia}))}}function ie(e){return!!e&&e!=="unknown"&&e!=="unavailable"}function _e(e){return e!==null&&e!==void 0&&e!==""&&Number.isFinite(Number(e))}if(!customElements.get("flatwhite-coffee-card"))customElements.define("flatwhite-coffee-card",pe);if(!customElements.get("flatwhite-tesla-card"))customElements.define("flatwhite-tesla-card",he);if(!customElements.get("flatwhite-vacuum-card"))customElements.define("flatwhite-vacuum-card",ge);if(!customElements.get("flatwhite-tv-card"))customElements.define("flatwhite-tv-card",se);if(!customElements.get("flatwhite-dishwasher-card"))customElements.define("flatwhite-dishwasher-card",we);if(!customElements.get("flatwhite-printer-card"))customElements.define("flatwhite-printer-card",xe);if(!customElements.get("flatwhite-network-card"))customElements.define("flatwhite-network-card",ve);if(!customElements.get("flatwhite-energy-card"))customElements.define("flatwhite-energy-card",ke);if(!customElements.get("flatwhite-school-card"))customElements.define("flatwhite-school-card",ue);if(!customElements.get("flatwhite-screen-time-card"))customElements.define("flatwhite-screen-time-card",be);if(!customElements.get("flatwhite-weather-card"))customElements.define("flatwhite-weather-card",ye);if(!customElements.get("flatwhite-home-card"))customElements.define("flatwhite-home-card",We);var O=window.customCards||(window.customCards=[]);if(!O.some((e)=>e.type==="flatwhite-coffee-card"))O.push({type:"flatwhite-coffee-card",name:"La Marzocco",description:"Micra, original Mini and Mini R. Real finishes and machine controls.",preview:!0});if(!O.some((e)=>e.type==="flatwhite-tesla-card"))O.push({type:"flatwhite-tesla-card",name:"Tesla",description:"Battery, range, charging, lock, sentry, climate and quick actions for a Tesla Fleet car.",preview:!1});if(!O.some((e)=>e.type==="flatwhite-vacuum-card"))O.push({type:"flatwhite-vacuum-card",name:"Robot vacuum",description:"Live map, rooms, start / pause / dock and cleaning mode for Dreame and Mova vacuums.",preview:!1});if(!O.some((e)=>e.type==="flatwhite-tv-card"))O.push({type:"flatwhite-tv-card",name:"TV",description:"Your TV showing today's Two of a Kind illustration, with power, volume, apps and sources.",preview:!1});if(!O.some((e)=>e.type==="flatwhite-dishwasher-card"))O.push({type:"flatwhite-dishwasher-card",name:"Dishwasher",description:"Progress, finish time, programs, options, start and stop for Home Connect dishwashers.",preview:!1});if(!O.some((e)=>e.type==="flatwhite-printer-card"))O.push({type:"flatwhite-printer-card",name:"3D printer",description:"Progress, camera, temperatures and AMS filament for Bambu Lab printers.",preview:!1});if(!O.some((e)=>e.type==="flatwhite-network-card"))O.push({type:"flatwhite-network-card",name:"Network",description:"Internet status, speed test and Tailscale devices.",preview:!1});if(!O.some((e)=>e.type==="flatwhite-weather-card"))O.push({type:"flatwhite-weather-card",name:"Weather",description:"Now, the next hours and the week as temperature-range bars.",preview:!1});if(!O.some((e)=>e.type==="flatwhite-energy-card"))O.push({type:"flatwhite-energy-card",name:"Energy",description:"Home battery, solar, house and grid with the price band and today's grid cost.",preview:!1});if(!O.some((e)=>e.type==="flatwhite-home-card"))O.push({type:"flatwhite-home-card",name:"Flatwhite Home",description:"A personal Home Assistant dashboard with rooms, lights, listening and coffee.",preview:!1});
