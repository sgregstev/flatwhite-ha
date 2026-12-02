var Bt="/local/flatwhite-home/photos";function It(t){if(t)Bt=t.replace(/\/$/,"")}function j(t){return`${Bt}/${t}`}var Pt=new Map;function et(t){let e=Pt.get(t);if(!e)e=new Promise((n)=>{let r=new Image;r.onload=()=>n(!0),r.onerror=()=>n(!1),r.src=t}),Pt.set(t,e);return e}function W(t,e,n){if(t.dataset.photo===e)return;if(t.dataset.photo=e,t.hidden=!0,n)n.hidden=!1;et(e).then((r)=>{if(t.dataset.photo!==e)return;if(t.hidden=!r,n)n.hidden=r;if(r)t.src=e})}var yt={micra:"Linea Micra",mini:"Linea Mini","mini-r":"Linea Mini R"};var Ct={cream:"Cream",black:"Black",white:"White",red:"Red",blue:"Blue (2026)",satin:"Satin metal (Micra)",grey:"Grey (Mini)",brushed:"Brushed stainless",stainless:"Stainless steel","light-blue":"Light blue",yellow:"Yellow"},Mt={micra:["cream","black","white","red","blue","satin","brushed"],mini:["stainless","black","white","red","light-blue","yellow"],"mini-r":["cream","black","white","red","blue","grey","brushed"]};function Ot(t,e){if(t==="micra"||t==="mini"||t==="mini-r")return t;let n=e?.toLowerCase().replace(/[_-]+/g," ").trim()??"";if(/mini\s*r\b/.test(n))return"mini-r";return n.includes("mini")?"mini":"micra"}function pe(t,e){return Mt[t].includes(e)}function ce(t){return t==="mini"?"stainless":"cream"}function Lt(t,e){return e&&pe(t,e)?e:ce(t)}var jt={steamPower:["switch","steam_boiler",["steam_boiler_enable","steam_boiler"]],steamLevel:["select","steam_level",["steam_temp_select","steam_level"]],coffeeTarget:["number","coffee_target_temperature",["coffee_temp","coffee_target_temperature"]],coffeeReady:["sensor","coffee_boiler_ready_time",["coffee_boiler_ready_time"]],steamReady:["sensor","steam_boiler_ready_time",["steam_boiler_ready_time"]],brewing:["binary_sensor","brewing_active",["brew_active","brewing_active"]],brewStart:["sensor","brewing_start_time",["brewing_start_time"]],water:["binary_sensor","water_tank_empty",["water_tank","water_tank_empty"]],shots:["sensor","total_coffees_made",["drink_stats_coffee","total_coffees_made"]]};function Wt(t,e,n){let r=t.split(".").slice(1).join("."),a={};for(let s of Object.keys(jt)){let[c,d,l]=jt[s],o=e?n.filter((u)=>u.device_id===e&&!u.disabled_by&&u.entity_id.startsWith(c+".")&&l.some((b)=>u.unique_id?.endsWith("_"+b))):[],p=r?`${c}.${r}_${d}`:"",h=n.find((u)=>u.entity_id===p),g=!h||!h.disabled_by&&(!e||h.device_id===e);a[s]=o.length===1?o[0].entity_id:o.length>1||!g?"":p}return a}function rt(t){if(!t||t==="unavailable"||t==="unknown")return;let e=Date.parse(t);return Number.isFinite(e)?e:void 0}function J(t){return!!t&&t!=="unavailable"&&t!=="unknown"}function St(t,e){let n=Math.max(0,Math.ceil((t-e)/1000));return n>=60?`${Math.ceil(n/60)} min`:`${n} s`}function $t(t,e,n){if(t==="off")return"Off";if(t!=="on")return"Unavailable";if(e===void 0)return"On";return e>n?`Ready in ${St(e,n)}`:"Ready"}function Vt(t,e){if(t===void 0||t>e)return;let n=Math.floor((e-t)/1000);return`${Math.floor(n/60).toString().padStart(2,"0")}:${(n%60).toString().padStart(2,"0")}`}function Tt(t){return t==="Ready"||t==="On"||t.startsWith("Ready in")?"ready":"inactive"}function Ut(t){return t==="off"?"OK":t==="on"?"Refill needed":"Unavailable"}function i(t,e="",n){let r=document.createElement(t);if(e)r.className=e;if(n!==void 0)r.textContent=n;return r}function _(t){let e=document.createElement("ha-icon");return e.setAttribute("icon",t),e}function V(t,e,n,r="icon-button"){let a=i("button",r);return a.type="button",a.setAttribute("aria-label",t),a.title=t,a.append(_(e)),a.addEventListener("click",n),a}function D(t,e){if(e)t.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}function q(t){return!t||t==="unknown"||t==="unavailable"?"Unavailable":t.replace(/_/g," ").replace(/^./,(e)=>e.toUpperCase())}function R(t){return!!t&&t.connection?.connected!==!1}function K(t,e){t.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:e},bubbles:!0,composed:!0}))}function wt(t){try{return JSON.parse(localStorage.getItem(t)||"{}")}catch{return{}}}function st(t,e){try{localStorage.setItem(t,JSON.stringify(e))}catch{}}function Q(t){let e=t;if(!e||e.tagName!=="INPUT"||e.type!=="range")return;let n=Number(e.min||0),r=Number(e.max||100);e.style.setProperty("--v",`${Math.max(0,Math.min(100,(Number(e.value)-n)/(r-n||1)*100))}%`)}function kt(t){for(let e of t.querySelectorAll("input[type=range]"))Q(e)}function ot(t,e=300){let n=0,r,a=0;return(s,c=!1)=>{if(a=s,r!==void 0)clearTimeout(r),r=void 0;let d=()=>{n=Date.now(),r=void 0,t(a)},l=e-(Date.now()-n);if(c||l<=0)d();else r=window.setTimeout(d,l)}}var qt=':host{display:block;height:100%;min-height:328px;container-type:inline-size;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:var(--primary-text-color)}*{box-sizing:border-box}button,select{font:inherit}ha-card{height:100%;min-height:328px;border-radius:28px;display:grid;grid-template-rows:auto minmax(100px,1fr) auto auto;gap:14px;padding:22px;border:1px solid transparent;box-shadow:none;overflow:hidden}.signature.light{--fg:#29241f;--muted:#686057;--face:#f8f8ee;--well:#e8e4da;--line:#ded8ce;--success:#35834e;--warning:#9c6f0d;--danger:#9b342a}.signature.dark{--fg:#f5eadb;--muted:#c6b6a7;--face:#302621;--well:#514036;--line:#675344;--success:#80b88c;--warning:#e1ba69;--danger:#ffb4a5}.glass.light{--fg:#202a36;--muted:#546170;--face:#ffffffa8;--well:#ffffff7a;--line:#ffffffb3;--success:#287941;--warning:#966810;--danger:#a02f30}.glass.dark{--fg:#f6f8fb;--muted:#c0c9d7;--face:#253247a8;--well:#ffffff12;--line:#ffffff26;--success:#8bcb9a;--warning:#e6c16d;--danger:#ffb5ad}ha-card{background:var(--face);color:var(--fg);border-color:var(--line)}.glass{backdrop-filter:blur(24px)}header{display:flex;align-items:center;gap:10px}.heading{flex:1;min-width:0}h2{margin:0;font-size:25px;line-height:1.1;overflow-wrap:anywhere}.wordmark{display:block;width:148px;height:27px;background:var(--fg);mask:left center/contain no-repeat}.maker{display:block;width:80px;height:14px;margin-top:5px;background:var(--muted);mask:left center/contain no-repeat}.icon-button{border:1px solid var(--line);background:var(--well);color:var(--fg);height:38px;width:38px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;cursor:pointer}.settings{border-color:transparent;background:transparent;width:30px}.power.on{background:var(--fg);color:var(--face)}ha-icon{--mdc-icon-size:19px}button:disabled{opacity:.4;cursor:default}button:focus-visible,select:focus-visible{outline:3px solid var(--fg);outline-offset:3px}.body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:center;min-height:0}.read{min-width:0}.status{font-size:18px;font-weight:650;letter-spacing:-.025em;line-height:1.2}.detail{color:var(--muted);font-size:12px;margin-top:4px;line-height:1.3}.detail:empty{display:none}.reading{display:flex;align-items:baseline;margin-top:20px;font-variant-numeric:tabular-nums;white-space:nowrap}.value{font-size:48px;line-height:1;letter-spacing:-.04em;font-weight:500}.unit{font-size:25px;letter-spacing:-.025em}.caption{font-size:12px;color:var(--muted);margin-top:7px}.photo{width:100%;height:100%;max-height:190px;min-height:0;object-fit:contain}.controls{display:grid;gap:9px}.control-row{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px}.segmented{display:flex;border-radius:24px;background:var(--well);border:1px solid var(--line);padding:3px}.segment{height:33px;min-width:38px;padding:0 10px;background:transparent;color:var(--fg);border:0;border-radius:20px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}.segment.selected{background:var(--fg);color:var(--face)}.segment+.segment{margin-left:2px}footer{display:flex;justify-content:space-between;gap:12px}.indicator{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--muted)}.dot{height:6px;width:6px;border-radius:50%;background:var(--muted)}.dot[data-state=ready]{background:var(--success)}.dot[data-state=waiting]{background:var(--warning)}.error{font-size:12px;color:var(--danger);margin:0}dialog{color:var(--primary-text-color,#253042);background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#d4dae2);border-radius:24px;padding:24px;width:min(360px,calc(100vw - 32px));box-shadow:0 16px 60px #0003}dialog::backdrop{background:#10182766;backdrop-filter:blur(8px)}.sheet-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h3{font-size:18px;margin:0}.sheet-header .icon-button{color:inherit;border-color:var(--divider-color,#ddd);background:transparent}label{display:grid;gap:7px;margin-top:16px;font-size:13px;font-weight:600}select{width:100%;padding:11px 12px;border-radius:12px;border:1px solid var(--divider-color,#c7ced8);background:var(--secondary-background-color,#f4f6f9);color:inherit;font-weight:400}.sheet-note{font-size:12px;line-height:1.5;color:var(--secondary-text-color,#606b78);margin-bottom:0}@container(min-width:500px){.controls{grid-template-columns:1fr 1fr;gap:26px}.value{font-size:58px}.status{font-size:22px}.photo{max-height:200px}}@container(max-width:320px){ha-card{padding:16px;gap:12px}.wordmark{width:128px;height:24px}.settings{width:24px}.value{font-size:38px}.status{font-size:16px}.segment{min-width:30px;padding:0 7px}.photo{max-height:155px}.maker{display:none}}@media(prefers-reduced-motion:no-preference){button{transition:background .18s,color .18s,opacity .18s}.dot{transition:background .2s}}\n\n/* Text fallbacks when no wordmark/logo files are supplied. */\nh2:not(.wordmark){font-size:24px;font-weight:650;letter-spacing:-.025em}\n.maker:not(.logo){width:auto;height:auto;background:none;mask:none;-webkit-mask:none;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}\n.photo[hidden]{display:none}\n\n/* Polish: a bigger machine fills the card\'s middle, and no label under 12px. */\n.photo{max-height:250px}\n.indicator{font-size:12px}\n.maker:not(.logo){font-size:12px}\n';var I=`/*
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
.tv, .vacuum, .dishwasher, .printer, .network, .tesla, .energy, .school, .weather, ha-card.coffee {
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
.tv::before, .vacuum::before, .dishwasher::before, .printer::before, .network::before, .tesla::before, .energy::before, .school::before, .weather::before, ha-card.coffee::before {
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
.tv::after, .vacuum::after, .dishwasher::after, .printer::after, .network::after, .tesla::after, .energy::after, .school::after, .weather::after, ha-card.coffee::after {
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
.tv > *, .vacuum > *, .dishwasher > *, .printer > *, .network > *, .tesla > *, .energy > *, .school > *, .weather > *, ha-card.coffee > * { position: relative; z-index: 1; }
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
  .tv, .vacuum, .dishwasher, .printer, .network, .tesla, .energy, .school, .weather, ha-card.coffee { -webkit-backdrop-filter: none; backdrop-filter: none; }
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
`;class dt extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;registry=[];registryLoaded=!1;loadingRegistry=!1;preferences={};pending=!1;error="";timer;nodes={};levels=[];modelSelect;finishSelect;styleSelect;sheet;setConfig(t){if(!t.entity?.startsWith("switch."))throw Error("Select the La Marzocco power switch.");let e=this.config.entity!==t.entity;if(this.config={...t},e)this.preferences=wt("flatwhite-coffee:"+t.entity),this.registryLoaded=!1,this.registry=[];this.ensureDOM(),this.update()}set hass(t){this.data=t,this.ensureDOM(),this.loadRegistry(),this.update()}get hass(){return this.data}connectedCallback(){this.ensureDOM(),this.update()}disconnectedCallback(){if(this.timer)clearInterval(this.timer);this.timer=void 0}getCardSize(){return 7}getGridOptions(){return{columns:12,rows:6,min_columns:6,min_rows:5}}static getStubConfig(t){return{entity:Object.keys(t.states).find((e)=>e.startsWith("switch.")&&/lmlm|coffee_machine/.test(e))||"switch.coffee_machine",model:"auto",finish:"cream",style:"signature"}}async loadRegistry(){if(this.registryLoaded||this.loadingRegistry||!this.data?.callWS)return;this.loadingRegistry=!0;try{this.registry=await this.data.callWS({type:"config/entity_registry/list"}),this.registryLoaded=!0}catch{this.registryLoaded=!0}finally{this.loadingRegistry=!1,this.update()}}get deviceId(){return this.registry.find((t)=>t.entity_id===this.config.entity)?.device_id||this.data?.entities?.[this.config.entity]?.device_id}get model(){return Ot(this.preferences.model||this.config.model||"auto",this.data?.devices?.[this.deviceId||""]?.model)}get finish(){return Lt(this.model,this.preferences.finish||this.config.finish)}get cardStyle(){return this.preferences.style||this.config.style||"signature"}get bindings(){return Wt(this.config.entity,this.deviceId,this.registry)}entity(t){return this.data?.states[t]}get key(){return"flatwhite-coffee:"+this.config.entity}ensureDOM(){if(this.nodes.card)return;let t=i("style");t.textContent=qt+I,this.root.append(t);let e=i("ha-card","coffee");this.nodes.card=e,this.root.append(e);let n=i("header"),r=i("div","heading"),a=i("h2");this.nodes.title=a,r.append(a);let s=i("span","maker");s.setAttribute("role","img"),s.setAttribute("aria-label","La Marzocco"),s.textContent="La Marzocco",et(j("la-marzocco.svg")).then((f)=>{if(!f)return;s.textContent="",s.classList.add("logo"),s.style.maskImage=`url("${j("la-marzocco.svg")}")`}),r.append(s),n.append(r);let c=V("Machine appearance","mdi:dots-horizontal",()=>this.openSettings(),"icon-button settings");n.append(c),this.nodes.power=V("Turn machine on","mdi:power",()=>void this.power(),"icon-button power"),n.append(this.nodes.power),e.append(n);let d=i("div","body"),l=i("div","read");this.nodes.status=i("div","status"),this.nodes.status.setAttribute("role","status"),this.nodes.detail=i("div","detail");let o=i("div","reading");this.nodes.value=i("span","value","—"),this.nodes.unit=i("span","unit"),o.append(this.nodes.value,this.nodes.unit),this.nodes.caption=i("div","caption","Coffee target"),l.append(this.nodes.status,this.nodes.detail,o,this.nodes.caption),this.nodes.photo=i("img","photo"),d.append(l,this.nodes.photo),e.append(d);let p=i("div","controls"),h=i("div","control-row");this.nodes.tempLabel=i("span","","Temperature");let g=i("div","segmented");this.nodes.lower=V("Lower coffee target","mdi:minus",()=>void this.temperature(-1),"segment"),this.nodes.raise=V("Raise coffee target","mdi:plus",()=>void this.temperature(1),"segment"),g.append(this.nodes.lower,this.nodes.raise),h.append(this.nodes.tempLabel,g);let u=i("div","control-row");u.append(i("span","","Steam")),this.nodes.steam=i("div","segmented steam"),this.nodes.steam.setAttribute("role","group"),this.nodes.steam.setAttribute("aria-label","Steam boiler"),u.append(this.nodes.steam),p.append(h,u),e.append(p);let b=i("footer");for(let f of["coffee","steam","water"]){let x=i("span","indicator"),v=i("span","dot");v.setAttribute("aria-hidden","true");let w=i("span","",f[0].toUpperCase()+f.slice(1));x.append(v,w),b.append(x),this.nodes[f+"Dot"]=v,this.nodes[f+"Indicator"]=x}e.append(b),this.nodes.error=i("p","error"),this.nodes.error.setAttribute("role","alert"),e.append(this.nodes.error);let m=i("dialog");this.sheet=m,m.setAttribute("aria-label","Machine appearance");let y=i("div","sheet-header");y.append(i("h3","","Machine appearance"),V("Close appearance settings","mdi:close",()=>m.close())),m.append(y);for(let[f,x]of[["model","Machine"],["finish","Finish"],["style","Style"]]){let v=i("label");v.append(i("span","",x));let w=i("select");if(w.setAttribute("aria-label",x),v.append(w),m.append(v),f==="model")this.modelSelect=w;if(f==="finish")this.finishSelect=w;if(f==="style")this.styleSelect=w;w.addEventListener("change",()=>{if(this.preferences[f]=w.value,f==="model")this.preferences.finish=Lt(this.model,this.preferences.finish||this.config.finish);st(this.key,this.preferences),this.update(),this.syncSettings()})}m.append(i("p","sheet-note","Appearance saves on this browser. Configure the power entity in the card editor.")),m.addEventListener("click",(f)=>{if(f.target===m){let x=m.getBoundingClientRect(),v=f;if(v.clientX<x.left||v.clientX>x.right||v.clientY<x.top||v.clientY>x.bottom)m.close()}}),this.root.append(m)}openSettings(){this.syncSettings(),this.sheet?.showModal()}syncSettings(){let t=(e,n,r)=>{if(!e)return;e.replaceChildren(...Object.entries(n).map(([a,s])=>{let c=i("option","",s);return c.value=a,c})),e.value=r};t(this.modelSelect,{auto:"Automatic (Home Assistant)",...yt},this.preferences.model||this.config.model||"auto"),t(this.finishSelect,Object.fromEntries(Mt[this.model].map((e)=>[e,Ct[e]])),this.finish),t(this.styleSelect,{signature:"La Marzocco · cream / brown",glass:"Liquid Glass"},this.cardStyle)}update(){if(!this.nodes.card||!this.config.entity)return;let t=this.data,e=this.bindings,n=this.entity(this.config.entity),r=n?.state==="on",a=R(t)&&J(n?.state),s=this.entity(e.coffeeTarget),c=this.entity(e.steamPower),d=this.entity(e.steamLevel),l=this.entity(e.water),o=Date.now(),p=rt(this.entity(e.coffeeReady)?.state),h=r&&this.entity(e.brewing)?.state==="on",g=l?.state==="on",u=rt(this.entity(e.brewStart)?.state),b=this.getAttribute("appearance")?this.getAttribute("appearance")==="dark":t?.themes?.darkMode??matchMedia("(prefers-color-scheme:dark)").matches;this.nodes.card.className=`coffee ${b?"dark":"light"} ${this.cardStyle==="glass"?"glass":"signature"}`;let m=this.config.title||yt[this.model],y=j(`wordmark-${this.model}.svg`),f=this.nodes.title;if(f.textContent=m,f.style.maskImage="none",f.classList.remove("wordmark"),!this.config.title){let S=this.model;et(y).then((P)=>{if(!P||this.model!==S||this.config.title)return;f.textContent="",f.style.maskImage=`url("${y}")`,f.classList.add("wordmark"),f.setAttribute("aria-label",m)})}let x=this.nodes.photo;W(x,j(`coffee-${this.model}-${this.finish}.webp`)),x.alt=`La Marzocco ${yt[this.model]} in ${Ct[this.finish].toLowerCase()}`,this.nodes.status.textContent=!a?"Unavailable":g?"Refill water":!r?"Standby":h?"Brewing":p===void 0?"Powered on":p>o?"Warming up":"Ready to brew",this.nodes.detail.textContent=!a?"Check the Home Assistant connection":g?"Fill the water tank to continue":r&&p&&p>o?`Coffee ready in ${St(p,o)}`:r&&p&&!h?"Coffee boiler ready":"";let v=J(s?.state)?Number(s?.state):NaN,w=h&&!g?Vt(u,o):void 0;this.nodes.value.textContent=w||(h&&!g?"—":Number.isFinite(v)?String(v):"—"),this.nodes.unit.textContent=h&&!g?"":Number.isFinite(v)?s?.attributes.unit_of_measurement||t?.config?.unit_system?.temperature||"°C":"",this.nodes.caption.textContent=h&&!g?"Shot time":"Coffee target",this.nodes.tempLabel.textContent=h&&Number.isFinite(v)?`Temperature · ${v}${s?.attributes.unit_of_measurement||"°C"}`:"Temperature";let C=(S,P)=>{S.disabled=P};C(this.nodes.power,!a||this.pending),this.nodes.power.setAttribute("aria-label",r?"Turn machine off":"Turn machine on"),this.nodes.power.title=r?"Turn machine off":"Turn machine on",this.nodes.power.setAttribute("aria-pressed",String(r)),this.nodes.power.classList.toggle("on",r),C(this.nodes.lower,!a||!Number.isFinite(v)||this.pending),C(this.nodes.raise,!a||!Number.isFinite(v)||this.pending);let M=d?["off","1","2","3"]:["off","on"];if(this.levels.map((S)=>S.dataset.value).join()!==M.join())this.levels=M.map((S)=>{let P=i("button","segment",S==="off"?"Off":S==="on"?"On":S);return P.type="button",P.dataset.value=S,P.setAttribute("aria-label",S==="off"?"Turn steam off":S==="on"?"Turn steam on":`Steam level ${S}`),P.addEventListener("click",()=>void this.setSteam(S)),P}),this.nodes.steam.replaceChildren(...this.levels);for(let S of this.levels){let P=c?.state==="on"?d?d.state:"on":"off";S.setAttribute("aria-pressed",String(S.dataset.value===P)),S.classList.toggle("selected",S.dataset.value===P),S.disabled=!a||!J(c?.state)||!!d&&!J(d.state)||this.pending}let T=a?$t(n?.state,p,o):"Unavailable",k=a?$t(!r?"off":c?.state,rt(this.entity(e.steamReady)?.state),o):"Unavailable",L=a?Ut(l?.state):"Unavailable";for(let[S,P,U]of[["coffee",T,Tt(T)],["steam",k,Tt(k)],["water",L,L==="OK"?"ready":L==="Refill needed"?"waiting":"inactive"]])this.nodes[S+"Dot"].dataset.state=U,this.nodes[S+"Indicator"].title=`${S}: ${P}`,this.nodes[S+"Indicator"].setAttribute("aria-label",`${S}: ${P}`);this.nodes.error.textContent=this.error,this.nodes.error.hidden=!this.error;let E=rt(this.entity(e.steamReady)?.state),H=a&&r&&(h||p!==void 0&&p>o||E!==void 0&&E>o);if(H&&!this.timer&&this.isConnected)this.timer=setInterval(()=>this.update(),1000);if(!H&&this.timer)clearInterval(this.timer),this.timer=void 0}async perform(t){if(this.pending)return;this.pending=!0,this.error="",this.update();try{await t()}catch{this.error="Could not update the machine. Try again."}finally{this.pending=!1,this.update()}}async power(){if(!R(this.data)||!J(this.entity(this.config.entity)?.state))return;await this.perform(()=>this.data.callService("switch",this.entity(this.config.entity)?.state==="on"?"turn_off":"turn_on",{entity_id:this.config.entity}))}async temperature(t){let e=this.bindings,n=this.entity(e.coffeeTarget);if(!R(this.data)||!J(n?.state))return;let r=Number(n.state);if(!Number.isFinite(r))return;let a=Number(n.attributes.min??85),s=Number(n.attributes.max??104),c=Number(n.attributes.step??0.5),d=Math.min(s,Math.max(a,Math.round((r+t*c)*100)/100));if(d===r)return;await this.perform(()=>this.data.callService("number","set_value",{entity_id:e.coffeeTarget,value:d}))}async setSteam(t){let e=this.bindings,n=this.entity(e.steamPower),r=this.entity(e.steamLevel);if(!R(this.data)||!J(n?.state)||r&&!J(r.state))return;await this.perform(async()=>{if(t==="off"||t==="on")return this.data.callService("switch",t==="off"?"turn_off":"turn_on",{entity_id:e.steamPower});if(!r||!["1","2","3"].includes(t)||Array.isArray(r.attributes.options)&&!r.attributes.options.includes(t))throw Error("Unsupported level");await this.data.callService("switch","turn_on",{entity_id:e.steamPower}),await this.data.callService("select","select_option",{entity_id:e.steamLevel,option:t})})}}var ue=0;function me(){let t=navigator.userAgentData?.brands;return(t?t.some((n)=>/Chromium/.test(n.brand)):/\bChrome\/\d/.test(navigator.userAgent))&&!matchMedia("(prefers-reduced-transparency: reduce)").matches}function fe(t,e,n,r){let a=document.createElement("canvas");a.width=t,a.height=e;let s=a.getContext("2d"),c=s.createImageData(t,e),d=t/2,l=e/2,o=Math.min(n,d,l);for(let p=0;p<e;p++)for(let h=0;h<t;h++){let g=h+0.5-d,u=p+0.5-l,b=Math.abs(g)-(d-o),m=Math.abs(u)-(l-o),y=Math.max(b,0),f=Math.max(m,0),x=Math.hypot(y,f),v=o-x-Math.min(Math.max(b,m),0),w,C;if(x>0)w=y/x,C=f/x;else if(b>m)w=1,C=0;else w=0,C=1;w*=Math.sign(g)||1,C*=Math.sign(u)||1;let M=Math.max(0,1-v/r),T=M*M*(3-2*M),k=(p*t+h)*4;c.data[k]=128-w*T*127,c.data[k+1]=128-C*T*127,c.data[k+2]=128,c.data[k+3]=255}return s.putImageData(c,0,0),a.toDataURL("image/png")}function Et(t,e,n={}){if(!me()||/[?&]nolens/.test(location.search))return()=>{};let{bezel:r=16,scale:a=34,blur:s=10,saturate:c=1.7}=n,d=`fw-lens-${++ue}`,l=document.createElementNS("http://www.w3.org/2000/svg","svg");l.setAttribute("width","0"),l.setAttribute("height","0"),l.setAttribute("aria-hidden","true"),l.style.cssText="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";let o=document.createElementNS("http://www.w3.org/2000/svg","filter");o.id=d,o.setAttribute("filterUnits","userSpaceOnUse"),o.setAttribute("primitiveUnits","userSpaceOnUse"),o.setAttribute("color-interpolation-filters","sRGB"),o.setAttribute("x","0"),o.setAttribute("y","0");let p=document.createElementNS("http://www.w3.org/2000/svg","feGaussianBlur");p.setAttribute("in","SourceGraphic"),p.setAttribute("stdDeviation",String(s)),p.setAttribute("result","frost");let h=document.createElementNS("http://www.w3.org/2000/svg","feImage");h.setAttribute("x","0"),h.setAttribute("y","0"),h.setAttribute("preserveAspectRatio","none"),h.setAttribute("result","map");let g=document.createElementNS("http://www.w3.org/2000/svg","feDisplacementMap");g.setAttribute("in","frost"),g.setAttribute("in2","map"),g.setAttribute("scale",String(a)),g.setAttribute("xChannelSelector","R"),g.setAttribute("yChannelSelector","G"),g.setAttribute("result","bent");let u=document.createElementNS("http://www.w3.org/2000/svg","feColorMatrix");u.setAttribute("in","bent"),u.setAttribute("type","saturate"),u.setAttribute("values",String(c)),o.append(p,h,g,u),l.append(o),e.append(l);let b="",m=()=>{let f=Math.round(t.offsetWidth),x=Math.round(t.offsetHeight);if(!f||!x||`${f}x${x}`===b)return;b=`${f}x${x}`;let v=parseFloat(getComputedStyle(t).borderTopLeftRadius)||0;for(let w of[o,h])w.setAttribute("width",String(f)),w.setAttribute("height",String(x));h.setAttribute("href",fe(f,x,v,r)),t.style.setProperty("backdrop-filter",`url(#${d})`),t.style.setProperty("-webkit-backdrop-filter",`url(#${d})`),t.classList.add("lensed")},y=new ResizeObserver(()=>requestAnimationFrame(m));return y.observe(t),m(),()=>{y.disconnect(),l.remove(),t.classList.remove("lensed"),t.style.removeProperty("backdrop-filter"),t.style.removeProperty("-webkit-backdrop-filter")}}var Gt=`:host {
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
`;var xe=4000;class lt extends HTMLElement{root=this.attachShadow({mode:"open"});config={prefix:""};data;nodes={};actionButtons={};armed="";armedTimer;busy="";static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(t){if(!t.prefix)throw Error("Set the Tesla entity prefix, e.g. my_model_3.");this.config={...t},this.build(),this.update()}set hass(t){this.data=t,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}disconnectedCallback(){if(this.armedTimer)clearTimeout(this.armedTimer)}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}static getStubConfig(t){return{prefix:(Object.keys(t.states).find((n)=>n.startsWith("sensor.")&&n.endsWith("_battery_range"))||"sensor.tesla_battery_range").slice(7,-14),name:"Model 3"}}eid(t,e){return`${t}.${this.config.prefix}_${e}`}e(t,e){let n=this.eid(t,e),r=this.data?.states[n];if(r&&it(r.state))return r;let a=this.lastKnown[n];if(!a)return r;return this.staleSince=Math.min(this.staleSince,a.t),{...r??{entity_id:n,attributes:{}},state:a.s}}lastKnown={};staleSince=1/0;historyAsked=!1;async loadHistory(){if(this.historyAsked||!this.data?.callWS)return;this.historyAsked=!0;let t=[["sensor","battery_level"],["sensor","battery_range"],["number","charge_limit"],["lock","lock"],["sensor","charging"],["switch","sentry_mode"],["device_tracker","location"]].map(([e,n])=>this.eid(e,n));try{let e=await this.data.callWS({type:"history/history_during_period",start_time:new Date(Date.now()-1814400000).toISOString(),entity_ids:t,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});for(let n of t){let r=e?.[n]??[];for(let a=r.length-1;a>=0;a--){let s=r[a].s??r[a].state;if(!it(s))continue;let c=r[a].lu??r[a].lc;this.lastKnown[n]={s,t:c?c*1000:Date.parse(r[a].last_updated??"")||Date.now()};break}}this.update()}catch{}}num(t,e){let n=Number.parseFloat(this.e(t,e)?.state??"");return Number.isFinite(n)?n:void 0}applyAppearance(){let t=this.nodes.card;if(!t)return;let e=this.getAttribute("appearance")==="dark";t.classList.toggle("dark",e),t.classList.toggle("light",!e)}build(){if(this.nodes.card||!this.config.prefix)return;let t=i("style");t.textContent=Gt+I;let e=i("article","tesla light");this.nodes.card=e;let n=i("header"),r=i("div","titles");this.nodes.name=i("h2"),this.nodes.status=i("p","status"),r.append(this.nodes.name,this.nodes.status),this.nodes.where=i("span","chip"),n.append(r,this.nodes.where);let a=i("div","stage");this.nodes.car=i("div","car");let s=i("img");W(s,j("car.webp"),this.nodes.carFallback=i("span","car-fallback")),this.nodes.carFallback.append(_("mdi:car-electric-outline")),s.alt="",s.decoding="async";let c=i("span","charging-badge");c.append(_("mdi:lightning-bolt"),i("span","","Charging")),this.nodes.car.append(s,this.nodes.carFallback,c),a.append(this.nodes.car);let d=i("section","battery"),l=i("div","gauge");l.setAttribute("role","meter"),l.setAttribute("aria-label","Battery"),l.setAttribute("aria-valuemin","0"),l.setAttribute("aria-valuemax","100"),this.nodes.bar=l,l.innerHTML=`<svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="g-track" cx="60" cy="60" r="50" pathLength="360" />
      <circle class="g-fill" cx="60" cy="60" r="50" pathLength="360" />
      <line class="g-limit" x1="60" y1="4" x2="60" y2="18" />
    </svg>`;let o=i("div","g-centre");this.nodes.level=i("span","level"),this.nodes.gaugeIcon=i("span","g-icon"),o.append(this.nodes.level,this.nodes.gaugeIcon),l.append(o),this.nodes.fill=l.querySelector(".g-fill"),this.nodes.limit=l.querySelector(".g-limit");let p=i("div","readout");this.nodes.range=i("span","range"),this.nodes.charge=i("p","charge");let h=i("div","facts");this.nodes.cabin=i("span","fact"),this.nodes.outside=i("span","fact"),h.append(this.nodes.cabin,this.nodes.outside),p.append(i("span","r-label","Range"),this.nodes.range,this.nodes.charge,h),d.append(l,p);let g=i("div","actions");this.nodes.actions=g,this.nodes.error=i("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,e.append(n,a,d,i("hr","divider"),g,this.nodes.error),this.root.replaceChildren(t,e),this.applyAppearance()}actions(){let t=this.e("lock","lock")?.state,e=t==="locked",n=it(t),r=this.e("climate","climate")?.state,a=it(r)&&r!=="off",s=this.e("switch","sentry_mode")?.state==="on",c=this.e("cover","charge_port_door")?.state==="open",d=(l,o,p,h={})=>()=>this.data.callService(l,o,{entity_id:p,...h});return[{id:"lock",label:!n?"Lock":e?"Locked":"Unlocked",glyph:!n?"mdi:lock-question":e?"mdi:lock":"mdi:lock-open-variant",active:e,run:d("lock",e?"unlock":"lock",this.eid("lock","lock")),confirm:e?"Tap again to unlock":void 0},{id:"climate",label:a?"Climate on":"Climate",glyph:"mdi:fan",active:a,run:d("climate",a?"turn_off":"turn_on",this.eid("climate","climate"))},{id:"sentry",label:"Sentry",glyph:"mdi:shield-car",active:s,run:d("switch",s?"turn_off":"turn_on",this.eid("switch","sentry_mode"))},{id:"port",label:c?"Port open":"Charge port",glyph:"mdi:ev-plug-type2",active:c,run:d("cover",c?"close_cover":"open_cover",this.eid("cover","charge_port_door"))},{id:"frunk",label:"Frunk",glyph:"mdi:car-select",run:d("cover","open_cover",this.eid("cover","frunk")),confirm:"Tap again to open the frunk"},this.data?.states[this.eid("binary_sensor","status")]?.state==="on"?{id:"utility",label:"Flash",glyph:"mdi:car-light-high",run:d("button","press",this.eid("button","flash_lights"))}:{id:"utility",label:"Wake",glyph:"mdi:power-sleep",run:d("button","press",this.eid("button","wake"))}]}async press(t){if(this.busy)return;if(t.confirm&&this.armed!==t.id){if(this.armed=t.id,this.armedTimer)clearTimeout(this.armedTimer);this.armedTimer=setTimeout(()=>{this.armed="",this.update()},xe),this.update();return}this.armed="",this.busy=t.id,this.setError(""),this.update();try{await t.run()}catch(e){let n=`${t.label} didn't go through: ${e?.message||"the car may be asleep"}`;this.setError(n),K(this,n)}finally{this.busy="",this.update()}}setError(t){if(!this.nodes.error)return;this.nodes.error.textContent=t,this.nodes.error.hidden=!t}renderActions(){let t=this.actions(),e=this.nodes.actions;for(let n of t){let r=this.actionButtons[n.id];if(!r){r=i("button","action"),r.type="button";let c=i("span","ring");c.append(_(n.glyph)),r.append(c,i("span","label")),e.append(r),this.actionButtons[n.id]=r}r.onclick=()=>void this.press(n);let a=this.armed===n.id;r.classList.toggle("active",!!n.active),r.classList.toggle("armed",a),r.querySelector("ha-icon")?.setAttribute("icon",n.glyph);let s=a&&n.confirm?"Confirm":n.label;r.querySelector(".label").textContent=s,r.setAttribute("aria-label",a&&n.confirm?n.confirm:n.label),r.setAttribute("aria-pressed",String(!!n.active)),r.disabled=!R(this.data)||!!this.busy&&this.busy!==n.id,r.classList.toggle("busy",this.busy===n.id)}}update(){if(!this.nodes.card||!this.data)return;let t=this.nodes;if(!it(this.data.states[this.eid("sensor","battery_level")]?.state))this.loadHistory();this.staleSince=1/0;let e=this.num("sensor","battery_level"),n=this.num("number","charge_limit"),r=this.e("sensor","battery_range"),a=this.num("sensor","battery_range"),s=r?.attributes.unit_of_measurement||"km",c=(this.e("sensor","charging")?.state??"").toLowerCase(),d=c==="charging"||c==="starting",l=this.e("binary_sensor","status")?.state,o=l==="on",p=this.e("lock","lock")?.state,h=p==="locked",g=this.e("switch","sentry_mode")?.state==="on",u=this.e("device_tracker","location")?.state;t.name.textContent=this.config.name||"Tesla";let b=[o?"Awake":l==="off"||this.staleSince<1/0?"Asleep":"Not reporting"];if(b.push(!it(p)?"Lock state unknown":h?"Locked":"Unlocked"),g)b.push("Sentry on");if(this.staleSince<1/0){let x=new Date(this.staleSince),v=x.toDateString()===new Date().toDateString();b.push(`as of ${new Intl.DateTimeFormat(this.data.locale?.language||void 0,v?{hour:"2-digit",minute:"2-digit"}:{weekday:"short",hour:"2-digit",minute:"2-digit"}).format(x)}`)}t.status.textContent=b.join(" · "),t.card.classList.toggle("stale",this.staleSince<1/0),t.where.textContent=u==="home"?"Home":u==="not_home"?"Away":u?u.replace(/_/g," "):"",t.where.hidden=!u||u==="unknown"||u==="unavailable",t.car.classList.toggle("charging",d),t.car.classList.toggle("asleep",!o);let m=Math.max(0,Math.min(100,e??0));if(t.level.textContent=e!==void 0?String(Math.round(e)):"–",t.range.textContent=a!==void 0?`${Math.round(a)} ${s}`:"–",t.fill.style.strokeDasharray=`${m/100*270} 360`,t.bar.classList.toggle("low",e!==void 0&&e<=20),t.bar.classList.toggle("charging",d),t.gaugeIcon.replaceChildren(_(d?"mdi:lightning-bolt":e!==void 0&&e<=20?"mdi:battery-alert-variant-outline":"mdi:battery-high")),t.limit.style.display=n===void 0?"none":"",n!==void 0)t.limit.style.transform=`rotate(${-135+Math.max(0,Math.min(100,n))/100*270}deg)`;t.bar.setAttribute("aria-valuenow",String(Math.round(e??0))),t.bar.setAttribute("aria-valuetext",e!==void 0?`${Math.round(e)}%${n!==void 0?`, limit ${Math.round(n)}%`:""}`:"Unknown"),t.charge.textContent=this.chargeLine(c,n);let y=this.num("sensor","inside_temperature"),f=this.num("sensor","outside_temperature");t.cabin.textContent=y!==void 0?`Cabin ${Math.round(y)}°`:"",t.outside.textContent=f!==void 0?`Outside ${Math.round(f)}°`:"",t.cabin.hidden=y===void 0,t.outside.hidden=f===void 0,this.renderActions()}chargeLine(t,e){let n=e!==void 0?` · limit ${Math.round(e)}%`:"";if(t==="charging"||t==="starting"){let r=this.num("sensor","charger_power"),a=this.e("sensor","time_to_full_charge")?.state,s=a&&!Number.isNaN(Date.parse(a))?new Date(a).toLocaleTimeString(this.data?.locale?.language||void 0,{hour:"2-digit",minute:"2-digit"}):"";return["Charging",r?`${r} kW`:"",s?`full at ${s}`:""].filter(Boolean).join(" · ")}if(t==="complete")return`Charged${n}`;if(t==="stopped")return`Plugged in, not charging${n}`;if(t==="disconnected"||t==="no_power")return`Not plugged in${n}`;return n?`Charge limit ${Math.round(e)}%`:""}}function it(t){return!!t&&t!=="unknown"&&t!=="unavailable"}var Kt=`:host {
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
`;function zt(t,e,n="the vacuum"){let r=(u)=>`sensor.${e}_${u}`,a=(u)=>{let b=t[r(u)]?.state;return b&&b!=="unknown"&&b!=="unavailable"?b:""},s=[],c=a("error");if(c&&!/^no.?error$/i.test(c))s.push({key:"error",text:`${n}: ${q(c)}`,tone:"red",glyph:"mdi:alert-circle-outline",entity:r("error")});let d=a("clean_water_tank_status"),l=a("low_water_warning");if(/no_water|empty|lack/.test(d))s.push({key:"water",text:`Fill ${n}'s clean water`,tone:"red",glyph:"mdi:water-alert-outline",entity:r("clean_water_tank_status")});else if(/low/.test(d))s.push({key:"water",text:`Top up ${n}'s clean water`,tone:"amber",glyph:"mdi:water-alert-outline",entity:r("clean_water_tank_status")});else if(l&&!/no.?warning/.test(l))s.push({key:"water",text:`${n}: ${q(l)}`,tone:"amber",glyph:"mdi:water-alert-outline",entity:r("low_water_warning")});let o=a("dirty_water_tank_status");if(/full/.test(o))s.push({key:"dirty",text:`Empty ${n}'s dirty water`,tone:"red",glyph:"mdi:water-remove-outline",entity:r("dirty_water_tank_status")});else if(/not.?installed/.test(o))s.push({key:"dirty",text:`${n}'s dirty water tank is out`,tone:"red",glyph:"mdi:water-remove-outline",entity:r("dirty_water_tank_status")});let p=a("dust_bag_status");if(/full/.test(p))s.push({key:"bag",text:`Change ${n}'s dust bag`,tone:"amber",glyph:"mdi:delete-outline",entity:r("dust_bag_status")});else if(/not.?installed|check/.test(p))s.push({key:"bag",text:`Check ${n}'s dust bag`,tone:"amber",glyph:"mdi:delete-outline",entity:r("dust_bag_status")});let h=a("detergent_status");if(/low|empty|no_/.test(h))s.push({key:"detergent",text:`${n} is low on detergent`,tone:"amber",glyph:"mdi:bottle-tonic-outline",entity:r("detergent_status")});let g=[["sensor_dirty_left","Wipe the sensors","mdi:eye-outline"],["filter_left","Replace the filter","mdi:air-filter"],["main_brush_left","Replace the main brush","mdi:brush"],["side_brush_left","Replace the side brush","mdi:brush-variant"],["mop_pad_left","Replace the mop pads","mdi:water-outline"],["silver_ion_left","Replace the silver-ion module","mdi:shimmer"]];for(let[u,b,m]of g){let y=Number.parseFloat(a(u));if(Number.isFinite(y)&&y<=10)s.push({key:u,text:`${n}: ${b.charAt(0).toLowerCase()}${b.slice(1)} (${Math.round(y)}%)`,tone:y<=0?"red":"amber",glyph:m,entity:r(u)})}return s}var Yt=[{key:"suction_level",label:"Suction",glyph:"mdi:fan",names:{quiet:"Quiet",standard:"Standard",strong:"Strong",turbo:"Turbo"}},{key:"mop_pad_humidity",label:"Water",glyph:"mdi:water-outline",names:{slightly_dry:"Slightly dry",moist:"Moist",wet:"Wet"}},{key:"cleaning_route",label:"Route",glyph:"mdi:vector-polyline",names:{quick:"Quick",standard:"Standard",intensive:"Intensive",deep:"Deep"}},{key:"mop_wash_level",label:"Mop wash",glyph:"mdi:water-sync",names:{deep:"Deep",daily:"Daily",water_saving:"Water saving"}}],Jt=[{value:"sweeping",label:"Vacuum",glyph:"mdi:broom"},{value:"mopping",label:"Mop",glyph:"mdi:water"},{value:"sweeping_and_mopping",label:"Both",glyph:"mdi:broom"},{value:"mopping_after_sweeping",label:"Then mop",glyph:"mdi:water-plus"}],ye={docked:"Docked",cleaning:"Cleaning",paused:"Paused",returning:"Heading home",idle:"Idle",error:"Needs attention",unavailable:"Unavailable"};function we(t){let e=t;if(typeof t==="string")try{e=JSON.parse(t.replace(/'/g,'"').replace(/\bTrue\b/g,"true").replace(/\bFalse\b/g,"false").replace(/\bNone\b/g,"null"))}catch{return{}}if(!e||typeof e!=="object")return{};let n=(a)=>(Array.isArray(a)?a:[]).filter((s)=>s&&typeof s.id==="number"&&typeof s.name==="string").map((s)=>({id:s.id,name:s.name,icon:s.icon}));if(Array.isArray(e))return{"":n(e)};let r={};for(let[a,s]of Object.entries(e))r[a]=n(s);return r}class pt extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};roomChips=new Map;roomButtons=new Map;passes=1;modeButtons=new Map;selected=new Set;busy=!1;mapSrc="";viewMap="";armedSwitch=0;waterDragging=!1;floorSig="";routineSig="";careSig="";armedRoutine="";armedAt=0;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(t){if(!t.entity?.startsWith("vacuum."))throw Error("Select a vacuum entity.");this.config={...t},this.build(),this.update()}set hass(t){this.data=t,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}static getStubConfig(t){return{entity:Object.keys(t.states).find((e)=>e.startsWith("vacuum."))||"vacuum.robot"}}get object(){return this.config.entity.split(".")[1]??""}e(t,e=""){return this.data?.states[e?`${t}.${this.object}_${e}`:this.config.entity]}currentMap(){return this.e("select","selected_map")?.state??""}maps(){let t=this.e("select","selected_map")?.attributes.options;return Array.isArray(t)?t.filter((e)=>e&&e!=="unavailable"):[]}viewed(){let t=this.currentMap();return this.viewMap&&this.viewMap!==t?this.viewMap:t}offFloor(){let t=this.currentMap();return!!this.viewMap&&!!t&&this.viewMap!==t}floorLabel(t){return this.config.floors?.[t]??t}camFor(t){let e=this.data?.states[`camera.${this.object}_map`];if(!t||t===this.currentMap())return e;let n=`camera.${this.object}_map_`;return Object.values(this.data?.states??{}).find((r)=>r.entity_id.startsWith(n)&&!r.entity_id.endsWith("_data")&&(r.attributes.map_name===t||r.attributes.friendly_name===t))??e}applyAppearance(){let t=this.nodes.card;if(!t)return;let e=this.getAttribute("appearance")==="dark";t.classList.toggle("dark",e),t.classList.toggle("light",!e)}build(){if(this.nodes.card||!this.config.entity)return;let t=i("style");t.textContent=Kt+I;let e=i("article","vacuum light");this.nodes.card=e;let n=i("header"),r=i("div","titles");this.nodes.name=i("h2"),this.nodes.status=i("p","status"),r.append(this.nodes.name,this.nodes.status),this.nodes.battery=i("span","chip");let a=i("img","product");a.alt="",W(a,j("vacuum.webp")),n.append(r,this.nodes.battery,a),this.nodes.care=i("div","care"),this.nodes.care.setAttribute("aria-label","Needs attention"),this.nodes.routines=i("div","routines"),this.nodes.routines.setAttribute("role","group"),this.nodes.routines.setAttribute("aria-label","Routines"),this.nodes.floors=i("div","floors"),this.nodes.floors.setAttribute("role","tablist"),this.nodes.floors.setAttribute("aria-label","Floors");let s=i("div","map"),c=i("img");c.alt="Cleaning map",c.decoding="async",this.nodes.map=c,this.nodes.mapEmpty=i("div","map-empty"),this.nodes.mapEmpty.append(_("mdi:map-outline"),i("span","","Map not available yet")),this.nodes.progress=i("div","progress"),this.nodes.rooms=i("div","pins"),this.nodes.rooms.setAttribute("role","group"),this.nodes.rooms.setAttribute("aria-label","Rooms to clean"),s.append(c,this.nodes.rooms,this.nodes.mapEmpty,this.nodes.progress),this.nodes.mapBox=s,c.addEventListener("load",()=>this.layoutMap()),s.addEventListener("click",(m)=>{if(m.target.closest(".pin"))return;this.pickAt(m)}),this.resize=new ResizeObserver(()=>this.layoutMap()),this.resize.observe(s);let d=i("div","rooms-head");this.nodes.roomsHint=i("span","hint"),this.nodes.clear=i("button","clear","Clear"),this.nodes.clear.type="button",this.nodes.clear.addEventListener("click",()=>{this.selected.clear(),this.update()}),this.nodes.passes=i("button","passes"),this.nodes.passes.type="button",this.nodes.passes.addEventListener("click",()=>{this.passes=this.passes>=3?1:this.passes+1,this.update()});let l=i("div","rooms-actions");l.append(this.nodes.passes,this.nodes.clear),d.append(this.nodes.roomsHint,l),this.nodes.roomList=i("div","room-list"),this.nodes.roomList.setAttribute("role","group"),this.nodes.roomList.setAttribute("aria-label","Rooms to clean");let o=i("div","modes");o.setAttribute("role","radiogroup"),o.setAttribute("aria-label","Cleaning mode");for(let m of Jt){let y=i("button","mode");y.type="button",y.setAttribute("role","radio"),y.append(_(m.glyph),i("span","",m.label)),y.addEventListener("click",()=>void this.setMode(m.value)),o.append(y),this.modeButtons.set(m.value,y)}this.nodes.modes=o;let p=i("div","settings");for(let m of Yt){let y=i("button","setting");y.type="button";let f=i("span","setting-top");f.append(_(m.glyph),i("span","setting-label",m.label));let x=i("span","bars");x.setAttribute("aria-hidden","true"),y.append(f,i("span","setting-value"),x),y.addEventListener("click",()=>void this.stepSetting(m.key)),p.append(y),this.settingButtons.set(m.key,y)}this.nodes.settings=p;let h=i("div","water"),g=i("div","water-top");this.nodes.waterValue=i("span","water-value"),g.append(_("mdi:water-outline"),i("span","","Mop water"),this.nodes.waterValue);let u=i("input");u.type="range",u.min="1",u.max="32",u.step="1",u.setAttribute("aria-label","Mop water level"),u.addEventListener("input",()=>{this.waterDragging=!0,Q(u),this.nodes.waterValue.textContent=`${u.value} of ${u.max}`}),u.addEventListener("change",()=>{this.waterDragging=!1,this.call("number","set_value",{entity_id:`number.${this.object}_wetness_level`,value:Number(u.value)})}),this.nodes.waterRange=u,this.nodes.waterHint=i("span","water-hint","Mop water: choose Mop, Both or Then mop to set it"),h.append(g,u,this.nodes.waterHint),this.nodes.water=h;let b=i("div","actions");this.nodes.primary=i("button","primary"),this.nodes.primary.type="button",this.nodes.primary.addEventListener("click",()=>void this.primary()),this.nodes.dock=i("button","secondary"),this.nodes.dock.type="button",this.nodes.dock.append(_("mdi:home-import-outline"),i("span","","Dock")),this.nodes.dock.addEventListener("click",()=>void this.call("vacuum","return_to_base",{entity_id:this.config.entity})),b.append(this.nodes.primary,this.nodes.dock),this.nodes.error=i("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,e.append(n,this.nodes.care,this.nodes.floors,this.nodes.routines,s,d,this.nodes.roomList,o,p,h,b,this.nodes.error),this.root.replaceChildren(t,e),this.applyAppearance()}async call(t,e,n){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{if(await this.data.callService(t,e,n),t==="dreame_vacuum")this.selected.clear()}catch(r){let a=`The vacuum didn't respond: ${r?.message||"try again"}`;this.setError(a),K(this,a)}finally{this.busy=!1,this.update()}}primary(){let t=this.e("vacuum")?.state;if(this.offFloor()&&t!=="cleaning"&&t!=="paused"){if(Date.now()-this.armedSwitch>4000){this.armedSwitch=Date.now(),this.update(),setTimeout(()=>this.update(),4100);return}this.armedSwitch=0;let e=this.viewMap;return this.call("select","select_option",{entity_id:`select.${this.object}_selected_map`,option:e}).then(()=>{this.viewMap="",this.mapSrc="",this.update()})}if(t==="cleaning")return this.call("vacuum","pause",{entity_id:this.config.entity});if(t==="paused")return this.call("vacuum","start",{entity_id:this.config.entity});if(this.selected.size)return this.call("dreame_vacuum","vacuum_clean_segment",{entity_id:this.config.entity,segments:[...this.selected],repeats:this.passes});return this.call("vacuum","start",{entity_id:this.config.entity})}settingButtons=new Map;stepSetting(t){let e=this.e("select",t),n=(e?.attributes.options??[]).filter((a)=>a!=="unavailable");if(!e||!n.length)return;let r=n[(n.indexOf(e.state)+1)%n.length];return this.call("select","select_option",{entity_id:`select.${this.object}_${t}`,option:r})}setMode(t){return this.call("select","select_option",{entity_id:`select.${this.object}_cleaning_mode`,option:t})}setError(t){if(!this.nodes.error)return;this.nodes.error.textContent=t,this.nodes.error.hidden=!t}resize;mapRooms=[];calib;readMapRooms(t){let e=this.camFor(this.viewed()),n=e?.attributes.rooms;this.calib=ke(e?.attributes.calibration_points);let r=new Map(t.map((a)=>[a.id,a]));this.mapRooms=n?Object.values(n).filter((a)=>Number.isFinite(a.x)).map((a)=>({id:a.room_id,name:r.get(a.room_id)?.name??a.name??`Room ${a.room_id}`,icon:r.get(a.room_id)?.icon??a.icon??"mdi:floor-plan",x:a.x,y:a.y,x0:Math.min(a.x0,a.x1),x1:Math.max(a.x0,a.x1),y0:Math.min(a.y0,a.y1),y1:Math.max(a.y0,a.y1)})):[]}layoutMap(){let t=this.nodes.mapBox,e=this.nodes.map;if(!t||!e.naturalWidth)return;let{clientWidth:n,clientHeight:r}=t,a=0,s=0,{naturalWidth:c,naturalHeight:d}=e;if(this.calib&&this.mapRooms.length){let h=this.mapRooms.flatMap((m)=>[this.calib.toImage(m.x0,m.y0),this.calib.toImage(m.x1,m.y1)]),g=h.map((m)=>m.x),u=h.map((m)=>m.y),b=18;a=Math.max(0,Math.min(...g)-18),s=Math.max(0,Math.min(...u)-18),c=Math.min(e.naturalWidth,Math.max(...g)+18)-a,d=Math.min(e.naturalHeight,Math.max(...u)+18)-s}let l=Math.min(n/c,r/d),o=(n-c*l)/2-a*l,p=(r-d*l)/2-s*l;Object.assign(e.style,{width:`${e.naturalWidth*l}px`,height:`${e.naturalHeight*l}px`,left:`${o}px`,top:`${p}px`}),this.mapScale={k:l,ox:o,oy:p};for(let h of this.mapRooms){let g=this.roomChips.get(h.id);if(!g||!this.calib)continue;let u=this.calib.toImage(h.x,h.y);g.style.left=`${o+u.x*l}px`,g.style.top=`${p+u.y*l}px`}}mapScale;pickAt(t){if(!this.calib||!this.mapScale||this.nodes.card.classList.contains("locked"))return;let e=this.nodes.mapBox.getBoundingClientRect(),n=(t.clientX-e.left-this.mapScale.ox)/this.mapScale.k,r=(t.clientY-e.top-this.mapScale.oy)/this.mapScale.k,a=this.calib.toVacuum(n,r),s=this.mapRooms.filter((c)=>a.x>=c.x0&&a.x<=c.x1&&a.y>=c.y0&&a.y<=c.y1).sort((c,d)=>(c.x1-c.x0)*(c.y1-c.y0)-(d.x1-d.x0)*(d.y1-d.y0))[0];if(!s)return;this.toggleRoom(s.id)}toggleRoom(t){if(this.selected.has(t))this.selected.delete(t);else this.selected.add(t);this.update()}renderRooms(t,e,n){this.readMapRooms(t);let r=this.mapRooms.length&&this.calib?this.mapRooms:[],a=new Set(r.map((p)=>p.id));for(let[p,h]of this.roomChips)if(!a.has(p))h.remove(),this.roomChips.delete(p);for(let p of[...this.selected])if(!t.some((h)=>h.id===p))this.selected.delete(p);for(let p of r){let h=this.roomChips.get(p.id);if(!h){h=i("button","pin"),h.type="button";let u=i("span","pin-dot");u.innerHTML='<svg viewBox="3 3 18 18" aria-hidden="true"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" fill="currentColor"/></svg>',h.append(u,i("span","pin-label",p.name)),h.addEventListener("click",()=>this.toggleRoom(p.id)),this.nodes.rooms.append(h),this.roomChips.set(p.id,h)}let g=this.selected.has(p.id);h.classList.toggle("selected",g),h.classList.toggle("here",!!e&&e===p.name),h.setAttribute("aria-pressed",String(g)),h.setAttribute("aria-label",`${p.name}${g?", selected":""}`),h.disabled=n}let s=this.camFor(this.viewed()),c=new Set,d=s?.attributes.rooms;if(d&&typeof d==="object"){for(let p of Object.values(d))if(p?.visibility==="Hidden")c.add(Number(p.room_id))}let l=t.filter((p)=>!c.has(p.id)),o=new Set(l.map((p)=>p.id));for(let[p,h]of this.roomButtons)if(!o.has(p))h.remove(),this.roomButtons.delete(p);for(let p of l){let h=this.roomButtons.get(p.id);if(!h)h=i("button","room"),h.type="button",h.textContent=p.name,h.addEventListener("click",()=>this.toggleRoom(p.id)),this.nodes.roomList.append(h),this.roomButtons.set(p.id,h);let g=this.selected.has(p.id);h.classList.toggle("selected",g),h.classList.toggle("here",!!e&&e===p.name),h.setAttribute("aria-pressed",String(g)),h.disabled=n}this.nodes.roomList.hidden=!l.length,this.nodes.passes.hidden=!this.selected.size,this.nodes.passes.textContent=this.passes===1?"1 pass":`${this.passes} passes`,this.nodes.passes.setAttribute("aria-label",`${this.passes} ${this.passes===1?"pass":"passes"}, tap to change`),this.nodes.card.classList.toggle("locked",n),this.layoutMap()}renderCare(){let t=this.nodes.care,e=this.data?zt(this.data.states,this.object,this.config.name||"the vacuum"):[];t.hidden=!e.length;let n=JSON.stringify(e.map((a)=>[a.key,a.text,a.tone]));if(n===this.careSig)return;this.careSig=n;let r=this.config.name||"the vacuum";t.replaceChildren(...e.map((a)=>{let s=i("button",`care-chip tone-${a.tone}`);s.type="button";let c=a.text.replace(`${r}'s `,"").replace(`${r}: `,"").replace(`${r} is `,"");return s.append(_(a.glyph),i("span","",c.charAt(0).toUpperCase()+c.slice(1))),s.addEventListener("click",()=>D(this,a.entity)),s}))}renderRoutines(t){let e=this.nodes.routines,n=this.viewed(),r=(this.config.routines||[]).filter((l)=>!l.floor||!n||l.floor===n);if(e.hidden=!r.length,!r.length)return;let a=this.offFloor(),s=Date.now()-this.armedAt<=4000?this.armedRoutine:"",c=(l)=>!!l.script&&this.data?.states[l.script]?.state==="on",d=JSON.stringify([n,a,s,t,this.busy,R(this.data),r.map((l)=>[l.name,c(l)])]);if(d===this.routineSig)return;this.routineSig=d,e.replaceChildren(...r.map((l)=>{let o=l.script||`${l.floor}:${l.mode}:${l.name}`,p=c(l),h=s===o,g=i("button","routine");g.type="button",g.classList.toggle("armed",h),g.classList.toggle("live",p);let u=i("span","routine-icon");u.append(_(p?"mdi:progress-clock":l.icon||(l.mode?.includes("mop")?"mdi:water-plus":"mdi:broom")));let b=i("span","routine-text");return b.append(i("span","routine-name",l.name),i("span","routine-detail",h?"Tap again to start":p?"Running":a?`Dusty is on ${this.floorLabel(this.currentMap())}`:l.detail||"")),g.append(u,b),g.disabled=p||a||this.busy||!R(this.data)||t&&!p,g.setAttribute("aria-label",h?`Confirm: start ${l.name}`:`Start ${l.name}`),g.addEventListener("click",()=>void this.runRoutine(l,o)),g}))}async runRoutine(t,e){if(this.armedRoutine!==e||Date.now()-this.armedAt>4000){this.armedRoutine=e,this.armedAt=Date.now(),this.routineSig="",this.update(),setTimeout(()=>{this.routineSig="",this.update()},4100);return}if(this.armedRoutine="",this.armedAt=0,t.script){await this.call("script","turn_on",{entity_id:t.script});return}if(t.mode)await this.call("select","select_option",{entity_id:`select.${this.object}_cleaning_mode`,option:t.mode}),await new Promise((n)=>setTimeout(n,1500));await this.call("vacuum","start",{entity_id:this.config.entity})}renderFloors(){let t=this.nodes.floors,e=this.maps();if(t.hidden=e.length<2,e.length<2)return;let n=this.currentMap(),r=this.viewed(),a=e.join("|")+"#"+n+"#"+r+"#"+JSON.stringify(this.config.floors||{});if(a===this.floorSig)return;this.floorSig=a,t.replaceChildren(...e.map((s)=>{let c=i("button","floor");if(c.type="button",c.setAttribute("role","tab"),c.setAttribute("aria-selected",String(s===r)),c.classList.toggle("selected",s===r),s===n){let d=i("span","here-dot");d.title="Dusty is here",c.append(d)}return c.append(i("span","",this.floorLabel(s))),c.addEventListener("click",()=>{this.viewMap=s===this.currentMap()?"":s,this.armedSwitch=0,this.selected.clear(),this.update()}),c}))}update(){if(!this.nodes.card||!this.data)return;let t=this.nodes,e=this.e("vacuum"),n=e?.state??"unavailable",r=Number.parseFloat(this.e("sensor","battery_level")?.state??e?.attributes.battery_level??""),a=this.e("binary_sensor","charging_state")?.state==="on",s=this.e("sensor","current_room")?.state??"",c=n==="cleaning"||n==="returning",d=n==="paused";t.name.textContent=this.config.name||"Robot vacuum";let l=n==="cleaning"&&s&&s!=="unknown"?` · ${s}`:"";t.status.textContent=(ye[n]??q(n))+l,t.battery.textContent=Number.isFinite(r)?`${Math.round(r)}%${a?" ⚡":""}`:"",t.battery.hidden=!Number.isFinite(r),this.renderFloors(),this.renderCare(),this.renderRoutines(c||d);let o=this.camFor(this.viewed()),p=o?.attributes.entity_picture??"",h=!p?"":p.startsWith("data:")?p:`${p}${p.includes("?")?"&":"?"}t=${encodeURIComponent(o.state)}`;if(h!==this.mapSrc)this.mapSrc=h,t.map.src=h||"";t.map.hidden=!h,t.mapEmpty.hidden=!!h;let g=this.e("sensor","cleaned_area")?.state,u=this.e("sensor","cleaning_time")?.state,b=c||d?[g&&g!=="unknown"?`${g} m²`:"",u&&u!=="unknown"?`${u} min`:""].filter(Boolean):[];t.progress.textContent=b.join(" · "),t.progress.hidden=!b.length;let m=we(e?.attributes.rooms),y=this.viewed(),f=m[y]??m[""]??Object.values(m)[0]??[],x=this.offFloor();if(x)this.selected.clear();this.renderRooms(f,x?"":s,c||this.busy||x);let v=f.filter((z)=>this.selected.has(z.id)).map((z)=>z.name);t.roomsHint.textContent=x?`${f.map((z)=>z.name).join(" · ")||this.floorLabel(y)}. Dusty is on ${this.floorLabel(this.currentMap())}.`:v.length?v.join(", "):this.mapRooms.length?"Tap rooms on the map to clean just those":"",t.clear.hidden=!v.length;let w=this.e("select","cleaning_mode")?.state??"",C=this.e("select","cleaning_mode")?.attributes.options??Jt.map((z)=>z.value);for(let[z,B]of this.modeButtons)B.hidden=!C.includes(z),B.classList.toggle("selected",w===z),B.setAttribute("aria-checked",String(w===z)),B.disabled=c||this.busy||!R(this.data);let M=w!=="mopping",T=w!=="sweeping";for(let z of Yt){let B=this.settingButtons.get(z.key),A=this.e("select",z.key),N=(A?.attributes.options??[]).filter((X)=>X!=="unavailable"),F=N.indexOf(A?.state??""),Y=z.key==="suction_level"?M:z.key==="mop_pad_humidity"||z.key==="mop_wash_level"?T:!0,nt=z.key==="mop_pad_humidity"&&!!this.e("number","wetness_level");B.hidden=!A||!N.length||!Y||nt;let at=F>=0?z.names[N[F]]??N[F].replace(/_/g," "):"–";B.querySelector(".setting-value").textContent=at;let tt=B.querySelector(".bars");if(tt.childElementCount!==N.length)tt.replaceChildren(...N.map(()=>i("i")));[...tt.children].forEach((X,le)=>X.classList.toggle("on",le<=F));let vt=N.length?N[(F+1)%N.length]:"";B.setAttribute("aria-label",`${z.label}: ${at}. Change to ${z.names[vt]??vt.replace(/_/g," ")}`),B.disabled=this.busy||!R(this.data)||A?.state==="unavailable"}t.settings.hidden=[...this.settingButtons.values()].every((z)=>z.hidden);let k=this.e("number","wetness_level");if(t.water.hidden=!k,k){let z=k.state!=="unavailable"&&k.state!=="unknown",B=t.waterRange;if(B.min=String(k.attributes.min??1),B.max=String(k.attributes.max??32),!this.waterDragging)B.value=z?k.state:B.min;if(B.disabled=!z||this.busy||c||!R(this.data),Q(B),!this.waterDragging)t.waterValue.textContent=z?`${Math.round(Number(B.value))} of ${B.max}`:"";t.waterHint.hidden=z,t.water.classList.toggle("off",!z),B.hidden=!z,t.water.querySelector(".water-top").hidden=!z}let L=t.primary,E=this.offFloor()&&!c&&!d,H=E&&Date.now()-this.armedSwitch<=4000,S=n==="cleaning"?"Pause":d?"Resume":E?H?`Tap again: Dusty is on ${this.floorLabel(this.viewMap)}`:`Switch to ${this.floorLabel(this.viewMap)}`:this.selected.size?`Clean ${this.selected.size} room${this.selected.size>1?"s":""}`:"Clean all",P=n==="cleaning"?"mdi:pause":E?"mdi:swap-vertical":"mdi:play";L.replaceChildren(_(P),i("span","",S)),L.classList.toggle("armed",H),L.disabled=this.busy||!R(this.data)||n==="unavailable"||n==="returning",t.dock.disabled=this.busy||!R(this.data)||n==="docked"||n==="returning";let U=this.e("sensor","error")?.state;if(!this.busy&&U&&!/^no.?error$/i.test(U)&&U!=="unknown"&&U!=="unavailable")this.setError(q(U));else if(!this.busy&&t.error.textContent&&!t.error.textContent.startsWith("The vacuum didn't"))this.setError("")}}function ke(t){if(!Array.isArray(t)||t.length<3)return;let[e,n,r]=t,a=n.vacuum.x-e.vacuum.x,s=r.vacuum.y-e.vacuum.y;if(!a||!s)return;let c=(n.map.x-e.map.x)/a,d=(n.map.y-e.map.y)/a,l=(r.map.x-e.map.x)/s,o=(r.map.y-e.map.y)/s,p=c*o-l*d;return{toImage:(h,g)=>({x:e.map.x+c*(h-e.vacuum.x)+l*(g-e.vacuum.y),y:e.map.y+d*(h-e.vacuum.x)+o*(g-e.vacuum.y)}),toVacuum:(h,g)=>{let u=h-e.map.x,b=g-e.map.y;return{x:e.vacuum.x+(o*u-l*b)/p,y:e.vacuum.y+(-d*u+c*b)/p}}}}var Xt=`:host {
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
`;var _t=(t)=>{let e=/^(\d{1,2}):(\d{2})/.exec(t||"");return e?Number(e[1])*60+Number(e[2]):void 0};class ct extends HTMLElement{root=this.attachShadow({mode:"open"});config={today:"",tomorrow:""};data;nodes={};sig="";timer;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(t){if(!t.today||!t.tomorrow)throw Error("Set today and tomorrow (school-day binary sensors).");this.config={...t},this.nodes={},this.sig="",this.build(),this.update()}set hass(t){this.data=t,this.update()}get hass(){return this.data}connectedCallback(){if(this.build(),this.update(),!this.timer)this.timer=setInterval(()=>this.update(),30000)}disconnectedCallback(){if(this.timer)clearInterval(this.timer);this.timer=void 0}getCardSize(){return 3}getGridOptions(){return{columns:12,rows:3,min_columns:6,min_rows:2}}get mode(){let t=(a)=>this.data?.states[a]?.state,e=new Date,n=e.getHours()*60+e.getMinutes(),r=_t(this.config.ready_by)??480;if(t(this.config.today)==="on"&&n>=240&&n<=r+60)return"today";if(t(this.config.tomorrow)==="on"&&n>=(this.config.evening_from??12)*60)return"tomorrow";return""}applyAppearance(){let t=this.nodes.card;if(!t)return;let e=this.getAttribute("appearance")==="dark";t.classList.toggle("dark",e),t.classList.toggle("light",!e)}build(){if(this.nodes.card)return;let t=i("style");t.textContent=Xt+I;let e=i("article","school light");this.nodes.card=e;let n=i("header"),r=i("div","titles");this.nodes.kicker=i("span","kicker"),this.nodes.title=i("h2"),this.nodes.sub=i("p","sub"),r.append(this.nodes.kicker,this.nodes.title,this.nodes.sub),this.nodes.badge=i("button","badge"),this.nodes.badge.type="button",this.nodes.badge.addEventListener("click",()=>D(this,this.mode==="today"?this.config.today:this.config.tomorrow)),n.append(r,this.nodes.badge),this.nodes.weather=i("div","forecast"),this.nodes.tips=i("div","tips"),this.nodes.bed=i("div","bed"),e.append(n,this.nodes.weather,this.nodes.tips,this.nodes.bed),this.root.replaceChildren(t,e),this.applyAppearance()}day(t){let e=this.config.forecast,n=(s)=>e?this.data?.states[`${e}${s}_${t}`]:void 0,r=(s)=>{let c=Number.parseFloat(n(s)?.state??"");return Number.isFinite(c)?c:void 0},a=n("short_text")?.state;return{max:r("temp_max"),min:r("temp_min"),rain:r("rain_chance"),uv:r("uv_max_index"),text:a&&a!=="unknown"&&a!=="unavailable"?a.replace(/\.$/,""):""}}tips(t){let e=[];if(t.uv!==void 0&&t.uv>=3)e.push({glyph:"mdi:hat-fedora",tone:t.uv>=8?"red":"amber",text:`Hat and sunscreen · UV ${Math.round(t.uv)}${t.uv>=11?" extreme":t.uv>=8?" very high":""}`});if(t.rain!==void 0&&t.rain>=40)e.push({glyph:"mdi:umbrella-outline",tone:"blue",text:`Raincoat · ${Math.round(t.rain)}% rain`});else if(t.rain!==void 0&&t.rain>=20)e.push({glyph:"mdi:weather-partly-rainy",tone:"blue",text:`Maybe a raincoat · ${Math.round(t.rain)}%`});if(t.min!==void 0&&t.min<=9||t.max!==void 0&&t.max<=16)e.push({glyph:"mdi:tshirt-crew-outline",tone:"blue",text:`Jumper · ${t.min!==void 0&&t.min<=9?`${Math.round(t.min)}° start`:`top of ${Math.round(t.max)}°`}`});if(t.max!==void 0&&t.max>=32)e.push({glyph:"mdi:cup-water",tone:"amber",text:`Extra water · ${Math.round(t.max)}°`});return e}update(){if(!this.nodes.card)return;let t=this.data?this.mode:"";if(this.toggleAttribute("hidden",!t),!t){this.sig="";return}let e=new Date,n=e.getHours()*60+e.getMinutes(),r=this.data?.locale?.language||void 0,a=this.day(t==="today"?0:1),s=this.tips(a),c=_t(this.config.ready_by),d="";if(t==="today"&&c!==void 0){let g=c-n,u=this.config.ready_by.replace(/^0/,"");d=g>0?`Out the door by ${u} · ${g>=60?`${Math.floor(g/60)} h ${g%60} min`:`${g} min`}`:`${u} has passed`}else if(t==="tomorrow"){let g=new Date(e.getTime()+86400000);d=new Intl.DateTimeFormat(r,{weekday:"long",day:"numeric",month:"long"}).format(g)}let l=t==="tomorrow"&&n>=960?this.config.bedtimes||[]:[],o=JSON.stringify([t,d,a,s,l,n>=0?l.map((g)=>(_t(g.time)??0)<=n):[]]);if(o===this.sig)return;this.sig=o;let p=this.nodes;p.kicker.textContent=t==="today"?"This morning":"Tomorrow",p.title.textContent=t==="today"?"School today":"School tomorrow",p.sub.textContent=d,p.badge.replaceChildren(_("mdi:school-outline")),p.badge.setAttribute("aria-label","School day details");let h=[a.max!==void 0?`${Math.round(a.max)}°`:"",a.min!==void 0?`${Math.round(a.min)}°`:""].filter(Boolean).join(" / ");if(p.weather.replaceChildren(),a.text||h){if(p.weather.append(i("span","w-text",a.text||""),i("span","w-temps",h)),a.rain!==void 0)p.weather.append(i("span","w-rain",`${Math.round(a.rain)}% rain`))}p.weather.hidden=!p.weather.childElementCount,p.tips.replaceChildren(...(s.length?s:[{glyph:"mdi:check-circle-outline",tone:"green",text:"Nothing extra to pack"}]).map((g)=>{let u=i("span",`tip tone-${g.tone}`);return u.append(_(g.glyph),i("span","",g.text)),u})),p.bed.replaceChildren(...l.map((g)=>{let u=(_t(g.time)??0)<=n,b=i("span",`bedtime${u?" past":""}`),[m,y]=g.time.split(":").map(Number);return b.append(_("mdi:bed-outline"),i("span","",`${g.name} ${(m+11)%12+1}:${String(y).padStart(2,"0")}`)),b})),p.bed.hidden=!l.length}}var Qt=`:host {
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
`;var Me={left:0.833,top:1.689,width:98.333,height:90.203},Le=[["Netflix","Netflix"],["YouTube AdFree","YouTube"],["YouTube","YouTube"],["Prime Video","Prime"],["Disney+","Disney+"],["Apple TV","Apple TV"],["NOW","NOW"],["Live TV","Live TV"]],Se=new Set(["a","an","and","of","the","in","on","at","to","for","with","by","or"]);function $e(t){return t.replace(/\.webp$/i,"").replace(/^\d+-/,"").split("-").map((e,n)=>n>0&&Se.has(e)?e:e.charAt(0).toUpperCase()+e.slice(1)).join(" ")}class ht extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};busy=!1;dailyDay="";setVolume=ot((t)=>void this.call("volume_set",{volume_level:t/100}));static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(t){if(!t.entity?.startsWith("media_player."))throw Error("Select the TV media player.");this.config={...t},this.build(),this.update()}set hass(t){this.data=t,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}get tv(){return this.data?.states[this.config.entity]}get site(){return(this.config.daily||"").replace(/\/$/,"")}applyAppearance(){let t=this.nodes.card;if(!t)return;let e=this.getAttribute("appearance")==="dark";t.classList.toggle("dark",e),t.classList.toggle("light",!e)}build(){if(this.nodes.card||!this.config.entity)return;let t=i("style");t.textContent=Qt+I;let e=i("article","tv light");this.nodes.card=e;let n=i("header"),r=i("div","titles");this.nodes.name=i("h2"),this.nodes.status=i("p","status"),r.append(this.nodes.name,this.nodes.status),this.nodes.power=i("button","power"),this.nodes.power.type="button",this.nodes.power.append(_("mdi:power")),this.nodes.power.addEventListener("click",()=>void this.togglePower()),n.append(r,this.nodes.power);let a=i("div","set"),s=i("div","frame drawn"),c=i("img","photo");c.alt="",c.hidden=!0;let d=i("div","screen"),l=j(this.config.photo||"tv.webp");et(l).then((b)=>{if(!b)return;let m=this.config.screen??Me;c.src=l,c.hidden=!1,s.classList.remove("drawn"),d.style.left=`${m.left}%`,d.style.top=`${m.top}%`,d.style.width=`${m.width}%`,d.style.height=`${m.height}%`});let o=i("img","art");o.alt="",o.decoding="async",o.addEventListener("error",()=>{o.hidden=!0}),o.addEventListener("load",()=>{o.hidden=!1}),this.nodes.art=o;let p=i("img","now-art");p.alt="",p.hidden=!0,p.addEventListener("error",()=>{p.hidden=!0}),this.nodes.nowArt=p,d.append(o,p),s.append(c,d),a.append(s),this.nodes.caption=i("a","caption"),this.nodes.caption.href=this.site,this.nodes.caption.target="_blank",this.nodes.caption.rel="noopener",a.append(this.nodes.caption);let h=i("div","controls");this.nodes.mute=i("button","round"),this.nodes.mute.type="button",this.nodes.mute.addEventListener("click",()=>void this.call("volume_mute",{is_volume_muted:!this.tv?.attributes.is_volume_muted}));let g=i("input","volume");g.type="range",g.min="0",g.max="100",g.setAttribute("aria-label","Volume"),g.addEventListener("input",()=>{this.nodes.volumeLabel.textContent=`${g.value}%`,Q(g),this.setVolume(Number(g.value))}),g.addEventListener("change",()=>this.setVolume(Number(g.value),!0)),this.nodes.volume=g,this.nodes.volumeLabel=i("span","volume-label"),this.nodes.play=i("button","round"),this.nodes.play.type="button",this.nodes.play.addEventListener("click",()=>void this.call("media_play_pause")),h.append(this.nodes.mute,g,this.nodes.volumeLabel,this.nodes.play);let u=i("select","source");u.setAttribute("aria-label","Source"),u.addEventListener("change",()=>{if(u.value)this.call("select_source",{source:u.value})}),this.nodes.source=u,this.nodes.apps=i("div","apps"),this.nodes.error=i("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,e.append(n,a,h,this.nodes.apps,u,this.nodes.error),this.root.replaceChildren(t,e),this.applyAppearance(),this.loadDaily()}async loadDaily(){let t=new Date().toISOString().slice(0,10);if(t===this.dailyDay)return;if(!this.site){this.nodes.caption.hidden=!0,this.nodes.art.hidden=!0,this.dailyDay=t;return}this.dailyDay=t,this.nodes.art.src=`${this.site}/latest.webp?d=${t}`,this.nodes.caption.textContent="Two of a Kind";try{let n=await(await fetch(`${this.site}/history.json?d=${t}`,{cache:"no-store"})).json(),r=n[n.length-1];if(r?.file)this.nodes.caption.textContent=`Two of a Kind · ${$e(r.file)}`}catch{}}async call(t,e={}){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService("media_player",t,{entity_id:this.config.entity,...e})}catch(n){let r=`The TV didn't respond: ${n?.message||"try again"}`;this.setError(r),K(this,r)}finally{this.busy=!1,this.update()}}togglePower(){return this.call(this.tv?.state==="off"||this.tv?.state==="unavailable"?"turn_on":"turn_off")}setError(t){if(!this.nodes.error)return;this.nodes.error.textContent=t,this.nodes.error.hidden=!t}update(){if(!this.nodes.card||!this.data)return;this.loadDaily();let t=this.nodes,e=this.tv,n=e?.state??"unavailable",r=n!=="off"&&n!=="unavailable"&&n!=="standby",a=e?.attributes??{};t.name.textContent=this.config.name||"TV";let s=a.media_title||a.app_name||a.source;t.status.textContent=r?["On",s].filter(Boolean).join(" · "):n==="unavailable"?"Unavailable":"Off",t.card.classList.toggle("on",r);{let x=t.nowArt,v=!this.site&&r?a.entity_picture||"":"";if(v&&x.getAttribute("src")!==v)x.src=v;x.hidden=!v}t.power.classList.toggle("active",r),t.power.setAttribute("aria-label",r?"Turn the TV off":"Turn the TV on"),t.power.setAttribute("aria-pressed",String(r)),t.power.disabled=this.busy||!R(this.data)||n==="unavailable";let c=Math.round(Number(a.volume_level??0)*100),d=t.volume,l=this.root.activeElement===d||d.matches(":active");if(!l)d.value=String(c);t.volumeLabel.textContent=`${l?d.value:c}%`,d.disabled=!r||!R(this.data);let o=!!a.is_volume_muted;t.mute.replaceChildren(_(o?"mdi:volume-off":"mdi:volume-high")),t.mute.setAttribute("aria-label",o?"Unmute":"Mute"),t.mute.disabled=!r||this.busy;let p=n==="playing";t.play.replaceChildren(_(p?"mdi:pause":"mdi:play")),t.play.setAttribute("aria-label",p?"Pause":"Play"),t.play.disabled=!r||this.busy;let h=a.source_list??[],g=t.source,u=h.join("|");if(g.dataset.sig!==u){g.dataset.sig=u;let x=i("option","","More sources");x.value="",x.disabled=!0,g.replaceChildren(x,...h.map((v)=>{let w=i("option","",v);return w.value=v,w}))}g.hidden=!h.length;let b=Le.filter(([x])=>h.includes(x)),m=new Set,y=b.filter(([,x])=>m.has(x)?!1:(m.add(x),!0)),f=y.map(([x])=>x).join("|");if(t.apps.dataset.sig!==f)t.apps.dataset.sig=f,t.apps.replaceChildren(...y.map(([x,v])=>{let w=i("button","app",v);return w.type="button",w.dataset.source=x,w.addEventListener("click",()=>void this.call("select_source",{source:x})),w}));for(let x of t.apps.querySelectorAll(".app"))x.classList.toggle("selected",x.dataset.source===a.source),x.disabled=!r||this.busy;t.apps.hidden=!y.length,kt(this.root),g.value=a.source&&h.includes(a.source)&&!y.some(([x])=>x===a.source)?a.source:"",g.disabled=!r||this.busy}}var Zt=`:host {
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
`;var Ee={intensiv_70:"Intensive 70°",auto_2:"Auto",eco_50:"Eco 50°",pre_rinse:"Pre-rinse",quick_65:"Quick 65°",quick_45:"Quick 45°",machine_care:"Machine care",glas_40:"Glass 40°",night_wash:"Silence"},ze=[["extra_dry","Extra dry","mdi:weather-sunny"],["vario_speed","Speed+","mdi:fast-forward"],["intensive_zone","Intensive zone","mdi:arrow-collapse-down"],["hygiene","Hygiene+","mdi:shield-check-outline"]],te={inactive:"Off",ready:"Ready",delayedstart:"Delayed start",run:"Washing",pause:"Paused",actionrequired:"Needs attention",finished:"Finished",error:"Error",aborting:"Stopping"},At=4000;function ee(t){let e=t.replace(/^.*_program_/,"");return Ee[e]??e.replace(/_/g," ").replace(/^./,(n)=>n.toUpperCase())}class gt extends HTMLElement{root=this.attachShadow({mode:"open"});config={prefix:""};data;nodes={};optionButtons=[];busy=!1;confirmStop=0;confirmTimer;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(t){if(!t.prefix)throw Error('Set the dishwasher entity prefix, e.g. "dishwasher".');this.config={...t},this.build(),this.update()}set hass(t){this.data=t,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}disconnectedCallback(){if(this.confirmTimer)clearTimeout(this.confirmTimer)}getCardSize(){return 5}getGridOptions(){return{columns:12,rows:4,min_columns:6,min_rows:3}}eid(t,e){return`${t}.${this.config.prefix}_${e}`}e(t,e){return this.data?.states[this.eid(t,e)]}applyAppearance(){let t=this.nodes.card;if(!t)return;let e=this.getAttribute("appearance")==="dark";t.classList.toggle("dark",e),t.classList.toggle("light",!e)}build(){if(this.nodes.card||!this.config.prefix)return;let t=i("style");t.textContent=Zt+I;let e=i("article","dishwasher light");this.nodes.card=e;let n=i("header"),r=i("div","ring");r.setAttribute("role","img"),this.nodes.ring=r;let a=i("span","ring-icon");a.append(_("mdi:dishwasher")),this.nodes.percent=i("span","ring-percent"),r.append(a,this.nodes.percent);let s=i("div","titles");this.nodes.name=i("h2"),this.nodes.status=i("p","status"),this.nodes.detail=i("p","detail"),s.append(this.nodes.name,this.nodes.status,this.nodes.detail),this.nodes.door=i("span","chip");let c=i("img","product"),d=i("span","product-fallback");d.append(_("mdi:dishwasher")),W(c,j("dishwasher.webp"),d),c.alt="",n.append(r,s,this.nodes.door);let l=i("div","stage");l.append(c,d),this.nodes.programs=i("div","programs"),this.nodes.programs.setAttribute("role","radiogroup"),this.nodes.programs.setAttribute("aria-label","Program");let o=i("div","options");for(let[h,g,u]of ze){let b=i("button","option");b.type="button",b.append(_(u),i("span","",g)),b.addEventListener("click",()=>{let m=this.e("switch",h)?.state==="on";this.call("switch",m?"turn_off":"turn_on",{entity_id:this.eid("switch",h)})}),this.optionButtons.push({key:h,button:b}),o.append(b)}this.nodes.options=o;let p=i("div","actions");this.nodes.start=i("button","primary"),this.nodes.start.type="button",this.nodes.start.addEventListener("click",()=>void this.start()),this.nodes.stop=i("button","secondary"),this.nodes.stop.type="button",this.nodes.stop.addEventListener("click",()=>void this.stop()),p.append(this.nodes.start,this.nodes.stop),this.nodes.error=i("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,e.append(n,l,this.nodes.programs,o,p,this.nodes.error),this.root.replaceChildren(t,e),this.applyAppearance()}async call(t,e,n){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService(t,e,n)}catch(r){let a=`The dishwasher didn't respond: ${r?.message||"try again"}`;this.setError(a),K(this,a)}finally{this.busy=!1,this.update()}}selected(){return this.e("select","selected_program")?.state??""}start(){let t=this.selected();if(!t||t==="unknown"){this.setError("Pick a program first.");return}return this.call("select","select_option",{entity_id:this.eid("select","active_program"),option:t})}stop(){if(Date.now()-this.confirmStop>At){if(this.confirmStop=Date.now(),this.confirmTimer)clearTimeout(this.confirmTimer);this.confirmTimer=setTimeout(()=>{this.confirmStop=0,this.update()},At),this.update();return}return this.confirmStop=0,this.call("button","press",{entity_id:this.eid("button","stop_program")})}setError(t){if(!this.nodes.error)return;this.nodes.error.textContent=t,this.nodes.error.hidden=!t}update(){if(!this.nodes.card||!this.data)return;let t=this.nodes,e=R(this.data),n=this.e("sensor","operation_state")?.state??"unavailable",r=n==="run"||n==="pause"||n==="delayedstart"||n==="aborting",a=Number(this.e("sensor","program_progress")?.state),s=Number.isFinite(a)?Math.max(0,Math.min(100,a)):r?0:n==="finished"?100:NaN,c=new Date(this.e("sensor","program_finish_time")?.state??""),d=this.e("sensor","door")?.state,l=this.e("binary_sensor","remote_start")?.state==="on",o=this.e("select","active_program")?.state;t.name.textContent=this.config.name||"Dishwasher",t.card.dataset.state=n,t.status.textContent=[te[n]??(n==="unavailable"?"Unavailable":n),r&&o&&o!=="unknown"?ee(o):""].filter(Boolean).join(" · ");let p="";if(r&&!Number.isNaN(c.getTime())){let v=Math.max(0,Math.round((c.getTime()-Date.now())/60000)),w=new Intl.DateTimeFormat(this.data.locale?.language||navigator.language,{hour:"2-digit",minute:"2-digit"}).format(c);p=`${v>=60?`${Math.floor(v/60)}h ${v%60}m`:`${v} min`} left · done at ${w}`}else if(n==="finished")p="Ready to unload";else if(!r&&!l&&n!=="unavailable")p="Turn on Remote Start on the dishwasher to start it from here";t.detail.textContent=p,t.detail.hidden=!p;let h=Number.isNaN(s)?0:s;t.ring.style.setProperty("--p",String(h)),t.ring.classList.toggle("show-percent",r&&!Number.isNaN(s)),t.ring.hidden=!r&&n!=="finished",t.percent.textContent=`${Math.round(h)}%`,t.ring.setAttribute("aria-label",r?`${Math.round(h)}% done`:te[n]??n),t.door.textContent=d==="open"?"Door open":d==="locked"?"Locked":d==="closed"?"Door closed":"",t.door.hidden=!t.door.textContent,t.door.classList.toggle("warn",d==="open");let g=this.e("select","selected_program"),u=g?.attributes.options??[],b=u.join("|");if(t.programs.dataset.sig!==b)t.programs.dataset.sig=b,t.programs.replaceChildren(...u.map((v)=>{let w=i("button","program",ee(v));return w.type="button",w.dataset.option=v,w.setAttribute("role","radio"),w.addEventListener("click",()=>void this.call("select","select_option",{entity_id:this.eid("select","selected_program"),option:v})),w}));let m=r&&o&&o!=="unknown"?o:g?.state;for(let v of t.programs.querySelectorAll(".program")){let w=v.dataset.option===m;v.classList.toggle("selected",w),v.setAttribute("aria-checked",String(w)),v.disabled=r||this.busy||!e}t.programs.hidden=!u.length;for(let{key:v,button:w}of this.optionButtons){let C=this.e("switch",v);w.hidden=!C;let M=C?.state==="on";w.classList.toggle("selected",M),w.setAttribute("aria-pressed",String(M)),w.disabled=r||this.busy||!e||!C||C.state==="unavailable"}let y=t.start;y.replaceChildren(_(r?"mdi:progress-clock":"mdi:play"),i("span","",r?n==="pause"?"Paused":"Running":"Start")),y.disabled=r||this.busy||!e||!l||d==="open"||n==="unavailable";let f=Date.now()-this.confirmStop<At,x=t.stop;x.replaceChildren(_("mdi:stop"),i("span","",f?"Tap to stop":"Stop")),x.classList.toggle("confirm",f),x.disabled=!r||this.busy||!e}}var ie=`:host {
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

`;var Ne={running:"Printing",pause:"Paused",finish:"Finished",failed:"Failed",idle:"Idle",prepare:"Preparing",slicing:"Slicing",init:"Starting",offline:"Offline",unknown:"Unknown"},He=new Set(["running","pause","prepare","slicing","init"]),Nt=4000,Re=1e4;function Ht(t){return t.replace(/_/g," ").replace(/^./,(e)=>e.toUpperCase())}function Fe(t){return t&&/^#[0-9a-f]{6}/i.test(t)&&!/^#[0-9a-f]{6}00$/i.test(t)?t.slice(0,7):""}class ut extends HTMLElement{root=this.attachShadow({mode:"open"});config={prefix:""};data;nodes={};busy=!1;confirmStop=0;confirmTimer;cameraTimer;showModel=!1;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(t){if(!t.prefix)throw Error('Set the printer entity prefix, e.g. "p1s_01p00a3b0800406".');this.config={...t},this.build(),this.update()}set hass(t){this.data=t,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update(),this.cameraTimer=setInterval(()=>this.refreshCamera(),Re)}disconnectedCallback(){if(this.confirmTimer)clearTimeout(this.confirmTimer);if(this.cameraTimer)clearInterval(this.cameraTimer)}getCardSize(){return 5}getGridOptions(){return{columns:12,rows:4,min_columns:6,min_rows:3}}eid(t,e){return`${t}.${this.config.prefix}_${e}`}e(t,e){return this.data?.states[this.eid(t,e)]}st(t){return this.e("sensor",t)?.state}applyAppearance(){let t=this.nodes.card;if(!t)return;let e=this.getAttribute("appearance")==="dark";t.classList.toggle("dark",e),t.classList.toggle("light",!e)}build(){if(this.nodes.card||!this.config.prefix)return;let t=i("style");t.textContent=ie+I;let e=i("article","printer light");this.nodes.card=e;let n=i("header"),r=i("div","titles");this.nodes.name=i("h2"),this.nodes.status=i("p","status"),this.nodes.detail=i("p","detail"),r.append(this.nodes.name,this.nodes.status,this.nodes.detail),this.nodes.chip=i("span","chip");let a=i("img","product");a.alt="",W(a,j("printer.webp")),n.append(r,this.nodes.chip,a);let s=i("button","stage");s.type="button",s.addEventListener("click",()=>{this.showModel=!this.showModel,this.update()}),this.nodes.stage=s,this.nodes.view=i("img","view"),this.nodes.view.alt="",this.nodes.badge=i("span","badge"),s.append(this.nodes.view,this.nodes.badge);let c=i("div","progress"),d=i("div","bar");this.nodes.fill=i("div","fill"),d.append(this.nodes.fill);let l=i("div","meta");this.nodes.pct=i("span","pct"),this.nodes.layers=i("span","layers"),l.append(this.nodes.pct,this.nodes.layers),c.append(l,d),this.nodes.progress=c;let o=i("div","temps");for(let[b,m,y]of[["nozzle","Nozzle","mdi:printer-3d-nozzle-heat-outline"],["bed","Bed","mdi:radiator"]]){let f=i("div","temp"),x=i("span","temp-label");x.append(_(y),i("span","",m)),this.nodes[`${b}Value`]=i("span","temp-value"),this.nodes[`${b}Target`]=i("span","temp-target");let v=i("span","temp-reading");v.append(this.nodes[`${b}Value`],this.nodes[`${b}Target`]),f.append(x,v),o.append(f)}this.nodes.ams=i("div","ams"),this.nodes.ams.setAttribute("aria-label","Filament");let p=i("div","actions"),h=(b,m,y,f)=>{let x=i("button",`round ${b}`);x.type="button",x.setAttribute("aria-label",y),x.title=y,x.append(_(m)),x.addEventListener("click",f);let v=i("div","action");return v.append(x,i("span","action-label",y)),p.append(v),x};this.nodes.light=h("light-btn","mdi:lightbulb-outline","Light",()=>{let b=this.e("light","chamber_light")?.state==="on";this.call("light",b?"turn_off":"turn_on",{entity_id:this.eid("light","chamber_light")})}),this.nodes.camera=h("camera-btn","mdi:cctv","Camera",()=>D(this,this.eid("camera","camera"))),this.nodes.pause=h("pause-btn","mdi:pause","Pause",()=>{let b=this.st("print_status")==="pause";this.call("button","press",{entity_id:this.eid("button",b?"resume_printing":"pause_printing")})}),this.nodes.stop=h("stop-btn","mdi:stop","Stop",()=>void this.stop()),this.nodes.error=i("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0;let g=i("div","body"),u=i("div","side");u.append(c,o,this.nodes.ams),g.append(s,u),e.append(n,g,p,this.nodes.error),this.root.replaceChildren(t,e),this.applyAppearance()}async call(t,e,n){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService(t,e,n)}catch(r){let a=`The printer didn't respond: ${r?.message||"try again"}`;this.setError(a),K(this,a)}finally{this.busy=!1,this.update()}}stop(){if(Date.now()-this.confirmStop>Nt){if(this.confirmStop=Date.now(),this.confirmTimer)clearTimeout(this.confirmTimer);this.confirmTimer=setTimeout(()=>{this.confirmStop=0,this.update()},Nt),this.update();return}return this.confirmStop=0,this.call("button","press",{entity_id:this.eid("button","stop_printing")})}setError(t){if(!this.nodes.error)return;this.nodes.error.textContent=t,this.nodes.error.hidden=!t}refreshCamera(){let t=this.nodes.view;if(!t||t.dataset.kind!=="camera"||document.hidden)return;let e=this.e("camera","camera")?.attributes.entity_picture;if(e)t.src=`${e}${e.includes("?")?"&":"?"}t=${Date.now()}`}update(){if(!this.nodes.card||!this.data)return;let t=this.nodes,e=R(this.data),n=this.st("print_status")??"unavailable",r=this.e("binary_sensor","online")?.state!=="off"&&n!=="offline"&&n!=="unavailable",a=He.has(n),s=this.st("current_stage")??"idle",c=this.st("task_name"),d=!!c&&!["unknown","unavailable",""].includes(c),l=Math.max(0,Math.min(100,Number(this.st("print_progress"))||0)),o=Number(this.st("current_layer")),p=Number(this.st("total_layer_count")),h=new Date(this.st("end_time")??""),g=Number(this.st("remaining_time")),u=this.data.locale?.language||navigator.language;t.card.dataset.state=n,t.name.textContent=this.config.name||this.st("printer_name")||"Printer";let b=Ne[n]??Ht(n);t.status.textContent=[r?b:"Offline",d&&n!=="idle"?c:""].filter(Boolean).join(" · ");let m="";if(a&&n!=="pause"){let A=Number.isFinite(g)?Math.round(g*60):NaN,N=!Number.isNaN(h.getTime())?new Intl.DateTimeFormat(u,{hour:"2-digit",minute:"2-digit"}).format(h):"";if(n==="running"&&Number.isFinite(A)&&A>0)m=`${A>=60?`${Math.floor(A/60)}h ${A%60}m`:`${A} min`} left${N?` · done at ${N}`:""}`;else if(s!=="idle")m=Ht(s)}else if(n==="pause")m=s.startsWith("paused_")?Ht(s.replace(/^paused_/,"")):"Paused";else if(n==="finish"&&!Number.isNaN(h.getTime()))m=`Finished at ${new Intl.DateTimeFormat(u,{hour:"2-digit",minute:"2-digit"}).format(h)}`;else if(n==="finish")m="Ready for the next print";else if(r)m="Ready to print";t.detail.textContent=m,t.detail.hidden=!m;let y=this.e("binary_sensor","hms_errors")?.state==="on"||this.e("binary_sensor","print_error")?.state==="on";t.chip.textContent=y?"Needs attention":r?"":"Offline",t.chip.hidden=!t.chip.textContent,t.chip.classList.toggle("warn",y);let f=this.e("camera","camera"),x=this.e("image","cover_image"),v=a&&!!f&&f.state!=="unavailable"&&!this.showModel,w=d?x?.attributes.entity_picture:void 0,C=v?f?.attributes.entity_picture:w,M=t.view,T=v?"camera":"model";if(C){if(M.dataset.kind!==T||T==="model"&&M.dataset.src!==C)M.dataset.kind=T,M.dataset.src=C,M.src=T==="camera"?`${C}${C.includes("?")?"&":"?"}t=${Date.now()}`:C}else M.removeAttribute("src"),delete M.dataset.kind,delete M.dataset.src;M.hidden=!C,t.stage.classList.toggle("camera",v),t.stage.hidden=!C,t.badge.textContent=v?"Live":C&&a?"Model":"",t.badge.hidden=!t.badge.textContent,t.stage.setAttribute("aria-label",v?"Camera. Tap to show the model":"Model preview"),t.stage.disabled=!a;let k=a||n==="finish";t.progress.hidden=!k,t.fill.style.width=`${n==="finish"?100:l}%`,t.pct.textContent=`${Math.round(n==="finish"?100:l)}%`,t.layers.textContent=Number.isFinite(o)&&Number.isFinite(p)&&p>0?`Layer ${o} of ${p}`:"";for(let A of["nozzle","bed"]){let N=Number(this.st(`${A}_temperature`)),F=Number(this.st(`${A}_target_temperature`));t[`${A}Value`].textContent=Number.isFinite(N)?`${Math.round(N)}°`:"–",t[`${A}Target`].textContent=Number.isFinite(F)&&F>0?`→ ${Math.round(F)}°`:"",t[`${A}Value`].parentElement.parentElement.classList.toggle("heating",Number.isFinite(F)&&F>0)}let L=[1,2,3,4].map((A)=>this.e("sensor",`ams_1_tray_${A}`)).filter(Boolean),E=this.e("sensor","externalspool_external_spool"),H=L.length?L:E?[E]:[],S=H.map((A)=>`${A.state}|${A.attributes.color}|${A.attributes.active}|${A.attributes.remain}`).join(";");if(t.ams.dataset.sig!==S)t.ams.dataset.sig=S,t.ams.replaceChildren(...H.map((A,N)=>{let F=A.attributes,Y=F.empty===!0||A.state==="Empty",nt=i("div",`slot${Y?" empty":""}${F.active?" active":""}`),at=i("span","swatch"),tt=Fe(F.color);if(tt)at.style.setProperty("--c",tt);let vt=Y?"Empty":String(F.name||A.state).replace(/^Bambu\s+/,""),X=Number(F.remain);return nt.append(at,i("span","slot-name",vt),i("span","slot-meta",Y?`Slot ${F.slot??N+1}`:X>=0?`${X}%`:String(F.type||""))),nt.title=Y?`Slot ${F.slot??N+1}: empty`:`${F.name||A.state}${X>=0?`, ${X}% left`:""}`,nt}));t.ams.hidden=!H.length;let P=this.e("light","chamber_light");t.light.parentElement.hidden=!P,t.light.classList.toggle("lit",P?.state==="on"),t.light.setAttribute("aria-pressed",String(P?.state==="on")),t.light.disabled=!e||this.busy||!P||P.state==="unavailable",t.camera.parentElement.hidden=!f;let U=!!this.e("button","pause_printing")||!!this.e("button","resume_printing");t.pause.parentElement.hidden=!U||!a;let z=n==="pause";t.pause.replaceChildren(_(z?"mdi:play":"mdi:pause")),t.pause.parentElement.querySelector(".action-label").textContent=z?"Resume":"Pause",t.pause.disabled=!e||this.busy;let B=Date.now()-this.confirmStop<Nt;t.stop.parentElement.hidden=!this.e("button","stop_printing")||!a,t.stop.classList.toggle("confirm",B),t.stop.parentElement.querySelector(".action-label").textContent=B?"Tap again":"Stop",t.stop.disabled=!e||this.busy}}var ne=`:host {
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
`;var Pe=300000,Be=14;function Ie(t){let e=Math.round(t/60000);if(e<60)return`${e} min ago`;let n=Math.round(e/60);if(n<48)return`${n}h ago`;return`${Math.round(n/24)} days ago`}class mt extends HTMLElement{root=this.attachShadow({mode:"open"});config={};data;nodes={};rows=[];tick;testing=0;busy=!1;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(t){this.config={...t},this.nodes={},this.build(),this.update()}set hass(t){this.data=t,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update(),this.tick=setInterval(()=>this.update(),60000)}disconnectedCallback(){if(this.tick)clearInterval(this.tick)}getCardSize(){return 4}getGridOptions(){return{columns:6,rows:4,min_columns:4,min_rows:3}}s(t){return t?this.data?.states[t]:void 0}pingBase(){return this.config.ping?.replace(/^binary_sensor\./,"")??""}applyAppearance(){let t=this.nodes.card;if(!t)return;let e=this.getAttribute("appearance")==="dark";t.classList.toggle("dark",e),t.classList.toggle("light",!e)}build(){if(this.nodes.card)return;let t=i("style");t.textContent=ne+I;let e=i("article","network light");this.nodes.card=e;let n=i("header"),r=i("div","titles");this.nodes.name=i("h2");let a=i("button","status");a.type="button",a.addEventListener("click",()=>D(this,this.config.ping??"")),this.nodes.dot=i("span","dot"),this.nodes.statusText=i("span"),a.append(this.nodes.dot,this.nodes.statusText),this.nodes.status=a,r.append(this.nodes.name,a);let s=i("span","glyph");s.append(_("mdi:router-wireless")),n.append(r,s);let c=i("section","speed"),d=i("div","speeds");for(let[m,y,f,x]of[["download","Download","mdi:arrow-down","Mb/s"],["upload","Upload","mdi:arrow-up","Mb/s"],["ping","Ping","mdi:timer-outline","ms"]]){let v=i("button","reading");v.type="button",v.addEventListener("click",()=>D(this,`sensor.${this.config.speedtest}_${m}`));let w=i("span","reading-label");w.append(_(f),i("span","",y)),this.nodes[`${m}Value`]=i("span","reading-value");let C=i("span","reading-line");C.append(this.nodes[`${m}Value`],i("span","reading-unit",x)),v.append(w,C),d.append(v)}let l=i("div","caption-row");this.nodes.speedWhen=i("span","caption"),this.nodes.run=i("button","link"),this.nodes.run.type="button",this.nodes.run.textContent="Run test",this.nodes.run.addEventListener("click",()=>void this.runTest()),l.append(this.nodes.speedWhen,this.nodes.run),c.append(d,l),this.nodes.speed=c;let o=i("section","dns"),p=i("span","dns-icon");p.append(_("mdi:shield-check-outline"));let h=i("div","dns-text");this.nodes.dnsTitle=i("span","dns-title"),this.nodes.dnsSub=i("span","dns-sub"),h.append(this.nodes.dnsTitle,this.nodes.dnsSub),this.nodes.pause=i("button","pill"),this.nodes.pause.type="button",this.nodes.pause.textContent="Pause 5 min",this.nodes.pause.addEventListener("click",()=>void this.call("button","press",{entity_id:`button.${this.config.dns}_disable_ad_blocking_for_5_minutes`})),this.nodes.toggle=i("button","toggle"),this.nodes.toggle.type="button",this.nodes.toggle.setAttribute("role","switch"),this.nodes.toggle.setAttribute("aria-label","Ad blocking"),this.nodes.toggle.append(i("span","knob")),this.nodes.toggle.addEventListener("click",()=>{let m=this.s(`switch.${this.config.dns}_enable_ad_blocking`)?.state==="on";this.call("switch",m?"turn_off":"turn_on",{entity_id:`switch.${this.config.dns}_enable_ad_blocking`})}),o.append(p,h,this.nodes.pause,this.nodes.toggle),this.nodes.dns=o;let g=i("section","tailscale"),u=i("div","section-head");u.append(i("span","","Tailscale")),this.nodes.tsSummary=i("span","muted"),u.append(this.nodes.tsSummary);let b=i("ul","devices");this.rows=(this.config.devices??[]).map((m)=>{let y=i("li","device"),f=i("span","device-icon");f.append(_(m.icon||"mdi:devices"));let x=i("span","device-text"),v=i("span","device-sub");x.append(i("span","device-name",m.name||m.prefix),v);let w=i("span","dot");return y.append(f,x,w),b.append(y),{device:m,row:y,sub:v,dot:w}}),g.append(u,b),this.nodes.tailscale=g,e.append(n,c,o,g),this.root.replaceChildren(t,e),this.applyAppearance()}async call(t,e,n){if(this.busy||!this.data)return;this.busy=!0,this.update();try{await this.data.callService(t,e,n)}catch{}finally{this.busy=!1,this.update()}}async runTest(){if(!this.data||this.testing)return;this.testing=Date.now(),this.update();try{await this.data.callService("homeassistant","update_entity",{entity_id:`sensor.${this.config.speedtest}_download`})}catch{}setTimeout(()=>{this.testing=0,this.update()},60000)}update(){if(!this.nodes.card||!this.data)return;let t=this.nodes,e=this.data.locale?.language||navigator.language;t.name.textContent=this.config.name||"Network";let n=this.s(this.config.ping),r=this.pingBase(),a=Number(this.s(`sensor.${r}_round_trip_time_average`)?.state),s=Number(this.s(`sensor.${r}_packet_loss`)?.state),c=n?.state==="on",d=!!n&&!["unavailable","unknown"].includes(n.state);t.status.hidden=!n,t.card.dataset.internet=d?c?"up":"down":"unknown",t.statusText.textContent=!d?"Checking…":c?["Online",Number.isFinite(a)?`${Math.round(a)} ms`:"",Number.isFinite(s)&&s>0?`${Math.round(s)}% loss`:""].filter(Boolean).join(" · "):"Internet down";let l=this.config.speedtest,o=this.s(l?`sensor.${l}_download`:void 0);t.speed.hidden=!o;let p=0;for(let m of["download","upload","ping"]){let y=this.s(`sensor.${l}_${m}`),f=Number(y?.state);t[`${m}Value`].textContent=Number.isFinite(f)?m==="ping"?String(Math.round(f)):f>=100?String(Math.round(f)):f.toFixed(1):"–";let x=new Date(y?.last_changed??"").getTime();if(Number.isFinite(x))p=Math.max(p,x)}if(this.testing&&p>this.testing)this.testing=0;t.run.textContent=this.testing?"Testing…":"Run test",t.run.disabled=!!this.testing,t.speedWhen.textContent=p?`Speed test · ${new Intl.DateTimeFormat(e,{hour:"2-digit",minute:"2-digit"}).format(new Date(p))}`:"Speed test · waiting for the first run";let h=this.config.dns,g=this.s(h?`switch.${h}_enable_ad_blocking`:void 0);if(t.dns.hidden=!g,g){let m=g.state==="on",y=Number(this.s(`sensor.${h}_total_queries`)?.state),f=Number(this.s(`sensor.${h}_blocked_queries`)?.state),x=new Intl.NumberFormat(e);t.dnsTitle.textContent=m?"Ad blocking on":g.state==="off"?"Ad blocking paused":"Ad blocking",t.dnsSub.textContent=Number.isFinite(f)&&Number.isFinite(y)&&y>0?`${x.format(f)} blocked in 24h · ${Math.round(f/y*100)}%`:"Technitium",t.dns.classList.toggle("off",!m),t.toggle.classList.toggle("on",m),t.toggle.setAttribute("aria-checked",String(m)),t.toggle.disabled=this.busy||g.state==="unavailable",t.pause.hidden=!m||!this.s(`button.${h}_disable_ad_blocking_for_5_minutes`),t.pause.disabled=this.busy}let u=0,b=0;for(let m of this.rows){let y=this.s(`sensor.${m.device.prefix}_last_seen`);if(m.row.hidden=!y,!y)continue;b++;let f=new Date(y.state).getTime(),x=!Number.isFinite(f),v=!x&&Date.now()-f<Pe;if(v)u++;let w=new Date(this.s(`sensor.${m.device.prefix}_expires`)?.state??"").getTime(),C=this.s(`binary_sensor.${m.device.prefix}_key_expiry_disabled`)?.state==="on",M=Number.isFinite(w)?Math.ceil((w-Date.now())/86400000):NaN,T=this.s(`binary_sensor.${m.device.prefix}_client`)?.state==="on",k=x?"Unavailable":v?m.device.role||"Online":`Last seen ${Ie(Date.now()-f)}`,L=!1;if(!C&&Number.isFinite(M)&&M<=0)k="Key expired",L=!0;else if(!C&&Number.isFinite(M)&&M<=Be)k+=` · key expires in ${M} day${M===1?"":"s"}`,L=!0;else if(T&&v)k="Update available";m.sub.textContent=k,m.row.classList.toggle("on",v),m.row.classList.toggle("warn",L),m.dot.title=v?"Online":"Offline"}t.tailscale.hidden=!b,t.tsSummary.textContent=b?`${u} of ${b} online`:""}}var ae=`:host { display: block; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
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
.rail, .dock, .media-card, .rooms-card, .light-tile, .glance, .empty-room, .weather-compact, .scenes-card { position: relative; }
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
`;class Rt{host;panels=[];rects=new Map;light={x:0,y:0};target={x:0,y:0};raf=0;dirty=!0;pointerInside=!1;release;canHover=matchMedia("(hover: hover) and (pointer: fine)").matches;still=matchMedia("(prefers-reduced-motion: reduce)").matches;constructor(t){this.host=t;let e=this.restPoint();this.light={...e},this.target={...e},t.addEventListener("pointermove",this.onMove,{passive:!0}),t.addEventListener("pointerleave",this.onLeave,{passive:!0}),t.addEventListener("pointerdown",this.onDown,{passive:!0}),document.addEventListener("scroll",this.invalidate,{passive:!0,capture:!0}),window.addEventListener("resize",this.invalidate,{passive:!0})}destroy(){cancelAnimationFrame(this.raf),this.host.removeEventListener("pointermove",this.onMove),this.host.removeEventListener("pointerleave",this.onLeave),this.host.removeEventListener("pointerdown",this.onDown),document.removeEventListener("scroll",this.invalidate,{capture:!0}),window.removeEventListener("resize",this.invalidate)}setPanels(t){this.panels=t,this.invalidate()}rest(){if(this.release)return;if(this.canHover&&this.pointerInside)return;this.target=this.restPoint(),this.kick()}restPoint(){let t=new Date,e=Math.max(0,Math.min(1,(t.getHours()+t.getMinutes()/60-7)/13));return{x:innerWidth*(0.08+0.84*e),y:-innerHeight*(0.12+0.3*Math.sin(Math.PI*e))}}invalidate=()=>{this.dirty=!0,this.kick(!0)};onMove=(t)=>{if(t.pointerType==="mouse"&&this.canHover)this.pointerInside=!0,this.target={x:t.clientX,y:t.clientY-120},this.kick()};onLeave=()=>{this.pointerInside=!1,this.target=this.restPoint(),this.kick()};onDown=(t)=>{if(t.pointerType==="mouse")return;if(this.target={x:t.clientX,y:t.clientY-60},this.release)clearTimeout(this.release);this.release=setTimeout(()=>{this.release=void 0,this.target=this.restPoint(),this.kick()},1400),this.kick()};rect(t){let e=this.rects.get(t);if(!e||this.dirty){if(this.dirty)this.rects.clear(),this.dirty=!1;e=t.getBoundingClientRect(),this.rects.set(t,e)}return e}kick(t=!1){if(this.raf)return;this.raf=requestAnimationFrame(()=>this.frame(t))}frame(t){this.raf=0;let e=this.still?1:0.16;this.light.x+=(this.target.x-this.light.x)*e,this.light.y+=(this.target.y-this.light.y)*e;for(let r of this.panels){if(!r.isConnected)continue;let a=this.rect(r);if(a.bottom<-200||a.top>innerHeight+200)continue;let s=a.left+a.width/2,c=a.top+a.height/2,d=s-this.light.x,l=c-this.light.y,o=Math.hypot(d,l)||1,p=r.style;p.setProperty("--px",`${(this.light.x-a.left).toFixed(1)}px`),p.setProperty("--py",`${(this.light.y-a.top).toFixed(1)}px`),p.setProperty("--ang",`${(Math.atan2(-l,-d)*180/Math.PI+90).toFixed(1)}deg`),p.setProperty("--sx",(d/o).toFixed(3)),p.setProperty("--sy",(l/o).toFixed(3))}if(Math.abs(this.target.x-this.light.x)+Math.abs(this.target.y-this.light.y)>0.6&&!t)this.kick()}}var re=`:host { display: block; height: 100%; container-type: inline-size; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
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
`;var We={sunny:["mdi:weather-sunny","mdi:weather-night","#ffb340"],"clear-night":["mdi:weather-night","mdi:weather-night","#b7c4ff"],partlycloudy:["mdi:weather-partly-cloudy","mdi:weather-night-partly-cloudy","#ffb340"],cloudy:["mdi:weather-cloudy","mdi:weather-cloudy","#9aa7b9"],fog:["mdi:weather-fog","mdi:weather-fog","#9aa7b9"],rainy:["mdi:weather-rainy","mdi:weather-rainy","#3d9bff"],pouring:["mdi:weather-pouring","mdi:weather-pouring","#2f7fe0"],lightning:["mdi:weather-lightning","mdi:weather-lightning","#ffcc00"],"lightning-rainy":["mdi:weather-lightning-rainy","mdi:weather-lightning-rainy","#ffcc00"],snowy:["mdi:weather-snowy","mdi:weather-snowy","#9fd4ff"],"snowy-rainy":["mdi:weather-snowy-rainy","mdi:weather-snowy-rainy","#9fd4ff"],hail:["mdi:weather-hail","mdi:weather-hail","#9fd4ff"],windy:["mdi:weather-windy","mdi:weather-windy","#7fd1c7"],"windy-variant":["mdi:weather-windy-variant","mdi:weather-windy-variant","#7fd1c7"],exceptional:["mdi:alert-circle-outline","mdi:alert-circle-outline","#ff6b5a"]},Ve={sunny:"Sunny","clear-night":"Clear",partlycloudy:"Partly cloudy",cloudy:"Cloudy",fog:"Fog",rainy:"Rain",pouring:"Heavy rain",lightning:"Thunder","lightning-rainy":"Thunderstorms",snowy:"Snow","snowy-rainy":"Sleet",hail:"Hail",windy:"Windy","windy-variant":"Windy",exceptional:"Severe weather"};function se(t){let e=[[-5,[94,92,230]],[3,[90,200,250]],[10,[52,199,89]],[16,[255,214,10]],[22,[255,159,10]],[30,[255,69,58]]];if(t<=e[0][0])return`rgb(${e[0][1]})`;for(let n=1;n<e.length;n++){let[r,a]=e[n],[s,c]=e[n-1];if(t<=r){let d=(t-s)/(r-s);return`rgb(${c.map((l,o)=>Math.round(l+(a[o]-l)*d)).join(",")})`}}return`rgb(${e[e.length-1][1]})`}function Ue(t){let e=t.getHours();return e<7||e>=19}class ft extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};daily=[];hourly=[];fetchedFor="";fetchedAt=0;timer;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(t){if(!t.entity?.startsWith("weather."))throw Error("Select a weather entity.");this.config={...t},this.build(),this.update()}set hass(t){this.data=t,this.update()}get hass(){return this.data}connectedCallback(){if(this.build(),this.update(),!this.timer)this.timer=setInterval(()=>{this.fetchedAt=0,this.update()},1800000)}disconnectedCallback(){if(this.timer)clearInterval(this.timer);this.timer=void 0}getCardSize(){return 5}get entity(){return this.data?.states[this.config.entity]}get locale(){return this.data?.locale?.language||navigator.language}applyAppearance(){let t=this.nodes.card;if(!t)return;let e=this.getAttribute("appearance")==="dark";t.classList.toggle("dark",e),t.classList.toggle("light",!e)}build(){if(this.nodes.card||!this.config.entity)return;let t=i("style");t.textContent=re+I;let e=i("article","weather light");this.nodes.card=e;let n=i("button","now");n.type="button",n.setAttribute("aria-label","Open weather details"),n.addEventListener("click",()=>D(this,this.config.entity)),this.nodes.glyph=i("span","glyph");let r=i("div","reading");this.nodes.temp=i("span","temp"),this.nodes.cond=i("span","cond"),this.nodes.range=i("span","range"),r.append(this.nodes.temp,this.nodes.cond,this.nodes.range),n.append(this.nodes.glyph,r),this.nodes.facts=i("div","facts"),this.nodes.hours=i("div","hours"),this.nodes.hours.setAttribute("aria-label","Next hours");let a=i("div","left");a.append(n,this.nodes.facts,this.nodes.hours),this.nodes.days=i("div","days"),this.nodes.days.setAttribute("aria-label","Next days"),e.append(a,this.nodes.days),this.root.replaceChildren(t,e),this.applyAppearance()}async fetchForecasts(){let t=this.entity;if(!t||!this.data?.callWS)return;let e=`${this.config.entity}|${t.last_changed??""}`;if(this.fetchedFor===e&&Date.now()-this.fetchedAt<1800000)return;this.fetchedFor=e,this.fetchedAt=Date.now();let n=async(r)=>{try{return(await this.data.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:r},target:{entity_id:this.config.entity},return_response:!0}))?.response?.[this.config.entity]?.forecast??[]}catch{return[]}};[this.daily,this.hourly]=await Promise.all([n("daily"),n("hourly")]),this.render()}update(){if(!this.nodes.card||!this.data)return;this.fetchForecasts(),this.render()}look(t="",e=new Date){let[n,r,a]=We[t]??["mdi:weather-cloudy","mdi:weather-cloudy","#9aa7b9"];return{glyph:Ue(e)?r:n,tint:a}}render(){let t=this.nodes,e=this.entity;if(!t.card||!e)return;let n=e.attributes,r=n.temperature_unit||"°C",a=new Date,s=e.state,c=this.look(s,a);t.glyph.replaceChildren(_(c.glyph)),t.glyph.style.setProperty("--tint",c.tint),t.temp.textContent=Number.isFinite(Number(n.temperature))?`${Math.round(Number(n.temperature))}°`:"–",t.cond.textContent=Ve[s]??s.replace(/-/g," ");let d=this.daily[0];t.range.textContent=d?`H ${Math.round(d.temperature??0)}°  L ${Math.round(d.templow??0)}°`:"";let l=[];if(Number.isFinite(Number(n.wind_speed))){let f=i("span","fact"),x=_("mdi:navigation");x.style.transform=`rotate(${(Number(n.wind_bearing)||0)+180}deg)`,f.append(x,i("span","",`${Math.round(Number(n.wind_speed))} ${n.wind_speed_unit||"km/h"}`)),f.title="Wind",l.push(f)}if(Number.isFinite(Number(n.humidity))){let f=i("span","fact");f.append(_("mdi:water-percent"),i("span","",`${Math.round(Number(n.humidity))}%`)),f.title="Humidity",l.push(f)}if(Number.isFinite(Number(n.uv_index))){let f=i("span","fact");f.append(_("mdi:sun-wireless-outline"),i("span","",`UV ${Math.round(Number(n.uv_index))}`)),f.title="UV index",l.push(f)}t.facts.replaceChildren(...l);let o=new Intl.DateTimeFormat(this.locale,{hour:"2-digit"}),p=this.hourly.filter((f)=>new Date(f.datetime).getTime()>a.getTime()-1800000).slice(0,10);t.hours.replaceChildren(...p.map((f,x)=>{let v=new Date(f.datetime),w=i("div","hour"),C=this.look(f.condition,v),M=i("span","hglyph");M.style.setProperty("--tint",C.tint),M.append(_(C.glyph));let T=(f.precipitation??0)>=0.2?i("span","rain",`${(f.precipitation??0).toFixed(1)}`):i("span","rain","");return w.append(i("span","htime",x===0?"Now":o.format(v)),M,T,i("span","htemp",`${Math.round(f.temperature??0)}°`)),w})),t.hours.hidden=!p.length;let h=this.daily.slice(0,6),g=Math.min(...h.map((f)=>f.templow??f.temperature??0)),u=Math.max(...h.map((f)=>f.temperature??0)),b=Math.max(1,u-g),m=new Intl.DateTimeFormat(this.locale,{weekday:"short"}),y=Number(n.temperature);t.days.replaceChildren(...h.map((f,x)=>{let v=new Date(f.datetime),w=i("div","day"),C=this.look(f.condition,new Date(v.setHours(12))),M=i("span","dglyph");M.style.setProperty("--tint",C.tint),M.append(_(C.glyph));let T=f.templow??f.temperature??0,k=f.temperature??0,L=i("span","bar"),E=i("span","fill");if(E.style.left=`${(T-g)/b*100}%`,E.style.right=`${100-(k-g)/b*100}%`,E.style.background=`linear-gradient(90deg, ${se(T)}, ${se(k)})`,L.append(E),x===0&&Number.isFinite(y)){let S=i("span","dot");S.style.left=`${Math.max(0,Math.min(100,(y-g)/b*100))}%`,S.title=`Now ${Math.round(y)}°`,L.append(S)}let H=(f.precipitation??0)>=0.5?`${Math.round(f.precipitation??0)} mm`:"";return w.append(i("span","dname",x===0?"Today":m.format(new Date(f.datetime))),M,i("span","drain",H),i("span","dlow",`${Math.round(T)}°`),L,i("span","dhigh",`${Math.round(k)}°`)),w})),t.days.hidden=!h.length,t.card.setAttribute("aria-label",`Weather: ${t.temp.textContent}${r.replace("°","")}, ${t.cond.textContent}`)}}var oe=`:host {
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
`;var Ge={free:{label:"Free power",tone:"free"},cheap:{label:"Cheap power",tone:"cheap"},standard:{label:"Standard rate",tone:"standard"},expensive:{label:"Peak rate",tone:"peak"},peak:{label:"Peak rate",tone:"peak"}},G=0.05;class bt extends HTMLElement{root=this.attachShadow({mode:"open"});config={};data;nodes={};tiles={};static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(t){if(!t.battery_soc&&!t.solar&&!t.grid)throw Error("Set at least one of battery_soc, solar or grid.");this.config={...t},this.nodes={},this.tiles={},this.build(),this.update()}set hass(t){this.data=t,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}state(t){return t?this.data?.states[t]:void 0}num(t){let e=Number.parseFloat(this.state(t)?.state??"");return Number.isFinite(e)?e:void 0}kw(t,e=!1){let n=this.state(t),r=this.num(t);if(!n||r===void 0)return;let a=String(n.attributes.unit_of_measurement||"W").toLowerCase(),s=a==="kw"?r:a==="mw"?r*1000:r/1000;return e?-s:s}applyAppearance(){let t=this.nodes.card;if(!t)return;let e=this.getAttribute("appearance")==="dark";t.classList.toggle("dark",e),t.classList.toggle("light",!e)}build(){if(this.nodes.card)return;let t=i("style");t.textContent=oe+I;let e=i("article","energy light");this.nodes.card=e;let n=i("header"),r=i("div","titles");this.nodes.name=i("h2"),this.nodes.status=i("p","status"),r.append(this.nodes.name,this.nodes.status),this.nodes.band=i("button","chip band"),this.nodes.band.type="button",this.nodes.band.addEventListener("click",()=>D(this,this.config.price||this.config.status||""));let a=i("div","head-side");if(a.append(this.nodes.band),this.config.photo!==!1&&this.config.battery_soc){let h=i("img","product");h.alt="",W(h,j("battery.webp")),a.append(h)}n.append(r,a);let s=i("section","battery"),c=i("button","gauge");c.type="button",c.setAttribute("role","meter"),c.setAttribute("aria-label","Home battery"),c.setAttribute("aria-valuemin","0"),c.setAttribute("aria-valuemax","100"),c.addEventListener("click",()=>D(this,this.config.battery_soc||"")),c.innerHTML=`<svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="g-track" cx="60" cy="60" r="50" pathLength="360" />
      <circle class="g-fill" cx="60" cy="60" r="50" pathLength="360" />
      <line class="g-limit" x1="60" y1="4" x2="60" y2="18" />
    </svg>`;let d=i("div","g-centre");this.nodes.level=i("span","level"),this.nodes.gaugeIcon=i("span","g-icon"),d.append(this.nodes.level,this.nodes.gaugeIcon),c.append(d),this.nodes.gauge=c,this.nodes.fill=c.querySelector(".g-fill"),this.nodes.reserve=c.querySelector(".g-limit");let l=i("div","readout");this.nodes.stored=i("span","stored"),this.nodes.flow=i("p","flow"),l.append(i("span","r-label","Home battery"),this.nodes.stored,this.nodes.flow),s.append(c,l),this.nodes.battery=s;let o=i("div","tiles");for(let[h,g,u,b]of[["solar","Solar","mdi:solar-power-variant",this.config.solar],["home","House","mdi:home-lightning-bolt-outline",this.config.home],["grid","Grid","mdi:transmission-tower",this.config.grid],["batt","Battery","mdi:home-battery-outline",this.config.battery_power]]){if(!b)continue;let m=i("button",`tile tile-${h}`);m.type="button";let y=i("span","ring");y.append(_(u));let f=i("span","value"),x=i("span","label",g);m.append(y,f,x),m.addEventListener("click",()=>D(this,b)),o.append(m),this.tiles[h]={root:m,value:f,label:x,entity:b}}o.style.setProperty("--n",String(Math.max(1,Object.keys(this.tiles).length)));let p=i("div","facts");this.nodes.cost=i("button","fact"),this.nodes.cost.addEventListener("click",()=>D(this,this.config.cost_today||"")),this.nodes.forecast=i("button","fact"),this.nodes.forecast.addEventListener("click",()=>D(this,this.config.forecast||"")),p.append(this.nodes.cost,this.nodes.forecast),this.nodes.plan=i("div","plan"),this.nodes.plan.setAttribute("aria-label","When to use power"),e.append(n,s,o,this.nodes.plan,i("hr","divider"),p),this.root.replaceChildren(t,e),this.applyAppearance()}fmtKw(t){if(t===void 0)return"–";let e=Math.abs(t);return e<1?`${Math.round(e*1000)} W`:`${e.toFixed(e<10?1:0)} kW`}clock(t){let e=new Date(Date.now()+t*3600000);return new Intl.DateTimeFormat(this.data?.locale?.language||void 0,{hour:"numeric",minute:"2-digit"}).format(e)}hourLabel(t){let e=(t%24+24)%24;if(e===0)return"midnight";if(e===12)return"midday";let n=Math.floor(e),r=Math.round((e-n)*60);return`${n%12||12}${r?`:${String(r).padStart(2,"0")}`:""} ${n<12?"am":"pm"}`}until(t,e){let n=t-e;if(n<=0)n+=24;let r=Math.round(n*60);return r<60?`in ${r} min`:`in ${Math.floor(r/60)} h${r%60?` ${r%60} min`:""}`}plan(t,e,n,r){let a=this.config,s={free:[11,14],cheap:[0,6],peak:[15,21],...a.tariff||{}},c=new Date,d=c.getHours()+c.getMinutes()/60,l=(b)=>d>=b[0]&&d<b[1],o=[],p=e!==void 0&&e<-1?-e:0,h=t==="free"||l(s.free),g=t==="expensive"||t==="peak"||l(s.peak);if(h)o.push({glyph:"mdi:washing-machine",tone:"free",title:"Run big loads now",detail:l(s.free)?`Free until ${this.hourLabel(s.free[1])} · ${this.until(s.free[1],d).replace("in ","")} left`:`${p.toFixed(1)} kW of solar to spare`});else if(g)o.push({glyph:"mdi:timer-sand",tone:"peak",title:"Hold big loads",detail:`Peak until ${this.hourLabel(s.peak[1])} · delay-start to ${this.hourLabel(s.cheap[0])} for the cheap rate`});else if(l(s.cheap))o.push({glyph:"mdi:weather-night",tone:"cheap",title:"Cheap rate now",detail:`Until ${this.hourLabel(s.cheap[1])} · free from ${this.hourLabel(s.free[0])}`});else if(d<s.free[0])o.push({glyph:"mdi:clock-outline",tone:"standard",title:`Free power from ${this.hourLabel(s.free[0])}`,detail:`${this.until(s.free[0],d)} · until ${this.hourLabel(s.free[1])}`});else if(d<s.peak[0])o.push({glyph:"mdi:clock-alert-outline",tone:"standard",title:`Peak starts ${this.hourLabel(s.peak[0])}`,detail:`${this.until(s.peak[0],d)} · start anything big before then`});else o.push({glyph:"mdi:weather-night",tone:"standard",title:`Cheap rate from ${this.hourLabel(s.cheap[0])}`,detail:`${this.until(s.cheap[0],d)} · delay-start the dishwasher and washing`});if(a.car&&(h||p>=2))o.push({glyph:"mdi:car-electric-outline",tone:"free",title:`Plug ${a.car} in`,detail:l(s.free)?`Free power until ${this.hourLabel(s.free[1])}`:`${p.toFixed(1)} kW of solar to spare`});let u=a.battery_capacity;if(u&&r!==void 0){let b=Math.max(0,u*(r-(a.battery_reserve??0))/100),m=a.evening_load??1.5,y=s.peak[1]-s.peak[0];if(d<s.peak[0]&&d>=s.cheap[1]){let f=m*y,x=u*(100-(a.battery_reserve??0))/100,v=this.kw(a.battery_power,!!a.battery_invert),w=v!==void 0&&v<-0.05?-v:0,C=Math.min(x,b+w*(s.peak[0]-d)),M=`${this.hourLabel(s.peak[0])}–${this.hourLabel(s.peak[1])}`;if(b>=f)o.push({glyph:"mdi:home-battery-outline",tone:"free",title:"Battery ready for the peak",detail:`${b.toFixed(0)} kWh covers ${M} at ~${m} kW`});else if(w&&C>=f)o.push({glyph:"mdi:battery-charging-outline",tone:"free",title:"Battery on track for the peak",detail:`Charging · about ${C.toFixed(0)} kWh by ${this.hourLabel(s.peak[0])}, ~${f.toFixed(0)} needed`});else o.push({glyph:"mdi:home-battery-outline",tone:"standard",title:"Battery short for the peak",detail:`About ${C.toFixed(0)} of ~${f.toFixed(0)} kWh by ${this.hourLabel(s.peak[0])} · go easy ${M}`})}else if(l(s.peak)){let f=s.peak[1]-d,x=Math.max(0.3,n??m),v=b/x;o.push(v>=f?{glyph:"mdi:home-battery-outline",tone:"free",title:"Battery covers the peak",detail:`${b.toFixed(1)} kWh left · peak ends ${this.hourLabel(s.peak[1])}`}:{glyph:"mdi:battery-alert-variant-outline",tone:"peak",title:`Battery runs out ~${this.clock(v)}`,detail:`Before the peak ends at ${this.hourLabel(s.peak[1])} · go easy on big loads`})}}return o}planSig="";update(){if(!this.nodes.card||!this.data)return;let t=this.nodes,e=this.config;t.name.textContent=e.name||"Energy";let n=this.kw(e.solar),r=this.kw(e.grid,!!e.grid_invert),a=this.kw(e.battery_power,!!e.battery_invert),s=this.kw(e.home),c=s!==void 0&&e.home_includes_battery&&a!==void 0?Math.max(0,s+a):s,d=this.num(e.battery_soc),l=e.battery_capacity,o=e.battery_reserve??0;if(t.battery.hidden=!e.battery_soc,e.battery_soc){let v=Math.max(0,Math.min(100,d??0)),w=a!==void 0&&a<-G,C=a!==void 0&&a>G;t.level.textContent=d!==void 0?String(Math.round(d)):"–",t.fill.style.strokeDasharray=`${v/100*270} 360`,t.gauge.classList.toggle("charging",w),t.gauge.classList.toggle("discharging",C),t.gauge.classList.toggle("low",d!==void 0&&d<=o+5),t.gaugeIcon.replaceChildren(_(w?"mdi:lightning-bolt":C?"mdi:home-export-outline":"mdi:battery-high"));let M=t.reserve;M.style.display=o>0?"":"none",M.style.transform=`rotate(${-135+Math.max(0,Math.min(100,o))/100*270}deg)`,t.gauge.setAttribute("aria-valuenow",String(Math.round(d??0))),t.gauge.setAttribute("aria-valuetext",d!==void 0?`${Math.round(d)}%`:"Unknown");let T=l&&d!==void 0?Math.max(0,l*(d-o)/100):void 0;t.stored.textContent=T!==void 0?`${T.toFixed(T<10?1:0)} kWh`:d!==void 0?`${Math.round(d)}%`:"–",t.stored.title="Usable energy above the reserve";let k="Idle";if(w&&a!==void 0){let L=l&&d!==void 0?l*(100-d)/100/Math.abs(a):void 0;k=`Charging ${this.fmtKw(a)}`+(L!==void 0&&L<=8&&d<99?` · full about ${this.clock(L)}`:"")}else if(C&&a!==void 0){let L=T!==void 0?T/a:void 0;k=`Powering the house ${this.fmtKw(a)}`+(L!==void 0&&L<48?` · lasts ~${L<1?`${Math.max(1,Math.round(L*60))} min`:`${Math.round(L)} h`}`:"")}else if(d!==void 0&&d<=o+0.5)k="At reserve";else if(d!==void 0&&d>=99.5)k="Full";t.flow.textContent=k}let p=(v,w,C,M)=>{let T=this.tiles[v];if(!T)return;if(T.value.textContent=w,M)T.label.textContent=M;for(let k of["on","import","export","charge","discharge"])T.root.classList.toggle(k,C.includes(k))};if(p("solar",this.fmtKw(n),n!==void 0&&n>G?["on"]:[]),p("home",this.fmtKw(c),[]),r!==void 0)p("grid",this.fmtKw(r),r>G?["import"]:r<-G?["export"]:[],r>G?"Importing":r<-G?"Exporting":"Grid");else p("grid","–",[]);if(a!==void 0)p("batt",this.fmtKw(a),a<-G?["charge"]:a>G?["discharge"]:[],a<-G?"Charging":a>G?"Discharging":"Battery");else p("batt","–",[]);let h="";if(r!==void 0&&r>0.3)h="Drawing from the grid";else if(a!==void 0&&a>0.3)h="Running on the battery";else if(n!==void 0&&n>0.3)h=r!==void 0&&r<-0.3?"Solar covering the house, exporting the rest":"Solar covering the house";else if(r!==void 0)h="Ticking over";t.status.textContent=h;let g=this.state(e.status)?.state,u=this.num(e.price),b=g?Ge[g]:void 0;t.band.hidden=!b&&u===void 0,t.band.textContent=[b?.label,u!==void 0?`${(u*100).toFixed(u*100<10?1:0)}c/kWh`:""].filter(Boolean).join(" · ");for(let v of["free","cheap","standard","peak"])t.band.classList.toggle(v,b?.tone===v);let m=this.plan(g,r,c,d),y=JSON.stringify(m);if(y!==this.planSig)this.planSig=y,t.plan.replaceChildren(...m.map((v)=>{let w=i("div",`plan-row tone-${v.tone}`),C=i("span","plan-icon");C.append(_(v.glyph));let M=i("span","plan-text");return M.append(i("span","plan-title",v.title),i("span","plan-detail",v.detail)),w.append(C,M),w}));t.plan.hidden=!m.length;let f=this.num(e.cost_today);t.cost.hidden=f===void 0,t.cost.textContent=f!==void 0?`Grid today $${f.toFixed(2)}`:"";let x=this.num(e.forecast);t.forecast.hidden=x===void 0,t.forecast.textContent=x!==void 0?`Solar tomorrow ${Math.round(x)} kWh`:""}}function Ke(t){let e=(t.entity+" "+t.name).toLowerCase();return e.includes("homepod")?{file:"homepod-mini.webp",glyph:"mdi:speaker"}:e.includes("sonos")?{file:"sonos-one.webp",glyph:"mdi:speaker"}:/(^|[^a-z])tv([^a-z]|$)/.test(e)?{file:"tv.webp",glyph:"mdi:television"}:{file:"speaker.webp",glyph:"mdi:speaker"}}var de=["#ff9f0a","#30d158","#bf5af2","#0a84ff","#64d2ff","#ff6482","#5e5ce6","#8e8e93"],Ft=[["stone","Stone"],["coffee","Coffee"],["sky","Time of day"]];function Ye(t){if(t>=21||t<5)return["#0c1030","#3a2a7a","#14407a","#5a2a6e","#07091c"];if(t<8)return["#ffb49a","#c8a6ff","#8fc6ff","#ffd8a8","#e9b8c8"];if(t<17)return["#5fb0ff","#a6ecff","#b7a0ff","#ffd2e2","#8fbff5"];return["#6a45ff","#d04fd8","#ff7d98","#2f6df2","#7b4fe0"]}class Dt extends HTMLElement{root=this.attachShadow({mode:"open"});config={};data;room="home";prefs=wt("flatwhite-home");nodes={};lightTiles=[];navs=[];coffee;tesla;vacuumCard;printerCard;networkCard;tvCards=[];energyCard;dishCard;selectedMedia="";mediaSelect;pending=new Set;mediaNodes={};glanceNodes=[];swatches=[];lighting;weatherCard;roomRows=[];speakerButtons=[];actSig="";armedAll=0;shownRoom="";pillFrom;litBefore=new Map;clock;revision="";schoolCard;sceneNodes=[];readingNodes=[];attSig="";wokeAt=0;lastTouch=Date.now();setConfig(t){It(t.photos),this.config={...t},this.selectedMedia=t.media?.[0]?.entity||"",this.revision="",this.build(),this.update()}set hass(t){this.data=t,this.build(),this.update()}connectedCallback(){if(this.build(),this.update(),!this.clock)this.clock=setInterval(()=>{this.update(),this.lighting?.rest()},15000)}disconnectedCallback(){if(this.clock)clearInterval(this.clock);this.clock=void 0,this.lighting?.destroy(),this.lighting=void 0}getCardSize(){return 16}getGridOptions(){return{columns:36,rows:14}}wall(){let t=this.config.wall;if(!t)return!1;let e=new URLSearchParams(location.search);if(e.has("wall"))return e.get("wall")!=="0";let n=this.data?.user?.name;return!!n&&(t.users||[]).includes(n)||/\bSilk\//.test(navigator.userAgent)}lite(){let t=new URLSearchParams(location.search);if(t.has("lite"))return t.get("lite")!=="0";let e=this.config.wall?.lite??"auto";if(e!=="auto")return!!e;let n=navigator.userAgent,r=/OS (\d+)_\d+(_\d+)? like Mac OS X/.exec(n);return/\bSilk\//.test(n)||!!r&&Number(r[1])<16}calm(){return this.lite()||matchMedia("(prefers-reduced-motion: reduce)").matches}nightNow(){let t=this.config.wall?.night;if(!this.wall()||t===!1)return!1;let e=(d)=>{let l=/^(\d{1,2}):(\d{2})/.exec(d);return l?Number(l[1])*60+Number(l[2]):NaN},n=e(t?.start||"21:30"),r=e(t?.end||"06:00"),a=new Date,s=a.getHours()*60+a.getMinutes();return(n<=r?s>=n&&s<r:s>=n||s<r)&&Date.now()-this.wokeAt>180000}go(t){history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}dark(){return this.prefs.appearance==="dark"||this.prefs.appearance!=="light"&&(this.data?.themes?.darkMode??matchMedia("(prefers-color-scheme:dark)").matches)}pillState;springPill(t,e,n,r){let a=this.pillState,s=(b,m,y=1)=>{t.style.left=b+"px",t.style.width=Math.max(8,m-b)+"px",t.style.transform=y===1?"":`scaleY(${y})`};if(a?.raf)cancelAnimationFrame(a.raf);if(!a||r||Math.abs(a.l-e)<0.5&&Math.abs(a.r-n)<0.5&&!a.vl&&!a.vr){this.pillState={l:e,r:n,vl:0,vr:0},s(e,n);return}s(a.l,a.r);let c=(b,m)=>({k:(2*Math.PI/b)**2,c:4*Math.PI*m/b}),d=c(0.3,0.8),l=c(0.46,0.9),o=e>a.l,p=o?l:d,h=o?d:l,g=performance.now(),u=(b)=>{let m=Math.min(0.25,(b-g)/1000);g=b;while(m>0){let f=Math.min(0.004166666666666667,m);m-=f,a.vl+=(-p.k*(a.l-e)-p.c*a.vl)*f,a.l+=a.vl*f,a.vr+=(-h.k*(a.r-n)-h.c*a.vr)*f,a.r+=a.vr*f}let y=Math.abs(a.vl+a.vr)/2;if(Math.abs(a.l-e)<0.3&&Math.abs(a.r-n)<0.3&&Math.abs(a.vl)<6&&Math.abs(a.vr)<6){a.l=e,a.r=n,a.vl=a.vr=0,a.raf=void 0,s(e,n);return}s(a.l,a.r,1-Math.min(0.12,y/8000)),a.raf=requestAnimationFrame(u)};a.raf=requestAnimationFrame(u)}lenses=[];build(){let t=JSON.stringify(this.config)+this.room;if(this.revision===t)return;this.revision=t;{let k=this.root.querySelector(".dock-pill");if(k)this.pillFrom={left:k.offsetLeft,width:k.offsetWidth}}this.lighting?.destroy();for(let k of this.lenses)k();this.lenses=[],this.root.replaceChildren(),this.nodes={},this.lightTiles=[],this.navs=[],this.mediaNodes={},this.glanceNodes=[],this.swatches=[];let e=i("style");e.textContent=ae+I,this.root.append(e);let n=i("div","home");this.nodes.page=n,this.root.append(n),n.addEventListener("touchstart",()=>{},{passive:!0}),n.addEventListener("input",(k)=>Q(k.composedPath()[0]));let r=i("div","backdrop"),a=i("div","bd-sky-layer");this.nodes.sky=a;let s=i("div","backdrop-view");s.append(a,i("div","bd-stone-layer"),i("div","bd-coffee-layer"),i("div","scrim")),r.append(s),n.append(r);let c=i("aside","rail");c.setAttribute("aria-label","Appearance");let d=V("Change appearance","mdi:theme-light-dark",()=>{let k=this.prefs.appearance==="dark"?"light":this.dark()?"light":"dark",L=()=>{this.prefs.appearance=k,st("flatwhite-home",this.prefs),this.update()},E=document;if(E.startViewTransition&&!this.calm())E.startViewTransition(L);else L()},"theme-button");this.nodes.theme=d,c.append(d,i("span","rail-divider"));for(let[k,L]of Ft){let E=i("button",`swatch swatch-${k}`);E.type="button",E.title=L,E.setAttribute("aria-label",`Backdrop: ${L}`),E.addEventListener("click",()=>{this.prefs.backdrop=k,st("flatwhite-home",this.prefs),this.update()}),this.swatches.push({id:k,button:E}),c.append(E)}n.append(c);let l=i("main");n.append(l);let o=i("header","page-header"),p=i("div");this.nodes.date=i("div","date"),this.nodes.greeting=i("h1"),this.nodes.summary=i("div","summary"),p.append(this.nodes.date,this.nodes.greeting,this.nodes.summary);let h=i("div","header-right");this.nodes.clock=i("div","clock"),this.nodes.clock.setAttribute("aria-hidden","true"),this.nodes.weather=i("button","weather-compact"),this.nodes.weather.setAttribute("aria-label","Open weather"),this.nodes.weather.addEventListener("click",()=>D(this,this.config.weather||"")),h.append(this.nodes.clock,this.nodes.weather),o.append(p,h),l.append(o),this.nodes.connection=i("span"),this.nodes.attention=i("section","attention"),this.nodes.attention.setAttribute("aria-label","Needs attention"),this.nodes.attention.hidden=!0,this.attSig="",l.append(this.nodes.attention),this.nodes.activities=i("section","activities"),this.nodes.activities.setAttribute("aria-label","Happening now"),this.actSig="",l.append(this.nodes.activities);let g=i("div","bento");l.append(g);let u=this.room==="home";if(this.weatherCard=void 0,u&&this.config.weather?.startsWith("weather.")){if(this.weatherCard=new ft,this.weatherCard.setConfig({entity:this.config.weather}),this.data)this.weatherCard.hass=this.data;g.append(this.weatherCard)}if(this.nodes.weather.hidden=!!this.weatherCard,this.schoolCard=void 0,this.config.school?.today&&(u||this.room===this.place("school"))){if(this.schoolCard=new ct,this.schoolCard.setConfig(this.config.school),this.data)this.schoolCard.hass=this.data;g.append(this.schoolCard)}if(this.roomRows=[],u&&(this.config.rooms||[]).length)g.append(this.buildRooms());let b=!!this.config.coffee?.entity&&(u||this.room===this.place("coffee")),m=(this.config.media||[]).some((k)=>u||k.room===this.room);if(b){if(this.coffee=new dt,this.coffee.setConfig({...this.config.coffee,style:"glass"}),this.data)this.coffee.hass=this.data;g.append(this.coffee)}else this.coffee=void 0;if(this.energyCard=void 0,this.config.energy&&(u||this.room===this.place("energy"))){if(this.energyCard=new bt,this.energyCard.setConfig(this.config.energy),this.data)this.energyCard.hass=this.data;g.append(this.energyCard)}if(m)this.selectedMedia=(this.config.media||[]).find((k)=>k.entity===this.selectedMedia&&(u||k.room===this.room))?.entity||(this.config.media||[]).find((k)=>u||k.room===this.room)?.entity||"",g.append(this.buildMedia());if(this.sceneNodes=[],this.readingNodes=[],!u){let k=this.buildScenes();if(k)g.append(k)}let y=(this.config.lights||[]).filter((k)=>u||k.room===this.room);if(y.length){let k=i("section","lights-section"),L=i("div","section-heading");L.append(i("h2","",u?"Lights":"Room lights")),this.nodes.lightCount=i("span"),L.append(this.nodes.lightCount),k.append(L);let E=i("div","lights-grid");{let H=Math.ceil(y.length/6);E.style.setProperty("--cols",String(Math.ceil(y.length/H)))}for(let H of y){let S=i("article","light-tile"),P=i("div","tile-top"),U=V(`Turn ${H.name} on`,H.icon||"mdi:lightbulb-outline",()=>void this.toggleLight(H),"power-toggle"),z=i("div","device-state");P.append(U,z);let B=i("button","device-name",H.name);B.addEventListener("click",()=>D(this,H.entity));let A=H.door?i("span","door-chip"):void 0;if(S.append(P,B),A)S.append(A);let N,F;if(H.entity.startsWith("light.")){let Y=i("div","brightness");N=i("input"),N.type="range",N.min="1",N.max="100",N.step="1",N.setAttribute("aria-label",`${H.name} brightness`),N.addEventListener("input",()=>{if(z.textContent=N.value+"%",F)F.textContent=N.value+"%";this.dim(H.entity,Number(N.value))}),N.addEventListener("change",()=>this.dim(H.entity,Number(N.value),!0)),F=i("span","level"),Y.append(N,F),S.append(Y)}else S.append(i("div","plug-caption","Smart plug"));E.append(S),this.lightTiles.push({element:S,config:H,state:z,toggle:U,range:N,level:F,door:A})}k.append(E),g.append(k)}this.tesla=void 0,this.vacuumCard=void 0,this.printerCard=void 0,this.networkCard=void 0,this.tvCards=[],this.dishCard=void 0;{let k=this.tvList(),L=u?k.slice(0,1):k.filter((E)=>E.room===this.room);for(let E of L){let H=new ht;if(H.setConfig({entity:E.entity,name:E.name||"TV",daily:this.config.daily,screen:E.screen||this.config.tv_screen,photo:E.photo}),this.data)H.hass=this.data;g.append(H),this.tvCards.push(H)}}let f=this.dishPrefix();if((u||this.room===this.place("dishwasher"))&&f){if(this.dishCard=new gt,this.dishCard.setConfig({prefix:f,name:"Dishwasher"}),this.data)this.dishCard.hass=this.data;g.append(this.dishCard)}if((u||this.room===this.place("tesla"))&&this.config.tesla?.prefix){if(this.tesla=new lt,this.tesla.setConfig(this.config.tesla),this.data)this.tesla.hass=this.data;g.append(this.tesla)}if((u||this.room===this.place("vacuum"))&&this.config.vacuum?.startsWith("vacuum.")){if(this.vacuumCard=new pt,this.vacuumCard.setConfig({entity:this.config.vacuum,name:this.config.vacuum_name||"Robot vacuum",floors:this.config.vacuum_floors,routines:this.config.vacuum_routines}),this.data)this.vacuumCard.hass=this.data;g.append(this.vacuumCard)}{let k=this.config.printer?.prefix;if((u||this.room===this.place("printer"))&&k){if(this.printerCard=new ut,this.printerCard.setConfig({prefix:k,name:this.config.printer?.name}),this.data)this.printerCard.hass=this.data;g.append(this.printerCard)}if(this.config.network&&(u||this.room===this.place("network"))){if(this.networkCard=new mt,this.networkCard.setConfig(this.config.network),this.data)this.networkCard.hass=this.data;g.append(this.networkCard)}}let x=i("section","glances");if((u||this.room===this.place("dishwasher"))&&this.config.dishwasher&&!this.dishPrefix())this.glance(x,"Dishwasher","mdi:dishwasher",this.config.dishwasher,"dishwasher");if((u||this.room===this.place("vacuum"))&&this.config.vacuum&&!this.config.vacuum.startsWith("vacuum."))this.glance(x,"Robot vacuum","mdi:robot-vacuum",this.config.vacuum,"vacuum");if((u||this.room===this.place("tesla"))&&this.config.car_battery&&!this.config.tesla?.prefix)this.glance(x,"Tesla","mdi:car-electric-outline",this.config.car_battery,"car");if(x.childElementCount)g.append(x);if(!g.childElementCount){let k=i("div","empty-room");k.append(_("mdi:home-outline"),i("h2","","Nothing to control here yet"),i("p","","Devices assigned to this room will appear as we add them.")),g.append(k)}g.classList.toggle("room-page",!u);let v=i("div","service-error");v.hidden=!0,v.setAttribute("role","alert"),this.nodes.error=v,l.append(v);let w=i("nav","dock");w.setAttribute("aria-label","Rooms");let C=[{id:"home",name:"Overview",icon:""},...this.config.rooms||[]];for(let k of C){let L=i("button","nav-item");L.type="button",L.append(i("span","nav-name",k.name));let E=i("span","room-count");E.setAttribute("aria-label","lights on"),L.append(E),L.classList.toggle("active",this.room===k.id),L.setAttribute("aria-current",this.room===k.id?"page":"false"),L.addEventListener("click",()=>{this.room=k.id,this.build(),this.update(),this.navs.find((H)=>H.id===k.id)?.button.focus()}),this.navs.push({button:L,id:k.id,count:E}),w.append(L)}let M=i("span","dock-pill");M.setAttribute("aria-hidden","true"),w.prepend(M),l.append(w);let T=i("button","night");T.type="button",T.hidden=!0,T.setAttribute("aria-label","Wake the screen"),this.nodes.nightTime=i("div","night-time"),this.nodes.nightDate=i("div","night-date"),this.nodes.nightNote=i("div","night-note"),T.append(this.nodes.nightTime,this.nodes.nightDate,this.nodes.nightNote),T.addEventListener("click",()=>{this.wokeAt=Date.now(),this.update()}),this.nodes.night=T,n.append(T),n.addEventListener("pointerdown",()=>{this.lastTouch=Date.now()},{capture:!0}),this.finishBuild(n,g,w,M)}finishBuild(t,e,n,r){let a=[...t.querySelectorAll(".rail,.dock,.weather-compact,.light-tile,.glance,.media-card,.rooms-card,.scenes-card"),...e.querySelectorAll(":scope>flatwhite-weather-card,:scope>flatwhite-school-card,:scope>flatwhite-coffee-card,:scope>flatwhite-energy-card,:scope>flatwhite-tv-card,:scope>flatwhite-dishwasher-card,:scope>flatwhite-tesla-card,:scope>flatwhite-vacuum-card,:scope>flatwhite-printer-card,:scope>flatwhite-network-card")];for(let l of a)if(!l.matches(".rail,.dock"))l.classList.add("tiltable");if(t.addEventListener("pointerdown",(l)=>{let o=l.composedPath().find((h)=>h instanceof HTMLElement&&h.classList?.contains("tiltable"));if(!o)return;o.classList.add("pressed");let p=()=>{o.classList.remove("pressed"),removeEventListener("pointerup",p),removeEventListener("pointercancel",p)};addEventListener("pointerup",p),addEventListener("pointercancel",p)}),this.lite())this.lighting=void 0;else this.lighting=new Rt(t),this.lighting.setPanels(a);let s=this.calm(),c=this.pillFrom,d=this.shownRoom!==this.room;this.shownRoom=this.room,requestAnimationFrame(()=>{let l=n.querySelector(".nav-item.active");if(!l)return;let o=()=>{l.scrollIntoView({block:"nearest",inline:"center"}),this.springPill(r,l.offsetLeft,l.offsetLeft+l.offsetWidth,s)};if(l.offsetWidth)o();else{let h=new ResizeObserver(()=>{if(l.offsetWidth&&l.isConnected)h.disconnect(),o()});h.observe(l)}let p=t.querySelector(".rail");if(!this.lite()){if(this.lenses.push(Et(n,this.root,{bezel:11,scale:44,blur:22})),p)this.lenses.push(Et(p,this.root,{bezel:12,scale:44,blur:18}))}if(d&&!s)[...t.querySelector(".page-header").children,...e.children].forEach((g,u)=>g.animate([{opacity:0,transform:"translate3d(0,22px,0) scale(.965)",filter:"blur(10px)"},{opacity:1,transform:"none",filter:"blur(0)"}],{duration:760,delay:Math.min(u,9)*55,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"}))})}activities(){let t=[],e=(d)=>d?this.entity(d)?.state:void 0,n=(this.config.lights||[]).filter((d)=>e(d.entity)==="on");if(n.length){let d=Date.now()-this.armedAll<4000;t.push({key:"lights",tone:"amber",icon:"mdi:lightbulb-on",title:`${n.length} ${n.length===1?"light":"lights"} on`,detail:d?"Tap again to turn all off":n.map((l)=>l.name).slice(0,2).join(", ")+(n.length>2?` +${n.length-2}`:""),control:{glyph:d?"mdi:check":"mdi:power",label:d?"Confirm: turn all lights off":"Turn all lights off",run:()=>{if(Date.now()-this.armedAll>4000){this.armedAll=Date.now(),this.actSig="",this.update(),setTimeout(()=>{this.actSig="",this.update()},4100);return}this.armedAll=0;for(let l of n)this.run(l.entity,()=>this.data.callService(l.entity.split(".")[0],"turn_off",{entity_id:l.entity}))}}})}for(let d of this.config.media||[]){let l=this.entity(d.entity);if(l?.state!=="playing"||/tv/i.test(d.entity))continue;t.push({key:"media-"+d.entity,tone:"media",image:l.attributes.entity_picture,icon:"mdi:music",title:l.attributes.media_title||"Playing",detail:[l.attributes.media_artist,d.name].filter(Boolean).join(" · "),target:".media-card",control:{glyph:"mdi:pause",label:`Pause ${d.name}`,run:()=>void this.run(d.entity,()=>this.data.callService("media_player","media_pause",{entity_id:d.entity}))}});break}for(let d of this.tvList()){let l=this.entity(d.entity);if(l&&!["off","unavailable","unknown","standby"].includes(l.state))t.push({key:"tv-"+d.entity,tone:"indigo",icon:"mdi:television",title:`${d.name||"TV"} on`,detail:l.attributes.media_title||l.attributes.source||"",target:"flatwhite-tv-card"})}{let d=this.config.energy;if(d){let o=((g)=>{let u=g?this.entity(g):void 0,b=Number.parseFloat(u?.state??"");if(!u||!Number.isFinite(b))return;return String(u.attributes.unit_of_measurement||"W").toLowerCase()==="kw"?b:b/1000})(d.battery_power);if(o!==void 0&&d.battery_invert)o=-o;let p=Number.parseFloat(e(d.battery_soc)??"");if(o!==void 0&&Math.abs(o)>0.2)t.push({key:"battery",tone:o<0?"green":"blue",icon:o<0?"mdi:battery-charging":"mdi:home-battery-outline",title:`Battery ${o<0?"charging":"powering the house"}`,detail:[Number.isFinite(p)?`${Math.round(p)}%`:"",`${Math.abs(o).toFixed(1)} kW`].filter(Boolean).join(" · "),target:"flatwhite-energy-card"});let h=e(d.status);if(h==="expensive"||h==="peak")t.push({key:"price",tone:"red",icon:"mdi:currency-usd",title:"Peak power",detail:"Hold off on big loads",target:"flatwhite-energy-card"});else if(h==="free")t.push({key:"price",tone:"green",icon:"mdi:currency-usd-off",title:"Free power",detail:"Good time for big loads",target:"flatwhite-energy-card"})}}let r=this.dishPrefix();if(r){let d=e(`sensor.${r}_operation_state`),l=new Date(e(`sensor.${r}_program_finish_time`)||""),o=Number(e(`sensor.${r}_program_progress`));if(d==="run"||d==="pause"||d==="delayedstart"){let p=Number.isNaN(l.getTime())?NaN:Math.max(0,Math.round((l.getTime()-Date.now())/60000));t.push({key:"dish",tone:"blue",icon:"mdi:dishwasher",title:d==="pause"?"Dishwasher paused":d==="delayedstart"?"Dishwasher starts later":Number.isNaN(p)?"Dishwasher running":`${p>=60?`${Math.floor(p/60)}h ${p%60}m`:`${p} min`} left`,detail:["Dishwasher",Number.isFinite(o)?`${Math.round(o)}%`:""].filter(Boolean).join(" · "),target:"flatwhite-dishwasher-card"})}else if(d==="finished")t.push({key:"dish",tone:"blue",icon:"mdi:dishwasher",title:"Dishwasher finished",detail:"Ready to unload",target:"flatwhite-dishwasher-card"})}for(let d of this.config.lights||[])if(d.door&&e(d.door)==="on"){let l=(this.config.rooms||[]).find((o)=>o.id===d.room)?.name||d.name;t.push({key:`door-${d.door}`,tone:"amber",icon:"mdi:door-open",title:`${l} door open`,detail:d.name,target:".light-tile"})}{let d=this.config.printer?.prefix,l=d?e(`sensor.${d}_print_status`):void 0;if(d&&(l==="running"||l==="pause"||l==="prepare")){let o=Number(e(`sensor.${d}_print_progress`)),p=Number(e(`sensor.${d}_remaining_time`)),h=Number.isFinite(p)?Math.round(p*60):NaN;t.push({key:"print",tone:"teal",icon:"mdi:printer-3d-nozzle",title:l==="pause"?"Print paused":l==="prepare"?"Print starting":Number.isFinite(h)&&h>0?`${h>=60?`${Math.floor(h/60)}h ${h%60}m`:`${h} min`} left`:"Printing",detail:["3D printer",Number.isFinite(o)?`${Math.round(o)}%`:""].filter(Boolean).join(" · "),target:"flatwhite-printer-card"})}}let a=this.entity(this.config.vacuum);if(a&&["cleaning","returning","paused","error"].includes(a.state)){let d=this.config.vacuum.split(".")[1],l=e(`sensor.${d}_current_room`);t.push({key:"vac",tone:a.state==="error"?"red":"teal",icon:"mdi:robot-vacuum",title:a.state==="cleaning"?"Vacuum cleaning":a.state==="returning"?"Vacuum heading home":a.state==="paused"?"Vacuum paused":"Vacuum needs help",detail:Z(l)?l:"Robot vacuum",target:"flatwhite-vacuum-card"})}if(this.entity(this.config.coffee?.entity)?.state==="on")t.push({key:"coffee",tone:"crema",icon:"mdi:coffee",title:"Linea Micra on",detail:"Coffee machine",target:"flatwhite-coffee-card"});let c=this.config.tesla?.prefix;if(c){let d=(e(`sensor.${c}_charging`)||"").toLowerCase(),l=Number(e(`sensor.${c}_battery_level`));if(d==="charging"||d==="starting")t.push({key:"tesla",tone:"green",icon:"mdi:ev-station",title:`Charging${Number.isFinite(l)?` · ${Math.round(l)}%`:""}`,detail:this.config.tesla?.name||"Tesla",target:"flatwhite-tesla-card"});else if(Number.isFinite(l)&&l<=20)t.push({key:"tesla",tone:"red",icon:"mdi:battery-alert-variant-outline",title:`Battery ${Math.round(l)}%`,detail:this.config.tesla?.name||"Tesla",target:"flatwhite-tesla-card"})}return t}attention(){let t=[];if(!this.data)return t;let e=this.data.states,n=this.config.attention||{},r=this.config.vacuum;if(r?.startsWith("vacuum.")){let s=r.split(".")[1];for(let c of zt(e,s,this.config.vacuum_name||"the vacuum"))t.push({key:"vac-"+c.key,tone:c.tone,glyph:c.glyph,text:c.text.charAt(0).toUpperCase()+c.text.slice(1),go:()=>{let d=this.root.querySelector("flatwhite-vacuum-card");if(d)d.scrollIntoView({behavior:"smooth",block:"center"});else D(this,c.entity)}})}let a=this.config.energy;if(a?.battery_soc){let s=Number.parseFloat(e[a.battery_soc]?.state??""),c=a.battery_reserve??0;if(Number.isFinite(s)&&c>0&&s<=c+1)t.push({key:"home-batt",tone:"amber",glyph:"mdi:home-battery-outline",text:`Home battery at reserve · ${Math.round(s)}%`,detail:"Running on the grid",go:()=>D(this,a.battery_soc)})}for(let s of n.offline||[]){let c=e[s.entity]?.state;if(!c||c==="unavailable")t.push({key:"off-"+s.entity,tone:"red",glyph:"mdi:lan-disconnect",text:`${s.name} is offline`,go:()=>D(this,s.entity)})}if(n.batteries!==!1){let s=typeof n.batteries==="number"?n.batteries:15,c=new RegExp(n.ignore||"iphone|ipad|phone|watch|macbook|_soc|minsoc|foxess","i"),d=r?.split(".")[1]||"#",l=Object.values(e).filter((o)=>o.entity_id.startsWith("sensor.")&&o.attributes.device_class==="battery"&&o.attributes.unit_of_measurement==="%"&&!c.test(o.entity_id)&&!o.entity_id.includes(d)&&o.entity_id!==a?.battery_soc&&Number.isFinite(Number.parseFloat(o.state))&&Number.parseFloat(o.state)<=s);if(l.length){let o=(p)=>String(p.attributes.friendly_name||p.entity_id).replace(/\s*battery$/i,"");t.push({key:"batts",tone:"amber",glyph:"mdi:battery-low",text:l.length===1?`${o(l[0])} battery ${Math.round(Number(l[0].state))}%`:`${l.length} batteries low`,detail:l.length>1?l.map(o).slice(0,3).join(", "):void 0,go:()=>D(this,l[0].entity_id)})}}if(n.updates!==!1&&this.data.user?.is_admin){let s=Object.values(e).filter((c)=>c.entity_id.startsWith("update.")&&c.state==="on");if(s.length)t.push({key:"updates",tone:"blue",glyph:"mdi:package-up",text:`${s.length} ${s.length===1?"update":"updates"} ready`,detail:s.map((c)=>String(c.attributes.title||c.attributes.friendly_name||"").replace(/\s*(firmware|update)$/i,"")).filter(Boolean).slice(0,2).join(", "),go:()=>this.go("/config/updates")})}return t}renderAttention(){let t=this.nodes.attention;if(!t)return;let e=this.room==="home"?this.attention():[],n=JSON.stringify(e.map((a)=>[a.key,a.text,a.detail,a.tone]));if(n===this.attSig)return;if(this.attSig=n,t.hidden=!e.length,!e.length){t.replaceChildren();return}let r=i("span","attention-label");r.append(_("mdi:bell-badge-outline"),i("span","","Needs attention")),t.replaceChildren(r,...e.map((a)=>{let s=i("button",`attention-chip tone-${a.tone}`);s.type="button";let c=i("span","att-icon");c.append(_(a.glyph));let d=i("span","att-text");if(d.append(i("span","att-title",a.text)),a.detail)d.append(i("span","att-detail",a.detail));if(s.append(c,d),a.go)s.addEventListener("click",a.go);return s}))}buildScenes(){let t=(this.config.actions||[]).filter((r)=>r.room===this.room),e=(this.config.readings||[]).filter((r)=>r.room===this.room);if(!t.length&&!e.length)return;let n=i("article","scenes-card");if(t.length){let r=i("div","scenes-head");r.append(i("h2","","Scenes")),n.append(r);let a=i("div","scenes");for(let s of t){let c=i("button","scene");c.type="button";let d=i("span","scene-icon");d.append(_(s.icon||"mdi:play-circle-outline"));let l=i("span","scene-text"),o=i("span","scene-detail",s.detail||"");l.append(i("span","scene-name",s.name),o),c.append(d,l),c.addEventListener("click",()=>void this.runScene(s)),a.append(c),this.sceneNodes.push({cfg:s,button:c,detail:o})}n.append(a)}if(e.length){let r=i("div","readings");for(let a of e){let s=i("button","reading");s.type="button",s.addEventListener("click",()=>D(this,a.entity));let c=i("span","reading-icon"),d=this.data?.states[a.entity];c.append(_(a.icon||(d?.attributes.device_class==="temperature"?"mdi:thermometer":d?.attributes.device_class==="humidity"?"mdi:water-percent":d?.attributes.device_class==="illuminance"?"mdi:brightness-6":d?.attributes.device_class==="battery"?"mdi:battery-outline":d?.attributes.device_class==="motion"||d?.attributes.device_class==="occupancy"?"mdi:motion-sensor":"mdi:gauge")));let l=i("span","reading-value"),o=i("span","reading-text");o.append(l,i("span","reading-name",a.name||String(d?.attributes.friendly_name||a.entity))),s.append(c,o),r.append(s),this.readingNodes.push({cfg:a,value:l})}n.append(r)}return n}async runScene(t){let e=t.entity.split(".")[0],[n,r]=(t.service||(e==="script"?"script.turn_on":e==="scene"?"scene.turn_on":e==="automation"?"automation.trigger":"homeassistant.toggle")).split("."),a=this.sceneNodes.find((s)=>s.cfg===t);a?.button.classList.add("running"),await this.run("scene-"+t.entity,()=>this.data.callService(n,r,{entity_id:t.entity,...t.data||{}})),setTimeout(()=>{a?.button.classList.remove("running")},1200)}renderScenes(){for(let t of this.sceneNodes){let e=t.cfg.state||(t.cfg.entity.startsWith("script.")?t.cfg.entity:""),n=e?this.entity(e)?.state:void 0,r=n==="on"||n==="playing";t.button.classList.toggle("on",r),t.button.disabled=!R(this.data)||this.pending.has("scene-"+t.cfg.entity),t.detail.textContent=t.cfg.state?r?"On":"Off":r?"Running":t.cfg.detail||""}for(let t of this.readingNodes){let e=this.entity(t.cfg.entity),n=e?.state,r=e?.attributes.unit_of_measurement||"",a=e?.attributes.device_class,s="—";if(Z(n))if(t.cfg.entity.startsWith("binary_sensor."))s=a==="motion"||a==="occupancy"||a==="presence"?n==="on"?"Someone in":"Clear":a==="door"||a==="window"||a==="opening"?n==="on"?"Open":"Closed":n==="on"?"On":"Off";else if(xt(n)){let c=Number(n);s=`${a==="temperature"?c.toFixed(1):Math.round(c)}${r==="%"?"%":r?` ${r}`.replace(" °","°"):""}`}else s=q(n);t.value.textContent=s}}renderWall(){let t=this.nodes.page,e=this.wall(),n=this.lite();t.classList.toggle("wall",e),t.classList.toggle("lite",n),this.toggleAttribute("lite",n);for(let s of[this.coffee,this.tesla,this.vacuumCard,this.printerCard,this.networkCard,...this.tvCards,this.energyCard,this.dishCard,this.weatherCard,this.schoolCard])s?.toggleAttribute("lite",n);let r=this.nodes.night,a=this.nightNow();if(r.hidden=!a,t.classList.toggle("night-on",a),a){let s=new Date,c=this.data?.locale?.language||navigator.language;this.nodes.nightTime.textContent=new Intl.DateTimeFormat(c,{hour:"numeric",minute:"2-digit"}).format(s).replace(/\s?[ap]\.?m\.?$/i,""),this.nodes.nightDate.textContent=new Intl.DateTimeFormat(c,{weekday:"long",day:"numeric",month:"long"}).format(s);let d=this.entity(this.config.weather),l=xt(d?.attributes.temperature)?`${Math.round(Number(d.attributes.temperature))}°`:"",o=this.config.school&&this.entity(this.config.school.tomorrow)?.state==="on"&&s.getHours()>=12?"School tomorrow":"";this.nodes.nightNote.textContent=[l,o].filter(Boolean).join(" · ")}if(e&&this.room!=="home"&&Date.now()-this.lastTouch>(this.config.wall?.home_after??120)*1000)this.room="home",this.build(),this.update()}renderActivities(){let t=this.nodes.activities;if(!t)return;let e=this.room==="home"?this.activities():[],n=JSON.stringify(e.map((a)=>[a.key,a.title,a.detail,a.image,a.control?.glyph]));if(n===this.actSig)return;this.actSig=n;let r=new Set([...t.children].map((a)=>a.dataset.key));t.replaceChildren(...e.map((a)=>{let s=i("div",`activity tone-${a.tone}`);s.dataset.key=a.key;let c=i("button","activity-main");c.type="button";let d=i("span","activity-icon");if(a.image){let o=i("img");o.alt="",o.src=a.image,d.append(o),d.classList.add("art")}else d.append(_(a.icon||"mdi:circle"));let l=i("span","activity-text");if(l.append(i("span","activity-title",a.title),i("span","activity-detail",a.detail)),c.append(d,l),c.addEventListener("click",()=>{if(a.target)this.root.querySelector(a.target)?.scrollIntoView({behavior:"smooth",block:"center"})}),s.append(c),a.control){let o=V(a.control.label,a.control.glyph,a.control.run,"activity-control");s.append(o)}if(!r.has(a.key)&&r.size+e.length>0&&!this.calm())s.animate([{opacity:0,transform:"scale(.82)",filter:"blur(6px)"},{opacity:1,transform:"none",filter:"blur(0)"}],{duration:520,easing:"cubic-bezier(.3,1.35,.5,1)"});return s})),t.hidden=!e.length}buildRooms(){let t=i("article","rooms-card"),e=i("div","rooms-head");e.append(i("h2","","Rooms")),this.nodes.roomsSummary=i("span","rooms-summary"),e.append(this.nodes.roomsSummary),t.append(e);let n=i("div","rooms-list");return(this.config.rooms||[]).forEach((r,a)=>{let s=i("div","room-row");s.style.setProperty("--room",de[a%de.length]);let c=i("button","room-open");c.type="button",c.setAttribute("aria-label",`Open ${r.name}`);let d=i("span","room-icon");d.append(_(r.icon));let l=i("span","room-text"),o=i("span","room-detail");l.append(i("span","room-name",r.name),o),c.append(d,l),c.addEventListener("click",()=>{this.room=r.id,this.build(),this.update(),window.scrollTo({top:0,behavior:"smooth"})});let p=i("span","room-lights"),h=V(`Switch ${r.name} lights`,"mdi:lightbulb-group-outline",()=>void this.toggleRoom(r.id),"room-toggle");s.append(c,p,h),n.append(s),this.roomRows.push({id:r.id,row:s,detail:o,count:p,toggle:h})}),t.append(n),t}roomActivity(t){let e=[],n=(r)=>r?this.entity(r)?.state:void 0;for(let r of this.config.media||[]){if(r.room!==t)continue;let a=n(r.entity);if(a==="playing")e.push(`${r.name.replace(/^Living room /,"")} playing`);else if(/tv/i.test(r.entity)&&a&&!["off","unavailable","unknown","standby"].includes(a))e.push("TV on")}if(this.config.tvs)for(let r of this.config.tvs){if(r.room!==t)continue;let a=n(r.entity);if(a&&!["off","unavailable","unknown","standby"].includes(a))e.push(`${r.name||"TV"} on`)}for(let r of this.config.lights||[])if(r.room===t&&r.door&&n(r.door)==="on")e.push("Door open");if(t===this.place("coffee")||t===this.place("dishwasher")){if(t===this.place("coffee")&&n(this.config.coffee?.entity)==="on")e.push("Coffee on");let r=t===this.place("dishwasher")?this.dishPrefix():void 0,a=r?n(`sensor.${r}_operation_state`):void 0;if(a==="run")e.push("Dishwasher running");else if(a==="finished")e.push("Dishwasher finished")}{let r=this.config.printer?.prefix;if(r&&t===this.place("printer")){let a=n(`sensor.${r}_print_status`),s=Number(n(`sensor.${r}_print_progress`));if(a==="running")e.push(Number.isFinite(s)?`Printing ${Math.round(s)}%`:"Printing");else if(a==="pause")e.push("Print paused")}}if(t===this.place("vacuum")){let r=n(this.config.vacuum);if(r&&["cleaning","returning","paused","error"].includes(r))e.push(r==="cleaning"?"Vacuum cleaning":r==="returning"?"Vacuum heading home":r==="paused"?"Vacuum paused":"Vacuum needs help")}if(t===this.place("tesla")&&this.config.tesla?.prefix){let r=(n(`sensor.${this.config.tesla.prefix}_charging`)||"").toLowerCase();if(r==="charging"||r==="starting")e.push(`${this.config.tesla.name||"Car"} charging`)}return e}async toggleRoom(t){let e=(this.config.lights||[]).filter((a)=>a.room===t&&Z(this.entity(a.entity)?.state));if(!e.length||!R(this.data))return;let n=e.some((a)=>this.entity(a.entity)?.state==="on"),r=e.filter((a)=>this.entity(a.entity)?.state==="on"===n);this.nodes.error.hidden=!0;for(let a of r)this.intend(a.entity,n?"off":"on");this.update(),await Promise.all(r.map((a)=>this.send(a.entity,n?"turn_off":"turn_on")))}renderRooms(){if(!this.roomRows.length)return;let t=0;for(let e of this.roomRows){let n=(this.config.lights||[]).filter((c)=>c.room===e.id),r=n.filter((c)=>this.entity(c.entity)?.state==="on"),a=this.roomActivity(e.id);if(r.length||a.length)t++;e.row.classList.toggle("lit",r.length>0),e.row.classList.toggle("busy",a.length>0),e.count.textContent=r.length?String(r.length):"",e.count.setAttribute("aria-label",`${r.length} of ${n.length} lights on`),e.count.hidden=!r.length;let s=[...a];if(r.length)s.unshift(r.length===n.length&&n.length>1?"All lights on":`${r.length} ${r.length===1?"light":"lights"} on`);e.detail.textContent=s.join(" · ")||(n.length?`${n.length} ${n.length===1?"light":"lights"}, all off`:"Quiet"),e.toggle.hidden=!n.length,e.toggle.classList.toggle("on",r.length>0),e.toggle.setAttribute("aria-pressed",String(r.length>0)),e.toggle.setAttribute("aria-label",r.length?`Turn off ${n.length===1?"the light":"all lights"} in ${e.id.replace(/_/g," ")}`:`Turn on ${n.length===1?"the light":"all lights"} in ${e.id.replace(/_/g," ")}`),e.toggle.title=e.toggle.getAttribute("aria-label"),e.toggle.disabled=!R(this.data)}if(this.nodes.roomsSummary)this.nodes.roomsSummary.textContent=t?`${t} active`:"All quiet"}buildMedia(){let t=i("article","media-card"),e=i("div","media-head");e.append(i("h2","","Listening")),t.append(e);let n=i("div","speakers");n.setAttribute("role","radiogroup"),n.setAttribute("aria-label","Speaker"),this.speakerButtons=[];for(let u of this.config.media||[]){if(this.room!=="home"&&u.room!==this.room)continue;let b=i("button","speaker");b.type="button",b.setAttribute("role","radio");let m=i("img","speaker-photo");m.alt="";let y=Ke(u),f=i("span","speaker-glyph");f.append(_(y.glyph)),W(m,j(y.file),f),b.append(m,f,i("span","speaker-name",u.name.replace(/^Living room /,""))),b.addEventListener("click",()=>{this.selectedMedia=u.entity,this.update()}),this.speakerButtons.push({entity:u.entity,button:b}),n.append(b)}n.hidden=this.speakerButtons.length<2,t.append(n);let r=i("div","media-display"),a=i("div","album"),s=i("img");s.alt="Current album artwork",s.hidden=!0;let c=i("span","album-fallback");c.append(_("mdi:music")),a.append(s,c);let d=i("div","track");this.mediaNodes.title=i("div","track-title"),this.mediaNodes.artist=i("div","track-artist"),d.append(this.mediaNodes.title,this.mediaNodes.artist),r.append(a,d),t.append(r),this.mediaNodes.art=s,this.mediaNodes.fallback=c;let l=i("div","transport");this.mediaNodes.previous=V("Previous track","mdi:skip-previous",()=>void this.media("media_previous_track")),this.mediaNodes.play=V("Play / pause","mdi:play",()=>void this.media("media_play_pause"),"play-button"),this.mediaNodes.next=V("Next track","mdi:skip-next",()=>void this.media("media_next_track")),l.append(this.mediaNodes.previous,this.mediaNodes.play,this.mediaNodes.next),t.append(l);let o=i("div","volume");o.append(_("mdi:volume-low"));let p=i("input");p.type="range",p.min="0",p.max="100",p.step="1",p.setAttribute("aria-label","Speaker volume");let h=ot((u)=>void this.data?.callService("media_player","volume_set",{entity_id:this.selectedMedia,volume_level:u/100}).catch(()=>{}));p.addEventListener("input",()=>{this.mediaNodes.volumeText.textContent=p.value+"%",h(Number(p.value))}),p.addEventListener("change",()=>h(Number(p.value),!0)),this.mediaNodes.volume=p,this.mediaNodes.volumeText=i("span","volume-value"),o.append(p,this.mediaNodes.volumeText),t.append(o);let g=i("button","open-player","Open player");return g.addEventListener("click",()=>D(this,this.selectedMedia)),t.append(g),t}glance(t,e,n,r,a){let s=i("button","glance");s.type="button",s.addEventListener("click",()=>D(this,r));let c=i("span","glance-icon");c.append(_(n));let d=i("div"),l=i("div","glance-state");d.append(i("span","glance-name",e),l);let o=i("span","glance-detail");s.append(c,d,o),t.append(s),this.glanceNodes.push({id:r,state:l,detail:o,kind:a})}optimistic=new Map;entity(t){let e=t?this.data?.states[t]:void 0,n=t?this.optimistic.get(t):void 0;if(!n||!e)return e;let r=n.brightness;if(e.state===n.state&&(r===void 0||n.state!=="on"||Math.abs(Number(e.attributes.brightness||0)-r)<=3)||Date.now()>n.until)return this.optimistic.delete(t),e;return{...e,state:n.state,attributes:{...e.attributes,...r!==void 0?{brightness:r}:{}}}}intend(t,e,n){this.optimistic.set(t,{state:e,brightness:n,until:Date.now()+4000})}async send(t,e,n={}){try{await this.data.callService(t.split(".")[0],e,{entity_id:t,...n})}catch{this.optimistic.delete(t),this.nodes.error.textContent="That light did not respond. Please try again.",this.nodes.error.hidden=!1,this.update()}}dimmers=new Map;dim(t,e,n=!1){let r=this.entity(t)?.state==="on";if(this.intend(t,"on",Math.round(e*2.55)),!r)this.update();let a=this.dimmers.get(t);if(!a)a=ot((s)=>void this.send(t,"turn_on",{brightness_pct:s})),this.dimmers.set(t,a);if(a(e,n),n)this.update()}place(t){return this.config.placement?.[t]??{tv:"living_room",coffee:"kitchen",dishwasher:"kitchen",vacuum:"studio",tesla:"garage",printer:"studio",network:"hallway",energy:"garage",school:""}[t]}tvList(){if(this.config.tvs?.length)return this.config.tvs;let t=this.tvEntity();return t?[{entity:t,name:"TV",room:this.place("tv")}]:[]}tvEntity(){if(this.config.tv)return this.config.tv;return(this.config.media||[]).find((t)=>/(^|[._ ])tv($|[._ ])/i.test(t.entity)||/\bTV\b/.test(t.name))?.entity}dishPrefix(){return this.config.dishwasher?.match(/^sensor\.(.+)_operation_state$/)?.[1]}update(){if(!this.nodes.page)return;let t=this.dark();this.nodes.page.classList.toggle("dark",t),this.nodes.page.classList.toggle("light",!t),this.nodes.page.style.colorScheme=t?"dark":"light";let e=Ft.some(([o])=>o===this.prefs.backdrop)?this.prefs.backdrop:"stone";for(let[o]of Ft)this.nodes.page.classList.toggle(`bd-${o}`,o===e);for(let o of this.swatches)o.button.classList.toggle("selected",o.id===e),o.button.setAttribute("aria-pressed",String(o.id===e));{let o=Ye(new Date().getHours()),p=this.nodes.sky;o.forEach((h,g)=>p.style.setProperty(`--c${(g+1)%5}`,h))}if(this.nodes.theme.setAttribute("aria-label",t?"Switch to light mode":"Switch to dark mode"),this.nodes.theme.title=t?"Switch to light mode":"Switch to dark mode",this.coffee){if(this.coffee.setAttribute("appearance",t?"dark":"light"),this.data)this.coffee.hass=this.data}if(this.tesla){if(this.tesla.setAttribute("appearance",t?"dark":"light"),this.data)this.tesla.hass=this.data}if(this.vacuumCard){if(this.vacuumCard.setAttribute("appearance",t?"dark":"light"),this.data)this.vacuumCard.hass=this.data}if(this.printerCard){if(this.printerCard.setAttribute("appearance",t?"dark":"light"),this.data)this.printerCard.hass=this.data}if(this.networkCard){if(this.networkCard.setAttribute("appearance",t?"dark":"light"),this.data)this.networkCard.hass=this.data}for(let o of[...this.tvCards,this.energyCard,this.dishCard,this.weatherCard,this.schoolCard]){if(!o)continue;if(o.setAttribute("appearance",t?"dark":"light"),this.data)o.hass=this.data}let n=new Date,r=this.data?.locale?.language||navigator.language;this.nodes.date.textContent=new Intl.DateTimeFormat(r,{weekday:"long",day:"numeric",month:"long"}).format(n);let a=n.getHours(),s=this.room==="home"?`${a<12?"Good morning":a<18?"Good afternoon":"Good evening"}${((o)=>o?`, ${o}`:"")(this.config.name||this.data?.user?.name?.split(" ")[0]||"")}.`:(this.config.rooms||[]).find((o)=>o.id===this.room)?.name||"Home";this.nodes.greeting.textContent=s,this.nodes.clock.textContent=new Intl.DateTimeFormat(r,{hour:"2-digit",minute:"2-digit"}).format(n);let c=(this.config.lights||[]).filter((o)=>this.entity(o.entity)?.state==="on").length;this.nodes.summary.textContent=!R(this.data)?"Home Assistant is disconnected. Controls are unavailable.":this.room==="home"?`${c?`${c} ${c===1?"light is":"lights are"} on`:"All lights are off"}`:(()=>{let o=(this.config.lights||[]).filter((g)=>g.room===this.room),p=o.filter((g)=>this.entity(g.entity)?.state==="on").length,h=(this.config.media||[]).filter((g)=>g.room===this.room).length;return[o.length?`${p?`${p} on`:"No lights on"} · ${o.length} ${o.length===1?"light":"lights"}`:"",h?`${h} ${h===1?"speaker or screen":"speakers and screens"}`:""].filter(Boolean).join(" · ")||"Nothing connected here yet"})(),this.nodes.connection.textContent=R(this.data)?"Home Assistant":"Disconnected";for(let o of this.navs)o.count.textContent=o.id==="home"?"":String((this.config.lights||[]).filter((p)=>p.room===o.id&&this.entity(p.entity)?.state==="on").length||"");let d=this.entity(this.config.weather),l=d?.state==="sunny"?"mdi:weather-sunny":d?.state==="rainy"||d?.state==="pouring"?"mdi:weather-rainy":d?.state==="clear-night"?"mdi:weather-night":"mdi:weather-partly-cloudy";this.nodes.weather.replaceChildren(_(l),i("span","weather-temperature",xt(d?.attributes.temperature)?`${Math.round(Number(d?.attributes.temperature))}${d?.attributes.temperature_unit||"°C"}`:"—"),i("span","weather-description",{partlycloudy:"Partly cloudy","clear-night":"Clear night",lightning:"Thunderstorms","lightning-rainy":"Thunderstorms",snowy:"Snow",rainy:"Rain",pouring:"Heavy rain",snowy_rainy:"Sleet",windy:"Windy",fog:"Fog"}[d?.state||""]||q(d?.state))),this.nodes.weather.disabled=!d;for(let o of this.lightTiles){let p=this.entity(o.config.entity),h=R(this.data)&&Z(p?.state),g=p?.state==="on",u=this.litBefore.get(o.config.entity);if(this.litBefore.set(o.config.entity,g),u===!1&&g&&!this.calm())o.toggle.animate([{boxShadow:"0 0 0 0 rgba(255,182,72,.75)"},{boxShadow:"0 0 0 34px rgba(255,182,72,0)"}],{duration:900,easing:"cubic-bezier(.16,1,.3,1)"}),o.element.animate([{filter:"brightness(1.25)"},{filter:"brightness(1)"}],{duration:900,easing:"cubic-bezier(.16,1,.3,1)"});if(o.element.classList.toggle("on",g),o.state.textContent=h?g?o.range&&typeof p?.attributes.brightness==="number"&&p.attributes.brightness>0?Math.round(p.attributes.brightness/255*100)+"%":"On":"Off":"Unavailable",o.toggle.disabled=!h,o.door){let b=this.entity(o.config.door)?.state;o.door.textContent=b==="on"?"Door open":b==="off"?"Door closed":"",o.door.hidden=!o.door.textContent,o.door.classList.toggle("open",b==="on")}if(o.toggle.setAttribute("aria-label",`Turn ${o.config.name} ${g?"off":"on"}`),o.toggle.setAttribute("aria-pressed",String(g)),o.range){let b=p?.attributes.supported_color_modes,m=Array.isArray(b)?b.some((f)=>f!=="onoff"):typeof p?.attributes.brightness==="number",y=Math.round(Number(p?.attributes.brightness||0)/255*100);if(o.range.disabled=!h||!m,!o.range.matches(":active"))o.range.value=String(Math.max(1,y));if(o.range.parentElement.hidden=!m,o.level&&!o.range.matches(":active"))o.level.textContent=g?y>0?y+"%":"On":"Off"}}if(this.nodes.lightCount)this.nodes.lightCount.textContent=`${this.lightTiles.filter((o)=>this.entity(o.config.entity)?.state==="on").length} on`;if(this.mediaNodes.title){let o=this.entity(this.selectedMedia),p=R(this.data)&&Z(o?.state),h=o?.state==="playing",g=!!o?.attributes.media_title;this.mediaNodes.title.textContent=o?.attributes.media_title||(!p?"Unavailable":o?.state==="off"?"Player is off":"Nothing playing"),this.mediaNodes.artist.textContent=o?.attributes.media_artist||o?.attributes.media_album_name||(this.config.media||[]).find((x)=>x.entity===this.selectedMedia)?.name||"";for(let x of this.speakerButtons){let v=x.entity===this.selectedMedia;x.button.classList.toggle("selected",v),x.button.setAttribute("aria-checked",String(v));let w=this.entity(x.entity)?.state;x.button.classList.toggle("playing",w==="playing")}let u=o?.attributes.entity_picture,b=this.mediaNodes.art;if(b.hidden=!u,u&&b.getAttribute("src")!==u)b.src=u;this.mediaNodes.fallback.hidden=!!u;let m=Number(o?.attributes.supported_features||0);for(let[x,v]of[["previous",16],["next",32],["play",h?1:16384]]){let w=this.mediaNodes[x];w.disabled=!p||this.pending.has(this.selectedMedia)||!(m&v)||!h&&!g&&o?.state!=="paused"}this.mediaNodes.play.replaceChildren(_(h?"mdi:pause":"mdi:play")),this.mediaNodes.play.setAttribute("aria-label",h?"Pause playback":"Resume playback");let y=this.mediaNodes.volume,f=Math.round(Number(o?.attributes.volume_level||0)*100);if(y.disabled=!p||!(m&4),this.root.activeElement!==y&&!y.matches(":active"))y.value=String(f),this.mediaNodes.volumeText.textContent=p?f+"%":"—"}for(let o of this.glanceNodes){let p=this.entity(o.id);if(o.state.textContent=q(p?.state),o.detail.textContent="",o.kind==="dishwasher"){let h=this.entity(this.config.dishwasher_progress);if(p?.state?.toLowerCase().includes("run")&&Z(h?.state))o.detail.textContent=h.state+"%"}if(o.kind==="vacuum"){let h=p?.attributes.battery_level;o.state.textContent=q(p?.state),o.detail.textContent=xt(h)?h+"%":""}if(o.kind==="car")o.state.textContent=xt(p?.state)?p.state+"% battery":"Unavailable",o.detail.textContent=q(this.entity(this.config.car_charging)?.state)}this.renderActivities(),this.renderRooms(),this.renderAttention(),this.renderScenes(),this.renderWall(),kt(this.root)}async run(t,e){if(this.pending.has(t)||!R(this.data))return;this.pending.add(t),this.nodes.error.hidden=!0,this.update();try{await e()}catch{this.nodes.error.textContent="That control did not respond. Please try again.",this.nodes.error.hidden=!1}finally{this.pending.delete(t),this.update()}}async toggleLight(t){let e=this.entity(t.entity);if(!Z(e?.state)||!R(this.data))return;let n=e.state!=="on";this.nodes.error.hidden=!0,this.intend(t.entity,n?"on":"off"),this.update(),await this.send(t.entity,n?"turn_on":"turn_off")}async media(t){if(!Z(this.entity(this.selectedMedia)?.state))return;await this.run(this.selectedMedia,()=>this.data.callService("media_player",t,{entity_id:this.selectedMedia}))}}function Z(t){return!!t&&t!=="unknown"&&t!=="unavailable"}function xt(t){return t!==null&&t!==void 0&&t!==""&&Number.isFinite(Number(t))}if(!customElements.get("flatwhite-coffee-card"))customElements.define("flatwhite-coffee-card",dt);if(!customElements.get("flatwhite-tesla-card"))customElements.define("flatwhite-tesla-card",lt);if(!customElements.get("flatwhite-vacuum-card"))customElements.define("flatwhite-vacuum-card",pt);if(!customElements.get("flatwhite-tv-card"))customElements.define("flatwhite-tv-card",ht);if(!customElements.get("flatwhite-dishwasher-card"))customElements.define("flatwhite-dishwasher-card",gt);if(!customElements.get("flatwhite-printer-card"))customElements.define("flatwhite-printer-card",ut);if(!customElements.get("flatwhite-network-card"))customElements.define("flatwhite-network-card",mt);if(!customElements.get("flatwhite-energy-card"))customElements.define("flatwhite-energy-card",bt);if(!customElements.get("flatwhite-school-card"))customElements.define("flatwhite-school-card",ct);if(!customElements.get("flatwhite-weather-card"))customElements.define("flatwhite-weather-card",ft);if(!customElements.get("flatwhite-home-card"))customElements.define("flatwhite-home-card",Dt);var O=window.customCards||(window.customCards=[]);if(!O.some((t)=>t.type==="flatwhite-coffee-card"))O.push({type:"flatwhite-coffee-card",name:"La Marzocco",description:"Micra, original Mini and Mini R. Real finishes and machine controls.",preview:!0});if(!O.some((t)=>t.type==="flatwhite-tesla-card"))O.push({type:"flatwhite-tesla-card",name:"Tesla",description:"Battery, range, charging, lock, sentry, climate and quick actions for a Tesla Fleet car.",preview:!1});if(!O.some((t)=>t.type==="flatwhite-vacuum-card"))O.push({type:"flatwhite-vacuum-card",name:"Robot vacuum",description:"Live map, rooms, start / pause / dock and cleaning mode for Dreame and Mova vacuums.",preview:!1});if(!O.some((t)=>t.type==="flatwhite-tv-card"))O.push({type:"flatwhite-tv-card",name:"TV",description:"Your TV showing today's Two of a Kind illustration, with power, volume, apps and sources.",preview:!1});if(!O.some((t)=>t.type==="flatwhite-dishwasher-card"))O.push({type:"flatwhite-dishwasher-card",name:"Dishwasher",description:"Progress, finish time, programs, options, start and stop for Home Connect dishwashers.",preview:!1});if(!O.some((t)=>t.type==="flatwhite-printer-card"))O.push({type:"flatwhite-printer-card",name:"3D printer",description:"Progress, camera, temperatures and AMS filament for Bambu Lab printers.",preview:!1});if(!O.some((t)=>t.type==="flatwhite-network-card"))O.push({type:"flatwhite-network-card",name:"Network",description:"Internet status, speed test and Tailscale devices.",preview:!1});if(!O.some((t)=>t.type==="flatwhite-weather-card"))O.push({type:"flatwhite-weather-card",name:"Weather",description:"Now, the next hours and the week as temperature-range bars.",preview:!1});if(!O.some((t)=>t.type==="flatwhite-energy-card"))O.push({type:"flatwhite-energy-card",name:"Energy",description:"Home battery, solar, house and grid with the price band and today's grid cost.",preview:!1});if(!O.some((t)=>t.type==="flatwhite-home-card"))O.push({type:"flatwhite-home-card",name:"Flatwhite Home",description:"A personal Home Assistant dashboard with rooms, lights, listening and coffee.",preview:!1});
