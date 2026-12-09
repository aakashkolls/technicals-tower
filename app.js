{
const AREAS=["Careers","Fixed Income","Macro & Fed","Sales & Trading","Asset Management","Wealth Management","Valuation","Accounting","Brain teasers","Mental math"];
// On the public website (github.io) every player starts from zero; in claude.ai the seeds are the owner's starting levels
const PUBLIC=/\.github\.io$/.test(location.hostname);if(PUBLIC)document.documentElement.classList.add("public");
const SEED=PUBLIC?{"Not started":0,"Weak":0,"Shaky":0,"Strong":0}:{"Not started":0,"Weak":20,"Shaky":50,"Strong":85};
// Topics and starting status from the Finance Technicals Dashboard (snapshot Dec 2)
const T=[
["fi_bond","Fixed Income","Bond definition","Shaky"],["fi_bvs","Fixed Income","Bond vs stock","Weak"],["fi_ind","Fixed Income","Indenture","Shaky"],
["fi_pvs","Fixed Income","Primary vs secondary market","Shaky"],["fi_why","Fixed Income","Why secondary prices differ","Shaky"],["fi_mat","Fixed Income","Maturity date significance","Shaky"],
["fi_call","Fixed Income","Call provisions","Shaky"],["fi_bid","Fixed Income","Bid / ask / spread","Shaky"],["fi_liq","Fixed Income","Liquidity & spreads","Not started"],
["fi_par","Fixed Income","Par / premium / discount","Not started"],["fi_dur","Fixed Income","Duration in own words","Weak"],["fi_yp","Fixed Income","Yield vs price","Strong"],
["fi_fed","Fixed Income","How the Fed affects bonds","Shaky"],["fi_coup","Fixed Income","Coupon on face value / matures at par","Weak"],["fi_htm","Fixed Income","Hold to maturity","Weak"],
["fi_long","Fixed Income","Rates expected to fall → 30yr","Shaky"],["fi_lowc","Fixed Income","Low coupon = higher duration","Shaky"],["fi_dv01","Fixed Income","DV01","Not started"],
["fi_cvx","Fixed Income","Convexity","Not started"],["fi_steep","Fixed Income","Steepener / flattener","Shaky"],["fi_bps","Fixed Income","Bps conversions","Shaky"],
["fi_cred","Fixed Income","Credit spreads, IG vs HY","Strong"],["fi_inv","Fixed Income","Inverted curve, nominal vs real yield","Strong"],
["m_ffr","Macro & Fed","Fed funds rate","Weak"],["m_dual","Macro & Fed","Dual mandate","Shaky"],["m_cut10","Macro & Fed","Fed cuts but 10yr rises","Weak"],
["m_def","Macro & Fed","Deficits → yields up","Shaky"],["m_fisc","Macro & Fed","Fiscal vs monetary","Strong"],["m_usd","Macro & Fed","Hikes → stronger dollar","Strong"],["m_2008","Macro & Fed","2008 crisis","Shaky"],
["a_is","Accounting","Income statement walk","Shaky"],["a_gm","Accounting","Gross margin","Weak"],["a_ebit","Accounting","EBIT vs EBITDA","Weak"],
["a_wc","Accounting","Working capital (CFS)","Weak"],["a_3s","Accounting","Walk through the 3 statements","Not started"],
["a_acc","Accounting","Accrual accounting","Not started"],["a_bs","Accounting","Balance sheet","Not started"],["a_da","Accounting","Depreciation & amortization","Not started"],
["a_tx","Accounting","Transactions & double entry","Not started"],["a_cfs","Accounting","Cash flow statement","Not started"],["a_sale","Accounting","Selling an asset","Not started"],["a_link","Accounting","How the statements link","Not started"],
["v_pe","Valuation","Trailing vs forward P/E","Strong"],["v_dcf","Valuation","Walk me through a DCF","Not started"],["v_wacc","Valuation","WACC","Not started"],["v_ev","Valuation","Enterprise value vs equity value","Not started"],
["mk_pair","Sales & Trading","Trade pitch / pair trade","Shaky"],["mk_week","Sales & Trading","Markets this week","Shaky"],["mk_gics","Sales & Trading","Sectors (11 GICS)","Not started"],
["mm","Mental math","×15 / ×25 tricks","Shaky"],
["b_rate","Brain teasers","Rate problems (machines)","Shaky"],["b_rope","Brain teasers","Burning ropes (45 min)","Shaky"],["b_hour","Brain teasers","Hourglasses (4 & 7 → 9)","Shaky"],
["b_coin","Brain teasers","Coins (30¢ / 35¢)","Weak"],["b_snail","Brain teasers","Snail in well","Weak"],["b_box","Brain teasers","Mislabeled boxes","Shaky"],
["b_clock","Brain teasers","Clock hands overlap","Not started"],["b_misc","Brain teasers","Lily pad, jugs, clock angle","Strong"],["b_egg","Brain teasers","Egg drops & binary search","Not started"],["b_horse","Brain teasers","Tournaments & racing","Not started"],["b_switch","Brain teasers","Switches, states & hidden info","Not started"],["b_dice","Brain teasers","Dice & coin EV games","Not started"],["b_weigh","Brain teasers","Weighing & balance scales","Not started"],["b_count","Brain teasers","Counting shortcuts","Not started"],["b_speed","Brain teasers","Speed, rate & work","Not started"],["b_logic","Brain teasers","Truth-tellers & deduction","Not started"],["hw_bank","Careers","How banks make money","Not started"],["hw_ib","Careers","Investment banking","Not started"],["hw_st","Careers","Sales & trading","Not started"],["hw_am","Careers","Asset managers","Not started"],["hw_hf","Careers","Hedge funds","Not started"],["hw_pe","Careers","Private equity","Not started"],["hw_wm","Careers","Wealth management","Not started"],["hw_fit","Careers","How it all connects","Not started"],["am_return","Asset Management","Return & risk","Not started"],["am_div","Asset Management","Diversification","Not started"],["am_alloc","Asset Management","Asset allocation","Not started"],["am_active","Asset Management","Active vs passive & benchmarks","Not started"],["am_fees","Asset Management","Fees & compounding","Not started"],["am_funds","Asset Management","Fund types","Not started"],["am_rebal","Asset Management","Rebalancing & the manager's day","Not started"],["wm_goals","Wealth Management","Goals, horizon & risk tolerance","Not started"],["wm_acct","Wealth Management","401(k) & IRA accounts","Not started"],["wm_tax","Wealth Management","Taxes on investing","Not started"],["wm_comp","Wealth Management","Compounding & saving early","Not started"],["wm_budget","Wealth Management","Emergency fund & debt first","Not started"],["wm_retire","Wealth Management","Retirement planning & the 4% rule","Not started"],["wm_infl","Wealth Management","Inflation & real returns","Not started"],["mk_day","Sales & Trading","A day on the desk","Not started"],["mk_desk","Sales & Trading","Desks by product","Not started"],["mk_lingo","Sales & Trading","Desk lingo","Not started"],["mk_pnl","Sales & Trading","P&L and positions","Not started"],["mk_risk","Sales & Trading","Risk limits & hedging","Not started"],["mk_rev","Sales & Trading","How a desk makes money","Not started"]];
const TOP=Object.fromEntries(T.map(t=>[t[0],{id:t[0],area:t[1],name:t[2],seed:SEED[t[3]]}]));
// Topics taught by a lesson stay out of rounds until that lesson unit is done
const LOCK={a_acc:"three",a_bs:"three",a_da:"three",a_tx:"three",a_cfs:"three",a_sale:"three",a_link:"three",a_is:"three",a_gm:"three",a_ebit:"three",a_wc:"three",a_3s:"three",v_dcf:"dcf",v_wacc:"dcf",v_ev:"dcf",fi_dur:"bonds",fi_lowc:"bonds",fi_long:"bonds",fi_dv01:"bonds",fi_cvx:"bonds"};

// Short-answer modes for brain teasers and mental math (keyed by question text)
const SA={
"5 machines make 5 widgets in 5 minutes. How long do 100 machines take to make 100 widgets?":{type:"num",ans:[5],ph:"Minutes"},
"Two ropes each burn in 60 min, unevenly. How do you time 45 minutes?":{type:"reveal"},
"With a 4-minute and a 7-minute hourglass, how do you time 9 minutes?":{type:"reveal"},
"Two coins total 30¢ and one of them is not a nickel. What are they?":{type:"kw",all:["quarter","nickel"],ph:"Which two coins?"},
"A snail climbs 3 ft a day and slips 2 ft a night in a 20 ft well. Days to get out?":{type:"num",ans:[18],ph:"Days"},
"Three boxes labeled Apples, Oranges, Mixed are ALL mislabeled. You draw one fruit from:":{type:"kw",all:["mixed"],ph:"Which box?"},
"How many times do the hour and minute hands overlap in 24 hours?":{type:"num",ans:[22],ph:"Times"},
"A lily pad patch doubles daily and covers the pond on day 48. Half covered on day:":{type:"num",ans:[47],ph:"Day"},
"The angle between the hands at 3:15 is:":{type:"num",ans:[7.5],ph:"Degrees"}
};
const LEGACY=new Set(["dcf","three","bonds"]);
{T.forEach(t=>{t[4]=1});Object.values(TOP).forEach(o=>{o.tier=1});
 LESSONS.dcf.area="Valuation";LESSONS.dcf.tier=1;LESSONS.three.area="Accounting";LESSONS.three.tier=1;LESSONS.bonds.area="Fixed Income";LESSONS.bonds.tier=1;
 TIERS_DATA.forEach(D=>{
  D.topics.forEach(([id,name,pr])=>{if(TOP[id])return;T.push([id,D.area,name,"Not started",D.tier]);TOP[id]={id,area:D.area,name,seed:0,tier:D.tier};PRIMER[id]=pr;LOCK[id]=D.key});
  LESSONS[D.key]={name:D.name,area:D.area,tier:D.tier,blurb:D.blurb,badge:null,units:D.units};
  TIERS_PRACTICE[D.key].forEach(p=>Q.push(p));
 });}
// Areas whose tier 1 used to be taught by primers inside Practice get a real tier-1 lesson here, one unit per topic: primer as the teaching card, first questions as the quiz
{const have=new Set(Object.values(LESSONS).filter(L=>L.tier===1).map(L=>L.area));
 [...new Set(T.filter(t=>t[4]===1).map(t=>t[1]))].forEach(a=>{if(have.has(a)||a==="Mental math")return;
  const units=T.filter(t=>t[1]===a&&t[4]===1&&PRIMER[t[0]]).map(([id])=>{const qs=Q.filter(q=>q[0]===id&&!q[5]&&!SA[q[2]]&&q[3].length===4).slice(0,3).map(q=>[q[2],q[3],q[4]]);return{title:TOP[id].name,topics:[id],teach:[[TOP[id].name,PRIMER[id]]],qs}}).filter(u=>u.qs.length);
  if(units.length)LESSONS["t1_"+a.replace(/\W+/g,"").toLowerCase()]={name:a,area:a,tier:1,blurb:"The basics, one idea at a time. Then practice them in the Practice tab.",badge:null,units}})}
const LQS=new Set(Object.values(LESSONS).flatMap(L=>L.units.flatMap(u=>u.qs.map(x=>x[0]))));
function checkSA(sa,txt){const t=String(txt).toLowerCase().replace(/(\d),(?=\d{3})/g,"$1").replace(/[−–]/g,"-").replace(/[,$°%¢]/g," ").trim();if(!t)return false;
  const nums=(t.match(/-?\d*\.?\d+/g)||[]).map(Number);
  if(sa.type==="mkt"){if(nums.length<2)return false;const lo=Math.min(nums[0],nums[1]),hi=Math.max(nums[0],nums[1]),v=sa.ans[0];return lo<=v&&v<=hi&&hi-lo<=sa.w*Math.abs(v)}
  if(sa.type==="num"){if(!nums.length)return false;return sa.ans.some(a=>Math.abs(nums[0]-a)<=(sa.tolr?Math.abs(a)*sa.tolr:(sa.tol||1e-9)))}
  if(sa.type==="kw")return sa.all.every(w=>t.includes(w));return false}
function saHTML(q){if(q.sa.type==="reveal")return `<p class="note" style="margin:0 0 12px">Work it out in your head first, then reveal the answer and grade yourself honestly.</p><div id="revealbox"><button class="go" id="reveal">Reveal answer</button></div>`;
  return `<form class="saf" id="saform"><input id="sain" inputmode="${q.sa.type==="num"?"decimal":"text"}" autocomplete="off" spellcheck="false" placeholder="${esc(q.sa.ph||"Your answer")}" aria-label="Your answer"><button class="go" type="submit">Submit ↵</button></form>`}
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const GEN={
 mm(){const m=pick([15,25]),n=12+Math.floor(Math.random()*77),r=n*m;return["mm",2,`${n} × ${m} = ?`,[String(r),String(r+m),String(r-10),String(r+10)],m===15?`×15: take ×10 then add half. ${n*10} + ${n*5}.`:`×25: divide by 4, × 100. ${n} ÷ 4 × 100.`,{type:"num",ans:[r],ph:"Answer"}]},
 fi_bps(){const p=pick([0.05,0.25,0.35,0.5,0.75,1,1.25,1.5,2.25,3.1]);const b=Math.round(p*100);return["fi_bps",1,`${p}% is how many basis points?`,[String(b),String(b*10),String(Math.round(b/10)),String(b+100)],"1% = 100 bps, so multiply the percent by 100.",{type:"num",ans:[b],ph:"Basis points"}]}
};

/* ---- Mental math ladder: 7 levels, each skill = technique card + typed drill ---- */
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const r2=x=>Math.round(x*100)/100, r1=x=>Math.round(x*10)/10;
const fmt=x=>{const v=Math.round(x*1e6)/1e6;return Number.isInteger(v)?v.toLocaleString("en-US"):String(v)};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const MM_LEVELS=[
{n:1,name:"Foundations",skills:[
 {id:"c100",name:"100 complements",how:"To subtract from 100, make the tens digit add to 9 and the ones digit add to 10.\n100 − 37: 3→6, 7→3 → 63.\n100 − 82: 8→1, 2→8 → 18.\nSame for 1,000: every digit adds to 9 except the last, which adds to 10. 1000 − 456 = 544.",
  gen(){if(Math.random()<.75){const n=ri(11,99);return{q:`100 − ${n}`,a:100-n,why:`Tens to 9, ones to 10: ${100-n}.`}}const n=ri(101,989);return{q:`1,000 − ${n}`,a:1000-n,why:`Each digit to 9, last digit to 10: ${1000-n}.`}}},
 {id:"dbl",name:"Doubling & halving",how:"Double or halve one place value at a time, left to right.\nDouble 378: 600 + 140 + 16 = 756.\nHalve 746: 350 + 20 + 3 = 373.\nHalve an odd number: halve the even part, then add 0.5. Half of 87 = 43.5.",
  gen(){const n=ri(24,999);if(Math.random()<.5)return{q:`Double ${n}`,a:2*n,why:`Place by place: ${2*n}.`};return{q:`Half of ${n}`,a:n/2,why:`Place by place${n%2?", then add 0.5":""}: ${fmt(n/2)}.`}}},
 {id:"addsub",name:"Left-to-right add & subtract",how:"Work big to small: tens first, then ones.\n47 + 38: 47 + 30 = 77, + 8 = 85.\n92 − 57: 92 − 50 = 42, − 7 = 35.\nNear a round number? Round and fix: 64 + 29 = 64 + 30 − 1 = 93.",
  gen(){const a=ri(21,98),b=ri(12,89);if(Math.random()<.5)return{q:`${a} + ${b}`,a:a+b,why:`${a} + ${b-b%10} = ${a+b-b%10}, + ${b%10} = ${a+b}.`};const[x,y]=a>b?[a,b]:[b,a];return{q:`${x} − ${y}`,a:x-y,why:`${x} − ${y-y%10} = ${x-y+y%10}, − ${y%10} = ${x-y}.`}}},
 {id:"tables",name:"Times tables to 15 × 15",how:"Drill until it's instant. Tricks for the teens:\n×11 (two digits): split and put the sum in the middle. 11 × 14 = 1|5|4 = 154.\n×12 = ×10 plus ×2. 12 × 14 = 140 + 28 = 168.\nTeen × teen: 13 × 14 = (13 + 4) × 10 + 3 × 4 = 170 + 12 = 182.",
  gen(){const a=ri(6,15),b=Math.random()<.6?ri(11,15):ri(2,15);return{q:`${a} × ${b}`,a:a*b,fact:[a,b],why:`${a} × ${b} = ${a*b}.`}}}]},
{n:2,name:"Percent toolkit",skills:[
 {id:"frac",name:"Fraction → percent",how:"Learn the base fractions, then multiply.\n1/2 50 · 1/3 33.3 · 1/4 25 · 1/5 20 · 1/6 16.7 · 1/7 14.3 · 1/8 12.5\n1/9 11.1 · 1/10 10 · 1/11 9.09 · 1/12 8.33 · 1/16 6.25\n3/8 = 3 × 12.5 = 37.5. 5/6 = 100 − 16.7 = 83.3.\nAnswer to one decimal place.",
  gen(){let q,p;do{q=ri(2,16);p=ri(1,q-1)}while(gcd(p,q)!==1||[13,14,15].includes(q)&&Math.random()<.6);const v=p/q*100;return{q:`${p}/${q} as a percent`,a:v,tol:.06,ph:"Percent, 1 decimal",why:`${p} × ${fmt(r2(100/q))}% ≈ ${fmt(r1(v))}%.`}}},
 {id:"anchor",name:"Anchor percentages",how:"Everything comes from 10%: move the decimal one place left.\n10% of 3,480 = 348\n5% = half of 10% = 174\n1% = move two places = 34.8\n0.5% = half of 1% = 17.4\nBuild others: 15% = 10% + 5%.",
  gen(){const n=ri(120,9800),p=pick([10,5,1,0.5]);return{q:`${p}% of ${n.toLocaleString("en-US")}`,a:n*p/100,why:`10% = ${fmt(n/10)}${p===5?", halve it":p===1?"; 1% = "+fmt(n/100):p===0.5?"; 1% = "+fmt(n/100)+", halve it":""} → ${fmt(n*p/100)}.`}}},
 {id:"mults",name:"Shortcut multipliers",how:"× 5 = ÷ 2, then × 10. 68 × 5 = 340.\n× 50 = ÷ 2, then × 100. 68 × 50 = 3,400.\n× 25 = ÷ 4, then × 100. 36 × 25 = 900.\n× 15 = × 10 plus half of that. 26 × 15 = 260 + 130 = 390.\n× 125 = ÷ 8, then × 1,000. 48 × 125 = 6,000.",
  gen(){const m=pick([5,15,25,50,125]),n=m===125?pick([ri(2,12)*8,ri(11,60)]):ri(12,98);const t={5:`Half of ${n} is ${fmt(n/2)}, × 10.`,50:`Half of ${n} is ${fmt(n/2)}, × 100.`,25:`${n} ÷ 4 = ${fmt(n/4)}, × 100.`,15:`${n*10} + ${n*5}.`,125:`${n} ÷ 8 = ${fmt(n/8)}, × 1,000.`}[m];return{q:`${n} × ${m}`,a:n*m,why:t+` = ${fmt(n*m)}.`}}}]},
{n:3,name:"Multiplication",skills:[
 {id:"x21",name:"2-digit × 1-digit",how:"Split the 2-digit number and go left to right.\n68 × 7 = 60 × 7 + 8 × 7 = 420 + 56 = 476.\nSay the running total out loud so you don't lose it.",
  gen(){const a=ri(13,99),b=ri(3,9);return{q:`${a} × ${b}`,a:a*b,why:`${a-a%10} × ${b} = ${(a-a%10)*b}, + ${a%10} × ${b} = ${a%10*b} → ${a*b}.`}}},
 {id:"sq",name:"Squares 13² to 25²",how:"Memorize these:\n13² 169 · 14² 196 · 15² 225 · 16² 256 · 17² 289 · 18² 324 · 19² 361\n20² 400 · 21² 441 · 22² 484 · 23² 529 · 24² 576 · 25² 625\nCheck: n² = (n − a)(n + a) + a². 23² = 20 × 26 + 9 = 529.",
  gen(){const n=ri(13,25);return{q:`${n}²`,a:n*n,why:`${n}² = ${n*n}.`}}},
 {id:"dos",name:"Difference of squares",how:"Two numbers the same distance from a round middle:\n(m − d)(m + d) = m² − d²\n28 × 32: middle 30, distance 2 → 900 − 4 = 896.\n47 × 53 = 2,500 − 9 = 2,491.",
  gen(){const m=pick([20,30,40,50,60,70,80,90,25,35,45]),d=ri(1,m%10?4:6);return{q:`${m-d} × ${m+d}`,a:m*m-d*d,why:`${m}² − ${d}² = ${m*m} − ${d*d} = ${m*m-d*d}.`}}},
 {id:"x22",name:"2-digit × 2-digit shortcuts",how:"Factor: move a factor to make a friendly number.\n35 × 24 = 70 × 12 = 840.\nCompensate: round, then fix.\n49 × 36 = 50 × 36 − 36 = 1,800 − 36 = 1,764.\n31 × 24 = 30 × 24 + 24 = 744.",
  gen(){if(Math.random()<.5){const a=pick([15,25,35,45]),b=ri(6,24)*2;return{q:`${a} × ${b}`,a:a*b,why:`${a} × ${b} = ${a*2} × ${b/2} = ${a*b}.`}}const r=pick([20,30,40,50,60,70,80,90]),o=pick([-1,1]),a=r+o,b=ri(12,49);return{q:`${a} × ${b}`,a:a*b,why:`${r} × ${b} ${o<0?"−":"+"} ${b} = ${r*b} ${o<0?"−":"+"} ${b} = ${a*b}.`}}}]},
{n:4,name:"Finance percents",skills:[
 {id:"revp",name:"Reverse percentages",how:"\"X is what % of Y?\" Turn it into a fraction you know.\n45 of 120 = 3/8 = 37.5%.\nOr anchor and add the rest: 70 of 160 → 10% = 16, so 64 is 40%, plus 6 more is 3.75% → 43.75%.\nAnswer to one decimal place.",
  gen(){const q=pick([3,4,5,6,8,12,16,20,25]),p=ri(1,q-1),k=ri(2,Math.max(2,Math.floor(400/q)));return{q:`${p*k} is what % of ${q*k}?`,a:p/q*100,tol:.06,ph:"Percent, 1 decimal",why:`${p*k}/${q*k} = ${p}/${q} = ${fmt(r2(p/q*100))}%.`}}},
 {id:"bpsx",name:"Basis points on big numbers",how:"1 bp = 0.01% = 1/10,000.\nOn $1 million, 1 bp = $100. On $1 billion, 1 bp = $100,000.\n25 bp on $40 million = 25 × $4,000 = $100,000.\n150 bp on $2 billion = 1.5% = $30 million.",
  gen(){const b=pick([1,5,10,15,25,40,50,75,100,125,150,200,250]);if(Math.random()<.55){const m=pick([5,10,20,25,40,50,80,100,200,250,500]);const v=m*1e6*b/1e4;return{q:`${b} bp on $${m} million = ? ($ thousands)`,a:v/1000,ph:"$ thousands",why:`$${m}M × ${b}/10,000 = $${fmt(v)}.`}}const g=pick([1,2,3,5,10,20,50]);const v=g*1e9*b/1e4;return{q:`${b} bp on $${g} billion = ? ($ millions)`,a:v/1e6,ph:"$ millions",why:`$${g}B × ${b}/10,000 = $${fmt(v/1e6)}M.`}}},
 {id:"chg",name:"% change & break-even",how:"% change = (new − old) ÷ old.\n80 → 92 = 12/80 = 15%.\nBreak-even after a loss is bigger than the loss: you need loss ÷ (1 − loss).\nDown 20% → need 20/80 = 25%. Down 50% → need 100%.\nAnswer to one decimal place; type the size, no sign.",
  gen(){if(Math.random()<.5){const d=pick([10,20,25,30,40,50,60,75,80,90]);const v=d/(100-d)*100;return{q:`A stock falls ${d}%. What % gain gets it back to even?`,a:v,tol:.06,ph:"Percent",why:`${d}/${100-d} = ${fmt(r1(v))}%.`}}const o=pick([20,25,40,50,60,80,120,125,160,200,250,400]),p=pick([5,10,12.5,15,20,25,30,40,50,60,75]),up=Math.random()<.6,n=up?o*(1+p/100):o*(1-p/100);return{q:`A price moves from ${fmt(o)} to ${fmt(n)}. % change (size only)?`,a:p,tol:.06,ph:"Percent",why:`${fmt(Math.abs(n-o))}/${fmt(o)} = ${p}% ${up?"up":"down"}.`}}}]},
{n:5,name:"Speed",skills:[
 {id:"zeta",name:"Mixed arithmetic sprint",sprint:120,pass:25,how:"Zetamac style: 2 minutes, as many as you can.\n+ and − with numbers to 100, × up to 12 × 100, ÷ the reverse.\nDon't stall on one: type fast, Enter, next. Score 25+ to pass.",
  gen(){const t=ri(0,3);if(t===0){const a=ri(2,100),b=ri(2,100);return{q:`${a} + ${b}`,a:a+b}}if(t===1){const a=ri(2,100),b=ri(2,100);return{q:`${a+b} − ${a}`,a:b}}const a=ri(2,12),b=ri(2,100),f=b<=15?[a,b]:null;return t===2?{q:`${a} × ${b}`,a:a*b,fact:f}:{q:`${a*b} ÷ ${a}`,a:b,fact:f}}},
 {id:"decs",name:"Decimals & fractions sprint",sprint:120,pass:15,how:"Optiver style: decimals, fractions and percents mixed, under time.\nConvert to whatever is easiest: 0.25 × 48 = 48 ÷ 4 = 12. 3/4 of 36 = 27. 12% of 50 = 6.\nAnswers can be decimals. 2 minutes; score 15+ to pass.",
  gen(){const t=ri(0,5);if(t===0){const d=pick([0.2,0.25,0.4,0.5,0.75,1.5,2.5]),n=pick([8,12,16,24,36,40,48,60,64,80]);return{q:`${d} × ${n}`,a:d*n}}
   if(t===1){const[p,q]=pick([[1,2],[1,3],[2,3],[1,4],[3,4],[1,5],[2,5],[3,5],[1,8],[3,8],[5,8]]),k=ri(2,12)*q;return{q:`${p}/${q} of ${k}`,a:p*k/q}}
   if(t===2){const a=ri(1,40)/4,b=ri(1,40)/4;return{q:`${fmt(a)} + ${fmt(b)}`,a:a+b}}
   if(t===3){const p=pick([2,4,5,12,15,20,25,40,75]),n=pick([20,40,50,60,80,120,200,240]);return{q:`${p}% of ${n}`,a:p*n/100}}
   if(t===4){const b=pick([0.2,0.25,0.4,0.5,0.8,1.5]),k=ri(2,12);return{q:`${fmt(r2(b*k))} ÷ ${b}`,a:k}}
   const[p,q]=pick([[1,4],[1,2],[3,4],[1,5],[1,8]]),d=pick([0.25,0.5,0.75,1.5]);return{q:`${p}/${q} + ${d}`,a:p/q+d}}}]},
{n:6,name:"Trading math",skills:[
 {id:"bond",name:"Bond & yield math",how:"% price change ≈ −duration × yield change.\nDuration 7, yields +25 bp: 7 × 0.25% = 1.75% fall.\nDollar move = position × duration × yield change.\n$20M, duration 5, +10 bp: 20M × 5 × 0.001 = $100,000.\nType the size of the move, no sign.",
  gen(){const D=ri(2,15),b=pick([5,10,15,20,25,30,40,50,75,100]),up=Math.random()<.5;if(Math.random()<.6){const v=D*b/100;return{q:`Duration ${D}, yields ${up?"rise":"fall"} ${b} bp. Price ${up?"falls":"rises"} by what %?`,a:v,ph:"Percent",why:`${D} × ${b/100}% = ${fmt(v)}%.`}}const m=pick([5,10,20,25,50,100]);const v=m*1e6*D*b/1e4;return{q:`$${m}M position, duration ${D}, yields ${up?"up":"down"} ${b} bp. Dollar ${up?"loss":"gain"}? ($ thousands)`,a:v/1000,ph:"$ thousands",why:`$${m}M × ${D} × ${b}/10,000 = $${fmt(v)}.`}}},
 {id:"fx",name:"FX cross rates",how:"Quotes read BASE/QUOTE: EUR/USD 1.10 means €1 = $1.10.\nChain them so the middle currency cancels:\nEUR/JPY = EUR/USD × USD/JPY = 1.10 × 150 = 165.\nEUR/GBP = EUR/USD ÷ GBP/USD = 1.10 ÷ 1.25 = 0.88.\nWithin 0.5% counts.",
  gen(){const eu=pick([1.05,1.08,1.1,1.12,1.15,1.2]),gu=pick([1.2,1.25,1.27,1.3,1.35]),uj=pick([110,120,140,145,150,155]),uc=pick([0.85,0.9,0.95]);const t=ri(0,3);
   if(t===0)return{q:`EUR/USD ${eu}, USD/JPY ${uj}. EUR/JPY?`,a:eu*uj,tolr:.005,why:`${eu} × ${uj} = ${fmt(r2(eu*uj))}.`};
   if(t===1)return{q:`GBP/USD ${gu}, USD/JPY ${uj}. GBP/JPY?`,a:gu*uj,tolr:.005,why:`${gu} × ${uj} = ${fmt(r2(gu*uj))}.`};
   if(t===2)return{q:`EUR/USD ${eu}, GBP/USD ${gu}. EUR/GBP?`,a:eu/gu,tolr:.005,why:`${eu} ÷ ${gu} = ${fmt(Math.round(eu/gu*1e4)/1e4)}.`};
   return{q:`EUR/USD ${eu}, USD/CHF ${uc}. EUR/CHF?`,a:eu*uc,tolr:.005,why:`${eu} × ${uc} = ${fmt(Math.round(eu*uc*1e4)/1e4)}.`}}},
 {id:"ev",name:"Expected value & options",how:"EV = Σ probability × payoff.\nOne die, paid the face value: (1+…+6)/6 = 3.5.\nTwo dice, the sum: 7.\nDraw a card, $10 if it's a heart: 1/4 × 10 = 2.5.\nCall payoff at expiry = max(stock − strike, 0). Put = max(strike − stock, 0).\nProfit = payoff − premium paid.",
  gen(){const t=ri(0,5);
   if(t===0){const k=pick([2,3,5,10]);return{q:`Roll one die and win $${k} × the number. EV in dollars?`,a:3.5*k,why:`3.5 × ${k} = ${fmt(3.5*k)}.`}}
   if(t===1){const w=pick([10,20,30]),l=pick([5,10,15]);return{q:`Flip a coin: heads win $${w}, tails lose $${l}. EV in dollars?`,a:(w-l)/2,why:`(${w} − ${l}) ÷ 2 = ${fmt((w-l)/2)}.`}}
   if(t===2){const[c,p]=pick([["a heart",1/4],["an ace",1/13],["a face card (J, Q, K)",3/13],["a red card",1/2]]),k=pick([13,26,52,100]);return{q:`Draw one card: win $${k} if it's ${c}. EV in dollars?`,a:p*k,tol:.01,why:`${fmt(r2(p))} chance × $${k} = $${fmt(r2(p*k))}.`}}
   if(t===3){const K=ri(8,20)*5,S=K+pick([-10,-5,3,7,12,15,20]);return{q:`Call, strike ${K}. Stock is ${S} at expiry. Payoff?`,a:Math.max(S-K,0),why:`max(${S} − ${K}, 0) = ${Math.max(S-K,0)}.`}}
   if(t===4){const K=ri(8,20)*5,S=K+pick([-15,-8,-4,5,10]);return{q:`Put, strike ${K}. Stock is ${S} at expiry. Payoff?`,a:Math.max(K-S,0),why:`max(${K} − ${S}, 0) = ${Math.max(K-S,0)}.`}}
   const K=ri(8,20)*5,pr=ri(2,6),S=K+pr+ri(1,12);return{q:`You paid ${pr} for a call, strike ${K}. Stock ends at ${S}. Profit?`,a:S-K-pr,why:`Payoff ${S-K} − premium ${pr} = ${S-K-pr}.`}}}]},
{n:7,name:"Desk ready",skills:[
 {id:"chain",name:"Mental chains",how:"Each step feeds the next. Keep ONE running number in your head and update it, out loud if it helps.\nStart 48 → ×3 = 144 → −20 = 124 → ÷4 = 31 → +17 = 48.",
  gen(){let v=ri(12,60);const st0=v,steps=[];for(let i=0;i<4;i++){const op=ri(0,3);if(op===0){const k=ri(11,49);v+=k;steps.push(`+ ${k}`)}else if(op===1&&v>30){const k=ri(5,Math.min(29,v-5));v-=k;steps.push(`− ${k}`)}else if(op===2&&v<200){const k=ri(2,5);v*=k;steps.push(`× ${k}`)}else{const ds=[2,3,4,5,6].filter(d=>v%d===0);if(ds.length){const d=pick(ds);v/=d;steps.push(`÷ ${d}`)}else{const k=ri(11,49);v+=k;steps.push(`+ ${k}`)}}}
   return{q:`Start at ${st0}, then ${steps.join(", then ")}.`,a:v,why:`Step by step you land on ${v}.`}}},
 {id:"mkq",name:"Market-making quotes",how:"Quote a two-sided market: a bid and an ask, e.g. \"3800 4000\".\nYou pass if the true answer is inside your market AND it's tight: no wider than 5% of the true value.\nEstimate fast: round, compute, adjust. 47 × 83 ≈ 50 × 80 = 4,000, adjust down a little → quote 3,850 / 3,950 (true 3,901).",
  gen(){const t=ri(0,3);let q,a;if(t===0){const x=ri(23,97),y=ri(23,97);q=`${x} × ${y}`;a=x*y}else if(t===1){const x=ri(112,489),y=ri(12,39);q=`${x} × ${y}`;a=x*y}else if(t===2){const x=ri(1200,9800),y=ri(6,19);q=`${x} ÷ ${y}`;a=x/y}else{const f=pick([["Seconds in a week",604800],["Minutes in a year",525600],["Hours in 30 years",262800],["Seconds in a day",86400],["Minutes in 4 weeks",40320]]);q=f[0];a=f[1]}
   return{q:`Make a market: ${q}`,a,mkt:.05,ph:"bid ask, e.g. 3800 4000",why:`True value ${fmt(r2(a))}. A tight market is within 5% wide around it.`}}}]}];
const d2=x=>(Math.round(x*100)/100).toFixed(2);
MM_LEVELS.push({n:8,name:"Desk word problems",skills:[
 {id:"pnl",name:"P&L and average price",how:"Profit = shares × price move per share. Don't touch the base price.\nBuy 400 at 23.50, sell at 24.25: move 0.75 × 400 = 300.\nShort sale: you win when the price FALLS. Profit = shares × (sell − buy back).\nAverage price = total cost ÷ total shares. Shortcut: the average sits between the two prices, pulled toward the bigger lot.\n100 at 50 and 300 at 54: 3/4 of the way from 50 to 54 = 53.\nFees come off the profit at the end.",
  gen(){const t=ri(0,3);
   if(t===0){const n=pick([100,200,300,400,500,1000]),p=pick([12.5,18,23.5,31.25,40,47.5,52,64,75.5]),m=pick([.25,.5,.75,1,1.25,1.5,2]);return{q:`You buy ${fmt(n)} shares at $${d2(p)} and sell them at $${d2(p+m)}. Profit in dollars?`,a:n*m,ph:"Dollars",why:`Gain per share ${fmt(m)} × ${fmt(n)} shares = $${fmt(n*m)}.`}}
   if(t===1){const[w1,w2]=pick([[1,1],[1,3],[3,1],[1,2],[2,1],[1,4]]),u=pick([100,200]),k=pick([.5,1,2]),p1=ri(20,90),p2=p1+(w1+w2)*k,a=p1+w2*k;return{q:`You buy ${fmt(w1*u)} shares at $${d2(p1)} and ${fmt(w2*u)} more at $${d2(p2)}. Your average price per share?`,a,tol:.01,ph:"Dollars per share",why:`The average sits ${w2}/${w1+w2} of the way from $${d2(p1)} to $${d2(p2)}: $${d2(a)}.`}}
   if(t===2){const n=pick([100,200,300,400,500]),p=pick([20,31,40,52.5,64,75]),m=pick([.5,.75,1,1.5,2,2.5]);return{q:`You short ${fmt(n)} shares at $${d2(p)} and buy them back at $${d2(p-m)}. Profit in dollars?`,a:n*m,ph:"Dollars",why:`Price fell $${fmt(m)} in your favour × ${fmt(n)} shares = $${fmt(n*m)}.`}}
   const n=pick([200,300,400,500,1000]),m=pick([.5,.75,1,1.25,1.5,2]),c=pick([20,40,50]),p=pick([18,25,40,60]);return{q:`You buy ${fmt(n)} shares at $${d2(p)}, sell at $${d2(p+m)}, and pay $${c} in total commissions. Net profit in dollars?`,a:n*m-c,ph:"Dollars",why:`Gross ${fmt(n)} × ${fmt(m)} = $${fmt(n*m)}, minus $${c} fees = $${fmt(n*m-c)}.`}}},
 {id:"retodds",name:"Returns and odds",how:"Return % = (sell − buy) ÷ buy. 40 to 46 is 6/40 = 15%.\nOdds against: \"3 to 1 against\" means 3 losses for every 1 win, so win probability = 1 ÷ (3 + 1) = 25%.\nGeneral: a to b against → b ÷ (a + b).\nBack the other way: p = 20% means 4 to 1 against, since (100 − 20) ÷ 20 = 4.\nRule of 72: years to double ≈ 72 ÷ rate %. At 8% that's 9 years. Or rate ≈ 72 ÷ years.",
  gen(){const t=ri(0,4);
   if(t===0){let B,p,dl;do{B=pick([20,25,40,50,80,200,250,400]);p=pick([5,10,12.5,15,20,25,30,40,50,60]);dl=B*p/100}while(Math.round(dl*2)!==dl*2);if(Math.random()<.65)return{q:`You buy at $${d2(B)} and sell at $${d2(B+dl)}. Return in %?`,a:p,tol:.06,ph:"Percent",why:`${fmt(dl)} ÷ ${fmt(B)} = ${fmt(p)}%.`};return{q:`A position falls from $${d2(B)} to $${d2(B-dl)}. What % loss? (size only)`,a:p,tol:.06,ph:"Percent",why:`${fmt(dl)} ÷ ${fmt(B)} = ${fmt(p)}%.`}}
   if(t===1){const[a,b]=pick([[3,1],[4,1],[9,1],[1,1],[3,2],[7,3],[19,1],[7,1]]);return{q:`The odds are ${a} to ${b} against. Implied probability of winning, in %?`,a:b/(a+b)*100,tol:.06,ph:"Percent",why:`${b} ÷ (${a} + ${b}) = ${fmt(b/(a+b)*100)}%.`}}
   if(t===2){const p=pick([50,25,20,10,5]);return{q:`A ${p}% chance of winning means odds of how many to 1 against?`,a:(100-p)/p,ph:"Type X for X to 1",why:`(100 − ${p}) ÷ ${p} = ${fmt((100-p)/p)} to 1 against.`}}
   if(t===3){const r=pick([2,3,4,6,8,9,12,18,24]);return{q:`At ${r}% a year, about how many years to double? (rule of 72)`,a:72/r,tol:.06,ph:"Years",why:`72 ÷ ${r} = ${fmt(72/r)} years.`}}
   const y=pick([3,4,6,8,9,12]);return{q:`Money doubles in ${y} years. About what annual return? (rule of 72)`,a:72/y,tol:.06,ph:"Percent",why:`72 ÷ ${y} = ${fmt(72/y)}%.`}}},
 {id:"notional",name:"Notional and coupons",how:"Notional is the size the contract is written on.\nFX notional: €40 million at EUR/USD 1.25 = 40 × 1.25 = $50 million.\nCoupon cash = notional × rate. $25 million at 4.5% = 25 × 0.045 = $1.125 million = $1,125 thousand. Semiannual pays half each time.\nBasis points: 1 bp on $1 million = $100, so on M million, 1 bp = M × $100 = M × 0.1 thousand.\n$250 million, 12 bp: 250 × 12 × 0.1 = 300 thousand.",
  gen(){const t=ri(0,4);
   if(t===0){const N=pick([20,40,50,80,100,200]),r=pick([1.05,1.08,1.1,1.12,1.15,1.2,1.25]);return{q:`A €${N} million notional at EUR/USD ${r}. Dollar value in $ millions?`,a:N*r,tol:.01,ph:"$ millions",why:`${N} × ${r} = $${fmt(r2(N*r))} million.`}}
   if(t===1){const N=pick([20,40,50,80,100,200]),r=pick([1.2,1.25,1.3,1.35]);return{q:`A £${N} million notional at GBP/USD ${r}. Dollar value in $ millions?`,a:N*r,tol:.01,ph:"$ millions",why:`${N} × ${r} = $${fmt(r2(N*r))} million.`}}
   if(t===2){const X=pick([5,10,20,25,40,50,100,250]),y=pick([2,2.5,3,4,4.5,5,6,7.5]);return{q:`$${X} million of bonds pay a ${y}% annual coupon. Coupon cash per year in $ thousands?`,a:X*y*10,ph:"$ thousands",why:`$${X}M × ${y}% = $${fmt(X*y*10)} thousand a year.`}}
   if(t===3){const X=pick([10,20,40,50,100,200]),y=pick([3,4,5,6,7,8]);return{q:`$${X} million of bonds pay a ${y}% coupon semiannually. Cash per payment in $ thousands?`,a:X*y*5,ph:"$ thousands",why:`$${X}M × ${y}% = $${fmt(X*y*10)}k a year, half is $${fmt(X*y*5)}k.`}}
   const M=pick([10,20,25,40,50,100,200,250,500]),bp=pick([2,5,10,12,15,20,25,30]);return{q:`A $${M} million notional. Rates move ${bp} bp. Dollar change in $ thousands?`,a:M*bp/10,ph:"$ thousands",why:`1 bp on $${M}M = $${fmt(M*100)}. × ${bp} = $${fmt(M*bp*100)} = ${fmt(M*bp/10)} thousand.`}}}]});
const MMS={};MM_LEVELS.forEach(L=>L.skills.forEach(s=>{s.level=L.n;MMS[s.id]=s}));
const mmBest=id=>(S.mm||{})[id];
const mmPassed=id=>{const s=MMS[id],b=mmBest(id);return !!s&&b!=null&&b>=(s.sprint?s.pass:8)};
const mmOpen=n=>n===1||MM_LEVELS[n-2].skills.every(s=>mmPassed(s.id));
const MMV={sharp:{id:"sharp",name:"Keep sharp",level:3,virtual:true},facts:{id:"facts",name:"Trouble facts",level:2,virtual:true}};
const mmSkill=id=>MMS[id]||MMV[id];
const MM_SEC={1:[6,3.5],2:[8,5],3:[10,6],4:[12,7],6:[14,9],7:[18,12],8:[15,10]};
function medalFor(s,ok,avgS){if(s.sprint)return ok>=s.pass*1.6?3:ok>=s.pass*1.3?2:ok>=s.pass?1:0;if(ok<8)return 0;const[sv,gd]=MM_SEC[s.level]||[10,6];if(ok===10&&avgS<=gd)return 3;if(ok>=9&&avgS<=sv)return 2;return 1}
const MEDN=["","Bronze","Silver","Gold"];
const fkey=(a,b)=>Math.min(a,b)+"×"+Math.max(a,b);
const FACT_HARD=[[6,7],[7,8],[8,7],[6,8],[7,9],[12,13],[13,14],[14,15],[9,12]].map(([a,b])=>fkey(a,b));
const ftrouble=k=>{const f=(S.mmFacts||{})[k];return f?f.w*3+f.s:0};
function trackFact(f,ok,ms){S.mmFacts=S.mmFacts||{};const k=fkey(f[0],f[1]),e=S.mmFacts[k]||(S.mmFacts[k]={n:0,w:0,s:0});e.n++;if(!ok)e.w++;if(ms>4000)e.s++}
function factQs(){const keys=[];for(let a=2;a<=15;a++)for(let b=a;b<=15;b++)keys.push(fkey(a,b));
  const tot=Object.values(S.mmFacts||{}).reduce((a,f)=>a+(f.n||0),0),little=tot<40,w={};keys.forEach(k=>{w[k]=1+ftrouble(k)*3+(FACT_HARD.includes(k)?(little?10:2):0)});
  const out=[];for(let i=0;i<15;i++){const tw=keys.reduce((a,k)=>a+w[k],0);let r=Math.random()*tw,k=keys[0];for(const c of keys){r-=w[c];if(r<=0){k=c;break}}w[k]*=.15;const[a,b]=k.split("×").map(Number),sw=Math.random()<.5;
    out.push({t:"mm",sid:"facts",fact:[a,b],tn:"Trouble facts",pr:"Say the product out loud, then type it. Use the teens tricks from Level 1 if you stall.",d:2,q:sw?`${b} × ${a}`:`${a} × ${b}`,right:String(a*b),ch:[],why:`${a} × ${b} = ${a*b}.`,sa:{type:"num",ans:[a*b],ph:"Answer"}})}
  return out}
function heatHTML(){let h=`<div class="hm" role="group" aria-label="Times table trouble heatmap, 2 to 15"><span></span>`;for(let c=2;c<=15;c++)h+=`<span class="hl">${c}</span>`;
  for(let r=2;r<=15;r++){h+=`<span class="hl">${r}</span>`;for(let c=2;c<=15;c++){const k=fkey(r,c),f=(S.mmFacts||{})[k],t=ftrouble(k),cl=!f?"h0":t===0?"h1":t<3?"h2":t<6?"h3":"h4";h+=`<span class="${cl}" title="${r} × ${c}: ${f?`${f.w} wrong, ${f.s} slow of ${f.n}`:"not tried yet"}"></span>`}}
  const worst=Object.keys(S.mmFacts||{}).filter(k=>ftrouble(k)>0).sort((a,b)=>ftrouble(b)-ftrouble(a)).slice(0,5);
  return h+`</div><p class="note">${worst.length?"Worst facts: "+worst.map(k=>`${k} (${S.mmFacts[k].w} wrong, ${S.mmFacts[k].s} slow)`).join(", "):"No trouble facts yet. Play the times tables skill and they show up here."} Green is solid, amber is shaky, red is trouble, grey is untried.</p>`}
function spark(a,pass){if(!a||a.length<2)return"";const W=84,H=22,mx=(Math.max(pass,...a)*1.1)||1,x=i=>2+i*(W-4)/(a.length-1),y=v=>H-2-(v/mx)*(H-4);
  return `<svg class="spark" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Last ${a.length} scores: ${a.join(", ")}. Pass line ${pass}."><line x1="0" x2="${W}" y1="${y(pass).toFixed(1)}" y2="${y(pass).toFixed(1)}" stroke="currentColor" stroke-dasharray="3 3" opacity=".55"/><polyline fill="none" stroke="var(--accent)" stroke-width="1.8" points="${a.map((v,i)=>x(i).toFixed(1)+","+y(v).toFixed(1)).join(" ")}"/></svg>`}
function mmExtra(){const ds=dueSkills().length;
  return `<div class="mmx"><div class="btns"><button class="go${ds?"":" alt"}" data-act="sharp"${ds?"":" disabled"}>Keep sharp: ${ds} skill${ds===1?"":"s"} due</button><button class="go alt" data-act="facts">Drill my trouble facts</button></div><details class="ulist"><summary>Times table heatmap</summary>${heatHTML()}</details></div>`}

function mmQ(s){const g=s.gen();return{t:"mm",sid:s.id,fact:g.fact||null,tn:s.name,pr:s.how,d:Math.min(3,Math.ceil(s.level/2)),q:g.q,right:fmt(g.tolr&&Math.abs(g.a)<10?Math.round(g.a*1e4)/1e4:g.mkt||g.tol||g.tolr?r2(g.a):g.a),ch:[],why:g.why||"",sa:{type:g.mkt?"mkt":"num",ans:[g.a],tol:g.tol,tolr:g.tolr,w:g.mkt,ph:g.ph||"Answer"}}}
function mmHTML(){
  const cur=MM_LEVELS.find(L=>mmOpen(L.n)&&!L.skills.every(s=>mmPassed(s.id)))?.n;
  return `<div class="mmlad">
  ${MM_LEVELS.map(L=>{const open=true,done=L.skills.every(s=>mmPassed(s.id)),np=L.skills.filter(s=>mmPassed(s.id)).length;return`<details class="mmlvl${open?"":" off"}"${L.n===cur?" open":""}><summary class="mmh"><b>Level ${L.n} · ${esc(L.name)}</b><span class="note">${done?"✓ Cleared":open?`${np} of ${L.skills.length} passed`:"Clear Level "+(L.n-1)+" first"}</span></summary>
  <ul class="topics">${L.skills.map(s=>{const b=mmBest(s.id),p=mmPassed(s.id),md=(S.mmMed||{})[s.id]||0,tt=(S.mmT||{})[s.id],hs=(S.mmHist||{})[s.id];return`<li><div>${esc(s.name)}${md?`<span class="med m${md}" title="${MEDN[md]} medal">${MEDN[md]}</span>`:""}<div class="note">${s.sprint?`${s.sprint/60}-min sprint · pass ${s.pass}+`:"10 typed · pass 8/10"}${b!=null?` · best ${b}${s.sprint?"":"/10"}`:""}${tt!=null&&!s.sprint?` · best avg ${(+tt).toFixed(1)}s`:""} ${s.sprint&&hs?spark(hs,s.pass):""}</div></div>${open?`<button class="go ${p?"alt ":""}sm" data-mm="${s.id}">${p?"✓ Again":b!=null?"Retry":"Learn & drill"}</button>`:`<span class="lock">Locked</span>`}</li>`}).join("")}</ul></details>`}).join("")}</div>`}
const TITLES=["Intern","Summer Analyst","Analyst I","Analyst II","Analyst III","Associate","Senior Associate","Vice President","Director","Managing Director"];
const lvl=x=>Math.floor(Math.sqrt(x/50))+1, need=l=>50*(l-1)**2;
const title=l=>TITLES[Math.min(l,TITLES.length)-1];

const today=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
const dstr=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const addD=(s,n)=>{const[y,m,d]=s.split("-").map(Number);return dstr(new Date(y,m-1,d+n))};
const dayN=s=>{const[y,m,d]=s.split("-").map(Number);return Math.round(Date.UTC(y,m-1,d)/864e5)};
const daysTo=s=>dayN(s)-dayN(today());
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);

