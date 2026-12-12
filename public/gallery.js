'use strict';
const root=document.documentElement;
const motion=document.querySelector('#motion');
const pref=window.matchMedia('(prefers-reduced-motion: reduce)');
let paused=false;
function motionState(){
  root.classList.toggle('no-motion',paused||pref.matches);
  motion.hidden=pref.matches;
  motion.setAttribute('aria-pressed',String(paused));
  motion.textContent=paused?'Resume motion':'Pause motion';
}
motion.addEventListener('click',()=>{paused=!paused;motionState()});
pref.addEventListener('change',motionState);motionState();
if('IntersectionObserver' in window){
 const io=new IntersectionObserver((entries)=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target);}
 }),{threshold:0.22});
 document.querySelectorAll('.exhibit').forEach(x=>io.observe(x));
}
const toolbar=document.querySelector('#tools'), buttons=[...document.querySelectorAll('[data-filter]')], rows=[...document.querySelectorAll('[data-project]')], input=document.querySelector('#query'), count=document.querySelector('#count');
let category='All';toolbar.hidden=false;
function filter(){
 const query=input.value.trim().toLowerCase();
 let visible=0;
 for(const row of rows){
  row.hidden=!(category==='All'||row.dataset.category.split(' ').includes(category))||!row.textContent.toLowerCase().includes(query);
  if(!row.hidden)visible++;
 }
 count.textContent=visible===0?'No projects match. Try a different search or filter.':visible+' '+(visible===1?'project':'projects');
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===category)));
}
buttons.forEach(b=>b.addEventListener('click',()=>{category=b.dataset.filter;filter()}));input.addEventListener('input',filter);
function target(){
 const id=location.hash.slice(1);
 if(!/^project-[a-z0-9-]+$/.test(id))return;
 const row=document.getElementById(id);
 if(!row)return;
 if(row.hidden){category='All';input.value='';filter();}
 row.querySelector('details').open=true;
 row.scrollIntoView({block:'start'});
}
window.addEventListener('hashchange',target);target();
