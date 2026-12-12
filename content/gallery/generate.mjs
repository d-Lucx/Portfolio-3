import {projects} from './catalog.ts';
import {writeFileSync} from 'node:fs';
import {corrections,excluded,discoveries} from './audit.mjs';
const github='https://github.com/d-Lucx';
const additions=[
{id:'tagum-city-3d',name:'Tagum City 3D',summary:'A geospatial workbench exploring how building footprints and elevation data can become a modular, printable city model.',categories:['Software','Hardware'],status:'prototype',stack:['Three.js','React','TypeScript','OpenStreetMap'],repository:github+'/Tagum-City-three.js',art:'city',label:'Geospatial design'},
{id:'elemental-hand-powers',name:'Elemental Hand Powers',summary:'A WebXR experiment that turns hand gestures into real-time visual, audio, and physics effects.',categories:['Software'],status:'prototype',stack:['WebXR','Three.js','TypeScript','Rapier'],repository:github+'/Elemental-Hand-Powers',art:'xr',label:'Gesture interface'},
{id:'terra-atlas',name:'Terra Atlas',summary:'An interactive 3D globe that combines procedural Earth rendering with weather, seismic and orbital overlays.',categories:['Software'],status:'prototype',stack:['Three.js','React','TypeScript','WebGL'],repository:github+'/3D-Earth',art:'earth',label:'Geospatial telemetry'}
].map(p=>({...p,repositoryVisibility:'public'}));
const catalog=[...projects,...additions].filter(p=>!excluded.has(p.id)).map(p=>({...p,...corrections[p.id]})).concat(discoveries);
const g=['bej-hub','tagum-city-3d','omnipoint','shipcheck','pill-dispenser','loomwright','elemental-hand-powers','terra-atlas'].map(id=>catalog.find(p=>p.id===id));
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const media=(p,hero=false)=>p.media?'<img alt="'+esc(p.media.alt)+'" src="'+esc(p.media.src)+'" width="'+p.media.width+'" height="'+p.media.height+'" '+(hero?'fetchpriority="high"':'loading="lazy"')+' decoding="async">':'<div class="art '+p.art+'" aria-hidden="true"><i></i><i></i><i></i><span>'+esc(p.label)+'</span></div><span class="diagram-label">Concept graphic · not a screenshot</span>';
const external=(url,label)=>'<a class="text-link project-external" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc(label+' (opens in a new tab)')+'">'+esc(label)+'</a>';
const demo=p=>p.demo?external(p.demo.url,p.demo.label):'';
const code=p=>p.repository&&p.repositoryVisibility==='public'?external(p.repository,'View source'):'';
const screenshots=p=>p.media?'<div class="project-media">'+[p.media,...(p.additionalMedia??[])].map(m=>'<figure>'+media({media:m})+(m.label?'<figcaption>'+esc(m.label)+'</figcaption>':'')+'</figure>').join('')+'</div>':'<p class="media-pending">No verified screenshot yet.</p>';
const feat=(p,i)=>'<article class="exhibit '+(i===0?'exhibit-lead':'')+'">'+
'<div class="media '+(p.id==='pill-dispenser'?'portrait':'')+'">'+media(p)+'</div>'+
'<div class="caption"><div><p class="mono eyebrow">'+esc(p.label??p.categories.join(' / '))+'</p><h3>'+esc(p.name)+'</h3></div><div><p>'+esc(p.summary)+'</p><a class="text-link" href="#project-'+p.id+'">Read project notes</a></div></div></article>';
const row=p=>'<article class="row" id="project-'+p.id+'" data-project="'+p.id+'" data-category="'+esc(p.categories.join(' '))+'"><details><summary><span class="rowleft"><strong>'+esc(p.name)+'</strong><span class="rowcategory">'+esc(p.categories.join(' / '))+'</span></span><span class="rowright"><small>'+esc(p.status)+'</small><span class="plus" aria-hidden="true"></span></span></summary><div class="detail"><div><p>'+esc(p.summary)+'</p>'+(p.note?'<p>'+esc(p.note)+'</p>':'')+(p.featured?'<p><b>My contribution:</b> '+esc(p.featured.contribution)+'</p><p><b>What worked:</b> '+esc(p.featured.outcome)+'</p><p>'+esc(p.featured.limitations)+' '+esc(p.featured.teamCredit)+'</p>':'')+(p.stack.length?'<p class="stack">'+esc(p.stack.join(' · '))+'</p>':'')+'<div class="project-links">'+demo(p)+code(p)+'</div></div>'+screenshots(p)+'</div></details></article>';
const chips=['All','AI','Software','Hardware'].map((x,i)=>'<button type="button" data-filter="'+x+'" aria-pressed="'+(i===0)+'">'+x+'</button>').join('');
const body = `<a href="#main" class="skip">Skip to content</a>
<header class="head shell"><a href="#top" class="brand"><img class="mark" src="/brand/bej-wordmark.svg" alt="" width="66" height="28"><span>Rene Christian</span></a><nav aria-label="Main"><a href="#work">Work</a><a href="#archive">Index</a><a href="#contact">Contact</a></nav><button id="motion" hidden type="button" aria-pressed="false">Pause motion</button></header>
<main id="main">
<section class="hero shell" aria-labelledby="hero-title">
<div class="hero-inner"><div class="intro"><p class="eyebrow mono"><span class="signal"></span> COMPUTER ENGINEERING / AI AUTOMATION</p>
<h1 id="hero-title">Code.<br>Systems.<br><em>Automation.</em></h1><p class="lede">I’m Rene Christian. I build software and AI workflows, and take them beyond the screen with hardware.</p><div class="hero-actions"><a class="cta" href="#work">Explore my work</a><a class="quiet" href="#contact">Get in touch</a></div></div>
<figure class="hero-visual"><div class="window mono"><span><i></i><i></i><i></i></span><span>BEJ HUB / HOGWARTS OFFICE</span></div>${media(g[0],true)}<figcaption>Hogwarts office · work in progress <span class="mono">PROJECT SPOTLIGHT</span></figcaption></figure>
<div class="hero-footer mono"><span>SOFTWARE × HARDWARE × AI</span><span>SELECTED WORK</span></div></div></section>
<section class="shell work" id="work"><div class="section-title"><div><p class="mono eyebrow">THE GALLERY</p><h2>Work in focus.</h2></div><p>From a castle workspace for AI agents to an interactive 3D model of Tagum City.</p></div><div class="exhibits">${g.map(feat).join('')}</div></section>
<section class="shell archive" id="archive"><div class="section-title"><div><p class="mono eyebrow">PROJECT INDEX</p><h2>Beyond the gallery.</h2></div><p>Software, hardware, AI and experiments in progress. Open a project for notes, demos, and source links where available. Unfinished work is labeled in the index.</p></div>
<div id="tools" class="toolbar" hidden><div role="group" aria-label="Filter projects">${chips}</div><label>Search projects <input id="query" type="search" placeholder="e.g. Raspberry Pi"></label></div>
<p id="count" role="status" aria-live="polite">${catalog.length} projects</p>${catalog.map(row).join('')}</section>
<section class="contact" id="contact"><div class="shell contactinner"><p class="eyebrow mono">ABOUT / CONTACT</p><h2>Let’s build<br><em>something.</em></h2><p>Computer Engineering student at University of Mindanao – Tagum College, focused on AI automation, reliable software, and embedded integration.</p><div class="contact-links"><a class="cta" href="mailto:renechristianobeja@gmail.com">Email me</a><a href="${github}">GitHub</a><a href="/activity">GitHub activity</a><a href="https://www.linkedin.com/in/rclobeja/">LinkedIn</a></div><a class="back mono" href="#top">Back to top</a></div></section>
</main>`;
writeFileSync(new URL('./generated.mjs', import.meta.url), '// Generated by npm run gallery. Do not edit.\nexport const galleryHtml = ' + JSON.stringify(body) + ';\n');
