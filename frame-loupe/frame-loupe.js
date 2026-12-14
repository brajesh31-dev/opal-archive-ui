class OpalLoupe extends HTMLElement{
 #zoom=1;#input;#frame;#out;
 constructor(){
  super();this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML=`<style>:host{display:block;color:#ecf7f6;font:500 .96rem/1.5 system-ui,sans-serif}.bench{overflow:hidden;border:1px solid #92aaaa;border-radius:15px;background:#364e58}svg{display:block;width:100%;max-height:285px}.panel{padding:1rem 1.12rem}h2{font:600 1.45rem/1.1 Georgia,serif;margin:0}p{color:#e1e9ed;margin:.38rem 0 .8rem}label{display:flex;align-items:center;gap:.55rem;flex-wrap:wrap}input{accent-color:#edc0cb;min-height:44px;width:min(54%,230px)}input:focus-visible{outline:3px solid #f5cbd2;outline-offset:4px}output{display:block;color:#eac4d1}</style>
  <article class="bench"><svg viewBox="0 0 720 281" aria-hidden="true"><defs><linearGradient id="bench" x2="0" y2="1"><stop stop-color="#536b76"/><stop offset="1" stop-color="#2d4051"/></linearGradient><linearGradient id="glass" x2="1" y2="1"><stop stop-color="#adc8ca"/><stop offset=".4" stop-color="#c6aec5"/><stop offset=".62" stop-color="#839eb7"/><stop offset="1" stop-color="#d6bfab"/></linearGradient><pattern id="film" width="12" height="9" patternUnits="userSpaceOnUse"><path d="M0 2h5m-2 4h6" stroke="#cfe2e3" stroke-width=".8" opacity=".28"/></pattern><clipPath id="well"><circle cx="360" cy="145" r="93"/></clipPath></defs>
  <rect x="8" y="8" width="704" height="265" rx="14" fill="url(#bench)" stroke="#9eb1b6"/><rect x="23" y="23" width="674" height="236" rx="8" fill="url(#film)" stroke="#8ba1a7"/>
  <text x="49" y="53" font-family="monospace" font-size="12" letter-spacing="2.2" fill="#e9e5ec">FRAME LOUPE / OPTICAL PLATE</text>
  <path d="M139 145h102m238 0h102m-387 21h32m269 0h32" fill="none" stroke="#c3d7dc" opacity=".71"/>
  <circle cx="360" cy="145" r="105" fill="url(#glass)" stroke="#e2c4d1" stroke-width="2"/>
  <g clip-path="url(#well)"><svg class="sample" x="266" y="51" width="188" height="188" viewBox="0 0 180 180"><rect width="180" height="180" fill="#768891"/><path d="M0 124l46-51 47 36 44-42 43 44v69H0z" fill="#4b6270"/><path d="M0 143l34-35 22 25 24-34 19 21 23-33 58 35v58H0z" fill="#213c4d"/><circle cx="129" cy="44" r="20" fill="#dde2dd"/><path d="M13 143q64-61 143-14M6 154q68-51 156-10" fill="none" stroke="#b6c8c8" stroke-width="2"/><rect width="180" height="180" fill="url(#film)"/></svg></g>
  <circle cx="360" cy="145" r="93" fill="none" stroke="#e1d3de" stroke-width="3"/><path d="M360 63v22m0 120v22m-82-82h22m120 0h22" stroke="#e6ccd6" stroke-width="1.8"/>
  </svg><div class="panel"><h2>Frame loupe</h2><p>Inspect the center of a single frame with a real cropped view at three magnifications.</p><label>Magnification <input type="range" min="1" max="3" step="1" value="1"></label><output aria-hidden="true"></output></div></article>`;
  this.#input=this.shadowRoot.querySelector("input");this.#frame=this.shadowRoot.querySelector(".sample");this.#out=this.shadowRoot.querySelector("output");
  this.#input.addEventListener("input",()=>this.#set(+this.#input.value,true))
 }
 connectedCallback(){this.#draw()}
 get value(){return this.#zoom}
 set value(n){if(typeof n==="number"&&Number.isFinite(n))this.#set(n,false)}
 #set(n,emit){const old=this.#zoom;this.#zoom=Math.max(1,Math.min(3,Math.round(n)));this.#draw();if(emit&&old!==this.#zoom)this.dispatchEvent(new CustomEvent("opal-loupe-change",{bubbles:true,composed:true,detail:{value:this.value}}))}
 #draw(){const size=180/this.#zoom,offset=(180-size)/2;this.#input.value=this.#zoom;this.#frame.setAttribute("viewBox",[offset,offset,size,size].join(" "));this.#out.value=this.#zoom+"× CENTER CROP · "+Math.round(100/this.#zoom**2)+"% AREA"}
}
if(!customElements.get("opal-loupe"))customElements.define("opal-loupe",OpalLoupe);
export {OpalLoupe};
