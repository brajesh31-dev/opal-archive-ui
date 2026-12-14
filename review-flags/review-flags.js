const marks=["catalog","scratch","caption"];
class OpalFlags extends HTMLElement{
 #selected=new Set();#fields;#view;#out;
 constructor(){
  super();this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML=`<style>:host{display:block;color:#edf5f3;font:500 .96rem/1.5 system-ui,sans-serif}.bench{overflow:hidden;border:1px solid #91a9ac;border-radius:15px;background:#344b56}svg{display:block;width:100%;max-height:259px}.panel{padding:1rem 1.12rem}h2{font:600 1.45rem/1.12 Georgia,serif;margin:0}p{color:#dce9eb;margin:.38rem 0 .65rem}fieldset{border:0;padding:0;margin:0;display:flex;gap:.45rem 1rem;flex-wrap:wrap}label{display:flex;align-items:center;gap:.37rem;min-height:44px}input{accent-color:#dfb9ce}input:focus-visible{outline:3px solid #f4d1d2;outline-offset:3px}output{display:block;font-size:.87rem;color:#e7cce1}.flag{opacity:.24;transition:opacity 330ms ease,transform 410ms cubic-bezier(.2,.79,.22,1)}.flag.on{opacity:1;transform:translateY(-11px)}@media(prefers-reduced-motion:reduce){.flag{transition:none}}</style>
  <article class="bench"><svg viewBox="0 0 720 255" aria-hidden="true"><defs><linearGradient id="glass" x2="0" y2="1"><stop stop-color="#5d7580"/><stop offset="1" stop-color="#31485a"/></linearGradient><linearGradient id="opal" x2="1" y2="1"><stop stop-color="#96c7bd"/><stop offset=".38" stop-color="#c7a7c0"/><stop offset=".69" stop-color="#a6ced3"/><stop offset="1" stop-color="#e3c2a9"/></linearGradient><pattern id="grain" width="11" height="8" patternUnits="userSpaceOnUse"><path d="M0 2h7m-3 4h7" stroke="#d6dcde" opacity=".21" stroke-width=".7"/></pattern></defs>
  <rect x="9" y="9" width="702" height="237" rx="14" fill="url(#glass)" stroke="#8da7ad"/><rect x="24" y="24" width="672" height="207" rx="8" fill="url(#grain)" stroke="#9fafb4"/><text x="49" y="53" fill="#e9e2e7" font-family="monospace" font-size="12" letter-spacing="2.5">REVIEW / NOTATION RACK</text>
  <rect x="181" y="85" width="356" height="128" rx="12" fill="#263d49" stroke="url(#opal)" stroke-width="4"/><path d="M204 197h310" stroke="#b7bdc1" stroke-opacity=".68"/>
  <g class="flag catalog"><path d="M211 97h84v82l-42-11-42 11z" fill="#a8c5b9" stroke="#d4ded8"/><path d="M227 120h52m-52 15h52m-52 15h34" stroke="#34544e" stroke-width="2"/></g>
  <g class="flag scratch"><path d="M318 97h84v82l-42-11-42 11z" fill="#d6aebf" stroke="#e8d4df"/><path d="M333 144l51-24m-45 34l44-21m-44 27l33-16" stroke="#745869" stroke-width="2"/></g>
  <g class="flag caption"><path d="M425 97h84v82l-42-11-42 11z" fill="#adc5d5" stroke="#d9e7ec"/><path d="M442 119h49v33h-49zm7 9h35m-35 8h27" fill="none" stroke="#3a5568" stroke-width="2"/></g>
  </svg><div class="panel"><h2>Review flags</h2><p>Carry independent review questions along with the selected archive item.</p><fieldset><legend>Review flags</legend><label><input type="checkbox" value="catalog">Catalog data</label><label><input type="checkbox" value="scratch">Scratch</label><label><input type="checkbox" value="caption">Caption</label></fieldset><output aria-hidden="true"></output></div></article>`;
  this.#view=this.shadowRoot.querySelector("svg");this.#out=this.shadowRoot.querySelector("output");this.#fields=[...this.shadowRoot.querySelectorAll("input")];
  for(const r of this.#fields)r.addEventListener("change",()=>{this.#selected=new Set(this.#fields.filter(n=>n.checked).map(n=>n.value));this.#draw();this.dispatchEvent(new CustomEvent("opal-flags-change",{bubbles:true,composed:true,detail:{flags:this.value}}))})
 }
 connectedCallback(){this.#draw()}
 get value(){return marks.filter(n=>this.#selected.has(n))}
 set value(raw){if(Array.isArray(raw)){this.#selected=new Set(raw.filter(x=>marks.includes(x)));this.#draw()}}
 #draw(){for(const field of this.#fields){field.checked=this.#selected.has(field.value);this.#view.querySelector("."+field.value).classList.toggle("on",field.checked)}this.#out.value=this.#selected.size+" OF 3 FLAGS";}
}
if(!customElements.get("opal-flags"))customElements.define("opal-flags",OpalFlags);
export {OpalFlags};
