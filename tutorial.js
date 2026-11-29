import { viewerSteps, editorSteps } from "./tutorial-steps.js";

// No Firebase imports, live edit handlers, or persistent demo storage.
export function openTutorial(role) {
  if (!["viewer","editor"].includes(role)) return () => {};
  const css = document.createElement("link");
  css.rel = "stylesheet"; css.href = new URL("./tutorial.css", import.meta.url).href;
  document.head.append(css);
  const dialog = document.createElement("dialog");
  dialog.className = "moti-tutorial";
  dialog.setAttribute("aria-labelledby","moti-tutorial-title");
  let steps = [], index = 0, highlight = null, closed = false;
  const fresh = () => ({name:"Demo Sugar",price:50,extra:[],added:[],deleted:false});
  let sample = fresh();
  const focused = document.querySelector("#shop-menu summary");
  const scroll = {x:window.scrollX,y:window.scrollY};
  function el(tag,text,parent=dialog) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    parent.append(node); return node;
  }
  function btn(text, action, parent=dialog, primary=false) {
    const b = el("button",text,parent); b.type="button";
    if(primary) b.dataset.primary="";
    b.addEventListener("click",action); return b;
  }
  function field(label,value,parent,type="text"){
    const l=el("label",label,parent), input=el("input",null,l);
    input.type=type; input.value=value;
    if(type==="number"){input.min="0";input.step="any";}
    return input;
  }
  function clearHighlight(){highlight?.classList.remove("moti-tutorial-highlight");highlight=null;}
  function close(){
    if(closed)return;closed=true;clearHighlight();
    if(dialog.open)dialog.close();dialog.remove();css.remove();
    window.scrollTo(scroll.x,scroll.y);focused?.focus({preventScroll:true});
  }
  function menu(){
    clearHighlight(); dialog.replaceChildren();
    const h=el("h2","Help & Tutorial"); h.id="moti-tutorial-title";
    el("p","Choose a lesson. Nothing opens automatically.");
    btn("How to use",()=>start(viewerSteps),dialog,true);
    if(role==="editor")btn("How to edit",()=>start(editorSteps));
    const actions=el("div",null);actions.className="mt-actions";btn("Close",close,actions);
  }
  function start(list){steps=list;index=0;sample=fresh();render();}
  function practice(kind){
    const area=el("div",null);area.className="mt-demo";
    el("p","Practice only • No changes to store data",area).className="mt-meta";
    const status=el("p","",area);status.className="mt-status";status.setAttribute("role","status");
    const say=message=>{status.textContent=message;};
    if(kind==="search"){
      const input=field("Search sample products","",area);
      const result=el("p","Sugar · Rice · Dal",area);
      input.oninput=()=>{result.textContent=["Sugar","Rice","Dal"].filter(n=>n.toLowerCase().includes(input.value.trim().toLowerCase())).join(" · ")||"No sample matches";};
    }else if(kind==="rates"){
      const rates=el("p","",area);rates.hidden=true;
      btn("Sugar — ₹50 / 1 kg",()=>{rates.hidden=!rates.hidden;rates.textContent="500 g — ₹25 | 1 kg — ₹50";},area);
    }else if(kind==="calculator"){
      const weight=field("Weight (g)","500",area,"number"),price=field("Price (₹)","25",area,"number");
      weight.oninput=()=>{price.value=weight.value!==""&&weight.validity.valid?String(Math.round(Number(weight.value)*50/1000)):"";};
      price.oninput=()=>{weight.value=price.value!==""&&price.validity.valid?String(Math.round(Number(price.value)*1000/50)):"";};
    }else if(kind==="edit"){
      const name=field("Product name",sample.name,area),price=field("1 kg price (₹)",sample.price,area,"number");price.step="1";
      btn("Save demo changes",()=>{if(!name.value.trim()||price.value===""||!price.validity.valid)return say("Enter a name and valid whole-rupee price.");sample.name=name.value.trim();sample.price=Number(price.value);say("Saved demo: "+sample.name+" — ₹"+sample.price);},area,true);
    }else if(kind==="rate"){
      const quantity=field("Quantity","500 g",area),price=field("Price (₹)","25",area,"number");price.step="1";
      const list=el("p",sample.extra.map(r=>r.quantity+" — ₹"+r.price).join(" | "),area);
      btn("Add demo rate",()=>{if(!quantity.value.trim()||price.value===""||!price.validity.valid)return say("Enter a quantity and valid whole-rupee price.");sample.extra.push({quantity:quantity.value.trim(),price:Number(price.value)});list.textContent=sample.extra.map(r=>r.quantity+" — ₹"+r.price).join(" | ");say("Demo rate added.");},area,true);
    }else if(kind==="add"){
      const name=field("New product name","Demo Rice",area),price=field("1 kg price (₹)","60",area,"number");price.step="1";
      const list=el("p",sample.added.map(r=>r.name+" — ₹"+r.price).join(" | "),area);
      btn("Add demo item",()=>{if(!name.value.trim()||price.value===""||!price.validity.valid)return say("Enter a name and valid whole-rupee price.");sample.added.push({name:name.value.trim(),price:Number(price.value)});list.textContent=sample.added.map(r=>r.name+" — ₹"+r.price).join(" | ");say("Demo item added.");},area,true);
    }else if(kind==="delete"){
      const label=el("p",sample.deleted?"Demo product deleted":sample.name+" — ₹"+sample.price,area);
      const remove=btn("Delete demo product",()=>{remove.disabled=true;confirm.hidden=false;cancel.hidden=false;say("Confirm deletion of the sample product.");},area);
      const confirm=btn("Confirm demo deletion",()=>{sample.deleted=true;label.textContent="Demo product deleted";confirm.hidden=true;cancel.hidden=true;say("Deleted from practice only.");},area,true);
      const cancel=btn("Cancel",()=>{confirm.hidden=true;cancel.hidden=true;remove.disabled=false;say("Deletion cancelled.");},area);
      remove.disabled=sample.deleted;confirm.hidden=true;cancel.hidden=true;
    }
  }
  function render(){
    clearHighlight();dialog.replaceChildren();
    const step=steps[index], meta=el("p","STEP "+(index+1)+" OF "+steps.length);meta.className="mt-meta";
    const h=el("h2",step.title);h.id="moti-tutorial-title";
    el("p",step.text);
    if(step.demo)practice(step.demo);
    const actions=el("div",null);actions.className="mt-actions";
    btn("Skip",close,actions);btn("Lessons",menu,actions);
    btn("Previous",()=>{index--;render();},actions).disabled=index===0;
    btn(index===steps.length-1?"Finish":"Next",()=>{if(index===steps.length-1){clearHighlight();dialog.replaceChildren();const title=el("h2","Tutorial completed");title.id="moti-tutorial-title";el("p","All practice data has been discarded.");sample=fresh();btn("Restart",()=>start(steps));btn("Finish",close,dialog,true);}else{index++;render();}},actions,true);
    const target=step.target&&document.querySelector(step.target);
    if(target&&target.getClientRects().length){highlight=target;highlight.classList.add("moti-tutorial-highlight");highlight.scrollIntoView({block:"start",behavior:"instant"});}
    h.tabIndex=-1;h.focus({preventScroll:true});
  }
  dialog.addEventListener("cancel",e=>{e.preventDefault();close();});
  dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();}});
  document.body.append(dialog);menu();dialog.showModal();
  return close;
}
