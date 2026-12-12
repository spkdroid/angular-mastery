import { mkdirSync, writeFileSync } from 'node:fs';
mkdirSync('assets/infographics', { recursive: true });
const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const colors = ['#fce0e8', '#ece0fc', '#daf2e9', '#fff0c4', '#dceefa'];
const text = (x,y,s,size=20,weight=500,fill='#352541') => `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}">${esc(s)}</text>`;
const box = (x,y,w,h,title,lines=[],c=0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${colors[c%5]}" stroke="#57416c" stroke-opacity=".15"/>${text(x+20,y+34,title,22,750)}${lines.map((l,i)=>text(x+20,y+65+i*26,l,17)).join('')}`;
const arrow = (x1,y1,x2,y2,label='') => `<path d="M${x1},${y1} L${x2},${y2}" stroke="#836497" stroke-width="2.5" fill="none" marker-end="url(#arrow)"/>${label?text(Math.min(x1,x2)+8,Math.min(y1,y2)-10,label,15,600):''}`;
const note = s => `<rect x="40" y="456" width="1120" height="62" rx="14" fill="#34213f"/>${text(62,493,s,19,600,'#fffaf2')}`;
function save(id,title,sub,body,description) {
  writeFileSync(`assets/infographics/${id}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 550" role="img" aria-labelledby="title desc"><title id="title">${esc(title)}</title><desc id="desc">${esc(description)}</desc><defs><marker id="arrow" markerWidth="9" markerHeight="9" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8" fill="none" stroke="#836497" stroke-width="1.4"/></marker></defs><rect width="1200" height="550" rx="24" fill="#fffaf2"/><g font-family="Segoe UI,Arial,sans-serif">${text(40,45,'WEB FRONTEND FUNDAMENTALS / BOOK 1',13,750,'#a23d66')}${text(40,89,title,32,800)}${text(40,122,sub,18,500,'#716079')}${body}</g></svg>`);
}
save('01-bootstrap','From document to living application','Compilation happens before this runtime path in the AOT build.',
  box(40,205,250,145,'01 / Browser',['Loads the document','and application scripts'],0)+arrow(300,278,325,278)+
  box(335,205,250,145,'02 / Bootstrap',['main.ts executes','App providers configured'],1)+arrow(595,278,620,278)+
  box(630,205,250,145,'03 / Root instance',['Angular creates App','Compiled view executes'],2)+arrow(890,278,915,278)+
  box(925,205,235,145,'04 / View tree',['Bindings render','Children own views'],3)+note('A host node, a component instance and its view are related — they are different things.'),
  'Browser loads scripts, main bootstraps the application, Angular creates the root instance and renders a view tree.');
save('02-reactive-graph','Signals: follow the reads','A branch can change the active dependency graph.',
  box(40,180,260,120,'display signal',['Current expression'],0)+arrow(310,240,430,240)+
  box(440,180,290,120,'characterCount',['computed from display'],1)+arrow(740,240,860,240)+
  box(870,180,290,120,'status / template',['Reads derived state'],2)+
  box(40,335,260,90,'theme signal',[],3)+arrow(310,380,860,380,'Separate consumer path')+box(870,335,290,90,'Theme class binding',[],4)+
  note('A write notifies dependents; a computed value is evaluated when needed.'),
  'Display feeds character count and status. Theme has a separate consumer path and is not a dependency of character count.');
save('03-state-machine','One action. One explicit transition.','The reducer is shared by pointer, keyboard and tests.',
  box(40,205,320,175,'EDITING',['equals → evaluate','valid result → RESULT','invalid → ERROR'],1)+
  box(440,205,320,175,'RESULT',['digit → fresh EDITING','operator → chain EDITING','equals → no change'],2)+
  box(840,205,320,175,'ERROR',['digit → fresh EDITING','clear → EDITING 0','operator → no change'],0)+
  arrow(370,270,430,270)+`<path d="M200,390 L200,426 L1000,426 L1000,390" stroke="#836497" stroke-width="2.5" fill="none" marker-end="url(#arrow)"/>`+text(480,418,'invalid evaluation → error',15,650)+note('All states: clear → editing 0. Result and error have explicit recovery actions.'),
  'Editing evaluates to result or error. A result starts fresh on a digit or chains on an operator. An error recovers on a digit or clear.');
save('04-contracts','Inputs carry data. Outputs carry intent.','A reusable key does not need the arithmetic store.',
  box(70,185,430,190,'PARENT / Calculator',['Owns feature decisions','Supplies button + disabled','Dispatches a typed action'],1)+
  box(700,185,430,190,'CHILD / CalculatorKey',['Renders native button','Reads required input','Emits pressed(key)'],2)+
  arrow(510,230,690,230,'input ↓')+arrow(690,345,510,345,'output ↑')+
  note('Angular outputs are explicit component contracts; native DOM events have separate bubbling behavior.'),
  'Parent supplies configuration to a child key. The child emits activation intent back to the parent for domain handling.');
save('05-ownership','Give each state one clear owner','Put shared state at a common boundary; derive presentation near its consumer.',
  box(40,180,350,210,'FEATURE',['Expression and error','Theme and debug preference','Commands and transitions'],1)+
  box(425,180,350,210,'DISPLAY',['Value/error inputs','Derived font size','Accessible rendering'],2)+
  box(810,180,350,210,'KEY',['Configuration input','Disabled input','Activation output'],3)+
  note('Derived values should remain derived. A computed count needs no second writable source.'),
  'Feature owns business state. Display owns rendering policy. Key owns native activation presentation and reports intent.');
save('06-injectors','Scope is an instance-sharing decision','A nearer provider can shadow a provider for the same token.',
  box(390,158,420,85,'Application environment',[],1)+
  arrow(490,250,300,298)+arrow(710,250,900,298)+
  box(100,305,400,110,'Calculator A provider',['Store instance A'],2)+box(700,305,400,110,'Calculator B provider',['Store instance B'],0)+
  note('Two component providers → two stores. Two stores + one shared storage key can still collide.'),
  'An application environment has two calculator component providers, each providing an independent store instance.');
const row=(x,y,id,label,c)=>`<rect x="${x}" y="${y}" width="370" height="53" rx="12" fill="${colors[c]}"/>${text(x+18,y+34,`id ${id}  /  ${label}`,19,650)}`;
save('07-identity','Track records, not their positions','Prepending a new record should not turn an old row into a different record.',
  text(80,180,'BEFORE',15,750)+text(750,180,'AFTER PREPEND',15,750)+
  row(80,200,12,'8 ÷ 2 = 4',1)+row(80,268,11,'2 + 3 = 5',2)+
  row(750,200,13,'7 × 8 = 56',3)+row(750,268,12,'8 ÷ 2 = 4',1)+row(750,336,11,'2 + 3 = 5',2)+
  arrow(460,227,740,295,'same id 12')+arrow(460,295,740,363,'same id 11')+
  note('A new array reference signals change; stable IDs preserve row identity. Both matter.'),
  'Records 12 and 11 keep their identities after record 13 is prepended, even though both positions change.');
save('08-lifecycle','Create. Render. Clean up. Repeat.','Each resource should have an owner and a stopping condition.',
  box(40,190,205,160,'CONSTRUCT',['Inject dependencies','Initialize fields'],0)+arrow(255,270,270,270)+
  box(280,190,205,160,'INPUTS',['Initial changes','Then ngOnInit'],1)+arrow(495,270,510,270)+
  box(520,190,205,160,'VIEW',['View hooks','Render callbacks'],2)+arrow(735,270,750,270)+
  box(760,190,205,160,'ACTIVE',['Handle events','Own resources'],3)+arrow(975,270,990,270)+
  box(1000,190,160,160,'DESTROY',['Stop work','Release'],4)+
  note('This is a conceptual timeline. Render callbacks are application render phases, not per-instance hooks.'),
  'Construction precedes initialized inputs and view work. During the active lifetime resources must be owned and released on destruction.');
save('09-persistence','Restore first. Persist deliberately.','Stored JSON crosses a runtime trust boundary.',
  box(40,180,250,145,'READ',['Raw string or failure','Storage port'],0)+arrow(300,250,325,250)+
  box(335,180,250,145,'VALIDATE',['Version + shape','Bounds + unique IDs'],1)+arrow(595,250,620,250)+
  box(630,180,250,145,'RESTORE',['Accepted state','Before save effect'],2)+arrow(890,250,915,250)+
  box(925,180,235,145,'SAVE',['Relevant changes','Report failures'],3)+
  text(50,385,'Failure policy: keep calculation usable, use safe defaults, show a clear status.',21,650)+
  note('A platform guard avoids a server API crash; hydration also needs matching initial DOM.'),
  'Read through a port, validate the runtime schema, restore accepted values, then persist relevant changes. Failures preserve calculator usability.');
save('10-composition','Visual placement is not declaration ownership','The caller keeps ownership of projected bindings.',
  box(50,175,510,235,'CALLER TEMPLATE',['Declares action button','Owns click binding and state','Supplies content or TemplateRef'],1)+
  box(640,175,510,235,'PANEL VIEW',['Owns header and layout','Projection places caller content','Queries honor view/content boundaries'],2)+
  arrow(570,285,630,285)+note('Projection is not lazy construction. Use a template outlet when creation must be conditional.'),
  'The caller declares projected controls and owns their bindings. The panel positions content and owns its own layout and view.');
save('11-render-pipeline','A notification is not a painted frame','Measure Angular work and browser work separately.',
  box(40,190,250,170,'01 / NOTIFY',['Signal / event / input','Or explicit mark'],0)+arrow(300,270,325,270)+
  box(335,190,250,170,'02 / SCHEDULE',['Coordinate work','Coalesce notifications'],1)+arrow(595,270,620,270)+
  box(630,190,250,170,'03 / CHECK',['Evaluate bindings','Skip eligible subtrees'],2)+arrow(890,270,915,270)+
  box(925,190,235,170,'04 / RENDER',['Changed DOM','Browser layout + paint'],3)+
  note('OnPush is a checking strategy. Zoneless is a notification model. Neither removes rendering work.'),
  'Notifications lead to scheduling, view checks and changed DOM writes. The browser then performs layout and paint when needed.');
save('12-testing','Test the risk at the right boundary','Keep most arithmetic cases in fast pure tests.',
  box(410,158,380,70,'BROWSER / real user flows',[],0)+
  box(265,247,670,70,'INTEGRATION / store + view + fake storage',[],1)+
  box(110,336,980,70,'PURE / parser, reducer, decoder and keyboard mapping',[],2)+
  note('A passing demo suite proves its exercised behavior. It does not certify every illustrative snippet.'),
  'Many pure tests form the base, collaboration tests cover integration, and focused browser tests cover critical real interactions.');
save('13-concurrency','Pick a concurrency policy before an operator','The right choice depends on what a newer event means.',
  box(40,180,250,230,'switchMap',['A starts','B arrives → stop A','Continue B','Latest read wins'],0)+
  box(335,180,250,230,'concatMap',['A starts','B arrives → queue','A ends → start B','Preserve order'],1)+
  box(630,180,250,230,'mergeMap',['A starts','B arrives → start B','Both may run','Independent work'],2)+
  box(925,180,235,230,'exhaustMap',['A starts','B arrives → ignore','A ends → ready','Ignore while busy'],3)+
  note('Unsubscribing is not a server rollback. Define write idempotency and cancellation semantics.'),
  'Switch replaces current inner work, concat queues it, merge overlaps it, and exhaust ignores arrivals while busy.');
save('14-rendering','Rendering answers: where, when and what is reused?','Choose by route requirements, not by fashion.',
  box(40,180,350,225,'CLIENT RENDERING',['Browser downloads JavaScript','Client creates the view','Useful for interactive tools'],1)+
  box(425,180,350,225,'SERVER / PRERENDER',['Server: per-request HTML','Prerender: ahead-of-time HTML','Client still needs interactivity'],2)+
  box(810,180,350,225,'HYDRATION',['Reuse server DOM','Connect Angular runtime','Initial structure must match'],3)+
  note('SSR is not AOT. Browser-safe code is not automatically hydration-consistent code.'),
  'CSR builds the view in a browser. SSR renders request HTML, prerendering builds HTML ahead of time, and hydration reuses server DOM.');
save('00-learning-path','Before Angular: learn the language','SEE → PREDICT → RUN → EXPLAIN → VERIFY',
  box(40,185,250,215,'01 / VALUES',['Scope + equality','References + copies','Arrays + functions'],0)+arrow(300,290,325,290)+
  box(335,185,250,215,'02 / BEHAVIOR',['Closures + this','Events + callbacks','Promises + async'],1)+arrow(595,290,620,290)+
  box(630,185,250,215,'03 / CONTRACTS',['Types + unions','Generics + narrowing','Runtime validation'],2)+arrow(890,290,915,290)+
  box(925,185,235,215,'04 / ANGULAR',['Components','Signals + templates','Services + tests'],3)+
  note('Predict one example, explain one failure, then carry the mechanism into a component.'),
  'Learn values and references, then functions and asynchronous behavior, then TypeScript contracts, before applying them to Angular.');
save('00-build-runtime','Checks happen before runtime','Type annotations do not validate a network response.',
  box(40,190,250,185,'01 / SOURCE',['TypeScript files','Types + class logic','Angular metadata'],0)+arrow(300,280,325,280)+
  box(335,190,250,185,'02 / BUILD',['Static type checks','Template compilation','Emit + bundle JS'],1)+arrow(595,280,620,280)+
  box(630,190,250,185,'03 / BROWSER',['Executes JavaScript','DOM + event APIs','No TS interfaces'],2)+arrow(890,280,915,280)+
  box(925,190,235,185,'04 / VIEW',['Angular runtime','State to bindings','DOM updates'],3)+
  note('External JSON enters at runtime. Validate its shape before trusting the declared domain type.'),
  'Source passes through type checking and Angular compilation into JavaScript. The browser executes it and Angular manages views. Types do not survive as validators.');
save('00-reference-copy','A new outer object can share nested data','Read the arrows: identity is about which object a reference reaches.',
  box(40,175,350,105,'original / alias',['Same outer object'],0)+arrow(400,225,535,225)+
  box(550,175,340,105,'settings object A',['theme: light'],1)+
  box(40,315,350,105,'shallow = { ...original }',['New outer; settings shared'],2)+
  `<path d="M390,365 L475,365 L475,255 L540,255" stroke="#836497" stroke-width="2.5" fill="none" marker-end="url(#arrow)"/>`+
  box(810,315,350,105,'Copy changed path',['New settings B: dark'],3)+
  note('Safe nested update: { ...original, settings: { ...original.settings, theme: "dark" } }'),
  'Original and alias share an outer object. A shallow spread creates another outer object but still points to settings A. Copying the changed path creates separate settings B.');
save('00-closures','A closure keeps access to a binding','Each factory call creates its own lexical environment.',
  box(40,180,300,110,'createCounter() / A',['count A starts at 0'],0)+arrow(350,235,420,235)+
  box(430,180,350,110,'first callback',['Reads and updates count A'],1)+arrow(790,235,850,235)+
  box(860,180,300,110,'first(), first()',['Returns 1, then 2'],2)+
  box(40,325,300,100,'createCounter() / B',['count B starts at 0'],3)+arrow(350,375,850,375,'Independent binding')+
  box(860,325,300,100,'second()',['Returns 1'],4)+
  note('A captured binding can change. A closure is not an automatic snapshot of its earlier value.'),
  'Factory A creates count A and a callback returning 1 then 2. Factory B creates count B and a separate callback returning 1.');
save('00-event-loop','Predict the scheduling order','For the example in Chapter 00: A → B → P → Q → T.',
  box(40,190,350,215,'01 / CURRENT TASK',['Run synchronous stack','Log A; register timer','Queue P; queue Q; log B'],0)+arrow(400,290,415,290)+
  box(425,190,350,215,'02 / MICROTASKS',['Stack has completed','Drain queued callbacks','Log P, then Q'],1)+arrow(785,290,800,290)+
  box(810,190,350,215,'03 / LATER TASK',['Timer becomes eligible','Callback logs T','Delay is not an interrupt'],2)+
  note('Browser rendering has separate opportunities. This diagram does not promise a paint per callback.'),
  'The script logs A and B synchronously. At the checkpoint, Promise P and queued microtask Q run in order. A later timer task logs T. Paint timing is separate.');
save('00-trust-boundary','From unknown data to a trusted contract','Accept and reject are explicit branches in the workflow.',
  box(40,185,250,175,'01 / TEXT',['Storage or HTTP','May be malformed','Parse with try/catch'],0)+arrow(300,265,325,265)+
  box(335,185,250,175,'02 / UNKNOWN',['Check array or object','Inspect actual fields','No blind assertion'],1)+arrow(595,265,620,265)+
  box(630,185,250,175,'03 / RULES',['Nonempty string ID','Finite numeric result','Unique record IDs'],2)+arrow(890,265,915,265)+
  box(925,185,235,175,'04 / OUTCOME',['Accepted → ready','Rejected → error','Publish deliberately'],3)+
  note('An interface describes a contract. A runtime guard checks whether an incoming value meets it.'),
  'Parse untrusted text, treat the result as unknown, validate shape and rules, then publish ready data or an error.');
save('series-roadmap','Web Frontend Fundamentals','Four books, one progression. This repository contains Book 1.',
  box(40,175,250,230,'01 / FOUNDATIONS',['JavaScript + TypeScript','Angular calculator','Contracts + tests','AVAILABLE HERE'],0)+arrow(300,290,325,290)+
  box(335,175,250,230,'02 / CONNECTED',['Task management','Routing + forms + HTTP','Async user journeys','PLANNED'],1)+arrow(595,290,620,290)+
  box(630,175,250,230,'03 / REACTIVE',['Financial dashboard','Streams + caching','Measured performance','PLANNED'],2)+arrow(890,290,915,290)+
  box(925,175,235,230,'04 / PRODUCTION',['Identity portal','Security + SSR','Delivery + operations','PLANNED'],3)+
  note('Shared learning loop: see a visual → run an example → trace the workflow → explain → verify.'),
  'Book 1 covers language and Angular foundations in this repository. Planned Books 2, 3 and 4 cover connected applications, reactive dashboards and production identity systems.');
console.log('Created 21 accessible SVG infographics.');
