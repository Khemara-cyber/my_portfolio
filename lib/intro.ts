import { INTRO_EVENT, PAGE_ENTER_EVENT } from "@/lib/events";

/** sessionStorage key: preloader already played in this session */
export const PRELOADER_KEY = "preloaded";

export const PRELOADER_ID = "preloader";

/**
 * Runs in <head> before first paint. Decides whether the preloader shows
 * (first visit in this session, landing on "/", motion allowed) and starts
 * the hero reveal immediately when it doesn't. Deep links (e.g. a recruiter
 * opening /work/nexhire) never wait behind the preloader.
 */
export const introScript = `(function(){var d=document.documentElement;try{var r=matchMedia("(prefers-reduced-motion: reduce)").matches;if(r||location.pathname!=="/"||sessionStorage.getItem("${PRELOADER_KEY}")){d.dataset.preloader="skip";d.dataset.intro="play"}else{d.dataset.preloader="active"}}catch(e){d.dataset.preloader="skip";d.dataset.intro="play"}})()`;

/**
 * Preloader timeline. Inlined right after the preloader markup so it runs
 * while the HTML is still parsing — it never waits for the JS bundle, so
 * the 1.5s budget holds on slow phones too.
 *
 * The clock starts on the first rendered frame (same as WAAPI), so the
 * counter and the ornament stay in sync even if first paint is delayed.
 * 0–1.0s   counter 000→100, ornament draws (Web Animations API)
 * 1.0–1.5s halves part; hero reveal starts (data-intro="play")
 * Click or any key jumps straight to the split.
 */
export const preloaderScript = `(function(){
var d=document.documentElement,root=document.getElementById("${PRELOADER_ID}");
if(!root||d.dataset.preloader!=="active")return;
scrollTo(0,0);
var EIO="cubic-bezier(0.65,0,0.35,1)",D=1000,done=false,raf=0,anims=[],t0=0;
var counters=root.querySelectorAll("[data-counter]");
var top=root.querySelector("[data-half=top]"),bottom=root.querySelector("[data-half=bottom]");
root.querySelectorAll("svg").forEach(function(svg){
  svg.querySelectorAll("[data-ornament-path]").forEach(function(p,i){
    anims.push(p.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:600,delay:i*25,easing:EIO,fill:"forwards"}));
  });
});
function set(v){var t=String(v).padStart(3,"0");counters.forEach(function(c){c.textContent=t})}
function ease(t){return 1-Math.pow(1-t,3)}
function tick(now){if(!t0)t0=now;var t=Math.min(1,(now-t0)/D);set(Math.round(ease(t)*100));if(t<1)raf=requestAnimationFrame(tick);else finish()}
function finish(){
  if(done)return;done=true;cancelAnimationFrame(raf);set(100);
  anims.forEach(function(a){a.finish()});
  removeEventListener("keydown",finish);
  d.dataset.intro="play";dispatchEvent(new Event("${INTRO_EVENT}"));
  var o={duration:500,easing:EIO,fill:"forwards"};
  top.animate([{transform:"translateY(0)"},{transform:"translateY(-100%)"}],o);
  bottom.animate([{transform:"translateY(0)"},{transform:"translateY(100%)"}],o).onfinish=function(){
    try{sessionStorage.setItem("${PRELOADER_KEY}","1")}catch(e){}
    d.dataset.preloader="done";dispatchEvent(new Event("${PAGE_ENTER_EVENT}"));
  };
}
raf=requestAnimationFrame(tick);
root.addEventListener("click",finish);addEventListener("keydown",finish);
})()`;
