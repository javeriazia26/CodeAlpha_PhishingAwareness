const modules = [
  {title:"What phishing is",time:"4 min",tag:"FOUNDATIONS",intro:"Phishing is a form of deception. An attacker pretends to be someone trustworthy to persuade a person to reveal information or take an unsafe action.",sections:[
    ["Common types",["Email phishing uses fraudulent emails that imitate legitimate senders.","Smishing uses SMS or chat messages to deceive people.","Vishing uses phone calls or voice messages.","Spear phishing targets a particular person or role.","Fake websites imitate genuine pages to collect credentials or payments.","QR phishing uses QR codes to send people to malicious or fake pages."]],
    ["Why it works","Attackers often make their requests look like normal work. A freelancer may receive a project brief, an order notification, or a request to review an attachment. If the message fits an everyday task, the recipient may not stop to check it."]
  ],callout:"A message can look professional and still be fraudulent. Check the request, sender, and destination before taking action."},
  
  {title:"Recognizing suspicious messages",time:"5 min",tag:"MESSAGE ANALYSIS",intro:"Phishing messages often contain clues. One clue alone does not prove that a message is malicious, but several warning signs together should make you stop and verify.",sections:[
    ["Warning signs",["The sender address does not match the organization.","The message pressures you to act immediately.","The greeting is generic or the details are vague.","The actual link destination differs from the displayed text.","An unexpected attachment has a mismatched file type.","The sender asks you to move work or payment outside the platform.","The wording contains unusual spelling or grammar."]],
    ["Training example","A fictional message says an order is ready and asks you to confirm it using an external link. The sender's domain is unrelated to the marketplace, and the order is not visible in the account dashboard. These are strong reasons not to use the link."]
  ],callout:"Verify orders and account notifications by opening the official platform yourself, not by following an unexpected message link."},
  
  {title:"Fake websites and URL inspection",time:"5 min",tag:"URL SAFETY",intro:"A fake website may copy the logo, colors, and layout of a real service. The address bar is an important clue, so inspect the domain before entering any information.",sections:[
    ["How to inspect a URL",["Read the complete domain, not just the words at the beginning of the link.","Look for look-alike characters, such as zero replacing the letter O.","Notice extra words, hyphens, or unfamiliar domain endings.","Use a saved bookmark or type the known address for important accounts.","Close unexpected pages rather than entering information."]],
    ["Remember","HTTPS means the connection is encrypted; it does not prove that the website itself is trustworthy."]
  ],callout:"When in doubt, do not sign in through the link. Navigate to the service independently and check your account there."},
  
  {title:"Social engineering tactics",time:"4 min",tag:"HUMAN FACTORS",intro:"Social engineering manipulates people into taking actions that benefit an attacker. It relies on trust, pressure, fear, or the promise of a reward rather than only on technical weaknesses.",sections:[
    ["Common tactics",["Authority: pretending to be a manager, client, or support agent.","Urgency: creating time pressure so the target acts without checking.","Fear: threatening account closure, payment loss, or penalties.","Reward: offering easy money, a large order, or a prize.","Pretexting: inventing a believable story to justify an unusual request."]],
    ["A safer response","Pause when a message pushes you to act quickly. Verify the request through a separate, trusted channel before responding."]
  ],callout:"A genuine organization should not require you to ignore normal security checks."},
  
  {title:"Freelance marketplace case studies",time:"7 min",tag:"REAL-WORLD PATTERNS",intro:"These anonymized examples are based on suspicious approaches encountered after creating a freelancer profile. Names, usernames, and links have been removed or changed.",cases:[
    ["Case 1 — Fake client and requirements link","A supposed client asked about building a website and shared an external link to review the project requirements. The link opened a fake page designed to collect marketplace login credentials.","Warning signs: an external link instead of platform file tools and a login prompt outside the official domain.","Lesson: a client does not need your password to share project requirements."],
    ["Case 2 — Fake order and disguised attachment","A supposed buyer claimed to have placed an order and shared a file described as a PDF. The file was actually HTML and redirected to a page showing a marketplace logo and payment details.","Warning signs: no matching order in the dashboard, a mismatched file type, an automatic redirect, and an external confirmation link.","Lesson: verify orders in the dashboard and treat unexpected files or redirects with caution."],
    ["Case 3 — Fake marketplace notification","An email claiming to be from marketplace support said a new message was waiting. Its sender domain used a zero in place of the letter O, and the email included an external link.","Warning signs: a look-alike sender domain, a generic notification, and a link asking the recipient to sign in.","Lesson: open the marketplace directly and inspect sender domains carefully."]
  ],callout:"The common pattern is an ordinary-looking request that moves the recipient toward an unfamiliar link, file, or login page."},
  
  {title:"Best practices and incident response",time:"6 min",tag:"PROTECTION",intro:"Good security habits reduce the chance of a successful phishing attack. If you suspect that you have interacted with a phishing page, take action quickly.",sections:[
    ["Before clicking",["Check the sender and complete URL.","Confirm orders and messages inside the official platform.","Treat unexpected files and links from new contacts as unsafe.","Do not share passwords or verification codes."]],
    ["If you opened a suspicious page or entered details",["Close the page and do not interact with it further.","Change the affected password using the official website or app.","Change the same password anywhere else you reused it.","Review active sessions and sign out of unfamiliar devices.","Check browser permissions and your Downloads folder.","Run a security scan with trusted security software.","Enable two-factor authentication and report the incident to the platform."]]
  ],callout:"If you downloaded or ran a suspicious file, disconnect the device from sensitive accounts and seek trusted technical support if you are unsure what happened."},
  
  {title:"Interactive practice and learning review",time:"3 min",tag:"RECAP",intro:"The activities in this course let you apply the warning signs to fictional examples. Complete the Spot the phish scenario, the Phish or legit practice, the URL inspector, and the final quiz to review your understanding.",sections:[
    ["What you should be able to do",["Identify suspicious sender addresses and message wording.","Explain why an unexpected attachment may be unsafe.","Inspect a domain for look-alike characters.","Recognize common social engineering tactics.","Describe what to do after clicking a suspicious link."]],
    ["Final reminder","Phishing awareness is a habit. Pause, inspect, and verify before sharing information or taking action."]
  ],callout:"Use the practice activities below to test your understanding. Your activity progress is saved in this browser."}
];

