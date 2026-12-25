export const STOPS = Object.freeze([
  {id:'inn',label:'Inn',x:12,y:72},{id:'willow',label:'Willow',x:32,y:36},
  {id:'grove',label:'Grove',x:14,y:14},{id:'bridge',label:'Bridge',x:50,y:61},
  {id:'ridge',label:'Ridge',x:65,y:22},{id:'archive',label:'Archive',x:85,y:52},
  {id:'camp',label:'Camp',x:69,y:84}
].map(Object.freeze));
const edges=[['inn','willow',3],['inn','bridge',5],['willow','bridge',3],['willow','grove',2],
['willow','ridge',4],['grove','ridge',7],['bridge','camp',3],['bridge','archive',6],
['camp','archive',4],['ridge','archive',5]];
export const TRAILS=Object.freeze(edges.map(row=>Object.freeze(row)));
const byId=new Map(STOPS.map(s=>[s.id,s]));
const cost=(a,b)=>TRAILS.find(e=>e[0]===a&&e[1]===b||e[0]===b&&e[1]===a)?.[2];
const count=path=>path.slice(1).reduce((n,b,i)=>n+cost(path[i],b),0);
const validLimit=n=>{const value=Number(n);if(!Number.isInteger(value)||value<3||value>99)throw new RangeError('Limit must be an integer between 3 and 99');return value};
export function createTrailModel({start='inn',limit=18}={}){
  if(!byId.has(start))throw new RangeError('Unknown start');
  let origin=start,budget=validLimit(limit),route=[start];
  const snapshot=()=>Object.freeze({start:origin,limit:budget,path:Object.freeze(route.slice()),current:route.at(-1),distance:count(route),remaining:budget-count(route),options:Object.freeze(STOPS.filter(s=>cost(route.at(-1),s.id)!==undefined&&!route.includes(s.id)&&count(route)+cost(route.at(-1),s.id)<=budget).map(s=>s.id))});
  const result=(accepted,reason)=>Object.freeze({accepted,reason,state:snapshot()});
  return Object.freeze({
    snapshot,
    append(id){const current=route.at(-1);if(!byId.has(id))return result(false,'Unknown stop');if(route.includes(id))return result(false,'That stop is already in the ribbon');const step=cost(current,id);if(step===undefined)return result(false,'Choose a connected trail from the current stop');if(count(route)+step>budget)return result(false,'Not enough journey units');route=[...route,id];return result(true,byId.get(id).label+' added')},
    undo(){if(route.length===1)return result(false,'The ribbon has no step to undo');const removed=route.at(-1);route=route.slice(0,-1);return result(true,byId.get(removed).label+' removed')},
    reset(){route=[origin];return result(true,'Journey ribbon reset')},
    setStart(id){if(!byId.has(id))throw new RangeError('Unknown start');origin=id;route=[id];return snapshot()},
    setLimit(value){budget=validLimit(value);while(count(route)>budget)route=route.slice(0,-1);return snapshot()},
    setPath(value){if(!Array.isArray(value)||value.length<1||value[0]!==origin||new Set(value).size!==value.length||value.some(x=>!byId.has(x))||value.slice(1).some((v,i)=>cost(value[i],v)===undefined)||count(value)>budget)throw new RangeError('Path must start at origin, use connected unique stops and fit the limit');route=value.slice();return snapshot()}
  });
}
const css=`:host{display:block;--trail-paper:#f6efd9;--trail-ink:#263b38;--trail-gold:#a56d2e;--trail-accent:#4d7461;color:var(--trail-ink);font:14px/1.5 system-ui, sans-serif;container-type:inline-size}*{box-sizing:border-box}.sheet{border:1px solid var(--trail-ink);background:var(--trail-paper);box-shadow:5px 5px #758b753b;overflow:hidden;padding:clamp(8px,3cqi,24px);border-radius:2px}.mast{display:flex;align-items:baseline;justify-content:space-between;gap:8px;border-bottom:3px double var(--trail-ink);padding:0 0 10px}.mast h2{font:700 clamp(22px,6cqi,42px)/1 Georgia,serif;margin:0;letter-spacing:-.045em}.stamp{font:700 11px ui-monospace,monospace;letter-spacing:.12em;text-align:right}.map{position:relative;isolation:isolate;aspect-ratio:8/5;margin:12px 0;border:1px solid #52695b;background:#e7ead1;overflow:hidden}.map svg{display:block;width:100%;height:100%;position:absolute;inset:0}.land{fill:#e3e9d3;stroke:#708976;stroke-width:2}.ink{fill:none;stroke:#536858;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.water{fill:none;stroke:#719da1;stroke-width:18;opacity:.45}.route{fill:none;stroke:#9a885e;stroke-width:5;stroke-dasharray:6 8;stroke-linecap:round;opacity:.7}.route.selected{stroke:#416a55;stroke-width:7;stroke-dasharray:1 0;opacity:1;transition:stroke .3s,opacity .3s}.stop{position:absolute;transform:translate(-50%,-50%);min-width:44px;min-height:44px;max-width:25%;border:1px solid #52695b;border-radius:2px;padding:3px 6px;background:#fff8e2;color:#263b38;font:700 clamp(10px,2.7cqi,13px)/1.05 Georgia,serif;box-shadow:2px 3px #7382705c;cursor:pointer;transition:background .2s,box-shadow .2s,filter .2s}.stop:hover{box-shadow:3px 4px #53685880;filter:brightness(1.04)}.stop[aria-current=step]{border:2px solid var(--trail-gold);background:#f4d99c;box-shadow:0 0 0 3px #f4d99c75}.stop[data-visited=true]{background:#a8c3a5}.stop[aria-disabled=true]:not([data-visited=true]){opacity:.55}.stop:focus-visible,button:focus-visible{outline:3px solid #a13e32;outline-offset:3px}.stop[data-available=true]::after{content:' ';position:absolute;bottom:-4px;left:calc(50% - 3px);width:6px;height:6px;background:var(--trail-accent);border:1px solid #fff8e2;border-radius:50%;animation:glow 1.8s ease-in-out infinite}.fig{font:italic 13px Georgia,serif;margin:0 0 10px}.log{border-top:1px solid #819482;display:flex;gap:10px;flex-wrap:wrap;align-items:center;padding:10px 0}.distance{font:700 18px ui-monospace,monospace}.ribbon{display:flex;flex-wrap:wrap;gap:4px;min-height:34px;margin:8px 0;padding:0;list-style:none}.ribbon li{padding:3px 9px;background:#e0e8d3;border:1px solid #829180;border-radius:2px;box-shadow:1px 2px #8d9c8555}.ribbon li:last-child{background:#f3d99d;border-color:#b58a43}.actions{display:flex;flex-wrap:wrap;gap:8px}.actions button{font:700 13px system-ui,sans-serif;min-width:44px;min-height:44px;border:1px solid #53705f;background:#fbf4dd;color:#263b38;padding:6px 10px;cursor:pointer}.actions button:disabled{opacity:.5;cursor:default}.status{min-height:1.5em;margin:8px 0 0;overflow-wrap:anywhere}@keyframes glow{50%{box-shadow:0 0 0 4px #4d746138}}@container(max-width:320px){.map{min-height:200px}.stop{font-size:10px;padding:2px;max-width:none}}@media(prefers-reduced-motion:reduce){*,*::after{animation:none!important;transition:none!important}}`;
const ns='http://www.w3.org/2000/svg';
const element=(tag,text,attrs={})=>{const x=document.createElement(tag);if(text!==undefined)x.textContent=text;Object.entries(attrs).forEach(([k,v])=>x.setAttribute(k,String(v)));return x};
const vector=(tag,attrs={})=>{const x=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>x.setAttribute(k,String(v)));return x};
const coord=s=>[s.x*8,s.y*5];
function illustration(svg){
  svg.append(vector('rect',{width:800,height:500,fill:'#eef0dc'}));
  svg.append(vector('path',{class:'land',d:'M0 420 Q160 300 310 412 T580 345 Q720 286 800 351V500H0Z'}));
  svg.append(vector('path',{class:'land',d:'M0 166 L80 52 132 119 223 32 320 166 410 62 474 151 Q511 185 570 105 L655 22 800 167V0H0Z'}));
  svg.append(vector('path',{class:'water',d:'M420 -10 Q371 100 455 188 T474 335 Q430 414 530 510'}));
  svg.append(vector('path',{class:'ink',d:'M0 166 L80 52 132 119 223 32 320 166 410 62 474 151 M155 116 223 32 264 115 235 91 215 106 197 82 M591 117 655 22 724 126 679 91 654 106 636 76 M0 420 Q160 300 310 412 T580 345 Q720 286 800 351'}));
  for(const [x,y] of [[32,240],[55,281],[112,215],[273,274],[290,309],[580,260],[614,292],[751,230],[752,280],[40,433],[184,451],[718,435]]){
    svg.append(vector('path',{class:'ink',d:`M${x} ${y+20}l0 -29m-11 18 11-18 11 18m-8 10 8-12 8 12`}));
  }
  svg.append(vector('path',{class:'ink',d:'M351 268l45 -26 42 18-12 11-42-10-21 17m-10 -10 12 16m23 -28 13 19 M681 379l20-28 27 29h-47m5 0v19h34v-19 M71 347l18-23 20 23v15H71Z M90 327l0 -13m176 -110q12 -21 25 0m-22 -7q15 -14 26 1'}));
}
const Base=globalThis.HTMLElement??class {};
export class TrailWeave extends Base {
  static observedAttributes=['start','limit'];
  #model=createTrailModel();#root;#buttons=[];#lines=[];#ribbon;#distance;#status;#undo;#focus=0;
  constructor(){super();if(typeof this.attachShadow==='function')this.#root=this.attachShadow({mode:'open'});}
  connectedCallback(){if(this.#buttons.length===0){this.#build();this.#sync();}}
  attributeChangedCallback(name,old,value){if(old===value)return;try{if(name==='start'){this.#model.setStart(value??'inn');this.#focus=STOPS.findIndex(s=>s.id===this.state.start);}if(name==='limit')this.#model.setLimit(value??18);this.#sync();}catch(error){if(this.#status)this.#status.textContent=error.message}}
  get state(){return this.#model.snapshot()}get path(){return this.state.path.slice()}set path(value){this.#model.setPath(value);this.#sync()}
  get limit(){return this.state.limit}set limit(value){this.#model.setLimit(value);this.#sync()}
  reset(){this.#model.reset();this.#sync()}undo(){const result=this.#model.undo();this.#sync();return result}
  #build(){
    const root=this.#root,style=element('style',css);root.append(style);const sheet=element('section',undefined,{'class':'sheet','part':'sheet','aria-label':'Trail weave'});
    const mast=element('header',undefined,{'class':'mast'});const title=element('h2');const slot=element('slot','Trail Weave',{name:'heading'});title.append(slot);mast.append(title,element('span','WAYFARER / MAP 27',{'class':'stamp'}));sheet.append(mast);
    const map=element('div',undefined,{'class':'map','part':'map','role':'group','aria-label':'Illustrated route stops; use arrow keys to choose a stop, then activate it'});
    const svg=vector('svg',{viewBox:'0 0 800 500',preserveAspectRatio:'none','aria-hidden':'true',focusable:'false'});illustration(svg);
    for(const e of TRAILS){const a=coord(byId.get(e[0])),b=coord(byId.get(e[1])),line=vector('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],class:'route','data-edge':e.join(':')});svg.append(line);this.#lines.push({edge:e,line})}
    map.append(svg);
    STOPS.forEach((s,i)=>{const b=element('button',s.label,{type:'button','class':'stop','part':'stop','data-stop':s.id,tabindex:i===0?'0':'-1'});b.style.left=s.x+'%';b.style.top=s.y+'%';b.addEventListener('click',()=>{this.#focus=i;this.#perform(this.#model.append(s.id),'append')});b.addEventListener('keydown',event=>{const keys={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};let next;if(event.key==='Home')next=0;else if(event.key==='End')next=STOPS.length-1;else if(event.key in keys)next=(i+keys[event.key]+STOPS.length)%STOPS.length;else return;event.preventDefault();this.#focus=next;this.#sync();this.#buttons[next].focus()});map.append(b);this.#buttons.push(b)});
    sheet.append(map,element('p','Trace your own illustrated trail, not the shortest route. Select a connected, unvisited stop; all distances are fictional units.',{'class':'fig'}));
    const log=element('div',undefined,{'class':'log','part':'summary'});this.#distance=element('span',undefined,{'class':'distance','role':'status','aria-live':'polite'});log.append(this.#distance);sheet.append(log);
    this.#ribbon=element('ol',undefined,{'class':'ribbon','part':'ribbon','aria-label':'Ordered route'});sheet.append(this.#ribbon);
    const actions=element('div',undefined,{'class':'actions'});this.#undo=element('button','Undo stop',{type:'button'});const reset=element('button','Reset ribbon',{type:'button'});this.#undo.addEventListener('click',()=>this.#perform(this.#model.undo(),'undo'));reset.addEventListener('click',()=>this.#perform(this.#model.reset(),'reset'));actions.append(this.#undo,reset);sheet.append(actions);
    this.#status=element('p',undefined,{'class':'status','role':'status','part':'status'});sheet.append(this.#status);root.append(sheet);
  }
  #sync(){
    if(!this.#distance)return;const state=this.state;
    this.#distance.textContent=state.distance+' / '+state.limit+' journey units · '+state.remaining+' left';
    this.#ribbon.replaceChildren(...state.path.map(id=>element('li',byId.get(id).label)));
    this.#undo.disabled=state.path.length===1;
    for(let i=0;i<STOPS.length;i++){const id=STOPS[i].id,button=this.#buttons[i];button.tabIndex=i===this.#focus?0:-1;button.dataset.visited=String(state.path.includes(id));button.dataset.available=String(state.options.includes(id));button.setAttribute('aria-disabled',String(!state.options.includes(id)));if(id===state.current)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');button.setAttribute('aria-label',byId.get(id).label+(id===state.current?', current stop':state.path.includes(id)?', visited':state.options.includes(id)?', available':', unavailable'))}
    for(const {edge,line} of this.#lines){const selected=state.path.slice(1).some((v,i)=>(state.path[i]===edge[0]&&v===edge[1])||(state.path[i]===edge[1]&&v===edge[0]));line.classList.toggle('selected',selected)}
  }
  #perform(result,action){this.#sync();this.#status.textContent=result.reason;if(result.accepted)this.dispatchEvent(new CustomEvent('trail-change',{detail:Object.freeze({action,...result.state}),bubbles:true,composed:true}))}
}
if(globalThis.customElements&&!customElements.get('frieren-trail-weave'))customElements.define('frieren-trail-weave',TrailWeave);
