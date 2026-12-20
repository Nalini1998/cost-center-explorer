(function(){
"use strict";
const viMonths=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function lang(){return window.appLanguage?window.appLanguage():(localStorage.getItem("labour-law-language")==="en"?"en":"vi");}
function dateParts(iso){const m=String(iso||"").match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?{y:+m[1],m:+m[2],d:+m[3]}:null;}
function formatISODate(iso){const p=dateParts(iso);if(!p)return iso||"";return lang()==="vi"?String(p.d).padStart(2,"0")+"-"+String(p.m).padStart(2,"0")+"-"+p.y:String(p.d).padStart(2,"0")+"-"+viMonths[p.m-1]+"-"+String(p.y).slice(-2);}
function dateToISO(input){return input?.value||"";}
function formatDateInput(input){if(!input||input.type!=="date")return;const p=dateParts(input.value);if(!p)return;input.title=formatISODate(input.value);input.setAttribute("aria-label",formatISODate(input.value));}
function updateDates(){document.querySelectorAll('input[type="date"]').forEach(formatDateInput);document.querySelectorAll("[data-iso-date]").forEach(el=>{const iso=el.getAttribute("data-iso-date");el.textContent=formatISODate(iso);});}
window.formatISODate=formatISODate;window.dateToISO=dateToISO;
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",updateDates);else updateDates();
window.addEventListener("app:languagechange",updateDates);
})();