const state = loadState();
let activeModule = 0;
let currentActivity = null;
let lastOpener = null;
let activityIndex = 0;
let activityScore = 0;
let activityAnswered = false;

function loadState(){
  try{
    const saved = JSON.parse(localStorage.getItem("phishAwareProgress") || "{}");
    return {completed:saved.completed || [], activities:saved.activities || [], bestQuiz:saved.bestQuiz ?? null};
  }catch{return {completed:[],activities:[],bestQuiz:null};}
}
function icon(name){return `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;}
function saveState(){
  try{localStorage.setItem("phishAwareProgress",JSON.stringify(state));}
  catch{/* storage blocked (private mode) - progress just won't persist */}
  updateProgress();
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

function renderModules(){
  const list=document.getElementById("module-list");
  list.innerHTML=modules.map((m,i)=>`<button class="module-item ${i===activeModule?"active":""} ${state.completed.includes(i)?"done":""}" data-module="${i}" aria-current="${i===activeModule?"step":"false"}"><span class="module-number">${state.completed.includes(i)?icon("check"):String(i+1).padStart(2,"0")}</span><span class="module-name">${escapeHTML(m.title)}<small>${m.time} · ${i===activeModule?"IN PROGRESS":"MODULE "+(i+1)}</small></span></button>`).join("");
  list.querySelectorAll("[data-module]").forEach(btn=>btn.addEventListener("click",()=>{activeModule=Number(btn.dataset.module);renderModules();renderLesson();}));
}
function renderLesson(){
  const m=modules[activeModule];
  let body=`<div class="lesson-top"><span>MODULE ${String(activeModule+1).padStart(2,"0")} / 07</span><span class="lesson-tag">${m.tag}</span></div><h3>${escapeHTML(m.title)}</h3><p>${escapeHTML(m.intro)}</p>`;
  if(m.sections){
    m.sections.forEach(([heading,content])=>{
      body+=`<h4>${escapeHTML(heading)}</h4>`;
      if(Array.isArray(content)) body+=`<ul>${content.map(x=>`<li>${escapeHTML(x)}</li>`).join("")}</ul>`;
      else body+=`<p>${escapeHTML(content)}</p>`;
    });
  }
  if(m.cases)m.cases.forEach(([title,scenario,warning,lesson])=>{body+=`<div class="case-card"><b>${escapeHTML(title)}</b><p><strong>Scenario:</strong> ${escapeHTML(scenario)}</p><p><strong>${escapeHTML(warning)}</strong></p><p><strong>${escapeHTML(lesson)}</strong></p></div>`;});
  body+=`<div class="lesson-callout">${escapeHTML(m.callout)}</div><div class="lesson-actions">${state.completed.includes(activeModule)?`<span class="done-label">${icon("check")} Module completed</span>`:`<span>${m.time} estimated reading</span>`}<button id="complete-module">${state.completed.includes(activeModule)?"Completed "+icon("check"):"Mark as complete"}</button></div>`;
  document.getElementById("lesson-panel").innerHTML=body;
  document.getElementById("complete-module").addEventListener("click",()=>{
    if(!state.completed.includes(activeModule)){state.completed.push(activeModule);saveState();renderModules();renderLesson();showToast("Module marked as complete.");}
    if(activeModule<modules.length-1){activeModule++;renderModules();renderLesson();}
  });
}
function updateProgress(){
  const percent=Math.round(state.completed.length/modules.length*100);
  ["header-progress","overall-bar"].forEach(id=>document.getElementById(id).style.width=percent+"%");
  document.getElementById("header-progress-label").textContent=percent+"% complete";
  document.getElementById("header-progressbar").setAttribute("aria-valuenow",percent);
  document.getElementById("overall-percent").textContent=percent+"%";
  document.getElementById("completed-modules").textContent=state.completed.length+"/7";
  document.getElementById("best-quiz").textContent=state.bestQuiz===null?"—":state.bestQuiz+"%";
  document.getElementById("activities-done").textContent=state.activities.length+"/4";
  document.getElementById("completion-message").textContent=percent===100&&state.activities.length===4?"You completed all seven modules and all four activities. Keep using these habits whenever you work online.":"Complete the learning modules and activities to build your training record. Your progress is stored locally in this browser.";
}
function showToast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}
function markActivity(name){if(!state.activities.includes(name))state.activities.push(name);saveState();}

const activities={
  spot:{title:"Spot the phish",intro:"Read this fictional message, then answer the questions about it.",
    message:[["From","orders@market-pl4ce.example"],["Subject","Your order is ready - confirm now"],["Message","Hello customer, your order is ready. Confirm within 10 minutes or it will be cancelled."],["Link","https://confirm-order.example/login"]],
    questions:[
    {q:"Which details are warning signs?",options:["The sender uses an unrelated domain","The message asks you to confirm through an external link","There is no matching order in your dashboard","All of the above"],correct:3,why:"All of these are warning signs. Check the order in the official dashboard and do not use the unexpected link."},
    {q:"What is the safest next step?",options:["Click the link and check quickly","Open the marketplace yourself and look for the order","Reply and ask the sender if it is real"],correct:1,why:"Open the official platform on your own. Replying or clicking keeps you inside the attacker's channel."}
  ]},
  swipe:{title:"Phish or legit?",intro:"Choose the safest classification for each situation.",questions:[
    {q:"A buyer asks you to sign in through a link on an unfamiliar domain to receive payment.",options:["Looks legitimate","Suspicious"],correct:1,why:"Payment and account activity should be checked inside the official platform."},
    {q:"You open the marketplace by typing its known address and see an order in your dashboard.",options:["Looks legitimate","Suspicious"],correct:0,why:"Navigating independently to the official platform and checking the dashboard is the safer approach."},
    {q:"A message says your account will be deleted in ten minutes unless you share a verification code.",options:["Looks legitimate","Suspicious"],correct:1,why:"Urgency and requests for verification codes are strong warning signs."}
  ]},
  url:{title:"URL inspector",intro:"Choose the address that is most likely to be the legitimate one. These examples use reserved .example domains and are not real websites.",questions:[
    {q:"Which address looks like the intended official example domain?",options:["marketplace.example","marketpIace.example","rnarketplace.example"],correct:0,why:"The other examples add words or use a look-alike character. In real situations, use the exact domain published by the service."},
    {q:"What is suspicious about secure-marketplace.example.attacker.example?",options:["It is too long","The actual registered domain is attacker.example","It contains HTTPS"],correct:1,why:"The final domain is attacker.example. A trusted brand appearing earlier in a URL does not make it the owner of the domain."},
    {q:"Does HTTPS alone prove that a website is genuine?",options:["Yes, always","No, it only indicates an encrypted connection"],correct:1,why:"A phishing website can also use HTTPS. You must still verify the domain."}
  ]},
  quiz:{title:"Phishing awareness quiz",intro:"Answer all five questions. You will receive a score and an explanation for each answer.",questions:[
    {q:"What is the main goal of phishing?",options:["Improve network speed","Trick people into revealing information or taking unsafe actions","Update a browser"],correct:1,why:"Phishing uses deception to obtain information, access, or another action that benefits the attacker."},
    {q:"What should you do if a client sends an unexpected login link?",options:["Sign in quickly","Forward it to friends","Open the platform independently and verify the request"],correct:2,why:"Navigate to the known official platform instead of following an unexpected link."},
    {q:"Which is an example of smishing?",options:["A phishing SMS","A fake website","A phone call"],correct:0,why:"Smishing is phishing through SMS or text messages."},
    {q:"Does a padlock or HTTPS guarantee that a website is legitimate?",options:["Yes","No"],correct:1,why:"HTTPS protects the connection but does not prove the website owner is trustworthy."},
    {q:"What is a sensible first response after entering your password on a phishing page?",options:["Ignore it","Change the password through the official service and review sessions","Delete the account"],correct:1,why:"Change the affected password through the official service, review active sessions, and secure any accounts using the same password."}
  ]}
};

function openActivity(type){
  lastOpener=document.activeElement;
  currentActivity=type;activityIndex=0;activityScore=0;activityAnswered=false;
  document.getElementById("modal-backdrop").hidden=false;
  renderActivity();
  document.getElementById("modal-close").focus();
}
function closeActivity(){document.getElementById("modal-backdrop").hidden=true;currentActivity=null;if(lastOpener)lastOpener.focus();}
function renderActivity(){
  const a=activities[currentActivity],q=a.questions[activityIndex],isDone=activityIndex>=a.questions.length;
  const root=document.getElementById("modal-content");
  if(isDone){
    const score=Math.round(activityScore/a.questions.length*100);
    if(currentActivity==="quiz"){state.bestQuiz=Math.max(state.bestQuiz??0,score);saveState();}
    markActivity(currentActivity);
    root.innerHTML=`<div class="eyebrow">ACTIVITY COMPLETE</div><h2>${currentActivity==="quiz"?"Your quiz results":"Practice completed"}</h2><p class="modal-intro">${currentActivity==="quiz"?"Your result is shown below. Review any explanations you want to revisit.":"You finished this practice activity."}</p><div class="feedback"><strong>${currentActivity==="quiz"?"Score: "+score+"%":activityScore+" of "+a.questions.length+" correct"}</strong><br>${activityScore===a.questions.length?"Excellent work.":"Keep practicing and revisit the learning modules to strengthen your understanding."}</div><div class="modal-footer"><small>Progress saved in this browser</small><button id="activity-finish">Done</button></div>`;
    document.getElementById("activity-finish").onclick=closeActivity;return;
  }
  root.innerHTML=`<div class="eyebrow">INTERACTIVE TRAINING · ${String(activityIndex+1).padStart(2,"0")} / ${String(a.questions.length).padStart(2,"0")}</div><h2 id="modal-title">${escapeHTML(a.title)}</h2><p class="modal-intro">${escapeHTML(a.intro)}</p>${a.message?`<div class="sample-message">${a.message.map(([k,v])=>`<div><b>${escapeHTML(k)}</b>${k==="Link"?`<span class="fake-link">${escapeHTML(v)}</span>`:escapeHTML(v)}</div>`).join("")}</div>`:""}<h3>${escapeHTML(q.q)}</h3><div class="option-list">${q.options.map((o,i)=>`<button class="option-button" data-answer="${i}" ${activityAnswered?"disabled":""}>${escapeHTML(o)}</button>`).join("")}</div><div id="answer-feedback"></div><div class="modal-footer"><small>${activityScore} correct so far</small><button id="activity-next" disabled>${activityIndex===a.questions.length-1?"See result":"Next question"}</button></div>`;
  root.querySelectorAll("[data-answer]").forEach(btn=>btn.addEventListener("click",()=>answer(Number(btn.dataset.answer))));
  document.getElementById("activity-next").onclick=()=>{activityIndex++;activityAnswered=false;renderActivity();};
}
function answer(selected){
  if(activityAnswered)return;activityAnswered=true;
  const q=activities[currentActivity].questions[activityIndex],correct=selected===q.correct;
  if(correct)activityScore++;
  document.querySelectorAll("[data-answer]").forEach((btn,i)=>{btn.disabled=true;if(i===q.correct)btn.classList.add("correct");else if(i===selected)btn.classList.add("wrong");});
  document.getElementById("answer-feedback").innerHTML=`<div class="feedback"><strong>${correct?"Correct.":"Not quite."}</strong> ${escapeHTML(q.why)}</div>`;
  document.getElementById("activity-next").disabled=false;
}

document.querySelectorAll("[data-open]").forEach(btn=>btn.addEventListener("click",()=>openActivity(btn.dataset.open)));
document.getElementById("modal-close").addEventListener("click",closeActivity);
document.getElementById("modal-backdrop").addEventListener("click",e=>{if(e.target.id==="modal-backdrop")closeActivity();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!document.getElementById("modal-backdrop").hidden)closeActivity();});
document.getElementById("print-checklist").addEventListener("click",()=>window.print());
document.getElementById("reset-progress").addEventListener("click",()=>{
  if(confirm("Reset all course and activity progress saved in this browser?")){
    state.completed=[];state.activities=[];state.bestQuiz=null;saveState();activeModule=0;renderModules();renderLesson();showToast("Progress has been reset.");
  }
});

renderModules();renderLesson();updateProgress();
