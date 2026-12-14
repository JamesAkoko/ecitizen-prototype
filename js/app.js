var IM={ntsa:"assets/ntsa.png",brs:"assets/brs.png",dis:"assets/dis.png",kws:"assets/kws.png",dci:"assets/dci.png",kra:"assets/kra.png",gok:"assets/gok.png",boma:"assets/boma.png",ncpwd:"assets/ncpwd.png",kebs:"assets/kebs.png",nrb:"assets/nrb.png",kecobo:"assets/kecobo.png"};
var A=[
["National Transport and Safety Authority (NTSA)","Apply for and renew a driving licence; manage driving schools.","ntsa","Transport","driving licence license dl",1,"New platform"],
["Directorate of Immigration Services – ePassport & permits","ePassport, temporary permit and other new applications.","dis","Travel & ID","passport epassport permit",1],
["Directorate of Immigration Services – eTA","Check if a visitor is eligible to travel to Kenya.","dis","Travel & ID","eta visa visitor travel",1],
["Kenya Revenue Authority (KRA)","Tax services: returns, PIN and payments.","kra","Business & tax","tax pin returns kra",1],
["Directorate of Criminal Investigations (DCI)","Apply for a police clearance certificate.","dci","Law & parks","police clearance certificate good conduct",1],
["Civil Registration Services","Apply and pay for birth and death registration.","gok","Civil registration","birth death certificate",1],
["Business Registration Service (BRS)","Register and manage a business online.","brs","Business & tax","business company register",0],
["Registrar of Marriages","Marriage registration and other legal services.","gok","Civil registration","marriage certificate wedding",0],
["Boma Yangu","Gateway to the Affordable Housing Program.","boma","Housing & social","housing affordable",0],
["National Council for Persons with Disabilities","Equal opportunities and human rights for persons with disabilities.","ncpwd","Housing & social","disability ncpwd",0],
["National Registration Bureau","Registration of persons, established in 1978.","nrb","Travel & ID","id card national registration",0],
["Kenya Wildlife Service","Explore. Experience. Conserve. Kenya Parks.","kws","Law & parks","park wildlife safari",0],
["Kenya Bureau of Standards (KEBS)","Standards for quality life.","kebs","Business & tax","standards kebs",0],
["Kenya Copyright Board (KECOBO)","Copyright Act 2001 licensing.","kecobo","Business & tax","copyright",0],
["NTSA – previous platform","Statutory body established under the NTSA Act.","ntsa","Transport","ntsa old",0,"Older platform"]];
var C=[["001","Mombasa","c1"],["012","Meru","c12"],["013","Tharaka-Nithi","c13"],["014","Embu","c14"],["034","Kajiado","c34"],["036","Bomet","c36"],["042","Kisumu","c42"]];
var CI={c1:"assets/c1.png",c12:"assets/c12.png",c13:"assets/c13.png",c14:"assets/c14.png",c34:"assets/c34.png",c36:"assets/c36.png",c42:"assets/c42.png"};
var P='fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
var Q=[["Apply for a passport","passport",'<rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="12" cy="11" r="3"/>'],["Driving licence","driving",'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M14 10h4M14 14h4"/>'],["KRA services","kra",'<path d="M6 3h12v18l-6-4-6 4z"/><path d="M9 14l6-6"/>'],["Birth certificate","birth",'<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="2.5"/><path d="M8 17c1-3 7-3 8 0"/>'],["Police clearance","police",'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'],["Register a business","business",'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5h6v3"/>'],["Visit Kenya (eTA)","eta",'<path d="M3 13l18-8-6 15-3-6z"/>'],["Marriage certificate","marriage",'<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/>']];
var $=function(s){return document.querySelector(s)},cat="All",open=0,lang="en",SHOW=6;
var T={sw:{h1:"Huduma za Serikali ya Kenya zimerahisishwa",sub:"Rekodi zako zote za serikali mahali pamoja",signin:"Ingia",reg:"Jisajili",gs:"Anza kutumia eCitizen leo",gsp:"Akaunti moja kwa huduma zote. Jisajili kwa nambari ya kitambulisho.",ag:"Mashirika",co:"Kaunti",ph:"Tafuta huduma, mfano pasipoti",stat:"huduma za serikali kutoka",stat2:"wizara, kaunti, idara na mashirika"}};
var D={};document.querySelectorAll("[data-i]").forEach(function(e){D[e.dataset.i]=D[e.dataset.i]||e.textContent});
function say(m){var t=$("#toast");t.textContent=m;t.style.display="block";clearTimeout(say.t);say.t=setTimeout(function(){t.style.display="none"},2600)}
function card(a){return '<a class="card" href="#" data-n="'+a[0]+'"><span class="lg"><img src="'+IM[a[2]]+'" alt="" loading="lazy"></span><span><h3>'+a[0]+(a[6]?'<span class="tag">'+a[6]+'</span>':'')+'</h3><p>'+a[1]+'</p><span class="go">Open service ↗</span></span></a>'}
function list(){var f=$("#af").value.toLowerCase(),r=A.filter(function(a){return(cat=="All"||a[3]==cat)&&(a[0]+a[1]+a[4]).toLowerCase().indexOf(f)>-1});
 var lim=(open||f||cat!="All")?r.length:SHOW;$("#agencies").innerHTML=r.slice(0,lim).map(card).join("");$("#none").hidden=r.length>0;
 $("#more").hidden=!!(f||cat!="All")||r.length<=SHOW;$("#more").textContent=open?"Show fewer agencies":"Show all "+A.length+" agencies";$("#reset").hidden=!(f||cat!="All")}
