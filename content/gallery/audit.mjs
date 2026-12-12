const github='https://github.com/d-Lucx/';
const deploy=(domain,label='Open demo')=>({url:'https://'+domain,label});
const dimensions={'shipcheck':[1348,926],'loomwright':[1357,932],'sales-dashboard':[1348,926],'keystone':[1348,926],'halong':[1348,926]};
const capture=(id,alt)=>{const [width,height]=dimensions[id]??[1363,936];return {src:'/projects/'+id+'.webp',alt,width,height};};
const item=(id,name,summary,categories,status,stack,repo,domain,alt,label)=>({
 id,name,summary,categories,status,stack,
 ...(repo?{repository:github+repo,repositoryVisibility:'public'}:{}),
 ...(domain?{demo:deploy(domain,label)}:{}),
 ...(alt?{media:capture(id,alt)}:{})
});
const supplied=(name,alt,label,width=1917,height=1078)=>({src:'/projects/'+name+'.webp',alt,label,width,height});
export const corrections={
 'bej-hub':{
   summary:'A work-in-progress AI workspace for assigning tasks, following agent handoffs, and reviewing what agents produce.',
   media:supplied('hub-castle','Bej Hub’s 3D Hogwarts office, with agents on standby around the Great Hall.','Great Hall · current work in progress'),
   additionalMedia:[supplied('hub-rooms','Bej Hub room directory, showing the Great Hall, Headmaster’s Office, and Library.','Hogwarts room directory')],
   note:'The current Hogwarts interface is work in progress. The case notes below describe an earlier tested workflow.'
 },
 'talk-to-the-hand':{status:'unfinished',note:'Training data covers A–D only. This is not a finished sign-language recognizer.'},
 'pundo-2':{name:'Pundo 2',status:'redesign planned',summary:'A personal-finance prototype for transactions, savings goals, and an AI assistant.',note:'Only the latest version is listed. The core idea is staying; the product needs a redesign for general use.',media:undefined},
 'tourneyforge':{status:'unfinished',note:'This is my unfinished broadcast studio. Two related MLBB overlay repositories are forks of a friend’s work and aren’t listed as my own.',demo:deploy('tourneyforge.vercel.app','View deployment')},
 'luto':{name:'Lu2 (Luto)',status:'unfinished',note:'The cooking prototype needs a clearer everyday use case and a design rethink.',demo:deploy('lu2-cooking.vercel.app','View project site'),media:supplied('lu2','Lu2’s public landing page for the Android cooking prototype.','Project site · not an in-app demo')},
 'alagad':{id:'bej-secretary',name:'Bej Secretary',categories:['AI','Software'],status:'project',summary:'A local-first Windows assistant that turns Obsidian tasks into daily plans, tracks completion, and sends reminders.',stack:['Windows','Obsidian','Outlook','Discord'],repository:github+'Bej-Secretary',note:'The app runs locally; there is no public demo link.',media:supplied('secretary-capture','Bej Secretary’s manual recording screen with separate microphone and screen controls.','Manual capture'),additionalMedia:[supplied('secretary-web-notes','Bej Secretary’s local web-note editor and optional browser connection.','Web notes')]},
 'para':{status:'needs rework',note:'The arrival-alarm concept is promising, but this build doesn’t work reliably. The images show the interface, not a verified trip or alarm.'},
 'divvy':{demo:deploy('divvy-budget.vercel.app','Open app (sign-in)')},
 'freelanceflow':{demo:deploy('freelance-flow-sigma.vercel.app','Open app (sign-in)')},
 'tagum-city-3d':{categories:['Software'],demo:deploy('tagum-city-3d.vercel.app','Open 3D demo'),note:'This is a software workbench, not a fabricated model.',media:supplied('tagum-city-3d','Tagum City 3D with a satellite layer, rendered buildings, and a highlighted tile in Magugpo Poblacion.','3D city workbench',1916,1078)},
 'elemental-hand-powers':{demo:deploy('elemental-hand-powers.vercel.app','Open WebXR demo'),note:'The demo requires WebGL.',media:supplied('elemental-hand-powers','Elemental Hand Powers shows rendered hands, a spellbook, and gesture readings in its fire realm.','WebXR gesture sandbox')},
 'terra-atlas':{demo:deploy('3d-earth-bej.vercel.app','Open 3D demo'),note:'The demo requires WebGL.',media:supplied('terra-atlas','Terra Atlas shows an interactive globe with orbital paths and telemetry controls.','Globe and telemetry dashboard')},
};
export const excluded=new Set(['yongbao','mlbb-pick-ban','mlbb-tournament','snake-ai','dino-ai','asay','gray-code','dice-game','8086-calculator']);
export const discoveries=[
 {...item('bej-app','Bej App','A mobile planning workspace for daily tasks, project goals, recurring checklists, AI-credit tracking, and a seven-day calendar.',['Software'],'prototype',[]),media:supplied('bej-app','Bej App’s mobile Necessities screen for recurring checklists and routines.','Recurring checklists',390,833)},
 item('shipcheck','ShipCheck','A product benchmarking tool with a public leaderboard, a scoring rubric, and an audit lab.',['AI','Software'],'project',['React','TypeScript','Vite'],'ShipCheck','shipcheck-bej.vercel.app','Live ShipCheck landing page and benchmark leaderboard.'),
 item('loomwright','Loomwright','An interactive branching story engine with a cast, story chronicle, and lore tracker.',['AI','Software'],'prototype',[],'Infinite-Choose-Your-Own-Adventure-Engine','loomwright-taupe.vercel.app','Live Loomwright story workspace with narrative choices and the lorekeeper panel.'),
 item('keystone','Keystone','A mortgage and rent-versus-buy calculator with equity projections, amortization, and CSV export.',['Software'],'project',[],'Keystone','keystone-phi-nine.vercel.app','Live Keystone mortgage calculator with adjustable assumptions and an equity chart.'),
 item('brand-builder','Brand Builder','An AI image workflow that takes one product description and prepares brand visuals for different formats.',['AI','Software'],'prototype',[],'Brand-Builder','brand-builder-ten-ivory.vercel.app','Live Brand Builder input and output workspace, before image generation.'),
 item('sales-dashboard','Sales Dashboard','A dashboard for filtering transactions and comparing revenue across products and payment methods.',['Software'],'project',[],'Sales-Dashboard','sales-dashboard-sable-xi.vercel.app','Live Sales Dashboard interface with revenue charts and transaction filters.'),
 item('tie-breaker','The Tiebreaker','An AI decision aid with formats for comparing options, weighing pros and cons, and reviewing a recommendation.',['AI','Software'],'prototype',[],'Tie-Breaker','tie-breaker-ebon.vercel.app','Live Tiebreaker input form with choices for analysis format.'),
 item('halong','Halong','An offline-ready travel organizer for packing lists, itineraries, and trip budgets.',['Software'],'project',['PWA','IndexedDB','Workbox'],null,'halong-kamo.vercel.app','Live Halong dashboard showing the built-in sample itinerary.'),
 item('meridian','Meridian Deal Room','A client-portal prototype designed to organize Google Drive project folders for review.',['Software'],'prototype',[],null,'meridian-deal-room.vercel.app','Public Meridian landing page before connecting a Google Drive account.','View landing page'),
 {...item('wizarding-wars','Wizarding Wars','A tactical strategy prototype with hero-led squads and battle replays.',['Software'],'prototype',['React','TypeScript','Three.js'],null,'wizarding-wars.vercel.app',null,'Open 3D demo'),media:supplied('wizarding-wars','Wizarding Wars campaign selection and the rendered battlefield behind it.','Campaign selection',1920,1080)},

 item('ai-video-command-center','AI Video Content Command Center','An AI video workflow project. Source is available; no public demo or screenshot was verified.',['AI','Software'],'prototype',['React','Vite','Gemini','Firebase'],'AI-Video-Content-Command-Center'),
];
