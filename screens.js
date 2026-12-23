/* ===== WITHIN ME — screens.js (v8) =====
   اسم المطوّر + قصة + ذكريات الفصول + ظهور البوسات + مشاهد لارا + الصحوة + الكريدت + الخريطة */
const Screens=(()=>{
 const AUTHOR='Ahmed Hadjam';             // ← غيّر الاسم من هنا
 const E=id=>document.getElementById(id);
 const sh=(id,v)=>E(id).classList[v?'remove':'add']('hidden');
 const ROMAN=['I','II','III','IV','V','VI','VII','VIII','IX','X'];

 /* ---------- خريطة كل عالم ---------- */
 const MAPS=[
  {hub:[50,60],w1:[18,26],w2:[82,26],w3:[50,10],sec:[90,80],boss:[50,92]},
  {hub:[28,52],w1:[55,18],w2:[82,48],w3:[60,86],sec:[8,88],boss:[94,88]},
  {hub:[50,50],w1:[22,16],w2:[78,16],w3:[22,84],sec:[78,84],boss:[50,94]},
  {hub:[24,50],w1:[50,20],w2:[50,80],w3:[78,50],sec:[92,10],boss:[92,90]},
  {hub:[50,24],w1:[14,56],w2:[86,56],w3:[50,62],sec:[50,94],boss:[50,4]},
  {hub:[14,50],w1:[38,18],w2:[38,82],w3:[66,50],sec:[90,16],boss:[92,84]},
  {hub:[50,80],w1:[14,58],w2:[86,58],w3:[50,36],sec:[50,8],boss:[50,96]},
  {hub:[50,50],w1:[24,24],w2:[76,76],w3:[76,24],sec:[24,76],boss:[50,92]},
  {hub:[18,72],w1:[40,34],w2:[64,62],w3:[86,24],sec:[10,12],boss:[92,86]},
  {hub:[50,76],w1:[24,50],w2:[76,50],w3:[50,28],sec:[50,6],boss:[50,94]},
  {hub:[50,50],w1:[22,50],w2:[78,50],w3:[50,22],sec:[50,80],boss:[50,94]}
 ];

 /* ---------- القصة الافتتاحية ---------- */
 const INTRO=[
  {sc:'room',  who:'narr',   en:'This is Alexander. He is forty years old.',ar:'هذا ألكسندر. عمره أربعون سنة.'},
  {sc:'room',  who:'narr',   en:'He was not a good man.',ar:'لم يكن رجلاً صالحاً.'},
  {sc:'bottle',who:'narr',   en:'Every night he drank, to forget what he had done.',ar:'كان يشرب كل ليلة، لينسى ما فعله.'},
  {sc:'door',  who:'narr',   en:'He lied to the people who loved him. And he hurt them.',ar:'كذب على من أحبّوه. وجرحهم.'},
  {sc:'chair', who:'narr',   en:'One by one, they stopped waiting for him.',ar:'واحداً بعد الآخر، توقفوا عن انتظاره.'},
  {sc:'room',  who:'thought',en:'Tomorrow... tomorrow I will fix everything.',ar:'غداً... غداً سأُصلح كل شيء.'},
  {sc:'room',  who:'narr',   en:'But tonight he was tired of himself. He closed his eyes and fell asleep.',ar:'لكنه الليلة تعب من نفسه. أغمض عينيه ونام.'},
  {sc:'sleep', who:'narr',   en:'And then, the world changed.',ar:'ثم تغيّر العالم.',flash:1},
  {sc:'dream', who:'narr',   en:'He woke up inside his own mind.',ar:'استيقظ داخل عقله.'},
  {sc:'dream', who:'narr',   en:'Ten sins. Ten guardians. Everything he never dared to face.',ar:'عشر خطايا. عشرة حرّاس. كل ما لم يجرؤ على مواجهته.'},
  {sc:'dream', who:'lara',   en:'Walk, Alexander. Face every part of yourself. Only then can you wake up.',ar:'امشِ يا ألكسندر. واجه كل جزء من نفسك. عندها فقط تستطيع أن تستيقظ.'},
  {sc:'dream', who:'narr',   en:'There is no map. No guide. Wander, get lost, and find your own way to the guardian of each sin.',ar:'لا خريطة. لا دليل. تجوّل، وتُه، واعثر على طريقك بنفسك إلى حارس كل خطيئة.'}
 ];

 /* ---------- ذكريات الفصول (ترجمة) ---------- */
 const AR_MEM=[
  'طفل اختبأ تحت البطانية. لم يخبره أحد أن الظلام فارغ.',
  'رسالة لم يُردّ عليها. كان الحبر لا يزال رطباً حين توقف عن الكتابة.',
  'باب تُرك مفتوحاً عمداً. أقنع نفسه أنه لم يره.',
  'كأس مرفوع في مطبخ هادئ. كان أحدهم غائباً عن الكرسي.',
  'كل شيء عُدّ مرتين. ولم يكن أي شيء كافياً ليُمسَك.',
  'حكم على نفسه أولاً، وأقسى حكم. والحكم كان دائماً: مذنب.',
  'باب صُفق. واعتذار تدرّب عليه سنوات ولم يُقَل.',
  'تدرّب على ابتسامته حتى نسي أيها الحقيقية.',
  'نافذة في الشارع المقابل. حياة ظنّها حياته.',
  'تاج مصنوع من كل اعتذار ابتلعه.',
  'لارا لم تكن عدوّته. إنها الصوت الذي بقي.'
 ];
 /* ---------- لقطة بداية الفصل ---------- */
 const CH_IN=[
  {en:'The first door. Alexander was always afraid: of tomorrow, of people, of himself.',ar:'الباب الأول. كان ألكسندر خائفاً دائماً: من الغد، ومن الناس، ومن نفسه.'},
  {en:'He broke promises, and he was betrayed too. Now he must remember both sides.',ar:'كسر وعوداً، وخانه الآخرون أيضاً. عليه الآن أن يتذكر الجانبين.'},
  {en:'Pretty things that hurt. He always said yes to them.',ar:'أشياء جميلة تؤذي. كان يقول لها نعم دائماً.'},
  {en:'The bottle never asked questions. That is why he loved it.',ar:'الزجاجة لا تسأل أي سؤال. لهذا أحبّها.'},
  {en:'More money. More things. And still empty inside.',ar:'مزيد من المال. مزيد من الأشياء. وما زال فارغاً من الداخل.'},
  {en:'He judged everyone. And he judged himself even harder.',ar:'حكم على الجميع. وحكم على نفسه بقسوة أكبر.'},
  {en:'A fire he could not control. It burned the people closest to him.',ar:'نار لم يستطع السيطرة عليها. أحرقت أقرب الناس إليه.'},
  {en:'Every lie was easy to tell. Living with them was not.',ar:'كل كذبة كانت سهلة. لكن العيش معها لم يكن كذلك.'},
  {en:'He watched other lives and forgot to live his own.',ar:'راقب حياة الآخرين ونسي أن يعيش حياته.'},
  {en:'He could not say the words: I was wrong.',ar:'لم يستطع أن يقول: لقد كنتُ مخطئاً.'},
  {en:'The last door. Lara is waiting.',ar:'الباب الأخير. لارا تنتظر.'}
 ];
 /* ---------- ظهور البوس ---------- */
 const BOSS_EN=[
  'The Fear: it has watched him sleep for forty years.',
  'The Betrayal: every promise he broke, wearing a smile.',
  'The Temptation: everything he could never refuse.',
  'The Bottle: his oldest, quietest friend.',
  'The Greed: a hunger that was never about gold.',
  'The Judge: the voice that always said guilty.',
  'The Rage: the fire he kept behind his teeth.',
  'The Liar: the face he wore for everyone.',
  'The Envy: a hundred eyes, all looking elsewhere.',
  'The Self: everything he wanted to be, and could not forgive.',
  'Lara: the last guardian. The one who stayed.'
 ];
 const BOSS_AR=[
  'الخوف: يراقبه وهو نائم منذ أربعين سنة.',
  'الخيانة: كل وعد كسره، يرتدي ابتسامة.',
  'الإغراء: كل ما لم يستطع رفضه.',
  'الزجاجة: صديقه الأقدم والأكثر صمتاً.',
  'الطمع: جوع لم يكن يوماً عن الذهب.',
  'القاضي: الصوت الذي قال دائماً: مذنب.',
  'الغضب: النار التي أخفاها خلف أسنانه.',
  'الكاذب: الوجه الذي ارتداه للجميع.',
  'الحسد: مئة عين، كلها تنظر إلى مكان آخر.',
  'الذات: كل ما أراد أن يكونه، ولم يستطع أن يسامحه.',
  'لارا: الحارسة الأخيرة. التي بقيت.'
 ];
 /* ---------- لقطة نهاية الفصل ---------- */
 const CH_OUT=[
  {en:'Fear lets go. Alexander breathes for the first time in years.',ar:'الخوف يتركه. يتنفس ألكسندر لأول مرة منذ سنوات.'},
  {en:'Betrayal is forgiven. Not forgotten. Forgiven.',ar:'الخيانة مغفورة. ليست منسية. مغفورة.'},
  {en:'He walked away from what was hurting him.',ar:'ابتعد عمّا كان يؤذيه.'},
  {en:'The bottle is empty. Alexander is not.',ar:'الزجاجة فارغة. أما ألكسندر فلا.'},
  {en:'He opens his hands. They feel lighter.',ar:'يفتح يديه. تبدوان أخفّ.'},
  {en:'He puts the scales down. Mercy is allowed.',ar:'يضع الميزان جانباً. الرحمة مسموحة.'},
  {en:'The fire becomes a small, warm light.',ar:'تتحول النار إلى ضوء صغير دافئ.'},
  {en:'He says the truth out loud. It does not break him.',ar:'يقول الحقيقة بصوت عالٍ. ولا تكسره.'},
  {en:'He looks at his own life. It is enough.',ar:'ينظر إلى حياته. إنها كافية.'},
  {en:'He lowers the crown and says: I was wrong.',ar:'ينزع التاج ويقول: كنتُ مخطئاً.'}
 ];
 /* ---------- مشاهد المقعد (لارا وألكسندر) ---------- */
 const INTER={
  3:[
   {sc:'bench',who:'lara',en:'You are walking faster than before.',ar:'تمشي أسرع من السابق.'},
   {sc:'bench',who:'alex',en:'It hurts less. And it hurts more. I cannot tell.',ar:'يؤلم أقل. ويؤلم أكثر. لا أستطيع أن أميّز.'},
   {sc:'bench',who:'lara',en:'That is what it feels like when something starts to heal.',ar:'هكذا يكون الشعور حين يبدأ شيء ما بالالتئام.'}
  ],
  5:[
   {sc:'bench',who:'alex',en:'Who are you, Lara? Really?',ar:'من أنتِ يا لارا؟ حقاً؟'},
   {sc:'bench',who:'lara',en:'I am what you left behind when you stopped listening.',ar:'أنا ما تركتَه خلفك حين توقفت عن الإصغاء.'},
   {sc:'bench',who:'alex',en:'Then I am sorry.',ar:'إذن أنا آسف.'},
   {sc:'bench',who:'lara',en:'Not yet. Save it. Say it at the end.',ar:'ليس بعد. احتفظ بها. قلها في النهاية.'}
  ],
  8:[
   {sc:'bench',who:'lara',en:'Look at the stars, Alexander. Nobody owns them. Everyone may look.',ar:'انظر إلى النجوم يا ألكسندر. لا أحد يملكها. والجميع يحق له أن ينظر.'},
   {sc:'bench',who:'alex',en:'I never looked up before.',ar:'لم أنظر إلى الأعلى من قبل.'},
   {sc:'bench',who:'lara',en:'Neither did I. I was too busy watching you.',ar:'ولا أنا. كنت مشغولة بمراقبتك.'}
  ]
 };
 /* ---------- الصحوة الأخيرة ---------- */
 const FINALE=[
  {sc:'truth',who:'lara',   en:'Wake up now, Alexander.',ar:'استيقظ الآن يا ألكسندر.',flash:1},
  {sc:'dawn', who:'narr',   en:'Morning. A real one.',ar:'صباح. صباح حقيقي.'},
  {sc:'dawn', who:'narr',   en:'He woke up in his own room. The dream was gone. The memories were not.',ar:'استيقظ في غرفته. الحلم رحل. لكن الذكريات بقيت.'},
  {sc:'dawn', who:'thought',en:'I know what I have to do.',ar:'أعرف ما يجب أن أفعله.'},
  {sc:'dawn', who:'narr',   en:'He did not touch the bottle. He picked up the phone, and called the first person he had hurt.',ar:'لم يلمس الزجاجة. أمسك الهاتف، واتصل بأول شخص جرحه.'},
  {sc:'dawn', who:'narr',   en:'Some doors take years to open. But he knocked.',ar:'بعض الأبواب تحتاج سنوات لتنفتح. لكنه طرق الباب.'},
  {sc:'dawn', who:'lara',   en:'Thank you for staying.',ar:'شكراً لأنك بقيت.'}
 ];

 let kind=null,t=0,done=null,beats=null,bi=0,n=0,lastN=0,flash=0,tapped=false,wait=0,endCard=false;

 /* ---------- أدوات الرسم ---------- */
 const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
 const vign=a=>{const g=c.createRadialGradient(160,90,60,160,90,210);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+a+')');c.fillStyle=g;c.fillRect(0,0,W,H)};
 const grad=(a,b)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H)};
 const spr=(n,x,y,o)=>{try{Sprites.draw(c,n,x,y,o)}catch(e){}};
 function stars(a){c.fillStyle='#fff';for(let k=0;k<50;k++){c.globalAlpha=a*(.2+.6*Math.abs(Math.sin(t*(.5+k%4*.3)+k)));c.fillRect(((k*97+t*(2+k%5))%W)|0,((k*53)%H)|0,1,1)}c.globalAlpha=1}

 /* ---------- مشاهد المقدمة ---------- */
 function sceneRoom(tt){
  grad('#0a0c1c','#1a1430');
  c.fillStyle='#04050e';c.fillRect(214,24,58,66);
  c.fillStyle='#6a86d8';c.globalAlpha=.22;c.fillRect(214,24,58,66);c.globalAlpha=1;
  c.fillStyle='#e8ecff';c.beginPath();c.arc(246,50,9,0,7);c.fill();
  c.fillStyle='#0a0c1c';c.fillRect(241,24,4,66);c.fillRect(214,56,58,4);
  c.fillStyle='#fff';for(let k=0;k<6;k++){c.globalAlpha=.4+.4*Math.sin(tt*2+k);c.fillRect(218+k*9,30+(k*13)%24,1,1)}c.globalAlpha=1;
  c.fillStyle='#8aa6ff';c.globalAlpha=.07;c.beginPath();c.moveTo(214,90);c.lineTo(272,90);c.lineTo(250,150);c.lineTo(160,150);c.fill();c.globalAlpha=1;
  c.fillStyle='#120e22';c.fillRect(0,140,W,40);c.fillStyle='#1c1634';c.fillRect(0,140,W,1);
  c.fillStyle='#2a1c18';c.fillRect(34,124,156,10);c.fillRect(34,100,6,42);c.fillRect(184,114,6,28);
  c.fillStyle='#c8c8e0';c.fillRect(40,114,144,10);
  c.fillStyle='#e8ecff';rr(46,106,34,10,4);c.fill();
  c.save();c.translate(64,114);c.rotate(-Math.PI/2);spr('alex',0,0,{scale:2,fr:'idle'});c.restore();
  c.fillStyle='#34397a';c.beginPath();c.moveTo(86,114);
  for(let x=86;x<=182;x+=4)c.lineTo(x,98+Math.sin(x*.12+tt)*1.5);
  c.lineTo(182,124);c.lineTo(86,124);c.closePath();c.fill();
  c.fillStyle='#22265a';c.fillRect(86,116,96,8);
  for(let k=0;k<3;k++){const a=(tt*.6+k*.33)%1;c.globalAlpha=Math.sin(a*3.14);c.fillStyle='#cfd8ff';c.font=(8+k*3)+'px monospace';c.textAlign='left';c.fillText('z',70+a*26+k*5,92-a*30)}
  c.globalAlpha=1;
 }
 function sceneBottle(tt){
  grad('#1a1208','#2a1c10');
  const fl=.8+.2*Math.sin(tt*9);
  c.fillStyle='#ffb050';c.globalAlpha=.12*fl;c.beginPath();c.arc(230,60,74,0,7);c.fill();c.globalAlpha=.25*fl;c.beginPath();c.arc(230,60,22,0,7);c.fill();c.globalAlpha=1;
  c.fillStyle='#3a2a1a';c.fillRect(230,20,1,24);c.fillStyle='#ffd890';c.fillRect(226,44,9,8);
  c.fillStyle='#120c06';c.fillRect(0,140,W,40);
  spr('alex',130,84,{scale:2,fr:'idle'});
  c.fillStyle='#3a2410';c.fillRect(40,118,240,8);c.fillRect(52,126,6,26);c.fillRect(262,126,6,26);c.fillStyle='#5a3a1c';c.fillRect(40,118,240,2);
  for(let k=0;k<7;k++){
   const x=58+k*16+(k>3?50:0);
   c.fillStyle=k===6?'#1a5a3a':'#2a8a5a';
   if(k===6){c.save();c.translate(x+4,116);c.rotate(1.3);c.fillRect(-4,-9,8,18);c.fillRect(-2,-19,4,10);c.restore()}
   else{c.fillRect(x,100,8,18);c.fillRect(x+2,90,4,10);c.fillStyle='#7affc0';c.globalAlpha=.4;c.fillRect(x+1,102,2,12);c.globalAlpha=1}
  }
  c.fillStyle='#bfe8ff';c.globalAlpha=.7;c.fillRect(156,108,8,10);c.globalAlpha=1;
  vign(.65);
 }
 function sceneDoor(tt){
  c.fillStyle='#14101c';c.fillRect(0,0,W,H);
  c.fillStyle='#1c1628';for(let x=0;x<W;x+=24)c.fillRect(x,0,1,H);
  const ph=tt%3.2,closed=clamp((ph-1.2)/.25,0,1),sk=(ph>1.4&&ph<1.65)?Math.round(Math.sin(tt*70)*2):0;
  c.save();c.translate(sk,0);
  c.fillStyle='#0a0810';c.fillRect(104,34,112,112);
  c.fillStyle='#ffe4b0';c.globalAlpha=.85*(1-closed);c.fillRect(108,38,104,108);c.globalAlpha=1;
  if(closed<1){c.globalAlpha=.9*(1-closed);spr('lara',142,68,{scale:3,fr:'idle'});c.globalAlpha=1}
  c.fillStyle='#4a3020';c.fillRect(216-112*closed,34,112*closed,112);
  c.fillStyle='#2a1a10';c.fillRect(216-112*closed,34,3,112);
  c.fillStyle='#d8b060';if(closed>.9)c.fillRect(150,92,5,5);
  c.restore();
  c.fillStyle='#0c0a12';c.fillRect(0,146,W,34);
  spr('alex',48,108,{scale:2,fr:'idle',alpha:.85});
  if(ph>1.4&&ph<1.52){c.globalAlpha=.7;c.fillStyle='#fff';c.fillRect(0,0,W,H);c.globalAlpha=1}
  vign(.6);
 }
 function sceneChair(tt){
  grad('#1a1020','#2a1830');
  c.strokeStyle='#d8c8a0';c.lineWidth=2;c.beginPath();c.arc(160,42,16,0,7);c.stroke();
  const a=tt*.8;c.beginPath();c.moveTo(160,42);c.lineTo(160+Math.sin(a)*11,42-Math.cos(a)*11);c.moveTo(160,42);c.lineTo(160+Math.sin(a*12)*14,42-Math.cos(a*12)*14);c.stroke();
  c.lineWidth=1;
  c.fillStyle='#120c16';c.fillRect(0,140,W,40);
  for(const x of[70,130,190,250]){c.fillStyle='#2a1c2c';c.fillRect(x-9,96,18,40);c.fillRect(x-11,92,22,6)}
  c.fillStyle='#4a2a3a';c.fillRect(30,110,260,8);c.fillRect(40,118,6,30);c.fillRect(274,118,6,30);
  c.fillStyle='#6a3a4a';c.fillRect(30,110,260,2);
  for(const x of[70,130,190,250]){c.fillStyle='#e8e0f0';c.beginPath();c.ellipse(x,109,11,3,0,0,7);c.fill();c.fillStyle='#bfb8d0';c.beginPath();c.ellipse(x,109,6,1.5,0,0,7);c.fill()}
  for(const x of[100,220]){
   const f=.8+.2*Math.sin(tt*10+x);
   c.fillStyle='#e8d8b0';c.fillRect(x-2,98,4,12);
   c.fillStyle='#ff9a3a';c.beginPath();c.moveTo(x-2,98);c.lineTo(x,92-f*3);c.lineTo(x+2,98);c.fill();
   c.fillStyle='#ffb050';c.globalAlpha=.16*f;c.beginPath();c.arc(x,98,26,0,7);c.fill();c.globalAlpha=1;
  }
  vign(.6);
 }
 function sceneSleep(tt){
  grad('#05050f','#1a0a3a');
  for(let i=0;i<70;i++){
   const a=tt*1.4+i*.35,r=i*3.2+((tt*18)%3.2),x=160+Math.cos(a)*r,y=90+Math.sin(a)*r*.62;
   c.fillStyle=i%3?'#6a4aff':'#c070ff';c.globalAlpha=.7-i*.008;c.fillRect(x|0,y|0,2,2);
  }
  c.globalAlpha=1;
  c.save();c.translate(160,90);c.rotate(tt*.9);spr('alex',-12,-19,{scale:2,fr:'fall'});c.restore();
 }
 function sceneDream(tt){
  const A=AREAS[0];
  BG.draw(c,A,0,tt*9,tt);
  c.fillStyle=A.near;c.fillRect(0,152,W,28);c.fillRect(36,134,90,20);c.fillRect(52,126,56,10);
  c.fillStyle=A.accent;c.globalAlpha=.7;c.fillRect(52,126,56,1);c.fillRect(36,134,16,1);c.globalAlpha=1;
  c.fillStyle='#d84a5a';for(let k=1;k<=4;k++)c.fillRect(70-k*3,95+Math.sin(tt*3+k)*1.5+k,3,2);
  spr('alex',66,86,{scale:2,fr:'idle'});
  spr('lara',252,102,{scale:2,fr:'idle',flip:true,alpha:.55});
  c.fillStyle=A.near;c.globalAlpha=.8;c.fillRect(244,138,36,14);c.globalAlpha=1;
 }
 function sceneArea(i,tt){
  const A=AREAS[i];
  BG.draw(c,A,i,tt*26,tt);
  c.fillStyle=A.near;c.fillRect(0,150,W,30);c.fillStyle=A.accent;c.globalAlpha=.7;c.fillRect(0,150,W,1);c.globalAlpha=1;
  spr('alex',112,112,{scale:2,fr:Math.floor(tt*8)%2?'run0':'run1'});
  vign(.55);
 }
 function sceneDawn(tt){
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#ffb27a');g.addColorStop(.5,'#ffe2a8');g.addColorStop(1,'#fff3d8');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.fillStyle='#8ad0ff';c.fillRect(198,22,76,74);
  const sy=96-Math.min(tt*5,34);
  c.save();c.beginPath();c.rect(198,22,76,74);c.clip();
  c.fillStyle='#ffd070';c.beginPath();c.arc(236,sy,14,0,7);c.fill();c.fillStyle='#ffe8a8';c.globalAlpha=.4;c.beginPath();c.arc(236,sy,24,0,7);c.fill();c.globalAlpha=1;
  c.fillStyle='#f4b080';c.fillRect(198,86,76,10);c.restore();
  c.fillStyle='#6a4a2a';c.fillRect(194,18,84,4);c.fillRect(194,96,84,4);c.fillRect(194,18,4,82);c.fillRect(274,18,4,82);c.fillRect(234,18,3,82);c.fillRect(198,58,76,3);
  c.fillStyle='#fff';c.globalAlpha=.13;c.beginPath();c.moveTo(198,96);c.lineTo(274,96);c.lineTo(190,150);c.lineTo(100,150);c.fill();c.globalAlpha=1;
  c.fillStyle='#b8845a';c.fillRect(0,140,W,40);c.fillStyle='#d8a070';c.fillRect(0,140,W,1);
  c.fillStyle='#6a4a2a';c.fillRect(30,120,150,10);c.fillRect(30,98,6,44);c.fillRect(174,114,6,28);
  c.fillStyle='#f4f4ff';c.fillRect(36,112,140,10);c.fillStyle='#8ab0ff';c.fillRect(110,112,66,10);
  spr('alex',70,78,{scale:2,fr:'idle'});
  c.fillStyle='#8a5a30';c.fillRect(186,114,28,28);
  c.fillStyle='#222';c.fillRect(194,108,12,6);c.fillStyle='#8ad0ff';c.globalAlpha=.6+.3*Math.sin(tt*5);c.fillRect(195,109,10,4);c.globalAlpha=1;
 }

 /* ---------- مشاهد الذكريات (11) ---------- */
 const FL=[
  /* 0 FEAR */ tt=>{
   grad('#03040c','#0a1030');
   c.fillStyle='#010208';c.globalAlpha=.92;c.beginPath();c.moveTo(190,150);c.lineTo(206,74+Math.sin(tt*2)*3);c.lineTo(224,46);c.lineTo(246,64);c.lineTo(268,38);c.lineTo(290,72);c.lineTo(300,150);c.fill();c.globalAlpha=1;
   c.fillStyle='#ff4a4a';c.globalAlpha=.6+.4*Math.sin(tt*5);c.fillRect(236,68,4,4);c.fillRect(256,68,4,4);c.globalAlpha=1;
   c.fillStyle='#0a0814';c.fillRect(0,142,W,38);
   c.fillStyle='#2a1c18';c.fillRect(20,122,130,8);c.fillRect(20,108,5,36);
   spr('alex',50,96,{scale:1,fr:'idle'});
   c.fillStyle='#34397a';c.beginPath();c.moveTo(30,122);c.quadraticCurveTo(80,82,146,122);c.fill();
   c.fillStyle='#ffe8a8';c.globalAlpha=.16;c.beginPath();c.moveTo(96,108);c.lineTo(214,62);c.lineTo(214,144);c.fill();c.globalAlpha=1;
   c.fillStyle='#fff';c.fillRect(94,106,4,4);vign(.55);
  },
  /* 1 BETRAYAL */ tt=>{
   grad('#0a0a18','#1a1432');
   c.fillStyle='#04050e';c.fillRect(190,22,90,80);
   c.strokeStyle='#8aa0ff';c.globalAlpha=.5;for(let k=0;k<26;k++){const x=192+((k*37+tt*60)%88),y=24+((k*53+tt*120)%76);c.beginPath();c.moveTo(x,y);c.lineTo(x-2,y+5);c.stroke()}c.globalAlpha=1;
   c.fillStyle='#3a2a20';c.fillRect(186,18,98,4);c.fillRect(186,100,98,4);c.fillRect(186,18,4,86);c.fillRect(280,18,4,86);c.fillRect(234,18,3,86);
   c.fillStyle='#0c0a14';c.fillRect(0,142,W,38);
   c.fillStyle='#3a2418';c.fillRect(30,116,150,7);c.fillRect(40,123,6,22);c.fillRect(164,123,6,22);
   c.fillStyle='#f4f0e0';c.fillRect(86,108,30,8);c.fillStyle='#8a8a9a';for(let k=0;k<3;k++)c.fillRect(90,110+k*2,22,1);
   const f=.8+.2*Math.sin(tt*9);c.fillStyle='#e8d8b0';c.fillRect(134,104,3,12);c.fillStyle='#ff9a3a';c.fillRect(134,100-f*2,3,4);
   c.fillStyle='#ffb050';c.globalAlpha=.14*f;c.beginPath();c.arc(135,102,28,0,7);c.fill();c.globalAlpha=1;
   spr('alex',46,92,{scale:2,fr:'idle'});
   c.fillStyle='#2a1c14';c.fillRect(204,112,22,4);c.fillRect(204,92,3,24);c.fillRect(204,116,3,26);c.fillRect(223,116,3,26);
   vign(.6);
  },
  /* 2 TEMPTATION */ tt=>{
   grad('#2a0830','#6a1a56');
   c.fillStyle='#14061a';c.fillRect(0,142,W,38);
   c.fillStyle='#ffb0d0';c.globalAlpha=.25+.1*Math.sin(tt*3);c.beginPath();c.moveTo(196,40);c.lineTo(240,40);c.lineTo(290,146);c.lineTo(180,146);c.fill();c.globalAlpha=1;
   c.fillStyle='#1a0a20';c.fillRect(196,30,50,116);
   c.fillStyle='#ffd0a0';c.fillRect(222,30,24,116);c.fillStyle='#ff7ac0';c.globalAlpha=.3;c.fillRect(222,30,24,116);c.globalAlpha=1;
   c.fillStyle='#1a0a20';c.fillRect(196,30,28,116);
   c.fillStyle='#0a040e';c.beginPath();c.ellipse(238,100,8,22,0,0,7);c.fill();
   for(let k=0;k<22;k++){const x=(k*47+tt*10)%W,y=((k*29+tt*22)%150