var cats=["All"];A.forEach(function(a){if(cats.indexOf(a[3])<0)cats.push(a[3])});
function chips(){$("#chips").innerHTML=cats.map(function(c){return '<button class="chip" aria-pressed="'+(c==cat)+'">'+c+'</button>'}).join("")}
$("#chips").onclick=function(e){if(e.target.className=="chip"){cat=e.target.textContent;chips();list()}};
$("#af").oninput=list;$("#reset").onclick=function(){cat="All";$("#af").value="";chips();list()};
$("#more").onclick=function(){open=!open;list();if(!open)$("#agencies").scrollIntoView()};
$("#agencies").onclick=function(e){var c=e.target.closest(".card");if(c){e.preventDefault();say("Prototype: would open "+c.dataset.n)}};
$("#quick").innerHTML=Q.map(function(q){return '<button data-k="'+q[1]+'"><svg viewBox="0 0 24 24" '+P+'>'+q[2]+'</svg>'+q[0]+'</button>'}).join("");
$("#quick").onclick=function(e){var b=e.target.closest("button");if(!b)return;$("#q").value=b.textContent;sg();$("#q").focus()};
function sg(){var v=$("#q").value.trim().toLowerCase(),u=$("#sugg");if(v.length<2){u.className="";return}
 var r=A.filter(function(a){return(a[0]+a[1]+a[4]).toLowerCase().indexOf(v.split(" ")[0])>-1||(a[4]+a[0]).toLowerCase().indexOf(v)>-1}).slice(0,5);
 u.innerHTML=r.length?r.map(function(a){return '<li><a href="#" data-n="'+a[0]+'">'+a[0]+'<br><small>'+a[1]+'</small></a></li>'}).join(""):'<li class="empty">No match for “'+v.replace(/</g,"")+'”. Try “passport”, “tax” or “birth”.</li>';u.className="on"}
$("#q").oninput=sg;$("#sugg").onclick=function(e){var a=e.target.closest("a");if(a){e.preventDefault();say("Prototype: would open "+a.dataset.n)}};
document.onclick=function(e){if(!e.target.closest(".search"))$("#sugg").className="";if(!e.target.closest("#menu,#mb")){$("#menu").className="";$("#mb").setAttribute("aria-expanded","false")}};
$("#mb").onclick=function(){var o=$("#menu").className=="open";$("#menu").className=o?"":"open";this.setAttribute("aria-expanded",!o)};
$("#a11y").onclick=function(){$("#menu").className="open";$("#mb").setAttribute("aria-expanded","true");$("#fs").focus();return false};
$("#menu").onclick=function(e){if(e.target.tagName=="A"&&e.target.getAttribute("href")=="#")e.preventDefault()};
var sizes=[["Normal","16px"],["Large","19px"],["Extra large","22px"]],si=0,R=document.documentElement;
$("#fs").onclick=function(){si=(si+1)%3;R.style.setProperty("--fs",sizes[si][1]);$("#fsv").textContent=sizes[si][0]};
$("#hc").onclick=function(){var on=R.dataset.hc=="on";R.dataset.hc=on?"":"on";$("#hcv").textContent=on?"Off":"On"};
var ths=[["Auto",""],["Light","light"],["Dark","dark"]],ti=0;$("#th").onclick=function(){ti=(ti+1)%3;ths[ti][1]?R.dataset.theme=ths[ti][1]:R.removeAttribute("data-theme");$("#thv").textContent=ths[ti][0]};
document.querySelectorAll("[data-act]").forEach(function(a){a.onclick=function(e){e.preventDefault();say("Prototype: "+a.dataset.act+" screen would open")}});
$("#lang").onclick=function(){lang=lang=="en"?"sw":"en";R.lang=lang;this.textContent=lang=="en"?"SW":"EN";this.setAttribute("aria-label",lang=="en"?"Change language to Kiswahili":"Change language to English");
 document.querySelectorAll("[data-i]").forEach(function(e){e.textContent=lang=="sw"&&T.sw[e.dataset.i]?T.sw[e.dataset.i]:D[e.dataset.i]});$("#q").placeholder=lang=="sw"?T.sw.ph:"Search a service, e.g. passport"};
function cr(all){$("#cgrid").innerHTML=C.map(function(c){return '<a class="card" href="#" data-n="'+c[1]+' County"><span class="lg"><img src="'+CI[c[2]]+'" alt="" loading="lazy"></span><span><h3>'+c[1]+' County</h3><p>County code '+c[0]+'</p></span></a>'}).join("")}
cr();$("#cgrid").onclick=$("#agencies").onclick;$("#cmore").onclick=function(){say("Prototype: full county list (all 47) would open with search")};
chips();list();