let S={xp:0,topics:{},streak:{n:0,last:""},badges:[],bosses:{},log:[],misses:[],stats:{a:0,c:0,rounds:0}};
let db=null, ref=null, sel=null, R=null, tick=null, revCat="All";
const pts=id=>{const v=S.topics?.[id];return typeof v==="number"?v:(TOP[id]?.seed??0)};
const stars=p=>p>=80?3:p>=50?2:p>=20?1:0;
const starStr=p=>{const s=stars(p);return"<b>"+"★".repeat(s)+"</b>"+"☆".repeat(3-s)};

const allInArea=a=>T.filter(t=>t[1]===a).map(t=>t[0]);
const tierOpenN=a=>Math.max(1,(S.tierOpen||{})[a]||1);
const topicOpen=id=>{const o=TOP[id];return !o||o.tier<=tierOpenN(o.area)};
const inArea=a=>{const n=tierOpenN(a);return T.filter(t=>t[1]===a&&t[4]<=n).map(t=>t[0])};
// Mental math skill score 0-100: 50% accuracy (best score), 25% speed (best average seconds), 25% medal.
// Passing at the 8/10 pass mark lands around 50; a gold medal on every skill reaches 100.
function mmSkillPts(s){const b=mmBest(s.id)||0,md=(S.mmMed||{})[s.id]||0;let acc,sp;
  if(s.sprint){acc=Math.min(1,b/(s.pass*1.6));sp=md/3}
  else{acc=Math.min(1,b/10);const t=(S.mmT||{})[s.id],[sv,gd]=MM_SEC[s.level]||[10,6];sp=t==null?0:t<=gd?1:t<=sv?.7:.4}
  return 100*(.5*acc+.25*sp+.25*md/3)}
