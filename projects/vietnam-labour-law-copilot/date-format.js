(function(){
"use strict";
const enMonths=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function lang(){return window.appLanguage?window.appLanguage():(localStorage.getItem("labour-law-language")==="en"?"en":"vi");}
function dateParts(iso){
 const m=String(iso||"").match(/^(\\d{4})-(\\d{2})-(\\d{2})$/);
 return m?{y:+m[1],m:+m[2],d:+m[3]}:null;
}
function formatISODate(iso){
 const p=dateParts(iso);if(!p)return iso||"";
 const day=String(p.d).padStart(2,"0");
 return lang()==="vi"?day+"-"+String(p.m).padStart(2,"0")+"-"+p.y:day+"-"+enMonths[p.m-1]+"-"+String(p.y).slice(-2);
}
function dateToISO(input){return input?.value||"";}
function installStyles(){
 if(document.getElementById("localized-date-style"))return;
 const style=document.createElement("style");style.id="localized-date-style";
 style.textContent=".date-field-wrap{position:relative;display:block;width:100%;margin-top:4px}.date-format-display{display:block!important;width:100%!important;margin:0!important;padding-right:42px!important;box-sizing:border-box;background:#fff!important;color:inherit!important;pointer-events:none}.date-native-control{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;margin:0!important;padding:0!important;opacity:.015!important;color:transparent!important;background:transparent!important;cursor:pointer;z-index:2}.date-field-wrap:after{content:'▦';position:absolute;right:13px;top:50%;transform:translateY(-50%);font-size:17px;color:#526b70;pointer-events:none;z-index:1}.date-field-wrap:focus-within .date-format-display{outline:2px solid #72b8ad;outline-offset:1px}";
 document.head.appendChild(style);
}
function enhanceDateInput(input){
 if(input.dataset.localizedDateEnhanced==="true")return;
 input.dataset.localizedDateEnhanced="true";
 const wrapper=document.createElement("span");wrapper.className="date-field-wrap";
 input.parentNode.insertBefore(wrapper,input);
 const display=document.createElement("input");display.type="text";display.readOnly=true;display.tabIndex=-1;display.className="date-format-display";display.setAttribute("aria-hidden","true");
 wrapper.appendChild(display);wrapper.appendChild(input);
 input.classList.add("date-native-control");
 function sync(){display.value=formatISODate(input.value);input.title=display.value;input.setAttribute("aria-label",lang()==="vi"?"Chọn ngày: "+display.value:"Select date: "+display.value);}
 input.addEventListener("input",sync);input.addEventListener("change",sync);
 sync();
}
function updateDates(){
 installStyles();
 document.querySelectorAll('input[type="date"]').forEach(enhanceDateInput);
 document.querySelectorAll('input[type="date"]').forEach(input=>{
  const display=input.parentElement?.querySelector(".date-format-display");
  if(display)display.value=formatISODate(input.value);
 });
 document.querySelectorAll("[data-iso-date]").forEach(el=>{
  const iso=el.getAttribute("data-iso-date");el.textContent=formatISODate(iso);
 });
}
window.formatISODate=formatISODate;window.dateToISO=dateToISO;
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",updateDates);else updateDates();
window.addEventListener("app:languagechange",updateDates);
})();