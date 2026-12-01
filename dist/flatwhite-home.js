var Fe="/local/flatwhite-home/photos";function De(e){if(e)Fe=e.replace(/\/$/,"")}function j(e){return`${Fe}/${e}`}var Re=new Map;function te(e){let t=Re.get(e);if(!t)t=new Promise((a)=>{let r=new Image;r.onload=()=>a(!0),r.onerror=()=>a(!1),r.src=e}),Re.set(e,t);return t}function U(e,t,a){if(e.dataset.photo===t)return;if(e.dataset.photo=t,e.hidden=!0,a)a.hidden=!1;te(t).then((r)=>{if(e.dataset.photo!==t)return;if(e.hidden=!r,a)a.hidden=r;if(r)e.src=t})}var ve={micra:"Linea Micra",mini:"Linea Mini","mini-r":"Linea Mini R"};var we={cream:"Cream",black:"Black",white:"White",red:"Red",blue:"Blue (2026)",satin:"Satin metal (Micra)",grey:"Grey (Mini)",brushed:"Brushed stainless",stainless:"Stainless steel","light-blue":"Light blue",yellow:"Yellow"},ke={micra:["cream","black","white","red","blue","satin","brushed"],mini:["stainless","black","white","red","light-blue","yellow"],"mini-r":["cream","black","white","red","blue","grey","brushed"]};function Pe(e,t){if(e==="micra"||e==="mini"||e==="mini-r")return e;let a=t?.toLowerCase().replace(/[_-]+/g," ").trim()??"";if(/mini\s*r\b/.test(a))return"mini-r";return a.includes("mini")?"mini":"micra"}function st(e,t){return ke[e].includes(t)}function ot(e){return e==="mini"?"stainless":"cream"}function _e(e,t){return t&&st(e,t)?t:ot(e)}var Be={steamPower:["switch","steam_boiler",["steam_boiler_enable","steam_boiler"]],steamLevel:["select","steam_level",["steam_temp_select","steam_level"]],coffeeTarget:["number","coffee_target_temperature",["coffee_temp","coffee_target_temperature"]],coffeeReady:["sensor","coffee_boiler_ready_time",["coffee_boiler_ready_time"]],steamReady:["sensor","steam_boiler_ready_time",["steam_boiler_ready_time"]],brewing:["binary_sensor","brewing_active",["brew_active","brewing_active"]],brewStart:["sensor","brewing_start_time",["brewing_start_time"]],water:["binary_sensor","water_tank_empty",["water_tank","water_tank_empty"]],shots:["sensor","total_coffees_made",["drink_stats_coffee","total_coffees_made"]]};function Ie(e,t,a){let r=e.split(".").slice(1).join("."),n={};for(let d of Object.keys(Be)){let[c,o,l]=Be[d],s=t?a.filter((f)=>f.device_id===t&&!f.disabled_by&&f.entity_id.startsWith(c+".")&&l.some((b)=>f.unique_id?.endsWith("_"+b))):[],p=r?`${c}.${r}_${o}`:"",h=a.find((f)=>f.entity_id===p),g=!h||!h.disabled_by&&(!t||h.device_id===t);n[d]=s.length===1?s[0].entity_id:s.length>1||!g?"":p}return n}function re(e){if(!e||e==="unavailable"||e==="unknown")return;let t=Date.parse(e);return Number.isFinite(t)?t:void 0}function K(e){return!!e&&e!=="unavailable"&&e!=="unknown"}function Ce(e,t){let a=Math.max(0,Math.ceil((e-t)/1000));return a>=60?`${Math.ceil(a/60)} min`:`${a} s`}function Me(e,t,a){if(e==="off")return"Off";if(e!=="on")return"Unavailable";if(t===void 0)return"On";return t>a?`Ready in ${Ce(t,a)}`:"Ready"}function Oe(e,t){if(e===void 0||e>t)return;let a=Math.floor((t-e)/1000);return`${Math.floor(a/60).toString().padStart(2,"0")}:${(a%60).toString().padStart(2,"0")}`}function Le(e){return e==="Ready"||e==="On"||e.startsWith("Ready in")?"ready":"inactive"}function je(e){return e==="off"?"OK":e==="on"?"Refill needed":"Unavailable"}function i(e,t="",a){let r=document.createElement(e);if(t)r.className=t;if(a!==void 0)r.textContent=a;return r}function _(e){let t=document.createElement("ha-icon");return t.setAttribute("icon",e),t}function W(e,t,a,r="icon-button"){let n=i("button",r);return n.type="button",n.setAttribute("aria-label",e),n.title=e,n.append(_(t)),n.addEventListener("click",a),n}function O(e,t){if(t)e.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}function X(e){return!e||e==="unknown"||e==="unavailable"?"Unavailable":e.replace(/_/g," ").replace(/^./,(t)=>t.toUpperCase())}function H(e){return!!e&&e.connection?.connected!==!1}function G(e,t){e.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}function xe(e){try{return JSON.parse(localStorage.getItem(e)||"{}")}catch{return{}}}function se(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function J(e){let t=e;if(!t||t.tagName!=="INPUT"||t.type!=="range")return;let a=Number(t.min||0),r=Number(t.max||100);t.style.setProperty("--v",`${Math.max(0,Math.min(100,(Number(t.value)-a)/(r-a||1)*100))}%`)}function ye(e){for(let t of e.querySelectorAll("input[type=range]"))J(t)}function oe(e,t=300){let a=0,r,n=0;return(d,c=!1)=>{if(n=d,r!==void 0)clearTimeout(r),r=void 0;let o=()=>{a=Date.now(),r=void 0,e(n)},l=t-(Date.now()-a);if(c||l<=0)o();else r=window.setTimeout(o,l)}}var We=':host{display:block;height:100%;min-height:328px;container-type:inline-size;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:var(--primary-text-color)}*{box-sizing:border-box}button,select{font:inherit}ha-card{height:100%;min-height:328px;border-radius:28px;display:grid;grid-template-rows:auto minmax(100px,1fr) auto auto;gap:14px;padding:22px;border:1px solid transparent;box-shadow:none;overflow:hidden}.signature.light{--fg:#29241f;--muted:#686057;--face:#f8f8ee;--well:#e8e4da;--line:#ded8ce;--success:#35834e;--warning:#9c6f0d;--danger:#9b342a}.signature.dark{--fg:#f5eadb;--muted:#c6b6a7;--face:#302621;--well:#514036;--line:#675344;--success:#80b88c;--warning:#e1ba69;--danger:#ffb4a5}.glass.light{--fg:#202a36;--muted:#546170;--face:#ffffffa8;--well:#ffffff7a;--line:#ffffffb3;--success:#287941;--warning:#966810;--danger:#a02f30}.glass.dark{--fg:#f6f8fb;--muted:#c0c9d7;--face:#253247a8;--well:#ffffff12;--line:#ffffff26;--success:#8bcb9a;--warning:#e6c16d;--danger:#ffb5ad}ha-card{background:var(--face);color:var(--fg);border-color:var(--line)}.glass{backdrop-filter:blur(24px)}header{display:flex;align-items:center;gap:10px}.heading{flex:1;min-width:0}h2{margin:0;font-size:25px;line-height:1.1;overflow-wrap:anywhere}.wordmark{display:block;width:148px;height:27px;background:var(--fg);mask:left center/contain no-repeat}.maker{display:block;width:80px;height:14px;margin-top:5px;background:var(--muted);mask:left center/contain no-repeat}.icon-button{border:1px solid var(--line);background:var(--well);color:var(--fg);height:38px;width:38px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;cursor:pointer}.settings{border-color:transparent;background:transparent;width:30px}.power.on{background:var(--fg);color:var(--face)}ha-icon{--mdc-icon-size:19px}button:disabled{opacity:.4;cursor:default}button:focus-visible,select:focus-visible{outline:3px solid var(--fg);outline-offset:3px}.body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:center;min-height:0}.read{min-width:0}.status{font-size:18px;font-weight:650;letter-spacing:-.025em;line-height:1.2}.detail{color:var(--muted);font-size:12px;margin-top:4px;line-height:1.3}.detail:empty{display:none}.reading{display:flex;align-items:baseline;margin-top:20px;font-variant-numeric:tabular-nums;white-space:nowrap}.value{font-size:48px;line-height:1;letter-spacing:-.04em;font-weight:500}.unit{font-size:25px;letter-spacing:-.025em}.caption{font-size:12px;color:var(--muted);margin-top:7px}.photo{width:100%;height:100%;max-height:190px;min-height:0;object-fit:contain}.controls{display:grid;gap:9px}.control-row{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px}.segmented{display:flex;border-radius:24px;background:var(--well);border:1px solid var(--line);padding:3px}.segment{height:33px;min-width:38px;padding:0 10px;background:transparent;color:var(--fg);border:0;border-radius:20px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}.segment.selected{background:var(--fg);color:var(--face)}.segment+.segment{margin-left:2px}footer{display:flex;justify-content:space-between;gap:12px}.indicator{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--muted)}.dot{height:6px;width:6px;border-radius:50%;background:var(--muted)}.dot[data-state=ready]{background:var(--success)}.dot[data-state=waiting]{background:var(--warning)}.error{font-size:12px;color:var(--danger);margin:0}dialog{color:var(--primary-text-color,#253042);background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#d4dae2);border-radius:24px;padding:24px;width:min(360px,calc(100vw - 32px));box-shadow:0 16px 60px #0003}dialog::backdrop{background:#10182766;backdrop-filter:blur(8px)}.sheet-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h3{font-size:18px;margin:0}.sheet-header .icon-button{color:inherit;border-color:var(--divider-color,#ddd);background:transparent}label{display:grid;gap:7px;margin-top:16px;font-size:13px;font-weight:600}select{width:100%;padding:11px 12px;border-radius:12px;border:1px solid var(--divider-color,#c7ced8);background:var(--secondary-background-color,#f4f6f9);color:inherit;font-weight:400}.sheet-note{font-size:12px;line-height:1.5;color:var(--secondary-text-color,#606b78);margin-bottom:0}@container(min-width:500px){.controls{grid-template-columns:1fr 1fr;gap:26px}.value{font-size:58px}.status{font-size:22px}.photo{max-height:200px}}@container(max-width:320px){ha-card{padding:16px;gap:12px}.wordmark{width:128px;height:24px}.settings{width:24px}.value{font-size:38px}.status{font-size:16px}.segment{min-width:30px;padding:0 7px}.photo{max-height:155px}.maker{display:none}}@media(prefers-reduced-motion:no-preference){button{transition:background .18s,color .18s,opacity .18s}.dot{transition:background .2s}}\n\n/* Text fallbacks when no wordmark/logo files are supplied. */\nh2:not(.wordmark){font-size:24px;font-weight:650;letter-spacing:-.025em}\n.maker:not(.logo){width:auto;height:auto;background:none;mask:none;-webkit-mask:none;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}\n.photo[hidden]{display:none}\n\n/* Polish: a bigger machine fills the card\'s middle, and no label under 12px. */\n.photo{max-height:250px}\n.indicator{font-size:12px}\n.maker:not(.logo){font-size:12px}\n';var P=`/*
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
.tv, .vacuum, .dishwasher, .printer, .network, .tesla, .energy, .weather, ha-card.coffee {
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
.tv::before, .vacuum::before, .dishwasher::before, .printer::before, .network::before, .tesla::before, .energy::before, .weather::before, ha-card.coffee::before {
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
.tv::after, .vacuum::after, .dishwasher::after, .printer::after, .network::after, .tesla::after, .energy::after, .weather::after, ha-card.coffee::after {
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
.tv > *, .vacuum > *, .dishwasher > *, .printer > *, .network > *, .tesla > *, .energy > *, .weather > *, ha-card.coffee > * { position: relative; z-index: 1; }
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
  .tv, .vacuum, .dishwasher, .printer, .network, .tesla, .energy, .weather, ha-card.coffee { -webkit-backdrop-filter: none; backdrop-filter: none; }
}
@media (prefers-contrast: more) {
  .light, .glass.light, .signature.light { --glass: rgba(255, 255, 255, .95); --glass-strong: #fff; --muted: #2a313b; --rim-low: rgba(18, 22, 29, .38); }
  .dark, .glass.dark, .signature.dark { --glass: rgba(30, 22, 18, .96); --glass-strong: rgba(38, 28, 23, .98); --muted: #ece2d8; --rim-low: rgba(255, 255, 255, .5); }
}
`;class de extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;registry=[];registryLoaded=!1;loadingRegistry=!1;preferences={};pending=!1;error="";timer;nodes={};levels=[];modelSelect;finishSelect;styleSelect;sheet;setConfig(e){if(!e.entity?.startsWith("switch."))throw Error("Select the La Marzocco power switch.");let t=this.config.entity!==e.entity;if(this.config={...e},t)this.preferences=xe("flatwhite-coffee:"+e.entity),this.registryLoaded=!1,this.registry=[];this.ensureDOM(),this.update()}set hass(e){this.data=e,this.ensureDOM(),this.loadRegistry(),this.update()}get hass(){return this.data}connectedCallback(){this.ensureDOM(),this.update()}disconnectedCallback(){if(this.timer)clearInterval(this.timer);this.timer=void 0}getCardSize(){return 7}getGridOptions(){return{columns:12,rows:6,min_columns:6,min_rows:5}}static getStubConfig(e){return{entity:Object.keys(e.states).find((t)=>t.startsWith("switch.")&&/lmlm|coffee_machine/.test(t))||"switch.coffee_machine",model:"auto",finish:"cream",style:"signature"}}async loadRegistry(){if(this.registryLoaded||this.loadingRegistry||!this.data?.callWS)return;this.loadingRegistry=!0;try{this.registry=await this.data.callWS({type:"config/entity_registry/list"}),this.registryLoaded=!0}catch{this.registryLoaded=!0}finally{this.loadingRegistry=!1,this.update()}}get deviceId(){return this.registry.find((e)=>e.entity_id===this.config.entity)?.device_id||this.data?.entities?.[this.config.entity]?.device_id}get model(){return Pe(this.preferences.model||this.config.model||"auto",this.data?.devices?.[this.deviceId||""]?.model)}get finish(){return _e(this.model,this.preferences.finish||this.config.finish)}get cardStyle(){return this.preferences.style||this.config.style||"signature"}get bindings(){return Ie(this.config.entity,this.deviceId,this.registry)}entity(e){return this.data?.states[e]}get key(){return"flatwhite-coffee:"+this.config.entity}ensureDOM(){if(this.nodes.card)return;let e=i("style");e.textContent=We+P,this.root.append(e);let t=i("ha-card","coffee");this.nodes.card=t,this.root.append(t);let a=i("header"),r=i("div","heading"),n=i("h2");this.nodes.title=n,r.append(n);let d=i("span","maker");d.setAttribute("role","img"),d.setAttribute("aria-label","La Marzocco"),d.textContent="La Marzocco",te(j("la-marzocco.svg")).then((u)=>{if(!u)return;d.textContent="",d.classList.add("logo"),d.style.maskImage=`url("${j("la-marzocco.svg")}")`}),r.append(d),a.append(r);let c=W("Machine appearance","mdi:dots-horizontal",()=>this.openSettings(),"icon-button settings");a.append(c),this.nodes.power=W("Turn machine on","mdi:power",()=>void this.power(),"icon-button power"),a.append(this.nodes.power),t.append(a);let o=i("div","body"),l=i("div","read");this.nodes.status=i("div","status"),this.nodes.status.setAttribute("role","status"),this.nodes.detail=i("div","detail");let s=i("div","reading");this.nodes.value=i("span","value","—"),this.nodes.unit=i("span","unit"),s.append(this.nodes.value,this.nodes.unit),this.nodes.caption=i("div","caption","Coffee target"),l.append(this.nodes.status,this.nodes.detail,s,this.nodes.caption),this.nodes.photo=i("img","photo"),o.append(l,this.nodes.photo),t.append(o);let p=i("div","controls"),h=i("div","control-row");this.nodes.tempLabel=i("span","","Temperature");let g=i("div","segmented");this.nodes.lower=W("Lower coffee target","mdi:minus",()=>void this.temperature(-1),"segment"),this.nodes.raise=W("Raise coffee target","mdi:plus",()=>void this.temperature(1),"segment"),g.append(this.nodes.lower,this.nodes.raise),h.append(this.nodes.tempLabel,g);let f=i("div","control-row");f.append(i("span","","Steam")),this.nodes.steam=i("div","segmented steam"),this.nodes.steam.setAttribute("role","group"),this.nodes.steam.setAttribute("aria-label","Steam boiler"),f.append(this.nodes.steam),p.append(h,f),t.append(p);let b=i("footer");for(let u of["coffee","steam","water"]){let v=i("span","indicator"),x=i("span","dot");x.setAttribute("aria-hidden","true");let w=i("span","",u[0].toUpperCase()+u.slice(1));v.append(x,w),b.append(v),this.nodes[u+"Dot"]=x,this.nodes[u+"Indicator"]=v}t.append(b),this.nodes.error=i("p","error"),this.nodes.error.setAttribute("role","alert"),t.append(this.nodes.error);let m=i("dialog");this.sheet=m,m.setAttribute("aria-label","Machine appearance");let y=i("div","sheet-header");y.append(i("h3","","Machine appearance"),W("Close appearance settings","mdi:close",()=>m.close())),m.append(y);for(let[u,v]of[["model","Machine"],["finish","Finish"],["style","Style"]]){let x=i("label");x.append(i("span","",v));let w=i("select");if(w.setAttribute("aria-label",v),x.append(w),m.append(x),u==="model")this.modelSelect=w;if(u==="finish")this.finishSelect=w;if(u==="style")this.styleSelect=w;w.addEventListener("change",()=>{if(this.preferences[u]=w.value,u==="model")this.preferences.finish=_e(this.model,this.preferences.finish||this.config.finish);se(this.key,this.preferences),this.update(),this.syncSettings()})}m.append(i("p","sheet-note","Appearance saves on this browser. Configure the power entity in the card editor.")),m.addEventListener("click",(u)=>{if(u.target===m){let v=m.getBoundingClientRect(),x=u;if(x.clientX<v.left||x.clientX>v.right||x.clientY<v.top||x.clientY>v.bottom)m.close()}}),this.root.append(m)}openSettings(){this.syncSettings(),this.sheet?.showModal()}syncSettings(){let e=(t,a,r)=>{if(!t)return;t.replaceChildren(...Object.entries(a).map(([n,d])=>{let c=i("option","",d);return c.value=n,c})),t.value=r};e(this.modelSelect,{auto:"Automatic (Home Assistant)",...ve},this.preferences.model||this.config.model||"auto"),e(this.finishSelect,Object.fromEntries(ke[this.model].map((t)=>[t,we[t]])),this.finish),e(this.styleSelect,{signature:"La Marzocco · cream / brown",glass:"Liquid Glass"},this.cardStyle)}update(){if(!this.nodes.card||!this.config.entity)return;let e=this.data,t=this.bindings,a=this.entity(this.config.entity),r=a?.state==="on",n=H(e)&&K(a?.state),d=this.entity(t.coffeeTarget),c=this.entity(t.steamPower),o=this.entity(t.steamLevel),l=this.entity(t.water),s=Date.now(),p=re(this.entity(t.coffeeReady)?.state),h=r&&this.entity(t.brewing)?.state==="on",g=l?.state==="on",f=re(this.entity(t.brewStart)?.state),b=this.getAttribute("appearance")?this.getAttribute("appearance")==="dark":e?.themes?.darkMode??matchMedia("(prefers-color-scheme:dark)").matches;this.nodes.card.className=`coffee ${b?"dark":"light"} ${this.cardStyle==="glass"?"glass":"signature"}`;let m=this.config.title||ve[this.model],y=j(`wordmark-${this.model}.svg`),u=this.nodes.title;if(u.textContent=m,u.style.maskImage="none",u.classList.remove("wordmark"),!this.config.title){let E=this.model;te(y).then((N)=>{if(!N||this.model!==E||this.config.title)return;u.textContent="",u.style.maskImage=`url("${y}")`,u.classList.add("wordmark"),u.setAttribute("aria-label",m)})}let v=this.nodes.photo;U(v,j(`coffee-${this.model}-${this.finish}.webp`)),v.alt=`La Marzocco ${ve[this.model]} in ${we[this.finish].toLowerCase()}`,this.nodes.status.textContent=!n?"Unavailable":g?"Refill water":!r?"Standby":h?"Brewing":p===void 0?"Powered on":p>s?"Warming up":"Ready to brew",this.nodes.detail.textContent=!n?"Check the Home Assistant connection":g?"Fill the water tank to continue":r&&p&&p>s?`Coffee ready in ${Ce(p,s)}`:r&&p&&!h?"Coffee boiler ready":"";let x=K(d?.state)?Number(d?.state):NaN,w=h&&!g?Oe(f,s):void 0;this.nodes.value.textContent=w||(h&&!g?"—":Number.isFinite(x)?String(x):"—"),this.nodes.unit.textContent=h&&!g?"":Number.isFinite(x)?d?.attributes.unit_of_measurement||e?.config?.unit_system?.temperature||"°C":"",this.nodes.caption.textContent=h&&!g?"Shot time":"Coffee target",this.nodes.tempLabel.textContent=h&&Number.isFinite(x)?`Temperature · ${x}${d?.attributes.unit_of_measurement||"°C"}`:"Temperature";let C=(E,N)=>{E.disabled=N};C(this.nodes.power,!n||this.pending),this.nodes.power.setAttribute("aria-label",r?"Turn machine off":"Turn machine on"),this.nodes.power.title=r?"Turn machine off":"Turn machine on",this.nodes.power.setAttribute("aria-pressed",String(r)),this.nodes.power.classList.toggle("on",r),C(this.nodes.lower,!n||!Number.isFinite(x)||this.pending),C(this.nodes.raise,!n||!Number.isFinite(x)||this.pending);let M=o?["off","1","2","3"]:["off","on"];if(this.levels.map((E)=>E.dataset.value).join()!==M.join())this.levels=M.map((E)=>{let N=i("button","segment",E==="off"?"Off":E==="on"?"On":E);return N.type="button",N.dataset.value=E,N.setAttribute("aria-label",E==="off"?"Turn steam off":E==="on"?"Turn steam on":`Steam level ${E}`),N.addEventListener("click",()=>void this.setSteam(E)),N}),this.nodes.steam.replaceChildren(...this.levels);for(let E of this.levels){let N=c?.state==="on"?o?o.state:"on":"off";E.setAttribute("aria-pressed",String(E.dataset.value===N)),E.classList.toggle("selected",E.dataset.value===N),E.disabled=!n||!K(c?.state)||!!o&&!K(o.state)||this.pending}let k=n?Me(a?.state,p,s):"Unavailable",L=n?Me(!r?"off":c?.state,re(this.entity(t.steamReady)?.state),s):"Unavailable",T=n?je(l?.state):"Unavailable";for(let[E,N,V]of[["coffee",k,Le(k)],["steam",L,Le(L)],["water",T,T==="OK"?"ready":T==="Refill needed"?"waiting":"inactive"]])this.nodes[E+"Dot"].dataset.state=V,this.nodes[E+"Indicator"].title=`${E}: ${N}`,this.nodes[E+"Indicator"].setAttribute("aria-label",`${E}: ${N}`);this.nodes.error.textContent=this.error,this.nodes.error.hidden=!this.error;let z=re(this.entity(t.steamReady)?.state),I=n&&r&&(h||p!==void 0&&p>s||z!==void 0&&z>s);if(I&&!this.timer&&this.isConnected)this.timer=setInterval(()=>this.update(),1000);if(!I&&this.timer)clearInterval(this.timer),this.timer=void 0}async perform(e){if(this.pending)return;this.pending=!0,this.error="",this.update();try{await e()}catch{this.error="Could not update the machine. Try again."}finally{this.pending=!1,this.update()}}async power(){if(!H(this.data)||!K(this.entity(this.config.entity)?.state))return;await this.perform(()=>this.data.callService("switch",this.entity(this.config.entity)?.state==="on"?"turn_off":"turn_on",{entity_id:this.config.entity}))}async temperature(e){let t=this.bindings,a=this.entity(t.coffeeTarget);if(!H(this.data)||!K(a?.state))return;let r=Number(a.state);if(!Number.isFinite(r))return;let n=Number(a.attributes.min??85),d=Number(a.attributes.max??104),c=Number(a.attributes.step??0.5),o=Math.min(d,Math.max(n,Math.round((r+e*c)*100)/100));if(o===r)return;await this.perform(()=>this.data.callService("number","set_value",{entity_id:t.coffeeTarget,value:o}))}async setSteam(e){let t=this.bindings,a=this.entity(t.steamPower),r=this.entity(t.steamLevel);if(!H(this.data)||!K(a?.state)||r&&!K(r.state))return;await this.perform(async()=>{if(e==="off"||e==="on")return this.data.callService("switch",e==="off"?"turn_off":"turn_on",{entity_id:t.steamPower});if(!r||!["1","2","3"].includes(e)||Array.isArray(r.attributes.options)&&!r.attributes.options.includes(e))throw Error("Unsupported level");await this.data.callService("switch","turn_on",{entity_id:t.steamPower}),await this.data.callService("select","select_option",{entity_id:t.steamLevel,option:e})})}}var ct=0;function pt(){let e=navigator.userAgentData?.brands;return(e?e.some((a)=>/Chromium/.test(a.brand)):/\bChrome\/\d/.test(navigator.userAgent))&&!matchMedia("(prefers-reduced-transparency: reduce)").matches}function ht(e,t,a,r){let n=document.createElement("canvas");n.width=e,n.height=t;let d=n.getContext("2d"),c=d.createImageData(e,t),o=e/2,l=t/2,s=Math.min(a,o,l);for(let p=0;p<t;p++)for(let h=0;h<e;h++){let g=h+0.5-o,f=p+0.5-l,b=Math.abs(g)-(o-s),m=Math.abs(f)-(l-s),y=Math.max(b,0),u=Math.max(m,0),v=Math.hypot(y,u),x=s-v-Math.min(Math.max(b,m),0),w,C;if(v>0)w=y/v,C=u/v;else if(b>m)w=1,C=0;else w=0,C=1;w*=Math.sign(g)||1,C*=Math.sign(f)||1;let M=Math.max(0,1-x/r),k=M*M*(3-2*M),L=(p*e+h)*4;c.data[L]=128-w*k*127,c.data[L+1]=128-C*k*127,c.data[L+2]=128,c.data[L+3]=255}return d.putImageData(c,0,0),n.toDataURL("image/png")}function Se(e,t,a={}){if(!pt()||/[?&]nolens/.test(location.search))return()=>{};let{bezel:r=16,scale:n=34,blur:d=10,saturate:c=1.7}=a,o=`fw-lens-${++ct}`,l=document.createElementNS("http://www.w3.org/2000/svg","svg");l.setAttribute("width","0"),l.setAttribute("height","0"),l.setAttribute("aria-hidden","true"),l.style.cssText="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";let s=document.createElementNS("http://www.w3.org/2000/svg","filter");s.id=o,s.setAttribute("filterUnits","userSpaceOnUse"),s.setAttribute("primitiveUnits","userSpaceOnUse"),s.setAttribute("color-interpolation-filters","sRGB"),s.setAttribute("x","0"),s.setAttribute("y","0");let p=document.createElementNS("http://www.w3.org/2000/svg","feGaussianBlur");p.setAttribute("in","SourceGraphic"),p.setAttribute("stdDeviation",String(d)),p.setAttribute("result","frost");let h=document.createElementNS("http://www.w3.org/2000/svg","feImage");h.setAttribute("x","0"),h.setAttribute("y","0"),h.setAttribute("preserveAspectRatio","none"),h.setAttribute("result","map");let g=document.createElementNS("http://www.w3.org/2000/svg","feDisplacementMap");g.setAttribute("in","frost"),g.setAttribute("in2","map"),g.setAttribute("scale",String(n)),g.setAttribute("xChannelSelector","R"),g.setAttribute("yChannelSelector","G"),g.setAttribute("result","bent");let f=document.createElementNS("http://www.w3.org/2000/svg","feColorMatrix");f.setAttribute("in","bent"),f.setAttribute("type","saturate"),f.setAttribute("values",String(c)),s.append(p,h,g,f),l.append(s),t.append(l);let b="",m=()=>{let u=Math.round(e.offsetWidth),v=Math.round(e.offsetHeight);if(!u||!v||`${u}x${v}`===b)return;b=`${u}x${v}`;let x=parseFloat(getComputedStyle(e).borderTopLeftRadius)||0;for(let w of[s,h])w.setAttribute("width",String(u)),w.setAttribute("height",String(v));h.setAttribute("href",ht(u,v,x,r)),e.style.setProperty("backdrop-filter",`url(#${o})`),e.style.setProperty("-webkit-backdrop-filter",`url(#${o})`),e.classList.add("lensed")},y=new ResizeObserver(()=>requestAnimationFrame(m));return y.observe(e),m(),()=>{y.disconnect(),l.remove(),e.classList.remove("lensed"),e.style.removeProperty("backdrop-filter"),e.style.removeProperty("-webkit-backdrop-filter")}}var Ve=`:host {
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
`;var ut=4000;class le extends HTMLElement{root=this.attachShadow({mode:"open"});config={prefix:""};data;nodes={};actionButtons={};armed="";armedTimer;busy="";static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.prefix)throw Error("Set the Tesla entity prefix, e.g. my_model_3.");this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}disconnectedCallback(){if(this.armedTimer)clearTimeout(this.armedTimer)}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}static getStubConfig(e){return{prefix:(Object.keys(e.states).find((a)=>a.startsWith("sensor.")&&a.endsWith("_battery_range"))||"sensor.tesla_battery_range").slice(7,-14),name:"Model 3"}}eid(e,t){return`${e}.${this.config.prefix}_${t}`}e(e,t){let a=this.eid(e,t),r=this.data?.states[a];if(r&&ie(r.state))return r;let n=this.lastKnown[a];if(!n)return r;return this.staleSince=Math.min(this.staleSince,n.t),{...r??{entity_id:a,attributes:{}},state:n.s}}lastKnown={};staleSince=1/0;historyAsked=!1;async loadHistory(){if(this.historyAsked||!this.data?.callWS)return;this.historyAsked=!0;let e=[["sensor","battery_level"],["sensor","battery_range"],["number","charge_limit"],["lock","lock"],["sensor","charging"],["switch","sentry_mode"],["device_tracker","location"]].map(([t,a])=>this.eid(t,a));try{let t=await this.data.callWS({type:"history/history_during_period",start_time:new Date(Date.now()-1814400000).toISOString(),entity_ids:e,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});for(let a of e){let r=t?.[a]??[];for(let n=r.length-1;n>=0;n--){let d=r[n].s??r[n].state;if(!ie(d))continue;let c=r[n].lu??r[n].lc;this.lastKnown[a]={s:d,t:c?c*1000:Date.parse(r[n].last_updated??"")||Date.now()};break}}this.update()}catch{}}num(e,t){let a=Number.parseFloat(this.e(e,t)?.state??"");return Number.isFinite(a)?a:void 0}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.prefix)return;let e=i("style");e.textContent=Ve+P;let t=i("article","tesla light");this.nodes.card=t;let a=i("header"),r=i("div","titles");this.nodes.name=i("h2"),this.nodes.status=i("p","status"),r.append(this.nodes.name,this.nodes.status),this.nodes.where=i("span","chip"),a.append(r,this.nodes.where);let n=i("div","stage");this.nodes.car=i("div","car");let d=i("img");U(d,j("car.webp"),this.nodes.carFallback=i("span","car-fallback")),this.nodes.carFallback.append(_("mdi:car-electric-outline")),d.alt="",d.decoding="async";let c=i("span","charging-badge");c.append(_("mdi:lightning-bolt"),i("span","","Charging")),this.nodes.car.append(d,this.nodes.carFallback,c),n.append(this.nodes.car);let o=i("section","battery"),l=i("div","gauge");l.setAttribute("role","meter"),l.setAttribute("aria-label","Battery"),l.setAttribute("aria-valuemin","0"),l.setAttribute("aria-valuemax","100"),this.nodes.bar=l,l.innerHTML=`<svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="g-track" cx="60" cy="60" r="50" pathLength="360" />
      <circle class="g-fill" cx="60" cy="60" r="50" pathLength="360" />
      <line class="g-limit" x1="60" y1="4" x2="60" y2="18" />
    </svg>`;let s=i("div","g-centre");this.nodes.level=i("span","level"),this.nodes.gaugeIcon=i("span","g-icon"),s.append(this.nodes.level,this.nodes.gaugeIcon),l.append(s),this.nodes.fill=l.querySelector(".g-fill"),this.nodes.limit=l.querySelector(".g-limit");let p=i("div","readout");this.nodes.range=i("span","range"),this.nodes.charge=i("p","charge");let h=i("div","facts");this.nodes.cabin=i("span","fact"),this.nodes.outside=i("span","fact"),h.append(this.nodes.cabin,this.nodes.outside),p.append(i("span","r-label","Range"),this.nodes.range,this.nodes.charge,h),o.append(l,p);let g=i("div","actions");this.nodes.actions=g,this.nodes.error=i("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(a,n,o,i("hr","divider"),g,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}actions(){let e=this.e("lock","lock")?.state,t=e==="locked",a=ie(e),r=this.e("climate","climate")?.state,n=ie(r)&&r!=="off",d=this.e("switch","sentry_mode")?.state==="on",c=this.e("cover","charge_port_door")?.state==="open",o=(l,s,p,h={})=>()=>this.data.callService(l,s,{entity_id:p,...h});return[{id:"lock",label:!a?"Lock":t?"Locked":"Unlocked",glyph:!a?"mdi:lock-question":t?"mdi:lock":"mdi:lock-open-variant",active:t,run:o("lock",t?"unlock":"lock",this.eid("lock","lock")),confirm:t?"Tap again to unlock":void 0},{id:"climate",label:n?"Climate on":"Climate",glyph:"mdi:fan",active:n,run:o("climate",n?"turn_off":"turn_on",this.eid("climate","climate"))},{id:"sentry",label:"Sentry",glyph:"mdi:shield-car",active:d,run:o("switch",d?"turn_off":"turn_on",this.eid("switch","sentry_mode"))},{id:"port",label:c?"Port open":"Charge port",glyph:"mdi:ev-plug-type2",active:c,run:o("cover",c?"close_cover":"open_cover",this.eid("cover","charge_port_door"))},{id:"frunk",label:"Frunk",glyph:"mdi:car-select",run:o("cover","open_cover",this.eid("cover","frunk")),confirm:"Tap again to open the frunk"},this.data?.states[this.eid("binary_sensor","status")]?.state==="on"?{id:"utility",label:"Flash",glyph:"mdi:car-light-high",run:o("button","press",this.eid("button","flash_lights"))}:{id:"utility",label:"Wake",glyph:"mdi:power-sleep",run:o("button","press",this.eid("button","wake"))}]}async press(e){if(this.busy)return;if(e.confirm&&this.armed!==e.id){if(this.armed=e.id,this.armedTimer)clearTimeout(this.armedTimer);this.armedTimer=setTimeout(()=>{this.armed="",this.update()},ut),this.update();return}this.armed="",this.busy=e.id,this.setError(""),this.update();try{await e.run()}catch(t){let a=`${e.label} didn't go through: ${t?.message||"the car may be asleep"}`;this.setError(a),G(this,a)}finally{this.busy="",this.update()}}setError(e){if(!this.nodes.error)return;this.nodes.error.textContent=e,this.nodes.error.hidden=!e}renderActions(){let e=this.actions(),t=this.nodes.actions;for(let a of e){let r=this.actionButtons[a.id];if(!r){r=i("button","action"),r.type="button";let c=i("span","ring");c.append(_(a.glyph)),r.append(c,i("span","label")),t.append(r),this.actionButtons[a.id]=r}r.onclick=()=>void this.press(a);let n=this.armed===a.id;r.classList.toggle("active",!!a.active),r.classList.toggle("armed",n),r.querySelector("ha-icon")?.setAttribute("icon",a.glyph);let d=n&&a.confirm?"Confirm":a.label;r.querySelector(".label").textContent=d,r.setAttribute("aria-label",n&&a.confirm?a.confirm:a.label),r.setAttribute("aria-pressed",String(!!a.active)),r.disabled=!H(this.data)||!!this.busy&&this.busy!==a.id,r.classList.toggle("busy",this.busy===a.id)}}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes;if(!ie(this.data.states[this.eid("sensor","battery_level")]?.state))this.loadHistory();this.staleSince=1/0;let t=this.num("sensor","battery_level"),a=this.num("number","charge_limit"),r=this.e("sensor","battery_range"),n=this.num("sensor","battery_range"),d=r?.attributes.unit_of_measurement||"km",c=(this.e("sensor","charging")?.state??"").toLowerCase(),o=c==="charging"||c==="starting",l=this.e("binary_sensor","status")?.state,s=l==="on",p=this.e("lock","lock")?.state,h=p==="locked",g=this.e("switch","sentry_mode")?.state==="on",f=this.e("device_tracker","location")?.state;e.name.textContent=this.config.name||"Tesla";let b=[s?"Awake":l==="off"||this.staleSince<1/0?"Asleep":"Not reporting"];if(b.push(!ie(p)?"Lock state unknown":h?"Locked":"Unlocked"),g)b.push("Sentry on");if(this.staleSince<1/0){let v=new Date(this.staleSince),x=v.toDateString()===new Date().toDateString();b.push(`as of ${new Intl.DateTimeFormat(this.data.locale?.language||void 0,x?{hour:"2-digit",minute:"2-digit"}:{weekday:"short",hour:"2-digit",minute:"2-digit"}).format(v)}`)}e.status.textContent=b.join(" · "),e.card.classList.toggle("stale",this.staleSince<1/0),e.where.textContent=f==="home"?"Home":f==="not_home"?"Away":f?f.replace(/_/g," "):"",e.where.hidden=!f||f==="unknown"||f==="unavailable",e.car.classList.toggle("charging",o),e.car.classList.toggle("asleep",!s);let m=Math.max(0,Math.min(100,t??0));if(e.level.textContent=t!==void 0?String(Math.round(t)):"–",e.range.textContent=n!==void 0?`${Math.round(n)} ${d}`:"–",e.fill.style.strokeDasharray=`${m/100*270} 360`,e.bar.classList.toggle("low",t!==void 0&&t<=20),e.bar.classList.toggle("charging",o),e.gaugeIcon.replaceChildren(_(o?"mdi:lightning-bolt":t!==void 0&&t<=20?"mdi:battery-alert-variant-outline":"mdi:battery-high")),e.limit.style.display=a===void 0?"none":"",a!==void 0)e.limit.style.transform=`rotate(${-135+Math.max(0,Math.min(100,a))/100*270}deg)`;e.bar.setAttribute("aria-valuenow",String(Math.round(t??0))),e.bar.setAttribute("aria-valuetext",t!==void 0?`${Math.round(t)}%${a!==void 0?`, limit ${Math.round(a)}%`:""}`:"Unknown"),e.charge.textContent=this.chargeLine(c,a);let y=this.num("sensor","inside_temperature"),u=this.num("sensor","outside_temperature");e.cabin.textContent=y!==void 0?`Cabin ${Math.round(y)}°`:"",e.outside.textContent=u!==void 0?`Outside ${Math.round(u)}°`:"",e.cabin.hidden=y===void 0,e.outside.hidden=u===void 0,this.renderActions()}chargeLine(e,t){let a=t!==void 0?` · limit ${Math.round(t)}%`:"";if(e==="charging"||e==="starting"){let r=this.num("sensor","charger_power"),n=this.e("sensor","time_to_full_charge")?.state,d=n&&!Number.isNaN(Date.parse(n))?new Date(n).toLocaleTimeString(this.data?.locale?.language||void 0,{hour:"2-digit",minute:"2-digit"}):"";return["Charging",r?`${r} kW`:"",d?`full at ${d}`:""].filter(Boolean).join(" · ")}if(e==="complete")return`Charged${a}`;if(e==="stopped")return`Plugged in, not charging${a}`;if(e==="disconnected"||e==="no_power")return`Not plugged in${a}`;return a?`Charge limit ${Math.round(t)}%`:""}}function ie(e){return!!e&&e!=="unknown"&&e!=="unavailable"}var Ue=`:host {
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
`;var qe=[{key:"suction_level",label:"Suction",glyph:"mdi:fan",names:{quiet:"Quiet",standard:"Standard",strong:"Strong",turbo:"Turbo"}},{key:"mop_pad_humidity",label:"Water",glyph:"mdi:water-outline",names:{slightly_dry:"Slightly dry",moist:"Moist",wet:"Wet"}},{key:"cleaning_route",label:"Route",glyph:"mdi:vector-polyline",names:{quick:"Quick",standard:"Standard",intensive:"Intensive",deep:"Deep"}},{key:"mop_wash_level",label:"Mop wash",glyph:"mdi:water-sync",names:{deep:"Deep",daily:"Daily",water_saving:"Water saving"}}],Ge=[{value:"sweeping",label:"Vacuum",glyph:"mdi:broom"},{value:"mopping",label:"Mop",glyph:"mdi:water"},{value:"sweeping_and_mopping",label:"Both",glyph:"mdi:broom"},{value:"mopping_after_sweeping",label:"Then mop",glyph:"mdi:water-plus"}],ft={docked:"Docked",cleaning:"Cleaning",paused:"Paused",returning:"Heading home",idle:"Idle",error:"Needs attention",unavailable:"Unavailable"};function bt(e){let t=e;if(typeof e==="string")try{t=JSON.parse(e.replace(/'/g,'"').replace(/\bTrue\b/g,"true").replace(/\bFalse\b/g,"false").replace(/\bNone\b/g,"null"))}catch{return{}}if(!t||typeof t!=="object")return{};let a=(n)=>(Array.isArray(n)?n:[]).filter((d)=>d&&typeof d.id==="number"&&typeof d.name==="string").map((d)=>({id:d.id,name:d.name,icon:d.icon}));if(Array.isArray(t))return{"":a(t)};let r={};for(let[n,d]of Object.entries(t))r[n]=a(d);return r}class ce extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};roomChips=new Map;modeButtons=new Map;selected=new Set;busy=!1;mapSrc="";viewMap="";armedSwitch=0;waterDragging=!1;floorSig="";static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.entity?.startsWith("vacuum."))throw Error("Select a vacuum entity.");this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}static getStubConfig(e){return{entity:Object.keys(e.states).find((t)=>t.startsWith("vacuum."))||"vacuum.robot"}}get object(){return this.config.entity.split(".")[1]??""}e(e,t=""){return this.data?.states[t?`${e}.${this.object}_${t}`:this.config.entity]}currentMap(){return this.e("select","selected_map")?.state??""}maps(){let e=this.e("select","selected_map")?.attributes.options;return Array.isArray(e)?e.filter((t)=>t&&t!=="unavailable"):[]}viewed(){let e=this.currentMap();return this.viewMap&&this.viewMap!==e?this.viewMap:e}offFloor(){let e=this.currentMap();return!!this.viewMap&&!!e&&this.viewMap!==e}floorLabel(e){return this.config.floors?.[e]??e}camFor(e){let t=this.data?.states[`camera.${this.object}_map`];if(!e||e===this.currentMap())return t;let a=`camera.${this.object}_map_`;return Object.values(this.data?.states??{}).find((r)=>r.entity_id.startsWith(a)&&!r.entity_id.endsWith("_data")&&(r.attributes.map_name===e||r.attributes.friendly_name===e))??t}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.entity)return;let e=i("style");e.textContent=Ue+P;let t=i("article","vacuum light");this.nodes.card=t;let a=i("header"),r=i("div","titles");this.nodes.name=i("h2"),this.nodes.status=i("p","status"),r.append(this.nodes.name,this.nodes.status),this.nodes.battery=i("span","chip");let n=i("img","product");n.alt="",U(n,j("vacuum.webp")),a.append(r,this.nodes.battery,n),this.nodes.floors=i("div","floors"),this.nodes.floors.setAttribute("role","tablist"),this.nodes.floors.setAttribute("aria-label","Floors");let d=i("div","map"),c=i("img");c.alt="Cleaning map",c.decoding="async",this.nodes.map=c,this.nodes.mapEmpty=i("div","map-empty"),this.nodes.mapEmpty.append(_("mdi:map-outline"),i("span","","Map not available yet")),this.nodes.progress=i("div","progress"),this.nodes.rooms=i("div","pins"),this.nodes.rooms.setAttribute("role","group"),this.nodes.rooms.setAttribute("aria-label","Rooms to clean"),d.append(c,this.nodes.rooms,this.nodes.mapEmpty,this.nodes.progress),this.nodes.mapBox=d,c.addEventListener("load",()=>this.layoutMap()),d.addEventListener("click",(b)=>{if(b.target.closest(".pin"))return;this.pickAt(b)}),this.resize=new ResizeObserver(()=>this.layoutMap()),this.resize.observe(d);let o=i("div","rooms-head");this.nodes.roomsHint=i("span","hint"),this.nodes.clear=i("button","clear","Clear"),this.nodes.clear.type="button",this.nodes.clear.addEventListener("click",()=>{this.selected.clear(),this.update()}),o.append(this.nodes.roomsHint,this.nodes.clear);let l=i("div","modes");l.setAttribute("role","radiogroup"),l.setAttribute("aria-label","Cleaning mode");for(let b of Ge){let m=i("button","mode");m.type="button",m.setAttribute("role","radio"),m.append(_(b.glyph),i("span","",b.label)),m.addEventListener("click",()=>void this.setMode(b.value)),l.append(m),this.modeButtons.set(b.value,m)}this.nodes.modes=l;let s=i("div","settings");for(let b of qe){let m=i("button","setting");m.type="button";let y=i("span","setting-top");y.append(_(b.glyph),i("span","setting-label",b.label));let u=i("span","bars");u.setAttribute("aria-hidden","true"),m.append(y,i("span","setting-value"),u),m.addEventListener("click",()=>void this.stepSetting(b.key)),s.append(m),this.settingButtons.set(b.key,m)}this.nodes.settings=s;let p=i("div","water"),h=i("div","water-top");this.nodes.waterValue=i("span","water-value"),h.append(_("mdi:water-outline"),i("span","","Mop water"),this.nodes.waterValue);let g=i("input");g.type="range",g.min="1",g.max="32",g.step="1",g.setAttribute("aria-label","Mop water level"),g.addEventListener("input",()=>{this.waterDragging=!0,J(g),this.nodes.waterValue.textContent=`${g.value} of ${g.max}`}),g.addEventListener("change",()=>{this.waterDragging=!1,this.call("number","set_value",{entity_id:`number.${this.object}_wetness_level`,value:Number(g.value)})}),this.nodes.waterRange=g,this.nodes.waterHint=i("span","water-hint","Choose Mop, Both or Then mop to set the water"),p.append(h,g,this.nodes.waterHint),this.nodes.water=p;let f=i("div","actions");this.nodes.primary=i("button","primary"),this.nodes.primary.type="button",this.nodes.primary.addEventListener("click",()=>void this.primary()),this.nodes.dock=i("button","secondary"),this.nodes.dock.type="button",this.nodes.dock.append(_("mdi:home-import-outline"),i("span","","Dock")),this.nodes.dock.addEventListener("click",()=>void this.call("vacuum","return_to_base",{entity_id:this.config.entity})),f.append(this.nodes.primary,this.nodes.dock),this.nodes.error=i("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(a,this.nodes.floors,d,o,l,s,p,f,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,a){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{if(await this.data.callService(e,t,a),e==="dreame_vacuum")this.selected.clear()}catch(r){let n=`The vacuum didn't respond: ${r?.message||"try again"}`;this.setError(n),G(this,n)}finally{this.busy=!1,this.update()}}primary(){let e=this.e("vacuum")?.state;if(this.offFloor()&&e!=="cleaning"&&e!=="paused"){if(Date.now()-this.armedSwitch>4000){this.armedSwitch=Date.now(),this.update(),setTimeout(()=>this.update(),4100);return}this.armedSwitch=0;let t=this.viewMap;return this.call("select","select_option",{entity_id:`select.${this.object}_selected_map`,option:t}).then(()=>{this.viewMap="",this.mapSrc="",this.update()})}if(e==="cleaning")return this.call("vacuum","pause",{entity_id:this.config.entity});if(e==="paused")return this.call("vacuum","start",{entity_id:this.config.entity});if(this.selected.size)return this.call("dreame_vacuum","vacuum_clean_segment",{entity_id:this.config.entity,segments:[...this.selected]});return this.call("vacuum","start",{entity_id:this.config.entity})}settingButtons=new Map;stepSetting(e){let t=this.e("select",e),a=(t?.attributes.options??[]).filter((n)=>n!=="unavailable");if(!t||!a.length)return;let r=a[(a.indexOf(t.state)+1)%a.length];return this.call("select","select_option",{entity_id:`select.${this.object}_${e}`,option:r})}setMode(e){return this.call("select","select_option",{entity_id:`select.${this.object}_cleaning_mode`,option:e})}setError(e){if(!this.nodes.error)return;this.nodes.error.textContent=e,this.nodes.error.hidden=!e}resize;mapRooms=[];calib;readMapRooms(e){let t=this.camFor(this.viewed()),a=t?.attributes.rooms;this.calib=vt(t?.attributes.calibration_points);let r=new Map(e.map((n)=>[n.id,n]));this.mapRooms=a?Object.values(a).filter((n)=>Number.isFinite(n.x)).map((n)=>({id:n.room_id,name:r.get(n.room_id)?.name??n.name??`Room ${n.room_id}`,icon:r.get(n.room_id)?.icon??n.icon??"mdi:floor-plan",x:n.x,y:n.y,x0:Math.min(n.x0,n.x1),x1:Math.max(n.x0,n.x1),y0:Math.min(n.y0,n.y1),y1:Math.max(n.y0,n.y1)})):[]}layoutMap(){let e=this.nodes.mapBox,t=this.nodes.map;if(!e||!t.naturalWidth)return;let{clientWidth:a,clientHeight:r}=e,n=0,d=0,{naturalWidth:c,naturalHeight:o}=t;if(this.calib&&this.mapRooms.length){let h=this.mapRooms.flatMap((m)=>[this.calib.toImage(m.x0,m.y0),this.calib.toImage(m.x1,m.y1)]),g=h.map((m)=>m.x),f=h.map((m)=>m.y),b=18;n=Math.max(0,Math.min(...g)-18),d=Math.max(0,Math.min(...f)-18),c=Math.min(t.naturalWidth,Math.max(...g)+18)-n,o=Math.min(t.naturalHeight,Math.max(...f)+18)-d}let l=Math.min(a/c,r/o),s=(a-c*l)/2-n*l,p=(r-o*l)/2-d*l;Object.assign(t.style,{width:`${t.naturalWidth*l}px`,height:`${t.naturalHeight*l}px`,left:`${s}px`,top:`${p}px`}),this.mapScale={k:l,ox:s,oy:p};for(let h of this.mapRooms){let g=this.roomChips.get(h.id);if(!g||!this.calib)continue;let f=this.calib.toImage(h.x,h.y);g.style.left=`${s+f.x*l}px`,g.style.top=`${p+f.y*l}px`}}mapScale;pickAt(e){if(!this.calib||!this.mapScale||this.nodes.card.classList.contains("locked"))return;let t=this.nodes.mapBox.getBoundingClientRect(),a=(e.clientX-t.left-this.mapScale.ox)/this.mapScale.k,r=(e.clientY-t.top-this.mapScale.oy)/this.mapScale.k,n=this.calib.toVacuum(a,r),d=this.mapRooms.filter((c)=>n.x>=c.x0&&n.x<=c.x1&&n.y>=c.y0&&n.y<=c.y1).sort((c,o)=>(c.x1-c.x0)*(c.y1-c.y0)-(o.x1-o.x0)*(o.y1-o.y0))[0];if(!d)return;this.toggleRoom(d.id)}toggleRoom(e){if(this.selected.has(e))this.selected.delete(e);else this.selected.add(e);this.update()}renderRooms(e,t,a){this.readMapRooms(e);let r=this.mapRooms.length&&this.calib?this.mapRooms:[],n=new Set(r.map((d)=>d.id));for(let[d,c]of this.roomChips)if(!n.has(d))c.remove(),this.roomChips.delete(d);for(let d of[...this.selected])if(!e.some((c)=>c.id===d))this.selected.delete(d);for(let d of r){let c=this.roomChips.get(d.id);if(!c){c=i("button","pin"),c.type="button";let l=i("span","pin-dot");l.innerHTML='<svg viewBox="3 3 18 18" aria-hidden="true"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" fill="currentColor"/></svg>',c.append(l,i("span","pin-label",d.name)),c.addEventListener("click",()=>this.toggleRoom(d.id)),this.nodes.rooms.append(c),this.roomChips.set(d.id,c)}let o=this.selected.has(d.id);c.classList.toggle("selected",o),c.classList.toggle("here",!!t&&t===d.name),c.setAttribute("aria-pressed",String(o)),c.setAttribute("aria-label",`${d.name}${o?", selected":""}`),c.disabled=a}this.nodes.card.classList.toggle("locked",a),this.layoutMap()}renderFloors(){let e=this.nodes.floors,t=this.maps();if(e.hidden=t.length<2,t.length<2)return;let a=this.currentMap(),r=this.viewed(),n=t.join("|")+"#"+a+"#"+r+"#"+JSON.stringify(this.config.floors||{});if(n===this.floorSig)return;this.floorSig=n,e.replaceChildren(...t.map((d)=>{let c=i("button","floor");if(c.type="button",c.setAttribute("role","tab"),c.setAttribute("aria-selected",String(d===r)),c.classList.toggle("selected",d===r),d===a){let o=i("span","here-dot");o.title="Dusty is here",c.append(o)}return c.append(i("span","",this.floorLabel(d))),c.addEventListener("click",()=>{this.viewMap=d===this.currentMap()?"":d,this.armedSwitch=0,this.selected.clear(),this.update()}),c}))}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=this.e("vacuum"),a=t?.state??"unavailable",r=Number.parseFloat(this.e("sensor","battery_level")?.state??t?.attributes.battery_level??""),n=this.e("binary_sensor","charging_state")?.state==="on",d=this.e("sensor","current_room")?.state??"",c=a==="cleaning"||a==="returning",o=a==="paused";e.name.textContent=this.config.name||"Robot vacuum";let l=a==="cleaning"&&d&&d!=="unknown"?` · ${d}`:"";e.status.textContent=(ft[a]??X(a))+l,e.battery.textContent=Number.isFinite(r)?`${Math.round(r)}%${n?" ⚡":""}`:"",e.battery.hidden=!Number.isFinite(r),this.renderFloors();let s=this.camFor(this.viewed()),p=s?.attributes.entity_picture??"",h=!p?"":p.startsWith("data:")?p:`${p}${p.includes("?")?"&":"?"}t=${encodeURIComponent(s.state)}`;if(h!==this.mapSrc)this.mapSrc=h,e.map.src=h||"";e.map.hidden=!h,e.mapEmpty.hidden=!!h;let g=this.e("sensor","cleaned_area")?.state,f=this.e("sensor","cleaning_time")?.state,b=c||o?[g&&g!=="unknown"?`${g} m²`:"",f&&f!=="unknown"?`${f} min`:""].filter(Boolean):[];e.progress.textContent=b.join(" · "),e.progress.hidden=!b.length;let m=bt(t?.attributes.rooms),y=this.viewed(),u=m[y]??m[""]??Object.values(m)[0]??[],v=this.offFloor();if(v)this.selected.clear();this.renderRooms(u,v?"":d,c||this.busy||v);let x=u.filter((A)=>this.selected.has(A.id)).map((A)=>A.name);e.roomsHint.textContent=v?`${u.map((A)=>A.name).join(" · ")||this.floorLabel(y)}. Dusty is on ${this.floorLabel(this.currentMap())}.`:x.length?x.join(", "):this.mapRooms.length?"Tap rooms on the map to clean just those":"",e.clear.hidden=!x.length;let w=this.e("select","cleaning_mode")?.state??"",C=this.e("select","cleaning_mode")?.attributes.options??Ge.map((A)=>A.value);for(let[A,R]of this.modeButtons)R.hidden=!C.includes(A),R.classList.toggle("selected",w===A),R.setAttribute("aria-checked",String(w===A)),R.disabled=c||this.busy||!H(this.data);let M=w!=="mopping",k=w!=="sweeping";for(let A of qe){let R=this.settingButtons.get(A.key),S=this.e("select",A.key),F=(S?.attributes.options??[]).filter((Y)=>Y!=="unavailable"),D=F.indexOf(S?.state??""),Z=A.key==="suction_level"?M:A.key==="mop_pad_humidity"||A.key==="mop_wash_level"?k:!0,ae=A.key==="mop_pad_humidity"&&!!this.e("number","wetness_level");R.hidden=!S||!F.length||!Z||ae;let ne=D>=0?A.names[F[D]]??F[D].replace(/_/g," "):"–";R.querySelector(".setting-value").textContent=ne;let ee=R.querySelector(".bars");if(ee.childElementCount!==F.length)ee.replaceChildren(...F.map(()=>i("i")));[...ee.children].forEach((Y,rt)=>Y.classList.toggle("on",rt<=D));let be=F.length?F[(D+1)%F.length]:"";R.setAttribute("aria-label",`${A.label}: ${ne}. Change to ${A.names[be]??be.replace(/_/g," ")}`),R.disabled=this.busy||!H(this.data)||S?.state==="unavailable"}e.settings.hidden=[...this.settingButtons.values()].every((A)=>A.hidden);let L=this.e("number","wetness_level");if(e.water.hidden=!L,L){let A=L.state!=="unavailable"&&L.state!=="unknown",R=e.waterRange;if(R.min=String(L.attributes.min??1),R.max=String(L.attributes.max??32),!this.waterDragging&&A)R.value=L.state;if(R.disabled=!A||this.busy||c||!H(this.data),J(R),!this.waterDragging)e.waterValue.textContent=A?`${Math.round(Number(R.value))} of ${R.max}`:"";e.waterHint.hidden=A,e.water.classList.toggle("off",!A)}let T=e.primary,z=this.offFloor()&&!c&&!o,I=z&&Date.now()-this.armedSwitch<=4000,E=a==="cleaning"?"Pause":o?"Resume":z?I?`Tap again: Dusty is on ${this.floorLabel(this.viewMap)}`:`Switch to ${this.floorLabel(this.viewMap)}`:this.selected.size?`Clean ${this.selected.size} room${this.selected.size>1?"s":""}`:"Clean all",N=a==="cleaning"?"mdi:pause":z?"mdi:swap-vertical":"mdi:play";T.replaceChildren(_(N),i("span","",E)),T.classList.toggle("armed",I),T.disabled=this.busy||!H(this.data)||a==="unavailable"||a==="returning",e.dock.disabled=this.busy||!H(this.data)||a==="docked"||a==="returning";let V=this.e("sensor","error")?.state;if(!this.busy&&V&&!/^no.?error$/i.test(V)&&V!=="unknown"&&V!=="unavailable")this.setError(X(V));else if(!this.busy&&e.error.textContent&&!e.error.textContent.startsWith("The vacuum didn't"))this.setError("")}}function vt(e){if(!Array.isArray(e)||e.length<3)return;let[t,a,r]=e,n=a.vacuum.x-t.vacuum.x,d=r.vacuum.y-t.vacuum.y;if(!n||!d)return;let c=(a.map.x-t.map.x)/n,o=(a.map.y-t.map.y)/n,l=(r.map.x-t.map.x)/d,s=(r.map.y-t.map.y)/d,p=c*s-l*o;return{toImage:(h,g)=>({x:t.map.x+c*(h-t.vacuum.x)+l*(g-t.vacuum.y),y:t.map.y+o*(h-t.vacuum.x)+s*(g-t.vacuum.y)}),toVacuum:(h,g)=>{let f=h-t.map.x,b=g-t.map.y;return{x:t.vacuum.x+(s*f-l*b)/p,y:t.vacuum.y+(-o*f+c*b)/p}}}}var Ke=`:host {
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
`;var yt={left:0.833,top:1.689,width:98.333,height:90.203},wt=[["Netflix","Netflix"],["YouTube AdFree","YouTube"],["YouTube","YouTube"],["Prime Video","Prime"],["Disney+","Disney+"],["Apple TV","Apple TV"],["NOW","NOW"],["Live TV","Live TV"]],kt=new Set(["a","an","and","of","the","in","on","at","to","for","with","by","or"]);function _t(e){return e.replace(/\.webp$/i,"").replace(/^\d+-/,"").split("-").map((t,a)=>a>0&&kt.has(t)?t:t.charAt(0).toUpperCase()+t.slice(1)).join(" ")}class pe extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};busy=!1;dailyDay="";setVolume=oe((e)=>void this.call("volume_set",{volume_level:e/100}));static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.entity?.startsWith("media_player."))throw Error("Select the TV media player.");this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}get tv(){return this.data?.states[this.config.entity]}get site(){return(this.config.daily||"").replace(/\/$/,"")}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.entity)return;let e=i("style");e.textContent=Ke+P;let t=i("article","tv light");this.nodes.card=t;let a=i("header"),r=i("div","titles");this.nodes.name=i("h2"),this.nodes.status=i("p","status"),r.append(this.nodes.name,this.nodes.status),this.nodes.power=i("button","power"),this.nodes.power.type="button",this.nodes.power.append(_("mdi:power")),this.nodes.power.addEventListener("click",()=>void this.togglePower()),a.append(r,this.nodes.power);let n=i("div","set"),d=i("div","frame drawn"),c=i("img","photo");c.alt="",c.hidden=!0;let o=i("div","screen"),l=j("tv.webp");te(l).then((f)=>{if(!f)return;let b=this.config.screen??yt;c.src=l,c.hidden=!1,d.classList.remove("drawn"),o.style.left=`${b.left}%`,o.style.top=`${b.top}%`,o.style.width=`${b.width}%`,o.style.height=`${b.height}%`});let s=i("img","art");s.alt="",s.decoding="async",s.addEventListener("error",()=>{s.hidden=!0}),s.addEventListener("load",()=>{s.hidden=!1}),this.nodes.art=s,o.append(s),d.append(c,o),n.append(d),this.nodes.caption=i("a","caption"),this.nodes.caption.href=this.site,this.nodes.caption.target="_blank",this.nodes.caption.rel="noopener",n.append(this.nodes.caption);let p=i("div","controls");this.nodes.mute=i("button","round"),this.nodes.mute.type="button",this.nodes.mute.addEventListener("click",()=>void this.call("volume_mute",{is_volume_muted:!this.tv?.attributes.is_volume_muted}));let h=i("input","volume");h.type="range",h.min="0",h.max="100",h.setAttribute("aria-label","Volume"),h.addEventListener("input",()=>{this.nodes.volumeLabel.textContent=`${h.value}%`,J(h),this.setVolume(Number(h.value))}),h.addEventListener("change",()=>this.setVolume(Number(h.value),!0)),this.nodes.volume=h,this.nodes.volumeLabel=i("span","volume-label"),this.nodes.play=i("button","round"),this.nodes.play.type="button",this.nodes.play.addEventListener("click",()=>void this.call("media_play_pause")),p.append(this.nodes.mute,h,this.nodes.volumeLabel,this.nodes.play);let g=i("select","source");g.setAttribute("aria-label","Source"),g.addEventListener("change",()=>{if(g.value)this.call("select_source",{source:g.value})}),this.nodes.source=g,this.nodes.apps=i("div","apps"),this.nodes.error=i("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(a,n,p,this.nodes.apps,g,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance(),this.loadDaily()}async loadDaily(){let e=new Date().toISOString().slice(0,10);if(e===this.dailyDay)return;if(!this.site){this.nodes.caption.hidden=!0,this.nodes.art.hidden=!0,this.dailyDay=e;return}this.dailyDay=e,this.nodes.art.src=`${this.site}/latest.webp?d=${e}`,this.nodes.caption.textContent="Two of a Kind";try{let a=await(await fetch(`${this.site}/history.json?d=${e}`,{cache:"no-store"})).json(),r=a[a.length-1];if(r?.file)this.nodes.caption.textContent=`Two of a Kind · ${_t(r.file)}`}catch{}}async call(e,t={}){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService("media_player",e,{entity_id:this.config.entity,...t})}catch(a){let r=`The TV didn't respond: ${a?.message||"try again"}`;this.setError(r),G(this,r)}finally{this.busy=!1,this.update()}}togglePower(){return this.call(this.tv?.state==="off"||this.tv?.state==="unavailable"?"turn_on":"turn_off")}setError(e){if(!this.nodes.error)return;this.nodes.error.textContent=e,this.nodes.error.hidden=!e}update(){if(!this.nodes.card||!this.data)return;this.loadDaily();let e=this.nodes,t=this.tv,a=t?.state??"unavailable",r=a!=="off"&&a!=="unavailable"&&a!=="standby",n=t?.attributes??{};e.name.textContent=this.config.name||"TV";let d=n.media_title||n.app_name||n.source;e.status.textContent=r?["On",d].filter(Boolean).join(" · "):a==="unavailable"?"Unavailable":"Off",e.card.classList.toggle("on",r),e.power.classList.toggle("active",r),e.power.setAttribute("aria-label",r?"Turn the TV off":"Turn the TV on"),e.power.setAttribute("aria-pressed",String(r)),e.power.disabled=this.busy||!H(this.data)||a==="unavailable";let c=Math.round(Number(n.volume_level??0)*100),o=e.volume,l=this.root.activeElement===o||o.matches(":active");if(!l)o.value=String(c);e.volumeLabel.textContent=`${l?o.value:c}%`,o.disabled=!r||!H(this.data);let s=!!n.is_volume_muted;e.mute.replaceChildren(_(s?"mdi:volume-off":"mdi:volume-high")),e.mute.setAttribute("aria-label",s?"Unmute":"Mute"),e.mute.disabled=!r||this.busy;let p=a==="playing";e.play.replaceChildren(_(p?"mdi:pause":"mdi:play")),e.play.setAttribute("aria-label",p?"Pause":"Play"),e.play.disabled=!r||this.busy;let h=n.source_list??[],g=e.source,f=h.join("|");if(g.dataset.sig!==f){g.dataset.sig=f;let v=i("option","","More sources");v.value="",v.disabled=!0,g.replaceChildren(v,...h.map((x)=>{let w=i("option","",x);return w.value=x,w}))}g.hidden=!h.length;let b=wt.filter(([v])=>h.includes(v)),m=new Set,y=b.filter(([,v])=>m.has(v)?!1:(m.add(v),!0)),u=y.map(([v])=>v).join("|");if(e.apps.dataset.sig!==u)e.apps.dataset.sig=u,e.apps.replaceChildren(...y.map(([v,x])=>{let w=i("button","app",x);return w.type="button",w.dataset.source=v,w.addEventListener("click",()=>void this.call("select_source",{source:v})),w}));for(let v of e.apps.querySelectorAll(".app"))v.classList.toggle("selected",v.dataset.source===n.source),v.disabled=!r||this.busy;e.apps.hidden=!y.length,ye(this.root),g.value=n.source&&h.includes(n.source)&&!y.some(([v])=>v===n.source)?n.source:"",g.disabled=!r||this.busy}}var Ye=`:host {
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
`;var Mt={intensiv_70:"Intensive 70°",auto_2:"Auto",eco_50:"Eco 50°",pre_rinse:"Pre-rinse",quick_65:"Quick 65°",quick_45:"Quick 45°",machine_care:"Machine care",glas_40:"Glass 40°",night_wash:"Silence"},Lt=[["extra_dry","Extra dry","mdi:weather-sunny"],["vario_speed","Speed+","mdi:fast-forward"],["intensive_zone","Intensive zone","mdi:arrow-collapse-down"],["hygiene","Hygiene+","mdi:shield-check-outline"]],Xe={inactive:"Off",ready:"Ready",delayedstart:"Delayed start",run:"Washing",pause:"Paused",actionrequired:"Needs attention",finished:"Finished",error:"Error",aborting:"Stopping"},Te=4000;function Je(e){let t=e.replace(/^.*_program_/,"");return Mt[t]??t.replace(/_/g," ").replace(/^./,(a)=>a.toUpperCase())}class he extends HTMLElement{root=this.attachShadow({mode:"open"});config={prefix:""};data;nodes={};optionButtons=[];busy=!1;confirmStop=0;confirmTimer;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.prefix)throw Error('Set the dishwasher entity prefix, e.g. "dishwasher".');this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}disconnectedCallback(){if(this.confirmTimer)clearTimeout(this.confirmTimer)}getCardSize(){return 5}getGridOptions(){return{columns:12,rows:4,min_columns:6,min_rows:3}}eid(e,t){return`${e}.${this.config.prefix}_${t}`}e(e,t){return this.data?.states[this.eid(e,t)]}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.prefix)return;let e=i("style");e.textContent=Ye+P;let t=i("article","dishwasher light");this.nodes.card=t;let a=i("header"),r=i("div","ring");r.setAttribute("role","img"),this.nodes.ring=r;let n=i("span","ring-icon");n.append(_("mdi:dishwasher")),this.nodes.percent=i("span","ring-percent"),r.append(n,this.nodes.percent);let d=i("div","titles");this.nodes.name=i("h2"),this.nodes.status=i("p","status"),this.nodes.detail=i("p","detail"),d.append(this.nodes.name,this.nodes.status,this.nodes.detail),this.nodes.door=i("span","chip");let c=i("img","product"),o=i("span","product-fallback");o.append(_("mdi:dishwasher")),U(c,j("dishwasher.webp"),o),c.alt="",a.append(r,d,this.nodes.door);let l=i("div","stage");l.append(c,o),this.nodes.programs=i("div","programs"),this.nodes.programs.setAttribute("role","radiogroup"),this.nodes.programs.setAttribute("aria-label","Program");let s=i("div","options");for(let[h,g,f]of Lt){let b=i("button","option");b.type="button",b.append(_(f),i("span","",g)),b.addEventListener("click",()=>{let m=this.e("switch",h)?.state==="on";this.call("switch",m?"turn_off":"turn_on",{entity_id:this.eid("switch",h)})}),this.optionButtons.push({key:h,button:b}),s.append(b)}this.nodes.options=s;let p=i("div","actions");this.nodes.start=i("button","primary"),this.nodes.start.type="button",this.nodes.start.addEventListener("click",()=>void this.start()),this.nodes.stop=i("button","secondary"),this.nodes.stop.type="button",this.nodes.stop.addEventListener("click",()=>void this.stop()),p.append(this.nodes.start,this.nodes.stop),this.nodes.error=i("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(a,l,this.nodes.programs,s,p,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,a){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService(e,t,a)}catch(r){let n=`The dishwasher didn't respond: ${r?.message||"try again"}`;this.setError(n),G(this,n)}finally{this.busy=!1,this.update()}}selected(){return this.e("select","selected_program")?.state??""}start(){let e=this.selected();if(!e||e==="unknown"){this.setError("Pick a program first.");return}return this.call("select","select_option",{entity_id:this.eid("select","active_program"),option:e})}stop(){if(Date.now()-this.confirmStop>Te){if(this.confirmStop=Date.now(),this.confirmTimer)clearTimeout(this.confirmTimer);this.confirmTimer=setTimeout(()=>{this.confirmStop=0,this.update()},Te),this.update();return}return this.confirmStop=0,this.call("button","press",{entity_id:this.eid("button","stop_program")})}setError(e){if(!this.nodes.error)return;this.nodes.error.textContent=e,this.nodes.error.hidden=!e}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=H(this.data),a=this.e("sensor","operation_state")?.state??"unavailable",r=a==="run"||a==="pause"||a==="delayedstart"||a==="aborting",n=Number(this.e("sensor","program_progress")?.state),d=Number.isFinite(n)?Math.max(0,Math.min(100,n)):r?0:a==="finished"?100:NaN,c=new Date(this.e("sensor","program_finish_time")?.state??""),o=this.e("sensor","door")?.state,l=this.e("binary_sensor","remote_start")?.state==="on",s=this.e("select","active_program")?.state;e.name.textContent=this.config.name||"Dishwasher",e.card.dataset.state=a,e.status.textContent=[Xe[a]??(a==="unavailable"?"Unavailable":a),r&&s&&s!=="unknown"?Je(s):""].filter(Boolean).join(" · ");let p="";if(r&&!Number.isNaN(c.getTime())){let x=Math.max(0,Math.round((c.getTime()-Date.now())/60000)),w=new Intl.DateTimeFormat(this.data.locale?.language||navigator.language,{hour:"2-digit",minute:"2-digit"}).format(c);p=`${x>=60?`${Math.floor(x/60)}h ${x%60}m`:`${x} min`} left · done at ${w}`}else if(a==="finished")p="Ready to unload";else if(!r&&!l&&a!=="unavailable")p="Turn on Remote Start on the dishwasher to start it from here";e.detail.textContent=p,e.detail.hidden=!p;let h=Number.isNaN(d)?0:d;e.ring.style.setProperty("--p",String(h)),e.ring.classList.toggle("show-percent",r&&!Number.isNaN(d)),e.ring.hidden=!r&&a!=="finished",e.percent.textContent=`${Math.round(h)}%`,e.ring.setAttribute("aria-label",r?`${Math.round(h)}% done`:Xe[a]??a),e.door.textContent=o==="open"?"Door open":o==="locked"?"Locked":o==="closed"?"Door closed":"",e.door.hidden=!e.door.textContent,e.door.classList.toggle("warn",o==="open");let g=this.e("select","selected_program"),f=g?.attributes.options??[],b=f.join("|");if(e.programs.dataset.sig!==b)e.programs.dataset.sig=b,e.programs.replaceChildren(...f.map((x)=>{let w=i("button","program",Je(x));return w.type="button",w.dataset.option=x,w.setAttribute("role","radio"),w.addEventListener("click",()=>void this.call("select","select_option",{entity_id:this.eid("select","selected_program"),option:x})),w}));let m=r&&s&&s!=="unknown"?s:g?.state;for(let x of e.programs.querySelectorAll(".program")){let w=x.dataset.option===m;x.classList.toggle("selected",w),x.setAttribute("aria-checked",String(w)),x.disabled=r||this.busy||!t}e.programs.hidden=!f.length;for(let{key:x,button:w}of this.optionButtons){let C=this.e("switch",x);w.hidden=!C;let M=C?.state==="on";w.classList.toggle("selected",M),w.setAttribute("aria-pressed",String(M)),w.disabled=r||this.busy||!t||!C||C.state==="unavailable"}let y=e.start;y.replaceChildren(_(r?"mdi:progress-clock":"mdi:play"),i("span","",r?a==="pause"?"Paused":"Running":"Start")),y.disabled=r||this.busy||!t||!l||o==="open"||a==="unavailable";let u=Date.now()-this.confirmStop<Te,v=e.stop;v.replaceChildren(_("mdi:stop"),i("span","",u?"Tap to stop":"Stop")),v.classList.toggle("confirm",u),v.disabled=!r||this.busy||!t}}var Qe=`:host {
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

`;var Tt={running:"Printing",pause:"Paused",finish:"Finished",failed:"Failed",idle:"Idle",prepare:"Preparing",slicing:"Slicing",init:"Starting",offline:"Offline",unknown:"Unknown"},Et=new Set(["running","pause","prepare","slicing","init"]),Ee=4000,$t=1e4;function $e(e){return e.replace(/_/g," ").replace(/^./,(t)=>t.toUpperCase())}function zt(e){return e&&/^#[0-9a-f]{6}/i.test(e)&&!/^#[0-9a-f]{6}00$/i.test(e)?e.slice(0,7):""}class ge extends HTMLElement{root=this.attachShadow({mode:"open"});config={prefix:""};data;nodes={};busy=!1;confirmStop=0;confirmTimer;cameraTimer;showModel=!1;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.prefix)throw Error('Set the printer entity prefix, e.g. "p1s_01p00a3b0800406".');this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update(),this.cameraTimer=setInterval(()=>this.refreshCamera(),$t)}disconnectedCallback(){if(this.confirmTimer)clearTimeout(this.confirmTimer);if(this.cameraTimer)clearInterval(this.cameraTimer)}getCardSize(){return 5}getGridOptions(){return{columns:12,rows:4,min_columns:6,min_rows:3}}eid(e,t){return`${e}.${this.config.prefix}_${t}`}e(e,t){return this.data?.states[this.eid(e,t)]}st(e){return this.e("sensor",e)?.state}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.prefix)return;let e=i("style");e.textContent=Qe+P;let t=i("article","printer light");this.nodes.card=t;let a=i("header"),r=i("div","titles");this.nodes.name=i("h2"),this.nodes.status=i("p","status"),this.nodes.detail=i("p","detail"),r.append(this.nodes.name,this.nodes.status,this.nodes.detail),this.nodes.chip=i("span","chip");let n=i("img","product");n.alt="",U(n,j("printer.webp")),a.append(r,this.nodes.chip,n);let d=i("button","stage");d.type="button",d.addEventListener("click",()=>{this.showModel=!this.showModel,this.update()}),this.nodes.stage=d,this.nodes.view=i("img","view"),this.nodes.view.alt="",this.nodes.badge=i("span","badge"),d.append(this.nodes.view,this.nodes.badge);let c=i("div","progress"),o=i("div","bar");this.nodes.fill=i("div","fill"),o.append(this.nodes.fill);let l=i("div","meta");this.nodes.pct=i("span","pct"),this.nodes.layers=i("span","layers"),l.append(this.nodes.pct,this.nodes.layers),c.append(l,o),this.nodes.progress=c;let s=i("div","temps");for(let[b,m,y]of[["nozzle","Nozzle","mdi:printer-3d-nozzle-heat-outline"],["bed","Bed","mdi:radiator"]]){let u=i("div","temp"),v=i("span","temp-label");v.append(_(y),i("span","",m)),this.nodes[`${b}Value`]=i("span","temp-value"),this.nodes[`${b}Target`]=i("span","temp-target");let x=i("span","temp-reading");x.append(this.nodes[`${b}Value`],this.nodes[`${b}Target`]),u.append(v,x),s.append(u)}this.nodes.ams=i("div","ams"),this.nodes.ams.setAttribute("aria-label","Filament");let p=i("div","actions"),h=(b,m,y,u)=>{let v=i("button",`round ${b}`);v.type="button",v.setAttribute("aria-label",y),v.title=y,v.append(_(m)),v.addEventListener("click",u);let x=i("div","action");return x.append(v,i("span","action-label",y)),p.append(x),v};this.nodes.light=h("light-btn","mdi:lightbulb-outline","Light",()=>{let b=this.e("light","chamber_light")?.state==="on";this.call("light",b?"turn_off":"turn_on",{entity_id:this.eid("light","chamber_light")})}),this.nodes.camera=h("camera-btn","mdi:cctv","Camera",()=>O(this,this.eid("camera","camera"))),this.nodes.pause=h("pause-btn","mdi:pause","Pause",()=>{let b=this.st("print_status")==="pause";this.call("button","press",{entity_id:this.eid("button",b?"resume_printing":"pause_printing")})}),this.nodes.stop=h("stop-btn","mdi:stop","Stop",()=>void this.stop()),this.nodes.error=i("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0;let g=i("div","body"),f=i("div","side");f.append(c,s,this.nodes.ams),g.append(d,f),t.append(a,g,p,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,a){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService(e,t,a)}catch(r){let n=`The printer didn't respond: ${r?.message||"try again"}`;this.setError(n),G(this,n)}finally{this.busy=!1,this.update()}}stop(){if(Date.now()-this.confirmStop>Ee){if(this.confirmStop=Date.now(),this.confirmTimer)clearTimeout(this.confirmTimer);this.confirmTimer=setTimeout(()=>{this.confirmStop=0,this.update()},Ee),this.update();return}return this.confirmStop=0,this.call("button","press",{entity_id:this.eid("button","stop_printing")})}setError(e){if(!this.nodes.error)return;this.nodes.error.textContent=e,this.nodes.error.hidden=!e}refreshCamera(){let e=this.nodes.view;if(!e||e.dataset.kind!=="camera"||document.hidden)return;let t=this.e("camera","camera")?.attributes.entity_picture;if(t)e.src=`${t}${t.includes("?")?"&":"?"}t=${Date.now()}`}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=H(this.data),a=this.st("print_status")??"unavailable",r=this.e("binary_sensor","online")?.state!=="off"&&a!=="offline"&&a!=="unavailable",n=Et.has(a),d=this.st("current_stage")??"idle",c=this.st("task_name"),o=!!c&&!["unknown","unavailable",""].includes(c),l=Math.max(0,Math.min(100,Number(this.st("print_progress"))||0)),s=Number(this.st("current_layer")),p=Number(this.st("total_layer_count")),h=new Date(this.st("end_time")??""),g=Number(this.st("remaining_time")),f=this.data.locale?.language||navigator.language;e.card.dataset.state=a,e.name.textContent=this.config.name||this.st("printer_name")||"Printer";let b=Tt[a]??$e(a);e.status.textContent=[r?b:"Offline",o&&a!=="idle"?c:""].filter(Boolean).join(" · ");let m="";if(n&&a!=="pause"){let S=Number.isFinite(g)?Math.round(g*60):NaN,F=!Number.isNaN(h.getTime())?new Intl.DateTimeFormat(f,{hour:"2-digit",minute:"2-digit"}).format(h):"";if(a==="running"&&Number.isFinite(S)&&S>0)m=`${S>=60?`${Math.floor(S/60)}h ${S%60}m`:`${S} min`} left${F?` · done at ${F}`:""}`;else if(d!=="idle")m=$e(d)}else if(a==="pause")m=d.startsWith("paused_")?$e(d.replace(/^paused_/,"")):"Paused";else if(a==="finish"&&!Number.isNaN(h.getTime()))m=`Finished at ${new Intl.DateTimeFormat(f,{hour:"2-digit",minute:"2-digit"}).format(h)}`;else if(a==="finish")m="Ready for the next print";else if(r)m="Ready to print";e.detail.textContent=m,e.detail.hidden=!m;let y=this.e("binary_sensor","hms_errors")?.state==="on"||this.e("binary_sensor","print_error")?.state==="on";e.chip.textContent=y?"Needs attention":r?"":"Offline",e.chip.hidden=!e.chip.textContent,e.chip.classList.toggle("warn",y);let u=this.e("camera","camera"),v=this.e("image","cover_image"),x=n&&!!u&&u.state!=="unavailable"&&!this.showModel,w=o?v?.attributes.entity_picture:void 0,C=x?u?.attributes.entity_picture:w,M=e.view,k=x?"camera":"model";if(C){if(M.dataset.kind!==k||k==="model"&&M.dataset.src!==C)M.dataset.kind=k,M.dataset.src=C,M.src=k==="camera"?`${C}${C.includes("?")?"&":"?"}t=${Date.now()}`:C}else M.removeAttribute("src"),delete M.dataset.kind,delete M.dataset.src;M.hidden=!C,e.stage.classList.toggle("camera",x),e.stage.hidden=!C,e.badge.textContent=x?"Live":C&&n?"Model":"",e.badge.hidden=!e.badge.textContent,e.stage.setAttribute("aria-label",x?"Camera. Tap to show the model":"Model preview"),e.stage.disabled=!n;let L=n||a==="finish";e.progress.hidden=!L,e.fill.style.width=`${a==="finish"?100:l}%`,e.pct.textContent=`${Math.round(a==="finish"?100:l)}%`,e.layers.textContent=Number.isFinite(s)&&Number.isFinite(p)&&p>0?`Layer ${s} of ${p}`:"";for(let S of["nozzle","bed"]){let F=Number(this.st(`${S}_temperature`)),D=Number(this.st(`${S}_target_temperature`));e[`${S}Value`].textContent=Number.isFinite(F)?`${Math.round(F)}°`:"–",e[`${S}Target`].textContent=Number.isFinite(D)&&D>0?`→ ${Math.round(D)}°`:"",e[`${S}Value`].parentElement.parentElement.classList.toggle("heating",Number.isFinite(D)&&D>0)}let T=[1,2,3,4].map((S)=>this.e("sensor",`ams_1_tray_${S}`)).filter(Boolean),z=this.e("sensor","externalspool_external_spool"),I=T.length?T:z?[z]:[],E=I.map((S)=>`${S.state}|${S.attributes.color}|${S.attributes.active}|${S.attributes.remain}`).join(";");if(e.ams.dataset.sig!==E)e.ams.dataset.sig=E,e.ams.replaceChildren(...I.map((S,F)=>{let D=S.attributes,Z=D.empty===!0||S.state==="Empty",ae=i("div",`slot${Z?" empty":""}${D.active?" active":""}`),ne=i("span","swatch"),ee=zt(D.color);if(ee)ne.style.setProperty("--c",ee);let be=Z?"Empty":String(D.name||S.state).replace(/^Bambu\s+/,""),Y=Number(D.remain);return ae.append(ne,i("span","slot-name",be),i("span","slot-meta",Z?`Slot ${D.slot??F+1}`:Y>=0?`${Y}%`:String(D.type||""))),ae.title=Z?`Slot ${D.slot??F+1}: empty`:`${D.name||S.state}${Y>=0?`, ${Y}% left`:""}`,ae}));e.ams.hidden=!I.length;let N=this.e("light","chamber_light");e.light.parentElement.hidden=!N,e.light.classList.toggle("lit",N?.state==="on"),e.light.setAttribute("aria-pressed",String(N?.state==="on")),e.light.disabled=!t||this.busy||!N||N.state==="unavailable",e.camera.parentElement.hidden=!u;let V=!!this.e("button","pause_printing")||!!this.e("button","resume_printing");e.pause.parentElement.hidden=!V||!n;let A=a==="pause";e.pause.replaceChildren(_(A?"mdi:play":"mdi:pause")),e.pause.parentElement.querySelector(".action-label").textContent=A?"Resume":"Pause",e.pause.disabled=!t||this.busy;let R=Date.now()-this.confirmStop<Ee;e.stop.parentElement.hidden=!this.e("button","stop_printing")||!n,e.stop.classList.toggle("confirm",R),e.stop.parentElement.querySelector(".action-label").textContent=R?"Tap again":"Stop",e.stop.disabled=!t||this.busy}}var Ze=`:host {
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
`;var Ht=300000,Nt=14;function Rt(e){let t=Math.round(e/60000);if(t<60)return`${t} min ago`;let a=Math.round(t/60);if(a<48)return`${a}h ago`;return`${Math.round(a/24)} days ago`}class ue extends HTMLElement{root=this.attachShadow({mode:"open"});config={};data;nodes={};rows=[];tick;testing=0;busy=!1;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){this.config={...e},this.nodes={},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update(),this.tick=setInterval(()=>this.update(),60000)}disconnectedCallback(){if(this.tick)clearInterval(this.tick)}getCardSize(){return 4}getGridOptions(){return{columns:6,rows:4,min_columns:4,min_rows:3}}s(e){return e?this.data?.states[e]:void 0}pingBase(){return this.config.ping?.replace(/^binary_sensor\./,"")??""}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card)return;let e=i("style");e.textContent=Ze+P;let t=i("article","network light");this.nodes.card=t;let a=i("header"),r=i("div","titles");this.nodes.name=i("h2");let n=i("button","status");n.type="button",n.addEventListener("click",()=>O(this,this.config.ping??"")),this.nodes.dot=i("span","dot"),this.nodes.statusText=i("span"),n.append(this.nodes.dot,this.nodes.statusText),this.nodes.status=n,r.append(this.nodes.name,n);let d=i("span","glyph");d.append(_("mdi:router-wireless")),a.append(r,d);let c=i("section","speed"),o=i("div","speeds");for(let[m,y,u,v]of[["download","Download","mdi:arrow-down","Mb/s"],["upload","Upload","mdi:arrow-up","Mb/s"],["ping","Ping","mdi:timer-outline","ms"]]){let x=i("button","reading");x.type="button",x.addEventListener("click",()=>O(this,`sensor.${this.config.speedtest}_${m}`));let w=i("span","reading-label");w.append(_(u),i("span","",y)),this.nodes[`${m}Value`]=i("span","reading-value");let C=i("span","reading-line");C.append(this.nodes[`${m}Value`],i("span","reading-unit",v)),x.append(w,C),o.append(x)}let l=i("div","caption-row");this.nodes.speedWhen=i("span","caption"),this.nodes.run=i("button","link"),this.nodes.run.type="button",this.nodes.run.textContent="Run test",this.nodes.run.addEventListener("click",()=>void this.runTest()),l.append(this.nodes.speedWhen,this.nodes.run),c.append(o,l),this.nodes.speed=c;let s=i("section","dns"),p=i("span","dns-icon");p.append(_("mdi:shield-check-outline"));let h=i("div","dns-text");this.nodes.dnsTitle=i("span","dns-title"),this.nodes.dnsSub=i("span","dns-sub"),h.append(this.nodes.dnsTitle,this.nodes.dnsSub),this.nodes.pause=i("button","pill"),this.nodes.pause.type="button",this.nodes.pause.textContent="Pause 5 min",this.nodes.pause.addEventListener("click",()=>void this.call("button","press",{entity_id:`button.${this.config.dns}_disable_ad_blocking_for_5_minutes`})),this.nodes.toggle=i("button","toggle"),this.nodes.toggle.type="button",this.nodes.toggle.setAttribute("role","switch"),this.nodes.toggle.setAttribute("aria-label","Ad blocking"),this.nodes.toggle.append(i("span","knob")),this.nodes.toggle.addEventListener("click",()=>{let m=this.s(`switch.${this.config.dns}_enable_ad_blocking`)?.state==="on";this.call("switch",m?"turn_off":"turn_on",{entity_id:`switch.${this.config.dns}_enable_ad_blocking`})}),s.append(p,h,this.nodes.pause,this.nodes.toggle),this.nodes.dns=s;let g=i("section","tailscale"),f=i("div","section-head");f.append(i("span","","Tailscale")),this.nodes.tsSummary=i("span","muted"),f.append(this.nodes.tsSummary);let b=i("ul","devices");this.rows=(this.config.devices??[]).map((m)=>{let y=i("li","device"),u=i("span","device-icon");u.append(_(m.icon||"mdi:devices"));let v=i("span","device-text"),x=i("span","device-sub");v.append(i("span","device-name",m.name||m.prefix),x);let w=i("span","dot");return y.append(u,v,w),b.append(y),{device:m,row:y,sub:x,dot:w}}),g.append(f,b),this.nodes.tailscale=g,t.append(a,c,s,g),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,a){if(this.busy||!this.data)return;this.busy=!0,this.update();try{await this.data.callService(e,t,a)}catch{}finally{this.busy=!1,this.update()}}async runTest(){if(!this.data||this.testing)return;this.testing=Date.now(),this.update();try{await this.data.callService("homeassistant","update_entity",{entity_id:`sensor.${this.config.speedtest}_download`})}catch{}setTimeout(()=>{this.testing=0,this.update()},60000)}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=this.data.locale?.language||navigator.language;e.name.textContent=this.config.name||"Network";let a=this.s(this.config.ping),r=this.pingBase(),n=Number(this.s(`sensor.${r}_round_trip_time_average`)?.state),d=Number(this.s(`sensor.${r}_packet_loss`)?.state),c=a?.state==="on",o=!!a&&!["unavailable","unknown"].includes(a.state);e.status.hidden=!a,e.card.dataset.internet=o?c?"up":"down":"unknown",e.statusText.textContent=!o?"Checking…":c?["Online",Number.isFinite(n)?`${Math.round(n)} ms`:"",Number.isFinite(d)&&d>0?`${Math.round(d)}% loss`:""].filter(Boolean).join(" · "):"Internet down";let l=this.config.speedtest,s=this.s(l?`sensor.${l}_download`:void 0);e.speed.hidden=!s;let p=0;for(let m of["download","upload","ping"]){let y=this.s(`sensor.${l}_${m}`),u=Number(y?.state);e[`${m}Value`].textContent=Number.isFinite(u)?m==="ping"?String(Math.round(u)):u>=100?String(Math.round(u)):u.toFixed(1):"–";let v=new Date(y?.last_changed??"").getTime();if(Number.isFinite(v))p=Math.max(p,v)}if(this.testing&&p>this.testing)this.testing=0;e.run.textContent=this.testing?"Testing…":"Run test",e.run.disabled=!!this.testing,e.speedWhen.textContent=p?`Speed test · ${new Intl.DateTimeFormat(t,{hour:"2-digit",minute:"2-digit"}).format(new Date(p))}`:"Speed test · waiting for the first run";let h=this.config.dns,g=this.s(h?`switch.${h}_enable_ad_blocking`:void 0);if(e.dns.hidden=!g,g){let m=g.state==="on",y=Number(this.s(`sensor.${h}_total_queries`)?.state),u=Number(this.s(`sensor.${h}_blocked_queries`)?.state),v=new Intl.NumberFormat(t);e.dnsTitle.textContent=m?"Ad blocking on":g.state==="off"?"Ad blocking paused":"Ad blocking",e.dnsSub.textContent=Number.isFinite(u)&&Number.isFinite(y)&&y>0?`${v.format(u)} blocked in 24h · ${Math.round(u/y*100)}%`:"Technitium",e.dns.classList.toggle("off",!m),e.toggle.classList.toggle("on",m),e.toggle.setAttribute("aria-checked",String(m)),e.toggle.disabled=this.busy||g.state==="unavailable",e.pause.hidden=!m||!this.s(`button.${h}_disable_ad_blocking_for_5_minutes`),e.pause.disabled=this.busy}let f=0,b=0;for(let m of this.rows){let y=this.s(`sensor.${m.device.prefix}_last_seen`);if(m.row.hidden=!y,!y)continue;b++;let u=new Date(y.state).getTime(),v=!Number.isFinite(u),x=!v&&Date.now()-u<Ht;if(x)f++;let w=new Date(this.s(`sensor.${m.device.prefix}_expires`)?.state??"").getTime(),C=this.s(`binary_sensor.${m.device.prefix}_key_expiry_disabled`)?.state==="on",M=Number.isFinite(w)?Math.ceil((w-Date.now())/86400000):NaN,k=this.s(`binary_sensor.${m.device.prefix}_client`)?.state==="on",L=v?"Unavailable":x?m.device.role||"Online":`Last seen ${Rt(Date.now()-u)}`,T=!1;if(!C&&Number.isFinite(M)&&M<=0)L="Key expired",T=!0;else if(!C&&Number.isFinite(M)&&M<=Nt)L+=` · key expires in ${M} day${M===1?"":"s"}`,T=!0;else if(k&&x)L="Update available";m.sub.textContent=L,m.row.classList.toggle("on",x),m.row.classList.toggle("warn",T),m.dot.title=x?"Online":"Offline"}e.tailscale.hidden=!b,e.tsSummary.textContent=b?`${f} of ${b} online`:""}}var et=`:host { display: block; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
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
`;class ze{host;panels=[];rects=new Map;light={x:0,y:0};target={x:0,y:0};raf=0;dirty=!0;pointerInside=!1;release;canHover=matchMedia("(hover: hover) and (pointer: fine)").matches;still=matchMedia("(prefers-reduced-motion: reduce)").matches;constructor(e){this.host=e;let t=this.restPoint();this.light={...t},this.target={...t},e.addEventListener("pointermove",this.onMove,{passive:!0}),e.addEventListener("pointerleave",this.onLeave,{passive:!0}),e.addEventListener("pointerdown",this.onDown,{passive:!0}),document.addEventListener("scroll",this.invalidate,{passive:!0,capture:!0}),window.addEventListener("resize",this.invalidate,{passive:!0})}destroy(){cancelAnimationFrame(this.raf),this.host.removeEventListener("pointermove",this.onMove),this.host.removeEventListener("pointerleave",this.onLeave),this.host.removeEventListener("pointerdown",this.onDown),document.removeEventListener("scroll",this.invalidate,{capture:!0}),window.removeEventListener("resize",this.invalidate)}setPanels(e){this.panels=e,this.invalidate()}rest(){if(this.release)return;if(this.canHover&&this.pointerInside)return;this.target=this.restPoint(),this.kick()}restPoint(){let e=new Date,t=Math.max(0,Math.min(1,(e.getHours()+e.getMinutes()/60-7)/13));return{x:innerWidth*(0.08+0.84*t),y:-innerHeight*(0.12+0.3*Math.sin(Math.PI*t))}}invalidate=()=>{this.dirty=!0,this.kick(!0)};onMove=(e)=>{if(e.pointerType==="mouse"&&this.canHover)this.pointerInside=!0,this.target={x:e.clientX,y:e.clientY-120},this.kick()};onLeave=()=>{this.pointerInside=!1,this.target=this.restPoint(),this.kick()};onDown=(e)=>{if(e.pointerType==="mouse")return;if(this.target={x:e.clientX,y:e.clientY-60},this.release)clearTimeout(this.release);this.release=setTimeout(()=>{this.release=void 0,this.target=this.restPoint(),this.kick()},1400),this.kick()};rect(e){let t=this.rects.get(e);if(!t||this.dirty){if(this.dirty)this.rects.clear(),this.dirty=!1;t=e.getBoundingClientRect(),this.rects.set(e,t)}return t}kick(e=!1){if(this.raf)return;this.raf=requestAnimationFrame(()=>this.frame(e))}frame(e){this.raf=0;let t=this.still?1:0.16;this.light.x+=(this.target.x-this.light.x)*t,this.light.y+=(this.target.y-this.light.y)*t;for(let r of this.panels){if(!r.isConnected)continue;let n=this.rect(r);if(n.bottom<-200||n.top>innerHeight+200)continue;let d=n.left+n.width/2,c=n.top+n.height/2,o=d-this.light.x,l=c-this.light.y,s=Math.hypot(o,l)||1,p=r.style;p.setProperty("--px",`${(this.light.x-n.left).toFixed(1)}px`),p.setProperty("--py",`${(this.light.y-n.top).toFixed(1)}px`),p.setProperty("--ang",`${(Math.atan2(-l,-o)*180/Math.PI+90).toFixed(1)}deg`),p.setProperty("--sx",(o/s).toFixed(3)),p.setProperty("--sy",(l/s).toFixed(3))}if(Math.abs(this.target.x-this.light.x)+Math.abs(this.target.y-this.light.y)>0.6&&!e)this.kick()}}var tt=`:host { display: block; height: 100%; container-type: inline-size; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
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
`;var Pt={sunny:["mdi:weather-sunny","mdi:weather-night","#ffb340"],"clear-night":["mdi:weather-night","mdi:weather-night","#b7c4ff"],partlycloudy:["mdi:weather-partly-cloudy","mdi:weather-night-partly-cloudy","#ffb340"],cloudy:["mdi:weather-cloudy","mdi:weather-cloudy","#9aa7b9"],fog:["mdi:weather-fog","mdi:weather-fog","#9aa7b9"],rainy:["mdi:weather-rainy","mdi:weather-rainy","#3d9bff"],pouring:["mdi:weather-pouring","mdi:weather-pouring","#2f7fe0"],lightning:["mdi:weather-lightning","mdi:weather-lightning","#ffcc00"],"lightning-rainy":["mdi:weather-lightning-rainy","mdi:weather-lightning-rainy","#ffcc00"],snowy:["mdi:weather-snowy","mdi:weather-snowy","#9fd4ff"],"snowy-rainy":["mdi:weather-snowy-rainy","mdi:weather-snowy-rainy","#9fd4ff"],hail:["mdi:weather-hail","mdi:weather-hail","#9fd4ff"],windy:["mdi:weather-windy","mdi:weather-windy","#7fd1c7"],"windy-variant":["mdi:weather-windy-variant","mdi:weather-windy-variant","#7fd1c7"],exceptional:["mdi:alert-circle-outline","mdi:alert-circle-outline","#ff6b5a"]},Bt={sunny:"Sunny","clear-night":"Clear",partlycloudy:"Partly cloudy",cloudy:"Cloudy",fog:"Fog",rainy:"Rain",pouring:"Heavy rain",lightning:"Thunder","lightning-rainy":"Thunderstorms",snowy:"Snow","snowy-rainy":"Sleet",hail:"Hail",windy:"Windy","windy-variant":"Windy",exceptional:"Severe weather"};function it(e){let t=[[-5,[94,92,230]],[3,[90,200,250]],[10,[52,199,89]],[16,[255,214,10]],[22,[255,159,10]],[30,[255,69,58]]];if(e<=t[0][0])return`rgb(${t[0][1]})`;for(let a=1;a<t.length;a++){let[r,n]=t[a],[d,c]=t[a-1];if(e<=r){let o=(e-d)/(r-d);return`rgb(${c.map((l,s)=>Math.round(l+(n[s]-l)*o)).join(",")})`}}return`rgb(${t[t.length-1][1]})`}function It(e){let t=e.getHours();return t<7||t>=19}class me extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};daily=[];hourly=[];fetchedFor="";fetchedAt=0;timer;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.entity?.startsWith("weather."))throw Error("Select a weather entity.");this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){if(this.build(),this.update(),!this.timer)this.timer=setInterval(()=>{this.fetchedAt=0,this.update()},1800000)}disconnectedCallback(){if(this.timer)clearInterval(this.timer);this.timer=void 0}getCardSize(){return 5}get entity(){return this.data?.states[this.config.entity]}get locale(){return this.data?.locale?.language||navigator.language}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.entity)return;let e=i("style");e.textContent=tt+P;let t=i("article","weather light");this.nodes.card=t;let a=i("button","now");a.type="button",a.setAttribute("aria-label","Open weather details"),a.addEventListener("click",()=>O(this,this.config.entity)),this.nodes.glyph=i("span","glyph");let r=i("div","reading");this.nodes.temp=i("span","temp"),this.nodes.cond=i("span","cond"),this.nodes.range=i("span","range"),r.append(this.nodes.temp,this.nodes.cond,this.nodes.range),a.append(this.nodes.glyph,r),this.nodes.facts=i("div","facts"),this.nodes.hours=i("div","hours"),this.nodes.hours.setAttribute("aria-label","Next hours");let n=i("div","left");n.append(a,this.nodes.facts,this.nodes.hours),this.nodes.days=i("div","days"),this.nodes.days.setAttribute("aria-label","Next days"),t.append(n,this.nodes.days),this.root.replaceChildren(e,t),this.applyAppearance()}async fetchForecasts(){let e=this.entity;if(!e||!this.data?.callWS)return;let t=`${this.config.entity}|${e.last_changed??""}`;if(this.fetchedFor===t&&Date.now()-this.fetchedAt<1800000)return;this.fetchedFor=t,this.fetchedAt=Date.now();let a=async(r)=>{try{return(await this.data.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:r},target:{entity_id:this.config.entity},return_response:!0}))?.response?.[this.config.entity]?.forecast??[]}catch{return[]}};[this.daily,this.hourly]=await Promise.all([a("daily"),a("hourly")]),this.render()}update(){if(!this.nodes.card||!this.data)return;this.fetchForecasts(),this.render()}look(e="",t=new Date){let[a,r,n]=Pt[e]??["mdi:weather-cloudy","mdi:weather-cloudy","#9aa7b9"];return{glyph:It(t)?r:a,tint:n}}render(){let e=this.nodes,t=this.entity;if(!e.card||!t)return;let a=t.attributes,r=a.temperature_unit||"°C",n=new Date,d=t.state,c=this.look(d,n);e.glyph.replaceChildren(_(c.glyph)),e.glyph.style.setProperty("--tint",c.tint),e.temp.textContent=Number.isFinite(Number(a.temperature))?`${Math.round(Number(a.temperature))}°`:"–",e.cond.textContent=Bt[d]??d.replace(/-/g," ");let o=this.daily[0];e.range.textContent=o?`H ${Math.round(o.temperature??0)}°  L ${Math.round(o.templow??0)}°`:"";let l=[];if(Number.isFinite(Number(a.wind_speed))){let u=i("span","fact"),v=_("mdi:navigation");v.style.transform=`rotate(${(Number(a.wind_bearing)||0)+180}deg)`,u.append(v,i("span","",`${Math.round(Number(a.wind_speed))} ${a.wind_speed_unit||"km/h"}`)),u.title="Wind",l.push(u)}if(Number.isFinite(Number(a.humidity))){let u=i("span","fact");u.append(_("mdi:water-percent"),i("span","",`${Math.round(Number(a.humidity))}%`)),u.title="Humidity",l.push(u)}if(Number.isFinite(Number(a.uv_index))){let u=i("span","fact");u.append(_("mdi:sun-wireless-outline"),i("span","",`UV ${Math.round(Number(a.uv_index))}`)),u.title="UV index",l.push(u)}e.facts.replaceChildren(...l);let s=new Intl.DateTimeFormat(this.locale,{hour:"2-digit"}),p=this.hourly.filter((u)=>new Date(u.datetime).getTime()>n.getTime()-1800000).slice(0,10);e.hours.replaceChildren(...p.map((u,v)=>{let x=new Date(u.datetime),w=i("div","hour"),C=this.look(u.condition,x),M=i("span","hglyph");M.style.setProperty("--tint",C.tint),M.append(_(C.glyph));let k=(u.precipitation??0)>=0.2?i("span","rain",`${(u.precipitation??0).toFixed(1)}`):i("span","rain","");return w.append(i("span","htime",v===0?"Now":s.format(x)),M,k,i("span","htemp",`${Math.round(u.temperature??0)}°`)),w})),e.hours.hidden=!p.length;let h=this.daily.slice(0,6),g=Math.min(...h.map((u)=>u.templow??u.temperature??0)),f=Math.max(...h.map((u)=>u.temperature??0)),b=Math.max(1,f-g),m=new Intl.DateTimeFormat(this.locale,{weekday:"short"}),y=Number(a.temperature);e.days.replaceChildren(...h.map((u,v)=>{let x=new Date(u.datetime),w=i("div","day"),C=this.look(u.condition,new Date(x.setHours(12))),M=i("span","dglyph");M.style.setProperty("--tint",C.tint),M.append(_(C.glyph));let k=u.templow??u.temperature??0,L=u.temperature??0,T=i("span","bar"),z=i("span","fill");if(z.style.left=`${(k-g)/b*100}%`,z.style.right=`${100-(L-g)/b*100}%`,z.style.background=`linear-gradient(90deg, ${it(k)}, ${it(L)})`,T.append(z),v===0&&Number.isFinite(y)){let E=i("span","dot");E.style.left=`${Math.max(0,Math.min(100,(y-g)/b*100))}%`,E.title=`Now ${Math.round(y)}°`,T.append(E)}let I=(u.precipitation??0)>=0.5?`${Math.round(u.precipitation??0)} mm`:"";return w.append(i("span","dname",v===0?"Today":m.format(new Date(u.datetime))),M,i("span","drain",I),i("span","dlow",`${Math.round(k)}°`),T,i("span","dhigh",`${Math.round(L)}°`)),w})),e.days.hidden=!h.length,e.card.setAttribute("aria-label",`Weather: ${e.temp.textContent}${r.replace("°","")}, ${e.cond.textContent}`)}}var at=`:host {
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
  grid-template-rows: auto 1fr auto auto auto;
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
`;var jt={free:{label:"Free power",tone:"free"},cheap:{label:"Cheap power",tone:"cheap"},standard:{label:"Standard rate",tone:"standard"},expensive:{label:"Peak rate",tone:"peak"},peak:{label:"Peak rate",tone:"peak"}},q=0.05;class fe extends HTMLElement{root=this.attachShadow({mode:"open"});config={};data;nodes={};tiles={};static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.battery_soc&&!e.solar&&!e.grid)throw Error("Set at least one of battery_soc, solar or grid.");this.config={...e},this.nodes={},this.tiles={},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}state(e){return e?this.data?.states[e]:void 0}num(e){let t=Number.parseFloat(this.state(e)?.state??"");return Number.isFinite(t)?t:void 0}kw(e,t=!1){let a=this.state(e),r=this.num(e);if(!a||r===void 0)return;let n=String(a.attributes.unit_of_measurement||"W").toLowerCase(),d=n==="kw"?r:n==="mw"?r*1000:r/1000;return t?-d:d}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card)return;let e=i("style");e.textContent=at+P;let t=i("article","energy light");this.nodes.card=t;let a=i("header"),r=i("div","titles");this.nodes.name=i("h2"),this.nodes.status=i("p","status"),r.append(this.nodes.name,this.nodes.status),this.nodes.band=i("button","chip band"),this.nodes.band.type="button",this.nodes.band.addEventListener("click",()=>O(this,this.config.price||this.config.status||"")),a.append(r,this.nodes.band);let n=i("section","battery"),d=i("button","gauge");d.type="button",d.setAttribute("role","meter"),d.setAttribute("aria-label","Home battery"),d.setAttribute("aria-valuemin","0"),d.setAttribute("aria-valuemax","100"),d.addEventListener("click",()=>O(this,this.config.battery_soc||"")),d.innerHTML=`<svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="g-track" cx="60" cy="60" r="50" pathLength="360" />
      <circle class="g-fill" cx="60" cy="60" r="50" pathLength="360" />
      <line class="g-limit" x1="60" y1="4" x2="60" y2="18" />
    </svg>`;let c=i("div","g-centre");this.nodes.level=i("span","level"),this.nodes.gaugeIcon=i("span","g-icon"),c.append(this.nodes.level,this.nodes.gaugeIcon),d.append(c),this.nodes.gauge=d,this.nodes.fill=d.querySelector(".g-fill"),this.nodes.reserve=d.querySelector(".g-limit");let o=i("div","readout");this.nodes.stored=i("span","stored"),this.nodes.flow=i("p","flow"),o.append(i("span","r-label","Home battery"),this.nodes.stored,this.nodes.flow),n.append(d,o),this.nodes.battery=n;let l=i("div","tiles");for(let[p,h,g,f]of[["solar","Solar","mdi:solar-power-variant",this.config.solar],["home","House","mdi:home-lightning-bolt-outline",this.config.home],["grid","Grid","mdi:transmission-tower",this.config.grid],["batt","Battery","mdi:home-battery-outline",this.config.battery_power]]){if(!f)continue;let b=i("button",`tile tile-${p}`);b.type="button";let m=i("span","ring");m.append(_(g));let y=i("span","value"),u=i("span","label",h);b.append(m,y,u),b.addEventListener("click",()=>O(this,f)),l.append(b),this.tiles[p]={root:b,value:y,label:u,entity:f}}l.style.setProperty("--n",String(Math.max(1,Object.keys(this.tiles).length)));let s=i("div","facts");this.nodes.cost=i("button","fact"),this.nodes.cost.addEventListener("click",()=>O(this,this.config.cost_today||"")),this.nodes.forecast=i("button","fact"),this.nodes.forecast.addEventListener("click",()=>O(this,this.config.forecast||"")),s.append(this.nodes.cost,this.nodes.forecast),t.append(a,n,l,i("hr","divider"),s),this.root.replaceChildren(e,t),this.applyAppearance()}fmtKw(e){if(e===void 0)return"–";let t=Math.abs(e);return t<1?`${Math.round(t*1000)} W`:`${t.toFixed(t<10?1:0)} kW`}clock(e){let t=new Date(Date.now()+e*3600000);return new Intl.DateTimeFormat(this.data?.locale?.language||void 0,{hour:"numeric",minute:"2-digit"}).format(t)}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=this.config;e.name.textContent=t.name||"Energy";let a=this.kw(t.solar),r=this.kw(t.grid,!!t.grid_invert),n=this.kw(t.battery_power,!!t.battery_invert),d=this.kw(t.home),c=d!==void 0&&t.home_includes_battery&&n!==void 0?Math.max(0,d+n):d,o=this.num(t.battery_soc),l=t.battery_capacity,s=t.battery_reserve??0;if(e.battery.hidden=!t.battery_soc,t.battery_soc){let u=Math.max(0,Math.min(100,o??0)),v=n!==void 0&&n<-q,x=n!==void 0&&n>q;e.level.textContent=o!==void 0?String(Math.round(o)):"–",e.fill.style.strokeDasharray=`${u/100*270} 360`,e.gauge.classList.toggle("charging",v),e.gauge.classList.toggle("discharging",x),e.gauge.classList.toggle("low",o!==void 0&&o<=s+5),e.gaugeIcon.replaceChildren(_(v?"mdi:lightning-bolt":x?"mdi:home-export-outline":"mdi:battery-high"));let w=e.reserve;w.style.display=s>0?"":"none",w.style.transform=`rotate(${-135+Math.max(0,Math.min(100,s))/100*270}deg)`,e.gauge.setAttribute("aria-valuenow",String(Math.round(o??0))),e.gauge.setAttribute("aria-valuetext",o!==void 0?`${Math.round(o)}%`:"Unknown");let C=l&&o!==void 0?Math.max(0,l*(o-s)/100):void 0;e.stored.textContent=C!==void 0?`${C.toFixed(C<10?1:0)} kWh`:o!==void 0?`${Math.round(o)}%`:"–",e.stored.title="Usable energy above the reserve";let M="Idle";if(v&&n!==void 0){let k=l&&o!==void 0?l*(100-o)/100/Math.abs(n):void 0;M=`Charging ${this.fmtKw(n)}`+(k!==void 0&&k<=8&&o<99?` · full about ${this.clock(k)}`:"")}else if(x&&n!==void 0){let k=C!==void 0?C/n:void 0;M=`Powering the house ${this.fmtKw(n)}`+(k!==void 0&&k<48?` · lasts ~${k<1?`${Math.max(1,Math.round(k*60))} min`:`${Math.round(k)} h`}`:"")}else if(o!==void 0&&o<=s+0.5)M="At reserve";else if(o!==void 0&&o>=99.5)M="Full";e.flow.textContent=M}let p=(u,v,x,w)=>{let C=this.tiles[u];if(!C)return;if(C.value.textContent=v,w)C.label.textContent=w;for(let M of["on","import","export","charge","discharge"])C.root.classList.toggle(M,x.includes(M))};if(p("solar",this.fmtKw(a),a!==void 0&&a>q?["on"]:[]),p("home",this.fmtKw(c),[]),r!==void 0)p("grid",this.fmtKw(r),r>q?["import"]:r<-q?["export"]:[],r>q?"Importing":r<-q?"Exporting":"Grid");else p("grid","–",[]);if(n!==void 0)p("batt",this.fmtKw(n),n<-q?["charge"]:n>q?["discharge"]:[],n<-q?"Charging":n>q?"Discharging":"Battery");else p("batt","–",[]);let h="";if(r!==void 0&&r>0.3)h="Drawing from the grid";else if(n!==void 0&&n>0.3)h="Running on the battery";else if(a!==void 0&&a>0.3)h=r!==void 0&&r<-0.3?"Solar covering the house, exporting the rest":"Solar covering the house";else if(r!==void 0)h="Ticking over";e.status.textContent=h;let g=this.state(t.status)?.state,f=this.num(t.price),b=g?jt[g]:void 0;e.band.hidden=!b&&f===void 0,e.band.textContent=[b?.label,f!==void 0?`${(f*100).toFixed(f*100<10?1:0)}c/kWh`:""].filter(Boolean).join(" · ");for(let u of["free","cheap","standard","peak"])e.band.classList.toggle(u,b?.tone===u);let m=this.num(t.cost_today);e.cost.hidden=m===void 0,e.cost.textContent=m!==void 0?`Grid today $${m.toFixed(2)}`:"";let y=this.num(t.forecast);e.forecast.hidden=y===void 0,e.forecast.textContent=y!==void 0?`Solar tomorrow ${Math.round(y)} kWh`:""}}function Wt(e){let t=(e.entity+" "+e.name).toLowerCase();return t.includes("homepod")?{file:"homepod-mini.webp",glyph:"mdi:speaker"}:t.includes("sonos")?{file:"sonos-one.webp",glyph:"mdi:speaker"}:/(^|[^a-z])tv([^a-z]|$)/.test(t)?{file:"tv.webp",glyph:"mdi:television"}:{file:"speaker.webp",glyph:"mdi:speaker"}}var nt=["#ff9f0a","#30d158","#bf5af2","#0a84ff","#64d2ff","#ff6482","#5e5ce6","#8e8e93"],Ae=[["stone","Stone"],["coffee","Coffee"],["sky","Time of day"]];function Vt(e){if(e>=21||e<5)return["#0c1030","#3a2a7a","#14407a","#5a2a6e","#07091c"];if(e<8)return["#ffb49a","#c8a6ff","#8fc6ff","#ffd8a8","#e9b8c8"];if(e<17)return["#5fb0ff","#a6ecff","#b7a0ff","#ffd2e2","#8fbff5"];return["#6a45ff","#d04fd8","#ff7d98","#2f6df2","#7b4fe0"]}class Ne extends HTMLElement{root=this.attachShadow({mode:"open"});config={};data;room="home";prefs=xe("flatwhite-home");nodes={};lightTiles=[];navs=[];coffee;tesla;vacuumCard;printerCard;networkCard;tvCards=[];energyCard;dishCard;selectedMedia="";mediaSelect;pending=new Set;mediaNodes={};glanceNodes=[];swatches=[];lighting;weatherCard;roomRows=[];speakerButtons=[];actSig="";armedAll=0;shownRoom="";pillFrom;litBefore=new Map;clock;revision="";setConfig(e){De(e.photos),this.config={...e},this.selectedMedia=e.media?.[0]?.entity||"",this.revision="",this.build(),this.update()}set hass(e){this.data=e,this.build(),this.update()}connectedCallback(){if(this.build(),this.update(),!this.clock)this.clock=setInterval(()=>{this.update(),this.lighting?.rest()},15000)}disconnectedCallback(){if(this.clock)clearInterval(this.clock);this.clock=void 0,this.lighting?.destroy(),this.lighting=void 0}getCardSize(){return 16}getGridOptions(){return{columns:36,rows:14}}dark(){return this.prefs.appearance==="dark"||this.prefs.appearance!=="light"&&(this.data?.themes?.darkMode??matchMedia("(prefers-color-scheme:dark)").matches)}pillState;springPill(e,t,a,r){let n=this.pillState,d=(b,m,y=1)=>{e.style.left=b+"px",e.style.width=Math.max(8,m-b)+"px",e.style.transform=y===1?"":`scaleY(${y})`};if(n?.raf)cancelAnimationFrame(n.raf);if(!n||r||Math.abs(n.l-t)<0.5&&Math.abs(n.r-a)<0.5&&!n.vl&&!n.vr){this.pillState={l:t,r:a,vl:0,vr:0},d(t,a);return}d(n.l,n.r);let c=(b,m)=>({k:(2*Math.PI/b)**2,c:4*Math.PI*m/b}),o=c(0.3,0.8),l=c(0.46,0.9),s=t>n.l,p=s?l:o,h=s?o:l,g=performance.now(),f=(b)=>{let m=Math.min(0.25,(b-g)/1000);g=b;while(m>0){let u=Math.min(0.004166666666666667,m);m-=u,n.vl+=(-p.k*(n.l-t)-p.c*n.vl)*u,n.l+=n.vl*u,n.vr+=(-h.k*(n.r-a)-h.c*n.vr)*u,n.r+=n.vr*u}let y=Math.abs(n.vl+n.vr)/2;if(Math.abs(n.l-t)<0.3&&Math.abs(n.r-a)<0.3&&Math.abs(n.vl)<6&&Math.abs(n.vr)<6){n.l=t,n.r=a,n.vl=n.vr=0,n.raf=void 0,d(t,a);return}d(n.l,n.r,1-Math.min(0.12,y/8000)),n.raf=requestAnimationFrame(f)};n.raf=requestAnimationFrame(f)}lenses=[];build(){let e=JSON.stringify(this.config)+this.room;if(this.revision===e)return;this.revision=e;{let k=this.root.querySelector(".dock-pill");if(k)this.pillFrom={left:k.offsetLeft,width:k.offsetWidth}}this.lighting?.destroy();for(let k of this.lenses)k();this.lenses=[],this.root.replaceChildren(),this.nodes={},this.lightTiles=[],this.navs=[],this.mediaNodes={},this.glanceNodes=[],this.swatches=[];let t=i("style");t.textContent=et+P,this.root.append(t);let a=i("div","home");this.nodes.page=a,this.root.append(a),a.addEventListener("touchstart",()=>{},{passive:!0}),a.addEventListener("input",(k)=>J(k.composedPath()[0]));let r=i("div","backdrop"),n=i("div","bd-sky-layer");this.nodes.sky=n;let d=i("div","backdrop-view");d.append(n,i("div","bd-stone-layer"),i("div","bd-coffee-layer"),i("div","scrim")),r.append(d),a.append(r);let c=i("aside","rail");c.setAttribute("aria-label","Appearance");let o=W("Change appearance","mdi:theme-light-dark",()=>{let k=this.prefs.appearance==="dark"?"light":this.dark()?"light":"dark",L=()=>{this.prefs.appearance=k,se("flatwhite-home",this.prefs),this.update()},T=document;if(T.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches)T.startViewTransition(L);else L()},"theme-button");this.nodes.theme=o,c.append(o,i("span","rail-divider"));for(let[k,L]of Ae){let T=i("button",`swatch swatch-${k}`);T.type="button",T.title=L,T.setAttribute("aria-label",`Backdrop: ${L}`),T.addEventListener("click",()=>{this.prefs.backdrop=k,se("flatwhite-home",this.prefs),this.update()}),this.swatches.push({id:k,button:T}),c.append(T)}a.append(c);let l=i("main");a.append(l);let s=i("header","page-header"),p=i("div");this.nodes.date=i("div","date"),this.nodes.greeting=i("h1"),this.nodes.summary=i("div","summary"),p.append(this.nodes.date,this.nodes.greeting,this.nodes.summary);let h=i("div","header-right");this.nodes.clock=i("div","clock"),this.nodes.clock.setAttribute("aria-hidden","true"),this.nodes.weather=i("button","weather-compact"),this.nodes.weather.setAttribute("aria-label","Open weather"),this.nodes.weather.addEventListener("click",()=>O(this,this.config.weather||"")),h.append(this.nodes.clock,this.nodes.weather),s.append(p,h),l.append(s),this.nodes.connection=i("span"),this.nodes.activities=i("section","activities"),this.nodes.activities.setAttribute("aria-label","Happening now"),this.actSig="",l.append(this.nodes.activities);let g=i("div","bento");l.append(g);let f=this.room==="home";if(this.weatherCard=void 0,f&&this.config.weather?.startsWith("weather.")){if(this.weatherCard=new me,this.weatherCard.setConfig({entity:this.config.weather}),this.data)this.weatherCard.hass=this.data;g.append(this.weatherCard)}if(this.nodes.weather.hidden=!!this.weatherCard,this.roomRows=[],f&&(this.config.rooms||[]).length)g.append(this.buildRooms());let b=!!this.config.coffee?.entity&&(f||this.room===this.place("coffee")),m=(this.config.media||[]).some((k)=>f||k.room===this.room);if(b){if(this.coffee=new de,this.coffee.setConfig({...this.config.coffee,style:"glass"}),this.data)this.coffee.hass=this.data;g.append(this.coffee)}else this.coffee=void 0;if(this.energyCard=void 0,this.config.energy&&(f||this.room===this.place("energy"))){if(this.energyCard=new fe,this.energyCard.setConfig(this.config.energy),this.data)this.energyCard.hass=this.data;g.append(this.energyCard)}if(m)this.selectedMedia=(this.config.media||[]).find((k)=>k.entity===this.selectedMedia&&(f||k.room===this.room))?.entity||(this.config.media||[]).find((k)=>f||k.room===this.room)?.entity||"",g.append(this.buildMedia());let y=(this.config.lights||[]).filter((k)=>f||k.room===this.room);if(y.length){let k=i("section","lights-section"),L=i("div","section-heading");L.append(i("h2","",f?"Lights":"Room lights")),this.nodes.lightCount=i("span"),L.append(this.nodes.lightCount),k.append(L);let T=i("div","lights-grid");{let z=Math.ceil(y.length/6);T.style.setProperty("--cols",String(Math.ceil(y.length/z)))}for(let z of y){let I=i("article","light-tile"),E=i("div","tile-top"),N=W(`Turn ${z.name} on`,z.icon||"mdi:lightbulb-outline",()=>void this.toggleLight(z),"power-toggle"),V=i("div","device-state");E.append(N,V);let A=i("button","device-name",z.name);A.addEventListener("click",()=>O(this,z.entity));let R=z.door?i("span","door-chip"):void 0;if(I.append(E,A),R)I.append(R);let S,F;if(z.entity.startsWith("light.")){let D=i("div","brightness");S=i("input"),S.type="range",S.min="1",S.max="100",S.step="1",S.setAttribute("aria-label",`${z.name} brightness`),S.addEventListener("input",()=>{if(V.textContent=S.value+"%",F)F.textContent=S.value+"%";this.dim(z.entity,Number(S.value))}),S.addEventListener("change",()=>this.dim(z.entity,Number(S.value),!0)),F=i("span","level"),D.append(S,F),I.append(D)}else I.append(i("div","plug-caption","Smart plug"));T.append(I),this.lightTiles.push({element:I,config:z,state:V,toggle:N,range:S,level:F,door:R})}k.append(T),g.append(k)}this.tesla=void 0,this.vacuumCard=void 0,this.printerCard=void 0,this.networkCard=void 0,this.tvCards=[],this.dishCard=void 0;{let k=this.tvList(),L=f?k.slice(0,1):k.filter((T)=>T.room===this.room);for(let T of L){let z=new pe;if(z.setConfig({entity:T.entity,name:T.name||"TV",daily:this.config.daily,screen:this.config.tv_screen}),this.data)z.hass=this.data;g.append(z),this.tvCards.push(z)}}let u=this.dishPrefix();if((f||this.room===this.place("dishwasher"))&&u){if(this.dishCard=new he,this.dishCard.setConfig({prefix:u,name:"Dishwasher"}),this.data)this.dishCard.hass=this.data;g.append(this.dishCard)}if((f||this.room===this.place("tesla"))&&this.config.tesla?.prefix){if(this.tesla=new le,this.tesla.setConfig(this.config.tesla),this.data)this.tesla.hass=this.data;g.append(this.tesla)}if((f||this.room===this.place("vacuum"))&&this.config.vacuum?.startsWith("vacuum.")){if(this.vacuumCard=new ce,this.vacuumCard.setConfig({entity:this.config.vacuum,name:this.config.vacuum_name||"Robot vacuum",floors:this.config.vacuum_floors}),this.data)this.vacuumCard.hass=this.data;g.append(this.vacuumCard)}{let k=this.config.printer?.prefix;if((f||this.room===this.place("printer"))&&k){if(this.printerCard=new ge,this.printerCard.setConfig({prefix:k,name:this.config.printer?.name}),this.data)this.printerCard.hass=this.data;g.append(this.printerCard)}if(this.config.network&&(f||this.room===this.place("network"))){if(this.networkCard=new ue,this.networkCard.setConfig(this.config.network),this.data)this.networkCard.hass=this.data;g.append(this.networkCard)}}let v=i("section","glances");if((f||this.room===this.place("dishwasher"))&&this.config.dishwasher&&!this.dishPrefix())this.glance(v,"Dishwasher","mdi:dishwasher",this.config.dishwasher,"dishwasher");if((f||this.room===this.place("vacuum"))&&this.config.vacuum&&!this.config.vacuum.startsWith("vacuum."))this.glance(v,"Robot vacuum","mdi:robot-vacuum",this.config.vacuum,"vacuum");if((f||this.room===this.place("tesla"))&&this.config.car_battery&&!this.config.tesla?.prefix)this.glance(v,"Tesla","mdi:car-electric-outline",this.config.car_battery,"car");if(v.childElementCount)g.append(v);if(!g.childElementCount){let k=i("div","empty-room");k.append(_("mdi:home-outline"),i("h2","","Nothing to control here yet"),i("p","","Devices assigned to this room will appear as we add them.")),g.append(k)}g.classList.toggle("room-page",!f);let x=i("div","service-error");x.hidden=!0,x.setAttribute("role","alert"),this.nodes.error=x,l.append(x);let w=i("nav","dock");w.setAttribute("aria-label","Rooms");let C=[{id:"home",name:"Overview",icon:""},...this.config.rooms||[]];for(let k of C){let L=i("button","nav-item");L.type="button",L.append(i("span","nav-name",k.name));let T=i("span","room-count");T.setAttribute("aria-label","lights on"),L.append(T),L.classList.toggle("active",this.room===k.id),L.setAttribute("aria-current",this.room===k.id?"page":"false"),L.addEventListener("click",()=>{this.room=k.id,this.build(),this.update(),this.navs.find((z)=>z.id===k.id)?.button.focus()}),this.navs.push({button:L,id:k.id,count:T}),w.append(L)}let M=i("span","dock-pill");M.setAttribute("aria-hidden","true"),w.prepend(M),l.append(w),this.finishBuild(a,g,w,M)}finishBuild(e,t,a,r){let n=[...e.querySelectorAll(".rail,.dock,.weather-compact,.light-tile,.glance,.media-card,.rooms-card"),...t.querySelectorAll(":scope>flatwhite-weather-card,:scope>flatwhite-coffee-card,:scope>flatwhite-energy-card,:scope>flatwhite-tv-card,:scope>flatwhite-dishwasher-card,:scope>flatwhite-tesla-card,:scope>flatwhite-vacuum-card,:scope>flatwhite-printer-card,:scope>flatwhite-network-card")];for(let l of n)if(!l.matches(".rail,.dock"))l.classList.add("tiltable");e.addEventListener("pointerdown",(l)=>{let s=l.composedPath().find((h)=>h instanceof HTMLElement&&h.classList?.contains("tiltable"));if(!s)return;s.classList.add("pressed");let p=()=>{s.classList.remove("pressed"),removeEventListener("pointerup",p),removeEventListener("pointercancel",p)};addEventListener("pointerup",p),addEventListener("pointercancel",p)}),this.lighting=new ze(e),this.lighting.setPanels(n);let d=matchMedia("(prefers-reduced-motion: reduce)").matches,c=this.pillFrom,o=this.shownRoom!==this.room;this.shownRoom=this.room,requestAnimationFrame(()=>{let l=a.querySelector(".nav-item.active");if(!l)return;let s=()=>{l.scrollIntoView({block:"nearest",inline:"center"}),this.springPill(r,l.offsetLeft,l.offsetLeft+l.offsetWidth,d)};if(l.offsetWidth)s();else{let h=new ResizeObserver(()=>{if(l.offsetWidth&&l.isConnected)h.disconnect(),s()});h.observe(l)}let p=e.querySelector(".rail");if(this.lenses.push(Se(a,this.root,{bezel:11,scale:44,blur:22})),p)this.lenses.push(Se(p,this.root,{bezel:12,scale:44,blur:18}));if(o&&!d)[...e.querySelector(".page-header").children,...t.children].forEach((g,f)=>g.animate([{opacity:0,transform:"translate3d(0,22px,0) scale(.965)",filter:"blur(10px)"},{opacity:1,transform:"none",filter:"blur(0)"}],{duration:760,delay:Math.min(f,9)*55,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"}))})}activities(){let e=[],t=(o)=>o?this.entity(o)?.state:void 0,a=(this.config.lights||[]).filter((o)=>t(o.entity)==="on");if(a.length){let o=Date.now()-this.armedAll<4000;e.push({key:"lights",tone:"amber",icon:"mdi:lightbulb-on",title:`${a.length} ${a.length===1?"light":"lights"} on`,detail:o?"Tap again to turn all off":a.map((l)=>l.name).slice(0,2).join(", ")+(a.length>2?` +${a.length-2}`:""),control:{glyph:o?"mdi:check":"mdi:power",label:o?"Confirm: turn all lights off":"Turn all lights off",run:()=>{if(Date.now()-this.armedAll>4000){this.armedAll=Date.now(),this.actSig="",this.update(),setTimeout(()=>{this.actSig="",this.update()},4100);return}this.armedAll=0;for(let l of a)this.run(l.entity,()=>this.data.callService(l.entity.split(".")[0],"turn_off",{entity_id:l.entity}))}}})}for(let o of this.config.media||[]){let l=this.entity(o.entity);if(l?.state!=="playing"||/tv/i.test(o.entity))continue;e.push({key:"media-"+o.entity,tone:"media",image:l.attributes.entity_picture,icon:"mdi:music",title:l.attributes.media_title||"Playing",detail:[l.attributes.media_artist,o.name].filter(Boolean).join(" · "),target:".media-card",control:{glyph:"mdi:pause",label:`Pause ${o.name}`,run:()=>void this.run(o.entity,()=>this.data.callService("media_player","media_pause",{entity_id:o.entity}))}});break}for(let o of this.tvList()){let l=this.entity(o.entity);if(l&&!["off","unavailable","unknown","standby"].includes(l.state))e.push({key:"tv-"+o.entity,tone:"indigo",icon:"mdi:television",title:`${o.name||"TV"} on`,detail:l.attributes.media_title||l.attributes.source||"",target:"flatwhite-tv-card"})}{let o=this.config.energy;if(o){let s=((g)=>{let f=g?this.entity(g):void 0,b=Number.parseFloat(f?.state??"");if(!f||!Number.isFinite(b))return;return String(f.attributes.unit_of_measurement||"W").toLowerCase()==="kw"?b:b/1000})(o.battery_power);if(s!==void 0&&o.battery_invert)s=-s;let p=Number.parseFloat(t(o.battery_soc)??"");if(s!==void 0&&Math.abs(s)>0.2)e.push({key:"battery",tone:s<0?"green":"blue",icon:s<0?"mdi:battery-charging":"mdi:home-battery-outline",title:`Battery ${s<0?"charging":"powering the house"}`,detail:[Number.isFinite(p)?`${Math.round(p)}%`:"",`${Math.abs(s).toFixed(1)} kW`].filter(Boolean).join(" · "),target:"flatwhite-energy-card"});let h=t(o.status);if(h==="expensive"||h==="peak")e.push({key:"price",tone:"red",icon:"mdi:currency-usd",title:"Peak power",detail:"Hold off on big loads",target:"flatwhite-energy-card"});else if(h==="free")e.push({key:"price",tone:"green",icon:"mdi:currency-usd-off",title:"Free power",detail:"Good time for big loads",target:"flatwhite-energy-card"})}}let r=this.dishPrefix();if(r){let o=t(`sensor.${r}_operation_state`),l=new Date(t(`sensor.${r}_program_finish_time`)||""),s=Number(t(`sensor.${r}_program_progress`));if(o==="run"||o==="pause"||o==="delayedstart"){let p=Number.isNaN(l.getTime())?NaN:Math.max(0,Math.round((l.getTime()-Date.now())/60000));e.push({key:"dish",tone:"blue",icon:"mdi:dishwasher",title:o==="pause"?"Dishwasher paused":o==="delayedstart"?"Dishwasher starts later":Number.isNaN(p)?"Dishwasher running":`${p>=60?`${Math.floor(p/60)}h ${p%60}m`:`${p} min`} left`,detail:["Dishwasher",Number.isFinite(s)?`${Math.round(s)}%`:""].filter(Boolean).join(" · "),target:"flatwhite-dishwasher-card"})}else if(o==="finished")e.push({key:"dish",tone:"blue",icon:"mdi:dishwasher",title:"Dishwasher finished",detail:"Ready to unload",target:"flatwhite-dishwasher-card"})}for(let o of this.config.lights||[])if(o.door&&t(o.door)==="on"){let l=(this.config.rooms||[]).find((s)=>s.id===o.room)?.name||o.name;e.push({key:`door-${o.door}`,tone:"amber",icon:"mdi:door-open",title:`${l} door open`,detail:o.name,target:".light-tile"})}{let o=this.config.printer?.prefix,l=o?t(`sensor.${o}_print_status`):void 0;if(o&&(l==="running"||l==="pause"||l==="prepare")){let s=Number(t(`sensor.${o}_print_progress`)),p=Number(t(`sensor.${o}_remaining_time`)),h=Number.isFinite(p)?Math.round(p*60):NaN;e.push({key:"print",tone:"teal",icon:"mdi:printer-3d-nozzle",title:l==="pause"?"Print paused":l==="prepare"?"Print starting":Number.isFinite(h)&&h>0?`${h>=60?`${Math.floor(h/60)}h ${h%60}m`:`${h} min`} left`:"Printing",detail:["3D printer",Number.isFinite(s)?`${Math.round(s)}%`:""].filter(Boolean).join(" · "),target:"flatwhite-printer-card"})}}let n=this.entity(this.config.vacuum);if(n&&["cleaning","returning","paused","error"].includes(n.state)){let o=this.config.vacuum.split(".")[1],l=t(`sensor.${o}_current_room`);e.push({key:"vac",tone:n.state==="error"?"red":"teal",icon:"mdi:robot-vacuum",title:n.state==="cleaning"?"Vacuum cleaning":n.state==="returning"?"Vacuum heading home":n.state==="paused"?"Vacuum paused":"Vacuum needs help",detail:Q(l)?l:"Robot vacuum",target:"flatwhite-vacuum-card"})}if(this.entity(this.config.coffee?.entity)?.state==="on")e.push({key:"coffee",tone:"crema",icon:"mdi:coffee",title:"Linea Micra on",detail:"Coffee machine",target:"flatwhite-coffee-card"});let c=this.config.tesla?.prefix;if(c){let o=(t(`sensor.${c}_charging`)||"").toLowerCase(),l=Number(t(`sensor.${c}_battery_level`));if(o==="charging"||o==="starting")e.push({key:"tesla",tone:"green",icon:"mdi:ev-station",title:`Charging${Number.isFinite(l)?` · ${Math.round(l)}%`:""}`,detail:this.config.tesla?.name||"Tesla",target:"flatwhite-tesla-card"});else if(Number.isFinite(l)&&l<=20)e.push({key:"tesla",tone:"red",icon:"mdi:battery-alert-variant-outline",title:`Battery ${Math.round(l)}%`,detail:this.config.tesla?.name||"Tesla",target:"flatwhite-tesla-card"})}return e}renderActivities(){let e=this.nodes.activities;if(!e)return;let t=this.room==="home"?this.activities():[],a=JSON.stringify(t.map((n)=>[n.key,n.title,n.detail,n.image,n.control?.glyph]));if(a===this.actSig)return;this.actSig=a;let r=new Set([...e.children].map((n)=>n.dataset.key));e.replaceChildren(...t.map((n)=>{let d=i("div",`activity tone-${n.tone}`);d.dataset.key=n.key;let c=i("button","activity-main");c.type="button";let o=i("span","activity-icon");if(n.image){let s=i("img");s.alt="",s.src=n.image,o.append(s),o.classList.add("art")}else o.append(_(n.icon||"mdi:circle"));let l=i("span","activity-text");if(l.append(i("span","activity-title",n.title),i("span","activity-detail",n.detail)),c.append(o,l),c.addEventListener("click",()=>{if(n.target)this.root.querySelector(n.target)?.scrollIntoView({behavior:"smooth",block:"center"})}),d.append(c),n.control){let s=W(n.control.label,n.control.glyph,n.control.run,"activity-control");d.append(s)}if(!r.has(n.key)&&r.size+t.length>0&&!matchMedia("(prefers-reduced-motion: reduce)").matches)d.animate([{opacity:0,transform:"scale(.82)",filter:"blur(6px)"},{opacity:1,transform:"none",filter:"blur(0)"}],{duration:520,easing:"cubic-bezier(.3,1.35,.5,1)"});return d})),e.hidden=!t.length}buildRooms(){let e=i("article","rooms-card"),t=i("div","rooms-head");t.append(i("h2","","Rooms")),this.nodes.roomsSummary=i("span","rooms-summary"),t.append(this.nodes.roomsSummary),e.append(t);let a=i("div","rooms-list");return(this.config.rooms||[]).forEach((r,n)=>{let d=i("div","room-row");d.style.setProperty("--room",nt[n%nt.length]);let c=i("button","room-open");c.type="button",c.setAttribute("aria-label",`Open ${r.name}`);let o=i("span","room-icon");o.append(_(r.icon));let l=i("span","room-text"),s=i("span","room-detail");l.append(i("span","room-name",r.name),s),c.append(o,l),c.addEventListener("click",()=>{this.room=r.id,this.build(),this.update(),window.scrollTo({top:0,behavior:"smooth"})});let p=i("span","room-lights"),h=W(`Switch ${r.name} lights`,"mdi:lightbulb-group-outline",()=>void this.toggleRoom(r.id),"room-toggle");d.append(c,p,h),a.append(d),this.roomRows.push({id:r.id,row:d,detail:s,count:p,toggle:h})}),e.append(a),e}roomActivity(e){let t=[],a=(r)=>r?this.entity(r)?.state:void 0;for(let r of this.config.media||[]){if(r.room!==e)continue;let n=a(r.entity);if(n==="playing")t.push(`${r.name.replace(/^Living room /,"")} playing`);else if(/tv/i.test(r.entity)&&n&&!["off","unavailable","unknown","standby"].includes(n))t.push("TV on")}if(this.config.tvs)for(let r of this.config.tvs){if(r.room!==e)continue;let n=a(r.entity);if(n&&!["off","unavailable","unknown","standby"].includes(n))t.push(`${r.name||"TV"} on`)}for(let r of this.config.lights||[])if(r.room===e&&r.door&&a(r.door)==="on")t.push("Door open");if(e===this.place("coffee")||e===this.place("dishwasher")){if(e===this.place("coffee")&&a(this.config.coffee?.entity)==="on")t.push("Coffee on");let r=e===this.place("dishwasher")?this.dishPrefix():void 0,n=r?a(`sensor.${r}_operation_state`):void 0;if(n==="run")t.push("Dishwasher running");else if(n==="finished")t.push("Dishwasher finished")}{let r=this.config.printer?.prefix;if(r&&e===this.place("printer")){let n=a(`sensor.${r}_print_status`),d=Number(a(`sensor.${r}_print_progress`));if(n==="running")t.push(Number.isFinite(d)?`Printing ${Math.round(d)}%`:"Printing");else if(n==="pause")t.push("Print paused")}}if(e===this.place("vacuum")){let r=a(this.config.vacuum);if(r&&["cleaning","returning","paused","error"].includes(r))t.push(r==="cleaning"?"Vacuum cleaning":r==="returning"?"Vacuum heading home":r==="paused"?"Vacuum paused":"Vacuum needs help")}if(e===this.place("tesla")&&this.config.tesla?.prefix){let r=(a(`sensor.${this.config.tesla.prefix}_charging`)||"").toLowerCase();if(r==="charging"||r==="starting")t.push(`${this.config.tesla.name||"Car"} charging`)}return t}async toggleRoom(e){let t=(this.config.lights||[]).filter((n)=>n.room===e&&Q(this.entity(n.entity)?.state));if(!t.length||!H(this.data))return;let a=t.some((n)=>this.entity(n.entity)?.state==="on"),r=t.filter((n)=>this.entity(n.entity)?.state==="on"===a);this.nodes.error.hidden=!0;for(let n of r)this.intend(n.entity,a?"off":"on");this.update(),await Promise.all(r.map((n)=>this.send(n.entity,a?"turn_off":"turn_on")))}renderRooms(){if(!this.roomRows.length)return;let e=0;for(let t of this.roomRows){let a=(this.config.lights||[]).filter((c)=>c.room===t.id),r=a.filter((c)=>this.entity(c.entity)?.state==="on"),n=this.roomActivity(t.id);if(r.length||n.length)e++;t.row.classList.toggle("lit",r.length>0),t.row.classList.toggle("busy",n.length>0),t.count.textContent=r.length?String(r.length):"",t.count.setAttribute("aria-label",`${r.length} of ${a.length} lights on`),t.count.hidden=!r.length;let d=[...n];if(r.length)d.unshift(r.length===a.length&&a.length>1?"All lights on":`${r.length} ${r.length===1?"light":"lights"} on`);t.detail.textContent=d.join(" · ")||(a.length?`${a.length} ${a.length===1?"light":"lights"}, all off`:"Quiet"),t.toggle.hidden=!a.length,t.toggle.classList.toggle("on",r.length>0),t.toggle.setAttribute("aria-pressed",String(r.length>0)),t.toggle.setAttribute("aria-label",r.length?`Turn off ${a.length===1?"the light":"all lights"} in ${t.id.replace(/_/g," ")}`:`Turn on ${a.length===1?"the light":"all lights"} in ${t.id.replace(/_/g," ")}`),t.toggle.title=t.toggle.getAttribute("aria-label"),t.toggle.disabled=!H(this.data)}if(this.nodes.roomsSummary)this.nodes.roomsSummary.textContent=e?`${e} active`:"All quiet"}buildMedia(){let e=i("article","media-card"),t=i("div","media-head");t.append(i("h2","","Listening")),e.append(t);let a=i("div","speakers");a.setAttribute("role","radiogroup"),a.setAttribute("aria-label","Speaker"),this.speakerButtons=[];for(let f of this.config.media||[]){if(this.room!=="home"&&f.room!==this.room)continue;let b=i("button","speaker");b.type="button",b.setAttribute("role","radio");let m=i("img","speaker-photo");m.alt="";let y=Wt(f),u=i("span","speaker-glyph");u.append(_(y.glyph)),U(m,j(y.file),u),b.append(m,u,i("span","speaker-name",f.name.replace(/^Living room /,""))),b.addEventListener("click",()=>{this.selectedMedia=f.entity,this.update()}),this.speakerButtons.push({entity:f.entity,button:b}),a.append(b)}a.hidden=this.speakerButtons.length<2,e.append(a);let r=i("div","media-display"),n=i("div","album"),d=i("img");d.alt="Current album artwork",d.hidden=!0;let c=i("span","album-fallback");c.append(_("mdi:music")),n.append(d,c);let o=i("div","track");this.mediaNodes.title=i("div","track-title"),this.mediaNodes.artist=i("div","track-artist"),o.append(this.mediaNodes.title,this.mediaNodes.artist),r.append(n,o),e.append(r),this.mediaNodes.art=d,this.mediaNodes.fallback=c;let l=i("div","transport");this.mediaNodes.previous=W("Previous track","mdi:skip-previous",()=>void this.media("media_previous_track")),this.mediaNodes.play=W("Play / pause","mdi:play",()=>void this.media("media_play_pause"),"play-button"),this.mediaNodes.next=W("Next track","mdi:skip-next",()=>void this.media("media_next_track")),l.append(this.mediaNodes.previous,this.mediaNodes.play,this.mediaNodes.next),e.append(l);let s=i("div","volume");s.append(_("mdi:volume-low"));let p=i("input");p.type="range",p.min="0",p.max="100",p.step="1",p.setAttribute("aria-label","Speaker volume");let h=oe((f)=>void this.data?.callService("media_player","volume_set",{entity_id:this.selectedMedia,volume_level:f/100}).catch(()=>{}));p.addEventListener("input",()=>{this.mediaNodes.volumeText.textContent=p.value+"%",h(Number(p.value))}),p.addEventListener("change",()=>h(Number(p.value),!0)),this.mediaNodes.volume=p,this.mediaNodes.volumeText=i("span","volume-value"),s.append(p,this.mediaNodes.volumeText),e.append(s);let g=i("button","open-player","Open player");return g.addEventListener("click",()=>O(this,this.selectedMedia)),e.append(g),e}glance(e,t,a,r,n){let d=i("button","glance");d.type="button",d.addEventListener("click",()=>O(this,r));let c=i("span","glance-icon");c.append(_(a));let o=i("div"),l=i("div","glance-state");o.append(i("span","glance-name",t),l);let s=i("span","glance-detail");d.append(c,o,s),e.append(d),this.glanceNodes.push({id:r,state:l,detail:s,kind:n})}optimistic=new Map;entity(e){let t=e?this.data?.states[e]:void 0,a=e?this.optimistic.get(e):void 0;if(!a||!t)return t;let r=a.brightness;if(t.state===a.state&&(r===void 0||a.state!=="on"||Math.abs(Number(t.attributes.brightness||0)-r)<=3)||Date.now()>a.until)return this.optimistic.delete(e),t;return{...t,state:a.state,attributes:{...t.attributes,...r!==void 0?{brightness:r}:{}}}}intend(e,t,a){this.optimistic.set(e,{state:t,brightness:a,until:Date.now()+4000})}async send(e,t,a={}){try{await this.data.callService(e.split(".")[0],t,{entity_id:e,...a})}catch{this.optimistic.delete(e),this.nodes.error.textContent="That light did not respond. Please try again.",this.nodes.error.hidden=!1,this.update()}}dimmers=new Map;dim(e,t,a=!1){let r=this.entity(e)?.state==="on";if(this.intend(e,"on",Math.round(t*2.55)),!r)this.update();let n=this.dimmers.get(e);if(!n)n=oe((d)=>void this.send(e,"turn_on",{brightness_pct:d})),this.dimmers.set(e,n);if(n(t,a),a)this.update()}place(e){return this.config.placement?.[e]??{tv:"living_room",coffee:"kitchen",dishwasher:"kitchen",vacuum:"studio",tesla:"garage",printer:"studio",network:"hallway",energy:"garage"}[e]}tvList(){if(this.config.tvs?.length)return this.config.tvs;let e=this.tvEntity();return e?[{entity:e,name:"TV",room:this.place("tv")}]:[]}tvEntity(){if(this.config.tv)return this.config.tv;return(this.config.media||[]).find((e)=>/(^|[._ ])tv($|[._ ])/i.test(e.entity)||/\bTV\b/.test(e.name))?.entity}dishPrefix(){return this.config.dishwasher?.match(/^sensor\.(.+)_operation_state$/)?.[1]}update(){if(!this.nodes.page)return;let e=this.dark();this.nodes.page.classList.toggle("dark",e),this.nodes.page.classList.toggle("light",!e),this.nodes.page.style.colorScheme=e?"dark":"light";let t=Ae.some(([s])=>s===this.prefs.backdrop)?this.prefs.backdrop:"stone";for(let[s]of Ae)this.nodes.page.classList.toggle(`bd-${s}`,s===t);for(let s of this.swatches)s.button.classList.toggle("selected",s.id===t),s.button.setAttribute("aria-pressed",String(s.id===t));{let s=Vt(new Date().getHours()),p=this.nodes.sky;s.forEach((h,g)=>p.style.setProperty(`--c${(g+1)%5}`,h))}if(this.nodes.theme.setAttribute("aria-label",e?"Switch to light mode":"Switch to dark mode"),this.nodes.theme.title=e?"Switch to light mode":"Switch to dark mode",this.coffee){if(this.coffee.setAttribute("appearance",e?"dark":"light"),this.data)this.coffee.hass=this.data}if(this.tesla){if(this.tesla.setAttribute("appearance",e?"dark":"light"),this.data)this.tesla.hass=this.data}if(this.vacuumCard){if(this.vacuumCard.setAttribute("appearance",e?"dark":"light"),this.data)this.vacuumCard.hass=this.data}if(this.printerCard){if(this.printerCard.setAttribute("appearance",e?"dark":"light"),this.data)this.printerCard.hass=this.data}if(this.networkCard){if(this.networkCard.setAttribute("appearance",e?"dark":"light"),this.data)this.networkCard.hass=this.data}for(let s of[...this.tvCards,this.energyCard,this.dishCard,this.weatherCard]){if(!s)continue;if(s.setAttribute("appearance",e?"dark":"light"),this.data)s.hass=this.data}let a=new Date,r=this.data?.locale?.language||navigator.language;this.nodes.date.textContent=new Intl.DateTimeFormat(r,{weekday:"long",day:"numeric",month:"long"}).format(a);let n=a.getHours(),d=this.room==="home"?`${n<12?"Good morning":n<18?"Good afternoon":"Good evening"}${((s)=>s?`, ${s}`:"")(this.config.name||this.data?.user?.name?.split(" ")[0]||"")}.`:(this.config.rooms||[]).find((s)=>s.id===this.room)?.name||"Home";this.nodes.greeting.textContent=d,this.nodes.clock.textContent=new Intl.DateTimeFormat(r,{hour:"2-digit",minute:"2-digit"}).format(a);let c=(this.config.lights||[]).filter((s)=>this.entity(s.entity)?.state==="on").length;this.nodes.summary.textContent=!H(this.data)?"Home Assistant is disconnected. Controls are unavailable.":this.room==="home"?`${c?`${c} ${c===1?"light is":"lights are"} on`:"All lights are off"}`:(()=>{let s=(this.config.lights||[]).filter((g)=>g.room===this.room),p=s.filter((g)=>this.entity(g.entity)?.state==="on").length,h=(this.config.media||[]).filter((g)=>g.room===this.room).length;return[s.length?`${p?`${p} on`:"No lights on"} · ${s.length} ${s.length===1?"light":"lights"}`:"",h?`${h} ${h===1?"speaker or screen":"speakers and screens"}`:""].filter(Boolean).join(" · ")||"Nothing connected here yet"})(),this.nodes.connection.textContent=H(this.data)?"Home Assistant":"Disconnected";for(let s of this.navs)s.count.textContent=s.id==="home"?"":String((this.config.lights||[]).filter((p)=>p.room===s.id&&this.entity(p.entity)?.state==="on").length||"");let o=this.entity(this.config.weather),l=o?.state==="sunny"?"mdi:weather-sunny":o?.state==="rainy"||o?.state==="pouring"?"mdi:weather-rainy":o?.state==="clear-night"?"mdi:weather-night":"mdi:weather-partly-cloudy";this.nodes.weather.replaceChildren(_(l),i("span","weather-temperature",He(o?.attributes.temperature)?`${Math.round(Number(o?.attributes.temperature))}${o?.attributes.temperature_unit||"°C"}`:"—"),i("span","weather-description",{partlycloudy:"Partly cloudy","clear-night":"Clear night",lightning:"Thunderstorms","lightning-rainy":"Thunderstorms",snowy:"Snow",rainy:"Rain",pouring:"Heavy rain",snowy_rainy:"Sleet",windy:"Windy",fog:"Fog"}[o?.state||""]||X(o?.state))),this.nodes.weather.disabled=!o;for(let s of this.lightTiles){let p=this.entity(s.config.entity),h=H(this.data)&&Q(p?.state),g=p?.state==="on",f=this.litBefore.get(s.config.entity);if(this.litBefore.set(s.config.entity,g),f===!1&&g&&!matchMedia("(prefers-reduced-motion: reduce)").matches)s.toggle.animate([{boxShadow:"0 0 0 0 rgba(255,182,72,.75)"},{boxShadow:"0 0 0 34px rgba(255,182,72,0)"}],{duration:900,easing:"cubic-bezier(.16,1,.3,1)"}),s.element.animate([{filter:"brightness(1.25)"},{filter:"brightness(1)"}],{duration:900,easing:"cubic-bezier(.16,1,.3,1)"});if(s.element.classList.toggle("on",g),s.state.textContent=h?g?s.range&&typeof p?.attributes.brightness==="number"&&p.attributes.brightness>0?Math.round(p.attributes.brightness/255*100)+"%":"On":"Off":"Unavailable",s.toggle.disabled=!h,s.door){let b=this.entity(s.config.door)?.state;s.door.textContent=b==="on"?"Door open":b==="off"?"Door closed":"",s.door.hidden=!s.door.textContent,s.door.classList.toggle("open",b==="on")}if(s.toggle.setAttribute("aria-label",`Turn ${s.config.name} ${g?"off":"on"}`),s.toggle.setAttribute("aria-pressed",String(g)),s.range){let b=p?.attributes.supported_color_modes,m=Array.isArray(b)?b.some((u)=>u!=="onoff"):typeof p?.attributes.brightness==="number",y=Math.round(Number(p?.attributes.brightness||0)/255*100);if(s.range.disabled=!h||!m,!s.range.matches(":active"))s.range.value=String(Math.max(1,y));if(s.range.parentElement.hidden=!m,s.level&&!s.range.matches(":active"))s.level.textContent=g?y>0?y+"%":"On":"Off"}}if(this.nodes.lightCount)this.nodes.lightCount.textContent=`${this.lightTiles.filter((s)=>this.entity(s.config.entity)?.state==="on").length} on`;if(this.mediaNodes.title){let s=this.entity(this.selectedMedia),p=H(this.data)&&Q(s?.state),h=s?.state==="playing",g=!!s?.attributes.media_title;this.mediaNodes.title.textContent=s?.attributes.media_title||(!p?"Unavailable":s?.state==="off"?"Player is off":"Nothing playing"),this.mediaNodes.artist.textContent=s?.attributes.media_artist||s?.attributes.media_album_name||(this.config.media||[]).find((v)=>v.entity===this.selectedMedia)?.name||"";for(let v of this.speakerButtons){let x=v.entity===this.selectedMedia;v.button.classList.toggle("selected",x),v.button.setAttribute("aria-checked",String(x));let w=this.entity(v.entity)?.state;v.button.classList.toggle("playing",w==="playing")}let f=s?.attributes.entity_picture,b=this.mediaNodes.art;if(b.hidden=!f,f&&b.getAttribute("src")!==f)b.src=f;this.mediaNodes.fallback.hidden=!!f;let m=Number(s?.attributes.supported_features||0);for(let[v,x]of[["previous",16],["next",32],["play",h?1:16384]]){let w=this.mediaNodes[v];w.disabled=!p||this.pending.has(this.selectedMedia)||!(m&x)||!h&&!g&&s?.state!=="paused"}this.mediaNodes.play.replaceChildren(_(h?"mdi:pause":"mdi:play")),this.mediaNodes.play.setAttribute("aria-label",h?"Pause playback":"Resume playback");let y=this.mediaNodes.volume,u=Math.round(Number(s?.attributes.volume_level||0)*100);if(y.disabled=!p||!(m&4),this.root.activeElement!==y&&!y.matches(":active"))y.value=String(u),this.mediaNodes.volumeText.textContent=p?u+"%":"—"}for(let s of this.glanceNodes){let p=this.entity(s.id);if(s.state.textContent=X(p?.state),s.detail.textContent="",s.kind==="dishwasher"){let h=this.entity(this.config.dishwasher_progress);if(p?.state?.toLowerCase().includes("run")&&Q(h?.state))s.detail.textContent=h.state+"%"}if(s.kind==="vacuum"){let h=p?.attributes.battery_level;s.state.textContent=X(p?.state),s.detail.textContent=He(h)?h+"%":""}if(s.kind==="car")s.state.textContent=He(p?.state)?p.state+"% battery":"Unavailable",s.detail.textContent=X(this.entity(this.config.car_charging)?.state)}this.renderActivities(),this.renderRooms(),ye(this.root)}async run(e,t){if(this.pending.has(e)||!H(this.data))return;this.pending.add(e),this.nodes.error.hidden=!0,this.update();try{await t()}catch{this.nodes.error.textContent="That control did not respond. Please try again.",this.nodes.error.hidden=!1}finally{this.pending.delete(e),this.update()}}async toggleLight(e){let t=this.entity(e.entity);if(!Q(t?.state)||!H(this.data))return;let a=t.state!=="on";this.nodes.error.hidden=!0,this.intend(e.entity,a?"on":"off"),this.update(),await this.send(e.entity,a?"turn_on":"turn_off")}async media(e){if(!Q(this.entity(this.selectedMedia)?.state))return;await this.run(this.selectedMedia,()=>this.data.callService("media_player",e,{entity_id:this.selectedMedia}))}}function Q(e){return!!e&&e!=="unknown"&&e!=="unavailable"}function He(e){return e!==null&&e!==void 0&&e!==""&&Number.isFinite(Number(e))}if(!customElements.get("flatwhite-coffee-card"))customElements.define("flatwhite-coffee-card",de);if(!customElements.get("flatwhite-tesla-card"))customElements.define("flatwhite-tesla-card",le);if(!customElements.get("flatwhite-vacuum-card"))customElements.define("flatwhite-vacuum-card",ce);if(!customElements.get("flatwhite-tv-card"))customElements.define("flatwhite-tv-card",pe);if(!customElements.get("flatwhite-dishwasher-card"))customElements.define("flatwhite-dishwasher-card",he);if(!customElements.get("flatwhite-printer-card"))customElements.define("flatwhite-printer-card",ge);if(!customElements.get("flatwhite-network-card"))customElements.define("flatwhite-network-card",ue);if(!customElements.get("flatwhite-energy-card"))customElements.define("flatwhite-energy-card",fe);if(!customElements.get("flatwhite-weather-card"))customElements.define("flatwhite-weather-card",me);if(!customElements.get("flatwhite-home-card"))customElements.define("flatwhite-home-card",Ne);var B=window.customCards||(window.customCards=[]);if(!B.some((e)=>e.type==="flatwhite-coffee-card"))B.push({type:"flatwhite-coffee-card",name:"La Marzocco",description:"Micra, original Mini and Mini R. Real finishes and machine controls.",preview:!0});if(!B.some((e)=>e.type==="flatwhite-tesla-card"))B.push({type:"flatwhite-tesla-card",name:"Tesla",description:"Battery, range, charging, lock, sentry, climate and quick actions for a Tesla Fleet car.",preview:!1});if(!B.some((e)=>e.type==="flatwhite-vacuum-card"))B.push({type:"flatwhite-vacuum-card",name:"Robot vacuum",description:"Live map, rooms, start / pause / dock and cleaning mode for Dreame and Mova vacuums.",preview:!1});if(!B.some((e)=>e.type==="flatwhite-tv-card"))B.push({type:"flatwhite-tv-card",name:"TV",description:"Your TV showing today's Two of a Kind illustration, with power, volume, apps and sources.",preview:!1});if(!B.some((e)=>e.type==="flatwhite-dishwasher-card"))B.push({type:"flatwhite-dishwasher-card",name:"Dishwasher",description:"Progress, finish time, programs, options, start and stop for Home Connect dishwashers.",preview:!1});if(!B.some((e)=>e.type==="flatwhite-printer-card"))B.push({type:"flatwhite-printer-card",name:"3D printer",description:"Progress, camera, temperatures and AMS filament for Bambu Lab printers.",preview:!1});if(!B.some((e)=>e.type==="flatwhite-network-card"))B.push({type:"flatwhite-network-card",name:"Network",description:"Internet status, speed test and Tailscale devices.",preview:!1});if(!B.some((e)=>e.type==="flatwhite-weather-card"))B.push({type:"flatwhite-weather-card",name:"Weather",description:"Now, the next hours and the week as temperature-range bars.",preview:!1});if(!B.some((e)=>e.type==="flatwhite-energy-card"))B.push({type:"flatwhite-energy-card",name:"Energy",description:"Home battery, solar, house and grid with the price band and today's grid cost.",preview:!1});if(!B.some((e)=>e.type==="flatwhite-home-card"))B.push({type:"flatwhite-home-card",name:"Flatwhite Home",description:"A personal Home Assistant dashboard with rooms, lights, listening and coffee.",preview:!1});
