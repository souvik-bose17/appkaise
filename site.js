/* AppKaise settings for the tour and chat in helper.js. */
const SITE=(()=>{let app='zomato';
const view=v=>{if(!document.getElementById('app').hidden)document.querySelector(`#tog [data-v="${v}"]`)?.click()};
const at=h=>{if(location.hash.slice(1)!==h)location.hash=h},flow=v=>()=>{at(app);setTimeout(()=>view(v),30)},el=q=>document.querySelector(q);
addEventListener('hashchange',()=>{const h=location.hash.slice(1),i=window.TOUR?TOUR.at():-1;if(i<0||h.startsWith('home')||!h)return;const k=h.replace('-pm','');if(i===0){app=k;TOUR.to(1)}});
return{id:'appkaise',name:'AppKaise',accent:'#ffd02e',accentText:'#0d1330',head:'#1240e0',land:location.hash.slice(1),front:['','home','home-pm'],
top:()=>{const s=el('.sec'),h=el('.top').getBoundingClientRect().bottom;return s&&s.getClientRects().length?h+s.offsetHeight:h},
open:h=>{if(location.hash.slice(1)===h)scrollTo(0,0);else location.hash=h},
hi:{title:'Welcome to AppKaise',what:'It shows how India’s everyday apps work, step by step, using flowcharts you can click.',why:'We use these apps every day without knowing what happens after we tap. Knowing helps you fix problems faster. If you’re learning product management, it also shows how to think about each app.',own:'I’m a product manager. Show me teardowns',go:()=>at('home-pm')},
tourStart:()=>{app='zomato';if(innerWidth<=1000)el('#det').style.position='static'},
tour:[
 {at:'#tree',h:'Start here: choose an app',p:'Apps are grouped by what you use them for. Press Next to see Zomato, or pick any app yourself.',before:()=>at('home')},
 {at:['#hd','#intro'],h:'The idea in one paragraph',p:'Every app opens with a plain explanation of what it really does.',before:()=>at(app)},
 {at:'#ch',h:'Follow the flowchart',p:'Each box is a step, and each column shows who does it. Click any box to read more. Dashed red boxes are problems.',before:flow('all')},
 {at:'#det',h:'Read, then move on',p:'This panel explains the step you chose. Its blue button takes you to the next one.',before:flow('all')},
 {at:['#tog','#ch'],h:'See what happens when it fails',p:'These buttons highlight the smooth path or the problems. Right now you’re seeing the problems.',before:flow('bad')},
 {at:'#s-help .in',h:'If something goes wrong',p:'Each problem has a simple fix. Payment apps also link to PayResolve, which works out when your money should be back.',before:flow('all')},
 {at:['#tpm','#tpub'],head:true,h:'Two views of every app',p:'“For everyone” explains how to use it. “For product managers” explains why it was built that way. Let’s open the second one.',before:()=>{at(app);scrollTo(0,0)},next:'Open it'},
 {at:'#pain0',h:'From pain point to fix',p:'Follow the line: where it hurts, why, what to build, and how you’d know it worked.',before:()=>at(app+'-pm')},
 {at:'#s-prac .cols',h:'Practise like a PM',p:'Write your own answer to a real product problem, check it against five points, then compare it with a strong one.',before:()=>at(app+'-pm')},
 {at:'#hp-chat',dock:true,h:'Stuck? Ask here',p:'Ask how an app works, or tell the helper about a failed payment, in English or Hinglish.'}],
tourEnd:()=>{el('#det').style.position='';view('all')},
done:{title:'You know your way around',text:'You can take the tour again from the Tour button at the bottom of the page.',b:[['Choose an app',()=>{at('home');scrollTo(0,0)}],['Show me the PM teardowns',()=>{at('home-pm');scrollTo(0,0)}],['Ask the helper a question',()=>CHAT.open()]]}}})();