const mmAreaPct=()=>{const ss=Object.values(MMS);return ss.reduce((t,s)=>t+mmSkillPts(s),0)/(ss.length||1)};
const avg=a=>{if(a==="Mental math")return mmAreaPct();const ids=inArea(a);return ids.reduce((s,i)=>s+pts(i),0)/(ids.length||1)};
const tiersOf=a=>[...new Set(T.filter(t=>t[1]===a).map(t=>t[4]))].sort((x,y)=>x-y);
const tierAvg=(a,n)=>{const ids=T.filter(t=>t[1]===a&&t[4]===n).map(t=>t[0]);return ids.length?ids.reduce((s,i)=>s+pts(i),0)/ids.length:0};
const tierName=(a,n)=>{const e=Object.entries(LESSONS).find(([k,L])=>L.area===a&&L.tier===n&&!LEGACY.has(k));return e?e[1].name:n===1?"Foundations":"Floor "+n};
const lessonOpen=k=>{const L=LESSONS[k];return !L||!L.tier||L.tier<=tierOpenN(L.area)};
// A tier opens the next one two ways: finish every lesson of the tier, or reach 75% average mastery.
const tierLessons=(a,n)=>Object.entries(LESSONS).filter(([k,L])=>L.area===a&&L.tier===n);
const tierLessonsDone=(a,n)=>{const ls=tierLessons(a,n);return ls.length>0&&ls.every(([k,L])=>lessonDone(k)>=L.units.length)};
const tierCleared=(a,n)=>tierLessonsDone(a,n)||tierAvg(a,n)>=75;
// Plain-English "what unlocks this tier" for tier n (n>=2): the lesson route and the mastery route, with progress.
function unlockHow(a,n){const p=n-1,pn=tierName(a,p),pv=Math.round(tierAvg(a,p)),ls=tierLessons(a,p);
  const lessonPart=ls.length?"finish the lesson"+(ls.length>1?"s ":" ")+ls.map(([k,L])=>`"${esc(L.name)}" (${Math.min(lessonDone(k),L.units.length)}/${L.units.length} units)`).join(", "):"";
  const masteryPart=`reach 75% average on ${esc(pn)} (you're at ${pv}%)`;
  return lessonPart?`To unlock: ${lessonPart}, or ${masteryPart}.`:`To unlock: ${masteryPart}.`}
function checkTiers(loud){const opened=[];S.tierOpen=S.tierOpen&&typeof S.tierOpen==="object"?S.tierOpen:{};
  AREAS.forEach(a=>{const ts=tiersOf(a);let cur=tierOpenN(a);while(ts.includes(cur+1)&&tierCleared(a,cur)){cur++;S.tierOpen[a]=cur;opened.push([a,cur])}});
  opened.forEach(([a,n])=>{S.log=(S.log||[]).concat({at:today(),text:`New floor unlocked: ${a} · ${tierName(a,n)}`,xp:0}).slice(-60)});
  if(opened.length&&loud){confetti();beep("lvl");opened.forEach(([a,n],i)=>setTimeout(()=>toast(`New floor unlocked: ${a} · ${tierName(a,n)}`),i*2600))}
  return opened}
function tierLadder(a){const ts=tiersOf(a);if(ts.length<2)return"";const open=tierOpenN(a);
  return `<div class="tladder" aria-label="Floors in ${esc(a)}">${ts.map(n=>{const isOpen=n<=open,pc=Math.round(tierAvg(a,n)),nm=tierName(a,n);
    const ls=Object.entries(LESSONS).filter(([k,L])=>L.area===a&&L.tier===n);
    const btns=isOpen?ls.map(([k,L])=>{const d=Math.min(lessonDone(k),L.units.length),all=d>=L.units.length;return`<button class="go alt sm" data-lesson="${k}" data-unit="${all?0:d}">${all?"Review":d?"Continue":"Start"} lesson: ${esc(L.name)}</button>`}).join(""):"";
    return `<div class="trow${isOpen?"":" off"}"><div class="th"><b>Tier ${n} · ${esc(nm)}</b><span class="num">${pc}% <span class="note">of the 75% bar</span></span></div><div class="lbar"><i style="width:${Math.min(100,pc/75*100)}%"></i></div><span class="note">${isOpen?"Open":unlockHow(a,n)}</span>${btns}</div>`}).join("")}</div>`}
/* ---- spaced repetition: misses, topics, math skills ---- */
const MISS_IV=[2,5],SRS_IV=[1,2,4,7,15,30],MM_IV=[2,4,7,14,30];
const mDue=m=>m.due||addD(m.at||today(),1);
const missDue=m=>mDue(m)<=today();
const byDue=(a,b)=>mDue(a)<mDue(b)?-1:mDue(a)>mDue(b)?1:0;
function missCorrect(q){const td=today();S.misses=(S.misses||[]).filter(m=>{if(m.q!==q)return true;if(mDue(m)>td)return true;const n=(m.n||0)+1;if(n>=3){S.stats.locked=(S.stats.locked||0)+1;return false}m.n=n;m.vi=(m.vi||0)+1;m.due=addD(td,MISS_IV[n-1]);return true})}
function srsEnter(t){if(!TOP[t])return;S.srs=S.srs||{};if(!S.srs[t])S.srs[t]={b:0,due:addD(today(),1)}}
function srsAnswer(t,ok){if(!TOP[t])return;S.srs=S.srs||{};const e=S.srs[t];if(!e){S.srs[t]={b:0,due:addD(today(),1)};return}
  if(!ok){e.b=0;e.due=addD(today(),1);return}
  if(e.due<=today()){e.b=Math.min((e.b||0)+1,SRS_IV.length-1);e.due=addD(today(),SRS_IV[e.b])}}
const dueTopics=()=>Object.entries(S.srs||{}).filter(([t,e])=>TOP[t]&&e.due<=today()&&topicOpen(t)&&unlocked(t)).sort((a,b)=>a[1].due<b[1].due?-1:1).map(x=>x[0]);
const fading=id=>{const e=(S.srs||{})[id];return !!e&&daysTo(e.due)<=-2};
const dueSkills=()=>Object.entries(S.mmSrs||{}).filter(([id,e])=>MMS[id]&&!MMS[id].sprint&&mmPassed(id)&&e.due<=today()).map(x=>x[0]);
function migrate(){let ch=false;
  ["tierOpen","srs","mmSrs","mmMed","mmT","mmFacts","mmHist","siege"].forEach(k=>{if(!S[k]||typeof S[k]!=="object"){S[k]={};ch=true}});
  {const sg=S.siege;[["coins",0],["best",0],["runs",0],["clears",0]].forEach(([k,v])=>{if(typeof sg[k]!=="number"){sg[k]=v;ch=true}});["own","eq"].forEach(k=>{if(!Array.isArray(sg[k])){sg[k]=[];ch=true}});if(!sg.ghosts||typeof sg.ghosts!=="object"||Array.isArray(sg.ghosts)){sg.ghosts={};ch=true}}
  if(!S.stats||typeof S.stats!=="object"){S.stats={a:0,c:0,rounds:0};ch=true}
  if(!Array.isArray(S.bosses&&0)&&(!S.bosses||typeof S.bosses!=="object")){S.bosses={};ch=true}
  if(!Array.isArray(S.misses)){S.misses=[];ch=true}
  S.misses.forEach(m=>{if(typeof m.n!=="number"){m.n=0;ch=true}if(!m.due){m.due=addD(m.at||today(),1);ch=true}});
  if(S.misses.length>150){S.misses=S.misses.slice(-150);ch=true}
  (S.learned||[]).forEach(t=>{if(TOP[t]&&!S.srs[t]){S.srs[t]={b:0,due:addD(today(),1)};ch=true}});
  // Markets & Trading was renamed Sales & Trading: carry the saved floor and boss over
  [S.tierOpen,S.bosses].forEach(o=>{if(o&&"Markets & Trading" in o){if(!(("Sales & Trading") in o))o["Sales & Trading"]=o["Markets & Trading"];delete o["Markets & Trading"];ch=true}});
  // How Finance Works was renamed Careers: carry the saved floor, boss and lesson progress over
  [S.tierOpen,S.bosses].forEach(o=>{if(o&&"How Finance Works" in o){if(!("Careers" in o))o["Careers"]=o["How Finance Works"];delete o["How Finance Works"];ch=true}});
  if(S.lessons&&"t1_howfinanceworks" in S.lessons){if(!("t1_careers" in S.lessons))S.lessons.t1_careers=S.lessons.t1_howfinanceworks;delete S.lessons.t1_howfinanceworks;ch=true}
  // Story & Fit was removed: drop its saved progress so it can't linger in totals or review
  {const gone=t=>/^(s_|s2_)/.test(t),bad=m=>gone(m.t||"");
   if(S.misses.some(bad)){S.misses=S.misses.filter(m=>!bad(m));ch=true}
   [S.topics,S.srs].forEach(o=>o&&Object.keys(o).forEach(k=>{if(gone(k)){delete o[k];ch=true}}));
   if(Array.isArray(S.learned)&&S.learned.some(gone)){S.learned=S.learned.filter(t=>!gone(t));ch=true}
   [[S.lessons,"s2"],[S.tierOpen,"Story & Fit"],[S.bosses,"Story & Fit"]].forEach(([o,k])=>{if(o&&k in o){delete o[k];ch=true}})}
  Object.keys(S.mm||{}).forEach(id=>{if(MMS[id]&&!MMS[id].sprint&&mmPassed(id)&&!S.mmSrs[id]){S.mmSrs[id]={b:0,due:addD(today(),2)};ch=true}});
  return ch}

