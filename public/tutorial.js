import {viewerSteps,editorSteps} from "./tutorial-steps.js";
let stylePromise;
export function loadTutorialStyle(){
  if(!stylePromise) stylePromise=new Promise((resolve,reject)=>{
    const link=document.createElement("link");link.rel="stylesheet";link.href=new URL("./tutorial.css",import.meta.url).href;
    link.onload=resolve;link.onerror=()=>{link.remove();stylePromise=null;reject(new Error("Tutorial style unavailable"));};
    document.head.append(link);
  });
  return stylePromise;
}
const KEY="moti_tutorial_language";
const labels={en:{view:"How to use",edit:"How to edit",step:"Step",skip:"Skip",previous:"Previous",next:"Next",finish:"Finish",missing:"This control is not currently visible. You can continue to the next step."},hi:{view:"ऐप का उपयोग",edit:"सामान में बदलाव",step:"चरण",skip:"छोड़ें",previous:"पिछला",next:"अगला",finish:"समाप्त",missing:"यह बटन अभी दिखाई नहीं दे रहा है। आप अगले चरण पर जा सकते हैं।"}};
export function openTutorial(mode){
  const steps=mode==="edit"?editorSteps:viewerSteps;
  let lang="en";try{if(localStorage.getItem(KEY)==="hi")lang="hi";}catch{}
  let index=0,closed=false,highlight=null;
  const dialog=document.createElement("dialog");dialog.className="moti-tutorial";dialog.setAttribute("aria-labelledby","moti-tutorial-title");
  const focused=document.querySelector("#shop-menu summary"), scroll={x:window.scrollX,y:window.scrollY};
  function el(tag,text,parent=dialog){const n=document.createElement(tag);if(text!=null)n.textContent=text;parent.append(n);return n;}
  function button(text,action,parent,primary=false){const b=el("button",text,parent);b.type="button";if(primary)b.dataset.primary="";b.onclick=action;return b;}
  function clear(){highlight?.classList.remove("moti-tutorial-highlight");highlight=null;}
  function close(){if(closed)return;closed=true;clear();if(dialog.open)dialog.close();dialog.remove();window.scrollTo(scroll.x,scroll.y);focused?.focus({preventScroll:true});}
  function render(moveFocus=true){
    clear();dialog.replaceChildren();dialog.lang=lang;
    const t=labels[lang],s=steps[index],header=el("div",null);header.className="mt-header";
    el("span",t[mode==="edit"?"edit":"view"]+" · "+t.step+" "+(index+1)+"/"+steps.length,header).className="mt-meta";
    const languages=el("div",null,header);languages.className="mt-lang";languages.setAttribute("role","group");languages.setAttribute("aria-label","Tutorial language");
    for(const [value,name] of [["en","English"],["hi","हिंदी"]]){
      const b=button(name,()=>{lang=value;try{localStorage.setItem(KEY,lang);}catch{}render(false);dialog.querySelector('[data-language="'+value+'"]').focus();},languages);
      b.dataset.language=value;b.lang=value;b.setAttribute("aria-pressed",String(lang===value));
    }
    const h=el("h2",s[lang][0]);h.id="moti-tutorial-title";h.tabIndex=-1;
    el("p",s[lang][1]);
    const target=[...document.querySelectorAll(s.target)].find(n=>n.getClientRects().length&&getComputedStyle(n).visibility!=="hidden");
    if(target){highlight=target;target.classList.add("moti-tutorial-highlight");target.scrollIntoView({block:"start",behavior:"instant"});}
    else el("p",t.missing).className="mt-meta";
    const actions=el("div",null);actions.className="mt-actions";
    button(t.skip,close,actions);button(t.previous,()=>{index--;render();},actions).disabled=index===0;
    button(index===steps.length-1?t.finish:t.next,()=>{if(index===steps.length-1)close();else{index++;render();}},actions,true);
    if(moveFocus)h.focus({preventScroll:true});
  }
  dialog.addEventListener("cancel",e=>{e.preventDefault();close();});
  document.body.append(dialog);dialog.showModal();render();return close;
}
