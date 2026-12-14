const frames=[
 ["dawn-quay",0,"image","Dawn quay","An opening exposure fixes the shore line."],
 ["bridge-note",7,"note","Bridge note","A grease-pencil caption marks this frame."],
 ["tram-cut",15,"image","Tram cut","The tram crosses the center of the reel."],
 ["splice-log",23,"note","Splice log","A paper note flags the repaired transition."],
 ["night-roll",31,"image","Night roll","The last frame records the evening terminal."]
].map(([id,at,type,title,desc])=>({id,at,type,title,desc}));
const lo=(n,a,b)=>Math.max(a,Math.min(b,n));
class OpalTimeline extends HTMLElement{
 #id=frames[0].id;#filter="all";#zoom=1;#focus=0;#drag=null;#raf=0;#cursor=0;
 #media=matchMedia("(prefers-reduced-motion: reduce)");
 #track;#marks;#gate;#radios;#note;#filterBox;#zoomBox;#status;
 #escape=e=>{if(e.key==="Escape"&&this.#drag){e.preventDefault();this.#cancel()}};
 #reduced=()=>{this.#dropCapture();this.#rest()};
 constructor(){
  super();this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML=`<style>
  :host{display:block;color:#e9f5f4;font:500 .96rem/1.5 system-ui,sans-serif}.bench{background:linear-gradient(145deg,#415a62,#293b4a 67%);border:1px solid #90acaf;border-radius:15px;overflow:hidden}svg{display:block;width:100%;height:auto;background:#303e4e;touch-action:pan-y;cursor:ew-resize;user-select:none}.panel{padding:1rem 1.15rem 1.18rem}h2{font:600 1.46rem/1.17 Georgia,serif;margin:0}p{margin:.4rem 0 .85rem;color:#dcebed}.tools{display:flex;flex-wrap:wrap;gap:.55rem 1.1rem;align-items:end}label{display:flex;gap:.45rem;align-items:center;flex-wrap:wrap}select{min-height:44px;background:#304650;color:#ecf8f6;border:1px solid #a6bab8;border-radius:6px;padding:.35rem .6rem;font:inherit}input{accent-color:#e9beb9;min-height:44px}input[type=range]{width:min(38vw,146px)}:is(input,select):focus-visible{outline:3px solid #f7d0cc;outline-offset:3px}fieldset{border:0;padding:0;margin:.65rem 0 .12rem;display:flex;flex-wrap:wrap;gap:.15rem 1rem}legend{color:#e1d7ed;font-size:.87rem}.caption{min-height:1.45em;font-size:.88rem}.status{min-height:1.45em;font-size:.83rem;color:#f0cad2;letter-spacing:.04em;margin:.45rem 0 0}.note{fill:#c9a1d5}.image{fill:#9ed0c7}
  </style><article class="bench">
  <svg viewBox="0 0 720 328" aria-hidden="true"><defs>
  <linearGradient id="base" x2="0" y2="1"><stop stop-color="#485e6a"/><stop offset="1" stop-color="#2d3a4d"/></linearGradient>
  <linearGradient id="opal" x2="1" y2="1"><stop stop-color="#8ab8b0"/><stop offset=".26" stop-color="#d8baa9"/><stop offset=".44" stop-color="#8a9bc2"/><stop offset=".63" stop-color="#ceb9cc"/><stop offset=".81" stop-color="#9ec4bc"/><stop offset="1" stop-color="#c7949e"/></linearGradient>
  <pattern id="grain" width="19" height="13" patternUnits="userSpaceOnUse"><path d="M0 .5h19m-18.5 0v13" stroke="#dae8ee" opacity=".17"/><circle cx="3" cy="2" r=".75" fill="#edf0eb" opacity=".53"/></pattern>
  <pattern id="holes" width="19" height="12" patternUnits="userSpaceOnUse"><rect x="4" y="3" width="9" height="5" rx="1.5" fill="#dce1dc" opacity=".56"/></pattern>
  <radialGradient id="bloom"><stop stop-color="#ffd8d4" stop-opacity=".69"/><stop offset="1" stop-color="#ffc9cc" stop-opacity="0"/></radialGradient>
  <clipPath id="reel"><rect x="87" y="110" width="545" height="140" rx="7"/></clipPath></defs>
  <rect x="4" y="4" width="712" height="320" rx="17" fill="url(#base)" stroke="#9ab9ba" stroke-width="2"/><rect x="17" y="17" width="686" height="294" rx="11" fill="url(#grain)" stroke="#788ca5"/>
  <path d="M31 77V31h51m558 0h50v46m0 173v46h-50m-558 0H31v-46" stroke="#bbaab9" stroke-width="2" fill="none"/>
  <text x="55" y="58" font-family="monospace" font-size="12" letter-spacing="2.6" fill="#edf1e9">OPAL / MICROFILM REGISTER</text>
  <rect x="76" y="97" width="567" height="164" rx="11" fill="#283745" stroke="url(#opal)" stroke-width="5"/><g clip-path="url(#reel)"><rect x="87" y="110" width="545" height="140" fill="url(#opal)" opacity=".22"/><rect x="87" y="111" width="545" height="13" fill="url(#holes)"/><rect x="87" y="237" width="545" height="13" fill="url(#holes)"/><rect x="87" y="125" width="545" height="111" fill="url(#grain)"/><path d="M91 183h536M96 137v88m65-88v88m66-88v88m66-88v88m66-88v88m66-88v88m66-88v88m66-88v88m66-88v88" stroke="#bdcfda" opacity=".33"/><g class="marks"></g>
  <g class="gate"><ellipse class="halo" cx="0" cy="185" rx="56" ry="43" fill="url(#bloom)"/><rect x="-20" y="127" width="40" height="110" rx="5" fill="none" stroke="#efcfd3" stroke-width="2"/><path d="M-4 143h8m-8 81h8m-4-81v81" stroke="#efcfd3" stroke-opacity=".74" stroke-dasharray="2 4"/></g></g>
  <text class="ticks" x="91" y="282" font-family="monospace" font-size="11" fill="#e0e6e8" letter-spacing="2">REEL INDEX</text>
  </svg><div class="panel"><h2>Archive timeline</h2><p>Inspect a graphed reel by date. Filter by mark type or zoom around the selected frame.</p><div class="tools"><label>Show <select><option value="all">All marks</option><option value="image">Images</option><option value="note">Notes</option></select></label><label>Reel zoom <input type="range" min="1" max="3" step="1" value="1"></label></div><fieldset><legend>Visible archive records</legend><div class="records" style="display:contents"></div></fieldset><p class="caption"></p><p class="status" aria-live="polite"></p></div></article>`;
  const q=s=>this.shadowRoot.querySelector(s);
  this.#track=q("svg");this.#marks=q(".marks");this.#gate=q(".gate");this.#radios=q(".records");this.#note=q(".caption");this.#filterBox=q("select");this.#zoomBox=q("input");this.#status=q(".status");
  this.#filterBox.addEventListener("change",()=>this.#pickFilter(this.#filterBox.value));this.#zoomBox.addEventListener("input",()=>this.#pickZoom(+this.#zoomBox.value));
  this.#track.addEventListener("pointerdown",e=>this.#start(e));this.#track.addEventListener("pointermove",e=>this.#move(e));this.#track.addEventListener("pointerup",e=>this.#finish(e));
  for(const type of ["pointercancel","lostpointercapture"])this.#track.addEventListener(type,e=>{if(this.#drag?.id===e.pointerId)this.#cancel()});
 }
 connectedCallback(){this.#media.addEventListener("change",this.#reduced);this.ownerDocument.addEventListener("keydown",this.#escape);this.#buildRadios();this.#reflect();this.#rest()}
 disconnectedCallback(){this.#media.removeEventListener("change",this.#reduced);this.ownerDocument.removeEventListener("keydown",this.#escape);this.#dropCapture();cancelAnimationFrame(this.#raf)}
 get value(){return this.#id}
 set value(id){const found=frames.find(f=>f.id===id);if(found&&this.#visible().includes(found))this.#pick(found,false,"program")}
 get filter(){return this.#filter}
 set filter(raw){if(["all","image","note"].includes(raw))this.#pickFilter(raw,false)}
 get zoom(){return this.#zoom}
 set zoom(raw){if(typeof raw==="number"&&Number.isFinite(raw))this.#pickZoom(raw)}
 #visible(){return frames.filter(f=>this.#filter==="all"||f.type===this.#filter)}
 #current(){return frames.find(f=>f.id===this.#id)}
 #window(){const span=31/this.#zoom,start=lo(this.#focus-span/2,0,31-span);return [start,span]}
 #x(date){const [start,span]=this.#window();return 109+(date-start)*501/span}
 #date(e){const rect=this.#track.getBoundingClientRect();const [start,span]=this.#window();return start+lo(((e.clientX-rect.x)/rect.width*720-109)/501,0,1)*span}
 #emit(reason){this.dispatchEvent(new CustomEvent("opal-select",{bubbles:true,composed:true,detail:{id:this.value,filter:this.filter,reason}}))}
 #pickFilter(raw,emit=true){this.#dropCapture();this.#status.textContent="";this.#filter=raw;const before=this.#id;if(!this.#visible().includes(this.#current()))this.#id=this.#visible()[0].id;this.#focus=this.#current().at;this.#buildRadios();this.#reflect();this.#rest();if(emit&&before!==this.#id)this.#emit("filter")}
 #pickZoom(raw){this.#dropCapture();this.#status.textContent="";this.#zoom=lo(Math.round(raw),1,3);this.#focus=this.#current().at;this.#reflect();this.#rest()}
 #buildRadios(){
  this.#radios.replaceChildren(...this.#visible().map(f=>{
   const label=this.ownerDocument.createElement("label"),r=this.ownerDocument.createElement("input");
   r.type="radio";r.name="archive-frames";r.value=f.id;r.addEventListener("change",()=>{if(r.checked)this.#pick(f,true,"keyboard-or-radio")});label.append(r,this.ownerDocument.createTextNode(f.title));return label
  }));
 }
 #reflect(){this.#filterBox.value=this.#filter;this.#zoomBox.value=this.#zoom;for(const r of this.#radios.querySelectorAll("input"))r.checked=r.value===this.#id;this.#note.textContent=this.#current().title+" · "+this.#current().desc}
 #pick(f,emit,reason){
  if(reason!=="pointer")this.#status.textContent="";const old=this.#id;this.#id=f.id;const [start,span]=this.#window();if(f.at<start||f.at>start+span)this.#focus=f.at;
  this.#reflect();this.#animate();if(emit&&old!==this.#id)this.#emit(reason)
 }
 #start(e){if(!e.isPrimary||e.button!==0||this.#drag)return;cancelAnimationFrame(this.#raf);this.#drag={id:e.pointerId,x:e.clientX,y:e.clientY,dir:0,frame:null};this.#track.setPointerCapture(e.pointerId)}
 #move(e){
  const g=this.#drag;if(g?.id!==e.pointerId)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(!g.dir&&Math.hypot(dx,dy)>6)g.dir=Math.abs(dx)>Math.abs(dy)?1:-1;
  if(g.dir!==1)return;
  const t=this.#date(e),[start,span]=this.#window();
  const inside=this.#visible().filter(f=>f.at>=start&&f.at<=start+span);
  g.frame=inside.reduce((a,b)=>Math.abs(b.at-t)<Math.abs(a.at-t)?b:a,this.#current());
  this.#status.textContent="Preview: "+g.frame.title;
  if(!this.#media.matches)this.#draw(this.#x(g.frame.at),.43)
 }
 #dropCapture(){const g=this.#drag;this.#drag=null;if(g&&this.#track.hasPointerCapture(g.id))this.#track.releasePointerCapture(g.id)}
 #finish(e){const g=this.#drag;if(g?.id!==e.pointerId)return;this.#dropCapture();if(g.dir===1&&g.frame){this.#status.textContent="Selected "+g.frame.title;this.#pick(g.frame,true,"pointer")}else this.#animate()}
 #cancel(){this.#dropCapture();this.#status.textContent="Preview cancelled.";this.#animate()}
 #rest(){cancelAnimationFrame(this.#raf);this.#draw(this.#x(this.#current().at),0)}
 #animate(){
  cancelAnimationFrame(this.#raf);const target=this.#x(this.#current().at);
  if(this.#media.matches||!this.isConnected){this.#draw(target,0);return}
  const from=this.#cursor,since=performance.now();
  const frame=now=>{const t=lo((now-since)/600,0,1);if(t===1){this.#draw(target,0);return}this.#draw(from+(target-from)*(1-(1-t)**3),Math.sin(Math.PI*t)**2);this.#raf=requestAnimationFrame(frame)};
  this.#raf=requestAnimationFrame(frame)
 }
 #draw(x,glow){
  this.#cursor=x;this.#gate.setAttribute("transform","translate("+x+" 0)");this.#gate.querySelector(".halo").setAttribute("opacity",String(.22+glow*.74));
  const ns="http://www.w3.org/2000/svg";this.#marks.replaceChildren(...this.#visible().map(f=>{
   const g=this.ownerDocument.createElementNS(ns,"g"),dot=this.ownerDocument.createElementNS(ns,"circle"),label=this.ownerDocument.createElementNS(ns,"text");
   g.setAttribute("transform","translate("+this.#x(f.at)+" 0)");g.dataset.frame=f.id;
   dot.setAttribute("cy","183");dot.setAttribute("r",f.id===this.#id?"7":"5");dot.setAttribute("class",f.type);dot.setAttribute("stroke","#d5dfe6");
   label.setAttribute("y",f.type==="image"?"161":"211");label.setAttribute("text-anchor","middle");label.setAttribute("font-size","9");label.setAttribute("font-family","monospace");label.setAttribute("fill","#f0eeed");label.textContent=String(f.at).padStart(2,"0");g.append(dot,label);return g
  }));
  this.#track.querySelector(".ticks").textContent="REEL INDEX · "+this.#zoom+"×";
 }
}
if(!customElements.get("opal-timeline"))customElements.define("opal-timeline",OpalTimeline);
export {OpalTimeline};