let last="floor",AC=null,muted=false,dark=false;try{muted=localStorage.getItem("tt-mute")==="1"}catch(e){};
const QUESTS=[["a","Answer 10 questions",10],["c","Hit a 5× combo",5],["l","Score 10+ in Lightning",10]];
const ME=`<svg class="me" viewBox="0 0 22 30" aria-label="You are here"><circle cx="11" cy="7" r="5" fill="#ffd9b8"/><path d="M6 6a5 5 0 0 1 10 0" fill="none" stroke="#12131a" stroke-width="2"/><rect x="4" y="5" width="2.5" height="4" rx="1" fill="#17a673"/><path d="M4 30v-9a7 7 0 0 1 14 0v9z" fill="#12131a"/><path d="M11 14l-1.5 2 1.5 8 1.5-8z" fill="#17a673"/></svg>`;
const mk=q=>({t:q[0],d:q[1],q:q[2],right:q[3][0],ch:shuffle(q[3]),why:q[4],sa:q[5]||SA[q[2]]||null});
function ensureQuest(){if(!S.quest||S.quest.d!==today())S.quest={d:today(),a:0,c:0,l:0,done:[]}}
function toast(t){const el=$("toast");el.textContent=t;el.classList.add("show");clearTimeout(toast.h);toast.h=setTimeout(()=>el.classList.remove("show"),2400)}
function beep(kind){if(muted)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const seq={ok:[[660,.07],[990,.1]],no:[[200,.18]],lvl:[[523,.1],[659,.1],[784,.1],[1047,.25]],quest:[[784,.08],[1175,.14]]}[kind]||[];let t=AC.currentTime;seq.forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=kind==="no"?"sawtooth":"triangle";o.frequency.value=f;g.gain.setValueAtTime(.1,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d);t+=d*.9})}catch(e){}}
function confetti(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const box=document.createElement("div");box.className="confetti";const cs=["#17a673","#ffffff","#3ddc97","#ff6b78","#7fd1c0"];for(let i=0;i<80;i++){const p=document.createElement("i");p.style.left=Math.random()*100+"%";p.style.background=cs[i%cs.length];p.style.animationDelay=Math.random()*.5+"s";p.style.animationDuration=1.6+Math.random()+"s";box.appendChild(p)}document.body.appendChild(box);setTimeout(()=>box.remove(),3200)}
function checkQuests(){ensureQuest();QUESTS.forEach(([k,label,goal])=>{if(!S.quest.done.includes(k)&&(S.quest[k]||0)>=goal){S.quest.done.push(k);S.xp=(S.xp||0)+40;if(R)R.qx=(R.qx||0)+40;beep("quest");toast("Quest complete: "+label+" · +40 XP")}})}
function sky(){const W=1200,H=420;let s="",x=-10,i=0;while(x<W){const w=46+((i*37)%64),h=70+((i*53)%230);s+=`<rect x="${x}" y="${H-h}" width="${w}" height="${h}" fill="currentColor" opacity="${(.35+((i*17)%30)/100).toFixed(2)}"/>`;for(let wy=H-h+12;wy<H-10;wy+=18)for(let wx=x+8;wx<x+w-8;wx+=12)if(((wx*7+wy*3+i)%6)===0)s+=`<rect class="tw" x="${wx}" y="${wy}" width="5" height="7" fill="#17a673" style="animation-delay:${((wx+wy)%40)/10}s"/>`;x+=w+5;i++}
  $("sky").innerHTML=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" width="100%" height="100%" aria-hidden="true"><circle cx="1050" cy="80" r="34" fill="#fff" opacity=".9"/><circle cx="1036" cy="70" r="34" fill="currentColor" opacity=".35"/>${s}</svg>`}

/* ---- Siege: a roguelite Superday built on the normal round engine ---- */
const ENEMIES=[["Analyst",30],["Associate",40],["VP",50],["MD",65],["Head of Desk",80]];
const PERKS=[["life","+1 life","Take one more wrong answer."],["skip","Skip token","Skip one question, no penalty."],["fifty","50/50","Removes two wrong answers once."],["shield","Combo shield","Your next wrong answer keeps your combo."],["dbl","Double damage","Questions from your strongest area hit twice as hard."],["coin","Coin bonus","+50% coins from this run."]];
const COSM=[["gold","Gold roof",40],["beacon","Neon beacon",60],["trim","Red trim",80],["glow","Window glow",110],["heli","Helipad ring",150]];
const applyCosm=()=>COSM.forEach(([id])=>document.body.classList.toggle("tw-"+id,!!S.siege?.eq?.includes(id)));
let QROW=null;
function siegePool(){const out=[];Q.forEach(q=>{if(topicOpen(q[0])&&unlocked(q[0])&&!needsPrimer(q[0])&&taught(q[2]))out.push(q)});return out}
function siegeGhosts(n){const cur=S.siege.runs;if(!QROW)QROW=new Map(Q.map(q=>[q[2],q]));
  return shuffle(Object.keys(S.siege.ghosts).filter(k=>{const g=S.siege.ghosts[k],r=QROW.get(k);return r&&g.r<cur&&unlocked(r[0])&&taught(k)})).slice(0,n).map(k=>QROW.get(k))}
function siegePush(){const g=R.siege;let row=g.gq.shift();
  if(!row){let pool=siegePool().filter(q=>!g.seen.has(q[2]));if(!pool.length){g.seen.clear();pool=siegePool()}
    const w=pool.map(q=>110-pts(q[0]));const tot=w.reduce((a,b)=>a+b,0);let r=Math.random()*tot,k=0;while(k<pool.length-1&&r>w[k]){r-=w[k];k++}row=pool[k]}
  g.seen.add(row[2]);R.qs.push(mk(row));R.i=R.qs.length-1}
function siegeStart(){
  ensureQuest();clearInterval(tick);migrate();
  if(siegePool().length<15){toast("Learn a few more topics first, then come back.");return}
  S.siege.runs++;
  R={mode:"siege",area:"SIEGE",qs:[],i:0,ok:0,combo:0,best:0,xp:0,qx:0,res:[],times:[],sk:{},delta:{},life:false,L0:lvl(S.xp||0),t0:Date.now(),
    siege:{e:0,hp:ENEMIES[0][1],hist:[ENEMIES[0][1]],pnl:0,lives:3,skip:0,shield:false,dbl:"",coin:false,lc:0,kills:0,right:0,seen:new Set(),gq:siegeGhosts(2)}};
  last="siege";document.body.classList.add("playing","sg-run","tt-run");siegeTape();scrollTo({top:0});siegePush();show()}
const SGTK=["ANLST","ASSOC","VP","MD","HEAD"];
function siegeTape(){const box=document.getElementById("sgtape")||(()=>{const d=document.createElement("div");d.id="sgtape";d.className="sgtape";document.querySelector("#quiz .wrap").prepend(d);return d})();
  const one=SGTK.map(k=>{const v=(20+Math.random()*80).toFixed(2),u=Math.random()>.45;return `<span class="${u?"up":"dn"}">${k} ${v} ${u?"▲":"▼"}${(Math.random()*3).toFixed(1)}%</span>`}).join("");box.innerHTML=`<div>${one}${one}${one}</div>`}
function siegeSpark(h,mx){const n=Math.max(h.length,2),pts=h.map((v,i)=>`${(i/(n-1))*100},${22-(Math.max(0,v)/mx)*20}`).join(" ");return `<svg class="sgsp" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`}
function siegeBar(){const g=R.siege,[nm,mx]=ENEMIES[g.e],hp=Math.max(0,g.hp),ch=((hp-mx)/mx*100).toFixed(1);
  return `<div class="sgbar"><div class="sgtk"><b>${SGTK[g.e]}.INT</b><span>${nm}</span></div><div class="sgpx" id="sgpx">${hp.toFixed(2)}</div><div class="sgchg">${hp<mx?"▼ "+ch+"%":"— 0.0%"}</div>${siegeSpark(g.hist,mx)}<div class="sgrow"><span class="sgl" aria-label="${g.lives} lives">LIVES ${"●".repeat(Math.max(0,g.lives))}${"○".repeat(Math.max(0,3-g.lives))}</span><span class="sgp">P&amp;L ${g.pnl?"+$"+g.pnl.toLocaleString("en-US"):"$0"}</span>${g.skip?`<button class="life" id="sgskip">SKIP ×${g.skip}</button>`:""}</div></div>`}
const comboHTML=n=>n<2?"":`<span class="cmb" aria-hidden="true">${[1,2,3,4,5].map(i=>`<i class="${i<=n?"on":""}"></i>`).join("")}</span>${n}× COMBO`;
function siegeFx(c){const q=$("quiz");q.classList.remove("sg-hit","sg-miss");void q.offsetWidth;q.classList.add(c)}
function siegeHit(ok,ms,q){const g=R.siege,gh=S.siege.ghosts;
  if(ok){let d=10+5*(q.d-1)+Math.min(10,2*R.combo)+(ms<8000?5:0);if(g.dbl&&TOP[q.t]?.area===g.dbl)d*=2;g.hp-=d;g.hist.push(g.hp);g.pnl+=d*100;g.right++;g.lc=R.combo;pop("-"+d+" HP");siegeFx("sg-hit");
    if(gh[q.q]&&++gh[q.q].n>=2)delete gh[q.q]}
  else{siegeFx("sg-miss");g.lives--;if(g.shield){g.shield=false;R.combo=g.lc}else g.lc=0;gh[q.q]={t:q.t,n:0,r:S.siege.runs}}
  $("pips").innerHTML=siegeBar();$("combo").innerHTML=comboHTML(R.combo)}
function siegeSkip(){const g=R?.siege;if(!g||R.locked||!g.skip)return;g.skip--;siegePush();show()}
function siegeNext(){const g=R.siege;
  if(g.lives<=0)return finish();
  if(g.hp>0){siegePush();return show()}
  g.kills++;if(g.e>=4)return finish();
  const have=p=>p==="dbl"?g.dbl:p==="shield"?g.shield:p==="coin"?g.coin:false;
  const opts=shuffle(PERKS.filter(p=>!have(p[0]))).slice(0,3);
  R.locked=true;R.primer=true;clearInterval(tick);
  $("pips").innerHTML=siegeBar();
  $("qcard").innerHTML=`<div class="res"><div class="tp">${SGTK[g.e]}.INT CLOSED · +5 COINS</div><h3>ORDER TICKET: pick one perk</h3><div class="sgperks">${opts.map(p=>`<button class="tmo" data-perk="${p[0]}"><b>${p[1]}</b><br><span class="note">${p[0]==="dbl"?"Double damage on questions from "+siegeStrong()+".":p[2]}</span></button>`).join("")}</div></div>`}
function siegeStrong(){const by={};siegePool().forEach(q=>{const a=TOP[q[0]]?.area;if(a){(by[a]=by[a]||new Set()).add(q[0])}});
  return Object.keys(by).sort((a,b)=>avgPts([...by[b]])-avgPts([...by[a]]))[0]||""}
const avgPts=ids=>ids.reduce((s,i)=>s+pts(i),0)/(ids.length||1);
function siegePerk(id){const g=R.siege;
  if(id==="life")g.lives++;else if(id==="skip")g.skip++;else if(id==="fifty")R.life=true;else if(id==="shield")g.shield=true;else if(id==="dbl")g.dbl=siegeStrong();else if(id==="coin")g.coin=true;
  g.e++;g.hp=ENEMIES[g.e][1];g.gq=siegeGhosts(2);R.primer=false;siegePush();show()}
function siegeEnd(){const g=R.siege,clear=g.kills>=5,s=S.siege;
  let coins=g.kills*5+g.right+(clear?20:0);if(g.coin)coins=Math.floor(coins*1.5);
  const gain=Math.round(R.xp/2)+(clear?50:0);
  s.coins+=coins;s.best=Math.max(s.best,g.kills);if(clear)s.clears++;
  S.xp=(S.xp||0)+gain;S.stats.rounds=(S.stats.rounds||0)+1;ensureQuest();checkQuests();checkTiers(true);
  S.log=(S.log||[]).concat({at:today(),text:`Siege: ${g.kills} of 5 beaten${clear?" (cleared)":""}`,xp:gain}).slice(-60);save();
  const ng=Object.keys(s.ghosts).length;
  $("pips").innerHTML="";$("combo").textContent="";
  $("qcard").innerHTML=`<div class="res"><div class="tp">MARKET CLOSE</div><div class="big">${g.kills}/5</div><p class="sgpnl">P&amp;L ${g.pnl?"+$"+g.pnl.toLocaleString("en-US"):"$0"}</p><p><b>${clear?"Superday cleared. You got the offer.":g.kills?"You made it past "+ENEMIES[g.kills-1][0]+".":"Cut in the first round."}</b></p><p class="xpline"><b class="num">+${gain} XP</b> · <b class="num">+${coins} coins</b> (${s.coins} total)</p><p class="note">${ng?ng+" missed question"+(ng>1?"s":"")+" will haunt your next run. Answer each right twice to clear it.":"No ghosts. Clean run."}</p><div class="btns" style="justify-content:center"><button class="go" id="again">New run</button><button class="go alt" id="home2">Back to tower</button></div></div>`;
  R=null}
function siegeUi(a){const s=S.siege;
  if(a==="start")return start("siege");
  const [k,id]=a.split(":"),c=COSM.find(x=>x[0]===id);if(!c)return;
  if(k==="buy"&&!s.own.includes(id)&&s.coins>=c[2]){s.coins-=c[2];s.own.push(id);s.eq.push(id)}
  else if(k==="eq"&&s.own.includes(id))s.eq=s.eq.includes(id)?s.eq.filter(x=>x!==id):[...s.eq,id];
  applyCosm();save();renderSiege()}
function renderSiege(){const root=$("sgRoot");if(!root)return;const s=S.siege,ng=Object.keys(s.ghosts).length;
  root.innerHTML=`<div class="card sgc"><h2>&gt; SUPERDAY_RUN<i class="sgcur"></i></h2><p>Beat 5 interviewers: Analyst, Associate, VP, MD, Head of Desk. Right answers hurt them, wrong answers cost a life. You have 3 lives. Pick a perk between fights.</p><p class="note"><b>${s.coins}</b> coins · best ${s.best} of 5 · ${s.clears} cleared · ${ng} ghost${ng===1?"":"s"} waiting</p><button class="go" data-sg="start">Start a run</button></div>
  <div class="card sgc"><h2>&gt; TOWER_UPGRADES</h2><p class="note">Cosmetic only. See them on the Practice tab.</p><div class="sgshop">${COSM.map(([id,nm,cost])=>{const own=s.own.includes(id),on=s.eq.includes(id);return `<div class="sgitem"><b>${nm}</b>${own?`<button class="go sm ${on?"":"alt"}" data-sg="eq:${id}">${on?"On":"Off"}</button>`:`<button class="go sm" data-sg="buy:${id}" ${s.coins<cost?"disabled":""}>${cost} coins</button>`}</div>`}).join("")}</div></div>`}
/* ---- Office walk: move through a floor's rooms, one topic per room ---- */
// Practice uses bank questions, not the lesson-quiz copies, so it never repeats the lesson itself (unless a topic has too few others)
const walkRows=id=>{const all=Q.filter(q=>q[0]===id&&taught(q[2])),own=all.filter(q=>!TAUGHT.has(q[2])&&!LQS.has(q[2]));return own.length>=3?own:all};
// Personal practice: topics you have learned, due and weakest first, up to 6 rooms
function practiceFor(){const due=new Set(dueTopics());
  return T.map(t=>t[0]).filter(id=>id!=="mm"&&id!=="fi_bps"&&topicOpen(id)&&unlocked(id)&&!needsPrimer(id)&&walkRows(id).length)
    .sort((a,b)=>(due.has(b)-due.has(a))||pts(a)-pts(b)).slice(0,6)}
function lessonPractice(){const ts=LS?.pt||[];LS=null;startWalk(ts,"Practice · lesson topics","mix")}
// A floor's walk = the topics you already know there, weakest first (max 6)
const walkRooms=()=>{const c=inArea(sel).filter(id=>topicOpen(id)&&walkRows(id).length);return[...c.filter(i=>pts(i)<80),...c.filter(i=>pts(i)>=80)]};
function startWalk(rooms=walkRooms(),label="Practice · "+sel,mode="walk"){
  ensureQuest();clearInterval(tick);migrate();
  if(!rooms.length){toast("No rooms open on this floor yet.");return}
  const all=rooms;rooms=all.slice(0,6);const av=avgPts(rooms);
  R={mode:"walk",area:label,qs:[],i:0,ok:0,combo:0,best:0,xp:0,qx:0,res:[],times:[],sk:{},delta:{},life:true,L0:lvl(S.xp||0),t0:Date.now(),walk:{area:mode==="walk"?sel:TOP[rooms[0]]?.area,rooms,more:all.slice(6),lv:av<35?1:av<65?2:3,streak:0,r:0,tries:0,st:rooms.map(()=>0),seen:new Set()}};
  last=mode;document.body.classList.add("playing","tt-run");$("wkscene")?.remove();scrollTo({top:0});walkPush();show();walkDraw(false)}
function walkPush(){const g=R.walk,id=g.rooms[g.r],rows=walkRows(id);let c=rows.filter(q=>!g.seen.has(q[2]));if(!c.length)c=rows;const dm=Math.min(...c.map(x=>Math.abs(x[1]-g.lv))),row=pick(c.filter(x=>Math.abs(x[1]-g.lv)===dm));g.seen.add(row[2]);const x=mk(row);x.primed=true;R.qs.push(x);R.i=R.qs.length-1}
function walkHit(ok){const g=R.walk;g.tries++;if(ok){if(++g.streak>=2&&g.lv<3){g.lv++;g.streak=0}}else{g.streak=0;if(g.lv>1)g.lv--}if(ok)g.st[g.r]=1;else if(g.tries>=3)g.st[g.r]=2;$("pips").innerHTML=walkScene();walkDraw(false)}
function walkNext(){const g=R.walk;if(g.moving)return;
  if(!g.st[g.r]){walkPush();return show()}
  g.r++;g.tries=0;
  if(g.r>=g.rooms.length){if(g.more.length&&R.ok/R.res.length>=.7){const add=g.more.splice(0,3);g.rooms.push(...add);g.st.push(...add.map(()=>0));$("wkscene")?.remove();g.r--;walkDraw(false);g.r++;void $("wktrack").offsetWidth;toast("Going well. More rooms ahead.")}else{g.r=g.rooms.length-1;return finish()}}
  g.moving=true;R.locked=true;R.primer=true;$("pips").innerHTML=walkScene();walkDraw(true);
  setTimeout(()=>{if(R&&R.walk===g){g.moving=false;R.primer=false;walkPush();show()}},900)}
// One world per floor. Same walk engine, different place, words and movement.
const WK_TH={
 "Careers":{c:"office",n:"ROOM",ask:"Answer right to open the door.",bad:"Wrong. Try another one in this room.",ok:"Door open. Press next to walk on.",wave:"The receptionist waves you through. Review this room later.",mv:"Walking to the next room…"},
 "Sales & Trading":{c:"floor",n:"DESK",ask:"Call it right to fill the order.",bad:"Missed. Another order from this desk.",ok:"Order filled. Press next for the next desk.",wave:"The desk head covers you. Review this desk later.",mv:"Heading to the next desk…"},
 "Fixed Income":{c:"curve",n:"POINT",rise:14,ask:"Answer right to climb the curve.",bad:"Slipped. Another one at this point.",ok:"Higher yield. Press next to climb.",wave:"You slid up anyway. Review this point later.",mv:"Climbing the yield curve…"},
 "Macro & Fed":{c:"fed",n:"HALL",ask:"Answer right to pass the checkpoint.",bad:"Not quite. The chair asks again.",ok:"Cleared. Press next to enter the next hall.",wave:"The chair moves on. Review this one later.",mv:"Crossing the marble hall…"},
 "Valuation":{c:"stones",n:"STONE",ask:"Answer right to reach the next stone.",bad:"You wobble. Another one on this stone.",ok:"Solid footing. Press next to hop on.",wave:"A current carries you across. Review this stone later.",mv:"Hopping…"},
 "Accounting":{c:"vault",n:"VAULT",ask:"Balance the books to open the vault.",bad:"Doesn't balance. Try another entry.",ok:"Books balance. Press next for the next vault.",wave:"The auditor lets it slide. Review this vault later.",mv:"Down the archive hall…"},
 "Asset Management":{c:"garden",n:"PLOT",ask:"Answer right and the position grows.",bad:"It wilts. Try another one on this plot.",ok:"In bloom. Press next for the next plot.",wave:"Left to grow slowly. Review this plot later.",mv:"Walking the rows…"},
 "Wealth Management":{c:"lounge",n:"SUITE",ask:"Answer right to win the client over.",bad:"The client frowns. Try another one.",ok:"Client impressed. Press next for the next suite.",wave:"The partner steps in. Review this suite later.",mv:"Crossing the manor…"},
 "Brain teasers":{c:"dungeon",n:"CELL",ask:"Solve it to unlock the door.",bad:"The lock holds. Try another riddle.",ok:"Unlocked. Press next to go deeper.",wave:"The guard lets you pass. Review this cell later.",mv:"Deeper into the dungeon…"}
};
const wkTheme=a=>WK_TH[a]||WK_TH["Careers"];
const WKC=190,wkShort=s=>s.length>22?s.slice(0,21)+"…":s;
function walkDraw(walking){const g=R.walk,th=wkTheme(g.area);let el=$("wkscene");
  if(!el){el=document.createElement("div");el.id="wkscene";el.className="wkscene th-"+th.c;$("qcard").before(el);
    el.innerHTML=`<div class="wktrack" id="wktrack" style="width:${g.rooms.length*WKC}px">${g.rooms.map((id,i)=>`<div class="wkroom k${i%5}" style="left:${i*WKC}px;top:${-(th.rise||0)*i}px"><div class="wksign">${i+1} · ${esc(wkShort(TOP[id].name))}</div><b class="wkwin"></b><b class="pr"></b><b class="pr2"></b><div class="wkdoor" id="wkd${i}"></div></div>`).join("")}</div><div class="wkme" id="wkme"><i class="h"></i><i class="b"></i><i class="l1"></i><i class="l2"></i></div>`}
  const x=el.clientWidth/2-(g.r+.5)*WKC;$("wktrack").style.transform=`translate(${x}px,${(th.rise||0)*g.r}px)`;
  g.rooms.forEach((_,i)=>{const d=$("wkd"+i);if(d){d.classList.toggle("o",g.st[i]===1);d.classList.toggle("w",g.st[i]===2)}});
  const me=$("wkme");me.classList.toggle("walking",!!walking);if(walking)setTimeout(()=>me.classList.remove("walking"),880)}
function walkScene(){const g=R.walk,n=g.rooms.length,th=wkTheme(g.area);
  return `<div class="wk"><div class="wkt">${th.n} ${g.r+1} OF ${n} · ${esc(TOP[g.rooms[g.r]].name)}</div><div class="wkh">${g.moving?th.mv:g.tries&&!g.st[g.r]?th.bad:g.st[g.r]===1?th.ok:g.st[g.r]===2?th.wave:th.ask}</div></div>`}
addEventListener("resize",()=>{if(R?.walk&&$("wkscene"))walkDraw(false)});
/* ---- pages ---- */
const PAGES=["home","tower","lessons","math","review","siege","profile"];let page="home";
function go(p,push){if(p==="badges")p="profile";if(!PAGES.includes(p))p="home";page=p;
  document.querySelectorAll(".page").forEach(s=>s.hidden=s.dataset.page!==p);
  document.querySelectorAll(".tab").forEach(t=>t.setAttribute("aria-current",t.dataset.go===p?"page":"false"));
  if(push&&location.hash!=="#"+p){try{history.pushState(null,"","#"+p)}catch(e){}}
  if(p==="siege")renderSiege();scrollTo({top:0})}
addEventListener("popstate",()=>{if(!R&&!LS)go(location.hash.slice(1))});
// Every lesson unit quiz question also becomes a practice question, once that unit is done
const TAUGHT=new Map();
{const have=new Set(Q.map(q=>q[2]));Object.entries(LESSONS).forEach(([k,L])=>L.units.forEach((u,ui)=>{if(!u.topics.length)return;u.qs.forEach(qq=>{if(!have.has(qq[0])){have.add(qq[0]);TAUGHT.set(qq[0],{k,u:ui});Q.push([u.topics[0],2,qq[0],qq[1],qq[2]])}})}))}
const QTEXT=new Set(Q.map(q=>q[2])),QT=new Map(Q.map(q=>[q[2],q[0]]));
// Lesson quiz questions you miss join the miss list and come back in Daily desk and Review
const LFB={dcf:"v_dcf",three:"a_3s",bonds:"fi_bond"},LQ=new Map();
Object.entries(LESSONS).forEach(([k,L])=>L.units.forEach((u,ui)=>u.qs.forEach(qq=>{if(!QTEXT.has(qq[0]))LQ.set(qq[0],{k,u:ui,qq,t:u.topics[0]||LFB[k]||"fi_bond",tn:L.name+" lesson: "+u.title})})));
const lqQ=text=>{const o=LQ.get(text),x=mk([o.t,2,o.qq[0],o.qq[1],o.qq[2]]);x.sa=null;x.tn=o.tn;return x};
const isLQ=m=>!QTEXT.has(m.q)&&LQ.has(m.q);
const QMAP=new Map(Q.map(q=>[q[2],q]));
function missPlayable(m){return(QMAP.has(m.q)&&(unlocked(m.t)||m.ls))||isLQ(m)||!!(m.x&&(m.x.sa||(m.x.ch||[]).length))}
// A due miss comes back in a reworded form when we have one (VARIANTS), cycling through them; m.vi counts repeats.
function variantQ(m){const vs=VARIANTS[m.q];if(!vs||!vs.length)return null;const v=vs[(m.vi||0)%vs.length],o=QMAP.get(m.q);return{t:m.t,d:o?o[1]:1,q:v[0],right:v[1][0],ch:shuffle(v[1]),why:v[2],sa:v[3]||null,orig:m.q}}
function missToQ(m){const q=QMAP.get(m.q);if(q)return variantQ(m)||mk(q);if(LQ.has(m.q))return lqQ(m.q);if(m.x&&(m.x.sa||(m.x.ch||[]).length))return{t:m.t,d:m.x.d||1,q:m.q,right:m.a,ch:shuffle(m.x.ch||[]),why:m.x.why,sa:m.x.sa,tn:m.x.tn};return null}
function reviewSets(){const ms=S.misses||[],P=ms.filter(missPlayable);return{ready:P.filter(missDue),wait:P.filter(m=>!missDue(m)),all:ms}}
function startReview(){if(!revToday().length){toast("Nothing due yet. Misses come back on a spaced schedule.");return}start("review")}
const REV_CAP=15;
// One review number everywhere: most overdue first, capped so the pile never looks huge
const revToday=()=>reviewSets().ready.slice().sort(byDue).slice(0,REV_CAP);
// Suggest lessons in the order that matches the recruiting priorities: S&T areas first, then the rest.
const LESSON_PRIORITY=["Fixed Income","Macro & Fed","Sales & Trading","Brain teasers","Careers","Asset Management","Wealth Management","Valuation","Accounting"];
function nextLesson(area){const pr=a=>{const i=LESSON_PRIORITY.indexOf(a);return i<0?99:i};const ls=Object.entries(LESSONS).filter(([k,L])=>lessonOpen(k)&&(!area||L.area===area)).sort((x,y)=>pr(x[1].area)-pr(y[1].area)||x[1].tier-y[1].tier);return ls.find(([k,L])=>{const d=lessonDone(k);return d>0&&d<L.units.length})||ls.find(([k,L])=>lessonDone(k)<L.units.length)}
function startHere(){if(revToday().length){start("review");return}if(dueTopics().length){start("quick");return}const lk=nextLesson();if(lk){startLesson(lk[0],lessonDone(lk[0]));return}start("quick")}
function hereWhy(){if(revToday().length)return"a review round";if(dueTopics().length)return"your Daily desk (topics are due)";const lk=nextLesson();return lk?`the ${LESSONS[lk[0]].name} lesson`:"your Daily desk"}

function upNext(){const it=[];
  const rm=revToday().length;
  if(rm)it.push({tag:"Review",t:`${rm} review${rm>1?"s":""} due today`,s:"Recall them on schedule. That's what makes it stick.",b:`<button class="go sm" data-act="review">Review round</button>`});
  else if(dueTopics().length)it.push({tag:"Daily desk",t:"Topics ready for a quick recall",s:"A short mixed round from what you have learned.",b:`<button class="go sm" data-act="desk">Daily desk</button>`});
  const lk=nextLesson();
  if(lk){const[k,L]=lk,d=lessonDone(k);it.push({tag:"Lesson",t:`${L.name} lesson, unit ${d+1} of ${L.units.length}`,s:L.units[d].title,b:`<button class="go sm" data-lesson="${k}" data-unit="${d}">${d?"Continue":"Start"}</button>`})}
  else it.push({tag:"Lessons",t:"Every open lesson finished",s:"Master more topics to open the next floor.",b:`<button class="go alt sm" data-go="lessons">Open lessons</button>`});
  const sd=dueSkills().length;
  if(sd)it.push({tag:"Mental math",t:`Keep sharp: ${sd} skill${sd>1?"s":""} due`,s:"10 mixed questions from skills you passed.",b:`<button class="go sm" data-act="sharp">Keep sharp</button>`});
  const lv=MM_LEVELS.filter(x=>mmOpen(x.n)).pop(),sk=lv.skills.find(s=>!mmPassed(s.id))||lv.skills[0];
  it.push({tag:"Mental math",t:`Level ${lv.n} · ${sk.name}`,s:lv.skills.every(s=>mmPassed(s.id))?"Every level cleared. Keep it sharp.":"The next skill to pass on your ladder.",b:`<button class="go sm" data-mm="${sk.id}">${mmBest(sk.id)!=null?"Retry":"Learn & drill"}</button>`});
  const playable=a=>{const ids=inArea(a);return Q.filter(q=>ids.includes(q[0])&&unlocked(q[0])&&taught(q[2])).length+(ids.some(i=>GEN[i])?99:0)};
  const wf=AREAS.filter(a=>a!=="Mental math"&&playable(a)>=5).sort((a,b)=>avg(a)-avg(b))[0];
  if(wf)it.push({tag:"Weakest floor",t:`${wf} · ${Math.round(avg(wf))}%`,s:"8 questions, weakest topics first.",b:`<button class="go sm" data-floor="${esc(wf)}">Play floor</button>`});
  return it.slice(0,4)}
/* ---- badges: id, name, how to earn, group, progress → [current, goal] (null = earned by an in-round event) ---- */
const _st=()=>S.stats||{},_lit=()=>T.filter(t=>stars(pts(t[0]))===3).length,_units=()=>Object.keys(LESSONS).reduce((a,k)=>a+Math.min(lessonDone(k),LESSONS[k].units.length),0);
const _lessonP=k=>()=>[Math.min(lessonDone(k),LESSONS[k].units.length),LESSONS[k].units.length];
const _mmClear=n=>()=>[MM_LEVELS[n-1].skills.filter(s=>mmPassed(s.id)).length,MM_LEVELS[n-1].skills.length];
const _lvl=n=>()=>[Math.min(S.xp||0,need(n)),need(n)];
const BADGE_DEFS=[
 {id:"first",n:"First trade",d:"Finish a round",g:"Getting started",p:()=>[Math.min(_st().rounds||0,1),1]},
 {id:"unit1",n:"First lesson",d:"Finish any lesson unit",g:"Getting started",p:()=>[Math.min(_units(),1),1]},
 {id:"mentor1",n:"Asked the desk",d:"Ask the mentor to explain something",g:"Getting started",p:()=>[Math.min(_st().tut||0,1),1]},
 {id:"honest",n:"Honest trader",d:"Say \"I don't know\" 10 times instead of guessing",g:"Getting started",p:()=>[Math.min(_st().idk||0,10),10]},
 {id:"days3",n:"3-day streak",d:"Play 3 days running",g:"Streaks",p:()=>[Math.min(S.streak?.n||0,3),3]},
 {id:"days7",n:"Week on desk",d:"Play 7 days running",g:"Streaks",p:()=>[Math.min(S.streak?.n||0,7),7]},
 {id:"days14",n:"Fortnight",d:"Play 14 days running",g:"Streaks",p:()=>[Math.min(S.streak?.n||0,14),14]},
 {id:"days30",n:"Month on desk",d:"Play 30 days running",g:"Streaks",p:()=>[Math.min(S.streak?.n||0,30),30]},
 {id:"desk10",n:"Desk regular",d:"Finish 10 daily desks",g:"Streaks",p:()=>[Math.min(_st().desk||0,10),10]},
 {id:"combo5",n:"Hot streak",d:"5 right in a row",g:"Skill",p:null},
 {id:"combo10",n:"On fire",d:"10 right in a row",g:"Skill",p:null},
 {id:"perfect",n:"Clean book",d:"A perfect round",g:"Skill",p:null},
 {id:"century",n:"Century",d:"100 right answers",g:"Skill",p:()=>[Math.min(_st().c||0,100),100]},
 {id:"c250",n:"Quarter thousand",d:"250 right answers",g:"Skill",p:()=>[Math.min(_st().c||0,250),250]},
 {id:"c500",n:"Five hundred club",d:"500 right answers",g:"Skill",p:()=>[Math.min(_st().c||0,500),500]},
 {id:"r10",n:"Ten rounds",d:"Finish 10 rounds",g:"Skill",p:()=>[Math.min(_st().rounds||0,10),10]},
 {id:"r50",n:"Fifty rounds",d:"Finish 50 rounds",g:"Skill",p:()=>[Math.min(_st().rounds||0,50),50]},
 {id:"acc80",n:"Sharpshooter",d:"80%+ accuracy after 100 answers",g:"Skill",p:()=>{const a=_st().a||0,c=_st().c||0;return a<100?[a,100]:[Math.min(Math.round(100*c/a),80),80]}},
 {id:"lvl3",n:"Analyst",d:"Reach Analyst I (level 3)",g:"Career",p:_lvl(3)},
 {id:"lvl6",n:"Associate",d:"Reach Associate (level 6)",g:"Career",p:_lvl(6)},
 {id:"lvl8",n:"Vice President",d:"Reach VP (level 8)",g:"Career",p:_lvl(8)},
 {id:"lvl10",n:"Managing Director",d:"Reach MD (level 10)",g:"Career",p:_lvl(10)},
 {id:"dcf",n:"DCF certified",d:"Finish the DCF lesson",g:"Lessons",p:_lessonP("dcf")},
 {id:"three",n:"Statement pro",d:"Finish the 3 Statements lesson",g:"Lessons",p:_lessonP("three")},
 {id:"bonds",n:"Bond desk",d:"Finish the Bonds lesson",g:"Lessons",p:_lessonP("bonds")},
 {id:"allLessons",n:"Triple threat",d:"Finish every lesson",g:"Lessons",p:()=>[_units(),Object.values(LESSONS).reduce((a,L)=>a+L.units.length,0)]},
 {id:"mmL1",n:"Foundations",d:"Clear mental math Level 1",g:"Mental math",p:_mmClear(1)},
 {id:"mmL3",n:"Multiplier",d:"Clear mental math Level 3",g:"Mental math",p:_mmClear(3)},
 {id:"mmL5",n:"Speedster",d:"Clear mental math Level 5 (both sprints)",g:"Mental math",p:_mmClear(5)},
 {id:"mmL7",n:"Desk ready",d:"Clear all 7 mental math levels",g:"Mental math",p:()=>[Object.keys(MMS).filter(k=>MMS[k].level<=7&&mmPassed(k)).length,Object.keys(MMS).filter(k=>MMS[k].level<=7).length]},
 {id:"mkt",n:"Market maker",d:"Pass the market-making skill",g:"Mental math",p:()=>[mmPassed("mkq")?1:0,1]},
 {id:"light10",n:"Quick hands",d:"10+ right in Lightning",g:"Mental math",p:()=>[Math.min(S.best?.light||0,10),10]},
 {id:"light20",n:"Speed demon",d:"20+ right in Lightning",g:"Mental math",p:()=>[Math.min(S.best?.light||0,20),20]},
 {id:"light30",n:"Machine",d:"30+ right in Lightning",g:"Mental math",p:()=>[Math.min(S.best?.light||0,30),30]},
 {id:"lit10",n:"Lights on",d:"Master 10 topics (3 stars)",g:"Tower",p:()=>[Math.min(_lit(),10),10]},
 {id:"lit26",n:"Half the tower",d:"Master 26 topics",g:"Tower",p:()=>[Math.min(_lit(),26),26]},
 {id:"lit52",n:"Fully lit",d:"Master every topic",g:"Tower",p:()=>[_lit(),T.length]},
 {id:"floor",n:"Floor lit",d:"Every window on one floor at 3 stars",g:"Tower",p:()=>[AREAS.some(a=>inArea(a).every(i=>stars(pts(i))===3))?1:0,1]},
 {id:"boss",n:"Superday",d:"Beat any boss round",g:"Tower",p:()=>[Math.min(Object.keys(S.bosses||{}).length,1),1]},
 {id:"boss3",n:"Rainmaker",d:"Beat 3 boss rounds",g:"Tower",p:()=>[Math.min(Object.keys(S.bosses||{}).length,3),3]},
 {id:"rev10",n:"Comeback",d:"Fix 10 misses in review rounds",g:"Review",p:()=>[Math.min(_st().rev||0,10),10]},
 {id:"rev50",n:"No loose ends",d:"Fix 50 misses in review rounds",g:"Review",p:()=>[Math.min(_st().rev||0,50),50]},
 {id:"locked10",n:"Locked in",d:"Clear 10 misses through spaced review",g:"Review",p:()=>[Math.min(_st().locked||0,10),10]},
 {id:"tier2",n:"New heights",d:"Open any tier 2 floor",g:"Tower",p:()=>[Object.values(S.tierOpen||{}).some(n=>n>=2)?1:0,1]},
 {id:"tier3",n:"Top floor",d:"Open any tier 3 floor",g:"Tower",p:()=>[Object.values(S.tierOpen||{}).some(n=>n>=3)?1:0,1]}];
const BADGES=BADGE_DEFS.map(b=>[b.id,b.n,b.d]);
function awardBadges(loud){const have=new Set(S.badges||[]),got=[];BADGE_DEFS.forEach(b=>{if(b.p&&!have.has(b.id)){const[c,g]=b.p();if(c>=g){have.add(b.id);got.push(b.id)}}});
  if(got.length){S.badges=[...have];if(loud)got.forEach((id,i)=>setTimeout(()=>toast("Badge unlocked: "+BADGES.find(x=>x[0]===id)[1]),i*2600))}return got}
const MEDAL=on=>`<svg class="medal" viewBox="0 0 26 26" aria-hidden="true"><path d="M8 1h10l-2 8H10z" fill="currentColor" opacity=".5"/><circle cx="13" cy="16" r="8" fill="${on?"#1a2200":"none"}" stroke="currentColor" stroke-width="2"/><path d="M13 12l1.3 2.6 2.7.4-2 1.9.5 2.7-2.5-1.3-2.5 1.3.5-2.7-2-1.9 2.7-.4z" fill="${on?"#17a673":"currentColor"}"/></svg>`;
let badgeTab=null,missAll=false;
function renderBadges(){
  const have=new Set(S.badges||[]),earned=BADGE_DEFS.filter(b=>have.has(b.id)),left=BADGE_DEFS.filter(b=>!have.has(b.id));
  if(!badgeTab)badgeTab=earned.length?"earned":"locked";
  $("bTabs").innerHTML=`<button class="segb" data-bt="earned" aria-pressed="${badgeTab==="earned"}">Earned <span>${earned.length}</span></button><button class="segb" data-bt="locked" aria-pressed="${badgeTab==="locked"}">To earn <span>${left.length}</span></button>`;
  const list=badgeTab==="earned"?earned:left,groups=[...new Set(BADGE_DEFS.map(b=>b.g))];
  $("badgeList").innerHTML=list.length?groups.filter(g=>list.some(b=>b.g===g)).map(g=>`<h3 class="bgh">${esc(g)}</h3><div class="badges">${list.filter(b=>b.g===g).map(b=>{const on=have.has(b.id),pr=!on&&b.p?b.p():null;
    return`<div class="badge${on?" on":""}">${MEDAL(on)}<b>${esc(b.n)}</b>${esc(b.d)}${pr?`<div class="bprog"><i style="width:${Math.min(100,pr[0]/pr[1]*100)}%"></i></div><span class="bnum">${pr[0].toLocaleString("en-US")} / ${pr[1].toLocaleString("en-US")}</span>`:!on?`<span class="bnum">Earned during a round</span>`:""}</div>`}).join("")}</div>`).join("")
    :`<p class="note">${badgeTab==="earned"?"No badges yet. Finish your first round to earn one.":"You've earned every badge."}</p>`;
}

function renderPages(){
  const L=lvl(S.xp||0),lo=need(L),hi=need(L+1);
  $("aLvl").textContent=`Lv ${L} · ${title(L)}`;$("aBar").style.width=Math.min(100,((S.xp-lo)/(hi-lo))*100)+"%";
  const rv=reviewSets(),rt=revToday();$("revCnt").hidden=!rt.length;$("revCnt").textContent=rt.length;
  {const dc=revToday().length;$("hDue").hidden=!dc;$("hDue").textContent=`${dc} review${dc===1?"":"s"} due today`;$("starthere").title="Runs "+hereWhy()}
  // home
  $("upnext").innerHTML=upNext().slice(0,2).map((x,i)=>`<li class="step"><span class="sn">${i+1}</span><div class="sx"><b>${esc(x.t)}</b><p>${esc(x.s)}</p></div>${x.b}</li>`).join("");
  {ensureQuest();const qd=QUESTS.filter(([k])=>S.quest.done.includes(k)).length;$("questSum").textContent=`${qd} of ${QUESTS.length} done, 40 XP each`}
  // math
  const passed=Object.keys(MMS).filter(mmPassed).length,tot=Object.keys(MMS).length,openN=MM_LEVELS.filter(x=>mmOpen(x.n)).length;
  $("mathSum").innerHTML=`<span class="bigp">Level ${openN} <span class="note">of ${MM_LEVELS.length}</span></span><div class="bar"><i style="width:${passed/tot*100}%"></i></div><span class="note">${passed} of ${tot} skills passed</span>`;
  $("lbest2").textContent=S.best?.light?`60 seconds. Best: ${S.best.light}`:"60 seconds, as many as you can";
  $("mathLad").innerHTML=mmHTML();$("mathExtra").innerHTML=mmExtra();$("lspark").innerHTML=spark((S.mmHist||{}).light,10);
  // review
  $("revSum").innerHTML=`<div class="rstat"><b>${rt.length}</b><span>due today</span></div><div class="rstat"><b>${rv.all.length-rt.length}</b><span>coming back later</span></div><div class="rstat"><b>${(S.misses||[]).length}</b><span>on your miss list</span></div><div class="rstat"><b>${S.stats?.a?Math.round(100*S.stats.c/S.stats.a)+"%":"—"}</b><span>overall accuracy</span></div>`;
  $("revGo").disabled=!rt.length;$("revGo").textContent=rt.length?`Review ${Math.min(8,rt.length)} question${Math.min(8,rt.length)>1?"s":""}`:"Nothing ready to review yet";
  const td=today(),mAll=S.misses||[];
  const catOf=m=>!QTEXT.has(m.q)&&!LQ.has(m.q)&&(m.t==="mm"||m.t==="fi_bps")?"Mental math":TOP[m.t]?.area||"Other";
  const cats=AREAS.map(a=>[a,mAll.filter(m=>catOf(m)===a).length]).filter(x=>x[1]);if(revCat!=="All"&&!cats.some(c=>c[0]===revCat))revCat="All";
  $("missCount").textContent=mAll.length?`${mAll.length} question${mAll.length>1?"s":""}`:"";
  $("missCats").innerHTML=mAll.length?[["All",mAll.length],...cats].map(([c,n])=>`<button class="chipb" data-cat="${esc(c)}" aria-pressed="${revCat===c}">${esc(c)} <span>${n}</span></button>`).join(""):"";
  const stOf=m=>!QTEXT.has(m.q)&&!LQ.has(m.q)&&!m.x?["drill","Practice in Math",2]:!missDue(m)?["",`Back in ${Math.max(1,daysTo(mDue(m)))} day${daysTo(mDue(m))>1?"s":""}`,1]:["ready","Ready",0];
  const nameOf=m=>isLQ(m)?LESSONS[LQ.get(m.q).k].name+" lesson":m.x?.tn||TOP[QT.get(m.q)||m.t]?.name||m.t;
  const row=m=>{const i=mAll.indexOf(m),st=stOf(m),from=m.src&&m.src!=="Lesson"?` · ${m.src}`:"";
    return`<li><details class="mi"><summary><span class="mdot ${st[0]}"></span><span class="mq">${esc(m.q)}</span><span class="mt">${esc(nameOf(m)+from)}, ${st[1].toLowerCase()}${st[2]===2?"":`<span class="mpg" title="${m.n||0} of 3 spaced reviews done" aria-label="${m.n||0} of 3 spaced reviews done">${[0,1,2].map(k=>`<i class="${k<(m.n||0)?"on":""}"></i>`).join("")}</span>`}</span></summary><div class="mbody"><div class="mans">Answer: <b>${esc(m.a)}</b></div><button class="go alt sm" data-m="${i}">Explain it</button></div></details></li>`};
  // grouped by area; inside each, ready first, then newest
  const ord=(a,b)=>stOf(a)[2]-stOf(b)[2]||mAll.indexOf(b)-mAll.indexOf(a);
  const groups=[...AREAS,"Other"].map(a=>[a,mAll.filter(m=>catOf(m)===a&&(revCat==="All"||revCat===a)).sort(ord)]).filter(g=>g[1].length);
  const heads=revCat==="All"&&groups.length>1;
  const flat=groups.flatMap(g=>g[1]).sort((a,b)=>stOf(a)[2]-stOf(b)[2]||(mDue(a)<mDue(b)?-1:mDue(a)>mDue(b)?1:0));
  $("misses").innerHTML=!groups.length?`<li class="note">Nothing missed yet.</li>`:!missAll?flat.slice(0,5).map(row).join("")+(flat.length>5?`<li class="mmore"><button class="go alt sm" data-missall="1">Show all ${flat.length}</button></li>`:""):groups.map(([a,ms])=>(heads?`<li class="mgrp"><b>${esc(a)}</b><span>${ms.filter(m=>stOf(m)[2]===0).length} ready of ${ms.length}</span></li>`:"")+ms.map(row).join("")).join("")+`<li class="mmore"><button class="go alt sm" data-missall="1">Show top 5</button></li>`;
  const wk=T.map(t=>t[0]).filter(i=>unlocked(i)&&topicOpen(i)).sort((a,b)=>pts(a)-pts(b)).slice(0,6);
  $("weak").innerHTML=wk.map(i=>`<li><div>${esc(TOP[i].name)}<small>${esc(TOP[i].area)} · ${Math.round(pts(i))}%</small></div><span class="btns" style="gap:8px;align-items:center"><span class="stars">${starStr(pts(i))}</span><button class="go alt sm" data-floor="${esc(TOP[i].area)}">Play</button></span></li>`).join("");
  // badges
  if(awardBadges(false).length)save();renderBadges();
  // profile
  $("pBadges").textContent=`${(S.badges||[]).filter(b=>BADGES.some(x=>x[0]===b)).length} of ${BADGES.length} earned`;
  $("pSub").textContent=`${title(L)}, ${S.xp||0} XP.${L<TITLES.length?` ${hi-(S.xp||0)} XP to ${title(L+1)}.`:""}`;
  {const xp=S.xp||0,W=8,frac=L<TITLES.length?Math.max(0,Math.min(1,(xp-need(L))/(need(L+1)-need(L)))):1;
  $("ladder").innerHTML=`<div class="cspire"></div>`+TITLES.map((t,i)=>{const l=i+1,c=l<L?"got":l===L?"now":"next",lit=l<L?W:l===L?Math.max(1,Math.round(frac*W)):0,w=l>=9?"w1":l>=6?"w2":"w3";
    return`<div class="cfl ${c} ${w}"><span class="cn">${l}</span><div class="ct"><b>${esc(t)}</b><span class="cw">${Array.from({length:W},(_,k)=>`<i class="${k<lit?"on":""}"></i>`).join("")}</span></div><span class="cx">${l===L?`<em>You</em>`:l<L?"✓":need(l).toLocaleString("en-US")+" XP"}</span></div>`}).reverse().join("")+`<div class="cbase"><span class="door"></span></div><p class="note" style="text-align:center;margin-top:10px">${L<TITLES.length?`${(need(L+1)-xp).toLocaleString("en-US")} XP to the ${esc(TITLES[L])} floor`:"Top floor. Nothing left to climb."}</p>`;}
  const units=Object.values(LESSONS).reduce((a,L)=>a+L.units.length,0),udone=Object.keys(LESSONS).reduce((a,k)=>a+Math.min(lessonDone(k),LESSONS[k].units.length),0);
  $("pstats").innerHTML=[["Rounds played",S.stats?.rounds||0],["Questions answered",S.stats?.a||0],["Right answers",S.stats?.c||0],["Accuracy",S.stats?.a?Math.round(100*S.stats.c/S.stats.a)+"%":"—"],["Lesson units",`${udone}/${units}`],["Math skills",`${passed}/${tot}`],["Bosses beaten",Object.keys(S.bosses||{}).length],["Lightning best",S.best?.light||0]].map(([k,v])=>`<div class="rstat"><b>${v}</b><span>${k}</span></div>`).join("");
  renderTopicMap();
}

// Topic map: every topic as one square, weakest first, locked topics last. View-only.
const TMAP_LV=[["t1","Weak (under 20%)"],["t2","Shaky (20–49%)"],["t3","Getting there (50–79%)"],["t4","Solid (80%+)"],["t0","Not unlocked yet"]];
const tmapLv=id=>!topicOpen(id)||!unlocked(id)?"t0":pts(id)>=80?"t4":pts(id)>=50?"t3":pts(id)>=20?"t2":"t1";
function renderTopicMap(){
  const ts=T.map((t,i)=>({id:t[0],i,lv:tmapLv(t[0]),p:Math.round(pts(t[0]))}));
  ts.sort((a,b)=>(a.lv==="t0")-(b.lv==="t0")||a.p-b.p||a.i-b.i);
  const cnt={};ts.forEach(o=>{cnt[o.lv]=(cnt[o.lv]||0)+1});
  const open=ts.length-(cnt.t0||0);
  $("tmapSub").textContent=`${cnt.t4||0} of ${open} unlocked topics are solid. Weakest first, so the top-left is what to work on.`;
  $("tmap").innerHTML=ts.map(o=>{const tp=TOP[o.id],tip=o.lv==="t0"?`${tp.name} (${tp.area}): not unlocked yet`:`${tp.name} (${tp.area}): ${o.p}%`;return`<i class="tm ${o.lv}" role="listitem" title="${esc(tip)}" aria-label="${esc(tip)}"></i>`}).join("");
  $("tlegend").innerHTML=TMAP_LV.map(([c,l])=>`<span><i class="tm ${c}"></i>${l} <b>${cnt[c]||0}</b></span>`).join("");
}
let skyOnce=false,skyArgs=[1,0];
const TICK={"Fixed Income":"FI","Macro & Fed":"FED","Sales & Trading":"S&T","Careers":"CAR","Wealth Management":"WM","Asset Management":"AM","Valuation":"VAL","Accounting":"ACC","Brain teasers":"BRN","Mental math":"MTH"};
function skyline(L,frac,W,H){
  const narrow=W<560,G=H-(narrow?78:46),tw=narrow?Math.round(W*.22):Math.min(200,Math.round(W*.22)),tx=narrow?0:8,fh=Math.max(12,Math.floor((G-74)/10)),top=G-10*fh,an=!skyOnce;let r=11;const rnd=()=>(r=r*16807%2147483647)/2147483647;
  const pop=d=>an?` class="pop" style="animation-delay:${d}ms"`:"";
  const rx0=tx+tw+(narrow?12:36),gap=narrow?4:10,rm=narrow?8:0,NA=AREAS.length,bw=Math.min(72,Math.floor((W-rm-rx0-gap*(NA-1))/NA)),span=bw*NA+gap*(NA-1),x0=W-rm-span;
  let far="";for(let x=rx0-20;x<W;){const w=24+rnd()*36,h=G*.18+rnd()*G*.22;far+=`<rect x="${x.toFixed(1)}" y="${(G-h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="var(--far)"/>`;x+=w+3}
  const cols=bw>=50?3:2,ww=Math.floor((bw-8-(cols-1)*4)/cols);
  let city="";
  AREAS.forEach((a,k)=>{const ids=inArea(a),n=ids.length,rows=Math.ceil(n/cols),h=Math.min(G-20,Math.max(70,rows*15+26)),bx=x0+k*(bw+gap),by=G-h,m=Math.round(avg(a));
    const w=ids.map((id,q)=>{const p=pts(id),st=stars(p),f=!unlocked(id)?"rgba(0,0,0,.25)":st===3?"var(--lit)":st===2?"rgba(255,210,63,.5)":"rgba(255,255,255,.13)";return`<rect x="${bx+4+(q%cols)*(ww+4)}" y="${G-8-(Math.floor(q/cols)+1)*15}" width="${ww}" height="8" rx="1" fill="${f}"/>`}).join("");
    city+=`<g class="bld" data-open="${esc(a)}" tabindex="0" role="button" aria-label="${esc(a)}: ${m}% mastery. Open in Practice"><title>${esc(a)}: ${m}% mastery</title><rect class="bb" x="${bx}" y="${by}" width="${bw}" height="${h}" fill="var(--band2)"/>${w}<text x="${bx+bw/2}" y="${G+20+(narrow?(k%2)*32:0)}" text-anchor="middle" fill="#fff">${TICK[a]||""}</text><text x="${bx+bw/2}" y="${G+38+(narrow?(k%2)*32:0)}" text-anchor="middle" fill="${m>=50?"var(--lit)":"rgba(255,255,255,.75)"}" class="pc">${m}%</text></g>`});
  const wn=(tw-16-5*5)/6;
  let t=`<rect x="${tx+tw/2-20}" y="${top-22}" width="40" height="22" fill="var(--band2)"/><rect x="${tx+tw/2-1.5}" y="${top-54}" width="3" height="32" fill="var(--band2)"/><circle cx="${tx+tw/2}" cy="${top-56}" r="4" fill="var(--lit)"/>`;
  for(let f=1;f<=10;f++){const y=G-f*fh,lit=f<L?6:f===L?Math.max(1,Math.round(frac*6)):0;
    t+=`<rect x="${tx}" y="${y}" width="${tw}" height="${fh-3}" fill="var(--band2)"/>`;
    for(let k=0;k<6;k++)t+=`<rect x="${(tx+8+k*(wn+5)).toFixed(1)}" y="${y+4}" width="${wn.toFixed(1)}" height="${fh-11}" rx="1.5" fill="${k<lit?"var(--lit)":"rgba(255,255,255,.1)"}"${k<lit?pop(f*90+k*25):""}/>`;
    if(f===L)t+=`<rect x="${tx+1}" y="${y-1}" width="${tw-2}" height="${fh-1}" fill="none" stroke="var(--lit)" stroke-width="2"/>`}
  t+=`<text x="${tx+tw/2}" y="${G+20}" text-anchor="middle" fill="#fff">You</text><text x="${tx+tw/2}" y="${G+38}" text-anchor="middle" fill="var(--lit)" class="pc">${narrow?"Floor "+L:"Floor "+L+" of 10"}</text>`;
  skyOnce=true;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Your city: your tower at floor ${L}, and one building per topic area"><circle cx="${W-30}" cy="30" r="18" fill="#fff1b8"/>${far}${t}${city}<rect x="0" y="${G}" width="${W}" height="2" fill="rgba(255,255,255,.25)"/></svg>`}
function drawSky(){const el=$("hSky");if(!el||!el.clientWidth)return;el.innerHTML=skyline(skyArgs[0],skyArgs[1],el.clientWidth,el.clientHeight)}

function homeTape(){const el=$("hTape");if(!el)return;
  const weak=T.map(t=>t[0]).filter(i=>i!=="mm"&&i!=="fi_bps"&&unlocked(i)&&topicOpen(i)).sort((a,b)=>pts(a)-pts(b))[0],due=reviewSets().ready.length,acc=S.stats?.a?Math.round(100*S.stats.c/S.stats.a):null;
  const it=[[`STREAK ${S.streak?.n||0}d`,(S.streak?.n||0)>0],[`ACC ${acc==null?"—":acc+"%"}`,acc==null||acc>=70],[weak?`WEAKEST ${TOP[weak].name.toUpperCase()} ${Math.round(pts(weak))}%`:"WEAKEST —",false],[`DUE ${due}`,due===0],[`LVL ${lvl(S.xp||0)}`,true],[`SIEGE BEST ${S.siege?.best||0}/5`,(S.siege?.best||0)>=3]];
  const one=it.map(([x,u])=>`<span class="${u?"up":"dn"}">${esc(x)} ${u?"▲":"▼"}</span>`).join("");el.innerHTML=`<div>${one}${one}${one}</div>`}
function render(){
  ensureQuest();applyCosm();
  const L=lvl(S.xp||0);
  $("hTitle").textContent=title(L);$("hTitleLbl").textContent="Level "+L;
  const lo=need(L),hi=need(L+1);
  $("hBar").style.width=Math.min(100,((S.xp-lo)/(hi-lo))*100)+"%";
  $("hXp").textContent=L<TITLES.length?`Floor ${L} of 10. ${(S.xp||0).toLocaleString("en-US")} XP, ${(hi-(S.xp||0)).toLocaleString("en-US")} to ${title(L+1)}.`:`Top floor. ${(S.xp||0).toLocaleString("en-US")} XP.`;
  skyArgs=[Math.min(L,10),L<TITLES.length?Math.max(0,Math.min(1,((S.xp||0)-lo)/(hi-lo))):1];drawSky();
  $("hStreak").textContent=S.streak?.n||0;homeTape();
  $("hAcc").textContent=S.stats?.a?Math.round(100*S.stats.c/S.stats.a)+"%":"—";
  {const ot=T.filter(t=>topicOpen(t[0]));$("hLit").textContent=ot.filter(t=>stars(pts(t[0]))===3).length+"/"+ot.length}
  
  $("mute").textContent=muted?"Sound off":"Sound on";$("mute").setAttribute("aria-pressed",String(!muted));
  $("quests").innerHTML=QUESTS.map(([k,label,goal])=>{const v=Math.min(goal,S.quest[k]||0),done=S.quest.done.includes(k);return`<div class="qt${done?" done":""}"><span class="qck">${done?"✓":""}</span><b>${label}</b><span class="num">${v}/${goal}</span><div class="qbar"><i style="width:${v/goal*100}%"></i></div></div>`}).join("");
  $("lbest").textContent=S.best?.light?`Lightning best: ${S.best.light} right in 60s`:"Lightning: as many mental math and bps questions as you can in 60 seconds.";
  document.querySelector(".tgrid").append($("detail"));
  $("floors").innerHTML=AREAS.map(a=>{const ids=inArea(a);const done=ids.filter(i=>stars(pts(i))===3).length;
    return (a==="Sales & Trading"?`<div class="fgrp">CAREER TRACKS</div>`:"")+`<button class="floor${a===sel?" sel":""}${a==="Asset Management"||a==="Wealth Management"?" sub":""}" data-a="${esc(a)}"><div><span class="nm">${a===sel?ME:""}${esc(a)}</span><span class="meta">${done}/${ids.length} mastered${S.bosses?.[a]?" · boss beaten ★":""}</span><div class="wins">${ids.map(i=>`<span class="win${stars(pts(i))===3?" lit":""}${fading(i)?" fading":""}" title="${esc(TOP[i].name)}: ${Math.round(pts(i))}%${fading(i)?" · Fading: review due":""}"><i style="height:${Math.round(pts(i))}%"></i></span>`).join("")}</div></div><div class="lvl">${Math.round(avg(a))}%<small>mastery</small></div></button>`}).join("");
  renderLessons();
  $("detail").hidden=!sel;if(sel)document.querySelector(".floor.sel").after($("detail"));
  if(sel){
  const ids=inArea(sel),playable=ids.some(i=>unlocked(i)),bossOk=playable&&avg(sel)>=50,weak=ids.slice().sort((x,y)=>(unlocked(y)-unlocked(x))||(pts(x)-pts(y)));
  const lk=[...new Set(ids.filter(i=>!unlocked(i)).map(i=>LOCK[i]))],mastered=ids.filter(i=>stars(pts(i))===3).length;
  $("detail").innerHTML=`<div class="dhead"><h2>${esc(sel)}</h2><button class="x sm" id="closefloor" aria-label="Close floor">✕</button></div>
  <p class="note" style="margin-top:-8px">${Math.round(avg(sel))}% mastery, ${sel==="Mental math"?Object.keys(MMS).filter(mmPassed).length+" of "+Object.keys(MMS).length+" skills passed":mastered+" of "+ids.length+" topics mastered"}${S.bosses?.[sel]?" · boss beaten ★":""}</p>
  ${(()=>{const rc=walkRooms();return rc.length?`<div class="recs"><span class="tag">NEXT UP</span>${rc.slice(0,5).map(i=>`<div class="rec"><span>${esc(TOP[i].name)}</span><div class="tbar"><i style="width:${Math.round(pts(i))}%"></i></div><b>${Math.round(pts(i))}%</b></div>`).join("")}</div>`:`<p class="note">${sel==="Mental math"?"":"Play to start with the basics. If you do well, it keeps going."}</p>`})()}
  <div class="btns"><button class="go" id="play">Play this floor</button><button class="go lime" id="boss" ${bossOk?"":"disabled"}>${bossOk?"Boss round":"Boss locked · "+Math.round(avg(sel))+"/50%"}</button></div>
  <p class="note">${bossOk?"Boss: 10 questions, 20 seconds each. Get 8 right for +300 XP.":"Boss unlocks at 50% floor mastery."}</p>
  ${sel==="Mental math"?`<div class="nx" style="margin:6px 0 12px"><span class="tag">Mental math ladder</span><b>${MM_LEVELS.length} levels, ${Object.keys(MMS).length} skills</b><button class="go sm" data-go="math">Open the Math tab</button></div>`:""}
  <details class="ulist"><summary>See all ${ids.length} topics (weakest first)</summary><ul class="topics">${weak.map(i=>`<li><div>${esc(TOP[i].name)}${unlocked(i)?`<div class="tbar"><i style="width:${Math.round(pts(i))}%"></i></div>`:""}</div>${unlocked(i)&&!needsPrimer(i)?`<span class="stars">${starStr(pts(i))}</span>`:`<span class="lock">Not learned yet</span>`}</li>`).join("")}</ul></details>`;}
  const ms=(S.misses||[]).slice(-10).reverse();
  const mAll=S.misses||[];
  renderPages();
}

function buildRound(mode){
  if(mode==="review")return shuffle(revToday().slice(0,8).map(missToQ).filter(Boolean));
  if(mode==="mm:sharp"){const ds=shuffle(dueSkills()),out=[];if(!ds.length)return out;for(let i=0;i<10;i++)out.push(mmQ(MMS[ds[i%ds.length]]));return out}
  if(mode==="mm:facts")return factQs();
  if(mode.startsWith("mm:")){const s=MMS[mode.slice(3)],out=[];for(let i=0;i<(s.sprint?200:10);i++)out.push(mmQ(s));if(mmBest(s.id)==null)out[0].card=true;return out}
  if(mode==="lightning"){const out=[];for(let i=0;i<80;i++)out.push(mk(GEN[pick(["mm","mm","fi_bps"])]()));return out}
  const boss=mode==="boss",quick=mode==="quick",ids=quick?T.map(t=>t[0]).filter(topicOpen):inArea(sel),n=boss?10:8,out=[];
  const pool=Q.map((q,i)=>({q,i})).filter(o=>ids.includes(o.q[0])&&unlocked(o.q[0])&&taught(o.q[2]));
  const cap=quick?2:3,newSeen=new Set(),usedQ=new Set(),used=new Set();
  if(quick){
    reviewSets().ready.slice().sort(byDue).slice(0,3).forEach(m=>{const x=missToQ(m);if(x){out.push(x);usedQ.add(m.q)}});
    for(const t of dueTopics().filter(t=>ids.includes(t))){if(out.length>=n)break;const c=pool.filter(o=>o.q&&o.q[0]===t&&!usedQ.has(o.q[2]));if(!c.length)continue;const o=pick(c);usedQ.add(o.q[2]);used.add(o.i);out.push(mk(o.q))}
  }
  Object.keys(GEN).filter(k=>ids.includes(k)).forEach(k=>{for(let j=0;j<(quick?1:6);j++)pool.push({gen:k})});
  const td=today(),missed=new Set((S.misses||[]).filter(m=>m.at!==td).map(m=>m.q)),missedToday=new Set((S.misses||[]).filter(m=>m.at===td).map(m=>m.q));
  if(pool.some(o=>o.q&&!missedToday.has(o.q[2])))for(let j=pool.length-1;j>=0;j--)if(pool[j].q&&missedToday.has(pool[j].q[2]))pool.splice(j,1);
  while(out.length<n&&pool.length){
    const w=pool.map(o=>{const t=o.gen||o.q[0];if(o.q&&(used.has(o.i)||usedQ.has(o.q[2])))return 0;if(needsPrimer(t))return 0;return 110-pts(t)+(o.q&&missed.has(o.q[2])?60:0)+(boss&&o.q?o.q[1]*10:0)});
    const tot=w.reduce((a,b)=>a+b,0);if(!tot)break;
    let r=Math.random()*tot,k=0;while(r>w[k]){r-=w[k];k++}
    const o=pool[k];if(o.q)used.add(o.i);{const t=o.gen||o.q[0];if(needsPrimer(t))newSeen.add(t)}
    out.push(mk(o.gen?GEN[o.gen]():o.q));
  }
  return quick?shuffle(out):out;
}
function start(mode){
  if(mode==="mix")return startWalk(practiceFor(),"Practice for you","mix");
  if(mode==="walk")return startWalk();
  if(mode==="floor"&&sel!=="Mental math"){if(walkRooms().length)return startWalk();toast("No questions here yet.");return}
  if(mode==="siege")return siegeStart();
  ensureQuest();clearInterval(tick);migrate();
  const sk=mode.startsWith("mm:")?mmSkill(mode.slice(3)):null;
  R={mode,skill:sk,timed:mode==="lightning"?60:sk&&sk.sprint?sk.sprint:0,area:sk?"Mental math · "+sk.name:mode==="review"?"Review":mode==="quick"?"Daily desk":mode==="lightning"?"Lightning round":sel,boss:mode==="boss",qs:buildRound(mode),i:0,ok:0,combo:0,best:0,xp:0,qx:0,res:[],times:[],sk:{},delta:{},life:mode!=="lightning"&&!sk,L0:lvl(S.xp||0),t0:Date.now()};
  if(!R.qs.length){R=null;toast("No questions ready here yet.");return}
  last=mode;document.body.classList.add("playing","tt-run");scrollTo({top:0});
  show();
}
function show(){
  const q=R.qs[R.i],L=!!R.timed,PR=q.pr||PRIMER[q.t];
  $("qArea").textContent=(R.boss?"Boss · ":"")+R.area;
  $("pips").innerHTML=R.siege?siegeBar():R.walk?walkScene():L?`<span class="lscore">${R.ok} right</span>`:R.qs.map((_,i)=>`<span class="pip ${i<R.i?(R.res[i]?"ok":"no"):i===R.i?"now":""}"></span>`).join("");
  $("combo").innerHTML=comboHTML(R.combo);
  if(q.card&&!q.primed){R.primer=true;R.locked=true;
    $("qcard").innerHTML=`<div class="tp">Mental math · Level ${R.skill.level} · learn the trick first</div><h3>${esc(q.tn)}</h3><div class="lbody">${esc(q.pr)}</div><div class="btns" style="margin-top:20px"><button class="go" id="primed">${L?"Start the "+R.timed/60+"-minute clock":"Got it, start the drill"} ↵</button></div>`;
    $("primed").focus();return}
  if(L&&!R.tickOn){R.tickOn=true;R.t0=Date.now();clearInterval(tick);tick=setInterval(()=>{const f=1-(Date.now()-R.t0)/(R.timed*1000),el=$("tmi");if(el)el.style.width=Math.max(0,f*100)+"%";if(f<=0)finish()},100)}
  if(!L&&!q.pr&&needsPrimer(q.t)&&!q.primed){R.primer=true;R.locked=true;clearInterval(tick);
    $("qcard").innerHTML=`<div class="tp">New concept · ${esc(TOP[q.t].area)} · learn it before the question</div><h3>${esc(TOP[q.t].name)}</h3><div class="lbody">${esc(PRIMER[q.t])}</div><div class="btns" style="margin-top:20px"><button class="go" id="primed">Got it, show me the question ↵</button><button class="go alt" id="askp">Still confused? Ask the mentor</button></div>`;
    $("primed").focus();return}
  R.primer=false;
  $("qcard").innerHTML=`<div class="timer" id="tm"><i id="tmi"></i></div><div class="qmeta"><span class="tp">${esc(q.tn||TOP[q.t]?.name)} · ${"●".repeat(q.d)}${"○".repeat(3-q.d)}</span><span class="btns" style="gap:6px">${PR&&!L?`<button class="life" id="showc">Concept</button>`:""}${R.life&&!q.sa?`<button class="life" id="life" title="Remove two wrong answers, once per round">50/50</button>`:""}</span></div><h3>${esc(q.q)}</h3>${PR&&!L?`<div class="concept" id="concept" hidden>${esc(PR)}</div>`:""}${q.sa?saHTML(q):`<div class="ch">${q.ch.map((c,i)=>`<button data-c="${i}"><kbd>${i+1}</kbd><span>${esc(c)}</span></button>`).join("")}</div>`}<button class="idk" id="idk">I don't know <kbd>0</kbd></button><div class="why" id="why"></div><p class="hint">${q.sa?(q.sa.type==="reveal"?"Reveal, then mark yourself honestly":"Type your answer and press Enter"):"Press 1–4 to answer, 0 if you don't know"}${L?"":", Enter for next"}. Not knowing costs less mastery than a wrong guess.</p>`;
  if(L){$("tm").style.display="block";$("tmi").style.width=Math.max(0,(1-(Date.now()-R.t0)/(R.timed*1000))*100)+"%"}
  if(R.boss){$("tm").style.display="block";const t0=Date.now();clearInterval(tick);tick=setInterval(()=>{const f=1-(Date.now()-t0)/20000;$("tmi").style.width=Math.max(0,f*100)+"%";if(f<=0){clearInterval(tick);answer(-1)}},100)}
  R.locked=false;R.given="";R.qt=Date.now();
  if(q.sa&&q.sa.type!=="reveal")$("sain")?.focus(R.walk?{preventScroll:true}:undefined);
}
function lifeline(){
  if(!R||!R.life||R.locked||R.qs[R.i].sa)return;R.life=false;const q=R.qs[R.i];
  const bs=[...document.querySelectorAll(".ch button")],wrong=shuffle(bs.filter((b,i)=>q.ch[i]!==q.right)).slice(0,2);
  wrong.forEach(b=>{b.disabled=true;b.classList.add("gone")});$("life")?.remove();
}
function pop(t){const d=document.createElement("div");d.className="float";d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),950)}
function answer(k){
  if(!R||R.locked)return;R.locked=true;if(R.boss)clearInterval(tick);
  const q=R.qs[R.i],ok=k===-9||(k>=0&&q.ch[k]===q.right),L=!!R.timed,idk=k===-2;
  if(q.sa){const i=$("sain");if(i){i.disabled=true;i.classList.add(ok?"right":"wrong")}document.querySelectorAll("#saform button,#revealbox button").forEach(b=>b.disabled=true);$("revealbox")?.querySelectorAll("#sg1,#sg0").forEach(b=>b.remove())}
  $("idk")?.remove();
  document.querySelectorAll(".ch button").forEach((b,i)=>{b.disabled=true;if(q.ch[i]===q.right)b.classList.add("right");else if(i===k)b.classList.add("wrong")});
  $("life")?.remove();
  const ms=R.qt?Date.now()-R.qt:0;R.res.push(ok);S.stats.a++;ensureQuest();S.quest.a++;if(R.skill||R.mode==="lightning")R.times.push(ms);if(q.fact)trackFact(q.fact,ok,ms);if(R.mode==="mm:sharp"&&q.sid){const v=R.sk[q.sid]||(R.sk[q.sid]=[0,0]);v[1]++;if(ok)v[0]++}
  const cur=pts(q.t);let nv;
  if(ok){R.ok++;R.combo++;R.best=Math.max(R.best,R.combo);S.stats.c++;S.quest.c=Math.max(S.quest.c||0,R.combo);const g=R.skill?(L?2:2+R.skill.level):(L?5:10*q.d)+(R.combo>=5?10:R.combo>=3?5:0);R.xp+=g;pop("+"+g);beep("ok");nv=Math.min(100,cur+(L?4:12+3*q.d));if(R.mode==="review")S.stats.rev=(S.stats.rev||0)+1;missCorrect(q.orig||q.q)}
  else{R.combo=0;if(idk){R.idk=(R.idk||0)+1;S.stats.idk=(S.stats.idk||0)+1}else beep("no");nv=Math.max(0,cur-(idk?5:L?3:8));if(!R.primer&&q.orig){const m0=(S.misses||[]).find(m=>m.q===q.orig);if(m0){m0.n=0;m0.vi=(m0.vi||0)+1;m0.due=addD(today(),1)}}
  else if(!R.primer){S.misses=(S.misses||[]).filter(m=>m.q!==q.q);const mi={t:q.t,q:q.q,a:q.right,at:today(),n:0,due:addD(today(),1),src:R.mode==="lightning"?"Lightning":R.skill?"Math drill":R.mode==="quick"?"Daily desk":R.mode==="review"?"Review":R.boss?"Boss round":"Practice"};if(!QTEXT.has(q.q))mi.x={ch:q.ch||[],why:q.why||"",sa:q.sa||null,tn:q.tn||"",d:q.d||1};S.misses.push(mi);S.misses=S.misses.slice(-150)}}
  if(!R.primer)srsAnswer(q.t,ok);S.topics[q.t]=nv;R.delta[q.t]=(R.delta[q.t]||0)+(nv-cur);
  checkQuests();if(R.siege)siegeHit(ok,ms,q);if(R.walk)walkHit(ok);
  $("combo").innerHTML=comboHTML(R.combo);if(!L&&!R.siege)siegeFx(ok?"sg-hit":"sg-miss");
  if(L){if(q.sa){const f=document.createElement("div");f.className="sa-fb "+(ok?"ok":"no");f.textContent=ok?"Correct":"Answer: "+q.right;$("saform")?.after(f)}$("pips").innerHTML=`<span class="lscore">${R.ok} right</span>`;setTimeout(()=>{if(R&&R.timed&&R.qs[R.i]===q)next()},ok?300:900);return}
  CUR={q:q.q,right:q.right,why:q.why,topic:q.tn||TOP[q.t]?.name||q.t,picked:k>=0?q.ch[k]:idk?"I don't know":k===-1?"(ran out of time)":(R.given||"(self-graded)"),ok};
  const w=$("why");w.innerHTML=`<b style="color:var(--${ok?"good":"bad"})">${ok?pick(["Correct.","Nailed it.","Clean.","That's the one."]):idk?"Good call not guessing. Here's the answer:":k===-1?"Time's up.":"Not quite."}</b> ${q.sa&&(q.sa.type!=="reveal"||idk)?`${q.sa.type==="mkt"?"True value":"Answer"}: <b>${esc(q.right)}</b>. `:""}${esc(q.why)}<div class="btns" style="margin-top:12px"><button class="go" id="next">${R.i+1<R.qs.length?"Next":"See results"} ↵</button><button class="go alt" id="deeper">Explain deeper</button></div>`;w.classList.add("show");
  $("next").focus(R.walk?{preventScroll:true}:undefined);
}
function next(){if(!R)return;if(R.siege)return siegeNext();if(R.walk)return walkNext();if(R.i+1<R.qs.length){R.i++;show()}else finish()}
const rankHTML=f=>{const k=f>=1?"S":f>=.9?"A":f>=.75?"B":f>=.5?"C":"D";return `<div class="rank r${k}">RANK ${k}</div>`};
function finish(){
  if(!R)return;clearInterval(tick);migrate();if(R.siege)return siegeEnd();
  const L=!!R.timed,LT=R.mode==="lightning",n=L?R.res.length:R.qs.length,perfect=!L&&R.ok===n,passed=R.boss&&R.ok>=Math.ceil(n*0.8);
  ensureQuest();
  let mmLine="";
  if(R.skill&&!R.skill.virtual){const s=R.skill,was=mmPassed(s.id),opened=MM_LEVELS.filter(x=>mmOpen(x.n)).length;S.mm=Object.assign({},S.mm||{},{[s.id]:Math.max(mmBest(s.id)??0,R.ok)});const now=mmPassed(s.id);R.firstPass=now&&!was;const opened2=MM_LEVELS.filter(x=>mmOpen(x.n)).length;
    const avgS=R.times.length?R.times.reduce((a,b)=>a+b,0)/R.times.length/1000:0;let medal=0;
    if(s.sprint){S.mmHist[s.id]=(S.mmHist[s.id]||[]).concat(R.ok).slice(-20);medal=medalFor(s,R.ok,0)}
    else if(R.res.length>=10){medal=medalFor(s,R.ok,avgS);if(avgS>0&&R.ok>=8)S.mmT[s.id]=Math.min(S.mmT[s.id]??99,avgS)}
    if(medal)S.mmMed[s.id]=Math.max(S.mmMed[s.id]||0,medal);
    if(now&&!s.sprint&&!S.mmSrs[s.id])S.mmSrs[s.id]={b:0,due:addD(today(),2)};
    mmLine=(now?(was?"Passed again.":"Skill passed!")+(opened2>opened?` Level ${opened2} unlocked: ${esc(MM_LEVELS[opened2-1].name)}.`:""):`Pass mark: ${s.sprint?s.pass+" right":"8/10"}. Your best: ${mmBest(s.id)}.`)+(medal?` ${MEDN[medal]} medal${s.sprint?"":", "+avgS.toFixed(1)+"s average"}.`:!s.sprint&&avgS?` ${avgS.toFixed(1)}s average.`:"")}
  if(R.mode==="mm:sharp"){let adv=0;Object.entries(R.sk||{}).forEach(([id,v])=>{const e=S.mmSrs[id];if(!e||e.due>today())return;if(v[1]&&v[0]/v[1]>=.8){e.b=Math.min((e.b||0)+1,MM_IV.length-1);e.due=addD(today(),MM_IV[e.b]);adv++}else e.due=addD(today(),1)});mmLine=adv?`${adv} skill${adv>1?"s":""} kept sharp and pushed back.`:"Those skills come back tomorrow."}
  if(R.mode==="mm:facts"){const avgS=R.times.length?R.times.reduce((a,b)=>a+b,0)/R.times.length/1000:0;mmLine=`Facts drilled${avgS?", "+avgS.toFixed(1)+"s average":""}. Check the heatmap on the Math page.`}

  if(LT){S.quest.l=Math.max(S.quest.l||0,R.ok);S.best=S.best||{};if(R.ok>(S.best.light||0)){S.best.light=R.ok;R.pb=R.ok>0}S.mmHist.light=(S.mmHist.light||[]).concat(R.ok).slice(-20)}
  checkQuests();checkTiers(true);
  let bonus=0;const d=today(),st=S.streak||{n:0,last:""},daily=st.last!==d;
  if(daily){bonus+=25;const y=new Date();y.setDate(y.getDate()-1);const yd=`${y.getFullYear()}-${String(y.getMonth()+1).padStart(2,"0")}-${String(y.getDate()).padStart(2,"0")}`;st.n=st.last===yd?st.n+1:1;st.last=d;S.streak=st}
  if(perfect)bonus+=R.skill?15:50;if(R.firstPass)bonus+=40;if(passed){bonus+=300;S.bosses[R.area]=d}
  const gain=R.xp+bonus;S.xp=(S.xp||0)+gain;S.stats.rounds=(S.stats.rounds||0)+1;
  const PREV=new Set(S.badges||[]);if(R.mode==="quick")S.stats.desk=(S.stats.desk||0)+1;
  const B=new Set(S.badges||[]);
  B.add("first");if(R.best>=5)B.add("combo5");if(R.best>=10)B.add("combo10");if(perfect)B.add("perfect");
  if(S.streak.n>=3)B.add("days3");if(S.streak.n>=7)B.add("days7");if(S.stats.c>=100)B.add("century");
  if(LT&&R.ok>=20)B.add("light20");
  if(AREAS.some(a=>inArea(a).every(i=>stars(pts(i))===3)))B.add("floor");
  const nb=Object.keys(S.bosses||{}).length;if(nb>=1)B.add("boss");if(nb>=3)B.add("boss3");
  S.badges=[...B];const newB=[...B].filter(b=>!PREV.has(b)).concat(awardBadges(false));
  const total=gain+(R.qx||0);
  S.log=(S.log||[]).concat({at:d,text:`${R.boss?"Boss · ":""}${R.area}: ${R.ok}${L?" right":"/"+n}${passed?" (beaten)":""}`,xp:total}).slice(-60);
  save();
  const Lv=lvl(S.xp),up=Lv>R.L0,lo=need(Lv),hi=need(Lv+1);
  if(up||passed||perfect||R.pb||newB.length){confetti();beep("lvl")}
  const ds=Object.entries(R.delta).filter(([,v])=>v).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,6);
  const weakest=T.map(t=>t[0]).filter(i=>i!=="mm"&&i!=="fi_bps"&&unlocked(i)&&topicOpen(i)).sort((a,b)=>pts(a)-pts(b))[0];
  $("pips").innerHTML=L?"":R.res.map(r=>`<span class="pip ${r?"ok":"no"}"></span>`).join("");$("combo").textContent="";
  $("qcard").innerHTML=`<div class="res"><div class="tp">${esc(R.area)}${R.boss?" boss":""}</div><div class="big">${R.ok}${L?"":"/"+n}</div>${L?"":rankHTML(R.ok/n)}${LT?`<p>${R.pb?"New personal best!":"Best: "+(S.best?.light||0)}</p>`:""}${mmLine?`<p><b>${mmLine}</b></p>`:""}
  ${up?`<div class="lvup">Promoted! You're now ${esc(title(Lv))}</div>`:""}
  ${R.boss?`<p><b>${passed?"Boss beaten. +300 XP":`The boss holds. You need ${Math.ceil(n*0.8)}/${n}.`}</b></p>`:""}
  <p class="xpline"><b class="num">+${total} XP</b> · ${R.xp} from answers${bonus?` · ${bonus} bonus (${[daily?"first round today":"",perfect?"perfect":"",passed?"boss":"",R.firstPass?"skill passed":""].filter(Boolean).join(", ")})`:""}${R.qx?` · ${R.qx} quests`:""} · best combo ${R.best}</p>
  <div class="xpbar dark"><i style="width:${Math.min(100,(S.xp-lo)/(hi-lo)*100)}%"></i></div><p class="note">${hi-S.xp} XP to ${esc(title(Lv+1))}</p>
  ${newB.length?`<p>New badge${newB.length>1?"s":""}: <b>${newB.map(b=>esc(BADGES.find(x=>x[0]===b)[1])).join(", ")}</b></p>`:""}
  ${ds.length?`<ul class="deltas">${ds.map(([t,v])=>`<li><span>${esc(TOP[t]?.name||t)}</span><b class="${v>0?"up":"down"}">${v>0?"▲ +":"▼ "}${Math.round(v)}%</b></li>`).join("")}</ul>`:""}
  ${weakest?`<p class="note">Weakest topic right now: <b>${esc(TOP[weakest].name)}</b> (${esc(TOP[weakest].area)})</p>`:""}
  <div class="btns" style="justify-content:center"><button class="go" id="again">Play again</button><button class="go alt" id="home2">Back to tower</button></div></div>`;
  R=null;
}
async function save(){
  try{localStorage.setItem("tt-save",JSON.stringify(S))}catch(e){}
  if(!ref)return;
  try{await ref.set(JSON.parse(JSON.stringify(S)))}catch(e){$("saveNote").textContent="Couldn't sync this round. It's kept on this device for now."}
}
function home(){clearInterval(tick);LS=null;const had=R&&R.res.length;document.body.classList.remove("playing","sg-run","tt-run");$("wkscene")?.remove();R=null;if(had)save();render()}

let CUR=null,SAMPLE=null,TUT=null;
(async()=>{try{SAMPLE=window.claude?await window.claude.use("sample"):null}catch(e){SAMPLE=null}})();
function tutorPrompt(c){if(c.concept)return `You are a patient finance tutor teaching a college student who is a complete beginner on this topic and is prepping for sales & trading interviews.
Topic: ${c.topic}
Concept: ${c.q}
What they just read:
${c.body}
They're still confused. Re-explain the core idea a different way, ideally with an everyday analogy.
How to reply: keep it SHORT and simple. First reply is 2–3 plain sentences, under 60 words, like a friend explaining it in person. No jargon unless you define it in a few words. Plain text only, no headings, bullets or bold. For every later reply, stay under 70 words unless the student asks for more detail, an example or a deeper explanation; then you can go up to 180 words.`;
return `You are a sharp, friendly sales & trading desk mentor helping a college student prep for finance interview technicals. Explain this quiz question so it really clicks.
Topic: ${c.topic}
Question: ${c.q}
Correct answer: ${c.right}
Student's answer: ${c.picked}
Short explanation they already saw: ${c.why}
Give the core intuition in plain words, and if they were wrong, say in one sentence why their answer doesn't work.
How to reply: keep it SHORT and simple. First reply is 2–3 plain sentences, under 60 words, like a friend explaining it in person. No jargon unless you define it in a few words. Plain text only, no headings, bullets or bold. For every later reply, stay under 70 words unless the student asks for more detail, an example or a deeper explanation; then you can go up to 180 words.`}
function tlog(){$("tlog").innerHTML="";TUT.msgs.forEach((m,i)=>{if(i===0)return;const d=document.createElement("div");d.className="m "+(m.role==="user"?"user":"bot");d.textContent=m.content;$("tlog").appendChild(d)});$("tlog").scrollTop=1e9}
async function tAsk(text){
  if(!TUT||TUT.busy)return;
  TUT.msgs.push({role:"user",content:text});tlog();
  if(!SAMPLE){$("tnote").textContent="The in-game tutor isn't available here. Use Copy for chat and paste it into Claude.";return}
  TUT.busy=true;$("tin").disabled=true;
  const d=document.createElement("div");d.className="m bot";d.textContent="Thinking…";$("tlog").appendChild(d);
  try{const r=await SAMPLE(TUT.msgs,{onText:({text})=>{d.textContent=text;$("tlog").scrollTop=1e9},cache:false});d.textContent=r.text;TUT.msgs.push({role:"assistant",content:r.text});$("tchips").hidden=false}
  catch(e){d.textContent=e&&e.code==="rate_limited"?"Too many questions at once. Wait a minute and try again.":"Couldn't reach the tutor. Use Copy for chat instead.";TUT.msgs.pop()}
  TUT.busy=false;$("tin").disabled=false;$("tin").focus();
}
function openTutor(c){TUT={c,msgs:[],busy:false};S.stats=S.stats||{};S.stats.tut=(S.stats.tut||0)+1;if(awardBadges(true).length||S.stats.tut===1)save();$("tq").textContent=c.q;$("tlog").innerHTML="";$("tchips").hidden=true;$("tnote").textContent="";$("tutor").hidden=false;
  TUT.msgs.push({role:"user",content:tutorPrompt(c)});
  if(SAMPLE){TUT.msgs.pop();TUT.first=true;tAskFirst()}else{$("tnote").textContent="The in-game tutor isn't available here. Use Copy for chat and paste it into Claude."}
  $("tin").focus()}
async function tAskFirst(){TUT.msgs.push({role:"user",content:tutorPrompt(TUT.c)});TUT.busy=true;const d=document.createElement("div");d.className="m bot";d.textContent="Thinking…";$("tlog").appendChild(d);
  try{const r=await SAMPLE(TUT.msgs,{onText:({text})=>{d.textContent=text;$("tlog").scrollTop=1e9},cache:false});d.textContent=r.text;TUT.msgs.push({role:"assistant",content:r.text});$("tchips").hidden=false}
  catch(e){d.textContent=e&&e.code==="rate_limited"?"Too many questions at once. Wait a minute and try again.":"Couldn't reach the tutor. Use Copy for chat instead."}
  TUT.busy=false}
function closeTutor(){$("tutor").hidden=true;TUT=null;$("next")?.focus()}
$("tform").addEventListener("submit",e=>{e.preventDefault();const v=$("tin").value.trim();if(!v)return;$("tin").value="";tAsk(v)});
document.addEventListener("click",e=>{
  if(e.target.id==="tutor"){closeTutor();return}
  const tid=e.target.closest("button")?.id;
  if(tid==="tclose"){closeTutor();return}
  const tc=e.target.closest("[data-tq]");if(tc&&TUT){tAsk(tc.dataset.tq);return}
  if(tid==="tcopy"&&TUT){const c=TUT.c;const txt=c.concept?`I'm learning "${c.q}" (${c.topic}) from scratch and still don't get it. Explain it to me like a beginner. Here's what the game said:\n${c.body}`:`Explain this technicals question deeper for me:\nQ: ${c.q}\nMy answer: ${c.picked}\nCorrect: ${c.right}\nWhat the game said: ${c.why}`;navigator.clipboard?.writeText(txt).then(()=>$("tnote").textContent="Copied. Paste it into your Claude chat.",()=>$("tnote").textContent="Couldn't copy. Select the question above instead.");return}
  if(tid==="deeper"&&CUR){openTutor(CUR);return}
  const mb=e.target.closest("[data-m]");if(mb){const m=(S.misses||[])[+mb.dataset.m];if(m)openTutor({q:m.q,right:m.a,why:(Q.find(x=>x[2]===m.q)||[])[4]||LQ.get(m.q)?.qq[2]||m.x?.why||"",topic:LQ.get(m.q)?.tn||m.x?.tn||TOP[m.t]?.name||m.t,picked:"(missed it in an earlier round)"});return}
});
document.addEventListener("click",e=>{
  if(!$("tutor").hidden)return;
  if(e.target.closest("#closefloor")){sel=null;render();return}
  const f=e.target.closest(".floor");if(f){sel=sel===f.dataset.a?null:f.dataset.a;render();if(!sel)return;document.querySelector(".floor.sel").scrollIntoView({behavior:"smooth",block:"start"});return}
  const c=e.target.closest(".ch button");if(c&&R&&!c.disabled){answer(+c.dataset.c);return}
  const pk=e.target.closest("[data-perk]");if(pk&&R?.siege){siegePerk(pk.dataset.perk);return}
  const mmb=e.target.closest("[data-mm]");if(mmb&&!R){start("mm:"+mmb.dataset.mm);return}
  if(!R&&!LS){
    const g=e.target.closest("[data-go]");if(g){go(g.dataset.go,true);return}
    const tw=e.target.closest("[data-tower]");if(tw){sel=tw.dataset.tower;render();go("tower",true);return}
    const sgb=e.target.closest("[data-sg]");if(sgb){siegeUi(sgb.dataset.sg);return}
    const lm=e.target.closest("[data-lmore]");if(lm){lessonMore=!lessonMore;renderLessons();return}
    const la=e.target.closest("[data-larea]");if(la){lessonArea=la.dataset.larea;renderLessons();return}
    const fl=e.target.closest("[data-floor]");if(fl){sel=fl.dataset.floor;start("floor");return}
    const ac=e.target.closest("[data-act]");if(ac){const a=ac.dataset.act;if(a==="review")startReview();else if(a==="light")start("lightning");else if(a==="here")startHere();else if(a==="desk")start("quick");else if(a==="sharp"){if(dueSkills().length)start("mm:sharp");else toast("No skills due yet.")}else if(a==="facts")start("mm:facts");return}
    const ob=e.target.closest("[data-open]");if(ob){sel=ob.dataset.open;go("tower");render();setTimeout(()=>document.querySelector(".floor.sel")?.scrollIntoView({block:"start"}),60);return}
    const ma=e.target.closest("[data-missall]");if(ma){missAll=!missAll;renderPages();return}
    const bt=e.target.closest("[data-bt]");if(bt){badgeTab=bt.dataset.bt;renderBadges();return}
    const ct=e.target.closest("[data-cat]");if(ct){revCat=ct.dataset.cat;renderPages();return}
    const sh=e.target.closest("[data-show]");if(sh){const a=sh.closest("li").querySelector(".mans");a.hidden=!a.hidden;sh.textContent=a.hidden?"Show answer":"Hide answer";return}
  }
  const id=e.target.closest("button")?.id;
  if(id==="play")start("floor");else if(id==="boss")start("boss");else if(id==="quick")start("quick");else if(id==="light")start("lightning");
  else if(id==="lpractice")lessonPractice();else if(id==="life")lifeline();else if(id==="sgskip")siegeSkip();else if(id==="idk")answer(-2);else if(id==="next")next();else if(id==="again")start(last);else if(id==="home2"||id==="quit")home();
  else if(id==="mute"){muted=!muted;try{localStorage.setItem("tt-mute",muted?"1":"0")}catch(e){}render()}
});
document.addEventListener("keydown",e=>{
  if(!$("tutor").hidden){if(e.key==="Escape")closeTutor();return}
  if(!document.body.classList.contains("playing")||!R)return;
  const k=e.key;if(R.qs[R.i]?.sa&&!R.locked)return;if(!R.locked&&/^[1-4]$/.test(k)){const b=document.querySelector(`.ch button[data-c="${+k-1}"]`);if(b&&!b.disabled)answer(+k-1)}
  else if(!R.locked&&(k==="0"||k==="?"))answer(-2)
  else if(R.locked&&!R.primer&&k==="Enter"&&!R.timed&&document.activeElement?.id!=="next"){e.preventDefault();next()}
});
const unlocked=t=>!LOCK[t]||(S.learned||[]).includes(t);
const needsPrimer=t=>!!PRIMER[t]&&!(S.learned||[]).includes(t)&&pts(t)<=20;
const lessonDone=k=>(S.lessons||{})[k]||0;
// Units finished before a topic was added still count: learn it and start it at 55%
// Questions reworded to stand on their own (old text → new), so saved misses keep working
const QREN={"That same bond, held to maturity, pays back:": "A $1,000 face bond with a 5% coupon was bought for $900. Held to maturity, it pays back:", "Same maturity. Which has the higher duration?": "Several bonds all mature in 10 years. Which has the highest duration?", "Same $10 depreciation increase. Ending cash changes by:": "Depreciation rises by $10 with a 25% tax rate. Ending cash changes by:", "That machine (book value $20) sells for $40. Gain or loss?": "A machine with a $20 book value sells for $40. Gain or loss?", "Where does the $20 gain show on the income statement?": "A machine with a $20 book value sells for $40. Where does the $20 gain show on the income statement?", "On the cash flow statement, the $20 gain is:": "A machine with a $20 book value sells for $40. On the cash flow statement, the $20 gain is:", "The full $40 sale price appears in:": "A machine with a $20 book value sells for $40. The full $40 of cash appears in:", "Same scenario. Cash from operations changes by:": "Depreciation goes up $10, tax rate 25%. Cash from operations changes by:", "Same scenario. PP&E changes by:": "Depreciation goes up $10, tax rate 25%. PP&E changes by:", "Same scenario. Total assets change by:": "Depreciation goes up $10, tax rate 25%. Total assets change by:", "Same scenario. What balances it on the other side?": "Depreciation goes up $10, tax rate 25%. Assets fall $7.50. What balances it on the other side?", "Same quote. You sell. You receive:": "A bond is quoted 98 bid / 100 ask. You want to sell. You receive:", "Same maturity. Which has the highest duration?": "Four bonds all mature in 20 years. Which has the highest duration?"};
function creditLessons(){let ch=false;(S.misses||[]).forEach(m=>{if(QREN[m.q]){m.q=QREN[m.q];ch=true}});Object.entries(LESSONS).forEach(([k,L])=>L.units.slice(0,lessonDone(k)).forEach(u=>u.topics.forEach(t=>{if(!(S.learned||[]).includes(t)){S.learned=[...(S.learned||[]),t];S.topics=S.topics||{};S.topics[t]=Math.max(pts(t),55);ch=true}})));if(migrate())ch=true;if(checkTiers(true).length)ch=true;return ch}
let LS=null;
const NEED={"Most bonds trade:":5,"Who brings a new bond issue to market?":2,"A preliminary prospectus is nicknamed a:":2,"After a bond is sold, who pays the coupons and keeps the records for the issuer?":2,"The firm that risks its own capital holding bonds in inventory is a:":5,"Buying a bond online, the dealer markup is usually:":5,"At any maturity, Treasuries yield less than corporates mainly because they are:":6,"A 5¼% coupon bond pays how many dollars of interest a year?":4,"A 7% coupon bond pays semiannually. How many dollars per payment?":4,"A bond is quoted at 97. What does one bond cost, in dollars?":7,"You buy a 6% bond exactly 3 months after its last coupon. How much accrued interest do you pay the seller, in dollars?":7,"You paid $1,080 for a bond that gets called at par. Principal lost per bond, in dollars?":8,"Yields move from 6.00% to 6.12%. How many basis points is that?":9};
const taught=q=>{const n=NEED[q];if(n&&lessonDone("bonds")<n)return false;const t=TAUGHT.get(q);return !t||lessonDone(t.k)>t.u};
let lessonArea=null,lessonMore=false;
function renderLessons(){
  const ent=Object.entries(LESSONS),areas=AREAS.filter(a=>ent.some(([k,L])=>L.area===a));
  if(!lessonArea||!areas.includes(lessonArea)){const g=nextLesson();lessonArea=g?g[1].area:areas[0]}
  const nl=nextLesson(lessonArea);
  const row=(k,L)=>{const n=L.units.length;
    if(!lessonOpen(k))return `<div class="lrow lock"><div class="lmain"><b>🔒 ${esc(L.name)}</b><span class="note">${unlockHow(L.area,L.tier)}</span></div></div>`;
    const d=Math.min(lessonDone(k),n),all=d>=n;
    return `<div class="lrow"><div class="lmain"><b>${esc(L.name)}</b><span class="note">${esc(L.blurb)}</span>
      <div class="lbar"><i style="width:${d/n*100}%"></i></div><span class="note">${all?`All ${n} units done`:`${d} of ${n} done · Next: ${esc(L.units[d].title)}`}</span>
      <details class="ulist"><summary>See all ${n} units</summary><ol class="units">${L.units.map((u,i)=>`<li><button class="unit ${i<d?"done":i===d?"cur":"locked"}" data-lesson="${k}" data-unit="${i}" ${i>d?"disabled":""}><span class="un num">${i<d?"✓":i+1}</span><span>${esc(u.title)}</span>${i>d?`<span class="note">Locked</span>`:""}</button></li>`).join("")}</ol></details></div>
      <button class="go${all?" alt":""}" data-lesson="${k}" data-unit="${all?0:d}">${all?"Review":d?"Continue":"Start"}</button></div>`};
  const nu=nl?Math.min(lessonDone(nl[0]),nl[1].units.length-1):0;
  const next=nl?`<div class="lnext"><div><span class="tag">Up next in ${esc(lessonArea)}</span><b>${esc(nl[1].name)} · unit ${nu+1}</b><span class="note">${esc(nl[1].units[nu].title)}</span></div><button class="go" data-lesson="${nl[0]}" data-unit="${nu}">${nu?"Continue":"Start"}</button></div>`:"";
  const chip=a=>{const ls=ent.filter(([k,L])=>L.area===a),tot=ls.reduce((t,[k,L])=>t+L.units.length,0),dn=ls.reduce((t,[k,L])=>t+Math.min(lessonDone(k),L.units.length),0);
    return `<button class="chipb lchip" role="tab" data-larea="${esc(a)}" aria-pressed="${a===lessonArea}">${esc(a)}<small>${dn}/${tot}</small></button>`};
  const MAINA=["Sales & Trading","Fixed Income","Macro & Fed","Careers"],mainA=areas.filter(a=>MAINA.includes(a)||a===lessonArea),moreA=areas.filter(a=>!mainA.includes(a)),trk=moreA.filter(a=>a==="Asset Management"||a==="Wealth Management"),oth=moreA.filter(a=>!trk.includes(a));
  const chips=`<div class="lchips" role="tablist" aria-label="Choose an area">${mainA.map(chip).join("")}${moreA.length?`<button class="chipb" data-lmore="1" aria-expanded="${lessonMore}">More ${lessonMore?"▴":"▾"}</button>`:""}</div>${lessonMore&&moreA.length?`<div class="lmorebox">${trk.length?`<div class="fgrp">CAREER TRACKS</div><div class="lchips">${trk.map(chip).join("")}</div>`:""}${oth.length?`<div class="fgrp">OTHER</div><div class="lchips">${oth.map(chip).join("")}</div>`:""}</div>`:""}`;
  const tiers=[...new Set(ent.filter(([k,L])=>L.area===lessonArea).map(([k,L])=>L.tier))].sort((x,y)=>x-y);
  const t1="";
  const body=t1+tiers.map(n=>`<div class="ltier"><span class="tag">Tier ${n} · ${esc(tierName(lessonArea,n))}${n>tierOpenN(lessonArea)?" · locked":""}</span></div>${ent.filter(([k,L])=>L.area===lessonArea&&L.tier===n).map(([k,L])=>row(k,L)).join("")}`).join("");
  $("lessons").innerHTML=next+chips+body;
}
function startLesson(k,u){
  const unit=LESSONS[k]?.units[u];if(!unit||u>lessonDone(k)||!lessonOpen(k))return;migrate();
  clearInterval(tick);R=null;
  LS={k,u,phase:"teach",card:0,queue:shuffle(unit.qs.map((_,i)=>i)),missed:new Set(),reread:false};
  document.body.classList.add("playing");scrollTo({top:0});lshow();
}
function lshow(){
  const L=LESSONS[LS.k],unit=L.units[LS.u];
  $("qArea").textContent=`${L.name} lesson · Unit ${LS.u+1} of ${L.units.length}`;$("combo").textContent="";
  if(LS.phase==="teach"){
    $("pips").innerHTML=unit.teach.map((_,i)=>`<span class="pip ${i<LS.card?"ok":i===LS.card?"now":""}"></span>`).join("");
    const [h,b]=unit.teach[LS.card],lastC=LS.card===unit.teach.length-1;
    $("qcard").innerHTML=`<div class="tp">${esc(unit.title)} · part ${LS.card+1} of ${unit.teach.length}</div><h3>${esc(h)}</h3><div class="lbody">${esc(b)}</div>
    <div class="btns" style="margin-top:20px">${LS.card?`<button class="go alt" id="lprev">Back</button>`:""}<button class="go" id="lnext">${lastC?(LS.reread?"Back to the quiz":"Start the quiz"):"Next"} ↵</button><button class="go alt" id="askc">Still confused? Ask the mentor</button></div>`;
    $("lnext").focus();return;
  }
  const total=unit.qs.length,idx=LS.queue[0],qq=unit.qs[idx];
  $("pips").innerHTML=`<span class="lscore">${total-LS.queue.length} of ${total} mastered</span>`;
  LS.cur={q:qq[0],right:qq[1][0],ch:shuffle(qq[1]),why:qq[2]};LS.locked=false;
  $("qcard").innerHTML=`<div class="qmeta"><span class="tp">${esc(unit.title)} · quiz${LS.missed.has(idx)?" · second try":""}</span><button class="life" id="reread">Reread lesson</button></div><h3>${esc(LS.cur.q)}</h3><div class="ch">${LS.cur.ch.map((c,i)=>`<button data-c="${i}"><kbd>${i+1}</kbd><span>${esc(c)}</span></button>`).join("")}</div><button class="idk" id="idk">I don't know <kbd>0</kbd></button><div class="why" id="why"></div><p class="hint">Get every question right to finish the unit. Misses come back at the end.</p>`;
}
function lanswer(k){
  if(!LS||LS.phase!=="quiz"||LS.locked)return;LS.locked=true;
  const c=LS.cur,ok=k>=0&&c.ch[k]===c.right,idk=k===-2;$("idk")?.remove();
  document.querySelectorAll(".ch button").forEach((b,i)=>{b.disabled=true;if(c.ch[i]===c.right)b.classList.add("right");else if(i===k)b.classList.add("wrong")});
  const idx=LS.queue.shift();
  if(ok)beep("ok");else{if(!idk)beep("no");LS.queue.push(idx);LS.missed.add(idx)}
  if(!ok){S.misses=(S.misses||[]).filter(m=>m.q!==c.q);S.misses.push({t:LQ.get(c.q)?.t||QT.get(c.q)||LFB[LS.k],q:c.q,a:c.right,at:today(),n:0,due:addD(today(),1),ls:LS.k,src:"Lesson"});S.misses=S.misses.slice(-150);save()}
  CUR={q:c.q,right:c.right,why:c.why,topic:LESSONS[LS.k].name+" lesson: "+LESSONS[LS.k].units[LS.u].title,picked:k>=0?c.ch[k]:idk?"I don't know":"",ok};
  $("why").innerHTML=`<b style="color:var(--${ok?"good":"bad"})">${ok?pick(["Correct.","Nailed it.","That's it."]):idk?"Good call not guessing.":"Not quite."}</b> ${esc(c.why)}${ok?"":` <span class="note">This one comes back at the end, and in your Daily desk from tomorrow.</span>`}<div class="btns" style="margin-top:12px"><button class="go" id="lnext">${LS.queue.length?"Next":"Finish unit"} ↵</button><button class="go alt" id="deeper">Explain deeper</button></div>`;
  $("why").classList.add("show");$("lnext").focus();
}
function lnext(){
  if(!LS)return;const unit=LESSONS[LS.k].units[LS.u];
  if(LS.phase==="teach"){if(LS.card<unit.teach.length-1)LS.card++;else{LS.phase="quiz";LS.reread=false}lshow()}
  else if(LS.phase==="quiz"&&LS.locked){if(LS.queue.length)lshow();else lfinish()}
}
function lfinish(){
  const L=LESSONS[LS.k],unit=L.units[LS.u],first=LS.u>=lessonDone(LS.k),L0=lvl(S.xp||0),clean=!LS.missed.size;let gain=0,newBadge="";
  LS.phase="done";
  if(first){
    S.lessons=Object.assign({},S.lessons||{},{[LS.k]:LS.u+1});gain=60+(clean?20:0);S.xp=(S.xp||0)+gain;
    S.learned=[...new Set([...(S.learned||[]),...unit.topics])];
    const last=LS.u===L.units.length-1;unit.topics.forEach(t=>{S.topics[t]=Math.max(pts(t),last?75:55)});
    if(last&&L.badge&&!(S.badges||[]).includes(L.badge)){S.badges=[...(S.badges||[]),L.badge];newBadge=BADGES.find(b=>b[0]===L.badge)?.[1]||""}
    unit.topics.forEach(srsEnter);checkTiers(true);awardBadges(true);
    S.log=(S.log||[]).concat({at:today(),text:`Lesson · ${L.name}: ${unit.title}`,xp:gain}).slice(-60);
    save();
  }
  confetti();beep("lvl");
  LS.pt=unit.topics.filter(t=>walkRows(t).length);
  const nextU=LS.u+1<L.units.length?LS.u+1:null,Lv=lvl(S.xp||0),tnames=unit.topics.map(t=>TOP[t]?.name).filter(Boolean);
  $("pips").innerHTML="";
  $("qcard").innerHTML=`<div class="res"><div class="tp">${esc(L.name)} lesson · Unit ${LS.u+1} of ${L.units.length}</div><div class="big" style="font-size:clamp(32px,6vw,50px)">Unit mastered</div><p>${esc(unit.title)}${clean?" · no misses":""}</p>
  ${first?`<p class="xpline"><b class="num">+${gain} XP</b>${clean?" · includes +20 for a clean run":""}</p>`:`<p class="note">Review complete. XP is only given the first time.</p>`}
  ${Lv>L0?`<div class="lvup">Promoted! You're now ${esc(title(Lv))}</div>`:""}
  ${newBadge?`<div class="lvup">${esc(L.name)} lesson complete · badge: ${esc(newBadge)}</div>`:""}
  ${first&&tnames.length?`<p class="note">Unlocked in your tower rounds: ${esc(tnames.join(", "))}</p>`:""}
  ${tnames.length?`<p class="note"><b>These topics come back for review tomorrow</b> (${esc(tnames.join(", "))}). Seeing them again on a schedule is what makes them stick.</p>`:""}
  <div class="btns" style="justify-content:center">${nextU!==null?`<button class="go" data-lesson="${LS.k}" data-unit="${nextU}">Next unit: ${esc(L.units[nextU].title)}</button>`:""}${LS.pt.length?`<button class="go" id="lpractice">Practice this now</button>`:""}<button class="go alt" id="home2">Back to tower</button></div></div>`;
}
function primeGo(){if(!R)return;const q=R.qs[R.i];q.primed=true;S.learned=[...new Set([...(S.learned||[]),q.t])];srsEnter(q.t);show()}
document.addEventListener("click",e=>{
  if(!$("tutor").hidden)return;
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.lesson){startLesson(b.dataset.lesson,+b.dataset.unit);return}
  if(LS){const c=e.target.closest(".ch button");if(c&&!c.disabled){lanswer(+c.dataset.c);return}
    if(b.id==="lnext")lnext();else if(b.id==="lprev"){LS.card=Math.max(0,LS.card-1);lshow()}else if(b.id==="idk")lanswer(-2);
    else if(b.id==="reread"){LS.phase="teach";LS.card=0;LS.reread=true;lshow()}
    else if(b.id==="askc"){const [h,body]=LESSONS[LS.k].units[LS.u].teach[LS.card];openTutor({concept:true,q:h,body,topic:LESSONS[LS.k].name+" lesson"})}
    return}
  if(R){if(b.id==="primed")primeGo();else if(b.id==="askp"){const q=R.qs[R.i];openTutor({concept:true,q:TOP[q.t].name,body:PRIMER[q.t],topic:TOP[q.t].area})}else if(b.id==="showc"){const c=$("concept");if(c)c.hidden=!c.hidden}}
});
document.addEventListener("keydown",e=>{
  if(!$("tutor").hidden)return;
  if(LS){if(LS.phase==="quiz"&&!LS.locked){if(/^[1-4]$/.test(e.key))lanswer(+e.key-1);else if(e.key==="0"||e.key==="?")lanswer(-2)}
    else if(e.key==="Enter"&&document.activeElement?.id!=="lnext"&&(LS.phase==="teach"||LS.locked)){e.preventDefault();lnext()}}
  else if(R&&R.primer&&e.key==="Enter"&&document.activeElement?.id!=="primed"){e.preventDefault();primeGo()}
});

document.addEventListener("submit",e=>{if(e.target.id!=="saform")return;e.preventDefault();if(!R||R.locked)return;const q=R.qs[R.i],v=$("sain").value;if(!v.trim()){$("sain").focus();return}R.given=v.trim();answer(checkSA(q.sa,v)?-9:-8)});
document.addEventListener("click",e=>{if(!R||R.locked||!$("tutor").hidden)return;const id=e.target.closest("button")?.id;const q=R.qs[R.i];
  if(id==="reveal"){clearInterval(tick);$("revealbox").innerHTML=`<div class="sa-ans">${esc(q.right)}</div><p class="note" style="margin:8px 0">Did you get it?</p><div class="btns"><button class="go" id="sg1">I got it</button><button class="go alt" id="sg0">I missed it</button></div>`;$("sg1").focus()}
  else if(id==="sg1"){R.given="(said they got it)";answer(-9)}else if(id==="sg0"){R.given="(said they missed it)";answer(-8)}});
sky();

try{const l=JSON.parse(localStorage.getItem("tt-save")||"null");if(l&&typeof l==="object")S=Object.assign(S,l)}catch(e){}
creditLessons();
render();go(location.hash.slice(1)||"home");
const skyRO=new ResizeObserver(()=>drawSky());skyRO.observe($("hSky"));
$("saveNote").textContent="Connecting your save…";
(async()=>{
  try{
    const u=window.claude&&await window.claude.use("db");
    if(!u){$("saveNote").textContent="Progress saves on this device only.";return}
    db=u;ref=db.doc("game/save");
    let got=false;const to=setTimeout(()=>{if(!got)$("saveNote").textContent="Save is slow to load. Progress is kept on this device meanwhile."},10000);
    ref.onSnapshot(snap=>{got=true;clearTimeout(to);
      const v=snap&&(typeof snap.data==="function"?snap.data():snap.data);
      if(v&&typeof v==="object"&&!R){S=Object.assign({xp:0,topics:{},streak:{n:0,last:""},badges:[],bosses:{},log:[],misses:[],stats:{a:0,c:0,rounds:0}},JSON.parse(JSON.stringify(v)));const mig=creditLessons();render();if(mig)save()}
      $("saveNote").textContent="Progress syncs to your account. Claude can add XP from chat drills.";
    },err=>{got=true;clearTimeout(to);$("saveNote").textContent="Progress saves on this device only."});
  }catch(e){$("saveNote").textContent="Progress saves on this device only."}
})();
if(window.__TT_TEST)window.__tt={getS:()=>S,setS:v=>{S=v},T,TOP,Q,LESSONS,LOCK,AREAS,MMS,MM_LEVELS,TAUGHT,QMAP,buildRound,start,show,answer,next,finish,startLesson,lshow,lanswer,lnext,lfinish,render,renderPages,creditLessons,checkTiers,reviewSets,upNext,dueTopics,dueSkills,missCorrect,srsAnswer,inArea,allInArea,avg,tierAvg,mmHTML,mmExtra,renderLessons,pts,addD,today,getR:()=>R,getLS:()=>LS,setSel:v=>{sel=v},startHere,tierLadder,migrate,taught,lessonDone,BADGE_DEFS,awardBadges,primeGo};
}
