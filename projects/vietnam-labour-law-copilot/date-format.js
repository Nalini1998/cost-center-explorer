(function(){
"use strict";
const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function valid(y,m,d){const x=new Date(Date.UTC(y,m-1,d));return x.getUTCFullYear()===y&&x.getUTCMonth()===m-1&&x.getUTCDate()===d;}
function parse(value){
 const s=String(value||"").trim();
 let m=s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
 if(m){const y=+m[1],mo=+m[2],d=+m[3];return valid(y,mo,d)?s:"";}
 m=s.match(/^(\d{2})-(\d{2})-(\d{4})$/);
 if(m){const d=+m[1],mo=+m[2],y=+m[3];return valid(y,mo,d)?m[3]+"-"+m[2]+"-"+m[1]:"";}
 m=s.match(/^(\d{1,2})-([A-Za-z]{3})-(\d{2})$/);
 if(m){const d=+m[1],mo=months.findIndex(x=>x.toLowerCase()===m[2].toLowerCase())+1,y=2000+(+m[3]);return mo&&valid(y,mo,d)?String(y).padStart(4,"0")+"-"+String(mo).padStart(2,"0")+"-"+String(d).padStart(2,"0"):"";}
 return "";
}
function format(iso,lang){
 const p=parse(iso);if(!p)return String(iso||"");
 const [y,m,d]=p.split("-").map(Number);
 return lang==="en"?String(d).padStart(2,"0")+"-"+months[m-1]+"-"+String(y).slice(-2):String(d).padStart(2,"0")+"-"+String(m).padStart(2,"0")+"-"+String(y);
}
function lang(){return window.appLanguage?window.appLanguage():"vi";}
function initInput(el){
 if(el.dataset.dateReady==="1")return;
 const iso=parse(el.value);el.dataset.isoDate=iso;el.dataset.dateReady="1";
 el.type="text";el.inputMode=lang()==="vi"?"numeric":"text";el.autocomplete="off";
 el.placeholder=lang()==="vi"?"dd-mm-yyyy":"dd-mmm-yy";
 el.value=format(iso,lang());
 el.addEventListener("blur",()=>{
  const value=parse(el.value);
  if(value){el.dataset.isoDate=value;el.value=format(value,lang());el.removeAttribute("aria-invalid");}
  else if(el.value.trim()){el.setAttribute("aria-invalid","true");el.title=lang()==="vi"?"Nhập ngày theo định dạng dd-mm-yyyy":"Enter date as dd-mmm-yy";}
  else{el.dataset.isoDate="";el.removeAttribute("aria-invalid");}
 });
 el.addEventListener("input",()=>{el.dataset.isoDate=parse(el.value);el.removeAttribute("aria-invalid");});
}
function init(){document.querySelectorAll('input[type="date"]').forEach(initInput);}
window.dateToISO=function(el){if(!el)return"";const p=parse(el.value);return p||el.dataset.isoDate||"";};
window.formatISODate=function(value){return format(value,lang());};
window.addEventListener("app:languagechange",()=>{
 document.querySelectorAll('input[data-date-ready="1"]').forEach(el=>{
  const iso=parse(el.value)||el.dataset.isoDate||"";
  if(iso){el.dataset.isoDate=iso;el.value=format(iso,lang());}
  el.placeholder=lang()==="vi"?"dd-mm-yyyy":"dd-mmm-yy";
  el.inputMode=lang()==="vi"?"numeric":"text";
 });
});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();