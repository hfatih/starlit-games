(function(){"use strict";var Ai=typeof document<"u"?document.currentScript:null;const xl=48,Ph=1.2,_s=(n,t)=>(n%t+t)%t,gn=(n,t,e)=>n+(t-n)*e;function Dh(n,t,e,i,s){const a=-.5*n+1.5*t-1.5*e+.5*i,r=n-2.5*t+2*e-.5*i,o=(e-n)*.5;return((a*s+r)*s+o)*s+t}function Lh(n){const t=[];let e=0;for(let c=0;c<n.length;c++){const d=[-1,0,1,2].map(h=>n[_s(c+h,n.length)]);for(let h=0;h<xl;h++){const u=h/xl,[f,g,v]=[0,1,2].map(p=>Dh(...d.map(M=>M[p]??0),u)),m=t.at(-1);m&&(e+=Math.hypot(f-m.x,v-m.y,g-m.z)),t.push({x:f,y:v,z:g,length:e})}}const i=t[0],s=t.at(-1);e+=Math.hypot(i.x-s.x,i.y-s.y,i.z-s.z),t.push({...i,length:e});const a=Math.ceil(e/Ph),r=e/a;let o=1;const l=Array.from({length:a},(c,d)=>{const h=d*r;for(;t[o].length<h;)o++;const u=t[o-1],f=t[o],g=(h-u.length)/(f.length-u.length);return{x:gn(u.x,f.x,g),y:gn(u.y,f.y,g),z:gn(u.z,f.z,g)}});for(let c=0;c<a;c++){const d=l[_s(c-1,a)],h=l[(c+1)%a],u=l[c],f=h.x-d.x,g=h.z-d.z,v=Math.hypot(f,g);u.tx=f/v,u.tz=g/v,u.slope=(h.y-d.y)/v}for(let c=0;c<a;c++){const d=l[_s(c-1,a)],h=l[(c+1)%a];l[c].curvature=Math.atan2(h.tx*d.tz-h.tz*d.tx,d.tx*h.tx+d.tz*h.tz)/(2*r)}return{length:e,frames:l,count:a,step:r}}function ir(n,t,e){return(t.end<t.t?n>=t.t||n<=t.end:n>=t.t&&n<=t.end)&&Math.abs(e-t.lane)<=t.width*.5}function Ih(n){const{nodes:t,...e}=n,{length:i,frames:s,count:a,step:r}=Lh(t),{width:o}=e;return e.length=i,e.distanceAt=l=>l*i,e.checkpoints=[.125,.25,.375,.5,.625,.75,.875,1],e.surfaceAt=(l,c=0)=>{const d=_s(l,i)/i;return e.boosts.some(h=>ir(d,h,c))?"boost":e.shortcuts.some(h=>ir(d,h,c))?e.shortcutSurface:Math.abs(c)>o*.5?e.verge:e.zones.find(h=>ir(d,h,c))?.surface??e.surface},e.sample=(l,c=0)=>{const d=_s(l,i)/r,h=Math.floor(d)%a,u=d-Math.floor(d),f=s[h],g=s[(h+1)%a],v=gn(f.tx,g.tx,u),m=gn(f.tz,g.tz,u),p=Math.hypot(v,m),M=v/p,b=m/p;return{x:gn(f.x,g.x,u)+c*b,y:gn(f.y,g.y,u),z:gn(f.z,g.z,u)-c*M,tx:M,tz:b,nx:b,nz:-M,heading:Math.atan2(M,b),curvature:gn(f.curvature,g.curvature,u),slope:gn(f.slope,g.slope,u),width:o,surface:e.surfaceAt(l,c)}},e.map=Array.from({length:128},(l,c)=>{const{x:d,z:h}=s[Math.floor(c*a/128)];return{x:d,z:h}}),e}const Uh={coast:["#6883bf","#ffbb89","#dfac79","#45465c","#f58d7e","#68e6cb","#3298a6","#edab98"],city:["#191b45","#aa527b","#353448","#383856","#fe609b","#53e6f3","#41598a","#665882"],volcano:["#54375b","#e88561","#604448","#383640","#f48557","#ffba51","#fa5e32","#a36361"],crystal:["#232343","#6976a9","#424460","#48485f","#8cafdf","#b99afe","#598fce","#66628c"],garden:["#70aac6","#f8dfbf","#96bb7c","#b49b85","#fad791","#f398a7","#76cada","#b6d9cf"],desert:["#7ab6c3","#ffe3a8","#e6b477","#b48263","#fff1b3","#d97254","#92bfc5","#e5bc8a"],ice:["#578aac","#d3ecdc","#c0dedc","#77a6be","#e5f8e7","#60c9c5","#7497bb","#a8cfda"],cyber:["#172f4d","#3c7798","#274257","#334b60","#43e5bd","#fa8abd","#37a8c3","#447f95"],carnival:["#412d50","#cd828a","#635061","#4b4355","#ffc66d","#ea83ae","#79728e","#9b7889"],forest:["#639ba7","#ecce99","#65895e","#8a7666","#e4bd90","#abe27e","#57938c","#9cbb95"],space:["#101331","#664b81","#515467","#484963","#e2b875","#b2b0ff","#704f85","#5d5579"],stadium:["#526284","#f5a897","#618b7b","#41485b","#f17d78","#68e6cb","#518d94","#b098a2"]};function yl(n){const[t,e,i,s,a,r,o,l]=Uh[n];return{sky:t,horizon:e,ground:i,road:s,curb:a,accent:r,water:o,fog:l}}const kh=[["coast","Günbatımı Sahili","Palmiyeler arasından fener burnuna çıkan sahil yolu.",1,17,[[-76,-52,4],[-76,7,4],[-56,53,5],[-5,74,8],[48,69,11],[83,44,10],[86,8,6],[53,-9,4],[36,-38,4],[69,-72,7],[46,-100,8],[-22,-108,5],[-67,-88,4]],"asphalt","sand","water","water",.455,.61,.79,.41],["city","Işık Bulvarı","Gökdelenlerin arasındaki üst geçitlerde trafiği solla.",3,16,[[-101,-46,10],[-101,28,12],[-90,76,18],[-54,94,20],[-26,69,19],[-30,31,15],[4,27,13],[63,45,22],[102,27,22],[100,-37,16],[73,-76,12],[27,-80,10],[-21,-61,10],[-68,-78,9]],"asphalt","asphalt","asphalt","traffic",.685,.27,.84,.48],["volcano","Kızıl Kaldera","Lav bacalarını geçip krater sırtına tırman.",4,15,[[-94,-55,8],[-84,3,11],[-66,52,22],[-27,84,34],[18,75,37],[42,44,31],[81,52,26],[105,21,15],[86,-23,10],[49,-35,6],[31,-62,15],[-2,-96,20],[-62,-102,11]],"asphalt","dirt","dirt","lava",.375,.72,.49,.2],["crystal","Prizma Mağaraları","Kristal sütunlar arasındaki dar şikanı çöz.",4,14,[[-82,-55,5],[-78,-1,5],[-89,45,7],[-61,76,12],[-28,67,9],[-9,33,5],[18,37,4],[42,79,10],[79,72,12],[96,22,8],[65,-11,4],[84,-53,6],[42,-82,14],[-1,-65,11],[-53,-87,7]],"asphalt","dirt","water","rock",.425,.18,.75,.62],["garden","Bulut Bahçesi","Asma köprülerden çiçekli gök adalarına sıçra.",2,17,[[-79,-41,18],[-74,18,20],[-45,72,31],[4,96,32],[38,69,22],[69,76,25],[96,41,32],[69,6,22],[38,-6,18],[30,-41,18],[55,-68,27],[28,-97,28],[-36,-90,21],[-71,-70,18]],"asphalt","grass","grass","wind",.585,.21,.75,.39],["desert","Kehribar Kumları","Geniş kum virajlarında taş kemerlerin izini sür.",2,20,[[-111,-50,6],[-110,23,7],[-72,74,15],[-15,99,23],[59,92,17],[94,54,11],[112,0,8],[76,-39,12],[29,-21,15],[-1,-39,10],[-4,-83,8],[-62,-107,11],[-99,-87,8]],"dirt","sand","dirt","barrier",.37,.65,.79,.5],["ice","Buzul Zirvesi","Buz gölüne inmeden önce yüksek dağ firketesini dön.",4,16,[[-90,-60,18],[-82,5,24],[-46,68,40],[-3,92,46],[23,75,43],[12,45,32],[-10,23,23],[4,0,15],[44,12,9],[78,41,8],[102,10,7],[82,-50,8],[33,-87,11],[-36,-100,18]],"asphalt","ice","ice","ice",.575,.36,.82,.46],["cyber","Akı Halkası","Manyetik platformların ritmini yakala.",5,16,[[-96,-50,13],[-96,18,15],[-76,62,20],[-48,70,22],[-24,48,15],[11,54,18],[40,86,24],[82,75,22],[103,33,14],[82,-14,16],[55,-45,24],[73,-75,26],[42,-101,18],[-7,-80,12],[-59,-83,12]],"asphalt","asphalt","anti-gravity","platform",.175,.7,.49,.58],["carnival","Ayışığı Panayırı","Dönme dolabın gölgesinde dönen engelleri zamanla.",3,16,[[-89,-41,5],[-82,21,6],[-62,72,8],[-16,83,8],[12,55,7],[48,78,10],[87,61,9],[91,11,5],[65,-17,5],[72,-61,8],[36,-82,10],[5,-55,7],[-28,-77,6],[-72,-81,5]],"asphalt","grass","dirt","spinner",.295,.61,.84,.47],["forest","Yosun Vadisi","Dev ağaçlar ve şelaleler arasındaki köprüleri geç.",3,16,[[-97,-46,7],[-88,11,9],[-58,39,13],[-41,82,18],[-5,98,15],[32,64,8],[67,58,10],[97,22,14],[80,-15,17],[42,-22,15],[24,-48,10],[33,-82,7],[-9,-98,10],[-57,-84,13]],"dirt","grass","mud","water",.265,.66,.82,.2],["space","Yörünge İstasyonu","Gezegen manzaralı halkada yerçekimi geçitlerini kullan.",5,15,[[-104,-51,13],[-104,22,15],[-70,73,23],[-22,91,27],[15,64,19],[5,30,13],[27,9,14],[68,35,23],[105,18,25],[108,-37,20],[68,-76,13],[17,-72,12],[-13,-105,20],[-66,-97,18]],"asphalt","asphalt","anti-gravity","gate",.75,.32,.84,.52],["stadium","Şampiyonlar Stadı","Tribünlerin önünde son şikanı kes ve finişe uzan.",3,19,[[-112,-54,5],[-112,21,5],[-91,74,9],[-41,89,10],[18,86,8],[69,73,8],[103,38,10],[107,-2,8],[83,-28,6],[52,-16,5],[34,-41,5],[67,-72,7],[38,-99,8],[-20,-97,6],[-77,-90,5]],"asphalt","grass","asphalt","barrier",.61,.69,.78,.3]],Ml={coast:1.15,city:1.57,volcano:1,crystal:1,garden:1.45,desert:1,ice:1.25,cyber:1.45,carnival:1.32,forest:1.35,space:1,stadium:1.9},bl={coast:1,city:1,volcano:-1,crystal:1,garden:-1,desert:1,ice:1,cyber:1,carnival:-1,forest:1,space:-1,stadium:-1},Nh={coast:"sand",city:"asphalt",volcano:"dirt",crystal:"water",garden:"grass",desert:"sand",ice:"ice",cyber:"anti-gravity",carnival:"asphalt",forest:"mud",space:"anti-gravity",stadium:"asphalt"},Pe=kh.map(([n,t,e,i,s,a,r,o,l,c,d,h,u,f],g)=>{const v=g%2?-1:1,m=s*.27,p=[.115+g%3*.01,.53+g%4*.015,.89].map((x,A)=>({t:x,end:x+.011,lane:(A===1?-1:1)*v*m,width:s*.33})),M=[h,u].map((x,A)=>({t:x,end:x+.012,lane:m*v*(A?-1:1),width:s*.35,height:2.3})),b=[.076,.355+g%3*.01,.718+g%4*.012].flatMap(x=>[-1,0,1].map(A=>({t:x,lane:A*m}))),_=Array.from({length:5},(x,A)=>{const P=.16+A*.167,E=(A%2?-1:1)*v;return[0,1,2,3].map(T=>({t:P+T*.007,lane:E*(m*.5+T*.38)}))}).flat(),y=[f+.02,.905-g%3*.027].map((x,A)=>({t:x,end:x+.012,lane:m*v*(A?-1:1)*.72,width:2.8+g%3*.4,kind:c,amplitude:c==="traffic"?1.8:m*.67,period:3.6+(g+A)%6*.5,phase:A*1.6+g*.43}));return Ih({id:n,name:t,description:e,difficulty:i,width:s,nodes:a.map(([x,A,P])=>[x*Ml[n],A*Ml[n],P]),surface:r,verge:o,shortcutSurface:l,theme:n,palette:yl(n),music:g,tempo:[116,132,145,104,124,120,109,144,118,106,128,136][g],zones:[{t:f,end:f+.075,lane:n==="ice"||n==="space"||n==="cyber"?0:m*v,width:n==="ice"||n==="space"||n==="cyber"?s:s*.48,surface:Nh[n]}],ramps:M,boosts:p,coins:_,boxes:b,hazards:y,shortcuts:[{t:d,end:d+.049,lane:bl[n]*(s*.54),width:s*.42,speedFactor:1.2}],tokens:[{t:d+.027,lane:bl[n]*(s*.6)}],spectators:[{t:.014,lane:s*.72},{t:.48,lane:-s*.72},{t:.963,lane:s*.72}]})}),An=[["quay","Fener Meydanı","Sahil konteynerlerinin arasındaki açık meydan.","coast",64,[[-19,-17,5],[19,17,5],[-17,21,4],[17,-21,4],[0,0,6]]],["reactor","Akı Reaktörü","Karşılıklı reaktör kuleleri çevresinde düello.","cyber",58,[[0,22,4],[0,-22,4],[22,0,4],[-22,0,4],[-10,-10,3],[10,10,3]]],["observatory","Ay Rasathanesi","Ay üslerinin çevresinde geniş bir çarpışma alanı.","space",70,[[-24,-13,6],[24,-13,6],[0,27,6],[0,0,4],[-31,21,3],[31,21,3]]]].map(([n,t,e,i,s,a],r)=>{const o=(l,c,d)=>Array.from({length:l},(h,u)=>{const f=u*2*Math.PI/l+d;return{x:Math.cos(f)*c,z:Math.sin(f)*c}});return{id:n,name:t,description:e,theme:i,palette:yl(i),radius:s,width:s*2,music:12+r,tempo:140+r*4,obstacles:a.map(([l,c,d])=>({x:l,z:c,r:d,radius:d})),boxes:o(9,s*.62,r*.19),coins:o(12,s*.79,.2),spawns:o(12,s*.84,Math.PI/2)}}),Sl=([n,t,e,i,s,a,r,o])=>({speed:n,acceleration:t,handling:e,weight:i,traction:s,drift:a,turbo:r,offroad:o}),Ke=[["nova","Nova","Dengeli","Turkuaz kasklı bir tilki pilot. Son viraja kadar çizgisini korur.","#5ce7cf","#fc826b","fox","pointed","amber",0,[7,7,7,5,7,7,6,5]],["piko","Piko","Hızlanma","Şakacı bir çöl faresi. Kalkıştaki boşluğu hiç kaçırmaz.","#f5a06c","#fae1aa","mouse","round","clear",0,[6,10,7,3,6,6,6,7]],["mera","Mera","Yol tutuş","Kıyıdan gelen su samuru, dar geçitlerin ustası.","#539fba","#f4dec0","otter","round","clear",0,[5,7,10,4,9,8,4,6]],["tor","Tor","Ağır sıklet","Uysal bir bazalt devi. Temas yarışlarında yerini korur.","#797993","#e9aa6b","golem","flat","amber",0,[8,4,4,10,9,5,6,7]],["volta","Volta","Hız","Yörünge kuryesi. Düzlüklerde cesur seçimler yapar.","#926fe0","#b4efe6","android","antenna","mint",110,[10,6,5,5,5,7,7,4]],["misk","Misk","Arazi","Gözü pek bir dağ keçisi. Çamurlu kestirmeleri seçer.","#bc8a72","#e6df9b","ibex","horns","amber",120,[6,6,6,7,8,6,5,10]],["luma","Luma","Yol tutuş","Kristal pilot, dönüşlerde küçük düzeltmelerle parıldar.","#b798ef","#a2f7e3","crystal","spikes","mint",155,[6,6,9,4,8,10,5,4]],["kora","Kora","Ağır sıklet","Mekanik bir kaplumbağa. Rakiplerine yer bırakmaz.","#63ac8b","#f0c36c","turtle","flat","amber",165,[8,3,5,10,8,6,8,6]],["zenit","Zenit","Hız","Dikkatli bir şahin. Geçiş için uzun düzlükleri bekler.","#d88f7c","#fff1c4","hawk","crest","dark",180,[10,5,6,5,5,8,6,4]],["tika","Tika","Hızlanma","Anteni sürekli titreşen bir pit robotu. Hızla toparlanır.","#77b9ce","#f4cb78","robot","antenna","mint",190,[6,9,8,3,6,6,9,4]],["poyraz","Poyraz","Arazi","Kutup tavşanı. Buzda bile dengeli bir çizgi çizer.","#a6d5e0","#d8b0cb","hare","long","clear",205,[6,7,6,4,10,6,4,10]],["vega","Vega","Dengeli","Gece vardiyası kaptanı. Hızını doğru ana saklar.","#e886a0","#7fddd1","pilot","fins","gold",225,[7,6,7,6,6,8,8,5]]].map(([n,t,e,i,s,a,r,o,l,c,d],h)=>({id:n,name:t,className:e,description:i,color:s,accent:a,shape:r,ears:o,visor:l,price:c,stats:Sl(d),fur:["#c67b4c","#a97e54","#886c52","#797993","#777d98","#a28164","#b798ef","#7d9d77","#a07157","#90a2af","#e6e8d9","#bf8b77"][h],pose:h,victory:h,defeat:h,voice:285+h*67%410,ai:{aggression:.28+h*19%61/100,risk:.25+h*31%67/100,usage:.32+h*13%55/100,overtake:h%2?-1:1,style:["smooth","attack","technical","power","patient","explorer"][h%6]}})),We=[["apex-gt","Apex GT","Standart","Alçak ağırlık merkeziyle dengeli bir yarış şasisi.","#5ed6bc","#fb8569","racer","slick",3.05,1.86,0,[7,7,7,5,7,7,6,5]],["minik-jet","Minik Jet","Hafif","Kısa dingil aralığıyla keskin dönüşlere girer.","#ffc778","#e87a64","compact","small",2.65,1.58,0,[6,10,9,3,6,7,5,4]],["tundra","Tundra 4X","Arazi","Uzun süspansiyon ve dişli arazi lastikleri.","#a6af83","#e4bb89","buggy","knobby",3.35,2.04,0,[6,6,5,8,9,5,5,10]],["akim","Akım S","Elektrikli","Geniş akü tabanı ve sessiz, ani hızlanma.","#769dc9","#aafad5","electric","slick",3.02,1.9,0,[6,9,7,6,8,5,8,5]],["mercan","Mercan R","Ralli","Geniş çamurluklarıyla bozuk zeminde dengeli.","#ed967c","#faf0d0","rally","knobby",3.14,1.82,100,[6,7,7,6,8,7,5,8]],["kuyruklu","Kuyruklu","Hız","Ok biçimli gövde, düzlüğün sonunda en yüksek hıza çıkar.","#b5a0d9","#e7f4c2","needle","slick",3.58,1.64,130,[10,6,5,4,5,6,8,4]],["duba","Duba XL","Ağır","Köprü bakımı için üretilmiş güçlü bir taşıyıcı.","#e7ad64","#8b5545","truck","wide",3.38,2.1,145,[8,4,4,10,9,5,6,8]],["spektrum","Spektrum","Hava yastıklı","Manyetik kızaklarla pürüzlerin üzerinde süzülür.","#917bd7","#7cf2d9","hover","hover",3.2,1.95,165,[8,7,6,4,4,10,7,7]],["festival","Festival 72","Retro","Açık kokpit ve uzun, yuvarlak bir burun.","#d77790","#f3dd99","retro","thin",3.28,1.72,170,[7,6,8,5,6,9,6,5]],["pençe","Pençe MX","Canavar","Dev tekerleklere ve geniş iz açıklığına sahip.","#6daba5","#e9a677","monster","monster",3.4,2.25,180,[7,4,4,10,9,4,6,10]],["delta","Delta V","Yarış","Ters kanatları ve geniş gövdesi pist için tasarlandı.","#719dc6","#ffe49a","formula","slick",3.62,1.95,195,[9,7,7,5,7,6,5,3]],["filiz","Filiz","Deneysel","Esnek gövdesiyle virajda enerji depolar.","#99c67b","#e2a4b2","pod","small",2.91,1.75,205,[6,8,8,4,6,8,10,4]],["buzkiran","Buzkıran","Ralli","Kutup testlerinden çıkan ağır, tutuş odaklı model.","#9bc9da","#e6e8b8","wagon","knobby",3.45,2.02,215,[6,5,6,9,10,5,6,9]],["uydu","Uydu RX","Hava yastıklı","İki iticisiyle dönüşten çıkarken hız toplar.","#a697c1","#ffd187","twinpod","hover",3.42,2.03,230,[8,8,6,4,5,8,8,6]],["karmin","Karmin X","Hız","Tek kişilik kapalı kokpitli bir rekor aracı.","#d76669","#9de1cc","streamliner","wide",3.72,1.76,250,[10,5,5,6,6,6,9,3]]].map(([n,t,e,i,s,a,r,o,l,c,d,h])=>({id:n,name:t,className:e,description:i,color:s,accent:a,shape:r,wheelStyle:o,length:l,width:c,price:d,stats:Sl(h)})),qt=(n,t,e,i={})=>({id:n,name:t,price:e,...i}),Wn={wheels:[qt("stock","Fabrika",0),qt("ring","Halka jant",45),qt("chunky","Geniş taban",65)],spoiler:[qt("stock","Fabrika",0),qt("wing","Yüksek kanat",55),qt("fin","Denge yüzgeci",70)],engine:[qt("stock","Standart",0),qt("rotary","Döner motor",70),qt("ion","İyon çekirdeği",95)],paint:[qt("stock","Orijinal",0),qt("lagoon","Lagün",0,{color:"#59e1c7"}),qt("coral","Mercan",35,{color:"#f78b78"}),qt("lilac","Leylak",35,{color:"#b699ec"}),qt("citrus","Turunç",45,{color:"#ffbf64"}),qt("polar","Buz mavisi",45,{color:"#91cfec"})],decal:[qt("stock","Desensiz",0),qt("stripes","Çift şerit",40),qt("checks","Dama",60)],exhaust:[qt("stock","Tek çıkış",0),qt("twin","Çift çıkış",45),qt("flare","Geniş ağız",65)],neon:[qt("stock","Kapalı",0),qt("mint","Nane ışığı",60,{color:"#58ffcd"}),qt("rose","Gül ışığı",65,{color:"#ff72a8"})],horn:[qt("stock","Kısa sinyal",0),qt("chime","Çan",40),qt("fanfare","Fanfare",85)],trail:[qt("stock","Standart iz",0),qt("comet","Kuyruklu yıldız",75,{color:"#c793ff"}),qt("sun","Güneş izi",75,{color:"#ffaf69"})]},Ri=[["rocket","Roket Küresi","◉","#ff896e","Öndeki pilota doğru pistin çizgisini izler.",4],["wave","Şok Dalgası","◎","#82e8dc","Yakınındaki rakipleri dışarı iter.",.7],["turbo","Turbo Kapsülü","➤","#ffd071","Kısa süreli hız artışı verir.",2.4],["mine","Yapışkan Mayın","✹","#fba268","Arkanda ilk temasta patlayan bir tuzak bırakır.",12],["shield","Enerji Kalkanı","⬡","#77d5ff","Gelen bir saldırıyı soğurur.",9],["veil","Hayalet Örtüsü","◌","#c0adff","Rakiplerin hedef almasını geçici olarak engeller.",4],["gravity","Kütle Atımı","⊛","#d58afb","Yakındaki rakiplerin dengesini bozar.",2],["hook","Manyetik Kanca","∩","#ff95ad","Seni öndeki rakibe doğru çeker.",1.8],["trail","Nitro İzi","≋","#f6ad68","Arkanda kısa ömürlü, tehlikeli bir iz bırakır.",3.2],["decoy","Sahte Kutu","◇","#e382a8","Arkana yanıltıcı bir eşya kutusu bırakır.",14],["disc","Yıldırım Diski","ϟ","#ffe276","Öne doğru giden disk, temas ettiği pilotu sarsar.",3],["repair","Onarım Dronu","✚","#91e6a1","Hasardan toparlanmayı ve tutuşu iyileştirir.",4],["portal","Cep Geçidi","◈","#8eaffb","İzin verilen pist kesiminde kısa bir sıçrama sağlar.",.4],["bubble","Zaman Balonu","◷","#a9d2fa","Yakındaki rakiplerin hareketini yavaşlatır.",3]].map(([n,t,e,i,s,a],r)=>({id:n,name:t,icon:e,color:i,description:s,duration:a,index:r,frequency:240+r*31})),oi=[["rookie","Çaylak Kupası","İlk kupan için sahilden stada uzanan dört etap.",["coast","desert","garden","stadium"]],["tide","Gelgit Kupası","Kıyı yollarından dağ göllerine uzan.",["coast","forest","ice","crystal"]],["afterglow","Neon Kupası","Şehir ışıkları altında yüksek hızlı bir seri.",["city","carnival","cyber","stadium"]],["wild","Yaban Kupası","Değişken zeminler ve yüksek geçitler.",["desert","forest","garden","volcano"]],["extreme","Kıyamet Kupası","En sert virajlarda soğukkanlı kal.",["volcano","ice","crystal","cyber"]],["cosmic","Kozmik Kupa","Yeryüzünün üstünde çekişmeli dört yarış.",["garden","city","cyber","space"]],["champion","Şampiyonlar Kupası","Dört dünya ve şampiyonluk için son düzlük.",["ice","volcano","space","stadium"]]].map(([n,t,e,i],s)=>({id:n,name:t,description:e,tracks:i,level:s+1,reward:70+s*10})),xs=[["quiet-winner","Sade Zafer","Eşya kullanmadan birinci ol.","noItems",0,80],["clean","Temiz Tur","Bir turu çarpışmadan bitir.","cleanLap",1,55],["marksman","Tam İsabet","Bir yarışta üç rakibe eşya ile isabet ettir.","hits",3,80],["drift","Yanlama Ustası","Bir yarışta 100 metre drift yap.","driftDistance",100,65],["gold","Altın Hat","Bir yarışta 8 jeton topla.","coins",8,60],["clock","Zamana Karşı","Yarışı iki dakika içinde tamamla.","time",120,75],["original","Fabrika Ayarı","Apex GT ile yarışı birinci tamamla.","stockKart",1,90]].map(([n,t,e,i,s,a])=>({id:n,name:t,description:e,kind:i,target:s,reward:a})),ue=(n,t,e)=>Math.min(e,Math.max(t,n)),De=(n,t=1)=>(n%t+t)%t,Xn=n=>Math.atan2(Math.sin(n),Math.cos(n)),ys=(n,t,e)=>(n.x-t.x)**2+(n.z-t.z)**2<e*e;function Fh(n=Pe[0],t={}){typeof n=="string"&&(n=Pe.find(d=>d.id===n)||Pe[0]);const e=typeof t.arena=="object"?t.arena:An.find(d=>d.id===(t.arenaId||t.arena))||An[t.arena||0]||An[0],i=t.reverse?-1:1,s=t.mirror?-1:1,a=d=>De(d*i),r=d=>d*s*i,o=n.length;function l(d,h=0){const u=n.sample(De(i*d)*o,r(h));return{...u,x:u.x*s,tx:u.tx*s*i,tz:u.tz*i,nx:u.nx*i,nz:u.nz*s*i,heading:Math.atan2(u.tx*i*s,u.tz*i),curvature:(u.curvature||0)*i*s,slope:(u.slope||0)*i}}function c(d,h){return n.surfaceAt(De(i*d,o),r(h))}return{kind:t.mode==="battle"?"arena":"circuit",track:n,arena:e,arenaRadius:e?.radius||50,length:o,width:n.width/2,toT:a,toLane:r,sample:l,surfaceAt:c}}function Oh(n,t){let e=0;const i=[],s=[];if(n.kind==="arena"){const a=n.arena;for(const[r,o]of[["box",a.boxes],["coin",a.coins]])for(const l of o||[])i.push({...l,y:0,heading:0,id:e++,kind:r,active:!0,cooldown:0});for(const r of a.obstacles||[])s.push({...r,y:0,heading:0,id:e++,kind:r.kind||"pillar",radius:r.radius||r.r||2,active:!0});return{pickups:i,hazards:s}}for(const[a,r]of[["box",n.track.boxes],["coin",n.track.coins],["pad",n.track.boosts],["ramp",n.track.ramps],["token",n.track.tokens],["hazard",n.track.hazards]])for(const o of r||[]){const l=n.toT(o.t),c=n.toLane(o.lane||0),d=n.sample(l,c),h={...o,...d,id:e++,kind:a==="hazard"?o.kind||"barrier":a,t:l,lane:c,baseLane:c,width:o.width||(a==="pad"||a==="ramp"?4.6:2.2),active:!0,cooldown:0};(a==="hazard"?s:i).push(h)}if(t==="doubleItems"||t==="coins"){const a=t==="coins"?"coin":"box";for(const r of i.filter(o=>o.kind===a)){const o=ue(r.lane+(r.lane>0?-4:4),-n.width,n.width),l=De(r.t+.016);i.push({...r,...n.sample(l,o),t:l,lane:o,id:e++})}}return{pickups:i,hazards:s}}const sr={asphalt:[1,1,1],dirt:[.84,.7,.86],grass:[.58,.66,.65],ice:[.93,.43,.84],sand:[.76,.7,.64],mud:[.61,.62,.56],water:[.76,.66,.81],antigravity:[1.07,.85,1.03],lava:[.7,.62,.7],snow:[.89,.7,.83],rock:[.91,.85,.92],metal:[1.01,.94,1],wood:[.95,.85,.95],gravel:[.9,.84,.9],boost:[1.1,1,1]},$s=(n,t,e)=>n+(t-n)*(1-Math.exp(-e));function Bh(n,t,e){const i=s=>((Number(n.stats?.[s])||5)*.42+(Number(t.stats?.[s])||5)*.58)/10;return{top:(32+10*i("speed"))*(.73+.0018*e),acceleration:15+12*i("acceleration"),steer:1.28+.58*i("handling"),weight:.8+.45*i("weight"),grip:3.1+3*i("traction"),drift:.76+.53*i("drift"),turbo:.82+.41*i("turbo"),offroad:i("offroad")}}function zh(n,t,e,i){const s=n.layout.kind==="arena",a=s?n.layout.arenaRadius*.66:0,r=t*2*Math.PI/n.count,o=t===0?Math.floor(n.count/2):t<=Math.floor(n.count/2)?t-1:t,l=-2.5-Math.floor(o/2)*4.2,c=n.count===1?0:(o%2?1:-1)*2,d=s?{x:Math.sin(r)*a,z:Math.cos(r)*a,y:0,heading:Xn(r+Math.PI)}:n.layout.sample(l/n.layout.length,c);return{id:t,driverId:e.id,kartId:i.id,character:e,kart:i,color:e.color,name:e.name,stats:Bh(e,i,n.config.speedClass),...d,distance:l,lane:c,startLane:c,yaw:0,lateral:0,speed:0,steer:0,air:0,vy:0,trick:!1,trickTime:0,drift:!1,driftSide:0,driftTime:0,driftLevel:0,boost:0,shield:0,veil:0,slow:0,repair:0,spin:0,invulnerable:1,item:null,roulette:0,queuedItem:null,defending:!1,cooldown:0,trail:0,target:null,hitCooldown:0,nextGate:0,gates:0,validDistance:l,progress:De(l/n.layout.length),lap:1,lapTimes:[],lapStart:0,finishTime:null,finished:!1,eliminated:!1,position:o+1,score:0,coins:0,tokens:0,hits:0,collisions:0,itemsUsed:0,driftDistance:0,boosts:0,tricks:0,shortcuts:0,cleanLaps:0,openingPosition:o+1,bestPosition:o+1,gateCrashes:0,wrongWay:0,lastObject:-1,lastShortcut:-1,respawnTime:0,aiTime:0,aiLane:c,aiItemTime:1+n.random()*3,aiPhase:n.random()*6.28,aiError:0,arenaTarget:null,lastPickup:new Map,_wasDrift:!1}}function qn(n,t,e,i){t.boost=Math.max(t.boost,e*t.stats.turbo),t.boosts++,t===n.player&&n.emit("boost",i||"Turbo!",{level:t.driftLevel})}function Gh(n,t,e,i){const s=i.steer||0;if(i.drift&&!t._wasDrift&&Math.abs(s)>.12&&t.speed>6&&t.air<.06&&!t.spin&&(t.drift=!0,t.driftSide=Math.sign(s),t.driftTime=0,t.driftLevel=0,t===n.player&&n.emit("drift","Drift")),t.drift&&i.drift&&t.speed>4&&!t.spin){t.driftTime+=e*t.stats.drift*(.82+.36*Math.abs(s)),t.driftDistance+=e*Math.abs(t.speed);const r=t.driftTime>2.4?3:t.driftTime>1.45?2:t.driftTime>.62?1:0;r>t.driftLevel&&t===n.player&&n.emit("charge","Drift "+r,{level:r}),t.driftLevel=r}else t.drift&&(t.driftLevel&&!t.spin&&qn(n,t,[0,.7,1.25,2][t.driftLevel],"Mini turbo"),t.drift=!1,t.driftTime=0,t.driftLevel=0,t.driftSide=0);t._wasDrift=!!i.drift}function ar(n,t,e=6){t.air>.05||t.vy>0||(t.vy=e,t.air=.065,t.trick=!1,t===n.player&&n.emit("jump","Sıçrama"))}function Hh(n,t,e,i){t.air<=0&&t.vy<=0||(i.trick&&t.air>.18&&!t.trick&&(t.trick=!0,t.trickTime=0),t.trick&&(t.trickTime+=e),t.vy-=16.5*e,t.air+=t.vy*e,t.air<=0&&(t.trick&&(t.tricks++,qn(n,t,.75,"Akrobasi turbosu")),t===n.player&&n.emit("land","İniş",{trick:t.trick}),t.air=0,t.vy=0,t.trick=!1,t.trickTime=0))}function Vh(n,t,e,i){const s=n.layout,a=s.kind==="arena",r=a?null:s.sample(t.distance/s.length,t.lane),o=a?"asphalt":s.surfaceAt(t.distance,t.lane),l=typeof o=="string"?o:o?.type||"asphalt";t.surface=l;const c=!a&&Math.abs(t.lane)>s.width,d=sr[l.toLowerCase().replace(/[-_ ]/g,"")]||(c?sr.grass:sr.asphalt),h=d[1]*(n.config.modifier==="lowGrip"?.64:1)*(t.air>.1?.55:1),u=t.stats;t.steer=$s(t.steer,ue(i.steer||0,-1,1),e*10.5),Gh(n,t,e,i),Hh(n,t,e,i);const f=t.boost>0,g=t.spin>0,v=n.config.modifier==="highSpeed"?1.16:1,m=d[0]+(1-d[0])*u.offroad*.3,p=u.top*m*v*(t.slow>0?.6:1)*(f?1.47:1),M=ue(i.throttle||0,0,1),b=ue(i.brake||0,0,1),_=M*u.acceleration*d[2]*(t.speed<0?1.7:ue(1-.72*Math.max(0,t.speed)/p,.22,1)),y=t.speed>0?1.7+.0018*t.speed*t.speed:t.speed<0?-1.2:0;let x=_-b*(t.speed>1?33:8)-y+(f?20:0)-(r?.slope||0)*8;g&&(x=-t.speed*2.8),t.speed=ue(t.speed+x*e,-8,p+8),t.speed>p&&(t.speed=$s(t.speed,p,e*4.5)),!M&&!b&&!f&&Math.abs(t.speed)<.2&&(t.speed=0);const A=Math.sign(t.speed||1),P=u.steer*t.steer*A*ue(Math.abs(t.speed)/5,0,1)*(1.36-.43*ue(Math.abs(t.speed)/u.top,0,1.4))*(t.repair>0?1.15:1);if(a){t.heading=Xn(t.heading+(P*(t.drift?1.18:1)+(g?2:0))*e),t.yaw=$s(t.yaw,t.drift?-.27*t.driftSide:0,e*h*u.grip),t.x+=Math.sin(t.heading+t.yaw)*t.speed*e,t.z+=Math.cos(t.heading+t.yaw)*t.speed*e;const it=Math.hypot(t.x,t.z),rt=s.arenaRadius-1.5;it>rt&&(t.x*=rt/it,t.z*=rt/it,t.hitCooldown<=0&&Math.abs(t.speed)>5&&n.crash(t),t.speed*=.94),t.y=t.air;return}const E=t.id===0?n.config.assist:!1,T=ue(r.curvature||0,-.1,.1),C=P*(t.drift?1.09:1),L=E?T*t.speed*.76-t.yaw*(Math.abs(t.steer)<.1?2.4:1.15):-t.yaw*.5,N=C+L-T*t.speed;t.yaw=ue(t.yaw+N*e,-1.04,1.04);const B=t.drift?t.driftSide*.16:0,z=t.speed*Math.sin(t.yaw-B);t.lateral=$s(t.lateral,z,e*(t.drift?2.1:u.grip)*h),t.lane+=t.lateral*e;const G=s.width+4.8;Math.abs(t.lane)>G&&(t.lane=Math.sign(t.lane)*G,t.hitCooldown<=0&&Math.abs(t.lateral)>1.3&&n.crash(t),t.yaw*=.7,t.lateral*=.4);const j=ue(1-T*t.lane,.63,1.45);t.distance+=t.speed*Math.cos(t.yaw-B)*e/j,t.progress=De(t.distance/s.length);const W=s.sample(t.progress,t.lane);t.x=W.x,t.z=W.z,t.y=W.y+t.air,t.heading=Xn(W.heading+t.yaw+B)}const El={easy:.43,normal:.66,hard:.83,expert:1};function Wh(n,t,e,i){if(t.aiTime-=e,t.aiTime<=0||!t.arenaTarget||t.arenaTarget.active===!1){t.aiTime=.35+n.random()*.4;const h=t.item?n.racers.filter(u=>u!==t&&!u.veil):n.pickups.filter(u=>u.kind==="box"&&u.active);t.arenaTarget=h.reduce((u,f)=>!u||Math.hypot(f.x-t.x,f.z-t.z)<Math.hypot(u.x-t.x,u.z-t.z)?f:u,null)||n.player}const s=t.arenaTarget,a=s.x-t.x,r=s.z-t.z,o=Xn(Math.atan2(a,r)-t.heading);let l=ue(o*1.6,-1,1);for(const h of n.hazards){const u=h.x-t.x,f=h.z-t.z,g=u*Math.sin(t.heading)+f*Math.cos(t.heading),v=u*Math.cos(t.heading)-f*Math.sin(t.heading);g>0&&g<9&&Math.abs(v)<h.radius+1.8&&(l=v>0?-1:1)}const c=Math.abs(o),d=(c>1.5?8:c>.6?14:23)+i*3;return{steer:l,throttle:t.speed<d?1:0,brake:t.speed>d+2?.55:0,item:!!(t.item&&t.aiItemTime<=0),drift:c>.9&&t.speed>14}}function Tl(n,t,e){const i=El[n.config.difficulty]||El.normal,s=t.character.ai||{};if(t.aiItemTime-=e,n.layout.kind==="arena")return Wh(n,t,e,i);const a=n.layout,r=9+Math.max(0,t.speed)*(.45+.4*i),o=a.sample((t.distance+r)/a.length),l=a.sample((t.distance+r*.3)/a.length),c=ue(Xn(o.heading-l.heading)/Math.max(1,r*.7),-.11,.11),d=a.sample(t.progress);if(t.aiTime-=e,t.aiTime<=0){t.aiTime=.12+(1-i)*.45;const p=s.overtake||(t.id%2?-1:1);let M=ue(c*51,-a.width*.36,a.width*.36)+Math.sin(t.progress*12+t.aiPhase)*.85+p*.6;const b=n.hazards.find(_=>_.active&&De(_.t-t.progress)*a.length<r&&Math.abs(_.lane-M)<2.6);if(b)M=b.lane>0?-2.5:2.5;else{const _=n.pickups.find(x=>x.active&&(x.kind==="pad"||x.kind==="box"&&!t.item&&!t.roulette)&&De(x.t-t.progress)*a.length<r*1.3&&Math.abs(x.lane-t.lane)<4.8);_&&(M=_.lane);const y=n.racers.find(x=>x!==t&&!x.finished&&x.distance-t.distance>0&&x.distance-t.distance<12&&Math.abs(x.lane-M)<1.6);y&&(M=y.lane+(y.lane>0?-1:1)*(2.1+.6*(s.aggression||.5)))}n.random()<.016*(1-i)+.0015?t.aiError=(n.random()-.5)*(1.1+(1-i)*4):t.aiError*=.8,t.aiLane=ue(M+t.aiError,-a.width*.76,a.width*.76)}const u=(ue((t.aiLane-t.lane)*(.075+.045*i),-.48,.48)-t.yaw)*2.9-t.lateral*.012+d.curvature*t.speed,f=ue(u/(t.stats.steer*1.04),-1,1),g=s.risk??.5;let v=t.stats.top*(.83+.15*i+.025*g)/Math.sqrt(1+Math.abs(c)*(20-10*i-2*g));n.config.modifier==="highSpeed"&&(v*=1.22),t.boost>0&&(v*=1.43);const m=!!(t.item&&t.aiItemTime<=0);return{steer:f,throttle:t.speed<v+.1?1:.04,brake:t.speed>v+1.8?ue((t.speed-v)*.1,0,.78):0,drift:i>.5&&Math.abs(c)>.021&&Math.sign(f)===Math.sign(c)&&t.speed>14,item:m,trick:t.air>.3&&i>.5}}const Xh=["rocket","wave","turbo","mine","shield","veil","gravity","hook","trail","decoy","disc","repair","portal","bubble"],qh=["mine","decoy","shield","trail","repair","disc"],Yh=["rocket","turbo","gravity","hook","portal","bubble","veil"];function wl(n,t){return t!==n&&!t.finished&&!t.eliminated&&t.veil<=0}function jh(n,t){const e=n.racers.filter(i=>wl(t,i));return n.layout.kind==="arena"?e.sort((i,s)=>Math.hypot(i.x-t.x,i.z-t.z)-Math.hypot(s.x-t.x,s.z-t.z))[0]:e.sort((i,s)=>De(i.progress-t.progress)-De(s.progress-t.progress))[0]}function Al(n,t){return n.layout.kind==="arena"?{x:t.x-Math.sin(t.heading)*3.4,z:t.z-Math.cos(t.heading)*3.4,y:0}:n.layout.sample((t.distance-3.4)/n.layout.length,t.lane)}function Rl(n,t){if(!n.config.items||t.item||t.roulette>0)return!1;const e=n.random()<.55?Xh:t.position<=Math.max(1,n.count*.3)?qh:Yh;return t.queuedItem=e[Math.floor(n.random()*e.length)],t.roulette=.75,t===n.player&&n.emit("pickup","Eşya kutusu"),!0}function Cl(n,t,e,i){return t.finished||t.invulnerable>0||t.eliminated?!1:t.shield>0||t.defending?(t.shield=0,t.defending&&(t.defending=!1,t.item=null,t.itemsUsed++),t.invulnerable=.8,n.effect("block",t,.4,2.4),t===n.player&&n.emit("notification","Saldırı engellendi"),!1):(t.spin=.54,t.speed*=.56,t.slow=i==="bubble"?2.5:Math.max(t.slow,.4),t.invulnerable=1.35,t.lateral+=(t.id%2?-1:1)*2.9,t.collisions++,e&&e!==t&&(e.hits++,e.score+=1,e===n.player&&n.emit("hit","İsabet!",{item:i})),t===n.player&&n.emit("collision","Darbe aldın",{item:i}),n.effect("impact",t,.42,2.5),!0)}function rr(n,t,e,i,s,a){n.deployables.length>=96&&n.deployables.shift(),n.deployables.push({id:n.nextId++,kind:e,owner:t.id,x:a.x,z:a.z,y:a.y+.3,life:i,radius:s,age:0,heading:t.heading})}function Pl(n,t,e=!1){const i=t.item;if(!i||t.cooldown>0||t.finished||t.eliminated)return!1;if((i==="mine"||i==="decoy")&&e)return t.defending=!0,!0;const s=jh(n,t);if(i==="portal"&&n.layout.kind==="circuit"&&!n.portalZone(t))return t===n.player&&t.cooldown<=0&&n.emit("notification","Geçidi bir turbo pedi veya kestirmede kullan"),t.cooldown=.5,!1;switch(t.defending=!1,t.item=null,t.itemsUsed++,t.cooldown=.38,t.aiItemTime=1+n.random()*(3.4-1.5*(t.character.ai?.usage||.5)),t===n.player&&n.emit("item",Ri.find(a=>a.id===i)?.name||i,{item:i}),n.effect(i,t,.45,i==="wave"?12:2.1),i){case"turbo":qn(n,t,2.25,"Turbo kapsülü");break;case"shield":t.shield=15;break;case"veil":t.veil=4.2,t.invulnerable=Math.max(t.invulnerable,.55);break;case"repair":t.spin=0,t.slow=0,t.repair=5,t.invulnerable=.8,qn(n,t,.48,"Onarım dronu");break;case"wave":case"gravity":case"bubble":for(const a of n.racers)wl(t,a)&&ys(t,a,i==="wave"?14:i==="gravity"?22:27)&&Cl(n,a,t,i)&&(i==="gravity"&&ar(n,a,6.1),i==="wave"&&(a.lateral+=Math.sign(a.lane-t.lane||1)*6),i==="bubble"&&(a.slow=3));break;case"mine":case"decoy":rr(n,t,i,i==="decoy"?25:18,i==="decoy"?1.65:1.55,Al(n,t));break;case"trail":t.trail=3.2,t.trailTick=0;break;case"hook":s&&(t.target=s.id,t.hook=2.2),qn(n,t,s?1.6:.8,"Manyetik kanca");break;case"portal":if(n.layout.kind==="arena"){const a=n.layout.arenaRadius-3;t.x+=Math.sin(t.heading)*12,t.z+=Math.cos(t.heading)*12;const r=Math.hypot(t.x,t.z);r>a&&(t.x*=a/r,t.z*=a/r)}else t.distance+=10,t.invulnerable=.7;qn(n,t,.55,"Yıldız geçidi");break;case"rocket":case"disc":{const a={...t};a.x+=Math.sin(t.heading)*2,a.z+=Math.cos(t.heading)*2,a.y=t.y+.6,rr(n,t,i,i==="rocket"?5:3.2,i==="disc"?1.85:1.45,a);const r=n.deployables.at(-1);r.target=s?.id,r.speed=Math.max(t.speed,12)+(i==="rocket"?24:29),r.distance=t.distance+2,r.lane=t.lane;break}}return!0}function Kh(n,t){for(const e of n.deployables){if(e.life-=t,e.age+=t,e.kind==="rocket"||e.kind==="disc"){const i=n.racers[e.target];if(n.layout.kind==="circuit"){e.distance+=e.speed*t,e.kind==="rocket"&&i&&i.veil<=0&&(e.lane+=Math.max(-6*t,Math.min(6*t,i.lane-e.lane)));const a=n.layout.sample(e.distance/n.layout.length,e.lane);Object.assign(e,{x:a.x,z:a.z,y:a.y+.7,heading:a.heading})}else{if(e.kind==="rocket"&&i&&!i.veil){const a=Math.atan2(i.x-e.x,i.z-e.z);e.heading+=Math.max(-2.5*t,Math.min(2.5*t,Math.atan2(Math.sin(a-e.heading),Math.cos(a-e.heading))))}e.x+=Math.sin(e.heading)*e.speed*t,e.z+=Math.cos(e.heading)*e.speed*t,Math.hypot(e.x,e.z)>n.layout.arenaRadius&&(e.life=0)}}for(const i of n.racers)if(!(i.id===e.owner||i.finished||i.eliminated||i.veil>0||!ys(e,i,e.radius+1.05)||Math.abs(e.y-i.y)>3)){Cl(n,i,n.racers[e.owner],e.kind),e.life=0;break}}n.deployables=n.deployables.filter(e=>e.life>0)}function $h(n,t,e,i){for(const s of["boost","shield","veil","spin","slow","repair","cooldown","invulnerable","hitCooldown","respawnTime"])t[s]>0&&(t[s]=Math.max(0,t[s]-e));if(t.roulette>0&&(t.roulette=Math.max(0,t.roulette-e),t.roulette||(t.item=t.queuedItem,t.queuedItem=null)),t.trail>0&&(t.trail-=e,t.trailTick-=e,t.trailTick<=0&&(rr(n,t,"trail",3.5,1.3,Al(n,t)),t.trailTick=.17)),t.hook>0&&n.layout.kind==="circuit"){t.hook-=e;const s=n.racers[t.target];s&&De(s.progress-t.progress)*n.layout.length<35&&(t.lateral+=Math.max(-1,Math.min(1,s.lane-t.lane))*e*4)}i.item?Pl(n,t,!!i.itemHeld&&t.id===0):t.defending&&!i.itemHeld&&Pl(n,t,!1)}const Zh=[15,12,10,8,7,6,5,4,3,2,1,0],Ci=(n,t)=>typeof t=="object"&&t?t:n.find(e=>e.id===t)||n[0],Dl=(n,t)=>n.position-t.position,Ll=(n,t,e)=>t<=e?n>=t&&n<=e:n>=t||n<=e,li=n=>!n.finished&&!n.eliminated;class Il{constructor(t={}){this.config={mode:"quick",assist:!0,items:!0,laps:3,racers:8,speedClass:100,difficulty:"normal",modifier:"standard",...t};const e=this.config;this.mode=e.mode,this.raceId=globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+"-"+Math.random().toString(36).slice(2),this.track=Ci(Pe,e.track||e.trackId);const i=Ci(An,typeof e.arena=="number"?An[e.arena]:e.arena||e.arenaId);this.mode==="battle"&&(this.track=Ci(Pe,i.theme)),this.layout=Fh(this.track,{...e,arena:i}),this.challenge=Ci(xs,e.challenge||e.challengeId),this.laps=e.modifier==="short"?1:e.modifier==="long"?5:ue(Math.round(e.laps)||3,1,5),this.count=["time","practice"].includes(this.mode)?1:ue(Math.round(e.racers)||8,2,12),e.speedClass=ue(Number(e.speedClass)||100,50,200),e.items=this.mode==="battle"||this.mode!=="time"&&e.modifier!=="noItems"&&e.items!==!1,this.random=typeof e.random=="function"?e.random:Math.random,this.state="countdown",this.countdown=3,this.elapsed=0,this.events=[],this.effects=[],this.deployables=[],this.nextId=1e3,this.battleDuration=75,this.remaining=this.battleDuration,this.eliminationClock=26,this.eliminations=0,this.result=null,this.startPress=null,this.startHeld=!1,this.lastRankAt=0,this.ghostPose=null,this.ghostIndex=0,this.ghostClock=0,this.ghostSamples=[],this.recordEvery=.18,this.ghost=e.ghost&&e.ghost.trackId===this.track.id&&!!e.ghost.reverse==!!e.reverse&&!!e.ghost.mirror==!!e.mirror&&Array.isArray(e.ghost.samples)?e.ghost:null;const s=Oh(this.layout,e.modifier);this.pickups=s.pickups.filter(l=>l.kind!=="box"||e.items),this.hazards=s.hazards,this.racers=[];const a=Ci(Ke,e.driverId||e.character||e.build?.character),r=Ci(We,e.kartId||e.kart||e.build?.kart),o=Ke.filter(l=>l.id!==a.id);for(let l=0;l<this.count;l++){const c=zh(this,l,l?o[(l-1)%o.length]:a,l?We[(l*7+2)%We.length]:r);this.racers.push(c)}if(this.player=this.racers[0],this.mode==="battle")for(const l of this.racers)Rl(this,l);this.rank(),this.emit("countdown","3",{value:3})}emit(t,e,i={}){this.events.length>=64&&this.events.shift(),this.events.push({type:t,text:e,time:this.elapsed,...i})}drainEvents(){const t=this.events;return this.events=[],t}effect(t,e,i=.45,s=2){this.effects.length>=48&&this.effects.shift(),this.effects.push({id:this.nextId++,kind:t,x:e.x,y:e.y+.7,z:e.z,life:i,duration:i,radius:s})}pause(){(this.state==="racing"||this.state==="countdown")&&(this.beforePause=this.state,this.state="paused")}resume(){this.state==="paused"&&(this.state=this.beforePause)}update(t,e={}){if(this.state==="paused"||this.state==="finished"||!Number.isFinite(t)||t<=0)return this;const i=Math.min(t,.25),s=Math.ceil(i*60),a=i/s;for(let r=0;r<s&&this.state!=="finished";r++){if(this.state==="countdown"){const l=Math.ceil(this.countdown);this.countdown=Math.max(0,this.countdown-a),e.throttle>.2&&!this.startHeld&&(this.startPress=this.countdown),this.startHeld=e.throttle>.2,this.countdown<1e-6?(this.countdown=0,this.state="racing",this.emit("go","Başla!"),this.startHeld&&this.startPress>=.08&&this.startPress<=.75&&qn(this,this.player,1.05,"Start turbosu")):l!==Math.ceil(this.countdown)&&this.emit("countdown",String(Math.ceil(this.countdown)),{value:Math.ceil(this.countdown)});continue}let o=e;r>0&&(e.item||e.trick||e.respawn)&&(o={...e,item:!1,trick:!1,respawn:!1}),this.step(a,o)}return this}step(t,e){this.elapsed+=t,this.remaining=Math.max(0,this.battleDuration-this.elapsed);for(const i of this.pickups)i.active||(i.cooldown-=t,i.cooldown<=0&&(i.active=!0));for(const i of this.effects)i.life-=t;this.effects=this.effects.filter(i=>i.life>0),this.updateHazards();for(const i of this.racers){if(!li(i))continue;const s=i.distance;let a=i===this.player?e:Tl(this,i,t);i===this.player&&this.config.autoAccelerate&&!a.brake&&(a={...a,throttle:1}),a.respawn&&i.respawnTime<=0&&this.respawn(i),$h(this,i,t,a),Vh(this,i,t,a),i.maxSpeed=Math.max(i.maxSpeed||0,Math.abs(i.speed)*3.6),this.interact(i,t),this.layout.kind==="circuit"&&(this.gates(i,s),i.speed<-1?i.wrongWay+=t:i.wrongWay=0,i===this.player&&i.wrongWay>=1&&i.wrongWay-t<1&&this.emit("notification","Ters yön"))}if(this.collisions(),Kh(this,t),this.rank(),this.mode==="time"&&this.updateGhost(t),this.config.modifier==="elimination"&&this.count-this.eliminations>1&&(this.eliminationClock-=t,this.eliminationClock<=0)){this.eliminationClock=18;const i=this.racers.filter(li).sort(Dl);if(i.length>1){const s=i.at(-1);s.eliminated=!0,s.eliminatedAt=this.elapsed,this.eliminations++,this.emit("eliminated",s===this.player?"Elendin":s.name+" elendi"),this.rank()}}!this.classifying&&(!li(this.player)||this.mode==="battle"&&this.remaining<=1e-4||this.config.modifier==="elimination"&&this.eliminations>=this.count-1)&&this.finish()}updateHazards(){if(this.layout.kind!=="arena")for(const t of this.hazards){const e=this.elapsed*(Math.PI*2/(t.period||5))+(t.phase||0);t.lane=t.baseLane+Math.sin(e)*(t.amplitude||1.8),t.active=!["lava","rock","gate","platform"].includes(t.kind)||Math.sin(e)>.02;const i=this.layout.sample(t.t,t.lane);t.x=i.x,t.y=i.y,t.z=i.z,t.heading=i.heading}}crash(t){t.hitCooldown>0||t.finished||(t.hitCooldown=1.05,t.speed*=.7,t.collisions++,this.effect("collision",t,.32,1.15),t===this.player&&this.emit("collision","Çarpışma"))}collisions(){for(let t=0;t<this.racers.length;t++){const e=this.racers[t];if(!(!li(e)||e.veil>0))for(let i=t+1;i<this.racers.length;i++){const s=this.racers[i];if(!(!li(s)||s.veil>0||!ys(e,s,1.65)||Math.abs(e.y-s.y)>1.15)){if(this.layout.kind==="arena"){const a=e.x-s.x,r=e.z-s.z,o=Math.hypot(a,r)||1,l=(1.65-o)*.42;e.x+=a/o*l,s.x-=a/o*l,e.z+=r/o*l,s.z-=r/o*l}else{const a=Math.sign(e.lane-s.lane)||1;e.lateral+=.27*a/e.stats.weight,s.lateral-=.27*a/s.stats.weight}if(Math.abs(e.speed-s.speed)>5){const a=e.speed>s.speed?e:s;this.crash(a)}}}}}portalZone(t){return this.layout.kind==="arena"?!0:this.pickups.some(e=>e.kind==="pad"&&Math.min(De(t.progress-e.t),De(e.t-t.progress))<.065)||this.track.shortcuts.some(e=>Ll(this.layout.toT(t.progress),e.t,e.end))}interact(t,e){const i=this.layout.kind==="circuit";for(const s of this.pickups){if(!s.active||Math.abs(t.y-s.y)>3.6)continue;const a=s.kind==="pad"||s.kind==="ramp";if(!(!(i?Math.min(De(t.progress-s.t),De(s.t-t.progress))*this.layout.length<(a?3.3:1.75)&&Math.abs(t.lane-s.lane)<(a?s.width/2+.4:1.65):ys(s,t,2.45))||(t.lastPickup.get(s.id)||0)>this.elapsed)){if(s.kind==="box"){if(!Rl(this,t))continue;s.active=!1,s.cooldown=i?2.7:3.5}else s.kind==="coin"||s.kind==="token"?(s.kind==="coin"?t.coins++:t.tokens++,t===this.player&&this.emit(s.kind,s.kind==="coin"?"+1 kredi":"Gizli rozet"),s.active=!1,s.cooldown=s.kind==="coin"?5:22):s.kind==="pad"?qn(this,t,.88,"Turbo pedi"):s.kind==="ramp"&&t.speed>7&&ar(this,t,4.6+t.speed*.058);t.lastPickup.set(s.id,this.elapsed+(a?1.65:2))}}if((!t.hitCooldown||!i)&&t.air<1.3){for(const s of this.hazards)if(!(!s.active||!ys(t,s,i?Math.max(1.55,s.width*.52):s.radius+1))){if(!i){const a=t.x-s.x,r=t.z-s.z,o=Math.hypot(a,r)||1;t.x=s.x+a/o*(s.radius+1.15),t.z=s.z+r/o*(s.radius+1.15),t.hitCooldown||(t.heading=Xn(t.heading+Math.sign(a*Math.cos(t.heading)-r*Math.sin(t.heading)||1)*.44))}s.kind==="wind"?(t.lateral+=3.5,t.hitCooldown=.6):["ice","water"].includes(s.kind)?(t.slow=.8,t.lateral+=2,t.hitCooldown=.8):s.kind==="platform"?(ar(this,t,4),t.hitCooldown=.8):this.crash(t)}}if(i){const s=this.layout.toT(t.progress),a=this.layout.toLane(t.lane),r=this.track.shortcuts.findIndex(o=>Ll(s,o.t,o.end)&&Math.abs(a-o.lane)<o.width*.5);r!==-1&&t.speed>4&&(t.lastShortcut!==r&&(t.shortcuts++,t===this.player&&this.emit("shortcut","Kestirme!")),t.distance+=Math.max(0,t.speed)*e*(this.track.shortcuts[r].speedFactor-1),t.boost=Math.max(t.boost,.18)),t.lastShortcut=r}}gates(t,e){if(t.distance<=e||t.distance-e>18)return;const i=this.layout.length,s=this.track.checkpoints,a=s.length,r=l=>l===0?0:(Math.floor((l-1)/a)+s[(l-1)%a])*i;let o=r(t.nextGate);for(;e<=o+1e-7&&t.distance>=o;){if(t.gates++,t.validDistance=o,t.nextGate++,t.nextGate>1&&(t.nextGate-1)%a===0){const l=this.elapsed-(t.distance-o)/Math.max(1,Math.abs(t.speed)),c=Math.max(.01,l-t.lapStart);if(t.lapTimes.push(c),t.lapStart=l,t.collisions===t.gateCrashes&&t.cleanLaps++,t.gateCrashes=t.collisions,t.lap>=this.laps){t.finished=!0,t.finishTime=l,t.progress=0;break}t.lap++,t===this.player&&this.emit(t.lap===this.laps?"finalLap":"lap",t.lap===this.laps?"Son tur!":"Tur "+t.lap,{lap:t.lap})}o=r(t.nextGate)}}respawn(t=this.player){if(li(t)){if(this.layout.kind==="arena"){const e=t.id/this.count*Math.PI*2;t.x=Math.sin(e)*this.layout.arenaRadius*.77,t.z=Math.cos(e)*this.layout.arenaRadius*.77,t.heading=Xn(e+Math.PI),t.y=0}else{t.distance=t.nextGate>0?t.validDistance+.1:-2,t.lane=0,t.progress=De(t.distance/this.layout.length);const e=this.layout.sample(t.progress,0);t.x=e.x,t.y=e.y,t.z=e.z,t.heading=e.heading}Object.assign(t,{air:0,vy:0,trick:!1,speed:3.4,lateral:0,yaw:0,drift:!1,driftLevel:0,spin:0,boost:0,invulnerable:1,respawnTime:1.25,wrongWay:0,slow:0}),t===this.player&&this.emit("respawn","Piste döndün")}}validatedProgress(t){const e=this.track.checkpoints,i=t.nextGate,s=i===0?0:(Math.floor((i-1)/e.length)+e[(i-1)%e.length])*this.layout.length;return Math.min(t.distance,s)}rank(){[...this.racers].sort((e,i)=>e.eliminated!==i.eliminated?e.eliminated?1:-1:e.eliminated?i.eliminatedAt-e.eliminatedAt:this.mode==="battle"?i.score-e.score||i.coins-e.coins||e.collisions-i.collisions||e.id-i.id:this.config.modifier==="coins"&&e.coins!==i.coins?i.coins-e.coins:e.finished||i.finished?(e.finishTime??1/0)-(i.finishTime??1/0):this.validatedProgress(i)-this.validatedProgress(e)||e.id-i.id).forEach((e,i)=>{e.position=i+1,e.bestPosition=Math.min(e.bestPosition,e.position),e.worstPosition=Math.max(e.worstPosition||e.openingPosition,e.position)})}updateGhost(t){const e=this.player;if(this.ghostClock-=t,this.ghostClock<=0&&this.ghostSamples.length<12e3){const o=l=>Math.round(l*1e3)/1e3;this.ghostSamples.push([o(this.elapsed),o(e.x),o(e.y),o(e.z),o(e.heading)]),this.ghostClock+=this.recordEvery}const i=this.ghost?.samples;if(!i?.length)return;for(;this.ghostIndex+1<i.length&&i[this.ghostIndex+1][0]<=this.elapsed;)this.ghostIndex++;const s=i[this.ghostIndex],a=i[this.ghostIndex+1];if(!a){this.ghostPose=null;return}const r=ue((this.elapsed-s[0])/(a[0]-s[0]||1),0,1);this.ghostPose={x:s[1]+(a[1]-s[1])*r,y:s[2]+(a[2]-s[2])*r,z:s[3]+(a[3]-s[3])*r,heading:s[4]+Xn(a[4]-s[4])*r}}challengeMet(){if(this.mode!=="challenge"||!this.player.finished)return!1;const t=this.player,e=this.challenge.target;switch(this.challenge.kind){case"noItems":return t.position===1&&!t.itemsUsed;case"cleanLap":return t.cleanLaps>=e;case"hits":return t.hits>=e;case"driftDistance":return t.driftDistance>=e;case"coins":return t.coins>=e;case"time":return t.finishTime<=e;case"stockKart":return t.position===1&&t.kartId===We[0].id;default:return!1}}finish(){if(this.mode==="gp"||this.config.modifier==="coins"){this.classifying=!0;const r=this.elapsed+this.laps*120;for(;this.racers.some(li)&&this.elapsed<r;)this.step(1/30,{});this.classifying=!1}this.state="finished",this.rank();const t=this.player,e=t.lapTimes.length?Math.min(...t.lapTimes):null,i=e===null?0:this.track.length/e,s=this.mode!=="time"?null:i>t.stats.top*.77?"gold":i>t.stats.top*.62?"silver":i>t.stats.top*.46?"bronze":null,a=[...this.racers].sort(Dl).map(r=>({id:r.id,name:r.name,driverId:r.driverId,position:r.position,finished:this.mode==="battle"||r.finished,eliminated:r.eliminated,time:r.finishTime,score:r.score,coins:r.coins,points:Zh[r.position-1]}));this.result={raceId:this.raceId,id:this.raceId,startPosition:t.openingPosition,worstPosition:t.worstPosition,maxSpeed:t.maxSpeed||0,mode:this.mode,trackId:this.track.id,cupId:this.config.cupId,arenaId:this.layout.arena.id,characterId:t.driverId,kartId:t.kartId,position:t.position,startingPosition:t.openingPosition,racers:this.count,lapTimes:[...t.lapTimes],bestLap:e,time:t.finishTime??this.elapsed,laps:this.laps,coins:t.coins,tokens:t.tokens,hits:t.hits,collisions:t.collisions,driftDistance:t.driftDistance,itemsUsed:t.itemsUsed,shortcuts:t.shortcuts,boosts:t.boosts,cleanLaps:t.cleanLaps,tricks:t.tricks,battleScore:t.score,challengeId:this.challenge.id,challengeSuccess:this.challengeMet(),medal:s,eliminated:t.eliminated,standings:a,speedClass:this.config.speedClass,reverse:!!this.config.reverse,mirror:!!this.config.mirror,ghost:this.mode==="time"?{trackId:this.track.id,reverse:!!this.config.reverse,mirror:!!this.config.mirror,samples:this.ghostSamples}:null},this.emit("finish",this.mode==="battle"?"Süre doldu":t.eliminated?"Elendin":"Finiş!",{position:t.position})}}const or="180",Jh=0,Ul=1,Qh=2,kl=1,Nl=2,Rn=3,Yn=0,Be=1,ln=2,jn=0,Pi=1,Fl=2,Ol=3,Bl=4,tu=5,ci=100,eu=101,nu=102,iu=103,su=104,au=200,ru=201,ou=202,lu=203,lr=204,cr=205,cu=206,du=207,hu=208,uu=209,fu=210,pu=211,mu=212,gu=213,vu=214,dr=0,hr=1,ur=2,Di=3,fr=4,pr=5,mr=6,gr=7,zl=0,_u=1,xu=2,Kn=0,yu=1,Mu=2,bu=3,Su=4,Eu=5,Tu=6,wu=7,Gl=300,Li=301,Ii=302,vr=303,_r=304,Zs=306,Ms=1e3,di=1001,xr=1002,$e=1003,Au=1004,Js=1005,vn=1006,yr=1007,hi=1008,_n=1009,Hl=1010,Vl=1011,bs=1012,Mr=1013,ui=1014,xn=1015,Ss=1016,br=1017,Sr=1018,Es=1020,Wl=35902,Xl=35899,ql=1021,Yl=1022,cn=1023,Ts=1026,ws=1027,Er=1028,Tr=1029,jl=1030,wr=1031,Ar=1033,Qs=33776,ta=33777,ea=33778,na=33779,Rr=35840,Cr=35841,Pr=35842,Dr=35843,Lr=36196,Ir=37492,Ur=37496,kr=37808,Nr=37809,Fr=37810,Or=37811,Br=37812,zr=37813,Gr=37814,Hr=37815,Vr=37816,Wr=37817,Xr=37818,qr=37819,Yr=37820,jr=37821,Kr=36492,$r=36494,Zr=36495,Jr=36283,Qr=36284,to=36285,eo=36286,Ru=3200,Cu=3201,Kl=0,Pu=1,$n="",ze="srgb",Ui="srgb-linear",ia="linear",Zt="srgb",ki=7680,$l=519,Du=512,Lu=513,Iu=514,Zl=515,Uu=516,ku=517,Nu=518,Fu=519,Jl=35044,Ou=35048,Ql="300 es",yn=2e3,sa=2001;class Ni{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tc=1234567;const As=Math.PI/180,Rs=180/Math.PI;function Fi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]).toLowerCase()}function Bt(n,t,e){return Math.max(t,Math.min(e,n))}function no(n,t){return(n%t+t)%t}function Bu(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function zu(n,t,e){return n!==t?(e-n)/(t-n):0}function Cs(n,t,e){return(1-e)*n+e*t}function Gu(n,t,e,i){return Cs(n,t,1-Math.exp(-e*i))}function Hu(n,t=1){return t-Math.abs(no(n,t*2)-t)}function Vu(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Wu(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Xu(n,t){return n+Math.floor(Math.random()*(t-n+1))}function qu(n,t){return n+Math.random()*(t-n)}function Yu(n){return n*(.5-Math.random())}function ju(n){n!==void 0&&(tc=n);let t=tc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ku(n){return n*As}function $u(n){return n*Rs}function Zu(n){return(n&n-1)===0&&n!==0}function Ju(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Qu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function tf(n,t,e,i,s){const a=Math.cos,r=Math.sin,o=a(e/2),l=r(e/2),c=a((t+i)/2),d=r((t+i)/2),h=a((t-i)/2),u=r((t-i)/2),f=a((i-t)/2),g=r((i-t)/2);switch(s){case"XYX":n.set(o*d,l*h,l*u,o*c);break;case"YZY":n.set(l*u,o*d,l*h,o*c);break;case"ZXZ":n.set(l*h,l*u,o*d,o*c);break;case"XZX":n.set(o*d,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*d,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ge(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const ec={DEG2RAD:As,RAD2DEG:Rs,generateUUID:Fi,clamp:Bt,euclideanModulo:no,mapLinear:Bu,inverseLerp:zu,lerp:Cs,damp:Gu,pingpong:Hu,smoothstep:Vu,smootherstep:Wu,randInt:Xu,randFloat:qu,randFloatSpread:Yu,seededRandom:ju,degToRad:Ku,radToDeg:$u,isPowerOfTwo:Zu,ceilPowerOfTwo:Ju,floorPowerOfTwo:Qu,setQuaternionFromProperEuler:tf,normalize:Ge,denormalize:Oi};class zt{constructor(t=0,e=0){zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Bt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Bt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ps{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,a,r,o){let l=i[s+0],c=i[s+1],d=i[s+2],h=i[s+3];const u=a[r+0],f=a[r+1],g=a[r+2],v=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==u||c!==f||d!==g){let m=1-o;const p=l*u+c*f+d*g+h*v,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const y=Math.sqrt(b),x=Math.atan2(y,p*M);m=Math.sin(m*x)/y,o=Math.sin(o*x)/y}const _=o*M;if(l=l*m+u*_,c=c*m+f*_,d=d*m+g*_,h=h*m+v*_,m===1-o){const y=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=y,c*=y,d*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,a,r){const o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],h=a[r],u=a[r+1],f=a[r+2],g=a[r+3];return t[e]=o*g+d*h+l*f-c*u,t[e+1]=l*g+d*u+c*h-o*f,t[e+2]=c*g+d*f+o*u-l*h,t[e+3]=d*g-o*h-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),h=o(a/2),u=l(i/2),f=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"YZX":this._x=u*d*h+c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h-u*f*g;break;case"XZY":this._x=u*d*h-c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=i+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(d-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Bt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+r*o+s*c-a*l,this._y=s*d+r*l+a*o-i*c,this._z=a*d+r*c+i*l-s*o,this._w=r*d-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,a=this._z,r=this._w;let o=r*t._w+i*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),h=Math.sin((1-e)*d)/c,u=Math.sin(e*d)/c;return this._w=r*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=a*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*s,this.y=a[1]*e+a[4]*i+a[7]*s,this.z=a[2]*e+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),d=2*(o*e-a*s),h=2*(a*i-r*e);return this.x=e+l*c+r*h-o*d,this.y=i+l*d+o*c-a*h,this.z=s+l*h+a*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s,this.y=a[1]*e+a[5]*i+a[9]*s,this.z=a[2]*e+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this.z=Bt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this.z=Bt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Bt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return io.copy(this).projectOnVector(t),this.sub(io)}reflect(t){return this.sub(io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Bt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const io=new F,nc=new Ps;class Ut{constructor(t,e,i,s,a,r,o,l,c){Ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,r,o,l,c)}set(t,e,i,s,a,r,o,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=a,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],M=s[1],b=s[4],_=s[7],y=s[2],x=s[5],A=s[8];return a[0]=r*v+o*M+l*y,a[3]=r*m+o*b+l*x,a[6]=r*p+o*_+l*A,a[1]=c*v+d*M+h*y,a[4]=c*m+d*b+h*x,a[7]=c*p+d*_+h*A,a[2]=u*v+f*M+g*y,a[5]=u*m+f*b+g*x,a[8]=u*p+f*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*o*c-i*a*d+i*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=d*r-o*c,u=o*l-d*a,f=c*a-r*l,g=e*h+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*c-d*i)*v,t[2]=(o*i-s*r)*v,t[3]=u*v,t[4]=(d*e-s*l)*v,t[5]=(s*a-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(r*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(so.makeScale(t,e)),this}rotate(t){return this.premultiply(so.makeRotation(-t)),this}translate(t,e){return this.premultiply(so.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const so=new Ut;function ic(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ef(){const n=aa("canvas");return n.style.display="block",n}const sc={};function Ds(n){n in sc||(sc[n]=!0,console.warn(n))}function nf(n,t,e){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}const ac=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rc=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sf(){const n={enabled:!0,workingColorSpace:Ui,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Zt&&(s.r=Cn(s.r),s.g=Cn(s.g),s.b=Cn(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Zt&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Ds("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Ds("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ui]:{primaries:t,whitePoint:i,transfer:ia,toXYZ:ac,fromXYZ:rc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:i,transfer:Zt,toXYZ:ac,fromXYZ:rc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),n}const Wt=sf();function Cn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Bi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let zi;class af{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{zi===void 0&&(zi=aa("canvas")),zi.width=t.width,zi.height=t.height;const s=zi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=zi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=aa("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Cn(a[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Cn(e[i]/255)*255):e[i]=Cn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let rf=0;class ao{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Fi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(ro(s[r].image)):a.push(ro(s[r]))}else a=ro(s);i.url=a}return e||(t.images[this.uuid]=i),i}}function ro(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?af.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let of=0;const oo=new F;class Ie extends Ni{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,i=di,s=di,a=vn,r=hi,o=cn,l=_n,c=Ie.DEFAULT_ANISOTROPY,d=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Fi(),this.name="",this.source=new ao(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oo).x}get height(){return this.source.getSize(oo).y}get depth(){return this.source.getSize(oo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case xr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case xr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null,Ie.DEFAULT_MAPPING=Gl,Ie.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,i=0,s=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,a;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,_=(f+1)/2,y=(p+1)/2,x=(d+u)/4,A=(h+v)/4,P=(g+m)/4;return b>_&&b>y?b<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(b),s=x/i,a=A/i):_>y?_<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),i=x/s,a=P/s):y<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(y),i=A/a,s=P/a),this.set(i,s,a,e),this}let M=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-v)/M,this.z=(u-d)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this.z=Bt(this.z,t.z,e.z),this.w=Bt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this.z=Bt(this.z,t,e),this.w=Bt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Bt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lf extends Ni{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const s={width:t,height:e,depth:i.depth},a=new Ie(s);this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ao(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fi extends lf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class oc extends Ie{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class cf extends Ie{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pi{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,dn):dn.fromBufferAttribute(a,r),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ra.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ra.copy(i.boundingBox)),ra.applyMatrix4(t.matrixWorld),this.union(ra)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ls),oa.subVectors(this.max,Ls),Gi.subVectors(t.a,Ls),Hi.subVectors(t.b,Ls),Vi.subVectors(t.c,Ls),Zn.subVectors(Hi,Gi),Jn.subVectors(Vi,Hi),mi.subVectors(Gi,Vi);let e=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-mi.z,mi.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,mi.z,0,-mi.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-mi.y,mi.x,0];return!lo(e,Gi,Hi,Vi,oa)||(e=[1,0,0,0,1,0,0,0,1],!lo(e,Gi,Hi,Vi,oa))?!1:(la.crossVectors(Zn,Jn),e=[la.x,la.y,la.z],lo(e,Gi,Hi,Vi,oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Pn=[new F,new F,new F,new F,new F,new F,new F,new F],dn=new F,ra=new pi,Gi=new F,Hi=new F,Vi=new F,Zn=new F,Jn=new F,mi=new F,Ls=new F,oa=new F,la=new F,gi=new F;function lo(n,t,e,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){gi.fromArray(n,a);const o=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),l=t.dot(gi),c=e.dot(gi),d=i.dot(gi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const df=new pi,Is=new F,co=new F;class Wi{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):df.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);const e=Is.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Is,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(co)),this.expandByPoint(Is.copy(t.center).sub(co))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Dn=new F,ho=new F,ca=new F,Qn=new F,uo=new F,da=new F,fo=new F;class lc{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ho.copy(t).add(e).multiplyScalar(.5),ca.copy(e).sub(t).normalize(),Qn.copy(this.origin).sub(ho);const a=t.distanceTo(e)*.5,r=-this.direction.dot(ca),o=Qn.dot(this.direction),l=-Qn.dot(ca),c=Qn.lengthSq(),d=Math.abs(1-r*r);let h,u,f,g;if(d>0)if(h=r*l-o,u=r*o-l,g=a*d,h>=0)if(u>=-g)if(u<=g){const v=1/d;h*=v,u*=v,f=h*(h+r*u+2*o)+u*(r*h+u+2*l)+c}else u=a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+c;else u=-a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-r*a+o)),u=h>0?-a:Math.min(Math.max(-a,-l),a),f=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(h=Math.max(0,-(r*a+o)),u=h>0?a:Math.min(Math.max(-a,-l),a),f=-h*h+u*(u+2*l)+c);else u=r>0?-a:a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ho).addScaledVector(ca,u),f}intersectSphere(t,e){Dn.subVectors(t.center,this.origin);const i=Dn.dot(this.direction),s=Dn.dot(Dn)-i*i,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,a,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(a=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(a=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,i,s,a){uo.subVectors(e,t),da.subVectors(i,t),fo.crossVectors(uo,da);let r=this.direction.dot(fo),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Qn.subVectors(this.origin,t);const l=o*this.direction.dot(da.crossVectors(Qn,da));if(l<0)return null;const c=o*this.direction.dot(uo.cross(Qn));if(c<0||l+c>r)return null;const d=-o*Qn.dot(fo);return d<0?null:this.at(d/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,i,s,a,r,o,l,c,d,h,u,f,g,v,m){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,r,o,l,c,d,h,u,f,g,v,m)}set(t,e,i,s,a,r,o,l,c,d,h,u,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Xi.setFromMatrixColumn(t,0).length(),a=1/Xi.setFromMatrixColumn(t,1).length(),r=1/Xi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){const u=r*d,f=r*h,g=o*d,v=o*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*d,f=l*h,g=c*d,v=c*h;e[0]=u+v*o,e[4]=g*o-f,e[8]=r*c,e[1]=r*h,e[5]=r*d,e[9]=-o,e[2]=f*o-g,e[6]=v+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*d,f=l*h,g=c*d,v=c*h;e[0]=u-v*o,e[4]=-r*h,e[8]=g+f*o,e[1]=f+g*o,e[5]=r*d,e[9]=v-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*d,f=r*h,g=o*d,v=o*h;e[0]=l*d,e[4]=g*c-f,e[8]=u*c+v,e[1]=l*h,e[5]=v*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*c,g=o*l,v=o*c;e[0]=l*d,e[4]=v-u*h,e[8]=g*h+f,e[1]=h,e[5]=r*d,e[9]=-o*d,e[2]=-c*d,e[6]=f*h+g,e[10]=u-v*h}else if(t.order==="XZY"){const u=r*l,f=r*c,g=o*l,v=o*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+v,e[5]=r*d,e[9]=f*h-g,e[2]=g*h-f,e[6]=o*d,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hf,t,uf)}lookAt(t,e,i){const s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),ti.crossVectors(i,Ze),ti.lengthSq()===0&&(Math.abs(i.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),ti.crossVectors(i,Ze)),ti.normalize(),ha.crossVectors(Ze,ti),s[0]=ti.x,s[4]=ha.x,s[8]=Ze.x,s[1]=ti.y,s[5]=ha.y,s[9]=Ze.y,s[2]=ti.z,s[6]=ha.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],b=i[7],_=i[11],y=i[15],x=s[0],A=s[4],P=s[8],E=s[12],T=s[1],C=s[5],L=s[9],N=s[13],B=s[2],z=s[6],G=s[10],j=s[14],W=s[3],it=s[7],rt=s[11],yt=s[15];return a[0]=r*x+o*T+l*B+c*W,a[4]=r*A+o*C+l*z+c*it,a[8]=r*P+o*L+l*G+c*rt,a[12]=r*E+o*N+l*j+c*yt,a[1]=d*x+h*T+u*B+f*W,a[5]=d*A+h*C+u*z+f*it,a[9]=d*P+h*L+u*G+f*rt,a[13]=d*E+h*N+u*j+f*yt,a[2]=g*x+v*T+m*B+p*W,a[6]=g*A+v*C+m*z+p*it,a[10]=g*P+v*L+m*G+p*rt,a[14]=g*E+v*N+m*j+p*yt,a[3]=M*x+b*T+_*B+y*W,a[7]=M*A+b*C+_*z+y*it,a[11]=M*P+b*L+_*G+y*rt,a[15]=M*E+b*N+_*j+y*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+a*l*h-s*c*h-a*o*u+i*c*u+s*o*f-i*l*f)+v*(+e*l*f-e*c*u+a*r*u-s*r*f+s*c*d-a*l*d)+m*(+e*c*h-e*o*f-a*r*h+i*r*f+a*o*d-i*c*d)+p*(-s*o*d-e*l*h+e*o*u+s*r*h-i*r*u+i*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=h*m*c-v*u*c+v*l*f-o*m*f-h*l*p+o*u*p,b=g*u*c-d*m*c-g*l*f+r*m*f+d*l*p-r*u*p,_=d*v*c-g*h*c+g*o*f-r*v*f-d*o*p+r*h*p,y=g*h*l-d*v*l-g*o*u+r*v*u+d*o*m-r*h*m,x=e*M+i*b+s*_+a*y;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/x;return t[0]=M*A,t[1]=(v*u*a-h*m*a-v*s*f+i*m*f+h*s*p-i*u*p)*A,t[2]=(o*m*a-v*l*a+v*s*c-i*m*c-o*s*p+i*l*p)*A,t[3]=(h*l*a-o*u*a-h*s*c+i*u*c+o*s*f-i*l*f)*A,t[4]=b*A,t[5]=(d*m*a-g*u*a+g*s*f-e*m*f-d*s*p+e*u*p)*A,t[6]=(g*l*a-r*m*a-g*s*c+e*m*c+r*s*p-e*l*p)*A,t[7]=(r*u*a-d*l*a+d*s*c-e*u*c-r*s*f+e*l*f)*A,t[8]=_*A,t[9]=(g*h*a-d*v*a-g*i*f+e*v*f+d*i*p-e*h*p)*A,t[10]=(r*v*a-g*o*a+g*i*c-e*v*c-r*i*p+e*o*p)*A,t[11]=(d*o*a-r*h*a-d*i*c+e*h*c+r*i*f-e*o*f)*A,t[12]=y*A,t[13]=(d*v*s-g*h*s+g*i*u-e*v*u-d*i*m+e*h*m)*A,t[14]=(g*o*s-r*v*s-g*i*l+e*v*l+r*i*m-e*o*m)*A,t[15]=(r*h*s-d*o*s+d*i*l-e*h*l-r*i*u+e*o*u)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,a=t.z;return e[0]*=i,e[4]*=s,e[8]*=a,e[1]*=i,e[5]*=s,e[9]*=a,e[2]*=i,e[6]*=s,e[10]*=a,e[3]*=i,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,d=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*r,0,c*l-s*o,d*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,d=r+r,h=o+o,u=a*c,f=a*d,g=a*h,v=r*d,m=r*h,p=o*h,M=l*c,b=l*d,_=l*h,y=i.x,x=i.y,A=i.z;return s[0]=(1-(v+p))*y,s[1]=(f+_)*y,s[2]=(g-b)*y,s[3]=0,s[4]=(f-_)*x,s[5]=(1-(u+p))*x,s[6]=(m+M)*x,s[7]=0,s[8]=(g+b)*A,s[9]=(m-M)*A,s[10]=(1-(u+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let a=Xi.set(s[0],s[1],s[2]).length();const r=Xi.set(s[4],s[5],s[6]).length(),o=Xi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);const c=1/a,d=1/r,h=1/o;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=d,hn.elements[5]*=d,hn.elements[6]*=d,hn.elements[8]*=h,hn.elements[9]*=h,hn.elements[10]*=h,e.setFromRotationMatrix(hn),i.x=a,i.y=r,i.z=o,this}makePerspective(t,e,i,s,a,r,o=yn,l=!1){const c=this.elements,d=2*a/(e-t),h=2*a/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let g,v;if(l)g=a/(r-a),v=r*a/(r-a);else if(o===yn)g=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===sa)g=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,a,r,o=yn,l=!1){const c=this.elements,d=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s);let g,v;if(l)g=1/(r-a),v=r/(r-a);else if(o===yn)g=-2/(r-a),v=-(r+a)/(r-a);else if(o===sa)g=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Xi=new F,hn=new ie,hf=new F(0,0,0),uf=new F(1,1,1),ti=new F,ha=new F,Ze=new F,cc=new ie,dc=new Ps;class Mn{constructor(t=0,e=0,i=0,s=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Bt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return cc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dc.setFromEuler(this),this.setFromQuaternion(dc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class hc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ff=0;const uc=new F,qi=new Ps,Ln=new ie,ua=new F,Us=new F,pf=new F,mf=new Ps,fc=new F(1,0,0),pc=new F(0,1,0),mc=new F(0,0,1),gc={type:"added"},gf={type:"removed"},Yi={type:"childadded",child:null},po={type:"childremoved",child:null};class me extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=me.DEFAULT_UP.clone();const t=new F,e=new Mn,i=new Ps,s=new F(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Ut}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.multiply(qi),this}rotateOnWorldAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.premultiply(qi),this}rotateX(t){return this.rotateOnAxis(fc,t)}rotateY(t){return this.rotateOnAxis(pc,t)}rotateZ(t){return this.rotateOnAxis(mc,t)}translateOnAxis(t,e){return uc.copy(t).applyQuaternion(this.quaternion),this.position.add(uc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fc,t)}translateY(t){return this.translateOnAxis(pc,t)}translateZ(t){return this.translateOnAxis(mc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ua.copy(t):ua.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(Us,ua,this.up):Ln.lookAt(ua,Us,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(Ln),this.quaternion.premultiply(qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gc),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gf),po.child=t,this.dispatchEvent(po),po.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gc),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,pf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,mf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];a(t.shapes,h)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}me.DEFAULT_UP=new F(0,1,0),me.DEFAULT_MATRIX_AUTO_UPDATE=!0,me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new F,In=new F,mo=new F,Un=new F,ji=new F,Ki=new F,vc=new F,go=new F,vo=new F,_o=new F,xo=new fe,yo=new fe,Mo=new fe;class fn{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),un.subVectors(t,e),s.cross(un);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,i,s,a){un.subVectors(s,e),In.subVectors(i,e),mo.subVectors(t,e);const r=un.dot(un),o=un.dot(In),l=un.dot(mo),c=In.dot(In),d=In.dot(mo),h=r*c-o*o;if(h===0)return a.set(0,0,0),null;const u=1/h,f=(c*l-o*d)*u,g=(r*d-o*l)*u;return a.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,i,s,a,r,o,l){return this.getBarycoord(t,e,i,s,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Un.x),l.addScaledVector(r,Un.y),l.addScaledVector(o,Un.z),l)}static getInterpolatedAttribute(t,e,i,s,a,r){return xo.setScalar(0),yo.setScalar(0),Mo.setScalar(0),xo.fromBufferAttribute(t,e),yo.fromBufferAttribute(t,i),Mo.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(xo,a.x),r.addScaledVector(yo,a.y),r.addScaledVector(Mo,a.z),r}static isFrontFacing(t,e,i,s){return un.subVectors(i,e),In.subVectors(t,e),un.cross(In).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),In.subVectors(this.a,this.b),un.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,a){return fn.getInterpolation(t,this.a,this.b,this.c,e,i,s,a)}containsPoint(t){return fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,a=this.c;let r,o;ji.subVectors(s,i),Ki.subVectors(a,i),go.subVectors(t,i);const l=ji.dot(go),c=Ki.dot(go);if(l<=0&&c<=0)return e.copy(i);vo.subVectors(t,s);const d=ji.dot(vo),h=Ki.dot(vo);if(d>=0&&h<=d)return e.copy(s);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(i).addScaledVector(ji,r);_o.subVectors(t,a);const f=ji.dot(_o),g=Ki.dot(_o);if(g>=0&&f<=g)return e.copy(a);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Ki,o);const m=d*g-f*h;if(m<=0&&h-d>=0&&f-g>=0)return vc.subVectors(a,s),o=(h-d)/(h-d+(f-g)),e.copy(s).addScaledVector(vc,o);const p=1/(m+v+u);return r=v*p,o=u*p,e.copy(i).addScaledVector(ji,r).addScaledVector(Ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},fa={h:0,s:0,l:0};function bo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Dt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Wt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Wt.workingColorSpace){if(t=no(t,1),e=Bt(e,0,1),i=Bt(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=bo(r,a,t+1/3),this.g=bo(r,a,t),this.b=bo(r,a,t-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const i=_c[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return Wt.workingToColorSpace(Ue.copy(this),t),Math.round(Bt(Ue.r*255,0,255))*65536+Math.round(Bt(Ue.g*255,0,255))*256+Math.round(Bt(Ue.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.workingToColorSpace(Ue.copy(this),e);const i=Ue.r,s=Ue.g,a=Ue.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=d<=.5?h/(r+o):h/(2-r-o),r){case i:l=(s-a)/h+(s<a?6:0);break;case s:l=(a-i)/h+2;break;case a:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Wt.workingColorSpace){return Wt.workingToColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=ze){Wt.workingToColorSpace(Ue.copy(this),t);const e=Ue.r,i=Ue.g,s=Ue.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(fa);const i=Cs(ei.h,fa.h,e),s=Cs(ei.s,fa.s,e),a=Cs(ei.l,fa.l,e);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*s,this.g=a[1]*e+a[4]*i+a[7]*s,this.b=a[2]*e+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new Dt;Dt.NAMES=_c;let vf=0;class $i extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=Pi,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lr,this.blendDst=cr,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Pi&&(i.blending=this.blending),this.side!==Yn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==lr&&(i.blendSrc=this.blendSrc),this.blendDst!==cr&&(i.blendDst=this.blendDst),this.blendEquation!==ci&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Di&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$l&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class kn extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new F,pa=new zt;let _f=0;class Xe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_f++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Jl,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Oi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Oi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Oi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Oi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Oi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array),a=Ge(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jl&&(t.usage=this.usage),t}}class xc extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class yc extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ce extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let xf=0;const nn=new ie,So=new me,Zi=new F,Je=new pi,ks=new pi,Ee=new F;class Re extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ic(t)?yc:xc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Ut().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,i){return nn.makeTranslation(t,e,i),this.applyMatrix4(nn),this}scale(t,e,i){return nn.makeScale(t,e,i),this.applyMatrix4(nn),this}lookAt(t){return So.lookAt(t),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ce(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const a=e[i];Je.setFromBufferAttribute(a),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(Je.min,ks.min),Je.expandByPoint(Ee),Ee.addVectors(Je.max,ks.max),Je.expandByPoint(Ee)):(Je.expandByPoint(ks.min),Je.expandByPoint(ks.max))}Je.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)Ee.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(Ee));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Ee.fromBufferAttribute(o,c),l&&(Zi.fromBufferAttribute(t,c),Ee.add(Zi)),s=Math.max(s,i.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new F,l[P]=new F;const c=new F,d=new F,h=new F,u=new zt,f=new zt,g=new zt,v=new F,m=new F;function p(P,E,T){c.fromBufferAttribute(i,P),d.fromBufferAttribute(i,E),h.fromBufferAttribute(i,T),u.fromBufferAttribute(a,P),f.fromBufferAttribute(a,E),g.fromBufferAttribute(a,T),d.sub(c),h.sub(c),f.sub(u),g.sub(u);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(C),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(C),o[P].add(v),o[E].add(v),o[T].add(v),l[P].add(m),l[E].add(m),l[T].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,E=M.length;P<E;++P){const T=M[P],C=T.start,L=T.count;for(let N=C,B=C+L;N<B;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const b=new F,_=new F,y=new F,x=new F;function A(P){y.fromBufferAttribute(s,P),x.copy(y);const E=o[P];b.copy(E),b.sub(y.multiplyScalar(y.dot(E))).normalize(),_.crossVectors(x,E);const C=_.dot(l[P])<0?-1:1;r.setXYZW(P,b.x,b.y,b.z,C)}for(let P=0,E=M.length;P<E;++P){const T=M[P],C=T.start,L=T.count;for(let N=C,B=C+L;N<B;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new F,a=new F,r=new F,o=new F,l=new F,c=new F,d=new F,h=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(d),l.add(d),c.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,l){const c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*d;for(let p=0;p<d;p++)u[g++]=c[f++]}return new Xe(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(t.data))}d.length>0&&(s[l]=d,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const a=t.morphAttributes;for(const c in a){const d=[],h=a[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mc=new ie,vi=new lc,ma=new Wi,bc=new F,ga=new F,va=new F,_a=new F,Eo=new F,xa=new F,Sc=new F,ya=new F;class xe extends me{constructor(t=new Re,e=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){xa.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const d=o[l],h=a[l];d!==0&&(Eo.fromBufferAttribute(h,t),r?xa.addScaledVector(Eo,d):xa.addScaledVector(Eo.sub(e),d))}e.add(xa)}return e}raycast(t,e){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(a),vi.copy(t.ray).recast(t.near),!(ma.containsPoint(vi.origin)===!1&&(vi.intersectSphere(ma,bc)===null||vi.origin.distanceToSquared(bc)>(t.far-t.near)**2))&&(Mc.copy(a).invert(),vi.copy(t.ray).applyMatrix4(Mc),!(i.boundingBox!==null&&vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,i){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,y=b;_<y;_+=3){const x=o.getX(_),A=o.getX(_+1),P=o.getX(_+2);s=Ma(this,p,t,i,c,d,h,x,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);s=Ma(this,r,t,i,c,d,h,M,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,y=b;_<y;_+=3){const x=_,A=_+1,P=_+2;s=Ma(this,p,t,i,c,d,h,x,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=m,b=m+1,_=m+2;s=Ma(this,r,t,i,c,d,h,M,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function yf(n,t,e,i,s,a,r,o){let l;if(t.side===Be?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===Yn,o),l===null)return null;ya.copy(o),ya.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ya);return c<e.near||c>e.far?null:{distance:c,point:ya.clone(),object:n}}function Ma(n,t,e,i,s,a,r,o,l,c){n.getVertexPosition(o,ga),n.getVertexPosition(l,va),n.getVertexPosition(c,_a);const d=yf(n,t,e,i,ga,va,_a,Sc);if(d){const h=new F;fn.getBarycoord(Sc,ga,va,_a,h),s&&(d.uv=fn.getInterpolatedAttribute(s,o,l,c,h,new zt)),a&&(d.uv1=fn.getInterpolatedAttribute(a,o,l,c,h,new zt)),r&&(d.normal=fn.getInterpolatedAttribute(r,o,l,c,h,new F),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new F,materialIndex:0};fn.getNormal(ga,va,_a,u.normal),d.face=u,d.barycoord=h}return d}class ni extends Re{constructor(t=1,e=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,r,a,0),g("z","y","x",1,-1,i,e,-t,r,a,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,a,4),g("x","y","z",-1,-1,t,e,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(h,2));function g(v,m,p,M,b,_,y,x,A,P,E){const T=_/A,C=y/P,L=_/2,N=y/2,B=x/2,z=A+1,G=P+1;let j=0,W=0;const it=new F;for(let rt=0;rt<G;rt++){const yt=rt*C-N;for(let Ot=0;Ot<z;Ot++){const ee=Ot*T-L;it[v]=ee*M,it[m]=yt*b,it[p]=B,c.push(it.x,it.y,it.z),it[v]=0,it[m]=0,it[p]=x>0?1:-1,d.push(it.x,it.y,it.z),h.push(Ot/A),h.push(1-rt/P),j+=1}}for(let rt=0;rt<P;rt++)for(let yt=0;yt<A;yt++){const Ot=u+yt+z*rt,ee=u+yt+z*(rt+1),re=u+(yt+1)+z*(rt+1),Yt=u+(yt+1)+z*rt;l.push(Ot,ee,Yt),l.push(ee,re,Yt),W+=6}o.addGroup(f,W,E),f+=W,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ji(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function He(n){const t={};for(let e=0;e<n.length;e++){const i=Ji(n[e]);for(const s in i)t[s]=i[s]}return t}function Mf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ec(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}const bf={clone:Ji,merge:He};var Sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bn extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sf,this.fragmentShader=Ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=Mf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Tc extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new F,wc=new zt,Ac=new zt;class sn extends Tc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Rs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(As*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(As*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,wc,Ac),e.subVectors(Ac,wc)}setViewOffset(t,e,i,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(As*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Qi=-90,ts=1;class Tf extends me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new sn(Qi,ts,t,e);s.layers=this.layers,this.add(s);const a=new sn(Qi,ts,t,e);a.layers=this.layers,this.add(a);const r=new sn(Qi,ts,t,e);r.layers=this.layers,this.add(r);const o=new sn(Qi,ts,t,e);o.layers=this.layers,this.add(o);const l=new sn(Qi,ts,t,e);l.layers=this.layers,this.add(l);const c=new sn(Qi,ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,a),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Rc extends Ie{constructor(t=[],e=Li,i,s,a,r,o,l,c,d){super(t,e,i,s,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wf extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Rc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ni(5,5,5),a=new bn({name:"CubemapFromEquirect",uniforms:Ji(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Be,blending:jn});a.uniforms.tEquirect.value=e;const r=new xe(s,a),o=e.minFilter;return e.minFilter===hi&&(e.minFilter=vn),new Tf(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(a)}}class ke extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Af={type:"move"};class To{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Af)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ke;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class wo{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=i}clone(){return new wo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Rf extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Cf extends Ie{constructor(t=null,e=1,i=1,s,a,r,o,l,c=$e,d=$e,h,u){super(null,r,o,l,c,d,s,a,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cc extends Xe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const es=new ie,Pc=new ie,ba=[],Dc=new pi,Pf=new ie,Ns=new xe,Fs=new Wi;class Sa extends xe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Pf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,es),Dc.copy(t.boundingBox).applyMatrix4(es),this.boundingBox.union(Dc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,es),Fs.copy(t.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Fs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fs.copy(this.boundingSphere),Fs.applyMatrix4(i),t.ray.intersectsSphere(Fs)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,es),Pc.multiplyMatrices(i,es),Ns.matrixWorld=Pc,Ns.raycast(t,ba);for(let r=0,o=ba.length;r<o;r++){const l=ba[r];l.instanceId=a,l.object=this,e.push(l)}ba.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Cf(new Float32Array(s*this.count),s,this.count,Er,xn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ao=new F,Df=new F,Lf=new Ut;class _i{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Ao.subVectors(i,e).cross(Df.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ao),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Lf.getNormalMatrix(t),s=this.coplanarPoint(Ao).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new Wi,If=new zt(.5,.5),Ea=new F;class Ro{constructor(t=new _i,e=new _i,i=new _i,s=new _i,a=new _i,r=new _i){this.planes=[t,e,i,s,a,r]}set(t,e,i,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=yn,i=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],d=a[4],h=a[5],u=a[6],f=a[7],g=a[8],v=a[9],m=a[10],p=a[11],M=a[12],b=a[13],_=a[14],y=a[15];if(s[0].setComponents(c-r,f-d,p-g,y-M).normalize(),s[1].setComponents(c+r,f+d,p+g,y+M).normalize(),s[2].setComponents(c+o,f+h,p+v,y+b).normalize(),s[3].setComponents(c-o,f-h,p-v,y-b).normalize(),i)s[4].setComponents(l,u,m,_).normalize(),s[5].setComponents(c-l,f-u,p-m,y-_).normalize();else if(s[4].setComponents(c-l,f-u,p-m,y-_).normalize(),e===yn)s[5].setComponents(c+l,f+u,p+m,y+_).normalize();else if(e===sa)s[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){xi.center.set(0,0,0);const e=If.distanceTo(t.center);return xi.radius=.7071067811865476+e,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ea.x=s.normal.x>0?t.max.x:t.min.x,Ea.y=s.normal.y>0?t.max.y:t.min.y,Ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Uf extends $i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Lc=new ie,Co=new lc,Ta=new Wi,wa=new F;class kf extends me{constructor(t=new Re,e=new Uf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=a,t.ray.intersectsSphere(Ta)===!1)return;Lc.copy(s).invert(),Co.copy(t.ray).applyMatrix4(Lc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=u,v=f;g<v;g++){const m=c.getX(g);wa.fromBufferAttribute(h,m),Ic(wa,m,l,s,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let g=u,v=f;g<v;g++)wa.fromBufferAttribute(h,g),Ic(wa,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ic(n,t,e,i,s,a,r){const o=Co.distanceSqToPoint(n);if(o<e){const l=new F;Co.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Uc extends Ie{constructor(t,e,i,s,a,r,o,l,c){super(t,e,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kc extends Ie{constructor(t,e,i=ui,s,a,r,o=$e,l=$e,c,d=Ts,h=1){if(d!==Ts&&d!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,s,a,r,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ao(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Nc extends Ie{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Aa extends Re{constructor(t=1,e=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const d=[],h=[],u=[],f=[];let g=0;const v=[],m=i/2;let p=0;M(),r===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(f,2));function M(){const _=new F,y=new F;let x=0;const A=(e-t)/i;for(let P=0;P<=a;P++){const E=[],T=P/a,C=T*(e-t)+t;for(let L=0;L<=s;L++){const N=L/s,B=N*l+o,z=Math.sin(B),G=Math.cos(B);y.x=C*z,y.y=-T*i+m,y.z=C*G,h.push(y.x,y.y,y.z),_.set(z,A,G).normalize(),u.push(_.x,_.y,_.z),f.push(N,1-T),E.push(g++)}v.push(E)}for(let P=0;P<s;P++)for(let E=0;E<a;E++){const T=v[E][P],C=v[E+1][P],L=v[E+1][P+1],N=v[E][P+1];(t>0||E!==0)&&(d.push(T,C,N),x+=3),(e>0||E!==a-1)&&(d.push(C,L,N),x+=3)}c.addGroup(p,x,0),p+=x}function b(_){const y=g,x=new zt,A=new F;let P=0;const E=_===!0?t:e,T=_===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,m*T,0),u.push(0,T,0),f.push(.5,.5),g++;const C=g;for(let L=0;L<=s;L++){const B=L/s*l+o,z=Math.cos(B),G=Math.sin(B);A.x=E*G,A.y=m*T,A.z=E*z,h.push(A.x,A.y,A.z),u.push(0,T,0),x.x=z*.5+.5,x.y=G*.5*T+.5,f.push(x.x,x.y),g++}for(let L=0;L<s;L++){const N=y+L,B=C+L;_===!0?d.push(B,B+1,N):d.push(B+1,B,N),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Aa(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ra extends Re{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const a=[],r=[];o(s),c(i),d(),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(a.slice(),3)),this.setAttribute("uv",new ce(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const b=new F,_=new F,y=new F;for(let x=0;x<e.length;x+=3)f(e[x+0],b),f(e[x+1],_),f(e[x+2],y),l(b,_,y,M)}function l(M,b,_,y){const x=y+1,A=[];for(let P=0;P<=x;P++){A[P]=[];const E=M.clone().lerp(_,P/x),T=b.clone().lerp(_,P/x),C=x-P;for(let L=0;L<=C;L++)L===0&&P===x?A[P][L]=E:A[P][L]=E.clone().lerp(T,L/C)}for(let P=0;P<x;P++)for(let E=0;E<2*(x-P)-1;E++){const T=Math.floor(E/2);E%2===0?(u(A[P][T+1]),u(A[P+1][T]),u(A[P][T])):(u(A[P][T+1]),u(A[P+1][T+1]),u(A[P+1][T]))}}function c(M){const b=new F;for(let _=0;_<a.length;_+=3)b.x=a[_+0],b.y=a[_+1],b.z=a[_+2],b.normalize().multiplyScalar(M),a[_+0]=b.x,a[_+1]=b.y,a[_+2]=b.z}function d(){const M=new F;for(let b=0;b<a.length;b+=3){M.x=a[b+0],M.y=a[b+1],M.z=a[b+2];const _=m(M)/2/Math.PI+.5,y=p(M)/Math.PI+.5;r.push(_,1-y)}g(),h()}function h(){for(let M=0;M<r.length;M+=6){const b=r[M+0],_=r[M+2],y=r[M+4],x=Math.max(b,_,y),A=Math.min(b,_,y);x>.9&&A<.1&&(b<.2&&(r[M+0]+=1),_<.2&&(r[M+2]+=1),y<.2&&(r[M+4]+=1))}}function u(M){a.push(M.x,M.y,M.z)}function f(M,b){const _=M*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function g(){const M=new F,b=new F,_=new F,y=new F,x=new zt,A=new zt,P=new zt;for(let E=0,T=0;E<a.length;E+=9,T+=6){M.set(a[E+0],a[E+1],a[E+2]),b.set(a[E+3],a[E+4],a[E+5]),_.set(a[E+6],a[E+7],a[E+8]),x.set(r[T+0],r[T+1]),A.set(r[T+2],r[T+3]),P.set(r[T+4],r[T+5]),y.copy(M).add(b).add(_).divideScalar(3);const C=m(y);v(x,T+0,M,C),v(A,T+2,b,C),v(P,T+4,_,C)}}function v(M,b,_,y){y<0&&M.x===1&&(r[b]=M.x-1),_.x===0&&_.z===0&&(r[b]=y/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ra(t.vertices,t.indices,t.radius,t.details)}}class Os extends Ra{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Os(t.radius,t.detail)}}class Po extends Ra{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Po(t.radius,t.detail)}}class Ca extends Re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,h=t/o,u=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<d;p++){const M=p*u-r;for(let b=0;b<c;b++){const _=b*h-a;g.push(_,-M,0),v.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const b=M+c*p,_=M+c*(p+1),y=M+1+c*(p+1),x=M+1+c*p;f.push(b,_,x),f.push(_,y,x)}this.setIndex(f),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ca(t.width,t.height,t.widthSegments,t.heightSegments)}}class Bs extends Re{constructor(t=1,e=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const d=[],h=new F,u=new F,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const M=[],b=p/i;let _=0;p===0&&r===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let y=0;y<=e;y++){const x=y/e;h.x=-t*Math.cos(s+x*a)*Math.sin(r+b*o),h.y=t*Math.cos(r+b*o),h.z=t*Math.sin(s+x*a)*Math.sin(r+b*o),g.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),m.push(x+_,1-b),M.push(c++)}d.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){const b=d[p][M+1],_=d[p][M],y=d[p+1][M],x=d[p+1][M+1];(p!==0||r>0)&&f.push(b,_,x),(p!==i-1||l<Math.PI)&&f.push(_,y,x)}this.setIndex(f),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pa extends Re{constructor(t=1,e=.4,i=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:a},i=Math.floor(i),s=Math.floor(s);const r=[],o=[],l=[],c=[],d=new F,h=new F,u=new F;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const v=g/s*a,m=f/i*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),o.push(h.x,h.y,h.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;r.push(v,m,M),r.push(m,p,M)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pa(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class si extends $i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Nf extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ff extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Fc extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Of extends Fc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Do=new ie,Oc=new F,Bc=new F;class Bf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ro,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Oc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oc),Bc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bc),e.updateMatrixWorld(),Do.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Do,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Do)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class zc extends Tc{constructor(t=-1,e=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class zf extends Bf{constructor(){super(new zc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gf extends Fc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new zf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Hf extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Gc(n,t,e,i){const s=Vf(i);switch(e){case ql:return n*t;case Er:return n*t/s.components*s.byteLength;case Tr:return n*t/s.components*s.byteLength;case jl:return n*t*2/s.components*s.byteLength;case wr:return n*t*2/s.components*s.byteLength;case Yl:return n*t*3/s.components*s.byteLength;case cn:return n*t*4/s.components*s.byteLength;case Ar:return n*t*4/s.components*s.byteLength;case Qs:case ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cr:case Dr:return Math.max(n,16)*Math.max(t,8)/4;case Rr:case Pr:return Math.max(n,8)*Math.max(t,8)/2;case Lr:case Ir:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ur:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nr:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Fr:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Or:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Br:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case zr:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Gr:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Hr:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Vr:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Wr:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Xr:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case qr:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Yr:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case jr:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Kr:case $r:case Zr:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Jr:case Qr:return Math.ceil(n/4)*Math.ceil(t/4)*8;case to:case eo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vf(n){switch(n){case _n:case Hl:return{byteLength:1,components:1};case bs:case Vl:case Ss:return{byteLength:2,components:1};case br:case Sr:return{byteLength:2,components:4};case ui:case Mr:case xn:return{byteLength:4,components:1};case Wl:case Xl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:or}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=or);function Hc(){let n=null,t=!1,e=null,i=null;function s(a,r){e(a,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function Wf(n){const t=new WeakMap;function e(o,l){const c=o.array,d=o.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const d=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];n.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var Xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,sp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ap=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,pp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,mp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,gp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Fp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Vp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,tm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Cm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Im=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Om=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Nt={alphahash_fragment:Xf,alphahash_pars_fragment:qf,alphamap_fragment:Yf,alphamap_pars_fragment:jf,alphatest_fragment:Kf,alphatest_pars_fragment:$f,aomap_fragment:Zf,aomap_pars_fragment:Jf,batching_pars_vertex:Qf,batching_vertex:tp,begin_vertex:ep,beginnormal_vertex:np,bsdfs:ip,iridescence_fragment:sp,bumpmap_pars_fragment:ap,clipping_planes_fragment:rp,clipping_planes_pars_fragment:op,clipping_planes_pars_vertex:lp,clipping_planes_vertex:cp,color_fragment:dp,color_pars_fragment:hp,color_pars_vertex:up,color_vertex:fp,common:pp,cube_uv_reflection_fragment:mp,defaultnormal_vertex:gp,displacementmap_pars_vertex:vp,displacementmap_vertex:_p,emissivemap_fragment:xp,emissivemap_pars_fragment:yp,colorspace_fragment:Mp,colorspace_pars_fragment:bp,envmap_fragment:Sp,envmap_common_pars_fragment:Ep,envmap_pars_fragment:Tp,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Fp,envmap_vertex:Ap,fog_vertex:Rp,fog_pars_vertex:Cp,fog_fragment:Pp,fog_pars_fragment:Dp,gradientmap_pars_fragment:Lp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Up,lights_lambert_pars_fragment:kp,lights_pars_begin:Np,lights_toon_fragment:Op,lights_toon_pars_fragment:Bp,lights_phong_fragment:zp,lights_phong_pars_fragment:Gp,lights_physical_fragment:Hp,lights_physical_pars_fragment:Vp,lights_fragment_begin:Wp,lights_fragment_maps:Xp,lights_fragment_end:qp,logdepthbuf_fragment:Yp,logdepthbuf_pars_fragment:jp,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:$p,map_fragment:Zp,map_pars_fragment:Jp,map_particle_fragment:Qp,map_particle_pars_fragment:tm,metalnessmap_fragment:em,metalnessmap_pars_fragment:nm,morphinstance_vertex:im,morphcolor_vertex:sm,morphnormal_vertex:am,morphtarget_pars_vertex:rm,morphtarget_vertex:om,normal_fragment_begin:lm,normal_fragment_maps:cm,normal_pars_fragment:dm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:fm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:mm,clearcoat_pars_fragment:gm,iridescence_pars_fragment:vm,opaque_fragment:_m,packing:xm,premultiplied_alpha_fragment:ym,project_vertex:Mm,dithering_fragment:bm,dithering_pars_fragment:Sm,roughnessmap_fragment:Em,roughnessmap_pars_fragment:Tm,shadowmap_pars_fragment:wm,shadowmap_pars_vertex:Am,shadowmap_vertex:Rm,shadowmask_pars_fragment:Cm,skinbase_vertex:Pm,skinning_pars_vertex:Dm,skinning_vertex:Lm,skinnormal_vertex:Im,specularmap_fragment:Um,specularmap_pars_fragment:km,tonemapping_fragment:Nm,tonemapping_pars_fragment:Fm,transmission_fragment:Om,transmission_pars_fragment:Bm,uv_pars_fragment:zm,uv_pars_vertex:Gm,uv_vertex:Hm,worldpos_vertex:Vm,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},at={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Sn={basic:{uniforms:He([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:He([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:He([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:He([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:He([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:He([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:He([at.points,at.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:He([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:He([at.common,at.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:He([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:He([at.sprite,at.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distanceRGBA:{uniforms:He([at.common,at.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distanceRGBA_vert,fragmentShader:Nt.distanceRGBA_frag},shadow:{uniforms:He([at.lights,at.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};Sn.physical={uniforms:He([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};const Da={r:0,b:0,g:0},yi=new Mn,Wm=new ie;function Xm(n,t,e,i,s,a,r){const o=new Dt(0);let l=a===!0?0:1,c,d,h=null,u=0,f=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function v(b){let _=!1;const y=g(b);y===null?p(o,l):y&&y.isColor&&(p(y,1),_=!0);const x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,_){const y=g(_);y&&(y.isCubeTexture||y.mapping===Zs)?(d===void 0&&(d=new xe(new ni(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Ji(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(x,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),yi.copy(_.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(yi)),d.material.toneMapped=Wt.getTransfer(y.colorSpace)!==Zt,(h!==y||u!==y.version||f!==n.toneMapping)&&(d.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),d.layers.enableAll(),b.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new xe(new Ca(2,2),new bn({name:"BackgroundMaterial",uniforms:Ji(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(y.colorSpace)!==Zt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,_){b.getRGB(Da,Ec(n)),i.buffers.color.setClear(Da.r,Da.g,Da.b,_,r)}function M(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,_=1){o.set(b),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:v,addToRenderList:m,dispose:M}}function qm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let a=s,r=!1;function o(T,C,L,N,B){let z=!1;const G=h(N,L,C);a!==G&&(a=G,c(a.object)),z=f(T,N,L,B),z&&g(T,N,L,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(z||r)&&(r=!1,_(T,C,L,N),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function d(T){return n.deleteVertexArray(T)}function h(T,C,L){const N=L.wireframe===!0;let B=i[T.id];B===void 0&&(B={},i[T.id]=B);let z=B[C.id];z===void 0&&(z={},B[C.id]=z);let G=z[N];return G===void 0&&(G=u(l()),z[N]=G),G}function u(T){const C=[],L=[],N=[];for(let B=0;B<e;B++)C[B]=0,L[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:N,object:T,attributes:{},index:null}}function f(T,C,L,N){const B=a.attributes,z=C.attributes;let G=0;const j=L.getAttributes();for(const W in j)if(j[W].location>=0){const rt=B[W];let yt=z[W];if(yt===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(yt=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(yt=T.instanceColor)),rt===void 0||rt.attribute!==yt||yt&&rt.data!==yt.data)return!0;G++}return a.attributesNum!==G||a.index!==N}function g(T,C,L,N){const B={},z=C.attributes;let G=0;const j=L.getAttributes();for(const W in j)if(j[W].location>=0){let rt=z[W];rt===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(rt=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(rt=T.instanceColor));const yt={};yt.attribute=rt,rt&&rt.data&&(yt.data=rt.data),B[W]=yt,G++}a.attributes=B,a.attributesNum=G,a.index=N}function v(){const T=a.newAttributes;for(let C=0,L=T.length;C<L;C++)T[C]=0}function m(T){p(T,0)}function p(T,C){const L=a.newAttributes,N=a.enabledAttributes,B=a.attributeDivisors;L[T]=1,N[T]===0&&(n.enableVertexAttribArray(T),N[T]=1),B[T]!==C&&(n.vertexAttribDivisor(T,C),B[T]=C)}function M(){const T=a.newAttributes,C=a.enabledAttributes;for(let L=0,N=C.length;L<N;L++)C[L]!==T[L]&&(n.disableVertexAttribArray(L),C[L]=0)}function b(T,C,L,N,B,z,G){G===!0?n.vertexAttribIPointer(T,C,L,B,z):n.vertexAttribPointer(T,C,L,N,B,z)}function _(T,C,L,N){v();const B=N.attributes,z=L.getAttributes(),G=C.defaultAttributeValues;for(const j in z){const W=z[j];if(W.location>=0){let it=B[j];if(it===void 0&&(j==="instanceMatrix"&&T.instanceMatrix&&(it=T.instanceMatrix),j==="instanceColor"&&T.instanceColor&&(it=T.instanceColor)),it!==void 0){const rt=it.normalized,yt=it.itemSize,Ot=t.get(it);if(Ot===void 0)continue;const ee=Ot.buffer,re=Ot.type,Yt=Ot.bytesPerElement,Y=re===n.INT||re===n.UNSIGNED_INT||it.gpuType===Mr;if(it.isInterleavedBufferAttribute){const Z=it.data,ut=Z.stride,Pt=it.offset;if(Z.isInstancedInterleavedBuffer){for(let bt=0;bt<W.locationSize;bt++)p(W.location+bt,Z.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let bt=0;bt<W.locationSize;bt++)m(W.location+bt);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let bt=0;bt<W.locationSize;bt++)b(W.location+bt,yt/W.locationSize,re,rt,ut*Yt,(Pt+yt/W.locationSize*bt)*Yt,Y)}else{if(it.isInstancedBufferAttribute){for(let Z=0;Z<W.locationSize;Z++)p(W.location+Z,it.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Z=0;Z<W.locationSize;Z++)m(W.location+Z);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Z=0;Z<W.locationSize;Z++)b(W.location+Z,yt/W.locationSize,re,rt,yt*Yt,yt/W.locationSize*Z*Yt,Y)}}else if(G!==void 0){const rt=G[j];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(W.location,rt);break;case 3:n.vertexAttrib3fv(W.location,rt);break;case 4:n.vertexAttrib4fv(W.location,rt);break;default:n.vertexAttrib1fv(W.location,rt)}}}}M()}function y(){P();for(const T in i){const C=i[T];for(const L in C){const N=C[L];for(const B in N)d(N[B].object),delete N[B];delete C[L]}delete i[T]}}function x(T){if(i[T.id]===void 0)return;const C=i[T.id];for(const L in C){const N=C[L];for(const B in N)d(N[B].object),delete N[B];delete C[L]}delete i[T.id]}function A(T){for(const C in i){const L=i[C];if(L[T.id]===void 0)continue;const N=L[T.id];for(const B in N)d(N[B].object),delete N[B];delete L[T.id]}}function P(){E(),r=!0,a!==s&&(a=s,c(a.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:E,dispose:y,releaseStatesOfGeometry:x,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Ym(n,t,e){let i;function s(c){i=c}function a(c,d){n.drawArrays(i,c,d),e.update(d,i,1)}function r(c,d,h){h!==0&&(n.drawArraysInstanced(i,c,d,h),e.update(d,i,h))}function o(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];e.update(f,i,1)}function l(c,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],d[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,d,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=d[v]*u[v];e.update(g,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function jm(n,t,e,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==cn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const P=A===Ss&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==_n&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==xn&&!P)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,x=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:y,maxSamples:x}}function Km(n){const t=this;let e=null,i=0,s=!1,a=!1;const r=new _i,o=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||i!==0||s;return s=u,i=h.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||a&&!m)a?d(null):c();else{const M=a?0:i,b=M*4;let _=p.clippingState||null;l.value=_,_=d(g,u,b,f);for(let y=0;y!==b;++y)_[y]=e[y];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,u,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,_=f;b!==v;++b,_+=4)r.copy(h[b]).applyMatrix4(M,o),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function $m(n){let t=new WeakMap;function e(r,o){return o===vr?r.mapping=Li:o===_r&&(r.mapping=Ii),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===vr||o===_r)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new wf(l.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}const ns=4,Vc=[.125,.215,.35,.446,.526,.582],Mi=20,Lo=new zc,Wc=new Dt;let Io=null,Uo=0,ko=0,No=!1;const bi=(1+Math.sqrt(5))/2,is=1/bi,Xc=[new F(-bi,is,0),new F(bi,is,0),new F(-is,0,bi),new F(is,0,bi),new F(0,bi,-is),new F(0,bi,is),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Zm=new F;class qc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,a={}){const{size:r=256,position:o=Zm}=a;Io=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Io,Uo,ko),this._renderer.xr.enabled=No,t.scissorTest=!1,La(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Li||t.mapping===Ii?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Io=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Ss,format:cn,colorSpace:Ui,depthBuffer:!1},s=Yc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yc(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jm(a)),this._blurMaterial=Qm(a,t,e)}return s}_compileMaterial(t){const e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,Lo)}_sceneToCubeUV(t,e,i,s,a){const l=new sn(90,1,e,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Wc),h.toneMapping=Kn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new kn({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),m=new xe(new ni,v);let p=!1;const M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,p=!0):(v.color.copy(Wc),p=!0);for(let b=0;b<6;b++){const _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+d[b],a.y,a.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+d[b],a.z)):(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+d[b]));const y=this._cubeSize;La(s,_*y,b>2?y:0,y,y),h.setRenderTarget(s),p&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Li||t.mapping===Ii;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jc());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new xe(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;La(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,Lo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Xc[(s-a-1)%Xc.length];this._blur(t,a-1,a,r,o)}e.autoClear=i}_blur(t,e,i,s,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",a),this._halfBlur(r,t,i,i,s,"longitudinal",a)}_halfBlur(t,e,i,s,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new xe(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Mi-1),v=a/g,m=isFinite(a)?1+Math.floor(d*v):Mi;m>Mi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mi}`);const p=[];let M=0;for(let A=0;A<Mi;++A){const P=A/v,E=Math.exp(-P*P/2);p.push(E),A===0?M+=E:A<m&&(M+=2*E)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-i;const _=this._sizeLods[s],y=3*_*(s>b-ns?s-b+ns:0),x=4*(this._cubeSize-_);La(e,y,x,3*_,2*_),l.setRenderTarget(e),l.render(h,Lo)}}function Jm(n){const t=[],e=[],i=[];let s=n;const a=n-ns+1+Vc.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let l=1/o;r>n-ns?l=Vc[r-n+ns-1]:r===0&&(l=0),i.push(l);const c=1/(o-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),b=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let x=0;x<f;x++){const A=x%3*2/3-1,P=x>2?0:-1,E=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];M.set(E,v*g*x),b.set(u,m*g*x);const T=[x,x,x,x,x,x];_.set(T,p*g*x)}const y=new Re;y.setAttribute("position",new Xe(M,v)),y.setAttribute("uv",new Xe(b,m)),y.setAttribute("faceIndex",new Xe(_,p)),t.push(y),s>ns&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Yc(n,t,e){const i=new fi(n,t,e);return i.texture.mapping=Zs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function La(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Qm(n,t,e){const i=new Float32Array(Mi),s=new F(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function jc(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Kc(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Fo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function tg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===vr||l===_r,d=l===Li||l===Ii;if(c||d){let h=t.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new qc(n)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new qc(n)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function eg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ds("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ng(n,t,e,i){const s={},a=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",r),delete s[u.id];const f=a.get(u);f&&(t.remove(f),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const f in u)t.update(u[f],n.ARRAY_BUFFER)}function c(h){const u=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let b=0,_=M.length;b<_;b+=3){const y=M[b+0],x=M[b+1],A=M[b+2];u.push(y,x,x,A,A,y)}}else if(g!==void 0){const M=g.array;v=g.version;for(let b=0,_=M.length/3-1;b<_;b+=3){const y=b+0,x=b+1,A=b+2;u.push(y,x,x,A,A,y)}}else return;const m=new(ic(u)?yc:xc)(u,1);m.version=v;const p=a.get(h);p&&t.remove(p),a.set(h,m)}function d(h){const u=a.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function ig(n,t,e){let i;function s(u){i=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,f){n.drawElements(i,f,a,u*r),e.update(f,i,1)}function c(u,f,g){g!==0&&(n.drawElementsInstanced(i,f,a,u*r,g),e.update(f,i,g))}function d(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function h(u,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/r,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,a,u,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function sg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=o*(a/3);break;case n.LINES:e.lines+=o*(a/2);break;case n.LINE_STRIP:e.lines+=o*(a-1);break;case n.LINE_LOOP:e.lines+=o*a;break;case n.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ag(n,t,e){const i=new WeakMap,s=new fe;function a(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(o);if(u===void 0||u.count!==h){let E=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let b=0;f===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let _=o.attributes.position.count*b,y=1;_>t.maxTextureSize&&(y=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const x=new Float32Array(_*y*4*h),A=new oc(x,_,y,h);A.type=xn,A.needsUpdate=!0;const P=b*4;for(let T=0;T<h;T++){const C=m[T],L=p[T],N=M[T],B=_*y*4*T;for(let z=0;z<C.count;z++){const G=z*P;f===!0&&(s.fromBufferAttribute(C,z),x[B+G+0]=s.x,x[B+G+1]=s.y,x[B+G+2]=s.z,x[B+G+3]=0),g===!0&&(s.fromBufferAttribute(L,z),x[B+G+4]=s.x,x[B+G+5]=s.y,x[B+G+6]=s.z,x[B+G+7]=0),v===!0&&(s.fromBufferAttribute(N,z),x[B+G+8]=s.x,x[B+G+9]=s.y,x[B+G+10]=s.z,x[B+G+11]=N.itemSize===4?s.w:1)}}u={count:h,texture:A,size:new zt(_,y)},i.set(o,u),o.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function rg(n,t,e,i){let s=new WeakMap;function a(l){const c=i.render.frame,d=l.geometry,h=t.get(l,d);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function r(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}const $c=new Ie,Zc=new kc(1,1),Jc=new oc,Qc=new cf,td=new Rc,ed=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),ad=new Float32Array(4);function ss(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let a=ed[s];if(a===void 0&&(a=new Float32Array(s),ed[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,n[r].toArray(a,o)}return a}function Me(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function be(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ia(n,t){let e=nd[t];e===void 0&&(e=new Int32Array(t),nd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function og(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function lg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;n.uniform2fv(this.addr,t),be(e,t)}}function cg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;n.uniform3fv(this.addr,t),be(e,t)}}function dg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;n.uniform4fv(this.addr,t),be(e,t)}}function hg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Me(e,i))return;ad.set(i),n.uniformMatrix2fv(this.addr,!1,ad),be(e,i)}}function ug(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Me(e,i))return;sd.set(i),n.uniformMatrix3fv(this.addr,!1,sd),be(e,i)}}function fg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Me(e,i))return;id.set(i),n.uniformMatrix4fv(this.addr,!1,id),be(e,i)}}function pg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function mg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;n.uniform2iv(this.addr,t),be(e,t)}}function gg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;n.uniform3iv(this.addr,t),be(e,t)}}function vg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;n.uniform4iv(this.addr,t),be(e,t)}}function _g(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function xg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;n.uniform2uiv(this.addr,t),be(e,t)}}function yg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;n.uniform3uiv(this.addr,t),be(e,t)}}function Mg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;n.uniform4uiv(this.addr,t),be(e,t)}}function bg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(Zc.compareFunction=Zl,a=Zc):a=$c,e.setTexture2D(t||a,s)}function Sg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Qc,s)}function Eg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||td,s)}function Tg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Jc,s)}function wg(n){switch(n){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return dg;case 35674:return hg;case 35675:return ug;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return vg;case 5125:return _g;case 36294:return xg;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Tg}}function Ag(n,t){n.uniform1fv(this.addr,t)}function Rg(n,t){const e=ss(t,this.size,2);n.uniform2fv(this.addr,e)}function Cg(n,t){const e=ss(t,this.size,3);n.uniform3fv(this.addr,e)}function Pg(n,t){const e=ss(t,this.size,4);n.uniform4fv(this.addr,e)}function Dg(n,t){const e=ss(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Lg(n,t){const e=ss(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ig(n,t){const e=ss(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ug(n,t){n.uniform1iv(this.addr,t)}function kg(n,t){n.uniform2iv(this.addr,t)}function Ng(n,t){n.uniform3iv(this.addr,t)}function Fg(n,t){n.uniform4iv(this.addr,t)}function Og(n,t){n.uniform1uiv(this.addr,t)}function Bg(n,t){n.uniform2uiv(this.addr,t)}function zg(n,t){n.uniform3uiv(this.addr,t)}function Gg(n,t){n.uniform4uiv(this.addr,t)}function Hg(n,t,e){const i=this.cache,s=t.length,a=Ia(e,s);Me(i,a)||(n.uniform1iv(this.addr,a),be(i,a));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||$c,a[r])}function Vg(n,t,e){const i=this.cache,s=t.length,a=Ia(e,s);Me(i,a)||(n.uniform1iv(this.addr,a),be(i,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Qc,a[r])}function Wg(n,t,e){const i=this.cache,s=t.length,a=Ia(e,s);Me(i,a)||(n.uniform1iv(this.addr,a),be(i,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||td,a[r])}function Xg(n,t,e){const i=this.cache,s=t.length,a=Ia(e,s);Me(i,a)||(n.uniform1iv(this.addr,a),be(i,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Jc,a[r])}function qg(n){switch(n){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return Pg;case 35674:return Dg;case 35675:return Lg;case 35676:return Ig;case 5124:case 35670:return Ug;case 35667:case 35671:return kg;case 35668:case 35672:return Ng;case 35669:case 35673:return Fg;case 5125:return Og;case 36294:return Bg;case 36295:return zg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}class Yg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=wg(e.type)}}class jg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qg(e.type)}}class Kg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],i)}}}const Oo=/(\w+)(\])?(\[|\.)?/g;function rd(n,t){n.seq.push(t),n.map[t.id]=t}function $g(n,t,e){const i=n.name,s=i.length;for(Oo.lastIndex=0;;){const a=Oo.exec(i),r=Oo.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){rd(e,c===void 0?new Yg(o,n,t):new jg(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Kg(o),rd(e,h)),e=h}}}class Ua{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=t.getActiveUniform(e,s),r=t.getUniformLocation(e,a.name);$g(a,r,this)}}setValue(t,e,i,s){const a=this.map[e];a!==void 0&&a.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function od(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Zg=37297;let Jg=0;function Qg(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const ld=new Ut;function t0(n){Wt._getMatrix(ld,Wt.workingColorSpace,n);const t=`mat3( ${ld.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(n)){case ia:return[t,"LinearTransferOETF"];case Zt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function cd(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),a=(n.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+Qg(n.getShaderSource(t),o)}else return a}function e0(n,t){const e=t0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function n0(n,t){let e;switch(t){case yu:e="Linear";break;case Mu:e="Reinhard";break;case bu:e="Cineon";break;case Su:e="ACESFilmic";break;case Tu:e="AgX";break;case wu:e="Neutral";break;case Eu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ka=new F;function i0(){Wt.getLuminanceCoefficients(ka);const n=ka.x.toFixed(4),t=ka.y.toFixed(4),e=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function a0(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function r0(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(t,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:n.getAttribLocation(t,r),locationSize:o}}return e}function zs(n){return n!==""}function dd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const o0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bo(n){return n.replace(o0,c0)}const l0=new Map;function c0(n,t){let e=Nt[t];if(e===void 0){const i=l0.get(t);if(i!==void 0)e=Nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Bo(e)}const d0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(n){return n.replace(d0,h0)}function h0(n,t,e,i){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function fd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function u0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===kl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Nl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Rn&&(t="SHADOWMAP_TYPE_VSM"),t}function f0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Li:case Ii:t="ENVMAP_TYPE_CUBE";break;case Zs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function p0(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ii&&(t="ENVMAP_MODE_REFRACTION"),t}function m0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zl:t="ENVMAP_BLENDING_MULTIPLY";break;case _u:t="ENVMAP_BLENDING_MIX";break;case xu:t="ENVMAP_BLENDING_ADD";break}return t}function g0(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function v0(n,t,e,i){const s=n.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=u0(e),c=f0(e),d=p0(e),h=m0(e),u=g0(e),f=s0(e),g=a0(a),v=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zs).join(`
`),p.length>0&&(p+=`
`)):(m=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),p=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?Nt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?n0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,e0("linearToOutputTexel",e.outputColorSpace),i0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zs).join(`
`)),r=Bo(r),r=dd(r,e),r=hd(r,e),o=Bo(o),o=dd(o,e),o=hd(o,e),r=ud(r),o=ud(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=M+m+r,_=M+p+o,y=od(s,s.VERTEX_SHADER,b),x=od(s,s.FRAGMENT_SHADER,_);s.attachShader(v,y),s.attachShader(v,x),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(C){if(n.debug.checkShaderErrors){const L=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(y)||"",B=s.getShaderInfoLog(x)||"",z=L.trim(),G=N.trim(),j=B.trim();let W=!0,it=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,y,x);else{const rt=cd(s,y,"vertex"),yt=cd(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+rt+`
`+yt)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(G===""||j==="")&&(it=!1);it&&(C.diagnostics={runnable:W,programLog:z,vertexShader:{log:G,prefix:m},fragmentShader:{log:j,prefix:p}})}s.deleteShader(y),s.deleteShader(x),P=new Ua(s,v),E=r0(s,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(v,Zg)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=x,this}let _0=0;class x0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new y0(t),e.set(t,i)),i}}class y0{constructor(t){this.id=_0++,this.code=t,this.usedTimes=0}}function M0(n,t,e,i,s,a,r){const o=new hc,l=new x0,c=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,T,C,L,N){const B=L.fog,z=N.geometry,G=E.isMeshStandardMaterial?L.environment:null,j=(E.isMeshStandardMaterial?e:t).get(E.envMap||G),W=j&&j.mapping===Zs?j.image.height:null,it=g[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const rt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,yt=rt!==void 0?rt.length:0;let Ot=0;z.morphAttributes.position!==void 0&&(Ot=1),z.morphAttributes.normal!==void 0&&(Ot=2),z.morphAttributes.color!==void 0&&(Ot=3);let ee,re,Yt,Y;if(it){const jt=Sn[it];ee=jt.vertexShader,re=jt.fragmentShader}else ee=E.vertexShader,re=E.fragmentShader,l.update(E),Yt=l.getVertexShaderID(E),Y=l.getFragmentShaderID(E);const Z=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),Pt=N.isInstancedMesh===!0,bt=N.isBatchedMesh===!0,Ht=!!E.map,Oe=!!E.matcap,D=!!j,oe=!!E.aoMap,It=!!E.lightMap,Rt=!!E.bumpMap,mt=!!E.normalMap,le=!!E.displacementMap,gt=!!E.emissiveMap,Ft=!!E.metalnessMap,Ae=!!E.roughnessMap,ve=E.anisotropy>0,R=E.clearcoat>0,S=E.dispersion>0,O=E.iridescence>0,q=E.sheen>0,$=E.transmission>0,X=ve&&!!E.anisotropyMap,Mt=R&&!!E.clearcoatMap,nt=R&&!!E.clearcoatNormalMap,vt=R&&!!E.clearcoatRoughnessMap,_t=O&&!!E.iridescenceMap,tt=O&&!!E.iridescenceThicknessMap,ct=q&&!!E.sheenColorMap,At=q&&!!E.sheenRoughnessMap,xt=!!E.specularMap,ot=!!E.specularColorMap,kt=!!E.specularIntensityMap,I=$&&!!E.transmissionMap,et=$&&!!E.thicknessMap,st=!!E.gradientMap,ht=!!E.alphaMap,J=E.alphaTest>0,K=!!E.alphaHash,pt=!!E.extensions;let Lt=Kn;E.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Lt=n.toneMapping);const ne={shaderID:it,shaderType:E.type,shaderName:E.name,vertexShader:ee,fragmentShader:re,defines:E.defines,customVertexShaderID:Yt,customFragmentShaderID:Y,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:bt,batchingColor:bt&&N._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&N.instanceColor!==null,instancingMorph:Pt&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ui,alphaToCoverage:!!E.alphaToCoverage,map:Ht,matcap:Oe,envMap:D,envMapMode:D&&j.mapping,envMapCubeUVHeight:W,aoMap:oe,lightMap:It,bumpMap:Rt,normalMap:mt,displacementMap:u&&le,emissiveMap:gt,normalMapObjectSpace:mt&&E.normalMapType===Pu,normalMapTangentSpace:mt&&E.normalMapType===Kl,metalnessMap:Ft,roughnessMap:Ae,anisotropy:ve,anisotropyMap:X,clearcoat:R,clearcoatMap:Mt,clearcoatNormalMap:nt,clearcoatRoughnessMap:vt,dispersion:S,iridescence:O,iridescenceMap:_t,iridescenceThicknessMap:tt,sheen:q,sheenColorMap:ct,sheenRoughnessMap:At,specularMap:xt,specularColorMap:ot,specularIntensityMap:kt,transmission:$,transmissionMap:I,thicknessMap:et,gradientMap:st,opaque:E.transparent===!1&&E.blending===Pi&&E.alphaToCoverage===!1,alphaMap:ht,alphaTest:J,alphaHash:K,combine:E.combine,mapUv:Ht&&v(E.map.channel),aoMapUv:oe&&v(E.aoMap.channel),lightMapUv:It&&v(E.lightMap.channel),bumpMapUv:Rt&&v(E.bumpMap.channel),normalMapUv:mt&&v(E.normalMap.channel),displacementMapUv:le&&v(E.displacementMap.channel),emissiveMapUv:gt&&v(E.emissiveMap.channel),metalnessMapUv:Ft&&v(E.metalnessMap.channel),roughnessMapUv:Ae&&v(E.roughnessMap.channel),anisotropyMapUv:X&&v(E.anisotropyMap.channel),clearcoatMapUv:Mt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:nt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:At&&v(E.sheenRoughnessMap.channel),specularMapUv:xt&&v(E.specularMap.channel),specularColorMapUv:ot&&v(E.specularColorMap.channel),specularIntensityMapUv:kt&&v(E.specularIntensityMap.channel),transmissionMapUv:I&&v(E.transmissionMap.channel),thicknessMapUv:et&&v(E.thicknessMap.channel),alphaMapUv:ht&&v(E.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(mt||ve),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(Ht||ht),fog:!!B,useFog:E.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ut,skinning:N.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ot,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Lt,decodeVideoTexture:Ht&&E.map.isVideoTexture===!0&&Wt.getTransfer(E.map.colorSpace)===Zt,decodeVideoTextureEmissive:gt&&E.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(E.emissiveMap.colorSpace)===Zt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ln,flipSided:E.side===Be,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:pt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&E.extensions.multiDraw===!0||bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function p(E){const T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(const C in E.defines)T.push(C),T.push(E.defines[C]);return E.isRawShaderMaterial===!1&&(M(T,E),b(T,E),T.push(n.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function M(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function b(E,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),E.push(o.mask)}function _(E){const T=g[E.type];let C;if(T){const L=Sn[T];C=bf.clone(L.uniforms)}else C=E.uniforms;return C}function y(E,T){let C;for(let L=0,N=d.length;L<N;L++){const B=d[L];if(B.cacheKey===T){C=B,++C.usedTimes;break}}return C===void 0&&(C=new v0(n,T,E,a),d.push(C)),C}function x(E){if(--E.usedTimes===0){const T=d.indexOf(E);d[T]=d[d.length-1],d.pop(),E.destroy()}}function A(E){l.remove(E)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:y,releaseProgram:x,releaseShaderCache:A,programs:d,dispose:P}}function b0(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:a}}function S0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function pd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function md(){const n=[];let t=0;const e=[],i=[],s=[];function a(){t=0,e.length=0,i.length=0,s.length=0}function r(h,u,f,g,v,m){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},n[t]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function o(h,u,f,g,v,m){const p=r(h,u,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,u,f,g,v,m){const p=r(h,u,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,u){e.length>1&&e.sort(h||S0),i.length>1&&i.sort(u||pd),s.length>1&&s.sort(u||pd)}function d(){for(let h=t,u=n.length;h<u;h++){const f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:a,push:o,unshift:l,finish:d,sort:c}}function E0(){let n=new WeakMap;function t(i,s){const a=n.get(i);let r;return a===void 0?(r=new md,n.set(i,[r])):s>=a.length?(r=new md,a.push(r)):r=a[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function T0(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Dt};break;case"SpotLight":e={position:new F,direction:new F,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function w0(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let A0=0;function R0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function C0(n){const t=new T0,e=w0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const s=new F,a=new ie,r=new ie;function o(c){let d=0,h=0,u=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,b=0,_=0,y=0,x=0,A=0;c.sort(R0);for(let E=0,T=c.length;E<T;E++){const C=c[E],L=C.color,N=C.intensity,B=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=L.r*N,h+=L.g*N,u+=L.b*N;else if(C.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(C.sh.coefficients[G],N);A++}else if(C.isDirectionalLight){const G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const j=C.shadow,W=e.get(C);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=z,i.directionalShadowMatrix[f]=C.shadow.matrix,M++}i.directional[f]=G,f++}else if(C.isSpotLight){const G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(L).multiplyScalar(N),G.distance=B,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,i.spot[v]=G;const j=C.shadow;if(C.map&&(i.spotLightMap[y]=C.map,y++,j.updateMatrices(C),C.castShadow&&x++),i.spotLightMatrix[v]=j.matrix,C.castShadow){const W=e.get(C);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=z,_++}v++}else if(C.isRectAreaLight){const G=t.get(C);G.color.copy(L).multiplyScalar(N),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=G,m++}else if(C.isPointLight){const G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){const j=C.shadow,W=e.get(C);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=C.shadow.matrix,b++}i.point[g]=G,g++}else if(C.isHemisphereLight){const G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(N),G.groundColor.copy(C.groundColor).multiplyScalar(N),i.hemi[p]=G,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==b||P.numSpotShadows!==_||P.numSpotMaps!==y||P.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=_+y-x,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=A,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=b,P.numSpotShadows=_,P.numSpotMaps=y,P.numLightProbes=A,i.version=A0++)}function l(c,d){let h=0,u=0,f=0,g=0,v=0;const m=d.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const b=c[p];if(b.isDirectionalLight){const _=i.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(b.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),r.identity(),a.copy(b.matrixWorld),a.premultiply(m),r.extractRotation(a),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(b.isPointLight){const _=i.point[u];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function gd(n){const t=new C0(n),e=[],i=[];function s(d){c.camera=d,e.length=0,i.length=0}function a(d){e.push(d)}function r(d){i.push(d)}function o(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function P0(n){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new gd(n),t.set(s,[o])):a>=r.length?(o=new gd(n),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const D0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function I0(n,t,e){let i=new Ro;const s=new zt,a=new zt,r=new fe,o=new Nf({depthPacking:Cu}),l=new Ff,c={},d=e.maxTextureSize,h={[Yn]:Be,[Be]:Yn,[ln]:ln},u=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:D0,fragmentShader:L0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Re;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new xe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kl;let p=this.type;this.render=function(x,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;const E=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(jn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const N=p!==Rn&&this.type===Rn,B=p===Rn&&this.type!==Rn;for(let z=0,G=x.length;z<G;z++){const j=x[z],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const it=W.getFrameExtents();if(s.multiply(it),a.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/it.x),s.x=a.x*it.x,W.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/it.y),s.y=a.y*it.y,W.mapSize.y=a.y)),W.map===null||N===!0||B===!0){const yt=this.type!==Rn?{minFilter:$e,magFilter:$e}:{};W.map!==null&&W.map.dispose(),W.map=new fi(s.x,s.y,yt),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const rt=W.getViewportCount();for(let yt=0;yt<rt;yt++){const Ot=W.getViewport(yt);r.set(a.x*Ot.x,a.y*Ot.y,a.x*Ot.z,a.y*Ot.w),L.viewport(r),W.updateMatrices(j,yt),i=W.getFrustum(),_(A,P,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===Rn&&M(W,P),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,T,C)};function M(x,A){const P=t.update(v);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new fi(s.x,s.y)),u.uniforms.shadow_pass.value=x.map.texture,u.uniforms.resolution.value=x.mapSize,u.uniforms.radius.value=x.radius,n.setRenderTarget(x.mapPass),n.clear(),n.renderBufferDirect(A,null,P,u,v,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value=x.mapSize,f.uniforms.radius.value=x.radius,n.setRenderTarget(x.map),n.clear(),n.renderBufferDirect(A,null,P,f,v,null)}function b(x,A,P,E){let T=null;const C=P.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(C!==void 0)T=C;else if(T=P.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const L=T.uuid,N=A.uuid;let B=c[L];B===void 0&&(B={},c[L]=B);let z=B[N];z===void 0&&(z=T.clone(),B[N]=z,A.addEventListener("dispose",y)),T=z}if(T.visible=A.visible,T.wireframe=A.wireframe,E===Rn?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:h[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,P.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const L=n.properties.get(T);L.light=P}return T}function _(x,A,P,E,T){if(x.visible===!1)return;if(x.layers.test(A.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&T===Rn)&&(!x.frustumCulled||i.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,x.matrixWorld);const N=t.update(x),B=x.material;if(Array.isArray(B)){const z=N.groups;for(let G=0,j=z.length;G<j;G++){const W=z[G],it=B[W.materialIndex];if(it&&it.visible){const rt=b(x,it,E,T);x.onBeforeShadow(n,x,A,P,N,rt,W),n.renderBufferDirect(P,null,N,rt,x,W),x.onAfterShadow(n,x,A,P,N,rt,W)}}}else if(B.visible){const z=b(x,B,E,T);x.onBeforeShadow(n,x,A,P,N,z,null),n.renderBufferDirect(P,null,N,z,x,null),x.onAfterShadow(n,x,A,P,N,z,null)}}const L=x.children;for(let N=0,B=L.length;N<B;N++)_(L[N],A,P,E,T)}function y(x){x.target.removeEventListener("dispose",y);for(const P in c){const E=c[P],T=x.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}const U0={[dr]:hr,[ur]:mr,[fr]:gr,[Di]:pr,[hr]:dr,[mr]:ur,[gr]:fr,[pr]:Di};function k0(n,t){function e(){let I=!1;const et=new fe;let st=null;const ht=new fe(0,0,0,0);return{setMask:function(J){st!==J&&!I&&(n.colorMask(J,J,J,J),st=J)},setLocked:function(J){I=J},setClear:function(J,K,pt,Lt,ne){ne===!0&&(J*=Lt,K*=Lt,pt*=Lt),et.set(J,K,pt,Lt),ht.equals(et)===!1&&(n.clearColor(J,K,pt,Lt),ht.copy(et))},reset:function(){I=!1,st=null,ht.set(-1,0,0,0)}}}function i(){let I=!1,et=!1,st=null,ht=null,J=null;return{setReversed:function(K){if(et!==K){const pt=t.get("EXT_clip_control");K?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),et=K;const Lt=J;J=null,this.setClear(Lt)}},getReversed:function(){return et},setTest:function(K){K?Z(n.DEPTH_TEST):ut(n.DEPTH_TEST)},setMask:function(K){st!==K&&!I&&(n.depthMask(K),st=K)},setFunc:function(K){if(et&&(K=U0[K]),ht!==K){switch(K){case dr:n.depthFunc(n.NEVER);break;case hr:n.depthFunc(n.ALWAYS);break;case ur:n.depthFunc(n.LESS);break;case Di:n.depthFunc(n.LEQUAL);break;case fr:n.depthFunc(n.EQUAL);break;case pr:n.depthFunc(n.GEQUAL);break;case mr:n.depthFunc(n.GREATER);break;case gr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=K}},setLocked:function(K){I=K},setClear:function(K){J!==K&&(et&&(K=1-K),n.clearDepth(K),J=K)},reset:function(){I=!1,st=null,ht=null,J=null,et=!1}}}function s(){let I=!1,et=null,st=null,ht=null,J=null,K=null,pt=null,Lt=null,ne=null;return{setTest:function(jt){I||(jt?Z(n.STENCIL_TEST):ut(n.STENCIL_TEST))},setMask:function(jt){et!==jt&&!I&&(n.stencilMask(jt),et=jt)},setFunc:function(jt,Vn,wn){(st!==jt||ht!==Vn||J!==wn)&&(n.stencilFunc(jt,Vn,wn),st=jt,ht=Vn,J=wn)},setOp:function(jt,Vn,wn){(K!==jt||pt!==Vn||Lt!==wn)&&(n.stencilOp(jt,Vn,wn),K=jt,pt=Vn,Lt=wn)},setLocked:function(jt){I=jt},setClear:function(jt){ne!==jt&&(n.clearStencil(jt),ne=jt)},reset:function(){I=!1,et=null,st=null,ht=null,J=null,K=null,pt=null,Lt=null,ne=null}}}const a=new e,r=new i,o=new s,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,b=null,_=null,y=null,x=null,A=new Dt(0,0,0),P=0,E=!1,T=null,C=null,L=null,N=null,B=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,j=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=j>=2);let it=null,rt={};const yt=n.getParameter(n.SCISSOR_BOX),Ot=n.getParameter(n.VIEWPORT),ee=new fe().fromArray(yt),re=new fe().fromArray(Ot);function Yt(I,et,st,ht){const J=new Uint8Array(4),K=n.createTexture();n.bindTexture(I,K),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let pt=0;pt<st;pt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,J):n.texImage2D(et+pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,J);return K}const Y={};Y[n.TEXTURE_2D]=Yt(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Z(n.DEPTH_TEST),r.setFunc(Di),Rt(!1),mt(Ul),Z(n.CULL_FACE),oe(jn);function Z(I){d[I]!==!0&&(n.enable(I),d[I]=!0)}function ut(I){d[I]!==!1&&(n.disable(I),d[I]=!1)}function Pt(I,et){return h[I]!==et?(n.bindFramebuffer(I,et),h[I]=et,I===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=et),I===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=et),!0):!1}function bt(I,et){let st=f,ht=!1;if(I){st=u.get(et),st===void 0&&(st=[],u.set(et,st));const J=I.textures;if(st.length!==J.length||st[0]!==n.COLOR_ATTACHMENT0){for(let K=0,pt=J.length;K<pt;K++)st[K]=n.COLOR_ATTACHMENT0+K;st.length=J.length,ht=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,ht=!0);ht&&n.drawBuffers(st)}function Ht(I){return g!==I?(n.useProgram(I),g=I,!0):!1}const Oe={[ci]:n.FUNC_ADD,[eu]:n.FUNC_SUBTRACT,[nu]:n.FUNC_REVERSE_SUBTRACT};Oe[iu]=n.MIN,Oe[su]=n.MAX;const D={[au]:n.ZERO,[ru]:n.ONE,[ou]:n.SRC_COLOR,[lr]:n.SRC_ALPHA,[fu]:n.SRC_ALPHA_SATURATE,[hu]:n.DST_COLOR,[cu]:n.DST_ALPHA,[lu]:n.ONE_MINUS_SRC_COLOR,[cr]:n.ONE_MINUS_SRC_ALPHA,[uu]:n.ONE_MINUS_DST_COLOR,[du]:n.ONE_MINUS_DST_ALPHA,[pu]:n.CONSTANT_COLOR,[mu]:n.ONE_MINUS_CONSTANT_COLOR,[gu]:n.CONSTANT_ALPHA,[vu]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(I,et,st,ht,J,K,pt,Lt,ne,jt){if(I===jn){v===!0&&(ut(n.BLEND),v=!1);return}if(v===!1&&(Z(n.BLEND),v=!0),I!==tu){if(I!==m||jt!==E){if((p!==ci||_!==ci)&&(n.blendEquation(n.FUNC_ADD),p=ci,_=ci),jt)switch(I){case Pi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fl:n.blendFunc(n.ONE,n.ONE);break;case Ol:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Pi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ol:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,b=null,y=null,x=null,A.set(0,0,0),P=0,m=I,E=jt}return}J=J||et,K=K||st,pt=pt||ht,(et!==p||J!==_)&&(n.blendEquationSeparate(Oe[et],Oe[J]),p=et,_=J),(st!==M||ht!==b||K!==y||pt!==x)&&(n.blendFuncSeparate(D[st],D[ht],D[K],D[pt]),M=st,b=ht,y=K,x=pt),(Lt.equals(A)===!1||ne!==P)&&(n.blendColor(Lt.r,Lt.g,Lt.b,ne),A.copy(Lt),P=ne),m=I,E=!1}function It(I,et){I.side===ln?ut(n.CULL_FACE):Z(n.CULL_FACE);let st=I.side===Be;et&&(st=!st),Rt(st),I.blending===Pi&&I.transparent===!1?oe(jn):oe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);const ht=I.stencilWrite;o.setTest(ht),ht&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),gt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(I){T!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),T=I)}function mt(I){I!==Jh?(Z(n.CULL_FACE),I!==C&&(I===Ul?n.cullFace(n.BACK):I===Qh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ut(n.CULL_FACE),C=I}function le(I){I!==L&&(G&&n.lineWidth(I),L=I)}function gt(I,et,st){I?(Z(n.POLYGON_OFFSET_FILL),(N!==et||B!==st)&&(n.polygonOffset(et,st),N=et,B=st)):ut(n.POLYGON_OFFSET_FILL)}function Ft(I){I?Z(n.SCISSOR_TEST):ut(n.SCISSOR_TEST)}function Ae(I){I===void 0&&(I=n.TEXTURE0+z-1),it!==I&&(n.activeTexture(I),it=I)}function ve(I,et,st){st===void 0&&(it===null?st=n.TEXTURE0+z-1:st=it);let ht=rt[st];ht===void 0&&(ht={type:void 0,texture:void 0},rt[st]=ht),(ht.type!==I||ht.texture!==et)&&(it!==st&&(n.activeTexture(st),it=st),n.bindTexture(I,et||Y[I]),ht.type=I,ht.texture=et)}function R(){const I=rt[it];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{n.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{n.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Mt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{n.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function vt(){try{n.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function _t(){try{n.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{n.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ct(I){ee.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),ee.copy(I))}function At(I){re.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),re.copy(I))}function xt(I,et){let st=c.get(et);st===void 0&&(st=new WeakMap,c.set(et,st));let ht=st.get(I);ht===void 0&&(ht=n.getUniformBlockIndex(et,I.name),st.set(I,ht))}function ot(I,et){const ht=c.get(et).get(I);l.get(et)!==ht&&(n.uniformBlockBinding(et,ht,I.__bindingPointIndex),l.set(et,ht))}function kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},it=null,rt={},h={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,b=null,_=null,y=null,x=null,A=new Dt(0,0,0),P=0,E=!1,T=null,C=null,L=null,N=null,B=null,ee.set(0,0,n.canvas.width,n.canvas.height),re.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Z,disable:ut,bindFramebuffer:Pt,drawBuffers:bt,useProgram:Ht,setBlending:oe,setMaterial:It,setFlipSided:Rt,setCullFace:mt,setLineWidth:le,setPolygonOffset:gt,setScissorTest:Ft,activeTexture:Ae,bindTexture:ve,unbindTexture:R,compressedTexImage2D:S,compressedTexImage3D:O,texImage2D:_t,texImage3D:tt,updateUBOMapping:xt,uniformBlockBinding:ot,texStorage2D:nt,texStorage3D:vt,texSubImage2D:q,texSubImage3D:$,compressedTexSubImage2D:X,compressedTexSubImage3D:Mt,scissor:ct,viewport:At,reset:kt}}function N0(n,t,e,i,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return f?new OffscreenCanvas(R,S):aa("canvas")}function v(R,S,O){let q=1;const $=ve(R);if(($.width>O||$.height>O)&&(q=O/Math.max($.width,$.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const X=Math.floor(q*$.width),Mt=Math.floor(q*$.height);h===void 0&&(h=g(X,Mt));const nt=S?g(X,Mt):h;return nt.width=X,nt.height=Mt,nt.getContext("2d").drawImage(R,0,0,X,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+X+"x"+Mt+")."),nt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,S,O,q,$=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let X=S;if(S===n.RED&&(O===n.FLOAT&&(X=n.R32F),O===n.HALF_FLOAT&&(X=n.R16F),O===n.UNSIGNED_BYTE&&(X=n.R8)),S===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(X=n.R8UI),O===n.UNSIGNED_SHORT&&(X=n.R16UI),O===n.UNSIGNED_INT&&(X=n.R32UI),O===n.BYTE&&(X=n.R8I),O===n.SHORT&&(X=n.R16I),O===n.INT&&(X=n.R32I)),S===n.RG&&(O===n.FLOAT&&(X=n.RG32F),O===n.HALF_FLOAT&&(X=n.RG16F),O===n.UNSIGNED_BYTE&&(X=n.RG8)),S===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(X=n.RG8UI),O===n.UNSIGNED_SHORT&&(X=n.RG16UI),O===n.UNSIGNED_INT&&(X=n.RG32UI),O===n.BYTE&&(X=n.RG8I),O===n.SHORT&&(X=n.RG16I),O===n.INT&&(X=n.RG32I)),S===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(X=n.RGB8UI),O===n.UNSIGNED_SHORT&&(X=n.RGB16UI),O===n.UNSIGNED_INT&&(X=n.RGB32UI),O===n.BYTE&&(X=n.RGB8I),O===n.SHORT&&(X=n.RGB16I),O===n.INT&&(X=n.RGB32I)),S===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),O===n.UNSIGNED_INT&&(X=n.RGBA32UI),O===n.BYTE&&(X=n.RGBA8I),O===n.SHORT&&(X=n.RGBA16I),O===n.INT&&(X=n.RGBA32I)),S===n.RGB&&(O===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),S===n.RGBA){const Mt=$?ia:Wt.getTransfer(q);O===n.FLOAT&&(X=n.RGBA32F),O===n.HALF_FLOAT&&(X=n.RGBA16F),O===n.UNSIGNED_BYTE&&(X=Mt===Zt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(R,S){let O;return R?S===null||S===ui||S===Es?O=n.DEPTH24_STENCIL8:S===xn?O=n.DEPTH32F_STENCIL8:S===bs&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ui||S===Es?O=n.DEPTH_COMPONENT24:S===xn?O=n.DEPTH_COMPONENT32F:S===bs&&(O=n.DEPTH_COMPONENT16),O}function y(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==$e&&R.minFilter!==vn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function x(R){const S=R.target;S.removeEventListener("dispose",x),P(S),S.isVideoTexture&&d.delete(S)}function A(R){const S=R.target;S.removeEventListener("dispose",A),T(S)}function P(R){const S=i.get(R);if(S.__webglInit===void 0)return;const O=R.source,q=u.get(O);if(q){const $=q[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&E(R),Object.keys(q).length===0&&u.delete(O)}i.remove(R)}function E(R){const S=i.get(R);n.deleteTexture(S.__webglTexture);const O=R.source,q=u.get(O);delete q[S.__cacheKey],r.memory.textures--}function T(R){const S=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let $=0;$<S.__webglFramebuffer[q].length;$++)n.deleteFramebuffer(S.__webglFramebuffer[q][$]);else n.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)n.deleteFramebuffer(S.__webglFramebuffer[q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const O=R.textures;for(let q=0,$=O.length;q<$;q++){const X=i.get(O[q]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),r.memory.textures--),i.remove(O[q])}i.remove(R)}let C=0;function L(){C=0}function N(){const R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function B(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function z(R,S){const O=i.get(R);if(R.isVideoTexture&&Ft(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){const q=R.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,R,S);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+S)}function G(R,S){const O=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){Y(O,R,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+S)}function j(R,S){const O=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){Y(O,R,S);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+S)}function W(R,S){const O=i.get(R);if(R.version>0&&O.__version!==R.version){Z(O,R,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+S)}const it={[Ms]:n.REPEAT,[di]:n.CLAMP_TO_EDGE,[xr]:n.MIRRORED_REPEAT},rt={[$e]:n.NEAREST,[Au]:n.NEAREST_MIPMAP_NEAREST,[Js]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[yr]:n.LINEAR_MIPMAP_NEAREST,[hi]:n.LINEAR_MIPMAP_LINEAR},yt={[Du]:n.NEVER,[Fu]:n.ALWAYS,[Lu]:n.LESS,[Zl]:n.LEQUAL,[Iu]:n.EQUAL,[Nu]:n.GEQUAL,[Uu]:n.GREATER,[ku]:n.NOTEQUAL};function Ot(R,S){if(S.type===xn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===vn||S.magFilter===yr||S.magFilter===Js||S.magFilter===hi||S.minFilter===vn||S.minFilter===yr||S.minFilter===Js||S.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,it[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,it[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,it[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,rt[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,rt[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,yt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===$e||S.minFilter!==Js&&S.minFilter!==hi||S.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ee(R,S){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",x));const q=S.source;let $=u.get(q);$===void 0&&($={},u.set(q,$));const X=B(S);if(X!==R.__cacheKey){$[X]===void 0&&($[X]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,O=!0),$[X].usedTimes++;const Mt=$[R.__cacheKey];Mt!==void 0&&($[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&E(S)),R.__cacheKey=X,R.__webglTexture=$[X].texture}return O}function re(R,S,O){return Math.floor(Math.floor(R/O)/S)}function Yt(R,S,O,q){const X=R.updateRanges;if(X.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,O,q,S.data);else{X.sort((tt,ct)=>tt.start-ct.start);let Mt=0;for(let tt=1;tt<X.length;tt++){const ct=X[Mt],At=X[tt],xt=ct.start+ct.count,ot=re(At.start,S.width,4),kt=re(ct.start,S.width,4);At.start<=xt+1&&ot===kt&&re(At.start+At.count-1,S.width,4)===ot?ct.count=Math.max(ct.count,At.start+At.count-ct.start):(++Mt,X[Mt]=At)}X.length=Mt+1;const nt=n.getParameter(n.UNPACK_ROW_LENGTH),vt=n.getParameter(n.UNPACK_SKIP_PIXELS),_t=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let tt=0,ct=X.length;tt<ct;tt++){const At=X[tt],xt=Math.floor(At.start/4),ot=Math.ceil(At.count/4),kt=xt%S.width,I=Math.floor(xt/S.width),et=ot,st=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,kt),n.pixelStorei(n.UNPACK_SKIP_ROWS,I),e.texSubImage2D(n.TEXTURE_2D,0,kt,I,et,st,O,q,S.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,nt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),n.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function Y(R,S,O){let q=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=n.TEXTURE_3D);const $=ee(R,S),X=S.source;e.bindTexture(q,R.__webglTexture,n.TEXTURE0+O);const Mt=i.get(X);if(X.version!==Mt.__version||$===!0){e.activeTexture(n.TEXTURE0+O);const nt=Wt.getPrimaries(Wt.workingColorSpace),vt=S.colorSpace===$n?null:Wt.getPrimaries(S.colorSpace),_t=S.colorSpace===$n||nt===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let tt=v(S.image,!1,s.maxTextureSize);tt=Ae(S,tt);const ct=a.convert(S.format,S.colorSpace),At=a.convert(S.type);let xt=b(S.internalFormat,ct,At,S.colorSpace,S.isVideoTexture);Ot(q,S);let ot;const kt=S.mipmaps,I=S.isVideoTexture!==!0,et=Mt.__version===void 0||$===!0,st=X.dataReady,ht=y(S,tt);if(S.isDepthTexture)xt=_(S.format===ws,S.type),et&&(I?e.texStorage2D(n.TEXTURE_2D,1,xt,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,xt,tt.width,tt.height,0,ct,At,null));else if(S.isDataTexture)if(kt.length>0){I&&et&&e.texStorage2D(n.TEXTURE_2D,ht,xt,kt[0].width,kt[0].height);for(let J=0,K=kt.length;J<K;J++)ot=kt[J],I?st&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,ot.width,ot.height,ct,At,ot.data):e.texImage2D(n.TEXTURE_2D,J,xt,ot.width,ot.height,0,ct,At,ot.data);S.generateMipmaps=!1}else I?(et&&e.texStorage2D(n.TEXTURE_2D,ht,xt,tt.width,tt.height),st&&Yt(S,tt,ct,At)):e.texImage2D(n.TEXTURE_2D,0,xt,tt.width,tt.height,0,ct,At,tt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){I&&et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ht,xt,kt[0].width,kt[0].height,tt.depth);for(let J=0,K=kt.length;J<K;J++)if(ot=kt[J],S.format!==cn)if(ct!==null)if(I){if(st)if(S.layerUpdates.size>0){const pt=Gc(ot.width,ot.height,S.format,S.type);for(const Lt of S.layerUpdates){const ne=ot.data.subarray(Lt*pt/ot.data.BYTES_PER_ELEMENT,(Lt+1)*pt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,Lt,ot.width,ot.height,1,ct,ne)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ot.width,ot.height,tt.depth,ct,ot.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,xt,ot.width,ot.height,tt.depth,0,ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?st&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ot.width,ot.height,tt.depth,ct,At,ot.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,xt,ot.width,ot.height,tt.depth,0,ct,At,ot.data)}else{I&&et&&e.texStorage2D(n.TEXTURE_2D,ht,xt,kt[0].width,kt[0].height);for(let J=0,K=kt.length;J<K;J++)ot=kt[J],S.format!==cn?ct!==null?I?st&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,ot.width,ot.height,ct,ot.data):e.compressedTexImage2D(n.TEXTURE_2D,J,xt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?st&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,ot.width,ot.height,ct,At,ot.data):e.texImage2D(n.TEXTURE_2D,J,xt,ot.width,ot.height,0,ct,At,ot.data)}else if(S.isDataArrayTexture)if(I){if(et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ht,xt,tt.width,tt.height,tt.depth),st)if(S.layerUpdates.size>0){const J=Gc(tt.width,tt.height,S.format,S.type);for(const K of S.layerUpdates){const pt=tt.data.subarray(K*J/tt.data.BYTES_PER_ELEMENT,(K+1)*J/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,tt.width,tt.height,1,ct,At,pt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ct,At,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,xt,tt.width,tt.height,tt.depth,0,ct,At,tt.data);else if(S.isData3DTexture)I?(et&&e.texStorage3D(n.TEXTURE_3D,ht,xt,tt.width,tt.height,tt.depth),st&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ct,At,tt.data)):e.texImage3D(n.TEXTURE_3D,0,xt,tt.width,tt.height,tt.depth,0,ct,At,tt.data);else if(S.isFramebufferTexture){if(et)if(I)e.texStorage2D(n.TEXTURE_2D,ht,xt,tt.width,tt.height);else{let J=tt.width,K=tt.height;for(let pt=0;pt<ht;pt++)e.texImage2D(n.TEXTURE_2D,pt,xt,J,K,0,ct,At,null),J>>=1,K>>=1}}else if(kt.length>0){if(I&&et){const J=ve(kt[0]);e.texStorage2D(n.TEXTURE_2D,ht,xt,J.width,J.height)}for(let J=0,K=kt.length;J<K;J++)ot=kt[J],I?st&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,ct,At,ot):e.texImage2D(n.TEXTURE_2D,J,xt,ct,At,ot);S.generateMipmaps=!1}else if(I){if(et){const J=ve(tt);e.texStorage2D(n.TEXTURE_2D,ht,xt,J.width,J.height)}st&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct,At,tt)}else e.texImage2D(n.TEXTURE_2D,0,xt,ct,At,tt);m(S)&&p(q),Mt.__version=X.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Z(R,S,O){if(S.image.length!==6)return;const q=ee(R,S),$=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+O);const X=i.get($);if($.version!==X.__version||q===!0){e.activeTexture(n.TEXTURE0+O);const Mt=Wt.getPrimaries(Wt.workingColorSpace),nt=S.colorSpace===$n?null:Wt.getPrimaries(S.colorSpace),vt=S.colorSpace===$n||Mt===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const _t=S.isCompressedTexture||S.image[0].isCompressedTexture,tt=S.image[0]&&S.image[0].isDataTexture,ct=[];for(let K=0;K<6;K++)!_t&&!tt?ct[K]=v(S.image[K],!0,s.maxCubemapSize):ct[K]=tt?S.image[K].image:S.image[K],ct[K]=Ae(S,ct[K]);const At=ct[0],xt=a.convert(S.format,S.colorSpace),ot=a.convert(S.type),kt=b(S.internalFormat,xt,ot,S.colorSpace),I=S.isVideoTexture!==!0,et=X.__version===void 0||q===!0,st=$.dataReady;let ht=y(S,At);Ot(n.TEXTURE_CUBE_MAP,S);let J;if(_t){I&&et&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ht,kt,At.width,At.height);for(let K=0;K<6;K++){J=ct[K].mipmaps;for(let pt=0;pt<J.length;pt++){const Lt=J[pt];S.format!==cn?xt!==null?I?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,0,0,Lt.width,Lt.height,xt,Lt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,kt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,0,0,Lt.width,Lt.height,xt,ot,Lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,kt,Lt.width,Lt.height,0,xt,ot,Lt.data)}}}else{if(J=S.mipmaps,I&&et){J.length>0&&ht++;const K=ve(ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ht,kt,K.width,K.height)}for(let K=0;K<6;K++)if(tt){I?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ct[K].width,ct[K].height,xt,ot,ct[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,kt,ct[K].width,ct[K].height,0,xt,ot,ct[K].data);for(let pt=0;pt<J.length;pt++){const ne=J[pt].image[K].image;I?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,0,0,ne.width,ne.height,xt,ot,ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,kt,ne.width,ne.height,0,xt,ot,ne.data)}}else{I?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,xt,ot,ct[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,kt,xt,ot,ct[K]);for(let pt=0;pt<J.length;pt++){const Lt=J[pt];I?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,0,0,xt,ot,Lt.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,kt,xt,ot,Lt.image[K])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),X.__version=$.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ut(R,S,O,q,$,X){const Mt=a.convert(O.format,O.colorSpace),nt=a.convert(O.type),vt=b(O.internalFormat,Mt,nt,O.colorSpace),_t=i.get(S),tt=i.get(O);if(tt.__renderTarget=S,!_t.__hasExternalTextures){const ct=Math.max(1,S.width>>X),At=Math.max(1,S.height>>X);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,X,vt,ct,At,S.depth,0,Mt,nt,null):e.texImage2D($,X,vt,ct,At,0,Mt,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),gt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,$,tt.__webglTexture,0,le(S)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,$,tt.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(R,S,O){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){const q=S.depthTexture,$=q&&q.isDepthTexture?q.type:null,X=_(S.stencilBuffer,$),Mt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=le(S);gt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,X,S.width,S.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,X,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,X,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,R)}else{const q=S.textures;for(let $=0;$<q.length;$++){const X=q[$],Mt=a.convert(X.format,X.colorSpace),nt=a.convert(X.type),vt=b(X.internalFormat,Mt,nt,X.colorSpace),_t=le(S);O&&gt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,vt,S.width,S.height):gt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,vt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,vt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function bt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),z(S.depthTexture,0);const $=q.__webglTexture,X=le(S);if(S.depthTexture.format===Ts)gt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(S.depthTexture.format===ws)gt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Ht(R){const S=i.get(R),O=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const q=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){const $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",$)};q.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=q}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const q=R.texture.mipmaps;q&&q.length>0?bt(S.__webglFramebuffer[0],R):bt(S.__webglFramebuffer,R)}else if(O){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=n.createRenderbuffer(),Pt(S.__webglDepthbuffer[q],R,!1);else{const $=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=S.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,X)}}else{const q=R.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Pt(S.__webglDepthbuffer,R,!1);else{const $=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,X)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(R,S,O){const q=i.get(R);S!==void 0&&ut(q.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ht(R)}function D(R){const S=R.texture,O=i.get(R),q=i.get(S);R.addEventListener("dispose",A);const $=R.textures,X=R.isWebGLCubeRenderTarget===!0,Mt=$.length>1;if(Mt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=S.version,r.memory.textures++),X){O.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[nt]=[];for(let vt=0;vt<S.mipmaps.length;vt++)O.__webglFramebuffer[nt][vt]=n.createFramebuffer()}else O.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let nt=0;nt<S.mipmaps.length;nt++)O.__webglFramebuffer[nt]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let nt=0,vt=$.length;nt<vt;nt++){const _t=i.get($[nt]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),r.memory.textures++)}if(R.samples>0&&gt(R)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let nt=0;nt<$.length;nt++){const vt=$[nt];O.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[nt]);const _t=a.convert(vt.format,vt.colorSpace),tt=a.convert(vt.type),ct=b(vt.internalFormat,_t,tt,vt.colorSpace,R.isXRRenderTarget===!0),At=le(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,At,ct,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,O.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Pt(O.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Ot(n.TEXTURE_CUBE_MAP,S);for(let nt=0;nt<6;nt++)if(S.mipmaps&&S.mipmaps.length>0)for(let vt=0;vt<S.mipmaps.length;vt++)ut(O.__webglFramebuffer[nt][vt],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,vt);else ut(O.__webglFramebuffer[nt],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);m(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let nt=0,vt=$.length;nt<vt;nt++){const _t=$[nt],tt=i.get(_t);let ct=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ct=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,tt.__webglTexture),Ot(ct,_t),ut(O.__webglFramebuffer,R,_t,n.COLOR_ATTACHMENT0+nt,ct,0),m(_t)&&p(ct)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(nt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,q.__webglTexture),Ot(nt,S),S.mipmaps&&S.mipmaps.length>0)for(let vt=0;vt<S.mipmaps.length;vt++)ut(O.__webglFramebuffer[vt],R,S,n.COLOR_ATTACHMENT0,nt,vt);else ut(O.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,nt,0);m(S)&&p(nt),e.unbindTexture()}R.depthBuffer&&Ht(R)}function oe(R){const S=R.textures;for(let O=0,q=S.length;O<q;O++){const $=S[O];if(m($)){const X=M(R),Mt=i.get($).__webglTexture;e.bindTexture(X,Mt),p(X),e.unbindTexture()}}}const It=[],Rt=[];function mt(R){if(R.samples>0){if(gt(R)===!1){const S=R.textures,O=R.width,q=R.height;let $=n.COLOR_BUFFER_BIT;const X=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(R),nt=S.length>1;if(nt)for(let _t=0;_t<S.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);const vt=R.texture.mipmaps;vt&&vt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let _t=0;_t<S.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);const tt=i.get(S[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,tt,0)}n.blitFramebuffer(0,0,O,q,0,0,O,q,$,n.NEAREST),l===!0&&(It.length=0,Rt.length=0,It.push(n.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.resolveDepthBuffer===!1&&(It.push(X),Rt.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Rt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let _t=0;_t<S.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);const tt=i.get(S[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function le(R){return Math.min(s.maxSamples,R.samples)}function gt(R){const S=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ft(R){const S=r.render.frame;d.get(R)!==S&&(d.set(R,S),R.update())}function Ae(R,S){const O=R.colorSpace,q=R.format,$=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Ui&&O!==$n&&(Wt.getTransfer(O)===Zt?(q!==cn||$!==_n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function ve(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=z,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=Oe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=gt}function F0(n,t){function e(i,s=$n){let a;const r=Wt.getTransfer(s);if(i===_n)return n.UNSIGNED_BYTE;if(i===br)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sr)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hl)return n.BYTE;if(i===Vl)return n.SHORT;if(i===bs)return n.UNSIGNED_SHORT;if(i===Mr)return n.INT;if(i===ui)return n.UNSIGNED_INT;if(i===xn)return n.FLOAT;if(i===Ss)return n.HALF_FLOAT;if(i===ql)return n.ALPHA;if(i===Yl)return n.RGB;if(i===cn)return n.RGBA;if(i===Ts)return n.DEPTH_COMPONENT;if(i===ws)return n.DEPTH_STENCIL;if(i===Er)return n.RED;if(i===Tr)return n.RED_INTEGER;if(i===jl)return n.RG;if(i===wr)return n.RG_INTEGER;if(i===Ar)return n.RGBA_INTEGER;if(i===Qs||i===ta||i===ea||i===na)if(r===Zt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Qs)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===na)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Qs)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ea)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===na)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rr||i===Cr||i===Pr||i===Dr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Rr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lr||i===Ir||i===Ur)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Lr||i===Ir)return r===Zt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ur)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===kr||i===Nr||i===Fr||i===Or||i===Br||i===zr||i===Gr||i===Hr||i===Vr||i===Wr||i===Xr||i===qr||i===Yr||i===jr)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===kr)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nr)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fr)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Or)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Br)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zr)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gr)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hr)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vr)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wr)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xr)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qr)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yr)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jr)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kr||i===$r||i===Zr)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Kr)return r===Zt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$r)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jr||i===Qr||i===to||i===eo)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Jr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Qr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===to)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===eo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const O0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class z0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Nc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new bn({vertexShader:O0,fragmentShader:B0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new Ca(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class G0 extends Ni{constructor(t,e){super();const i=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new z0,p={},M=e.getContextAttributes();let b=null,_=null;const y=[],x=[],A=new zt;let P=null;const E=new sn;E.viewport=new fe;const T=new sn;T.viewport=new fe;const C=[E,T],L=new Hf;let N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=y[Y];return Z===void 0&&(Z=new To,y[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=y[Y];return Z===void 0&&(Z=new To,y[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=y[Y];return Z===void 0&&(Z=new To,y[Y]=Z),Z.getHandSpace()};function z(Y){const Z=x.indexOf(Y.inputSource);if(Z===-1)return;const ut=y[Z];ut!==void 0&&(ut.update(Y.inputSource,Y.frame,c||r),ut.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let Y=0;Y<y.length;Y++){const Z=x[Y];Z!==null&&(x[Y]=null,y[Y].disconnect(Z))}N=null,B=null,m.reset();for(const Y in p)delete p[Y];t.setRenderTarget(b),f=null,u=null,h=null,s=null,_=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,Pt=null,bt=null;M.depth&&(bt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=M.stencil?ws:Ts,Pt=M.stencil?Es:ui);const Ht={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:a};h=this.getBinding(),u=h.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new fi(u.textureWidth,u.textureHeight,{format:cn,type:_n,depthTexture:new kc(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ut={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new fi(f.framebufferWidth,f.framebufferHeight,{format:cn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Y){for(let Z=0;Z<Y.removed.length;Z++){const ut=Y.removed[Z],Pt=x.indexOf(ut);Pt>=0&&(x[Pt]=null,y[Pt].disconnect(ut))}for(let Z=0;Z<Y.added.length;Z++){const ut=Y.added[Z];let Pt=x.indexOf(ut);if(Pt===-1){for(let Ht=0;Ht<y.length;Ht++)if(Ht>=x.length){x.push(ut),Pt=Ht;break}else if(x[Ht]===null){x[Ht]=ut,Pt=Ht;break}if(Pt===-1)break}const bt=y[Pt];bt&&bt.connect(ut)}}const W=new F,it=new F;function rt(Y,Z,ut){W.setFromMatrixPosition(Z.matrixWorld),it.setFromMatrixPosition(ut.matrixWorld);const Pt=W.distanceTo(it),bt=Z.projectionMatrix.elements,Ht=ut.projectionMatrix.elements,Oe=bt[14]/(bt[10]-1),D=bt[14]/(bt[10]+1),oe=(bt[9]+1)/bt[5],It=(bt[9]-1)/bt[5],Rt=(bt[8]-1)/bt[0],mt=(Ht[8]+1)/Ht[0],le=Oe*Rt,gt=Oe*mt,Ft=Pt/(-Rt+mt),Ae=Ft*-Rt;if(Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ae),Y.translateZ(Ft),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),bt[10]===-1)Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const ve=Oe+Ft,R=D+Ft,S=le-Ae,O=gt+(Pt-Ae),q=oe*D/R*ve,$=It*D/R*ve;Y.projectionMatrix.makePerspective(S,O,q,$,ve,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function yt(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Z=Y.near,ut=Y.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(ut=m.depthFar)),L.near=T.near=E.near=Z,L.far=T.far=E.far=ut,(N!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,B=L.far),L.layers.mask=Y.layers.mask|6,E.layers.mask=L.layers.mask&3,T.layers.mask=L.layers.mask&5;const Pt=Y.parent,bt=L.cameras;yt(L,Pt);for(let Ht=0;Ht<bt.length;Ht++)yt(bt[Ht],Pt);bt.length===2?rt(L,E,T):L.projectionMatrix.copy(E.projectionMatrix),Ot(Y,L,Pt)};function Ot(Y,Z,ut){ut===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(ut.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Rs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Y){return p[Y]};let ee=null;function re(Y,Z){if(d=Z.getViewerPose(c||r),g=Z,d!==null){const ut=d.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Pt=!1;ut.length!==L.cameras.length&&(L.cameras.length=0,Pt=!0);for(let D=0;D<ut.length;D++){const oe=ut[D];let It=null;if(f!==null)It=f.getViewport(oe);else{const mt=h.getViewSubImage(u,oe);It=mt.viewport,D===0&&(t.setRenderTargetTextures(_,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(_))}let Rt=C[D];Rt===void 0&&(Rt=new sn,Rt.layers.enable(D),Rt.viewport=new fe,C[D]=Rt),Rt.matrix.fromArray(oe.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(oe.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(It.x,It.y,It.width,It.height),D===0&&(L.matrix.copy(Rt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pt===!0&&L.cameras.push(Rt)}const bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const D=h.getDepthInformation(ut[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(bt&&bt.includes("camera-access")&&v){t.state.unbindTexture(),h=i.getBinding();for(let D=0;D<ut.length;D++){const oe=ut[D].camera;if(oe){let It=p[oe];It||(It=new Nc,p[oe]=It);const Rt=h.getCameraImage(oe);It.sourceTexture=Rt}}}}for(let ut=0;ut<y.length;ut++){const Pt=x[ut],bt=y[ut];Pt!==null&&bt!==void 0&&bt.update(Pt,Z,c||r)}ee&&ee(Y,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}const Yt=new Hc;Yt.setAnimationLoop(re),this.setAnimationLoop=function(Y){ee=Y},this.dispose=function(){}}}const Si=new Mn,H0=new ie;function V0(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ec(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),h(m,p)):p.isMeshPhongMaterial?(a(m,p),d(m,p)):p.isMeshStandardMaterial?(a(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),v(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Be&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Be&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),b=M.envMap,_=M.envMapRotation;b&&(m.envMap.value=b,Si.copy(_),Si.x*=-1,Si.y*=-1,Si.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),m.envMapRotation.value.setFromMatrix4(H0.makeRotationFromEuler(Si)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Be&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function W0(n,t,e,i){let s={},a={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){const _=b.program;i.uniformBlockBinding(M,_)}function c(M,b){let _=s[M.id];_===void 0&&(g(M),_=d(M),s[M.id]=_,M.addEventListener("dispose",m));const y=b.program;i.updateUBOMapping(M,y);const x=t.render.frame;a[M.id]!==x&&(u(M),a[M.id]=x)}function d(M){const b=h();M.__bindingPointIndex=b;const _=n.createBuffer(),y=M.__size,x=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,_),_}function h(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const b=s[M.id],_=M.uniforms,y=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let x=0,A=_.length;x<A;x++){const P=Array.isArray(_[x])?_[x]:[_[x]];for(let E=0,T=P.length;E<T;E++){const C=P[E];if(f(C,x,E,y)===!0){const L=C.__offset,N=Array.isArray(C.value)?C.value:[C.value];let B=0;for(let z=0;z<N.length;z++){const G=N[z],j=v(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,L+B,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,B),B+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,b,_,y){const x=M.value,A=b+"_"+_;if(y[A]===void 0)return typeof x=="number"||typeof x=="boolean"?y[A]=x:y[A]=x.clone(),!0;{const P=y[A];if(typeof x=="number"||typeof x=="boolean"){if(P!==x)return y[A]=x,!0}else if(P.equals(x)===!1)return P.copy(x),!0}return!1}function g(M){const b=M.uniforms;let _=0;const y=16;for(let A=0,P=b.length;A<P;A++){const E=Array.isArray(b[A])?b[A]:[b[A]];for(let T=0,C=E.length;T<C;T++){const L=E[T],N=Array.isArray(L.value)?L.value:[L.value];for(let B=0,z=N.length;B<z;B++){const G=N[B],j=v(G),W=_%y,it=W%j.boundary,rt=W+it;_+=it,rt!==0&&y-rt<j.storage&&(_+=y-rt),L.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=j.storage}}}const x=_%y;return x>0&&(_+=y-x),M.__size=_,M.__cache={},this}function v(M){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){const b=M.target;b.removeEventListener("dispose",m);const _=r.indexOf(b.__bindingPointIndex);r.splice(_,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);r=[],s={},a={}}return{bind:l,update:c,dispose:p}}class X0{constructor(t={}){const{canvas:e=ef(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let y=!1;this._outputColorSpace=ze;let x=0,A=0,P=null,E=-1,T=null;const C=new fe,L=new fe;let N=null;const B=new Dt(0);let z=0,G=e.width,j=e.height,W=1,it=null,rt=null;const yt=new fe(0,0,G,j),Ot=new fe(0,0,G,j);let ee=!1;const re=new Ro;let Yt=!1,Y=!1;const Z=new ie,ut=new F,Pt=new fe,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ht=!1;function Oe(){return P===null?W:1}let D=i;function oe(w,U){return e.getContext(w,U)}try{const w={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${or}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",J,!1),D===null){const U="webgl2";if(D=oe(U,w),D===null)throw oe(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let It,Rt,mt,le,gt,Ft,Ae,ve,R,S,O,q,$,X,Mt,nt,vt,_t,tt,ct,At,xt,ot,kt;function I(){It=new eg(D),It.init(),xt=new F0(D,It),Rt=new jm(D,It,t,xt),mt=new k0(D,It),Rt.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),le=new sg(D),gt=new b0,Ft=new N0(D,It,mt,gt,Rt,xt,le),Ae=new $m(_),ve=new tg(_),R=new Wf(D),ot=new qm(D,R),S=new ng(D,R,le,ot),O=new rg(D,S,R,le),tt=new ag(D,Rt,Ft),nt=new Km(gt),q=new M0(_,Ae,ve,It,Rt,ot,nt),$=new V0(_,gt),X=new E0,Mt=new P0(It),_t=new Xm(_,Ae,ve,mt,O,f,l),vt=new I0(_,O,Rt),kt=new W0(D,le,Rt,mt),ct=new Ym(D,It,le),At=new ig(D,It,le),le.programs=q.programs,_.capabilities=Rt,_.extensions=It,_.properties=gt,_.renderLists=X,_.shadowMap=vt,_.state=mt,_.info=le}I();const et=new G0(_,D);this.xr=et,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=It.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=It.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(G,j,!1))},this.getSize=function(w){return w.set(G,j)},this.setSize=function(w,U,H=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,j=U,e.width=Math.floor(w*W),e.height=Math.floor(U*W),H===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(G*W,j*W).floor()},this.setDrawingBufferSize=function(w,U,H){G=w,j=U,W=H,e.width=Math.floor(w*H),e.height=Math.floor(U*H),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(yt)},this.setViewport=function(w,U,H,V){w.isVector4?yt.set(w.x,w.y,w.z,w.w):yt.set(w,U,H,V),mt.viewport(C.copy(yt).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Ot)},this.setScissor=function(w,U,H,V){w.isVector4?Ot.set(w.x,w.y,w.z,w.w):Ot.set(w,U,H,V),mt.scissor(L.copy(Ot).multiplyScalar(W).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(w){mt.setScissorTest(ee=w)},this.setOpaqueSort=function(w){it=w},this.setTransparentSort=function(w){rt=w},this.getClearColor=function(w){return w.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,H=!0){let V=0;if(w){let k=!1;if(P!==null){const Q=P.texture.format;k=Q===Ar||Q===wr||Q===Tr}if(k){const Q=P.texture.type,lt=Q===_n||Q===ui||Q===bs||Q===Es||Q===br||Q===Sr,ft=_t.getClearColor(),dt=_t.getClearAlpha(),wt=ft.r,Ct=ft.g,Et=ft.b;lt?(g[0]=wt,g[1]=Ct,g[2]=Et,g[3]=dt,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=wt,v[1]=Ct,v[2]=Et,v[3]=dt,D.clearBufferiv(D.COLOR,0,v))}else V|=D.COLOR_BUFFER_BIT}U&&(V|=D.DEPTH_BUFFER_BIT),H&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",J,!1),_t.dispose(),X.dispose(),Mt.dispose(),gt.dispose(),Ae.dispose(),ve.dispose(),O.dispose(),ot.dispose(),kt.dispose(),q.dispose(),et.dispose(),et.removeEventListener("sessionstart",wn),et.removeEventListener("sessionend",Eh),Ti.stop()};function st(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const w=le.autoReset,U=vt.enabled,H=vt.autoUpdate,V=vt.needsUpdate,k=vt.type;I(),le.autoReset=w,vt.enabled=U,vt.autoUpdate=H,vt.needsUpdate=V,vt.type=k}function J(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function K(w){const U=w.target;U.removeEventListener("dispose",K),pt(U)}function pt(w){Lt(w),gt.remove(w)}function Lt(w){const U=gt.get(w).programs;U!==void 0&&(U.forEach(function(H){q.releaseProgram(H)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,H,V,k,Q){U===null&&(U=bt);const lt=k.isMesh&&k.matrixWorld.determinant()<0,ft=E_(w,U,H,V,k);mt.setMaterial(V,lt);let dt=H.index,wt=1;if(V.wireframe===!0){if(dt=S.getWireframeAttribute(H),dt===void 0)return;wt=2}const Ct=H.drawRange,Et=H.attributes.position;let Gt=Ct.start*wt,Jt=(Ct.start+Ct.count)*wt;Q!==null&&(Gt=Math.max(Gt,Q.start*wt),Jt=Math.min(Jt,(Q.start+Q.count)*wt)),dt!==null?(Gt=Math.max(Gt,0),Jt=Math.min(Jt,dt.count)):Et!=null&&(Gt=Math.max(Gt,0),Jt=Math.min(Jt,Et.count));const pe=Jt-Gt;if(pe<0||pe===1/0)return;ot.setup(k,V,ft,H,dt);let ae,Qt=ct;if(dt!==null&&(ae=R.get(dt),Qt=At,Qt.setIndex(ae)),k.isMesh)V.wireframe===!0?(mt.setLineWidth(V.wireframeLinewidth*Oe()),Qt.setMode(D.LINES)):Qt.setMode(D.TRIANGLES);else if(k.isLine){let Tt=V.linewidth;Tt===void 0&&(Tt=1),mt.setLineWidth(Tt*Oe()),k.isLineSegments?Qt.setMode(D.LINES):k.isLineLoop?Qt.setMode(D.LINE_LOOP):Qt.setMode(D.LINE_STRIP)}else k.isPoints?Qt.setMode(D.POINTS):k.isSprite&&Qt.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(It.get("WEBGL_multi_draw"))Qt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Tt=k._multiDrawStarts,de=k._multiDrawCounts,Xt=k._multiDrawCount,tn=dt?R.get(dt).bytesPerElement:1,vs=gt.get(V).currentProgram.getUniforms();for(let en=0;en<Xt;en++)vs.setValue(D,"_gl_DrawID",en),Qt.render(Tt[en]/tn,de[en])}else if(k.isInstancedMesh)Qt.renderInstances(Gt,pe,k.count);else if(H.isInstancedBufferGeometry){const Tt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,de=Math.min(H.instanceCount,Tt);Qt.renderInstances(Gt,pe,de)}else Qt.render(Gt,pe)};function ne(w,U,H){w.transparent===!0&&w.side===ln&&w.forceSinglePass===!1?(w.side=Be,w.needsUpdate=!0,nr(w,U,H),w.side=Yn,w.needsUpdate=!0,nr(w,U,H),w.side=ln):nr(w,U,H)}this.compile=function(w,U,H=null){H===null&&(H=w),p=Mt.get(H),p.init(U),b.push(p),H.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),w!==H&&w.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const V=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const Q=k.material;if(Q)if(Array.isArray(Q))for(let lt=0;lt<Q.length;lt++){const ft=Q[lt];ne(ft,H,k),V.add(ft)}else ne(Q,H,k),V.add(Q)}),p=b.pop(),V},this.compileAsync=function(w,U,H=null){const V=this.compile(w,U,H);return new Promise(k=>{function Q(){if(V.forEach(function(lt){gt.get(lt).currentProgram.isReady()&&V.delete(lt)}),V.size===0){k(w);return}setTimeout(Q,10)}It.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let jt=null;function Vn(w){jt&&jt(w)}function wn(){Ti.stop()}function Eh(){Ti.start()}const Ti=new Hc;Ti.setAnimationLoop(Vn),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(w){jt=w,et.setAnimationLoop(w),w===null?Ti.stop():Ti.start()},et.addEventListener("sessionstart",wn),et.addEventListener("sessionend",Eh),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(U),U=et.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,U,P),p=Mt.get(w,b.length),p.init(U),b.push(p),Z.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),re.setFromProjectionMatrix(Z,yn,U.reversedDepth),Y=this.localClippingEnabled,Yt=nt.init(this.clippingPlanes,Y),m=X.get(w,M.length),m.init(),M.push(m),et.enabled===!0&&et.isPresenting===!0){const Q=_.xr.getDepthSensingMesh();Q!==null&&vl(Q,U,-1/0,_.sortObjects)}vl(w,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(it,rt),Ht=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ht&&_t.addToRenderList(m,w),this.info.render.frame++,Yt===!0&&nt.beginShadows();const H=p.state.shadowsArray;vt.render(H,w,U),Yt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,k=m.transmissive;if(p.setupLights(),U.isArrayCamera){const Q=U.cameras;if(k.length>0)for(let lt=0,ft=Q.length;lt<ft;lt++){const dt=Q[lt];wh(V,k,w,dt)}Ht&&_t.render(w);for(let lt=0,ft=Q.length;lt<ft;lt++){const dt=Q[lt];Th(m,w,dt,dt.viewport)}}else k.length>0&&wh(V,k,w,U),Ht&&_t.render(w),Th(m,w,U);P!==null&&A===0&&(Ft.updateMultisampleRenderTarget(P),Ft.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(_,w,U),ot.resetDefaultState(),E=-1,T=null,b.pop(),b.length>0?(p=b[b.length-1],Yt===!0&&nt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function vl(w,U,H,V){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||re.intersectsSprite(w)){V&&Pt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Z);const lt=O.update(w),ft=w.material;ft.visible&&m.push(w,lt,ft,H,Pt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||re.intersectsObject(w))){const lt=O.update(w),ft=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Pt.copy(w.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Pt.copy(lt.boundingSphere.center)),Pt.applyMatrix4(w.matrixWorld).applyMatrix4(Z)),Array.isArray(ft)){const dt=lt.groups;for(let wt=0,Ct=dt.length;wt<Ct;wt++){const Et=dt[wt],Gt=ft[Et.materialIndex];Gt&&Gt.visible&&m.push(w,lt,Gt,H,Pt.z,Et)}}else ft.visible&&m.push(w,lt,ft,H,Pt.z,null)}}const Q=w.children;for(let lt=0,ft=Q.length;lt<ft;lt++)vl(Q[lt],U,H,V)}function Th(w,U,H,V){const k=w.opaque,Q=w.transmissive,lt=w.transparent;p.setupLightsView(H),Yt===!0&&nt.setGlobalState(_.clippingPlanes,H),V&&mt.viewport(C.copy(V)),k.length>0&&er(k,U,H),Q.length>0&&er(Q,U,H),lt.length>0&&er(lt,U,H),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function wh(w,U,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new fi(1,1,{generateMipmaps:!0,type:It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float")?Ss:_n,minFilter:hi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));const Q=p.state.transmissionRenderTarget[V.id],lt=V.viewport||C;Q.setSize(lt.z*_.transmissionResolutionScale,lt.w*_.transmissionResolutionScale);const ft=_.getRenderTarget(),dt=_.getActiveCubeFace(),wt=_.getActiveMipmapLevel();_.setRenderTarget(Q),_.getClearColor(B),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),Ht&&_t.render(H);const Ct=_.toneMapping;_.toneMapping=Kn;const Et=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),Yt===!0&&nt.setGlobalState(_.clippingPlanes,V),er(w,H,V),Ft.updateMultisampleRenderTarget(Q),Ft.updateRenderTargetMipmap(Q),It.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Jt=0,pe=U.length;Jt<pe;Jt++){const ae=U[Jt],Qt=ae.object,Tt=ae.geometry,de=ae.material,Xt=ae.group;if(de.side===ln&&Qt.layers.test(V.layers)){const tn=de.side;de.side=Be,de.needsUpdate=!0,Ah(Qt,H,V,Tt,de,Xt),de.side=tn,de.needsUpdate=!0,Gt=!0}}Gt===!0&&(Ft.updateMultisampleRenderTarget(Q),Ft.updateRenderTargetMipmap(Q))}_.setRenderTarget(ft,dt,wt),_.setClearColor(B,z),Et!==void 0&&(V.viewport=Et),_.toneMapping=Ct}function er(w,U,H){const V=U.isScene===!0?U.overrideMaterial:null;for(let k=0,Q=w.length;k<Q;k++){const lt=w[k],ft=lt.object,dt=lt.geometry,wt=lt.group;let Ct=lt.material;Ct.allowOverride===!0&&V!==null&&(Ct=V),ft.layers.test(H.layers)&&Ah(ft,U,H,dt,Ct,wt)}}function Ah(w,U,H,V,k,Q){w.onBeforeRender(_,U,H,V,k,Q),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(_,U,H,V,w,Q),k.transparent===!0&&k.side===ln&&k.forceSinglePass===!1?(k.side=Be,k.needsUpdate=!0,_.renderBufferDirect(H,U,V,k,w,Q),k.side=Yn,k.needsUpdate=!0,_.renderBufferDirect(H,U,V,k,w,Q),k.side=ln):_.renderBufferDirect(H,U,V,k,w,Q),w.onAfterRender(_,U,H,V,k,Q)}function nr(w,U,H){U.isScene!==!0&&(U=bt);const V=gt.get(w),k=p.state.lights,Q=p.state.shadowsArray,lt=k.state.version,ft=q.getParameters(w,k.state,Q,U,H),dt=q.getProgramCacheKey(ft);let wt=V.programs;V.environment=w.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(w.isMeshStandardMaterial?ve:Ae).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,wt===void 0&&(w.addEventListener("dispose",K),wt=new Map,V.programs=wt);let Ct=wt.get(dt);if(Ct!==void 0){if(V.currentProgram===Ct&&V.lightsStateVersion===lt)return Ch(w,ft),Ct}else ft.uniforms=q.getUniforms(w),w.onBeforeCompile(ft,_),Ct=q.acquireProgram(ft,dt),wt.set(dt,Ct),V.uniforms=ft.uniforms;const Et=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Et.clippingPlanes=nt.uniform),Ch(w,ft),V.needsLights=w_(w),V.lightsStateVersion=lt,V.needsLights&&(Et.ambientLightColor.value=k.state.ambient,Et.lightProbe.value=k.state.probe,Et.directionalLights.value=k.state.directional,Et.directionalLightShadows.value=k.state.directionalShadow,Et.spotLights.value=k.state.spot,Et.spotLightShadows.value=k.state.spotShadow,Et.rectAreaLights.value=k.state.rectArea,Et.ltc_1.value=k.state.rectAreaLTC1,Et.ltc_2.value=k.state.rectAreaLTC2,Et.pointLights.value=k.state.point,Et.pointLightShadows.value=k.state.pointShadow,Et.hemisphereLights.value=k.state.hemi,Et.directionalShadowMap.value=k.state.directionalShadowMap,Et.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Et.spotShadowMap.value=k.state.spotShadowMap,Et.spotLightMatrix.value=k.state.spotLightMatrix,Et.spotLightMap.value=k.state.spotLightMap,Et.pointShadowMap.value=k.state.pointShadowMap,Et.pointShadowMatrix.value=k.state.pointShadowMatrix),V.currentProgram=Ct,V.uniformsList=null,Ct}function Rh(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=Ua.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Ch(w,U){const H=gt.get(w);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function E_(w,U,H,V,k){U.isScene!==!0&&(U=bt),Ft.resetTextureUnits();const Q=U.fog,lt=V.isMeshStandardMaterial?U.environment:null,ft=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ui,dt=(V.isMeshStandardMaterial?ve:Ae).get(V.envMap||lt),wt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ct=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Et=!!H.morphAttributes.position,Gt=!!H.morphAttributes.normal,Jt=!!H.morphAttributes.color;let pe=Kn;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(pe=_.toneMapping);const ae=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Qt=ae!==void 0?ae.length:0,Tt=gt.get(V),de=p.state.lights;if(Yt===!0&&(Y===!0||w!==T)){const Ve=w===T&&V.id===E;nt.setState(V,w,Ve)}let Xt=!1;V.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==de.state.version||Tt.outputColorSpace!==ft||k.isBatchedMesh&&Tt.batching===!1||!k.isBatchedMesh&&Tt.batching===!0||k.isBatchedMesh&&Tt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Tt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Tt.instancing===!1||!k.isInstancedMesh&&Tt.instancing===!0||k.isSkinnedMesh&&Tt.skinning===!1||!k.isSkinnedMesh&&Tt.skinning===!0||k.isInstancedMesh&&Tt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Tt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Tt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Tt.instancingMorph===!1&&k.morphTexture!==null||Tt.envMap!==dt||V.fog===!0&&Tt.fog!==Q||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==nt.numPlanes||Tt.numIntersection!==nt.numIntersection)||Tt.vertexAlphas!==wt||Tt.vertexTangents!==Ct||Tt.morphTargets!==Et||Tt.morphNormals!==Gt||Tt.morphColors!==Jt||Tt.toneMapping!==pe||Tt.morphTargetsCount!==Qt)&&(Xt=!0):(Xt=!0,Tt.__version=V.version);let tn=Tt.currentProgram;Xt===!0&&(tn=nr(V,U,k));let vs=!1,en=!1,Ks=!1;const he=tn.getUniforms(),rn=Tt.uniforms;if(mt.useProgram(tn.program)&&(vs=!0,en=!0,Ks=!0),V.id!==E&&(E=V.id,en=!0),vs||T!==w){mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),he.setValue(D,"projectionMatrix",w.projectionMatrix),he.setValue(D,"viewMatrix",w.matrixWorldInverse);const je=he.map.cameraPosition;je!==void 0&&je.setValue(D,ut.setFromMatrixPosition(w.matrixWorld)),Rt.logarithmicDepthBuffer&&he.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&he.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),T!==w&&(T=w,en=!0,Ks=!0)}if(k.isSkinnedMesh){he.setOptional(D,k,"bindMatrix"),he.setOptional(D,k,"bindMatrixInverse");const Ve=k.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),he.setValue(D,"boneTexture",Ve.boneTexture,Ft))}k.isBatchedMesh&&(he.setOptional(D,k,"batchingTexture"),he.setValue(D,"batchingTexture",k._matricesTexture,Ft),he.setOptional(D,k,"batchingIdTexture"),he.setValue(D,"batchingIdTexture",k._indirectTexture,Ft),he.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&he.setValue(D,"batchingColorTexture",k._colorsTexture,Ft));const on=H.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&tt.update(k,H,tn),(en||Tt.receiveShadow!==k.receiveShadow)&&(Tt.receiveShadow=k.receiveShadow,he.setValue(D,"receiveShadow",k.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(rn.envMap.value=dt,rn.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(rn.envMapIntensity.value=U.environmentIntensity),en&&(he.setValue(D,"toneMappingExposure",_.toneMappingExposure),Tt.needsLights&&T_(rn,Ks),Q&&V.fog===!0&&$.refreshFogUniforms(rn,Q),$.refreshMaterialUniforms(rn,V,W,j,p.state.transmissionRenderTarget[w.id]),Ua.upload(D,Rh(Tt),rn,Ft)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ua.upload(D,Rh(Tt),rn,Ft),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&he.setValue(D,"center",k.center),he.setValue(D,"modelViewMatrix",k.modelViewMatrix),he.setValue(D,"normalMatrix",k.normalMatrix),he.setValue(D,"modelMatrix",k.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Ve=V.uniformsGroups;for(let je=0,_l=Ve.length;je<_l;je++){const wi=Ve[je];kt.update(wi,tn),kt.bind(wi,tn)}}return tn}function T_(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function w_(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,U,H){const V=gt.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),gt.get(w.texture).__webglTexture=U,gt.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){const H=gt.get(w);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0};const A_=D.createFramebuffer();this.setRenderTarget=function(w,U=0,H=0){P=w,x=U,A=H;let V=!0,k=null,Q=!1,lt=!1;if(w){const dt=gt.get(w);if(dt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(D.FRAMEBUFFER,null),V=!1;else if(dt.__webglFramebuffer===void 0)Ft.setupRenderTarget(w);else if(dt.__hasExternalTextures)Ft.rebindTextures(w,gt.get(w.texture).__webglTexture,gt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Et=w.depthTexture;if(dt.__boundDepthTexture!==Et){if(Et!==null&&gt.has(Et)&&(w.width!==Et.image.width||w.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(w)}}const wt=w.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(lt=!0);const Ct=gt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ct[U])?k=Ct[U][H]:k=Ct[U],Q=!0):w.samples>0&&Ft.useMultisampledRTT(w)===!1?k=gt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ct)?k=Ct[H]:k=Ct,C.copy(w.viewport),L.copy(w.scissor),N=w.scissorTest}else C.copy(yt).multiplyScalar(W).floor(),L.copy(Ot).multiplyScalar(W).floor(),N=ee;if(H!==0&&(k=A_),mt.bindFramebuffer(D.FRAMEBUFFER,k)&&V&&mt.drawBuffers(w,k),mt.viewport(C),mt.scissor(L),mt.setScissorTest(N),Q){const dt=gt.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,dt.__webglTexture,H)}else if(lt){const dt=U;for(let wt=0;wt<w.textures.length;wt++){const Ct=gt.get(w.textures[wt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+wt,Ct.__webglTexture,H,dt)}}else if(w!==null&&H!==0){const dt=gt.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dt.__webglTexture,H)}E=-1},this.readRenderTargetPixels=function(w,U,H,V,k,Q,lt,ft=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&lt!==void 0&&(dt=dt[lt]),dt){mt.bindFramebuffer(D.FRAMEBUFFER,dt);try{const wt=w.textures[ft],Ct=wt.format,Et=wt.type;if(!Rt.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-V&&H>=0&&H<=w.height-k&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ft),D.readPixels(U,H,V,k,xt.convert(Ct),xt.convert(Et),Q))}finally{const wt=P!==null?gt.get(P).__webglFramebuffer:null;mt.bindFramebuffer(D.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(w,U,H,V,k,Q,lt,ft=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&lt!==void 0&&(dt=dt[lt]),dt)if(U>=0&&U<=w.width-V&&H>=0&&H<=w.height-k){mt.bindFramebuffer(D.FRAMEBUFFER,dt);const wt=w.textures[ft],Ct=wt.format,Et=wt.type;if(!Rt.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Gt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Gt),D.bufferData(D.PIXEL_PACK_BUFFER,Q.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ft),D.readPixels(U,H,V,k,xt.convert(Ct),xt.convert(Et),0);const Jt=P!==null?gt.get(P).__webglFramebuffer:null;mt.bindFramebuffer(D.FRAMEBUFFER,Jt);const pe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await nf(D,pe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Gt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Q),D.deleteBuffer(Gt),D.deleteSync(pe),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,H=0){const V=Math.pow(2,-H),k=Math.floor(w.image.width*V),Q=Math.floor(w.image.height*V),lt=U!==null?U.x:0,ft=U!==null?U.y:0;Ft.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,lt,ft,k,Q),mt.unbindTexture()};const R_=D.createFramebuffer(),C_=D.createFramebuffer();this.copyTextureToTexture=function(w,U,H=null,V=null,k=0,Q=null){Q===null&&(k!==0?(Ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=k,k=0):Q=0);let lt,ft,dt,wt,Ct,Et,Gt,Jt,pe;const ae=w.isCompressedTexture?w.mipmaps[Q]:w.image;if(H!==null)lt=H.max.x-H.min.x,ft=H.max.y-H.min.y,dt=H.isBox3?H.max.z-H.min.z:1,wt=H.min.x,Ct=H.min.y,Et=H.isBox3?H.min.z:0;else{const on=Math.pow(2,-k);lt=Math.floor(ae.width*on),ft=Math.floor(ae.height*on),w.isDataArrayTexture?dt=ae.depth:w.isData3DTexture?dt=Math.floor(ae.depth*on):dt=1,wt=0,Ct=0,Et=0}V!==null?(Gt=V.x,Jt=V.y,pe=V.z):(Gt=0,Jt=0,pe=0);const Qt=xt.convert(U.format),Tt=xt.convert(U.type);let de;U.isData3DTexture?(Ft.setTexture3D(U,0),de=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ft.setTexture2DArray(U,0),de=D.TEXTURE_2D_ARRAY):(Ft.setTexture2D(U,0),de=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);const Xt=D.getParameter(D.UNPACK_ROW_LENGTH),tn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),vs=D.getParameter(D.UNPACK_SKIP_PIXELS),en=D.getParameter(D.UNPACK_SKIP_ROWS),Ks=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ae.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ae.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,wt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ct),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Et);const he=w.isDataArrayTexture||w.isData3DTexture,rn=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){const on=gt.get(w),Ve=gt.get(U),je=gt.get(on.__renderTarget),_l=gt.get(Ve.__renderTarget);mt.bindFramebuffer(D.READ_FRAMEBUFFER,je.__webglFramebuffer),mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,_l.__webglFramebuffer);for(let wi=0;wi<dt;wi++)he&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,gt.get(w).__webglTexture,k,Et+wi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,gt.get(U).__webglTexture,Q,pe+wi)),D.blitFramebuffer(wt,Ct,lt,ft,Gt,Jt,lt,ft,D.DEPTH_BUFFER_BIT,D.NEAREST);mt.bindFramebuffer(D.READ_FRAMEBUFFER,null),mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||gt.has(w)){const on=gt.get(w),Ve=gt.get(U);mt.bindFramebuffer(D.READ_FRAMEBUFFER,R_),mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,C_);for(let je=0;je<dt;je++)he?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,on.__webglTexture,k,Et+je):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,on.__webglTexture,k),rn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ve.__webglTexture,Q,pe+je):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ve.__webglTexture,Q),k!==0?D.blitFramebuffer(wt,Ct,lt,ft,Gt,Jt,lt,ft,D.COLOR_BUFFER_BIT,D.NEAREST):rn?D.copyTexSubImage3D(de,Q,Gt,Jt,pe+je,wt,Ct,lt,ft):D.copyTexSubImage2D(de,Q,Gt,Jt,wt,Ct,lt,ft);mt.bindFramebuffer(D.READ_FRAMEBUFFER,null),mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else rn?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(de,Q,Gt,Jt,pe,lt,ft,dt,Qt,Tt,ae.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(de,Q,Gt,Jt,pe,lt,ft,dt,Qt,ae.data):D.texSubImage3D(de,Q,Gt,Jt,pe,lt,ft,dt,Qt,Tt,ae):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Q,Gt,Jt,lt,ft,Qt,Tt,ae.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Q,Gt,Jt,ae.width,ae.height,Qt,ae.data):D.texSubImage2D(D.TEXTURE_2D,Q,Gt,Jt,lt,ft,Qt,Tt,ae);D.pixelStorei(D.UNPACK_ROW_LENGTH,Xt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,tn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,vs),D.pixelStorei(D.UNPACK_SKIP_ROWS,en),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ks),Q===0&&U.generateMipmaps&&D.generateMipmap(de),mt.unbindTexture()},this.initRenderTarget=function(w){gt.get(w).__webglFramebuffer===void 0&&Ft.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ft.setTextureCube(w,0):w.isData3DTexture?Ft.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ft.setTexture2DArray(w,0):Ft.setTexture2D(w,0),mt.unbindTexture()},this.resetState=function(){x=0,A=0,P=null,mt.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}}function q0(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),a={},r={},o=n[0].morphTargetsRelative,l=new Re;let c=0;for(let d=0;d<n.length;++d){const h=n[d];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,d),c+=f}}if(e){let d=0;const h=[];for(let u=0;u<n.length;++u){const f=n[u].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+d);d+=n[u].attributes.position.count}l.setIndex(h)}for(const d in a){const h=vd(a[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,h)}for(const d in r){const h=r[d][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let u=0;u<h;++u){const f=[];for(let v=0;v<r[d].length;++v)f.push(r[d][v][u]);const g=vd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(g)}}return l}function vd(n){let t,e,i,s=-1,a=0;for(let c=0;c<n.length;++c){const d=n[c];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=d.count*e}const r=new t(a),o=new Xe(r,e,i);let l=0;for(let c=0;c<n.length;++c){const d=n[c];if(d.isInterleavedBufferAttribute){const h=l/e;for(let u=0,f=d.count;u<f;u++)for(let g=0;g<e;g++){const v=d.getComponent(u,g);o.setComponent(u+h,g,v)}}else r.set(d.array,l);l+=d.count*e}return s!==void 0&&(o.gpuType=s),o}const Na=(n,t,e,i)=>new Aa(n,t,e,i),as={box:new ni(1,1,1),ball:new Bs(.5,14,10),gem:new Po(.5),rock:new Os(.5,0),boulder:new Os(.5,1),pole:Na(.5,.5,1,10),drum:Na(.5,.5,1,20),cone:Na(0,.5,1,7),stump:Na(.34,.5,1,9),leaf:new Bs(.5,6,4),ring:new Pa(.41,.09,8,36)},_d=new si({roughness:.69,metalness:.1,vertexColors:!0}),xd=new kn({vertexColors:!0}),Gs=new me,zo=new Dt;function yd(n,t,e,i=1,s=1,a=1,r=0,o=0,l=0){return Gs.position.set(n,t,e),Gs.scale.set(i,s,a),Gs.rotation.set(r,o,l,"YXZ"),Gs.updateMatrix(),Gs.matrix.clone()}class Fa{constructor(){this.parts=new Map}add(t,e,i,s,a,r=1,o=1,l=1,c=0,d=0,h=0,u=!1){const f=t+(u?"*":"");this.parts.has(f)||this.parts.set(f,[]),this.parts.get(f).push([yd(i,s,a,r,o,l,c,d,h),e])}finish(t){const e=new si({roughness:.83,metalness:.05}),i=new kn;for(const[s,a]of this.parts){const r=s.endsWith("*"),o=as[r?s.slice(0,-1):s],l=new Sa(o,r?i:e,a.length);a.forEach(([c,d],h)=>{l.setMatrixAt(h,c),l.setColorAt(h,zo.set(d))}),l.computeBoundingSphere(),l.receiveShadow=!r,t.add(l)}this.parts.clear()}}class rs{constructor(){this.groups=[[],[]]}add(t,e,i,s,a,r=1,o=1,l=1,c=0,d=0,h=0,u=!1){const f=as[t]||t,g=f.index?f.toNonIndexed():f.clone();g.deleteAttribute("uv"),g.applyMatrix4(yd(i,s,a,r,o,l,c,d,h));const v=new Float32Array(g.attributes.position.count*3);zo.set(e);for(let m=0;m<v.length;m+=3)zo.toArray(v,m);g.setAttribute("color",new Xe(v,3)),this.groups[+u].push(g)}finish(t){this.groups.forEach((e,i)=>{if(!e.length)return;const s=q0(e),a=new xe(s,i?xd:_d);a.castShadow=!i,a.receiveShadow=!i,t.add(a);for(const r of e)r.dispose()})}}function Md(n){const t=new Set(Object.values(as)),e=new Set,i=new Set,s=new Set;n.traverse(a=>{a.isInstancedMesh&&a.dispose(),a.geometry&&!t.has(a.geometry)&&e.add(a.geometry);const r=Array.isArray(a.material)?a.material:[a.material];for(const o of r)o&&o!==_d&&o!==xd&&(i.add(o),o.map&&!o.map.userData.shared&&s.add(o.map))}),e.forEach(a=>a.dispose()),i.forEach(a=>a.dispose()),s.forEach(a=>a.dispose())}function bd(n){let t=2166136261;for(const e of String(n))t=Math.imul(t^e.charCodeAt(0),16777619);return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Nn(n,t){return"#"+new Dt(n).multiplyScalar(t).getHexString()}const Fn=Math.PI*2;class Sd{constructor(t,e={},i=!1){this.canvas=t,this.settings=e||{},this.gpu=new X0({canvas:t,antialias:e.antialias!==!1,alpha:i,powerPreference:"high-performance"}),this.gpu.outputColorSpace=ze,this.gpu.shadowMap.type=Nl,this.gpu.setClearColor(1319723,i?0:1),this.scene=new Rf,this.camera=new sn(57,1,.12,2700),this.world=new ke,this.world.scale.z=-1,this.scene.add(this.world),this.hemi=new Of("#fff2d9","#a9bbd5",1.8),this.scene.add(this.hemi),this.sun=new Gf("#ffddbb",2.05),this.sun.position.set(-20,36,18),this.scene.add(this.sun,this.sun.target),this.sun.shadow.bias=-7e-4,this.sun.shadow.normalBias=.045,Object.assign(this.sun.shadow.camera,{near:.5,far:100,left:-19,right:19,top:19,bottom:-19}),this.sun.shadow.camera.updateProjectionMatrix(),this.width=0,this.height=0,this.clock=0,this.disposed=!1,this.setSettings(e)}setSettings(t={}){this.settings={...this.settings,...t};const e=this.settings.graphics||"high",i=this.settings.shadows||"medium",s={low:1,medium:1.25,high:1.65,ultra:2.25}[e]||1.5;this.ratio=Math.max(.4,Math.min(s,globalThis.devicePixelRatio||1)*(this.settings.resolution||1)),this.width=0,this.sun.castShadow=i!=="off"&&e!=="low",this.gpu.shadowMap.enabled=this.sun.castShadow;const a={off:256,low:512,medium:768,high:1024,ultra:1536}[i]||768;this.sun.shadow.mapSize.x!==a&&(this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.sun.shadow.mapSize.set(a,a))}resize(){const t=Math.max(1,this.canvas.clientWidth||this.canvas.parentElement?.clientWidth||1),e=Math.max(1,this.canvas.clientHeight||this.canvas.parentElement?.clientHeight||1);(t!==this.width||e!==this.height)&&(this.width=t,this.height=e,this.gpu.setPixelRatio(this.ratio),this.gpu.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix())}clearWorld(){Md(this.world),this.world.clear(),this.gpu.renderLists.dispose()}dispose(){this.disposed=!0,this.clearWorld(),this.sun.shadow.dispose(),this.gpu.dispose(),this.gpu.forceContextLoss(),this.canvas.style.filter=""}}const Y0={sky:"#68b7db",horizon:"#ffd2a0",ground:"#b4b277",road:"#424c61",curb:"#f67c64",accent:"#79e8da",water:"#53b7bc",fog:"#b0d6d0"};function j0(n,t,e){const i=new xe(new Bs(1800,64,32),new bn({side:Be,depthWrite:!1,fog:!1,uniforms:{top:{value:new Dt(t.sky)},horizon:{value:new Dt(t.horizon)},sun:{value:new Dt(e?"#dddfff":"#ffecb1")}},vertexShader:"varying vec3 ray; void main(){ray=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray; uniform vec3 top,horizon,sun;
    void main(){vec3 n=normalize(ray);float y=clamp(n.y,0.,1.);vec3 c=mix(horizon,top,smoothstep(-.02,.72,y));
    float disc=distance(n,normalize(vec3(-.54,.19,.83)));
    c+=sun*.19*exp(-disc*11.);float stripes=n.y>.177?1.:smoothstep(.20,.35,fract(n.y*168.));
    c=mix(c,sun,(1.-smoothstep(.073,.076,disc))*stripes);gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}));return i.frustumCulled=!1,i.renderOrder=-5,n.add(i),i}function Go(n,t,e,i,s,a,r,o){if(t==="palm"){const l=(r()-.5)*.42,c=r()*Fn;for(let h=0;h<4;h++){const u=(h+.5)/4;n.add("stump",h%2?"#9a7057":"#b4835e",e+l*a*u,s+a*u,i,.72*a/7,a*.27,.72*a/7,0,0,-l)}const d=e+l*a;for(let h=0;h<8;h++){const u=c+Fn*h/8,f=a*(.32+r()*.1);n.add("leaf",h%2?"#297c66":"#449771",d+Math.sin(u)*f*.55,s+a*.97,i+Math.cos(u)*f*.55,f*.43,.25,f*1.5,.13,u),n.add("leaf",h%2?"#34876d":"#52986e",d+Math.sin(u)*f*1.46,s+a*.85,i+Math.cos(u)*f*1.46,f*.25,.18,f*.97,.46,u)}}else if(t==="pine"){n.add("pole","#665d5d",e,s+a*.22,i,a*.1,a*.44,a*.1);for(let l=0;l<3;l++)n.add("cone",l%2?"#548b89":"#416f70",e,s+a*(.37+l*.19),i,a*(.64-l*.13),a*.56,a*(.64-l*.13));if(o.snow)for(let l=0;l<3;l++)n.add("cone","#d8f6f5",e,s+a*(.52+l*.19),i,a*(.34-l*.063),a*.27,a*(.34-l*.063))}else{n.add("stump","#685644",e,s+a*.32,i,a*.21,a*.65,a*.21);for(let l=0;l<4;l++){const c=l*2.18;n.add("boulder",l%2?"#518d70":"#2e7364",e+Math.sin(c)*a*.14,s+a*(.67+l*.07),i+Math.cos(c)*a*.15,a*.56,a*.51,a*.6)}}}function Ho(n,t,e,i,s,a,r,o){const l=r()*Fn,c=r(),d=(h,u,f,g,v,m,p,M,b=0,_=0,y=0,x=!1)=>n.add(h,u,e+f,i+g,s+v,m,p,M,b,_,y,x);switch(t){case"coast":d("boulder","#d8b181",0,-.2,0,a*1.94,1.17,a*1.63,0,l),c>.19?Go(n,"palm",e,s,i,a,r,o):(d("pole","#e0c395",0,a*.24,0,.13,a*.48,.13),d("cone",r()>.5?"#ff8266":"#6ee4d0",0,a*.53,0,a*.76,a*.24,a*.76),d("box","#eee1b4",1.1,.29,.7,.67,.16,1.84,.13,l));break;case"city":case"cyber":if(t==="cyber"&&c<.36)d("ring",o.accent,0,a*.7,0,a*1.2,a*1.2,a*.8,0,l,.28,!0),d("pole","#39405c",0,a*.25,0,.58,a*.55,.58);else{const h=a*(1.5+r()*3.8),u=a*(.45+r()*.73),f=u*(.68+r()*.56),g=t==="city"?c>.5?"#303657":"#474361":"#304766";d("box",g,0,h*.5,0,u,h,f),d("box",Nn(g,1.2),0,h*.91,0,u*.7,h*.28,f*.82),d("box",o.accent,-u*.48,h*.54,-f*.505,u*.045,h*.88,.06,0,0,0,!0);for(let v=0;v<Math.min(10,h/2);v++){const m=1+v*(h*.81/Math.min(10,h/2));d("box",v%4===0?"#fd9888":o.accent,0,m,f*.505,u*.76,.12,.06,0,0,0,!0),d("box",v%4===0?"#fd9888":o.accent,u*.505,m,0,.06,.12,f*.76,0,0,0,!0)}c>.65&&d("pole",o.curb,0,h*1.12,0,.1,h*.2,.1,0,0,0,!0)}break;case"volcano":d("rock",c>.5?"#59383a":"#3f3440",0,a*.28,0,a,a*(.72+r()),a*.84,l*.12,l),c>.5&&(d("cone","#47323b",a*.18,a*.53,0,a*.6,a*.84,a*.55),d("box","#ff7645",a*.25,a*.31,a*.36,.22,a*.6,.12,0,.4,.2,!0));break;case"crystal":case"space":if(t==="crystal"||c<.32)for(let h=0;h<3;h++){const u=a*(.4+r()*.72);d("gem",h%2?o.accent:o.curb,(h-1)*a*.24,u*.36,r()*.72,u*.35,u*1.22,u*.31,(r()-.5)*.44,l,(h-1)*.22)}else d("drum","#71849c",0,a*.43,0,a*.83,a*.86,a*.83),d("ball","#adcfe0",0,a*.97,0,a*.85,a*.48,a*.85),d("ring",o.accent,0,a*.69,0,a*.9,a*.9,a*.9,Math.PI/2,0,0,!0),d("box","#4c6091",a*.87,a*.7,0,a*.96,.25,a*.52,.13,0,-.13);break;case"garden":case"forest":if(t==="garden"&&c<.42){d("stump","#4b987a",0,a*.43,0,a*.12,a*.86,a*.12,0,0,.07);for(let h=0;h<5;h++){const u=h*Fn/5;d("ball",h%2?"#f49aa9":"#fbd27c",Math.cos(u)*a*.19,a*.89,Math.sin(u)*a*.19,a*.32,a*.22,a*.32)}d("ball","#ffdb88",0,a*.95,0,a*.23,a*.18,a*.23)}else Go(n,c>.25?"oak":"pine",e,s,i,a*(t==="forest"?1.55:1.05),r,o);break;case"desert":c<.5?(d("stump","#d3a071",0,a*.43,0,a*.42,a*.86,a*.42),d("box","#e1b583",0,a*.88,0,a*.55,a*.12,a*.55),d("box","#ad805f",0,a*.085,0,a*.58,a*.17,a*.58),c<.16&&(d("box","#d5a678",a*.54,a*.99,0,a*1.65,a*.15,a*.47),d("stump","#bb8c64",a*1.06,a*.43,0,a*.4,a*.84,a*.41))):(d("pole","#548c72",0,a*.35,0,a*.19,a*.72,a*.19),d("ball","#548c72",0,a*.7,0,a*.19,a*.16,a*.19),d("box","#548c72",a*.16,a*.34,0,a*.3,a*.13,a*.13),d("pole","#548c72",a*.27,a*.44,0,a*.12,a*.25,a*.12));break;case"ice":c>.28?Go(n,"pine",e,s,i,a,r,{snow:!0}):d("rock","#bdd9eb",0,a*.23,0,a,a*.7,a*.82,.18,l);break;case"carnival":c<.7?(d("drum","#a982a2",0,a*.26,0,a*.71,a*.52,a*.71),d("cone",c<.3?"#f0848e":"#ae82ce",0,a*.7,0,a,a*.42,a),d("pole","#e5b997",0,a*.99,0,.085,a*.25,.085),d("box","#ffc368",.24,a*1.1,0,.48,.2,.075)):(d("pole","#b8a2ae",0,a*.42,0,.2,a*.85,.2),d("ball",o.accent,0,a*.91,0,a*.42,a*.42,a*.42,0,0,0,!0));break;default:if(c>.35){d("stump","#506073",0,a*.67,0,.44,a*1.34,.44),d("box","#303f54",0,a*1.39,0,a*.6,a*.19,.4);for(let h=0;h<3;h++)d("box","#ffefb5",(h-1)*a*.17,a*1.39,.22,a*.14,a*.1,.1,0,0,0,!0)}else d("box",o.curb,0,a*.28,0,a*.95,a*.58,a*1.2)}}function os(n,t,e,i,s,a,r){const o=[],l=[],c=new Dt;function d(f,g){const v=t.sample(f,g);return[v.x,v.y+s,v.z]}for(let f=0;f<r;f++){const g=f/r,v=(f+1)/r,m=d(g,e),p=d(g,i),M=d(v,e),b=d(v,i),_=typeof a=="function"?a(f,g):a;if(_){c.set(_),o.push(...m,...M,...p,...p,...M,...b);for(let y=0;y<6;y++)l.push(c.r,c.g,c.b)}}const h=new Re;h.setAttribute("position",new ce(o,3)),h.setAttribute("color",new ce(l,3)),h.computeVertexNormals();const u=new xe(h,new si({vertexColors:!0,side:ln,roughness:.97,metalness:.02,polygonOffset:s>.05,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));u.receiveShadow=!0,n.add(u)}function K0(n,t){const e=document.createElement("canvas");e.width=1024,e.height=160;const i=e.getContext("2d");i.fillStyle="#182631",i.fillRect(0,0,1024,160),i.fillStyle=t,i.fillRect(0,0,1024,8),i.fillRect(0,152,1024,8);for(const a of[18,878])for(let r=0;r<2;r++)for(let o=0;o<4;o++)i.fillStyle=(r+o)%2?"#2a4550":"#e6e8c9",i.fillRect(a+o*28,52+r*28,28,28);i.font="italic 900 79px system-ui,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff1d8",i.fillText(n,512,83,725);const s=new Uc(e);return s.colorSpace=ze,s.wrapS=Ms,s.repeat.x=-1,s}function $0(n,t,e,i){const s=e.width,a=e.sample(0);for(const c of[-1,1]){const d=e.sample(0,(s+.55)*c);t.add("box","#45505d",d.x,d.y+2.65,d.z,.66,5.3,1.02,0,a.heading),t.add("box",i.accent,d.x,d.y+2.4,d.z,.71,.42,1.08,0,a.heading,0,!0)}const r=new xe(new ni(s*2+2.6,1.68,.5),new si({map:K0("TURBOVERSE  GP",i.accent),roughness:.78}));r.position.set(a.x,a.y+5.38,a.z),r.rotation.y=a.heading,n.add(r);const o=Math.max(12,Math.round(s*2/.7)),l=s*2/o;for(let c=0;c<o;c++)for(let d=0;d<2;d++){const h=e.sample((d*.67+.12)/e.length,-s+l*(c+.5));t.add("box",(c+d)%2?"#24303d":"#e9eacb",h.x,h.y+.09,h.z,l+.006,.032,.68,0,h.heading)}}function Ed(n,t,e,i,s,a){const r=t.sample(e),o=i>=0?1:-1;for(let l=0;l<4;l++){const c=t.sample(e,i+o*l*1.35);n.add("box",l%2?"#78838d":"#9ba2a2",c.x,c.y+l*.5+.31,c.z,1.43,.7+l*.2,11,0,r.heading);for(let d=0;d<9;d++){const h=(d-4)*1.1,u=c.x+Math.sin(r.heading)*h,f=c.z+Math.cos(r.heading)*h,g=[a.curb,a.accent,"#e9c88d","#8993b2","#d48f9a"];n.add("ball",g[Math.floor(s()*g.length)],u,c.y+l*.61+.95,f,.44,.64,.43),n.add("ball","#cf9e81",u,c.y+l*.61+1.32,f,.32,.35,.32)}}}function Z0(n,t){const{layout:e}=t,i=t.track||{},s=e.kind==="arena",a=s&&e.arena?.theme||i.theme||"coast",r={...Y0,...i.palette,...s?e.arena?.palette:null},o=bd((i.id||a)+(s?"arena":"")),l=new Fa,c=[],d=160,h=s?[]:Array.from({length:d},(y,x)=>e.sample(x/d)),u=s?0:Math.min(...h.map(y=>y.y)),f=u-2.1,g=s?0:h.reduce((y,x)=>y+x.x,0)/d,v=s?0:h.reduce((y,x)=>y+x.z,0)/d,m=s?e.arenaRadius||34:Math.max(...h.map(y=>Math.hypot(y.x-g,y.z-v))),p=["city","space","cyber","crystal","carnival","volcano"].includes(a),M=j0(n,r,p),b=a==="coast"||a==="garden"?r.water:a==="volcano"?"#a84239":r.ground;if(l.add("box",b,g,f-2,v,2100,4,2100),s){const y=e.arenaRadius||35;l.add("drum",r.road,0,-.39,0,y*2,.78,y*2);for(let x=0;x<64;x++){const A=x/64*Fn,P=Math.sin(A)*y,E=Math.cos(A)*y;l.add("box",x%2?r.curb:"#c5c9b9",P,.54,E,y*.102,1.1,.5,0,A),x%3===0&&Ho(l,a,P*1.24,f,E*1.24,5.5+o()*4,o,r)}for(const x of e.arena?.obstacles||[]){const A=x.radius||x.r||1.65;l.add("drum",r.curb,x.x,.7,x.z,A*2,1.4,A*2),l.add("drum",r.accent,x.x,1.46,x.z,A*1.9,.13,A*1.9)}}else{const y=e.width,x=Math.max(160,Math.min(600,Math.ceil(e.length/2)));os(n,e,-y-4.8,y+4.8,-.1,r.ground,x);const A=["city","space","cyber","stadium"].includes(a)?"#596373":r.ground;for(const C of[-1,1]){const L=[],N=new Dt(A);for(let z=0;z<x;z++){const G=e.sample(z/x,C*(y+4.8)),j=e.sample((z+1)/x,C*(y+4.8));L.push(G.x,G.y-.095,G.z,j.x,j.y-.095,j.z,G.x,f-.4,G.z,j.x,j.y-.095,j.z,j.x,f-.4,j.z,G.x,f-.4,G.z)}const B=new Re;B.setAttribute("position",new ce(L,3)),B.computeVertexNormals(),n.add(new xe(B,new si({color:N,side:ln,roughness:1})))}os(n,e,-y,y,.018,r.road,x);for(const C of[-1,1])os(n,e,C*(y-.65),C*y,.043,L=>L%4<2?r.curb:"#eee0bb",x),os(n,e,C*(y-.79),C*(y-.66),.048,"#e5dec7",x);os(n,e,-.083,.083,.05,C=>C%9<3?"#d8cfb3":null,x);const P=[...i.zones||[],...(i.shortcuts||[]).map(C=>({...C,surface:i.shortcutSurface,shortcut:!0}))],E={sand:"#cfa478",grass:"#8eaf78",mud:"#806450",dirt:"#ad8a72",ice:"#a2d9e1",water:"#67beb8","anti-gravity":"#7c79a4"};for(const C of P){const L=e.toLane(C.lane)-C.width*.5,N=e.toLane(C.lane)+C.width*.5,B=E[C.surface]||(C.shortcut?Nn(r.road,1.2):null);B&&os(n,e,L,N,.055,(z,G)=>{const j=e.toT(G);return j>=C.t&&j<=C.end?z%6===0?Nn(B,1.05):B:null},x)}$0(n,l,e,r);for(let C=0;C<Math.round(e.length/4.8);C++){const L=C/Math.round(e.length/4.8);for(const N of[-1,1]){if(a!=="space"&&a!=="cyber"&&(Math.floor(L*11+N+4)%4<2||L<.026))continue;const B=e.toT(L);if((i.shortcuts||[]).some(G=>B>=G.t-.012&&B<=G.end+.012&&N===Math.sign(e.toLane(G.lane))))continue;const z=e.sample(L,N*(y+1.48));l.add("pole","#5c6568",z.x,z.y+.4,z.z,.17,.91,.17),l.add("box",C%6===0?r.accent:"#a6a9ac",z.x,z.y+.58,z.z,.19,.27,4.76,0,z.heading)}}const T=Math.max(40,Math.min(165,Math.round(e.length/5.1)));for(let C=0;C<T;C++){const L=(C+o()*.65)/T,N=o()>.5?1:-1,B=N*(y+7+o()*23),z=e.sample(L,B);h.some((G,j)=>Math.abs(j/d-L)>.036&&Math.abs(j/d-L)<.965&&Math.hypot(G.x-z.x,G.z-z.z)<y+5)||Ho(l,a,z.x,f,z.z,4.5+o()*5.7,o,r)}Ed(l,e,.041,-(y+4.12),o,r),Ed(l,e,.967,y+4,o,r);for(let C=0;C<3;C++){const L=1-(C*3.2+3)/e.length;for(const N of[-1,1]){const B=e.sample(L,N*y*.35);l.add("box","#e4ddc5",B.x,B.y+.07,B.z,1.82,.028,.105,0,B.heading)}}}const _=a==="coast"?["#87a7a7","#759b9a","#719395"]:p?["#34364f","#4b445e","#54506b"]:[Nn(r.ground,.71),Nn(r.ground,.85),Nn(r.ground,.62)];for(let y=0;y<37;y++){const x=(y+o()*.4)*Fn/37,A=m+70+o()*110,P=25+o()*42,E=g+Math.sin(x)*A,T=v+Math.cos(x)*A;a==="city"||a==="cyber"?Ho(l,a,E,f,T,P*.43,o,r):(l.add("rock",_[y%3],E,f+P*.105,T,P*(1.4+o()*.5),P*(.75+o()*.8),P*(1.3+o()),0,x),a==="ice"&&l.add("cone","#e6f6f2",E,f+P*.63,T,P*.57,P*.38,P*.57))}if(a==="coast"){const y=s?{x:g-54,z:v+53}:e.sample(.17,-e.width-31),x=s?8.6:13.7;l.add("boulder","#c3997a",y.x,f+.12,y.z,23,3.1,18,0,.35);for(let E=0;E<4;E++)l.add("stump",E%2?"#e98971":"#f6dfbb",y.x,f+1.4+x*(E+.5)/4,y.z,2.9-E*.24,x*.25,2.9-E*.24);l.add("drum","#40596a",y.x,f+x+1.6,y.z,2.6,.38,2.6),l.add("drum","#ffda8a",y.x,f+x+2.33,y.z,1.58,1.12,1.58,0,0,0,!0),l.add("cone","#df795f",y.x,f+x+3.15,y.z,2.55,1.14,2.55);const A=new ke,P=new Fa;for(let E=0;E<8;E++){const T=E*.83+1.4,C=m+38+E%3*12,L=g+Math.sin(T)*C,N=v+Math.cos(T)*C;P.add("leaf","#825e5f",L,f+.15,N,1.4,.8,4.9,0,T),P.add("pole","#bf9f80",L,f+2.45,N,.1,4.6,.1),P.add("cone",E%2?"#fff0ce":"#ef927f",L+.2,f+2.5,N,1.9,3.4,.29,0,T,-.15)}P.finish(A),n.add(A),c.push({object:A,axis:"tide",speed:.5})}if(a==="space"&&(l.add("ball","#c1a4bb",g+100,76,v-152,47,47,47),l.add("ring","#d4c7a2",g+100,76,v-152,85,85,85,1.2,.25,-.18)),a==="carnival"){const y=new ke,x=new Fa;x.add("ring",r.accent,0,0,0,23,23,1,0,0,0,!0);for(let A=0;A<12;A++){const P=A*Math.PI/6;x.add("box","#cfacb4",Math.sin(P)*5,Math.cos(P)*5,0,.16,10,.16,0,0,-P),x.add("ball",A%2?r.curb:r.accent,Math.sin(P)*10.3,Math.cos(P)*10.3,0,1.4,1.55,1.25)}x.finish(y),y.position.set(g,f+16,v),n.add(y),c.push({object:y,axis:"z",speed:.13}),l.add("pole","#ac8292",g,f+8,v,.88,16,.88)}if(a==="coast"||a==="garden"||a==="volcano")for(let y=0;y<105;y++){const x=g+(o()-.5)*m*5,A=v+(o()-.5)*m*5;l.add("box",a==="volcano"?"#f77548":"#a0ddcb",x,f+.014,A,1+o()*7,.05,.13+o()*.25)}if(!p||a==="space"){const y=new ke,x=new Fa;for(let A=0;A<(p?150:27);A++){const P=o()*Fn,E=m*.7+o()*220,T=g+Math.sin(P)*E,C=v+Math.cos(P)*E,L=24+o()*33;if(p)x.add("ball","#dceaf7",T,L+35,C,.13,.13,.13,0,0,0,!0);else for(let N=0;N<3;N++)x.add("boulder",N===2?"#f9e7cd":"#f4e2d3",T+N*3.9,L+o()*1.4,C,9+N*2,3.2+o()*2.1,5.6)}x.finish(y),n.add(y),c.push({object:y,axis:"cloud",speed:.55})}return l.finish(n),{palette:r,sky:M,night:p,animate(y,x){for(const A of c)A.axis==="cloud"?A.object.position.x=Math.sin(y*.038)*14:A.axis==="tide"?A.object.position.y=Math.sin(y*.8)*.12:A.object.rotation[A.axis]+=x*A.speed}}}const Td=Object.fromEntries(Ri.map(n=>[n.id,n.color]));function J0(){const n=document.createElement("canvas");n.width=128,n.height=128;const t=n.getContext("2d");t.fillStyle="#399f99",t.fillRect(0,0,128,128),t.fillStyle="#194b62",t.fillRect(7,7,114,114),t.strokeStyle="#8effde",t.lineWidth=5,t.strokeRect(7,7,114,114),t.fillStyle="#ebffe8",t.textAlign="center",t.textBaseline="middle",t.font="italic 900 96px sans-serif",t.fillText("?",62,70);const e=new Uc(n);return e.colorSpace=ze,e.wrapS=Ms,e.repeat.x=-1,e}function Q0(n,t=4,e=1){const i=new ke,s=new rs;switch(n){case"coin":case"token":{const a=n==="token",r=a?"#ca8eff":"#ef9c40",o=a?"#ffe3ff":"#ffdf7b";s.add("drum",r,0,0,0,1.06,.17,1.06,Math.PI/2),s.add("ring",o,0,0,.105,.98,.98,.54,0,0,0,!0),s.add("ring",o,0,0,-.105,.98,.98,.54,0,0,0,!0),s.add("gem",o,0,0,0,.44,.64,.34,0,0,0,!0);break}case"box":case"decoy":{i.add(new xe(new ni(1.24,1.24,1.24),new si({map:J0(),roughness:.5,metalness:.2})));break}case"pad":case"ramp":{const a=n==="ramp",r=a?4.8:3.6,o=a?"#e69255":"#44c6ad";s.add("box","#263943",0,a?.24:.083,0,t,a?.5:.1,r,a?-.09:0);for(let l=-1;l<=1;l++)for(const c of[-1,1]){const h=c*t*.18;s.add("box",o,h,a?.55+.09*l:.15,l*1,t*.39,.08,.23,a?-.09:0,c*.42,0,!0)}break}case"rock":s.add("boulder","#776c7f",0,e*.65,0,e*1.7,e*1.8,e*1.75,.35,.65);break;case"lava":s.add("rock","#6d3d39",0,.3,0,2.25,.85,2.1);for(let a=0;a<3;a++)s.add("cone",a%2?"#ffb462":"#ff774e",(a-1)*.46,.82+a*.12,-.18+a*.15,.84,2.04,.75,.1,0,-.13,!0);break;case"ice":case"water":case"wind":case"platform":s.add("drum",n==="ice"?"#b0f2fc":n==="water"?"#5dd6de":n==="wind"?"#b1e3d5":"#987feb",0,.13,0,t*.91,.13,t*1.18,0,0,0,!0),s.add("ring","#dfeced",0,.21,0,t*.65,t*.65,.2,Math.PI/2);break;case"traffic":s.add("box","#e99277",0,.54,0,1.6,.65,2.7),s.add("box","#486273",0,1.06,-.06,1.28,.6,1.3);for(const a of[-1,1])for(const r of[-.86,.8])s.add("drum","#29283a",a*.78,.34,r,.58,.23,.58,0,0,Math.PI/2);break;case"spinner":s.add("pole","#62577b",0,.43,0,.5,.9,.5),s.add("box","#fc968f",0,.74,0,3.8,.3,.33),s.add("box","#e6ca7d",0,.68,0,.33,.31,3.8);break;case"pillar":break;default:s.add("box","#ed915f",0,.47,0,t*.84,.8,.62);for(let a=-1;a<=1;a++)s.add("box","#f9ddb0",a*t*.22,.49,.326,.27,.7,.045,0,0,-.3)}return s.finish(i),i}function tv(){return new bn({transparent:!0,depthWrite:!1,vertexColors:!0,uniforms:{pixels:{value:540}},vertexShader:`attribute float radius;attribute float fade;varying vec3 c;varying float opacity;uniform float pixels;
      void main(){c=color;opacity=fade;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(pixels*radius/max(.1,-mv.z),1.,42.);gl_Position=projectionMatrix*mv;}`,fragmentShader:`varying vec3 c;varying float opacity;void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;gl_FragColor=vec4(c,opacity*(1.-smoothstep(.24,.49,r)));
    #include <colorspace_fragment>
    }`})}class ev{constructor(t){this.limit=384,this.pool=Array.from({length:this.limit},()=>({life:0})),this.next=0;const e=new Re;for(const[i,s]of[["position",3],["color",3],["radius",1],["fade",1]])e.setAttribute(i,new Xe(new Float32Array(this.limit*s),s).setUsage(Ou));this.points=new kf(e,tv()),this.points.frustumCulled=!1,t.add(this.points),this.col=new Dt,this.acc=0}spawn(t,e,i,s,a,r,o,l,c){const d=this.pool[this.next++%this.limit];this.col.set(s),Object.assign(d,{x:t,y:e,z:i,vx:a,vy:r,vz:o,size:l,life:c,total:c,r:this.col.r,g:this.col.g,b:this.col.b})}frame(t,e,i,s){const a={off:0,low:.3,medium:.6,high:1,ultra:1.35}[s]??.8;this.acc+=i*32*a;const r=Math.min(3,Math.floor(this.acc));this.acc-=Math.floor(this.acc);const o=t.player;for(let d=0;d<r;d++){for(const h of t.racers){if(Math.hypot(h.x-o.x,h.z-o.z)>44||Math.abs(h.speed)<5)continue;const u=h.drift,f=h.boost>0,g=h.surface,v=["mud","sand","water","dirt","grass","ice"].includes(g);if(!f&&!u&&!v)continue;const m=Math.random()>.5?1:-1,p=f?"#83f2e1":u?["#d9cfc2","#76e9e7","#ffa56a","#d298ff"][h.driftLevel||0]:g==="water"?"#85e5ea":"#d3af91",M=h.heading,b=h.x-Math.sin(M)*1+Math.cos(M)*m*.78,_=h.z-Math.cos(M)*1-Math.sin(M)*m*.78;this.spawn(b,h.y+.27,_,p,m*1.3-Math.sin(M)*1.1,.55+Math.random()*1.4,-Math.cos(M)*1.1,.15+Math.random()*.3,.35+Math.random()*.24)}if(["ice","volcano"].includes(t.track?.theme)){const h=t.track?.theme==="ice";for(let u=0;u<3;u++)this.spawn(o.x+(Math.random()-.5)*34,o.y+Math.random()*11,o.z+(Math.random()-.5)*34,h?"#ebffff":"#ffa16a",.35,h?-1.1:1,.3,.095,2.4)}if(t.state==="finished"||t.state==="results"){const h=Math.random()*Fn,u=3+Math.random()*2;this.spawn(o.x,o.y+2,o.z,Math.random()>.5?"#ffe3a0":"#7bffe1",Math.sin(h)*u,3+Math.random()*2,Math.cos(h)*u,.17,1.2)}}let l=0;const c=this.points.geometry.attributes;for(const d of this.pool)d.life>0&&(d.x+=d.vx*i,d.y+=d.vy*i,d.z+=d.vz*i,d.life-=i,c.position.setXYZ(l,d.x,d.y,d.z),c.color.setXYZ(l,d.r,d.g,d.b),c.radius.setX(l,d.size),c.fade.setX(l,Math.max(0,d.life/d.total)),l++);this.points.geometry.setDrawRange(0,l);for(const d of Object.values(c))d.needsUpdate=!0}}class nv{constructor(t,e){this.props=[],this.root=t,this.particles=new ev(t);for(const i of[...e.pickups,...e.hazards]){if(i.kind==="pillar")continue;const s=Q0(i.kind,i.width,i.radius);t.add(s),this.props.push({ob:i,mesh:s})}this.flashes=new Sa(as.ring,new kn({transparent:!0,opacity:.73,depthWrite:!1}),96),this.flashes.frustumCulled=!1,this.flashes.count=0,t.add(this.flashes),this.projectiles=new Sa(as.gem,new si({roughness:.35,metalness:.2}),96),this.projectiles.frustumCulled=!1,this.projectiles.count=0,t.add(this.projectiles),this.stamp=new me,this.col=new Dt,this.seen=new Set}frame(t,e,i,s){for(const{ob:l,mesh:c}of this.props){const d=["coin","token","box"].includes(l.kind);c.visible=l.active!==!1,c.visible&&(c.position.set(l.x,l.y+(d?.97+.14*Math.sin(i*2.7+l.id):0),l.z),c.rotation.set(0,l.heading||0,0),d&&(c.rotation.y=i*(l.kind==="box"?.92:2.35)+l.id*.4,l.kind==="box"&&(c.rotation.z=.15)),l.kind==="spinner"&&(c.rotation.y+=i*2),l.kind==="rock"&&(c.rotation.x=i*.8))}const a=this.stamp,r=new Set;let o=0;for(const l of t.effects||[]){if(o>=96)break;r.add(l.id);const c=Td[l.kind]||(l.kind==="impact"?"#ff9377":"#76f7e5");if(!this.seen.has(l.id)&&s.particles!=="off")for(let h=0;h<12;h++){const u=h*Fn/12,f=2.6+Math.random()*4.4;this.particles.spawn(l.x,l.y+.65,l.z,c,Math.sin(u)*f,1+Math.random()*2,Math.cos(u)*f,.22,.53)}const d=(l.radius||1.5)*(.4+Math.max(0,.55-l.life)*1.9);a.position.set(l.x,l.y+.2,l.z),a.rotation.set(Math.PI/2,0,0),a.scale.set(d*2,d*2,.55),a.updateMatrix(),this.flashes.setMatrixAt(o,a.matrix),this.flashes.setColorAt(o++,this.col.set(c))}this.seen=r,this.flashes.count=o,this.flashes.instanceMatrix.needsUpdate=!0,o&&(this.flashes.instanceColor.needsUpdate=!0),o=0;for(const l of t.deployables||[]){if(o>=96)break;const c=l.kind==="trail"||l.kind==="disc",d=l.kind==="rocket"?.94:1.38;a.position.set(l.x,l.y+.25,l.z),a.rotation.set(0,i*3,c?0:.12),a.scale.set(d,c?.24:d,d),a.updateMatrix(),this.projectiles.setMatrixAt(o,a.matrix),this.projectiles.setColorAt(o++,this.col.set(Td[l.kind]||"#9adeff"))}this.projectiles.count=o,this.projectiles.instanceMatrix.needsUpdate=!0,o&&(this.projectiles.instanceColor.needsUpdate=!0),this.particles.frame(t,i,e,s.particles)}}const Vo=(n,t,e)=>typeof t=="string"&&t.startsWith("#")?t:Wn[n]?.find(i=>i.id===t)?.color||e,Ne="#182331",pn="#c7d0d4",iv="#181d27",sv="#292f3c";function av(){const n=[[-.72,.18,-1],[.72,.18,-1],[.86,.18,-.62],[.74,.18,.79],[.46,.18,1.27],[-.46,.18,1.27],[-.74,.18,.79],[-.86,.18,-.62]],t=n.map(([a,,r])=>[a*.84,r>.5?.39:.56,r*.94]),e=[],i=(a,r,o)=>e.push(...a,...r,...o);for(let a=0;a<8;a++){const r=(a+1)%8;i(n[a],t[a],t[r]),i(n[a],t[r],n[r]),i([0,.49,0],t[r],t[a]),i([0,.18,0],n[a],n[r])}const s=new Re;return s.setAttribute("position",new ce(e,3)),s.computeVertexNormals(),s}const rv=av(),wd=n=>n!==!1&&!["none","off","yok","Yok","stock-off"].includes(n);function Ad(n){return Math.floor(bd(String(n??""))()*17)}function Rd(n,t,e,i){n.add("box",t,e,.439,.78,i,.024,.83,.17)}function ov(n,t,e,i){const s=new ke,a=new rs;a.add("drum",iv,0,0,0,t*2,n,t*2,0,0,Math.PI/2);for(const r of[-1,1]){a.add("drum",sv,r*n*.45,0,0,t*1.94,n*.18,t*1.94,0,0,Math.PI/2),a.add("drum",pn,r*n*.55,0,0,t*1.35,.032,t*1.35,0,0,Math.PI/2),a.add("drum",Ne,r*n*.59,0,0,t*1.12,.037,t*1.12,0,0,Math.PI/2);for(let o=0;o<i%3+4;o++){const l=o*Math.PI/(i%3+4);a.add("box",o%2?pn:e,r*n*.67,0,0,.034,t*.99,.045,l)}a.add("drum",e,r*n*.68,0,0,t*.39,.053,t*.39,0,0,Math.PI/2)}return a.finish(s),s}function lv(n={}){const t=new ke,e=new rs,i=n.id||n.name||"nova",s=Ad(i),a=n.color||"#ff7f62",r=n.accent||"#f7efd8",o=String(n.shape||"").toLowerCase();e.add("ball",Nn(a,.53),0,.65,-.12,.76,.76,.64),e.add("ball",a,0,.82,-.12,.76,.51,.56),e.add("box",r,.04,.84,.133,.12,.28,.045);for(const h of[-1,1])e.add("ball",a,h*.35,.82,.04,.25,.3,.36,-.76,0,h*.38),e.add("ball",Ne,h*.31,.77,.23,.19,.17,.18);const l=/robot|android|golem/.test(o),c=/fox|hare|otter|ibex|hawk|turtle/.test(o);if(e.add(l?"box":o==="crystal"?"gem":"ball",a,0,1.25,-.12,.8,l?.63:.82,.73),l){e.add("box",Ne,0,1.32,.253,.69,.25,.08);for(const h of[-1,1])e.add("box",r,h*.17,1.32,.297,.15,.072,.02,0,0,0,!0)}else if(c){const h=o==="fox",u=n.fur||(h?"#c67b4c":a);e.add("ball",u,0,1.21,.056,.69,.55,.55),e.add("ball","#ffe4b4",0,1.14,.26,.52,.24,.27),e.add("ball","#342c32",0,1.17,.39,.114,.08,.066);for(const f of[-1,1])e.add("ball",Ne,f*.19,1.31,.245,.34,.22,.12,0,f*.19),e.add("ball",n.visor==="amber"?"#eca04c":"#92c7ca",f*.19,1.32,.281,.258,.154,.1,0,f*.2);e.add("box",r,0,1.607,-.1,.104,.078,.35)}else e.add("ball",Ne,0,1.28,.037,.79,.455,.52),e.add("ball","#83e5db",-.135,1.36,.233,.3,.075,.1,0,-.13,.09),e.add("ball",r,0,1.595,-.095,.13,.103,.46);const d=String(n.ears||"").toLowerCase();if(["pointed","long","horns","round","fins"].includes(d)||o==="fox")for(const h of[-1,1]){const u=d==="round"?"ball":d==="long"?"leaf":"cone",f=d==="horns"?"#ebd3a7":n.fur||(o==="fox"?"#c67b4c":a),g=d==="long"?.57:d==="round"?.2:.38;e.add(u,f,h*.28,1.59+g*.21,-.13,.23,g,.19,0,0,-h*.22),o==="fox"&&e.add("cone","#f7dcaf",h*.28,1.62+g*.2,-.03,.125,g*.62,.05,0,0,-h*.22)}else if(d==="antenna")e.add("pole",Ne,-.29,1.65,-.12,.038,.33,.038,0,0,.24),e.add("ball",r,-.33,1.82,-.12,.14,.14,.14);else if(d==="spikes"||d==="crest")for(let h=0;h<3;h++)e.add("cone",r,0,1.65-h*.04,-.34+h*.16,.13,.2,.15,.16);for(const h of[-1,1])e.add("drum",Ne,h*.36,1.23,-.15,.24,.09,.24,0,0,Math.PI/2),e.add("drum",r,h*.414,1.23,-.15,.13,.018,.13,0,0,Math.PI/2);return e.finish(t),t.userData.pose=s,t}function Wo(n={}){const t=typeof n.kart=="object"&&n.kart?n.kart:{id:n.kart},e=typeof n.character=="object"&&n.character?n.character:{id:n.character,color:n.color},i=Ad(n.wheels==="stock"?t.wheelStyle:n.wheels||t.wheelStyle),s=Vo("paint",n.paint,t.color||n.color||"#ed624b"),a=t.accent||"#ffdb8d",r=Vo("neon",n.neon,"#79fff1"),o=new ke,l=new ke,c=new rs;o.add(l);const d=/hover|plasma|orbital/i.test(t.shape+" "+t.wheelStyle+" "+t.id),h=/monster|buggy|heavy|truck|rally/i.test(t.shape+" "+t.id),u=(t.width||1.86)/1.86,f=(t.length||3.05)/3.05;c.add(rv,s,0,.05,0,u,1,f),c.add("box",Ne,0,.25,-.07,u*1.64,.18,f*1.94),c.add("box",Nn(s,.64),0,.56,-.68,1.06,.3,.55),["formula","needle","streamliner"].includes(t.shape)?(c.add("ball",s,0,.48,.8,.69,.33,1.51),c.add("box",a,0,.22,1.35,1.8,.09,.28)):["pod","retro","compact"].includes(t.shape)?c.add("ball",s,0,.49,.71,1.16,.4,1.05):["wagon","truck","electric"].includes(t.shape)&&c.add("box",s,0,.56,.72,1.15,.28,.72,.12),c.add("ball",Ne,0,.52,-.12,.86,.31,.95),c.add("box","#372e3c",0,.67,-.42,.68,.48,.18,-.12),c.add("ring",Ne,0,.77,.29,.46,.46,.46,-.58),c.add("box",pn,0,.69,.28,.04,.25,.12,.33);for(const x of[-1,1]){c.add("box",s,x*.73*u,.47,-.2,.26,.24,1.45),c.add("box",Ne,x*.836*u,.48,-.25,.07,.125,.56);for(let A=0;A<3;A++)c.add("box",pn,x*.878*u,.5,-.44+A*.15,.025,.088,.056,.26);c.add("box",s,x*.52,.42,.9,.35,.18,.46,.22,x*.2),c.add("box","#ffedb5",x*.5,.415,1.102,.21,.092,.1,0,x*.22,0,!0),c.add("box",Ne,x*.62,.355,-.9,.38,.15,.22),c.add("box","#fc4e5c",x*.62,.38,-1.022,.24,.072,.038,0,0,0,!0),c.add("box",pn,x*.31,.55,-.93,.14,.17,.3),n.neon&&n.neon!=="stock"&&wd(n.neon)&&c.add("box",r,x*.788,.235,.01,.042,.043,1.32,0,0,0,!0)}if(c.add("box",Ne,0,.35,1.24,.75,.105,.145),n.decal==="stripes"&&(Rd(c,a,-.11,.104),Rd(c,a,.11,.104)),n.decal==="checks")for(let x=0;x<5;x++)for(let A=0;A<2;A++)(x+A)%2===0&&c.add("box",a,(A-.5)*.14,.481-x*.013,.55+x*.134,.14,.029,.134,.16);if(h){c.add("box",pn,0,.35,1.22,1.6,.14,.18);for(const x of[-1,1])c.add("box",Ne,x*.51,.98,-.5,.1,.85,.1,-.09);c.add("box",Ne,0,1.42,-.54,1.14,.11,.11)}if(wd(n.spoiler)){const x=n.spoiler==="wing"?.24:0;if(n.spoiler==="fin")c.add("box",s,0,1,-.87,.11,.8,.5,-.35);else{for(const A of[-1,1])c.add("box",pn,A*.36,.72+x/2,-.91,.075,.38+x,.09,-.2);c.add("box",s,0,.94+x,-.99,1.68+x,.105,.36,-.08);for(const A of[-1,1])c.add("box",a,A*(.84+x/2),.99+x,-.99,.064,.22,.37,-.08)}}const g=n.exhaust==="twin"?[-.3,.3]:[0],v=n.exhaust==="flare"?.35:.22;for(const x of g)c.add("drum",pn,x,.42,-1.065,v,.32,v,Math.PI/2),c.add("drum",Ne,x,.42,-1.234,v*.72,.022,v*.72,Math.PI/2);if(n.engine==="ion")c.add("gem",a,0,.85,-.71,.46,.38,.46,0,0,0,!0);else if(n.engine==="rotary")c.add("drum",pn,0,.77,-.7,.37,.25,.37);else for(let x=0;x<4;x++)c.add("box",pn,-.21+x*.13,.73,-.68,.053,.074,.31);c.finish(l);const m=lv(e);l.add(m);const p=[];for(const x of[-.72,.73])for(const A of[-1,1]){const P=new ke,E=d?.25:h?.385:x<0?.345:.3;let T;if(d){T=new ke;const C=new rs;C.add("ball",Nn(s,.65),0,0,0,.46,.39,.91),C.add("ring",a,0,-.08,0,.48,.75,.81,Math.PI/2,0,0,!0),C.finish(T)}else T=ov((x<0?.36:.29)*(n.wheels==="chunky"?1.35:1),E,n.wheels==="ring"?pn:a,i);P.position.set(A*(x<0?.88:.82)*u,E,x*f),P.add(T),l.add(P),p.push({pivot:P,mesh:T,front:x>0})}const M=new ke,b=new rs,_=n.trail;for(const x of[-1,1]){const A=Vo("trail",_,"#63fff2");b.add("cone",A,x*.275,.42,-1.6,.16,.8,.16,-Math.PI/2,0,0,!0),b.add("cone","#fff1aa",x*.275,.42,-1.42,.1,.46,.1,-Math.PI/2,0,0,!0)}b.finish(M),l.add(M),M.visible=!1;const y=new xe(new Os(1.25,1),new kn({color:r,wireframe:!0,transparent:!0,opacity:.28}));return y.position.y=.72,y.visible=!1,o.add(y),{root:o,chassis:l,pilot:m,wheels:p,flame:M,shield:y,hover:d}}function Xo(n,t,e,i,s="race"){const a=t.speed||0,r=t.steer||0;n.root.position.set(t.x||0,t.y||0,t.z||0),n.root.rotation.y=t.heading||0;const o=t.drift||t.driftLevel||0;n.chassis.rotation.z=ec.damp(n.chassis.rotation.z,-r*Math.min(.095,Math.abs(a)*.003)*(o?1.5:1),12,e),n.chassis.rotation.x=-(t.slope||0)+(t.air>0?Math.min(.12,t.air*.03):0),t.trick&&t.air>.1&&(n.chassis.rotation.z+=Math.sin(i*8)*.32),n.chassis.position.y=(n.hover?.085:0)+Math.sin(i*(s==="garage"?2:18))*(n.hover?.045:Math.min(.024,Math.abs(a)*6e-4)),n.flame.visible=t.boost>0,n.flame.scale.x=1+Math.sin(i*45)*.11,n.shield.visible=t.shield>0||t.veil>0,n.shield.visible&&(n.shield.rotation.y=i);for(const c of n.wheels)c.front&&(c.pivot.rotation.y=r*.43),n.hover||(c.mesh.rotation.x+=a*e*2.8);const l=n.pilot.userData.pose;n.pilot.rotation.z=r*.085,s==="results"?(n.pilot.position.y=t.position<=3?Math.abs(Math.sin(i*(3+l%4)))*.16:0,n.pilot.rotation.x=t.position<=3?0:-.18+Math.sin(i*2+l)*.03,n.pilot.rotation.z=Math.sin(i*3+l)*.09):s==="countdown"?n.pilot.rotation.y=Math.sin(i*(1.1+l%3*.2)+l)*.16:(n.pilot.rotation.y=0,n.pilot.rotation.x=0,n.pilot.position.y=0)}class cv extends Sd{constructor(t,e={}){super(t,e,!0),this.gpu.setClearColor("#15282d",0),this.camera.fov=34,this.camera.updateProjectionMatrix(),this.angle=.65,this.model=null,this.dragging=!1,this.lastX=0,this.hemi.intensity=2.2,this.sun.position.set(-3.5,7,4),this.sun.intensity=2.4;const i=new xe(new Aa(2.42,2.58,.18,64),new si({color:"#395358",roughness:.65}));i.position.y=-.1,i.receiveShadow=!0,this.world.add(i);const s=new xe(new Pa(2.39,.019,6,96),new kn({color:"#82d3c3"}));s.rotation.x=Math.PI/2,s.position.y=.005,this.world.add(s),this.down=a=>{this.dragging=!0,this.lastX=a.clientX,t.setPointerCapture?.(a.pointerId)},this.move=a=>{this.dragging&&(this.angle-=(a.clientX-this.lastX)*.011,this.lastX=a.clientX)},this.up=()=>{this.dragging=!1},t.addEventListener("pointerdown",this.down),t.addEventListener("pointermove",this.move),t.addEventListener("pointerup",this.up),t.addEventListener("pointercancel",this.up),t.style.touchAction="pan-y"}setBuild(t={},e="garage"){this.model&&(this.world.remove(this.model.root),Md(this.model.root)),this.model=Wo(t),this.world.add(this.model.root),this.pose=e,this.render(0)}render(t=0){if(this.disposed)return;this.resize(),this.clock+=t,!this.dragging&&!this.settings.reducedMotion&&(this.angle+=t*.18),this.model&&Xo(this.model,{heading:0,position:1},t,this.clock,this.pose);const e=Math.max(4.65,4.55/this.camera.aspect);this.camera.position.set(Math.sin(this.angle)*e,1.95+e*.14,-Math.cos(this.angle)*e),this.camera.lookAt(0,.73,0),this.gpu.render(this.scene,this.camera)}start(){if(this.frameId||this.disposed)return;let t=performance.now();const e=i=>{this.disposed||(this.render(Math.min((i-t)/1e3,.08)),t=i,this.frameId=requestAnimationFrame(e))};this.frameId=requestAnimationFrame(e)}dispose(){if(!this.disposed){this.frameId&&cancelAnimationFrame(this.frameId);for(const[t,e]of[["pointerdown",this.down],["pointermove",this.move],["pointerup",this.up],["pointercancel",this.up]])this.canvas.removeEventListener(t,e);super.dispose()}}}const dv=Object.freeze(Object.defineProperty({__proto__:null,GarageView:cv},Symbol.toStringTag,{value:"Module"}));class hv extends Sd{constructor(t,e={}){super(t,e),this.desired=new F,this.target=new F,this.look=new F,this.cameraDir=new zt(0,1),this.firstFrame=!0,this.lookBack=!1,this.lastBoost=!1,this.slowFrames=0}setRace(t){this.clearWorld(),this.race=t,this.env=Z0(this.world,t);const e=this.env.palette;this.scene.fog=new wo(e.fog,this.env.night?82:108,this.env.night?325:465),this.hemi.color.set(this.env.night?"#c8c5ff":"#fff2dc"),this.hemi.groundColor.set(this.env.night?"#b785b1":"#b8bdcf"),this.hemi.intensity=this.env.night?1.46:1.75,this.sun.color.set(this.env.night?"#e4c4e4":"#ffdec4"),this.sun.intensity=this.env.night?1.9:2.06,this.objects=new nv(this.world,t),this.models=new Map,this.shadows=new Sa(as.drum,new kn({color:"#171a23",transparent:!0,opacity:.27,depthWrite:!1}),t.racers.length),this.shadows.frustumCulled=!1,this.world.add(this.shadows),this.shadowStamp=new me;for(const i of t.racers){const s=i===t.player?t.config?.build||t.config?.garage||{}:{},a=Wo({...s,kart:i.kart,character:i.character,color:i.color});this.models.set(i.id,a),this.world.add(a.root)}this.ghost=null,this.firstFrame=!0,this.clock=0,this.lastMode="",this.slowFrames=0}cameraFrame(t,e,i){const s=t.player,a=this.settings,r=t.state==="finished"||t.state==="results"||s.finished,o=!!i.attract,l=!!i.lookBack&&!o,c=!!a.reducedMotion,d=o?"attract":r?"finish":l?"back":"follow";let h=s.heading;t.layout.kind==="circuit"&&(h=t.layout.sample(s.distance/t.layout.length).heading+(s.yaw||0)*.42);let u={standard:5.08,close:3.76,wide:7}[a.camera]||5.08;const f=this.camera.aspect;f<1.08&&(u*=1.22);const g=1-Math.exp(-e*(9.3*(a.cameraSensitivity||1))),v=Math.sin(h),m=Math.cos(h);(this.firstFrame||this.lastMode!==d)&&this.cameraDir.set(v,m),this.cameraDir.x+=(v-this.cameraDir.x)*g,this.cameraDir.y+=(m-this.cameraDir.y)*g,this.cameraDir.normalize();const p=this.cameraDir.x,M=this.cameraDir.y,b=Math.min(1,Math.abs(s.speed)/55),_=s.y||0,y=s.air||0;if(o||r){const E=h+(o?1.86:2.52)+(c?0:Math.sin(this.clock*.38)*.4);this.desired.set(s.x+Math.sin(E)*5.6,_+2.35,-s.z-Math.cos(E)*5.6),this.look.set(s.x,_+.72,-s.z)}else if(l)this.desired.set(s.x+p*u,_+2.29,-s.z-M*u),this.look.set(s.x-p*3,_+1,-s.z+M*3);else{const E=u+(c?0:b*.86);if(this.desired.set(s.x-p*E,_+2.54+u*.06-y*.19,-s.z+M*E),this.look.set(s.x+p*4.7,_+1.2+(s.slope||0)*3.7,-s.z-M*4.7),s.spin>0&&!c){const T=(a.shake??.5)*s.spin*.23;this.desired.x+=Math.sin(this.clock*77)*T,this.desired.y+=Math.cos(this.clock*64)*T}}this.firstFrame||this.lastMode!==d||this.camera.position.distanceToSquared(this.desired)>1200?(this.camera.position.copy(this.desired),this.target.copy(this.look)):(this.camera.position.lerp(this.desired,1-Math.exp(-e*12)),this.target.lerp(this.look,1-Math.exp(-e*15)));const x=!c&&s.drift&&!l&&!r?-(s.steer||0)*.039:0;this.camera.up.set(x,1,0).normalize(),this.camera.lookAt(this.target);const A=(f<1?70:58)+(c||o||r?0:b*4+(s.boost>0?4:0)),P=ec.damp(this.camera.fov,A,7,e);Math.abs(P-this.camera.fov)>.004&&(this.camera.fov=P,this.camera.updateProjectionMatrix()),this.firstFrame=!1,this.lastMode=d,this.sun.position.set(s.x-23,_+36,-s.z+16),this.sun.target.position.set(s.x,_,-s.z)}render(t=this.race,e=1/60,i={}){if(this.disposed||!t)return;this.race!==t&&this.setRace(t),this.resize(),this.clock+=e,this.env.animate(this.clock,e);for(const l of t.racers){const c=this.models.get(l.id);Xo(c,l,e,this.clock,l.finished?"results":t.state),c.root.visible=!l.eliminated}let s=0;for(const l of t.racers){const c=this.shadowStamp;c.position.set(l.x,l.y-(l.air||0)+.095,l.z),c.rotation.set(0,l.heading,0),c.scale.set(l.eliminated?0:1.97,.017,2.55),c.updateMatrix(),this.shadows.setMatrixAt(s++,c.matrix)}this.shadows.instanceMatrix.needsUpdate=!0;const a=t.ghostPose,r=t.player;if(a){if(!this.ghost){this.ghost=Wo({character:r.character,kart:r.kart});const l=new kn({color:"#83e9f4",transparent:!0,opacity:.26,depthWrite:!1});this.ghost.root.traverse(c=>{c.isMesh&&(c.material=l,c.castShadow=!1)}),this.world.add(this.ghost.root)}this.ghost.root.visible=Math.hypot(a.x-r.x,a.z-r.z)>.8,Xo(this.ghost,a,e,this.clock)}else this.ghost&&(this.ghost.root.visible=!1);this.objects.frame(t,e,this.clock,this.settings),this.objects.particles.points.material.uniforms.pixels.value=this.height*this.ratio,this.cameraFrame(t,e,i);const o=!!this.settings.postProcessing&&r.boost>0&&!this.settings.reducedMotion;o!==this.lastBoost&&(this.canvas.style.filter=o?"saturate(1.22) contrast(1.035)":"",this.lastBoost=o),e>.045&&e<.16?this.slowFrames++:this.slowFrames=Math.max(0,this.slowFrames-2),this.slowFrames>42&&this.ratio>.66&&(this.ratio=Math.max(.65,this.ratio*.82),this.width=0,this.slowFrames=0),this.gpu.render(this.scene,this.camera)}}const ls=Math.PI*2,On="#202539",En="#ffe5b6",qo=(n,t,e)=>Math.max(t,Math.min(e,n)),Yo=(n,t)=>n.find(e=>e.id===(t?.id??t))||n[0];function Kt(n,t,e){n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let i=1;i<e.length;i++)n.lineTo(e[i][0],e[i][1]);n.closePath(),n.fillStyle=t,n.fill()}function Vt(n,t,e,i,s,a){n.fillStyle=a,n.beginPath(),n.ellipse(t,e,Math.max(0,i),Math.max(0,s),0,0,ls),n.fill()}function Tn(n,t,e,i){n.beginPath(),n.moveTo(...t[0]);for(let s=1;s<t.length;s++)n.lineTo(...t[s]);n.strokeStyle=e,n.lineWidth=i,n.stroke()}function Cd(n,t,e,i,s,a){const r=t.kart||We[0],o=t.character||Ke[0],l=Wn.paint.find(y=>y.id===e?.paint)?.color||r.color,c=r.accent,d=o.color,h=r.width/1.86,u=r.length/3.05,f=r.wheelStyle==="hover",g=qo(s,-1,1),v=g*.35,m=y=>!!(e?.[y]&&e[y]!=="stock");if(n.save(),n.scale(h,1),Vt(n,0,.01,1.15,.23,"#1e253868"),m("neon")&&Vt(n,0,-.06,1.06,.18,Yo(Wn.neon,e.neon).color||"#71f7cd"),t.boost>0&&!i)for(const y of[-1,1]){const x=.06*Math.sin(a*48+y);Kt(n,Wn.trail.find(A=>A.id===e?.trail)?.color||"#ff9768",[[y*.52-.13,-.28],[y*.52+.13,-.28],[y*.54,.22+x]]),Kt(n,"#ffdf91",[[y*.52-.07,-.27],[y*.52+.07,-.27],[y*.54,.14+x]])}const p=f?.2:r.wheelStyle==="monster"||e?.wheels==="chunky"?.4:.3;for(const y of[-1,1]){Vt(n,y*.61+v,-.53,p*.68,p*.9,"#323443"),Vt(n,y*.84,-.27,p,p*.9,On),Vt(n,y*.88,-.28,p*.8,p*.74,f?"#82f9e3":"#3f4052"),Vt(n,y*.9,-.26,p*.62,p*.47,e?.wheels==="ring"?c:"#252c39");for(let x=0;x<3;x++){const A=-.38+x*.092;Tn(n,[[y*.84-p*.48,A],[y*.84-.035,A+.025],[y*.84+p*.51,A-.001]],"#535666",.024)}}if(Kt(n,"#263a46",[[-.8,-.26],[-.64+v,-.75],[.56+v,-.79],[.84,-.29],[.63,-.09],[-.59,-.09]]),Kt(n,l,[[-.83,-.32],[-.62+v,-.69*u],[.56+v,-.73*u],[.83,-.34],[.62,-.19],[-.6,-.17]]),Kt(n,c,[[-.81,-.31],[-.64,-.39],[-.33,-.34],[-.38,-.26]]),Kt(n,c,[[.34,-.33],[.67,-.42],[.82,-.34],[.44,-.26]]),m("decal"))for(const y of[-1,1])Kt(n,En,[[y*.36,-.4],[y*.4,-.67],[y*.48,-.69],[y*.44,-.39]]);const M=v*.8,b=-1.14;if(Vt(n,M,b+.4,.38,.3,d),["pointed","horns","long","spikes","crest"].includes(o.ears))for(const y of[-1,1]){const x=o.ears==="long"?.75:.55;Kt(n,o.fur||d,[[M+y*.17,b-.11],[M+y*.4,b-x],[M+y*.43,b-.03]]),Kt(n,"#f2bb8c",[[M+y*.25,b-.12],[M+y*.38,b-x+.12],[M+y*.38,b-.07]])}else o.ears==="antenna"&&(Tn(n,[[M,b-.19],[M+.11,b-.51]],On,.06),Vt(n,M+.12,b-.53,.07,.07,c));Vt(n,M,b,.43,.36,d),Kt(n,o.accent,[[M-.09,b-.34],[M+.06,b-.35],[M+.12,b+.25],[M-.05,b+.24]]);for(const y of[-1,1])Vt(n,M+y*.374,b+.025,.075,.095,"#304750"),Vt(n,M+y*.386,b+.025,.043,.055,o.accent);if(i){Vt(n,M,b+.1,.39,.23,o.fur||"#bd885e"),Vt(n,M,b+.2,.23,.12,En),Vt(n,M,b+.13,.09,.052,On),Vt(n,M,b-.02,.41,.138,On);for(const y of[-1,1])Vt(n,M+y*.18,b-.018,.145,.093,o.visor==="amber"?"#e7a759":"#84c9c6")}else Tn(n,[[M-.4,b+.075],[M,b+.15],[M+.41,b+.07]],"#214652",.07),Vt(n,M-.15,b-.2,.13,.055,"#e2efcd"),(o.shape==="fox"||o.shape==="hare")&&Vt(n,M,b+.35,.13,.1,o.fur);const _=m("spoiler")?.18:0;if(i){Kt(n,c,[[-.19,-.43],[.08,-.45],[.18,-.21],[-.13,-.2]]);for(const y of[-1,1])Vt(n,y*.48,-.35,.13,.045,En)}else{for(const y of[-1,1])Tn(n,[[y*.46,-.28],[y*.53,-.53-_]],On,.085);Kt(n,l,[[-.84,-.55-_],[-.74,-.63-_],[.76,-.63-_],[.86,-.55-_],[.7,-.49-_],[-.73,-.49-_]]),Tn(n,[[-.76,-.5-_],[.72,-.49-_]],"#eff8d8",.035),n.fillStyle="#233541",n.fillRect(-.38,-.31,.76,.17);for(let y=0;y<6;y++)n.fillStyle=y%2?"#76918b":"#465867",n.fillRect(-.29+y*.105,-.29,.048,.105);for(const y of[-1,1])Vt(n,y*.47,-.15,.082,.051,"#647583"),Vt(n,y*.47,-.15,.059,.032,On);for(const y of[-1,1])Vt(n,y*.5,-.23,.087,.052,t.braking?"#ff686d":"#d86e70");if(m("engine")&&Vt(n,.02,-.41,.22,.09,e.engine==="ion"?"#9dd2df":"#72828e"),m("exhaust"))for(const y of[-1,1])Vt(n,y*.39,-.18,.065,.04,On)}t.shield>0&&(n.strokeStyle="#a7f1ff",n.lineWidth=.045,n.beginPath(),n.ellipse(0,-.67,1.18,1.06,0,0,ls),n.stroke()),n.restore()}function uv(n,t,e,i){if(t==="palm"){Kt(n,"#8c6766",[[-.1,0],[.24,0],[.42,-2.8],[.18,-2.86]]);for(let s=0;s<6;s++){const a=s<3?-1:1,r=s%3;Kt(n,["#448c82","#3c7477","#31716e"][r],[[.3,-2.74],[.3+a*(.75+r*.22),-3.6+r*.28],[.3+a*(1.38+r*.18),-3.05+r*.31],[.3+a*.63,-3.01+r*.15]])}}else if(t==="fir"||t==="tree")if(n.fillStyle="#655b55",n.fillRect(-.12,-1.5,.24,1.5),t==="fir")for(let s=0;s<3;s++)Kt(n,s%2?"#648e86":"#517e77",[[-1.05+s*.16,-.65-s*.65],[0,-2.7-s*.47],[1.05-s*.16,-.65-s*.65]]);else for(let s=0;s<4;s++)Vt(n,Math.cos(s*2)*.5,-2-s*.17,.86,1,s%2?"#6ea486":"#558a78");else if(t==="tower"||t==="pillar"){Kt(n,"#393d51",[[-.7,0],[-.7,-3.8],[.55,-3.8],[.72,-3.55],[.72,0]]),Kt(n,e,[[-.7,-3.75],[-.63,-3.9],[.55,-3.9],[.65,-3.75]]);for(let s=0;s<4;s++)n.fillStyle=e,n.fillRect(-.5,-3.35+s*.73,.24,.11),n.fillRect(.04,-3.35+s*.73,.3,.11)}else if(t==="crystal"||t==="rock")Kt(n,t==="rock"?"#765b63":e,[[-.8,0],[-.61,-1.3],[.12,-2.6],[.7,-1],[.6,0]]),Kt(n,t==="rock"?"#514859":"#7292b1",[[.12,-2.6],[.7,-1],[.6,0],[.21,-.12]]);else if(t==="flag")n.fillStyle="#3f4f5b",n.fillRect(-.07,-2.75,.14,2.75),Kt(n,e,[[0,-2.75],[1.2,-2.52],[.87,-2.13],[0,-2.29]]);else if(t==="cactus")Tn(n,[[0,0],[0,-2.8]],"#659278",.48),Tn(n,[[.1,-1.1],[.63,-1.35],[.63,-1.91]],"#659278",.3),Tn(n,[[-.07,-1.6],[-.48,-1.74],[-.48,-2.2]],"#508672",.28);else if(t==="box"||t==="decoy"){const s=Math.sin(i*3)*.09;n.translate(0,s-.92);const a=.16*Math.sin(i*2);Kt(n,"#3f8daa",[[0,-.85],[-.62,-.48],[-.64,.27],[-.02,.66],[.65,.28],[.65,-.49]]),Kt(n,t==="decoy"?"#de92b5":"#8df5d4",[[0,-.85],[-.62,-.48],[a,-.07],[.65,-.49]]),Kt(n,"#6192c8",[[a,-.07],[.65,-.49],[.65,.28],[-.02,.66]]),n.fillStyle=En,n.font="bold .78px sans-serif",n.textAlign="center",n.fillText("?",-.26,.24)}else if(t==="coin"||t==="token"){n.translate(0,-.85+Math.sin(i*3)*.08);const s=.28+.14*Math.abs(Math.cos(i*2));Vt(n,.06,0,s,.48,"#b87548"),Vt(n,0,-.03,s,.47,t==="coin"?"#ffd87e":"#b4f4df"),Tn(n,[[-s*.3,.15],[s*.1,-.19],[s*.39,-.04]],"#ad7950",.07)}else t==="ramp"||t==="pad"?(Kt(n,t==="pad"?"#5bd4bd":"#cda078",[[-1,0],[-.65,-.35],[.66,-.35],[1,0]]),Kt(n,En,[[-.48,-.08],[0,-.31],[.47,-.08],[0,-.19]])):t==="water"||t==="ice"?(Vt(n,0,-.05,1.05,.2,"#94d7e0"),Vt(n,-.16,-.08,.61,.08,"#d5f2e4")):["lava","rocket","disc","mine","trail","bubble"].includes(t)?(Vt(n,0,-.6,.48,.5,e),Vt(n,-.12,-.77,.17,.19,En)):(Kt(n,"#374653",[[-.8,0],[-.57,-.91],[.59,-.91],[.83,0]]),Kt(n,"#efa46e",[[-.7,-.2],[-.54,-.49],[.64,-.49],[.73,-.2]]))}const fv={coast:"palm",city:"tower",volcano:"rock",crystal:"crystal",garden:"tree",desert:"cactus",ice:"fir",cyber:"tower",carnival:"flag",forest:"tree",space:"pillar",stadium:"flag"};class Pd{constructor(t,e={}){if(this.canvas=t,this.ctx=t.getContext("2d",{alpha:!1}),!this.ctx)throw new Error("2B çizim yüzeyi açılamadı.");this.settings=e,this.clock=0,this.lastRace=null,this.geometry=null}setSettings(t){this.settings={...this.settings,...t}}resize(){const t=this.canvas.getBoundingClientRect();this.w=Math.max(2,Math.round(t.width)),this.h=Math.max(2,Math.round(t.height));const e=qo((globalThis.devicePixelRatio||1)*(Number(this.settings.resolution)||1),.5,1.6),i=Math.round(this.w*e),s=Math.round(this.h*e);(this.canvas.width!==i||this.canvas.height!==s)&&(this.canvas.width=i,this.canvas.height=s),this.ctx.setTransform(i/this.w,0,0,s/this.h,0,0)}setRace(t){this.lastRace=t,this.geometry=null,this.cam=null}cache(t){if(this.geometry?.layout===t)return this.geometry;const e=t.track,i=[],s=[],a=t.width,r=Math.ceil(t.length/4),o=(l,c)=>t.sample(l%r/r,c);for(let l=0;l<r;l++){const c=o(l,-a),d=o(l,a),h=o(l+1,-a),u=o(l+1,a);if(i.push({i:l,lo:c,hi:d,lo2:h,hi2:u,left:[o(l,-a-.68),c,h,o(l+1,-a-.68)],right:[d,o(l,a+.68),o(l+1,a+.68),u],stripe:l%5===0?[o(l,-.085),o(l,.085),o(l+1,.085),o(l+1,-.085)]:null}),l%4===0||l%7===0){const f=l%2===0?1:-1,g=l*93%71/71,v=o(l,f*(a+3.2+g*12));s.push({...v,kind:l%9===0?"flag":fv[e.theme],size:2.2+g*1.7})}}return this.geometry={layout:t,segments:i,props:s},this.geometry}dispose(){this.lastRace=null,this.geometry=null,this.cam=null}backdrop(t,e,i){const s=this.ctx,a=this.w,r=this.h,o=this.horizon,l=s.createLinearGradient(0,0,0,o);l.addColorStop(0,t.sky),l.addColorStop(1,t.horizon),s.fillStyle=l,s.fillRect(0,0,a,o+1);const c=["space","city","cyber","crystal","carnival"].includes(e);if(c){s.fillStyle="#f7e5c8";for(let v=0;v<45;v++){const m=((v*191.23-i*31)%(a+10)+a+10)%(a+10),p=v*97.31%(o*.78);s.fillRect(m,p,v%4===0?2:1,v%4===0?2:1)}}const d=a*(.52+.34*Math.sin(.87-i)),h=o*(c?.51:.74),u=Math.min(r*.09,a*.075);Vt(s,d,h,u,u,c?"#dfc6ee":"#ffe1a3");const f=[];for(let v=-20;v<a+24;v+=15){const m=v/Math.max(180,a*.33)+i*.72,p=Math.abs(Math.sin(m*3.4)+.25*Math.sin(m*9)+.17*Math.cos(m*13));f.push([v,o-r*.085*p])}Kt(s,c?"#474765":"#9f8e9b",[[0,o+1],...f,[a,o+1]]);const g=s.createLinearGradient(0,o,0,r);g.addColorStop(0,e==="coast"?t.water:t.fog),g.addColorStop(e==="coast"?.23:.42,t.ground),g.addColorStop(1,t.ground),s.fillStyle=g,s.fillRect(0,o,a,r-o)}coords(t){const e=this.cam,i=t.x-e.x,s=t.z-e.z;return{x:i*e.cos-s*e.sin,y:t.y-e.y,z:i*e.sin+s*e.cos}}px(t){return[this.w*.5+this.f*t.x/t.z,this.horizon-this.f*t.y/t.z]}polygon(t,e,i=!1){const s=t.map(r=>this.coords(r)),a=[];for(let r=0;r<s.length;r++){const o=s[r],l=s[(r+1)%s.length],c=.7;if(o.z>=c&&a.push(o),o.z>=c!=l.z>=c){const d=(c-o.z)/(l.z-o.z);a.push({x:o.x+(l.x-o.x)*d,y:o.y+(l.y-o.y)*d,z:c})}}a.length>=3&&(Kt(this.ctx,e,a.map(r=>this.px(r))),i&&(this.ctx.strokeStyle=e,this.ctx.lineWidth=.65,this.ctx.stroke()))}camera(t,e,i){const s=t.player,a=t.layout.kind==="arena";let r=s.heading,o=this.settings.camera==="close"?5.2:this.settings.camera==="wide"?8.6:6.7;!a&&!i.lookBack&&(r=t.layout.sample(s.progress).heading+(s.yaw||0)*.24),i.lookBack&&(r+=Math.PI),i.attract&&(o=10,r+=.5);const l=i.attract?4.7:o*.5,c={x:s.x-Math.sin(r)*o,y:s.y+l,z:s.z-Math.cos(r)*o,heading:r};if(!this.cam||!!i.lookBack!==this.wasBack||Math.hypot(c.x-this.cam.x,c.z-this.cam.z)>18)this.cam=c;else{const h=1-Math.exp(-Math.min(e,.12)*18);for(const f of["x","y","z"])this.cam[f]+=(c[f]-this.cam[f])*h;const u=r-this.cam.heading;this.cam.heading+=Math.atan2(Math.sin(u),Math.cos(u))*h}this.wasBack=!!i.lookBack,this.cam.cos=Math.cos(this.cam.heading),this.cam.sin=Math.sin(this.cam.heading),this.f=this.h*(this.settings.camera==="wide"?.82:.92),this.horizon=this.h*(i.attract?.43:.37)}render(t,e=1/60,i={}){if(!t?.player)return;this.lastRace!==t&&this.setRace(t),this.resize(),this.clock+=Math.min(.12,Math.max(0,e)),this.camera(t,e,i||{});const s=t.layout,a=s.kind==="arena",r=a?s.arena:s.track,o=r.palette,l=this.ctx,c=220,d=[];this.backdrop(o,r.theme,this.cam.heading);const h=(u,f,g=1)=>{const v=this.coords(u);v.z<.66||v.z>c||Math.abs(v.x)>v.z*this.w/this.f*.55+g*3||d.push({depth:v.z,type:f,obj:u,v,size:g})};if(a){const u=s.arena,f=56,g={x:0,y:0,z:0},v=(m,p,M=0)=>({x:m*Math.cos(p),z:m*Math.sin(p),y:M});this.polygon(Array.from({length:f},(m,p)=>v(u.radius,p*ls/f)),o.road);for(let m=0;m<f;m++){const p=m*ls/f,M=(m+1)*ls/f,b=u.radius,_=v(b,p),y=v(b,M);m%7===0&&this.polygon([g,_,y],"#536071");const x=v(b,(p+M)/2),A=this.coords(x);A.z>-.5&&d.push({depth:A.z,type:"wall",world:[_,y,v(b,M,1.7),v(b,p,1.7)],fill:m%2?o.curb:En})}}else{const u=this.cache(s);for(const v of u.segments){const m=this.coords(v.lo),p=this.coords(v.hi2);Math.max(m.z,p.z)<.5||Math.min(m.z,p.z)>c||Math.min(Math.abs(m.x),Math.abs(p.x))>Math.max(m.z,p.z)*this.w/this.f*.56+s.width*1.8||d.push({depth:(m.z+p.z)/2,type:"road",obj:v})}for(const v of u.props)h(v,"prop",v.size);const f=s.sample(0),g=this.coords(f);g.z>1&&g.z<c&&d.push({depth:g.z,type:"finish"})}for(const u of t.pickups||[])u.active!==!1&&h(u,"item",u.kind==="ramp"||u.kind==="pad"?Math.max(1.2,(u.width||4)*.5):1);for(const u of t.hazards||[])u.active!==!1&&h(u,"item",a?u.radius||2:Math.max(1,(u.width||3)*.45));for(const u of t.deployables||[])h(u,"item");for(const u of t.racers)u.eliminated||h(u,"racer");t.ghostPose&&h({...t.ghostPose,character:t.player.character,kart:t.player.kart},"ghost");for(const u of t.effects||[])h(u,"effect",u.radius||1);d.sort((u,f)=>f.depth-u.depth);for(const u of d)if(u.type==="road"){const f=u.obj;this.polygon([f.lo,f.hi,f.hi2,f.lo2],o.road,!0),this.polygon(f.left,f.i%2?o.curb:En),this.polygon(f.right,f.i%2?o.curb:En),f.stripe&&this.polygon(f.stripe,"#d9d5bf")}else if(u.type==="wall")this.polygon(u.world,u.fill);else if(u.type==="finish"){const f=[-1,1].map(m=>s.sample(0,m*(s.width+.5))),[g,v]=f;for(const m of f){const p=this.coords(m),M=this.coords({...m,y:m.y+4.7});p.z>.7&&Tn(l,[this.px(p),this.px(M)],On,Math.max(1,this.f*.23/p.z))}for(let m=0;m<14;m++)for(let p=0;p<2;p++){const M=(b,_)=>({x:g.x+(v.x-g.x)*b/14,y:g.y+4.3+_*.38,z:g.z+(v.z-g.z)*b/14});this.polygon([M(m,p),M(m+1,p),M(m+1,p+1),M(m,p+1)],(m+p)%2?On:En)}}else{const[f,g]=this.px(u.v),v=this.f/u.v.z*u.size;if(f<-v*3||f>this.w+v*3||g<-30||g>this.h+v*4)continue;if(l.save(),l.translate(f,g),l.scale(v,v),u.type==="racer"||u.type==="ghost"){const m=u.obj,p=m.heading-this.cam.heading;u.type==="ghost"&&(l.globalAlpha=.38),m.veil>0&&(l.globalAlpha=.4),Cd(l,m,m===t.player?t.config.build:null,Math.cos(p)<-.08,Math.sin(p),this.clock)}else u.type==="effect"?(l.globalAlpha=qo(u.obj.life/u.obj.duration,0,1),l.strokeStyle=o.accent,l.lineWidth=.08,l.beginPath(),l.arc(0,0,1.2-l.globalAlpha*.8,0,ls),l.stroke()):uv(l,u.obj.kind,o.accent,this.clock);l.restore()}}}function pv(n,t){const e=n.getContext("2d");if(!e)throw new Error("Garaj için 2B çizim yüzeyi açılamadı.");let i=2.68,s=null,a=0;const r=()=>{a=0;const u=n.getBoundingClientRect(),f=Math.max(2,Math.round(u.width)),g=Math.max(2,Math.round(u.height)),v=Math.min(globalThis.devicePixelRatio||1,1.6);n.width=Math.round(f*v),n.height=Math.round(g*v),e.setTransform(v,0,0,v,0,0);const m=e.createRadialGradient(f*.5,g*.52,8,f*.5,g*.52,f*.68);m.addColorStop(0,"#374754"),m.addColorStop(1,"#171c2b"),e.fillStyle=m,e.fillRect(0,0,f,g),e.save(),e.translate(f*.5,g*.8);const p=Math.min(f*.35,g*.4);e.scale(p,p),Vt(e,0,0,1.48,.22,"#3c4d59"),Cd(e,{kart:Yo(We,t?.kart),character:Yo(Ke,t?.character)},t,Math.cos(i)<0,Math.sin(i),0),e.restore()},o=()=>{a||(a=requestAnimationFrame(r))},l=u=>{s=u.clientX,n.setPointerCapture?.(u.pointerId)},c=u=>{s!==null&&(i+=(u.clientX-s)*.019,s=u.clientX,o())},d=()=>{s=null};for(const[u,f]of[["pointerdown",l],["pointermove",c],["pointerup",d],["pointercancel",d]])n.addEventListener(u,f);const h=typeof ResizeObserver=="function"?new ResizeObserver(o):null;return h?.observe(n),r(),{setBuild(u){t=u,o()},dispose(){cancelAnimationFrame(a),h?.disconnect();for(const[u,f]of[["pointerdown",l],["pointermove",c],["pointerup",d],["pointercancel",d]])n.removeEventListener(u,f)}}}const mv=Object.freeze(Object.defineProperty({__proto__:null,FallbackView:Pd,fallbackGarage:pv},Symbol.toStringTag,{value:"Module"})),Hs=Object.freeze({throttle:"Gaz",brake:"Fren / geri",left:"Sola dön",right:"Sağa dön",drift:"Drift / havada akrobasi",item:"Eşya kullan",lookBack:"Arkaya bak",respawn:"Piste dön",pause:"Duraklat",horn:"Korna"}),jo=Object.freeze({throttle:["KeyW","ArrowUp"],brake:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"],drift:["Space"],item:["ShiftLeft","ShiftRight"],lookBack:["KeyE"],respawn:["KeyR"],pause:["Escape"],horn:["KeyH"]}),Ko=Object.freeze({throttle:7,brake:6,left:14,right:15,drift:5,item:0,lookBack:3,respawn:2,pause:9,horn:10,steerAxis:0});function gv(n){return{ArrowLeft:"←",ArrowRight:"→",ArrowUp:"↑",ArrowDown:"↓",Space:"Boşluk",ShiftLeft:"Sol Shift",ShiftRight:"Sağ Shift",ControlLeft:"Sol Ctrl",ControlRight:"Sağ Ctrl",AltLeft:"Sol Alt",AltRight:"Sağ Alt",Escape:"Esc"}[n]||String(n||"").replace(/^(Key|Digit)/,"")}const $o=Object.keys(Hs),Zo=(n,t,e)=>Math.min(e,Math.max(t,n)),Dd=(n,t,e,i)=>Number.isFinite(n)?Zo(n,e,i):t;function Ld(){return{throttle:0,brake:0,steer:0,drift:!1,item:!1,itemHeld:!1,lookBack:!1,respawn:!1,trick:!1,horn:!1}}function vv(){try{return navigator.getGamepads?.()??[]}catch{return[]}}function Jo(n,t){const e=n?.buttons[t];return e?e.value||Number(e.pressed):0}class _v{constructor({settings:t={},playerId:e="player",keyboard:i=!0,gamepadIndex:s="auto",onPause:a=()=>{},onBlur:r=()=>{}}={}){this.playerId=e,this.gamepadIndex=s,this.onPause=a,this.onBlur=r,this.active=!1,this.keysDown=new Set,this.touches=new Map,this.pending=new Set,this.padDown=new Set,this.listeners=new AbortController,this.touchListeners=null,this.setSettings(t);const o={signal:this.listeners.signal};i&&(window.addEventListener("keydown",l=>this.keyDown(l),o),window.addEventListener("keyup",l=>this.keysDown.delete(l.code),o)),window.addEventListener("blur",()=>this.loseFocus(),o),document.addEventListener("visibilitychange",()=>{document.hidden&&this.loseFocus()},o)}setSettings(t={}){this.settings=t,this.bindings={},this.buttons={...Ko,...t.gamepad},this.keyActions=new Map;const e=[];for(const i of $o){const s=t.bindings?.[i],a=!s||s===jo[i][0],r=a?jo[i]:[].concat(s);this.bindings[i]=r;for(const o of r)a?this.keyActions.set(o,i):e.push([o,i])}for(const[i,s]of e)this.keyActions.set(i,s)}setActive(t){if(this.active===!!t)return;this.active=!!t,this.clear();const e=this.pad();for(const i of $o)Jo(e,this.buttons[i])>.5&&this.padDown.add(i)}clear(){this.keysDown.clear(),this.pending.clear(),this.padDown.clear();for(const{button:t}of this.touches.values())t.classList.remove("pressed");this.touches.clear()}loseFocus(){this.clear(),this.active&&this.onBlur()}pad(){if(this.gamepadIndex===null||this.gamepadIndex===!1)return null;const t=vv();if(this.gamepadIndex!=="auto")return t[this.gamepadIndex]||null;for(let e=0;e<t.length;e++)if(t[e]?.connected!==!1&&t[e])return t[e];return null}press(t){t==="pause"?this.onPause():this.pending.add(t)}keyDown(t){if(!this.active||t.metaKey||t.ctrlKey&&!t.code.startsWith("Control")||t.target?.closest?.('input,textarea,select,[contenteditable="true"]'))return;const e=this.keyActions.get(t.code);if(!e||(t.preventDefault(),t.repeat||this.keysDown.has(t.code)))return;const i=this.isHeld(e);this.keysDown.add(t.code),i||this.press(e)}bindTouch(t){this.touchListeners?.abort(),this.clear(),this.touchListeners=new AbortController;const e={signal:this.touchListeners.signal};t.addEventListener("pointerdown",s=>{const a=s.target.closest?.("[data-drive]"),r=a?.dataset.drive;if(!this.active||!a||!Object.hasOwn(Hs,r)||s.pointerType==="mouse"&&s.button!==0)return;s.preventDefault();const o=this.isHeld(r);this.touches.set(s.pointerId,{action:r,button:a}),a.classList.add("pressed");try{a.setPointerCapture(s.pointerId)}catch{}o||this.press(r)},e);const i=s=>{const a=this.touches.get(s.pointerId);if(a){this.touches.delete(s.pointerId);for(const r of this.touches.values())if(r.button===a.button)return;a.button.classList.remove("pressed")}};window.addEventListener("pointerup",i,e),window.addEventListener("pointercancel",i,e),t.addEventListener("lostpointercapture",i,e)}isHeld(t){for(const e of this.keysDown)if(this.keyActions.get(e)===t)return!0;for(const e of this.touches.values())if(e.action===t)return!0;return this.padDown.has(t)}read(){if(!this.active)return Ld();const t=this.pad();for(const d of $o){const h=Jo(t,this.buttons[d])>.5;if(h&&!this.padDown.has(d)){if(this.padDown.add(d),this.press(d),!this.active)return Ld()}else h||this.padDown.delete(d)}const e=d=>{for(const h of this.keysDown)if(this.keyActions.get(h)===d)return 1;for(const h of this.touches.values())if(h.action===d)return 1;return Jo(t,this.buttons[d])},i=Dd(this.settings.deadzone,.15,0,.9),s=t?.axes[this.buttons.steerAxis]||0,a=Math.sign(s)*Math.max(0,Math.abs(s)-i)/(1-i),r=e("right")-e("left"),o=Dd(this.settings.steeringSensitivity,1,.35,1.7),l=e("brake"),c={throttle:Math.max(e("throttle"),this.settings.autoAccelerate&&l<.05?1:0),brake:l,steer:Zo((r||a)*o,-1,1),drift:this.isHeld("drift"),item:this.pending.has("item"),itemHeld:this.isHeld("item"),lookBack:this.isHeld("lookBack"),respawn:this.pending.has("respawn"),trick:this.pending.has("drift"),horn:this.pending.has("horn")};return this.pending.clear(),c}vibrate(t=.4,e=140){if(!this.active||this.settings.vibration===!1)return;const i=this.pad(),s=i?.vibrationActuator??i?.hapticActuators?.[0];if(!s)return;const a=Zo(t,0,1);try{(typeof s.playEffect=="function"?s.playEffect("dual-rumble",{duration:e,strongMagnitude:a,weakMagnitude:a*.55}):s.pulse?.(a,e))?.catch?.(()=>{})}catch{}}dispose(){this.setActive(!1),this.listeners.abort(),this.touchListeners?.abort()}}const Vs={graphics:"high",resolution:1,shadows:"medium",particles:"high",antialias:!0,postProcessing:!0,fps:60,vsync:!0,master:.75,music:.45,effects:.8,mute:!1,camera:"standard",cameraSensitivity:1,steeringSensitivity:1,vibration:!0,assist:!0,minimap:!0,deadzone:.15,invertCamera:!1,colorblind:!1,hudScale:1,shake:.5,reducedMotion:!1,autoAccelerate:!1,debug:!1,bindings:{throttle:"KeyW",brake:"KeyS",left:"KeyA",right:"KeyD",drift:"Space",item:"ShiftLeft",lookBack:"KeyE",respawn:"KeyR",pause:"Escape",horn:"KeyH"},gamepad:{left:14,right:15,throttle:7,brake:6,drift:5,item:0,lookBack:3,respawn:2,pause:9,horn:10,steerAxis:0}},Id={graphics:["low","medium","high","ultra"],shadows:["off","low","medium","high","ultra"],particles:["off","low","medium","high","ultra"],camera:["standard","close","wide"]},Ud={master:[0,1],music:[0,1],effects:[0,1],resolution:[.4,2],fps:[24,240],cameraSensitivity:[.25,2],steeringSensitivity:[.35,1.7],deadzone:[0,.9],shake:[0,1],hudScale:[.6,1.6]};function Oa(n={}){const t={...Vs};n=n&&typeof n=="object"?n:{};for(const[a,r]of Object.entries(Vs)){if(Id[a]&&Id[a].includes(n[a])&&(t[a]=n[a]),Ud[a]&&Number.isFinite(n[a])){const[o,l]=Ud[a];t[a]=Math.min(l,Math.max(o,n[a]))}typeof r=="boolean"&&typeof n[a]=="boolean"&&(t[a]=n[a])}t.bindings={...Vs.bindings};const e=n.bindings||n.keys||{},i=a=>typeof a=="string"&&/^[A-Za-z0-9]{1,30}$/.test(a);for(const a of Object.keys(t.bindings)){const r=e[a];if(i(r))t.bindings[a]=r;else if(Array.isArray(r)){const o=[...new Set(r.filter(i))].slice(0,5);o.length&&(t.bindings[a]=o)}}t.gamepad={...Vs.gamepad};const s=n.gamepad||n.buttons||{};for(const a of Object.keys(t.gamepad))Number.isInteger(s[a])&&s[a]>=0&&s[a]<32&&(t.gamepad[a]=s[a]);return t}const Ba=[["first-win","Damalı Bayrak","İlk yarışını kazan.",100,n=>n.wins>=1],["clean-lap","Kusursuz Tur","Çarpışmadan bir tur tamamla.",60,n=>n.cleanLaps>=1],["drift-master","Viraj Ustası","Toplam 1.000 metre drift yap.",140,n=>n.driftDistance>=1e3],["items","Cephanelik","Yarışlarda 14 eşya kullan.",85,n=>n.itemsUsed>=14],["comeback","Geri Dönüş","En az altı pilotlu bir yarışı son sıradan başlayıp kazan.",140,n=>n.comebacks>=1],["shortcut","Gizli Geçit","Bir kestirme keşfet.",60,n=>n.shortcuts>=1],["cup","Kupa Şampiyonu","Bir Grand Prix kupası kazan.",180,n=>n.cupWins>=1],["time-gold","Altın Kronometre","Zamana karşı altın madalya al.",150,n=>n.goldMedals>=1],["battle","Arena Ustası","Bir arena mücadelesinde en yüksek skoru al.",120,n=>n.battleWins>=1],["tracks","Dünya Turu","On iki pistin her birinde yarış bitir.",240,n=>n.completedTracks.length>=12],["collector","Hazine Avcısı","Pistte bir gizli jeton bul.",75,n=>n.tokens>=1],["trick","Hava Gösterisi","Sıçrayışta bir hareket tamamla.",60,n=>n.tricks>=1]].map(([n,t,e,i,s])=>({id:n,name:t,description:e,reward:i,check:s})),kd=[{id:"coins",name:"Pistte 12 kredi topla",goal:12,reward:70},{id:"races",name:"İki yarışı bitir",goal:2,reward:85},{id:"hits",name:"Üç isabet kaydet",goal:3,reward:100},{id:"driftDistance",name:"180 metre drift yap",goal:180,reward:90},{id:"boosts",name:"Dört turbo kullan",goal:4,reward:80},{id:"itemsUsed",name:"Beş eşya kullan",goal:5,reward:80},{id:"podiums",name:"Podyuma çık",goal:1,reward:100},{id:"tricks",name:"İki hava hareketi yap",goal:2,reward:95}];function Qo(n,t=new Date){const e=[t.getFullYear(),String(t.getMonth()+1).padStart(2,"0"),String(t.getDate()).padStart(2,"0")].join("-"),i=Math.floor(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5);return{date:e,missions:[0,1,2].map(s=>{const a=kd[(i*3+s*3)%kd.length],r=n?.date===e&&Array.isArray(n.missions)?n.missions.find(l=>l?.id===a.id):null,o=Math.min(a.goal,Math.max(0,Number(r?.progress)||0));return{...a,progress:o,claimed:o>=a.goal&&r?.claimed===!0}})}}function Nd(n,t={}){let e=0;const i=[];for(const a of Ba)!n.achievements.includes(a.id)&&a.check(n.stats)&&(n.achievements.push(a.id),i.push(a.name),e+=a.reward);n.daily=Qo(n.daily);const s=[];for(const a of n.daily.missions)a.progress=Math.min(a.goal,a.progress+(t[a.id]||0)),!a.claimed&&a.progress>=a.goal&&(a.claimed=!0,s.push(a.name),e+=a.reward);return{bonus:e,achievements:i,missions:s}}const tl="turboverse-grand-prix",cs="profiles",Fd="player",za=tl+".backup",Od=tl+".settings";function el(){try{return globalThis.localStorage}catch{return null}}function Bd(n){try{return JSON.parse(el()?.getItem(n)||"null")}catch{return null}}function Ga(n,t){try{const e=el();return e?(e.setItem(n,JSON.stringify(t)),!0):!1}catch{return!1}}async function xv(){if(!globalThis.indexedDB)return null;try{return await new Promise((n,t)=>{const e=indexedDB.open(tl,1);e.onupgradeneeded=()=>{e.result.objectStoreNames.contains(cs)||e.result.createObjectStore(cs)},e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error),e.onblocked=()=>n(null)})}catch{return null}}class yv{constructor(){this.db=null,this.mode="memory",this.pending=Promise.resolve()}async read(){this.db=await xv(),this.db&&(this.db.onversionchange=()=>{this.db?.close(),this.db=null});let t=null;if(this.db)try{t=await new Promise((s,a)=>{const r=this.db.transaction(cs).objectStore(cs).get(Fd);r.onsuccess=()=>s(r.result),r.onerror=()=>a(r.error)}),this.mode="indexeddb"}catch{this.db.close(),this.db=null}const e=Bd(za);return!this.db&&el()&&(this.mode="localStorage"),{candidates:[t,e].filter(Boolean).sort((s,a)=>(a.savedAt||0)-(s.savedAt||0)),settings:Bd(Od)}}write(t){Ga(Od,t.settings);const e={...t,ghosts:{}},i=Ga(za,this.db?e:t)||Ga(za,e);return this.pending=this.pending.catch(()=>{}).then(async()=>{if(this.db)try{return await new Promise((a,r)=>{const o=this.db.transaction(cs,"readwrite");o.oncomplete=a,o.onabort=()=>r(o.error),o.onerror=()=>r(o.error),o.objectStore(cs).put(t,Fd)}),this.mode="indexeddb",!0}catch{}const s=this.db&&Ga(za,t)||i;return this.mode=s?"localStorage":"memory",s}),this.pending}}const Mv=2,zd=()=>({characters:Ke,karts:We,...Wn}),nl=n=>({paints:"paint",decals:"decal",trails:"trail",horns:"horn",drivers:"characters"})[n]||n,bv=(n,t)=>zd()[nl(n)]?.find(e=>e.id===t),Se=(n,t=1e9)=>Math.floor(qe(n,t)),qe=(n,t=1e9)=>Number.isFinite(n)?Math.min(t,Math.max(0,n)):0,mn=(n,t=48)=>typeof n=="string"?n.replace(/[<>&"'\u0000-\u001f]/g,"").trim().slice(0,t):"",Gd=n=>[...new Set(n)];function Hd(n={}){const t={};for(const[e,i]of Object.entries(zd())){const s=n?.[e]||(e==="characters"?n?.drivers:[]);t[e]=i.filter((a,r)=>!r||!a.price||Array.isArray(s)&&s.includes(a.id)).map(a=>a.id)}return t}function Ws(n,t){const e=n&&typeof n=="object"?n:{},i={};for(const[s,a]of Object.entries({character:Ke,kart:We,...Wn})){const r=s==="character"?"characters":s==="kart"?"karts":s,o=e[s]||(s==="decal"?e.decals:null);i[s]=t[r]?.includes(o)?o:a[0].id}return i}const Sv=["races","wins","podiums","coins","driftDistance","hits","itemsUsed","playTime","bestSpeed","shortcuts","crashes","cleanLaps","comebacks","cupWins","goldMedals","battleWins","tokens","tricks","challenges","cups","battles","timeTrials","boosts"];function Vd(n={}){const t=Object.fromEntries(Sv.map(e=>[e,qe(n?.[e])]));return t.completedTracks=Pe.filter(e=>n?.completedTracks?.includes?.(e.id)).map(e=>e.id),t}function Wd(n){if(!n||!Array.isArray(n.samples)||n.samples.length<2||n.samples.length>2e4)return null;let t=-1;const e=[];for(const i of n.samples){if(!Array.isArray(i)||i.length!==5||!i.every(Number.isFinite)||i[0]<0||i[0]>86400||i[0]<t||i.some(s=>Math.abs(s)>1e6))return null;t=i[0],e.push(i.map(s=>Math.round(s*1e3)/1e3))}return{samples:e,trackId:mn(n.trackId),reverse:n.reverse===!0,mirror:n.mirror===!0,time:qe(n.time)||t}}function Ha(n){return{bestLap:qe(n?.bestLap)||null,bestTime:qe(n?.bestTime)||null,timeTrial:qe(n?.timeTrial)||null,medal:["gold","silver","bronze"].includes(n?.medal)?n.medal:null}}function Xd(n=[]){return Array.isArray(n)?n.slice(0,12).filter(t=>t&&typeof t=="object").map((t,e)=>({id:mn(String(t.id??t.racerId??e)),name:mn(t.name||t.driverName||t.id)||"Pilot "+(e+1),points:Se(t.points,1e3),isPlayer:t.isPlayer===!0||t.player===!0})).sort((t,e)=>e.points-t.points):[]}function Ev(n={}){const t=[];for(const[e,i]of Object.entries(n||{}).slice(0,60))!Va(e)||!i||typeof i!="object"||t.push([e,{points:Se(i.points),position:Se(i.position,12),completed:Se(i.completed),trophy:["platinum","gold","silver","bronze"].includes(i.trophy)?i.trophy:null,standings:Xd(i.standings)}]);return Object.fromEntries(t)}const Va=n=>typeof n=="string"&&/^[a-zA-Z0-9:_-]{1,140}$/.test(n)&&!["__proto__","prototype","constructor"].includes(n);function il(n,t,e){return!n||typeof n!="object"?{}:Object.fromEntries(Object.entries(n).filter(([i])=>Va(i)).slice(-e).map(([i,s])=>[i,t(s)]).filter(([,i])=>i))}function sl(){const n=Hd();return{version:Mv,savedAt:0,player:{name:"Pilot",id:"local-player"},currency:0,settings:Oa(),unlocked:n,garage:Ws({},n),builds:[],records:{},runs:{},ghosts:{},achievements:[],stats:Vd(),daily:Qo(),history:[],cups:{},challenges:[],receipts:[]}}function qd(n){if(n?.format==="turboverse-grand-prix"&&(n=n.data),!n||Array.isArray(n)||typeof n!="object"||![1,2].includes(n.version)||!(n.garage||n.unlocked||n.stats||n.settings))throw new Error("Geçerli bir Turboverse kayıt dosyası seç.");const t=Hd(n.unlocked),e=il(n.records,Ha,64),i=Array.isArray(n.history)?n.history.slice(-100).filter(Boolean).map(s=>({id:mn(s.id,100),trackId:mn(s.trackId),mode:mn(s.mode),position:Se(s.position,12),time:qe(s.time),date:qe(s.date,1e14),reward:qe(s.reward)})):[];return{...sl(),savedAt:qe(n.savedAt,1e14),player:{name:mn(n.player?.name)||"Pilot",id:"local-player"},currency:Se(n.currency),unlocked:t,garage:Ws(n.garage,t),settings:Oa(n.settings),records:e,runs:il(n.runs,Ha,1024),ghosts:il(n.ghosts,Wd,64),history:i,cups:Ev(n.cups),daily:Qo(n.daily),stats:Vd(n.stats),achievements:Ba.filter(s=>n.achievements?.includes?.(s.id)).map(s=>s.id),builds:(Array.isArray(n.builds)?n.builds:[]).slice(0,24).filter(s=>mn(s?.name)).map(s=>({name:mn(s.name),build:Ws(s.build,t)})),challenges:Gd((Array.isArray(n.challenges)?n.challenges:[]).filter(Va)).slice(0,256),receipts:Gd((Array.isArray(n.receipts)?n.receipts:[]).filter(Va)).slice(-200)}}const Tv=n=>typeof structuredClone=="function"?structuredClone(n):JSON.parse(JSON.stringify(n)),Wa=n=>typeof n=="string"?n:n?.id,al=(n,t)=>[n,t.modifier==="short"?1:t.modifier==="long"?5:t.laps||3,Number(t.speedClass)||100,t.reverse?"r":"f",t.mirror?"m":"n",t.modifier||"standard"].join(":"),Xa=(n,t)=>t>0&&(!n||t<n),ds={bronze:1,silver:2,gold:3};function wv(n,t,e){if(!n||!t?.length)return null;const i=t.length/(Math.max(75,Number(e)||150)*.04+30);return n<=i*1.32?"gold":n<=i*1.63?"silver":n<=i*2.05?"bronze":null}function Yd(n,t,e,i){Xa(n.bestLap,e)&&(n.bestLap=e),Xa(n.bestTime,t)&&(n.bestTime=t),i&&Xa(n.timeTrial,t)&&(n.timeTrial=t)}function Av(n,t){for(const[e,i]of Object.entries(t))typeof n[e]=="number"&&(n[e]+=i)}class Rv{constructor(t=new yv){this.store=t,this.data=sl(),this.listeners=new Set,this.processed=new WeakMap,this.ready=this.load()}async load(){const{candidates:t,settings:e}=await this.store.read();let i=!1;for(const s of t)try{this.data=qd(s),i=!0;break}catch{}return!i&&e&&(this.data.settings=Oa(e)),this.notify(),this.data}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}notify(){for(const t of this.listeners)t(this.data)}save(){return this.data.savedAt=Math.max(Date.now(),this.data.savedAt+1),this.notify(),this.store.write(Tv(this.data))}updateSettings(t){const e=this.data.settings;return this.data.settings=Oa({...e,...t,bindings:{...e.bindings,...t.bindings},gamepad:{...e.gamepad,...t.gamepad}}),this.save(),this.data.settings}setBuild(t){return this.data.garage=Ws({...this.data.garage,...t},this.data.unlocked),this.save(),this.data.garage}resetBuild(){return this.data.garage=Ws({},this.data.unlocked),this.save(),this.data.garage}saveBuild(t){if(t=mn(t),!t)return!1;const e=this.data.builds.find(i=>i.name===t);if(e)e.build={...this.data.garage};else{if(this.data.builds.length>=24)return!1;this.data.builds.push({name:t,build:{...this.data.garage}})}return this.save(),!0}loadBuild(t){const e=this.data.builds.find(i=>i.name===t);return e?(this.setBuild(e.build),!0):!1}isUnlocked(t,e){return this.data.unlocked[nl(t)]?.includes(e)===!0}unlock(t,e){t=nl(t);const i=bv(t,e);if(!i)return!1;if(this.isUnlocked(t,e))return!0;const s=Se(i.price);return this.data.currency<s?!1:(this.data.currency-=s,this.data.unlocked[t].push(e),this.save(),!0)}getGhost(t,e={}){return this.data.ghosts[al(Wa(t),e)]||null}getRecord(t,e={}){return this.data.runs[al(Wa(t),e)]||null}recordRace(t,e={}){var C,L;if(!t||!t.position)return null;if(this.processed.has(t))return this.processed.get(t);const i=this.data,s=mn(t.raceId,100);if(s&&i.receipts.includes(s))return null;const a=t.mode||e.mode||"quick",r=t.trackId||Wa(e.track)||"coast",o=a==="battle",l=a==="time",c=!l&&a!=="practice",d=qe(t.time),h=Array.isArray(t.lapTimes)?t.lapTimes.filter(N=>Number.isFinite(N)&&N>0):[],u=qe(t.bestLap)||(h.length?Math.min(...h):0),f=Se(t.position,12),g=a!=="practice",v=Se(t.racers||e.racers,12),m=c&&v>1&&f===1&&!t.eliminated,p={races:g?1:0,playTime:d,wins:Number(m),podiums:Number(c&&v>1&&f<=3&&!t.eliminated),coins:Se(t.coins),driftDistance:qe(t.driftDistance),hits:Se(t.hits),itemsUsed:Se(t.itemsUsed),shortcuts:Se(t.shortcuts),crashes:Se(t.collisions??t.crashes),cleanLaps:Se(t.cleanLaps),tokens:Se(t.tokens),tricks:Se(t.tricks),boosts:Se(t.boosts),comebacks:Number(m&&v>=6&&(t.worstPosition??t.startPosition??t.openingPosition)===v),battleWins:Number(o&&m),battles:Number(o),timeTrials:Number(l),challenges:+(a==="challenge"&&t.challengeSuccess===!0)};Av(i.stats,p),i.stats.bestSpeed=Math.max(i.stats.bestSpeed,qe(t.bestSpeed??t.maxSpeed));const M=!o&&!t.eliminated&&t.finished!==!1&&h.length>0;g&&M&&!i.stats.completedTracks.includes(r)&&i.stats.completedTracks.push(r);let b=!1,_=null,y=0;if(g&&M){const N=al(r,{...t,...e}),B=(C=i.records)[r]||(C[r]=Ha()),z=(L=i.runs)[N]||(L[N]=Ha());if(b=Xa(l?z.timeTrial:z.bestLap,l?d:u),l){const G=Pe.find(j=>j.id===r);if(_="medal"in t?t.medal:wv(u,G,e.speedClass),ds[_]>(ds[z.medal]||0)&&(y=([0,30,60,100][ds[_]]||0)-([0,30,60,100][ds[z.medal]||0]||0),_==="gold"&&i.stats.goldMedals++,z.medal=_),ds[_]>(ds[B.medal]||0)&&(B.medal=_),b){const j=Wd(t.ghost);if(j){delete i.ghosts[N],i.ghosts[N]={...j,trackId:r,time:d,reverse:!!(e.reverse??t.reverse??j.reverse),mirror:!!(e.mirror??t.mirror??j.mirror)};const W=Object.keys(i.ghosts).reverse();let it=0;W.forEach((rt,yt)=>{it+=i.ghosts[rt].samples.length,(yt>=64||it>1e5)&&delete i.ghosts[rt]})}}}Yd(z,d,u,l),Yd(B,d,u,l)}let x=0;if(a==="challenge"&&t.challengeSuccess){const N=Wa(e.challenge)||t.challengeId,B=xs.find(z=>z.id===N);B&&!i.challenges.includes(N)&&(x=Se(B.reward)||80,i.challenges.push(N))}const A=g?25+(c?Math.max(0,12-f)*4:10)+p.coins+p.tokens*15:0,P=g?Nd(i,p):{achievements:[],missions:[],bonus:0},E=A+P.bonus+y+x;i.currency+=E,i.history.push({id:s,mode:a,trackId:o&&t.arenaId||r,position:f,time:d,date:Date.now(),reward:E}),i.history.length>100&&i.history.shift(),s&&(i.receipts.push(s),i.receipts.length>200&&i.receipts.shift());const T={...P,reward:E,raceReward:A,newRecord:b,medal:_,challengeReward:x,medalReward:y};return this.processed.set(t,T),this.save(),T}recordCup(t,e,i){const s=Xd(e),a=s.findIndex(f=>f.isPlayer||i!=null&&f.id===String(i));if(!t||a===-1)return null;const r=a+1,o=s[a].points,l=r===1?o>=60?"platinum":"gold":r===2?"silver":r===3?"bronze":null,c=[0,200,150,110][r]||65,d=this.data.cups[t],h={position:r,points:o,trophy:l,standings:s,completed:(d?.completed||0)+1};!d||r<d.position||r===d.position&&o>=d.points?this.data.cups[t]=h:d.completed++,this.data.stats.cups++,r===1&&this.data.stats.cupWins++;const u=Nd(this.data);return this.data.currency+=c+u.bonus,this.save(),{...h,...u,reward:c+u.bonus}}exportSave(){return JSON.stringify({format:"turboverse-grand-prix",data:this.data})}async importSave(t){if(typeof t!="string"||t.length>12e6)throw new Error("Kayıt dosyası çok büyük veya okunamıyor.");let e;try{e=JSON.parse(t)}catch{throw new Error("Dosya geçerli JSON içermiyor.")}const i=qd(e);return this.data=i,this.processed=new WeakMap,this.save()}async reset(){return this.data=sl(),this.processed=new WeakMap,this.save()}}const Ce=new Rv,jd={menu:[50,108,[0,7,12,10,7,3,5,7],[0,3,7,5]],coast:[53,116,[12,7,5,9,12,14,9,7],[0,5,9,7]],city:[47,132,[0,12,7,10,3,15,14,7],[0,8,3,10]],volcano:[45,145,[0,3,0,6,7,10,7,3],[0,3,1,5]],crystal:[54,104,[12,15,19,17,14,10,7,10],[0,3,8,5]],garden:[55,124,[7,11,14,12,9,7,4,2],[0,4,5,7]],desert:[48,120,[0,1,7,8,5,3,1,0],[0,1,5,7]],ice:[52,109,[12,16,14,11,9,7,11,14],[0,7,9,5]],cyber:[46,144,[0,12,10,7,0,15,7,10],[0,7,3,8]],carnival:[53,118,[3,7,0,12,10,7,6,3],[0,5,3,7]],forest:[50,106,[0,7,9,12,5,7,4,2],[0,5,4,7]],space:[49,128,[12,19,14,17,10,15,7,14],[0,3,10,5]],stadium:[55,136,[0,4,7,12,14,11,9,7],[0,5,9,7]],battle:[45,142,[0,3,6,7,0,10,7,6],[0,5,1,7]],victory:[55,122,[0,4,7,12,16,14,12,7],[0,5,7,0]],results:[52,90,[12,9,7,4,7,2,0,4],[0,5,9,7]]};function Cv(n,t){const e=typeof t=="string"?t:t?.id;return jd[n==="race"?e||"coast":n]||jd.coast}const rl=n=>440*Math.pow(2,(n-69)/12),Pv={master:.75,music:.45,effects:.8,mute:!1},hs=(n,t,e)=>Math.min(e,Math.max(t,n)),Dv={menu:[[530,650,.065,"sine"]],confirm:[[465,690,.075,"triangle"],[720,880,.11,"sine"]],countdown:[[420,420,.15,"square"]],go:[[590,1170,.32,"triangle"]],lap:[[523,784,.11,"triangle"],[784,1046,.2,"sine"]],finalLap:[[523,659,.11,"triangle"],[659,880,.11,"triangle"],[880,1046,.22,"sine"]],coin:[[900,1300,.068,"sine"],[1340,1660,.085,"sine"]],token:[[580,820,.1,"sine"],[770,1170,.1,"sine"],[1170,1630,.18,"sine"]],pickup:[[310,580,.08,"triangle"],[526,980,.11,"triangle"]],boost:[[110,360,.28,"sawtooth"],[330,660,.16,"triangle"]],jump:[[170,470,.18,"sine"]],land:[[105,43,.13,"triangle"]],drift:[[620,390,.11,"sawtooth"]],charge:[[550,880,.12,"sine"]],respawn:[[160,250,.1,"triangle"],[250,590,.22,"sine"]],hit:[[145,60,.23,"sawtooth"]],collision:[[98,37,.19,"triangle"]],shortcut:[[470,710,.12,"sine"],[710,940,.12,"sine"]],eliminated:[[330,220,.2,"triangle"],[220,140,.3,"triangle"]],finish:[[523,659,.12,"triangle"],[659,784,.12,"triangle"],[784,1046,.29,"triangle"]],defeat:[[440,392,.17,"triangle"],[392,294,.24,"sine"]],horn:[[246,249,.26,"sawtooth"]],roulette:[[460,508,.08,"square"]],trick:[[550,880,.12,"triangle"]],victory:[[523,659,.12,"triangle"],[659,784,.12,"triangle"],[784,1046,.29,"triangle"]],start:[[480,980,.31,"triangle"]]},Kd=["triangle","sine","square","sawtooth"];function ol(n){let t=17;for(const e of String(n))t=t*31+e.charCodeAt(0)>>>0;return t}class Lv{constructor(){this.settings={...Pv},this.ctx=null,this.timer=null,this.score=["menu",null],this.step=0,this.isPaused=!1,this.lastEffect=new Map,this.motor=null}async unlock(){const t=globalThis.AudioContext||globalThis.webkitAudioContext;if(!t)return!1;try{if(!this.ctx||this.ctx.state==="closed"){const e=this.ctx=new t;this.master=e.createGain(),this.musicBus=e.createGain(),this.fxBus=e.createGain();const i=e.createDynamicsCompressor();i.threshold.value=-12,i.ratio.value=5,this.master.connect(i),i.connect(e.destination),this.musicBus.connect(this.master),this.fxBus.connect(this.master);const s=e.createBuffer(1,e.sampleRate,e.sampleRate),a=s.getChannelData(0);let r=17,o=0;for(let l=0;l<a.length;l++)r=r*16807%2147483647,o=o*.18+(r/2147483647*2-1)*.82,a[l]=o;this.noise=s,this.configure(this.settings),this.next=e.currentTime+.04,this.timer=globalThis.setInterval(()=>this.schedule(),45)}return this.ctx.state==="suspended"&&await this.ctx.resume(),this.ctx.state==="running"}catch{return!1}}configure(t={}){if(this.settings={...this.settings,...t},!this.ctx)return;const e=this.ctx.currentTime,i=this.settings;this.master.gain.setTargetAtTime(i.mute?0:hs(i.master,0,1),e,.025),this.fxBus.gain.setTargetAtTime(hs(i.effects,0,1),e,.025),this.musicBus.gain.setTargetAtTime(hs(i.music,0,1)*(this.isPaused?.45:1),e,.05)}music(t="menu",e=null){const i=typeof e=="string"?e:e?.id||null;this.score[0]===t&&this.score[1]===i||(this.score=[t,i],this.step=0,this.next=(this.ctx?.currentTime||0)+.065,t!=="race"&&t!=="battle"&&this.stopEngine())}pause(t=!0){this.isPaused=!!t,this.configure(),t&&this.stopEngine()}tone(t,e,i,s,a,r="sine",o=.12,l=.006){if(!this.ctx)return;const c=this.ctx.createOscillator(),d=this.ctx.createGain();c.type=r,c.frequency.setValueAtTime(Math.max(16,i),e),c.frequency.exponentialRampToValueAtTime(Math.max(16,s),e+a),d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(Math.max(.001,o),e+Math.min(l,a*.25)),d.gain.exponentialRampToValueAtTime(1e-4,e+a),c.connect(d),d.connect(t),c.onended=()=>{c.disconnect(),d.disconnect()},c.start(e),c.stop(e+a+.008)}hiss(t,e,i,s,a){const r=this.ctx.createBufferSource(),o=this.ctx.createBiquadFilter(),l=this.ctx.createGain();r.buffer=this.noise,o.type="bandpass",o.frequency.value=s,o.Q.value=.7,r.connect(o),o.connect(l),l.connect(t),l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(a,e+.005),l.gain.exponentialRampToValueAtTime(1e-4,e+i),r.onended=()=>{r.disconnect(),o.disconnect(),l.disconnect()},r.start(e),r.stop(e+i)}schedule(){const t=this.ctx;if(!t||t.state!=="running"||!this.score[0])return;const e=t.currentTime;this.next<e&&(this.next=e+.025);const[i,s,a,r]=Cv(...this.score),o=60/s,l=this.musicBus;for(;this.next<e+.17;){const c=this.step%16,d=Math.floor(this.step/16)%4,h=this.next,u=i+r[d];if(!this.settings.mute&&this.settings.music>0&&!globalThis.document?.hidden){if(c%4===0&&this.tone(l,h,113,40,.14,"sine",.125),(c===4||c===12)&&this.hiss(l,h,.11,1400,.095),c%2===0&&this.hiss(l,h,.042,c%4===0?6600:8100,.054),[0,3,6,8,11,14].includes(c)){const f=rl(u-12+(c===14?7:0));this.tone(l,h,f,f,o*.58,"triangle",.175)}if(c%2===0&&c!==12){const f=a[(c/2+d*2)%a.length],g=rl(i+12+f);this.tone(l,h,g,g,o*.68,"triangle",c%4===0?.066:.049,.018),(c===0||c===8)&&this.tone(l,h+.14,g,g,o*.8,"sine",.032)}if(c===0)for(const f of[0,7,12]){const g=rl(u+f);this.tone(l,h,g,g,o*3.5,"sine",.028,.13)}}this.step++,this.next+=o/4}}sfx(t,e){if(!this.ctx||this.ctx.state!=="running"||this.settings.mute||this.settings.effects<=0)return;const i=this.ctx.currentTime,s=this.lastEffect.get(t);if(s!=null&&i-s<(t==="collision"?.2:.032))return;this.lastEffect.set(t,i);let a=Dv[t];if(t==="item"){const l=ol(e||"orb"),c=190+l%390,d=1.25+l%9*.12;a=[[c,c*d,.08+l%4*.025,Kd[l%4]],[c*1.5,c*d*.7,.19,Kd[(l>>>2)%4]]]}if(t==="horn"&&e&&e!=="stock"){const l=160+ol(e)%220;a=[[l,l*1.01,.35,"sawtooth"],[l*1.34,l*1.35,.15,"triangle"]]}if(t==="voice"){const l=240+ol(e||"nova")%230;a=[[l,l*1.45,.09,"triangle"],[l*1.15,l*.88,.12,"sine"]]}if(!a)return;let r=i+.004;const o=t==="charge"?1+(hs(Number(e)||1,1,3)-1)*.27:1;for(const[l,c,d,h]of a)this.tone(this.fxBus,r,l*o,c*o,d,h,h==="square"?.065:h==="sawtooth"?.095:.18),r+=d*.72;["boost","land","collision","hit","drift"].includes(t)&&this.hiss(this.fxBus,i+.004,t==="boost"?.37:.14,t==="drift"?2300:730,.18)}engine(t=0,e=0,i=0){if(!this.ctx||this.ctx.state!=="running"||this.isPaused||this.settings.mute)return;const s=this.ctx.currentTime;if(!this.motor){const l=this.ctx.createOscillator(),c=this.ctx.createOscillator(),d=this.ctx.createBiquadFilter(),h=this.ctx.createGain();h.gain.value=1e-4,l.type="sawtooth",c.type="triangle",d.type="lowpass",d.Q.value=.55,l.connect(d),c.connect(d),d.connect(h),h.connect(this.fxBus),l.start(),c.start();const u=this.ctx.createBufferSource(),f=this.ctx.createBiquadFilter(),g=this.ctx.createGain();u.buffer=this.noise,u.loop=!0,f.type="bandpass",f.frequency.value=900,f.Q.value=2.1,g.gain.value=0,u.connect(f),f.connect(g),g.connect(this.fxBus),u.start(),this.motor={osc:l,sub:c,filter:d,gain:h,skid:u,band:f,skidLevel:g}}const a=this.motor,r=hs(Math.abs(t),0,100),o=38+Math.min(50,r)*1.85+r%10*2.8+(i?24:0);a.osc.frequency.setTargetAtTime(o,s,.055),a.sub.frequency.setTargetAtTime(o*.503,s,.055),a.filter.frequency.setTargetAtTime(170+r*11+(i?210:0),s,.07),a.gain.gain.setTargetAtTime(.03+r*45e-5,s,.08),a.band.frequency.setTargetAtTime(780+r*22,s,.055),a.skidLevel.gain.setTargetAtTime(e&&r>5?.042+hs(Number(e),0,3)*.014:0,s,.05)}stopEngine(){if(!this.motor)return;const t=this.motor,e=this.ctx.currentTime;t.gain.gain.setTargetAtTime(1e-4,e,.025),t.skidLevel.gain.setTargetAtTime(1e-4,e,.025);for(const i of[t.osc,t.sub,t.skid])i.stop(e+.09);t.osc.onended=()=>{for(const i of Object.values(t))i.disconnect()},this.motor=null}event(t){if(!t)return;const e=t.type||t.kind;if(e==="countdown")return this.sfx(t.value===0||t.count===0?"go":"countdown");if(e==="finish")return this.sfx(t.position>3?"defeat":"finish");this.sfx(e,t.itemId||t.item||t.level)}async dispose(){this.stopEngine(),this.timer&&clearInterval(this.timer),this.timer=null,this.ctx&&this.ctx.state!=="closed"&&await this.ctx.close(),this.ctx=null}}const Te=new Lv,$d={flag:'<path d="M4 21V4c5-4 10 4 16 0v10c-6 4-11-4-16 0"/><path fill="currentColor" stroke="none" d="M5 4h3v3H5zm3 3h3v3H8zm3-2 3 1v3l-3-1zm3 4 3-1v3l-3 1zm3-4 3-1v3l-3 1zM5 10h3v3H5z"/>',wrench:'<path d="M14 5a6 6 0 0 0-7 7L2.8 17a2.7 2.7 0 0 0 4 3.6l5.2-5.2a6 6 0 0 0 7.2-7.7l-4 3.7-3.5-3.5 3.5-3.8Z"/>',layers:'<path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',coin:'<path fill="#ffc868" stroke="#ffbd55" d="m8 2 8 0 5 5v9l-5 5H8l-5-5V7z"/><path stroke="#9b641f" d="M13 6h-3v11h4"/>',volume:'<path d="M3 9h4l5-4v14l-5-4H3zm12-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',muted:'<path d="M3 9h4l5-4v14l-5-4H3zm12 1 6 6m0-6-6 6"/>',settings:'<path d="m10 3 4 0 1 3 3-1 2 3-2 3 2 3-2 3-3-1-1 3h-4l-1-3-3 1-2-3 2-3-2-3 2-3 3 1z"/><circle cx="12" cy="11" r="3"/>',play:'<path fill="currentColor" stroke="none" d="M6 3 21 12 6 21z"/>',gamepad:'<path d="M7 6h10c3 0 4 4 5 10 .6 4-2 5-4 3l-3-3H9l-3 3c-2 2-5 1-4-3C3 9 4 6 7 6Z"/><path d="M5 11h5m-2.5-2.5v5m8-3.5h.1m3 3h.1"/>',pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',camera:'<path d="M3 6h12v12H3zm12 4 6-3v10l-6-3"/>',left:'<path d="m14 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',keyboard:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M5 9h1m3 0h1m3 0h1m3 0h1M5 12h1m3 0h1m3 0h1m3 0h1M7 15h10"/>',cup:'<path d="M7 3h10v5c0 4-2 7-5 7s-5-3-5-7zM7 5H3v3c0 3 2 4 5 4m9-7h4v3c0 3-2 4-5 4m-4 3v4m-5 2h10"/>',bolt:'<path fill="currentColor" stroke="none" d="m13 1-10 13h7l-1 9 12-15h-8z"/>',clock:'<circle cx="12" cy="13" r="8"/><path d="M12 8v5l3 2M9 2h6m-3 0v3m6 1 2-2"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/>',road:'<path d="m8 3-5 18m13-18 5 18M12 3v4m0 4v5m0 3v3"/>',star:'<path d="m12 2 3 6 7 1-5 5 1.5 7-6.5-3-6.5 3L7 14 2 9l7-1z"/>',bars:'<path d="M3 20h18M5 17v-6h3v6m3 0V4h3v13m3 0V8h3v9"/>',helmet:'<path d="M3 14c0-7 4-11 10-11s9 4 9 10v5l-7 3-9-3zm5-3h13l-2 5H9z"/>',pause:'<path fill="currentColor" stroke="none" d="M5 4h5v16H5zm9 0h5v16h-5z"/>',reset:'<path d="M4 10a8 8 0 1 1 2 9m-3-9h6M3 10V4"/>',home:'<path d="m2 11 10-8 10 8m-17-2v12h14V9m-9 12v-7h4v7"/>'};function Ye(n){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+($d[n]||$d.flag)+"</svg>"}function Iv(n=document){n.querySelectorAll("[data-icon]").forEach(t=>{t.innerHTML=Ye(t.dataset.icon)})}const Uv=[["gp","Grand Prix","Dört pistte kupaya yarış.","cup","cup","#ffca71"],["quick","Hızlı Yarış","Pistini seç, start çizgisine geç.","quick","bolt","#86eed2"],["time","Zamana Karşı","Kendi tur rekorunu geç.","time","clock","#9dcaff"],["battle","Savaş Arenası","Güçlendirmeleri topla, puan kazan.","battle","target","#e9a7fa"],["versus","Özel Yarış","Turları, rakipleri ve kuralları belirle.","versus","flag","#9dcaff"],["challenge","Mücadele","Özel yarış görevlerini tamamla.","challenge","star","#ffca71"],["practice","Antrenman","Direksiyon ve drift çalış.","practice","road","#86eed2"],["tutorial","Sürüş Rehberi","Kontrolleri ve yarış tekniklerini öğren.","guide","gamepad","#e9a7fa"]];function kv(){let n=0;const t=()=>{document.querySelector("#page-num").textContent=String(n+1).padStart(2,"0"),document.querySelector("#mode-grid").innerHTML=Uv.slice(n*4,n*4+4).map(([e,i,s,a,r,o])=>'<button class="mode-card" data-open="'+e+'" style="--tint:'+o+'"><span class="mode-pic"><img src="./art/'+a+'.webp" alt=""><span class="mode-icon">'+Ye(r)+'</span></span><span class="mode-caption"><strong>'+i+"</strong><span>"+s+"</span></span></button>").join("")};document.querySelector("#mode-prev").onclick=document.querySelector("#mode-next").onclick=()=>{n=1-n,t()},t()}const Nv={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function St(n){return String(n??"").replace(/[&<>"']/g,t=>Nv[t])}function Bn(n){return St(n)}function ye(n,t){return n.find(e=>e.id===t)||n[0]}const se=n=>Number(n||0).toLocaleString("tr-TR");function Xs(n){return!Number.isFinite(n)||n<=0?"—":Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0")+"."+String(Math.floor(n*100)%100).padStart(2,"0")}function us(n,t="#81ecd3"){return typeof n=="number"&&Number.isFinite(n)?"#"+Math.round(n).toString(16).padStart(6,"0"):/^#[a-f0-9]{3,8}$/i.test(n||"")?n:t}const Zd={close:'<path d="m6 6 12 12m0-12L6 18"/>',back:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',race:'<path d="M5 20V4m0 1c4-4 9 4 14 0v8c-5 4-10-4-14 0"/><path d="M9 5v3m4 1v3m4-6v3"/>',coin:'<circle cx="12" cy="12" r="8"/><path d="m12 7-2 6h3l-1 4 3-7h-3z"/>',check:'<path d="m4 12 5 5 11-11"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',trophy:'<path d="M7 3h10v5c0 4-2 7-5 7s-5-3-5-7Zm0 2H3v2a4 4 0 0 0 5 4m9-6h4v2a4 4 0 0 1-5 4m-4 4v5m-4 1h8"/>',wrench:'<path d="M15 4a5 5 0 0 0-6 6l-6 6a2 2 0 1 0 4 4l6-6a5 5 0 0 0 7-6l-4 3-3-3 3-4z"/>',driver:'<path d="M5 13a7 7 0 0 1 14 0v4l-4 3H9l-4-3zm1-1h12v3l-6 2-6-2z"/>',rotate:'<path d="M19 7a8 8 0 1 0 1 7m-1-7V3m0 4h-4"/>',clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v5l3 2M9 2h6"/>',tune:'<path d="M4 6h8m4 0h4M4 12h3m4 0h9M4 18h10m4 0h2"/><circle cx="14" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="16" cy="18" r="2"/>'};function ge(n,t=20){return'<svg aria-hidden="true" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+(Zd[n]||Zd.race)+"</svg>"}const ll=new WeakMap;function Jd(n,t=!1){if(!n||typeof n.sample!="function")return"";if(!ll.has(n)){const s=Array.from({length:101},(g,v)=>n.sample(v*n.length/100)),a=s.map(g=>g.x),r=s.map(g=>g.z),o=Math.min(...a),l=Math.min(...r),c=Math.min(162/(Math.max(...a)-o||1),90/(Math.max(...r)-l||1)),d=(200-(Math.max(...a)-o)*c)/2,h=(120-(Math.max(...r)-l)*c)/2,u=s.map(g=>[(d+(g.x-o)*c).toFixed(2),(h+(g.z-l)*c).toFixed(2)]),f="M"+u.map(g=>g.join(",")).join("L")+"Z";ll.set(n,{path:f,start:u[0]})}const{path:e,start:i}=ll.get(n);return'<svg class="tv-map '+(t?"tv-map-large":"")+'" aria-hidden="true" viewBox="0 0 200 120"><path d="'+e+'" fill="none" stroke="currentColor" opacity=".15" stroke-width="12" stroke-linejoin="round"/><path d="'+e+'" fill="none" stroke="currentColor" stroke-width="3.3" stroke-linejoin="round"/><circle cx="'+i[0]+'" cy="'+i[1]+'" r="4.6" fill="#fff5dd" stroke="#151321" stroke-width="2.5"/></svg>'}function Fv(n={},t={}){return'<dl class="tv-bars">'+Object.entries({speed:"Hız",acceleration:"Hızlanma",handling:"Yol tutuş",weight:"Ağırlık",traction:"Çekiş",drift:"Drift",turbo:"Mini turbo",offroad:"Arazide sürüş"}).filter(([i])=>n[i]!=null).map(([i,s])=>{const a=Number(n[i])-Number(t[i]??n[i]);return"<div><dt>"+s+'</dt><dd><i style="--fill:'+Math.max(0,Math.min(100,n[i]*10))+'%"></i><span>'+se(n[i])+(a?"<em>"+(a>0?"+":"")+se(a)+"</em>":"")+"</span></dd></div>"}).join("")+"</dl>"}function an(n,t,e,i,s="race"){const a=e.map(r=>Array.isArray(r)?r:[r,r]);return'<label class="tv-field"><span>'+St(n)+"</span><select data-"+s+'="'+Bn(t)+'">'+a.map(([r,o])=>'<option value="'+Bn(r)+'"'+(String(r)===String(i)?" selected":"")+">"+St(o)+"</option>").join("")+"</select></label>"}function Qe(n,t,e,i="setting"){return'<label class="tv-field tv-toggle"><span>'+St(n)+'</span><input type="checkbox" data-'+i+'="'+Bn(t)+'"'+(e?" checked":"")+'><i aria-hidden="true"></i></label>'}function zn(n,t,e,i,s,a,r=""){const o=Number(a??e);return'<label class="tv-field tv-range"><span>'+St(n)+'</span><span class="tv-range-control"><input type="range" data-setting="'+Bn(t)+'" data-unit="'+Bn(r)+'" min="'+e+'" max="'+i+'" step="'+s+'" value="'+o+'"><output>'+Qd(o,r)+"</output></span></label>"}function Qd(n,t){return t==="%"?Math.round(n*100)+"%":se(n)+St(t)}function th(n){return'<div class="tv-metrics">'+n.map(([t,e])=>"<div><small>"+St(t)+"</small><b>"+St(e)+"</b></div>").join("")+"</div>"}function eh(n){return'<p class="tv-empty">'+St(n)+"</p>"}const qa={gp:["Grand Prix","Dört pistlik kupada her finiş puan kazandırır."],quick:["Hızlı Yarış","Bir pist seç, start çizgisine geç."],time:["Zamana Karşı","Tek başına yarış ve pist rekorunu geliştir."],versus:["Özel Yarış","Rakipleri, tur sayısını ve pist kurallarını seç."],battle:["Savaş Arenası","Kapalı arenada eşyalarla rakiplerine isabet ettir."],challenge:["Görevler","Yarışırken seçtiğin hedefi tamamla."],practice:["Antrenman","Pisti tanı, virajlarda drift ve mini turbo çalış."]};function nh(){return{trackId:Pe[0].id,arenaId:An[0].id,cupId:oi[0].id,challengeId:xs[0].id,difficulty:"normal",laps:3,racers:8,speedClass:100,items:!0,modifier:"standard",reverse:!1,mirror:!1}}const Ov=[["easy","Kolay"],["normal","Normal"],["hard","Zor"],["expert","Uzman"]],Bv=[["standard","Klasik"],["doubleItems","Çift eşya"],["noItems","Eşyasız"],["highSpeed","Yüksek hız"],["lowGrip","Düşük yol tutuş"],["coins","Jeton avı"],["elimination","Eleme"],["short","Tek tur"],["long","Uzun yarış"]];function zv(n,t="trackId"){return'<div class="tv-tracks">'+Pe.map((e,i)=>{const s=n.config[t]===e.id;return'<button type="button" class="tv-track-card '+(s?"is-selected":"")+'" data-select="'+t+'" data-id="'+Bn(e.id)+'" aria-pressed="'+s+'" style="--trail:'+us(e.palette?.accent)+'"><span class="tv-course-number">'+String(i+1).padStart(2,"0")+"</span>"+Jd(e)+"<strong>"+St(e.name)+"</strong></button>"}).join("")+"</div>"}function Gv(n,t){const e=n.profile.data.records[t.id];return'<article class="tv-course-detail"><div class="tv-route" style="--trail:'+us(t.palette?.accent)+'">'+Jd(t,!0)+'</div><div class="tv-course-copy"><h3>'+St(t.name)+"</h3><p>"+St(t.description)+'</p><dl class="tv-details"><div><dt>Pist uzunluğu</dt><dd>'+se(Math.round(t.length))+" m</dd></div><div><dt>Zorluk</dt><dd>"+se(t.difficulty)+" / 5</dd></div><div><dt>En iyi tur</dt><dd>"+Xs(e?.bestLap)+"</dd></div></dl></div></article>"}function cl(n,t,e,i){return'<div class="tv-options">'+n.map((s,a)=>'<button type="button" class="tv-option '+(e===s.id?"is-selected":"")+'" data-select="'+t+'" data-id="'+Bn(s.id)+'" aria-pressed="'+(e===s.id)+'"><span class="tv-option-mark">'+(e===s.id?ge("check",16):String(a+1).padStart(2,"0"))+"</span><span><strong>"+St(s.name)+"</strong><small>"+St(i(s))+"</small></span></button>").join("")+"</div>"}function Hv(n){const t=n.profile.data.garage,e=ye(Ke,t.character),i=ye(We,t.kart);return'<button class="tv-loadout" data-action="garage"><i>'+ge("driver")+"</i><span><small>Pilot ve kart</small><strong>"+St(e.name)+" · "+St(i.name)+"</strong></span>"+ge("next",17)+"</button>"}function Vv(n){const t=n.config,e=n.page,i=e==="time"||e==="practice";let s="";return i||(s+=an("Rakip seviyesi","difficulty",Ov,t.difficulty)),s+=an("Motor sınıfı","speedClass",[50,100,150,200].map(a=>[a,a+" cc"]),t.speedClass),e!=="battle"&&e!=="gp"&&e!=="time"&&(s+=an("Tur sayısı","laps",[1,2,3,4,5],t.laps)),(e==="versus"||e==="battle"||e==="quick")&&(s+=an("Yarışçı sayısı","racers",[2,3,4,5,6,7,8,9,10,11,12],t.racers)),e==="versus"&&(s+=an("Yarış kuralı","modifier",Bv,t.modifier)+Qe("Eşyalar açık","items",t.items,"race")),(e==="versus"||e==="practice")&&(s+=Qe("Ters yön","reverse",t.reverse,"race")+Qe("Ayna pist","mirror",t.mirror,"race")),'<details class="tv-disclosure" '+(n.rulesOpen?"open":"")+"><summary>"+ge("tune",17)+' Yarış ayarları</summary><div class="tv-form-grid">'+s+"</div></details>"}function Wv(n){const t=n.config,e=n.page;let i,s,a="Pist seçimi";if(e==="gp"){const o=ye(oi,t.cupId);i='<article class="tv-course-detail"><div class="tv-cup-art">'+ge("trophy",96)+'</div><div class="tv-course-copy"><h3>'+St(o.name)+"</h3><p>"+St(o.description)+'</p><ol class="tv-cup-list">'+o.tracks.map(l=>"<li>"+St(ye(Pe,l).name)+"</li>").join("")+"</ol></div></article>",s=cl(oi,"cupId",o.id,l=>l.tracks.map(c=>ye(Pe,c).name).join(" · ")),a="Kupa seçimi"}else if(e==="battle"){const o=ye(An,t.arenaId);i='<article class="tv-course-detail"><div class="tv-arena-art" aria-hidden="true"><i></i><i></i><i></i><b>◎</b></div><div class="tv-course-copy"><h3>'+St(o.name)+"</h3><p>"+St(o.description)+'</p><dl class="tv-details"><div><dt>Arena çapı</dt><dd>'+se(Math.round(o.radius*2))+" m</dd></div></dl></div></article>",s=cl(An,"arenaId",o.id,l=>l.description),a="Arena seçimi"}else{const o=ye(Pe,t.trackId);if(i=Gv(n,o),s=zv(n),e==="challenge"){const l=ye(xs,t.challengeId);s=cl(xs,"challengeId",l.id,c=>c.description)+'<h3 class="tv-subheading">Pist seçimi</h3>'+s,a="Yarış hedefi"}}const r=e!=="tracks";return{body:'<div class="tv-setup-layout"><aside class="tv-inspect">'+i+(r?Hv(n):"")+'</aside><section class="tv-picker"><h3 class="tv-subheading">'+a+"</h3>"+s+(r?Vv(n):"")+"</section></div>",action:r?'<button class="tv-primary" data-action="start">'+ge("race",19)+" "+(e==="gp"?"Kupayı başlat":e==="battle"?"Arenaya gir":e==="practice"?"Antrenmana başla":"Yarışa başla")+"</button>":'<button class="tv-primary" data-action="selected-track">'+ge("race",19)+" Bu pistte yarış</button>"}}function Xv(n){const t=n.profile.data,e={...n.config},i=n.page;return i==="gp"&&(e.trackId=ye(oi,e.cupId).tracks[0],e.laps=3),i==="time"&&(e.laps=3,e.items=!1,e.racers=1),i==="practice"&&(e.racers=1),i!=="versus"&&(e.modifier="standard"),["versus","practice"].includes(i)||(e.reverse=!1,e.mirror=!1),{...e,mode:i,driverId:t.garage.character,kartId:t.garage.kart,build:{...t.garage},assist:t.settings.assist,autoAccelerate:t.settings.autoAccelerate,steeringSensitivity:t.settings.steeringSensitivity}}const gx=(function(){const t=typeof document<"u"&&document.createElement("link").relList;return t&&t.supports&&t.supports("modulepreload")?"modulepreload":"preload"})(),vx=function(n,t){return new URL(n,t).href},_x={},ih=function(t,e,i){let s=Promise.resolve();function a(r){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=r,window.dispatchEvent(o),!o.defaultPrevented)throw r}return s.then(r=>{for(const o of r||[])o.status==="rejected"&&a(o.reason);return t().catch(a)})},sh={wheels:"Tekerlek",spoiler:"Kanat",engine:"Motor",paint:"Boya",decal:"Çıkartma",exhaust:"Egzoz",neon:"Neon",horn:"Korna",trail:"İz"},qv={drivers:"Pilotlar",karts:"Kartlar",custom:"Parçalar",builds:"Kayıtlı araçlar"};function Ya(n,t){n.garage={tab:t||"karts",part:"paint",draft:{...n.profile.data.garage},previous:null}}function dl(n){return n.tab==="drivers"?{kind:"characters",key:"character",entries:Ke}:n.tab==="karts"?{kind:"karts",key:"kart",entries:We}:{kind:n.part,key:n.part,entries:Wn[n.part]||[]}}function ja(n,t,e){return e.price===0||n.profile.isUnlocked(t,e.id)}function Yv(n,t,e){return ja(n,t,e)?"":ge("coin",13)+" "+se(e.price)}function ah(n,t){const e=us(n.color),i=us(n.accent,"#d9ffe7"),s=["M11 35Q10 12 24 9Q41 5 45 21L43 39L33 45L18 43Z","M10 34L11 20L16 8L25 12Q45 8 46 31L41 41L19 44Z","M10 34L9 16L20 21Q26 11 35 15L44 8L46 33L39 43L16 43Z","M8 35L12 19L20 11L34 9L41 17L46 36L36 44H18Z"],a=t%2?'<path d="m21 14 6-2-1 7-5 2z"/>':'<path d="M26 9h7l-3 8h-7z"/>';return'<svg class="tv-portrait" aria-hidden="true" viewBox="0 0 56 52"><ellipse cx="27" cy="48" rx="18" ry="2" fill="'+i+'" opacity=".13"/><path d="'+s[t%4]+'" fill="'+e+'"/><g fill="'+i+'">'+a+'</g><path d="m13 27 28-6 1 9-9 6-16 1-4-3z" fill="#121926"/><path d="m16 28 20-4-3 2-16 4z" fill="'+i+'"/><path d="m30 40 8-2-3 3-5 1z" fill="'+i+'"/></svg>'}function jv(n,t,e,i,s,a){const r=t.draft[i]===s.id,o=n.profile.data.garage[i]===s.id,l=us(s.color||s.value||s.accent,"#88efd4");let c="";e==="characters"?c=ah(s,a):e==="karts"?c='<i class="tv-kart-chip" style="--chip:'+l+'"></i>':(e==="paint"||e==="neon"||e==="trail")&&(c='<i class="tv-color-chip" style="--chip:'+l+'"></i>');const d=Yv(n,e,s)||(o?"Takılı":"");return'<button class="tv-gear-card '+(r?"is-selected":"")+'" data-gear="'+Bn(s.id)+'" aria-pressed="'+r+'">'+c+"<span><strong>"+St(s.name)+"</strong><small>"+St(s.className||"")+"</small></span>"+(d?"<em>"+d+"</em>":"")+"</button>"}function Kv(n){const t=n.garage,e=n.profile.data,{kind:i,key:s,entries:a}=dl(t),r=ye(a,t.draft[s]),o=ye(Ke,t.draft.character),l=ye(We,t.draft.kart),c=ye(a,e.garage[s]),d=t.tab==="drivers",h=t.tab==="custom",u=d?o.name:l.name,f=d?o.description:l.description,g='<nav class="tv-tabs" aria-label="Garaj bölümleri">'+Object.entries(qv).map(([_,y])=>'<button data-garage-tab="'+_+'" aria-pressed="'+(t.tab===_)+'">'+y+"</button>").join("")+"</nav>";let v="",m="";if(t.tab==="builds")v='<h3 class="tv-subheading">Araç yapılandırmaları</h3><form class="tv-build-form" data-build-form><label class="tv-field"><span>Yapılandırma adı</span><input name="buildName" required maxlength="40" placeholder="Sahil ayarım" autocomplete="off"></label><button class="tv-secondary" type="submit">Kaydet</button></form>'+(e.builds.length?'<div class="tv-options">'+e.builds.map((_,y)=>'<button class="tv-option" data-load-build="'+y+'"><span class="tv-option-mark">'+ge("wrench",18)+"</span><span><strong>"+St(_.name)+"</strong><small>"+St(ye(We,_.build?.kart).name)+" · "+St(ye(Ke,_.build?.character).name)+"</small></span>"+ge("next",16)+"</button>").join("")+"</div>":eh("Kaydettiğin araçlar burada görünür."))+'<button class="tv-text-button" data-action="reset-build">Varsayılan aracı kullan</button>';else if(v=(h?'<div class="tv-part-types">'+Object.entries(sh).filter(([y])=>Wn[y]?.length).map(([y,x])=>'<button data-part="'+y+'" aria-pressed="'+(t.part===y)+'">'+x+"</button>").join("")+"</div>":"")+'<h3 class="tv-subheading">'+(d?"Pilot kadrosu":h?sh[t.part]:"Kart koleksiyonu")+'</h3><div class="tv-gear-grid">'+a.map((y,x)=>jv(n,t,i,s,y,x)).join("")+"</div>",r){const y=ja(n,i,r),x=e.garage[s]===r.id,A=Number(r.price)||0;m='<span class="tv-wallet">'+ge("coin",19)+" "+se(e.currency)+'</span><button class="tv-primary" data-action="equip" '+(x||!y&&e.currency<A?"disabled":"")+">"+ge(x?"check":y?"wrench":"coin",18)+" "+(x?"Takılı":y?d?"Pilotu seç":h?"Parçayı tak":"Kartı seç":se(A)+" jetonla aç")+"</button>"}const p=d?o.stats:l.stats,b='<article class="tv-garage-info">'+('<div class="tv-preview"><canvas aria-label="Seçili pilot ve kartın üç boyutlu görünümü" data-preview></canvas><small>'+ge("rotate",14)+" Sürükleyerek döndür</small></div>")+'<div class="tv-course-copy"><div class="tv-garage-title"><h3>'+St(u)+"</h3><small>"+St(d?o.className:l.className)+"</small></div><p>"+St(h&&r?.description?r.description:f)+"</p>"+Fv(p,!h&&t.tab!=="builds"?c?.stats:{})+"</div></article>";return{body:g+'<div class="tv-setup-layout tv-garage-layout"><aside>'+b+'</aside><section class="tv-picker">'+v+"</section></div>",action:m}}function $v(n,t){const{key:e,entries:i}=dl(n.garage);i.find(a=>a.id===t)&&(n.garage.draft={...n.profile.data.garage,[e]:t})}function Zv(n){const{key:t,kind:e,entries:i}=dl(n.garage),s=ye(i,n.garage.draft[t]);if(s){if(!ja(n,e,s)&&(n.profile.unlock(e,s.id,s.price),!ja(n,e,s))){n.toast("Bu seçim için yeterli jeton yok.");return}n.profile.setBuild({[t]:s.id}),n.garage.draft={...n.profile.data.garage},n.toast(s.name+" seçildi."),e==="horn"&&n.sound("horn")}}async function Jv(n,t){const e=n.garage,i={...e.draft,character:ye(Ke,e.draft.character),kart:ye(We,e.draft.kart)},s=n.profile.data.settings,a=()=>t.isConnected&&n.root.contains(t);try{if(typeof WebGL2RenderingContext>"u")throw new Error("WebGL2");const{GarageView:l}=await ih(async()=>{const{GarageView:d}=await Promise.resolve().then(()=>dv);return{GarageView:d}},void 0,Ai&&Ai.tagName.toUpperCase()==="SCRIPT"&&Ai.src||new URL("assets/index-J53suYpI.js",document.baseURI).href);if(!a())return;if(!t.getContext("webgl2",{alpha:!0,antialias:s.antialias!==!1,powerPreference:"high-performance"}))throw new Error("WebGL2");const c=new l(t,s);n.preview=c,c.setBuild(i),c.start();return}catch{if(!a())return;n.preview?.dispose(),n.preview=null}const{fallbackGarage:r}=await ih(async()=>{const{fallbackGarage:l}=await Promise.resolve().then(()=>mv);return{fallbackGarage:l}},void 0,Ai&&Ai.tagName.toUpperCase()==="SCRIPT"&&Ai.src||new URL("assets/index-J53suYpI.js",document.baseURI).href);if(!a())return;const o=t.cloneNode(!1);o.setAttribute("aria-label","Seçili pilot ve kartın görünümü"),t.replaceWith(o);try{n.preview=r(o,i)}catch{const l=o.parentElement;l&&(l.innerHTML='<div class="tv-preview-off">'+ah(i.character,Ke.indexOf(i.character))+"<span>Önizleme bu cihazda açılamadı.</span></div>")}}const Qv={game:"Oynanış",graphics:"Görüntü",audio:"Ses",input:"Kontroller",data:"Kayıt"},hl=[["low","Düşük"],["medium","Orta"],["high","Yüksek"],["ultra","Ultra"]],t_=new Set(["fps","resolution","steeringSensitivity","cameraSensitivity","shake","hudScale","deadzone","master","effects","music"]);function rh(n,t){const e=n.bindings?.[t],i=jo[t]||[];return(!e||e===i[0]?i:[].concat(e)).map(gv).join(" / ")}function e_(n,t){const e=Object.entries(Hs).map(([r,o])=>'<div class="tv-bind"><span>'+St(o)+'</span><button data-bind="'+r+'" aria-label="'+Bn(o+" tuşunu değiştir")+'" class="'+(n.rebinding===r?"is-recording":"")+'">'+(n.rebinding===r?"Bir tuşa bas…":St(rh(t,r)))+"</button></div>").join(""),s=Object.entries({0:"A / Çarpı",1:"B / Daire",2:"X / Kare",3:"Y / Üçgen",4:"Sol omuz",5:"Sağ omuz",6:"Sol tetik",7:"Sağ tetik",8:"Seç",9:"Başlat",10:"Sol çubuk",11:"Sağ çubuk",12:"D-pad yukarı",13:"D-pad aşağı",14:"D-pad sol",15:"D-pad sağ"}).map(([r,o])=>[r,r+" · "+o]),a=Object.keys(t.gamepad||Ko).filter(r=>r in Hs).map(r=>an(Hs[r],r,s,t.gamepad?.[r]??Ko[r],"gamepad")).join("");return'<div class="tv-preference-columns"><section><h3 class="tv-subheading">Klavye</h3><div class="tv-bindings">'+e+'</div><button class="tv-text-button" data-action="default-keys">Varsayılan tuşlara dön</button></section><section><h3 class="tv-subheading">Oyun kolu</h3><p class="tv-help">Kolunu bağla ve bir düğmeye bas. Sol çubukla yön ver.</p><div class="tv-fields">'+zn("Ölü bölge","deadzone",0,.75,.05,t.deadzone,"%")+Qe("Titreşim","vibration",t.vibration)+an("Direksiyon ekseni","steerAxis",[[0,"Sol yatay"],[1,"Sol dikey"],[2,"Sağ yatay"],[3,"Sağ dikey"]],t.gamepad?.steerAxis??0,"gamepad")+'</div><details class="tv-disclosure"><summary>Düğme eşlemeleri</summary><div class="tv-fields">'+a+"</div></details></section></div>"}function Ka(n,t,e,i){return'<div class="tv-save-option"><div><strong>'+St(n)+"</strong><p>"+St(t)+'</p></div><button class="tv-secondary" data-action="'+i+'">'+St(e)+"</button></div>"}function n_(n){let t="";if(n.pendingData){const e=n.pendingData.kind==="reset";t='<div class="tv-confirm" role="alert"><div><strong>'+(e?"Tüm ilerleme silinsin mi?":"İçe aktarılan kayıt kullanılsın mı?")+"</strong><p>Mevcut yerel kaydın "+(e?"silinecek.":"yerine dosyadaki ilerleme geçecek.")+'</p></div><button class="tv-secondary" data-action="data-cancel">Vazgeç</button><button class="tv-primary" data-action="data-confirm">'+(e?"İlerlemeyi sil":"Kaydı yükle")+"</button></div>"}return'<h3 class="tv-subheading">Yerel oyuncu kaydı</h3><div class="tv-save-list">'+Ka("Şimdi kaydet","Yarışlardan ve değişikliklerden sonra ilerlemen otomatik kaydedilir.","Kaydet","save")+Ka("Dışa aktar","Ayarların, araçların ve yarış geçmişin bir JSON dosyasına yazılır.","Dosyayı indir","export")+Ka("İçe aktar","Daha önce dışa aktardığın bir Turboverse kayıt dosyasını seç.","Dosya seç","import")+Ka("İlerlemeyi sıfırla","Jetonlar, açılan parçalar, ayarlar ve rekorlar temizlenir.","Sıfırla","reset")+'</div><input type="file" data-import-file accept=".json,application/json" hidden>'+t}function i_(n){const t=n.profile.data.settings,e=n.settingsTab,i='<nav class="tv-tabs" aria-label="Ayar kategorileri">'+Object.entries(Qv).map(([a,r])=>'<button data-settings-tab="'+a+'" aria-pressed="'+(a===e)+'">'+r+"</button>").join("")+"</nav>";let s="";return e==="input"&&(s=e_(n,t)),e==="data"&&(s=n_(n)),e==="graphics"&&(s='<div class="tv-fields">'+an("Grafik kalitesi","graphics",hl,t.graphics,"setting")+zn("Çözünürlük ölçeği","resolution",.5,1.5,.1,t.resolution,"%")+an("Gölgeler","shadows",[["off","Kapalı"],...hl],t.shadows,"setting")+an("Parçacıklar","particles",[["off","Kapalı"],...hl],t.particles,"setting")+Qe("Kenar yumuşatma","antialias",t.antialias)+Qe("Renk işleme","postProcessing",t.postProcessing)+an("Kare hızı sınırı","fps",[[30,"30 FPS"],[60,"60 FPS"],[90,"90 FPS"],[120,"120 FPS"]],t.fps,"setting")+Qe("Performans göstergesi","debug",t.debug)+"</div>"),e==="audio"&&(s='<div class="tv-fields">'+Qe("Sessiz mod","mute",t.mute)+zn("Ana ses","master",0,1,.05,t.master,"%")+zn("Müzik","music",0,1,.05,t.music,"%")+zn("Efektler","effects",0,1,.05,t.effects,"%")+"</div>"),e==="game"&&(s='<div class="tv-preference-columns"><section><h3 class="tv-subheading">Sürüş</h3><div class="tv-fields">'+Qe("Otomatik gaz","autoAccelerate",t.autoAccelerate)+Qe("Sürüş yardımı","assist",t.assist)+zn("Direksiyon hassasiyeti","steeringSensitivity",.35,1.7,.05,t.steeringSensitivity,"%")+an("Takip kamerası","camera",[["close","Yakın"],["standard","Standart"],["wide","Geniş"]],t.camera,"setting")+zn("Kamera hassasiyeti","cameraSensitivity",.25,2,.05,t.cameraSensitivity,"%")+'</div></section><section><h3 class="tv-subheading">Erişilebilirlik</h3><div class="tv-fields">'+Qe("Mini harita","minimap",t.minimap)+zn("Gösterge ölçeği","hudScale",.65,1.6,.05,t.hudScale,"%")+zn("Kamera sarsıntısı","shake",0,1,.05,t.shake,"%")+Qe("Azaltılmış hareket","reducedMotion",t.reducedMotion)+Qe("Yüksek kontrastlı göstergeler","colorblind",t.colorblind)+"</div></section></div>"),{body:i+'<div class="tv-settings-content">'+s+"</div>"}}function s_(n,t){const e=t.dataset.setting,i=t.type==="checkbox"?t.checked:t_.has(e)?Number(t.value):t.value;n.profile.updateSettings({[e]:i}),t.type==="range"&&(t.parentElement.querySelector("output").textContent=Qd(i,t.dataset.unit)),n.onSettingsChange(n.profile.data.settings)}function a_(n,t){const e=n.rebinding;if(!e||n.page!=="settings")return!1;if(t.preventDefault(),t.stopImmediatePropagation(),t.repeat||["MetaLeft","MetaRight","CapsLock","NumLock","Unidentified","Tab"].includes(t.code))return!0;if(t.code==="Escape"&&e!=="pause")return n.rebinding=null,n.draw(!0),!0;if(!/^[a-zA-Z0-9]{1,30}$/.test(t.code))return!0;const i=n.profile.data.settings.bindings||{},s=Object.entries(i).find(([r,o])=>r!==e&&[].concat(o).includes(t.code)),a={...i,[e]:t.code};return s&&(a[s[0]]=i[e]),n.profile.updateSettings({bindings:a}),n.rebinding=null,n.onSettingsChange(n.profile.data.settings),n.draw(!0),!0}async function r_(n,t){if(t==="save")await n.profile.save(),n.toast("İlerleme kaydedildi.");else if(t==="export"){const e=URL.createObjectURL(new Blob([n.profile.exportSave()],{type:"application/json"})),i=document.createElement("a");i.href=e,i.download="turboverse-kayit.json",i.click(),setTimeout(()=>URL.revokeObjectURL(e),1e3)}else if(t==="import")n.root.querySelector("[data-import-file]").click();else if(t==="reset")n.pendingData={kind:"reset"},n.draw(!0);else if(t==="data-cancel")n.pendingData=null,n.draw(!0);else if(t==="data-confirm"&&n.pendingData){const e=n.pendingData;n.pendingData=null,e.kind==="reset"?await n.profile.reset():await n.profile.importSave(e.text),n.onSettingsChange(n.profile.data.settings),n.draw(),n.toast(e.kind==="reset"?"İlerleme sıfırlandı.":"Kayıt yüklendi.")}}async function o_(n,t){if(!t)return;if(t.size>12e6)throw new Error("Kayıt dosyası 12 MB sınırını aşıyor.");const e=await t.text();let i;try{i=JSON.parse(e)}catch{throw new Error("Geçerli bir JSON kayıt dosyası seç.")}if(!i||typeof i!="object")throw new Error("Geçerli bir Turboverse kayıt dosyası seç.");n.pendingData={kind:"import",text:e},n.draw(!0)}const oh={platinum:"Platin",gold:"Altın",silver:"Gümüş",bronze:"Bronz"},ul=(n,t)=>'<div class="tv-table-wrap"><table class="tv-table"><thead><tr>'+n.map(e=>'<th scope="col">'+St(e)+"</th>").join("")+"</tr></thead><tbody>"+t.map(e=>"<tr>"+e.map(i=>"<td>"+St(i)+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>";function l_(n){const{stats:t,records:e,cups:i,history:s}=n.profile.data,a=th([["Yarış",se(t.races)],["Galibiyet",se(t.wins)],["Podyum",se(t.podiums)],["Tamamlanan pist",t.completedTracks.length+" / "+Pe.length]]),r='<nav class="tv-tabs" aria-label="İstatistik kategorileri">'+Object.entries({records:"Pist rekorları",career:"Kariyer",cups:"Kupalar",history:"Son yarışlar"}).map(([l,c])=>'<button data-stats-tab="'+l+'" aria-pressed="'+(n.statsTab===l)+'">'+c+"</button>").join("")+"</nav>";let o="";return n.statsTab==="records"&&(o=ul(["Pist","En iyi tur","En iyi yarış","Zamana karşı","Madalya"],Pe.map(l=>{const c=e[l.id];return[l.name,Xs(c?.bestLap),Xs(c?.bestTime),Xs(c?.timeTrial),oh[c?.medal]||"—"]}))),n.statsTab==="career"&&(o=th([["Sürüş süresi",Math.floor((t.playTime||0)/3600)+" sa "+Math.floor((t.playTime||0)%3600/60)+" dk"],["En yüksek hız",se(Math.round(t.bestSpeed))+" km/sa"],["Drift mesafesi",se(Math.round(t.driftDistance))+" m"],["Toplanan jeton",se(t.coins)],["Kullanılan eşya",se(t.itemsUsed)],["İsabet",se(t.hits)],["Kestirme",se(t.shortcuts)],["Akrobasi",se(t.tricks)]])),n.statsTab==="cups"&&(o=ul(["Kupa","Tamamlama","Puan","Sıra","Kupa derecesi"],oi.map(l=>{const c=i[l.id];return[l.name,se(c?.completed),c?.points??"—",c?.position?c.position+".":"—",oh[c?.trophy]||"—"]}))),n.statsTab==="history"&&(o=s.length?ul(["Pist / arena","Mod","Sıra","Süre","Kazanç"],s.slice(-20).reverse().map(l=>[[...Pe,...An].find(c=>c.id===l.trackId)?.name||"Pist",qa[l.mode]?.[0]||"Yarış",l.position+".",Xs(l.time),se(l.reward)])):eh("Bir yarışı tamamladığında sonuçların burada görünür.")),{body:a+r+o}}function c_(n){const t=n.profile.data,e='<section><h3 class="tv-subheading">Günlük görevler</h3><div class="tv-missions">'+t.daily.missions.map(s=>{const a=Math.min(s.goal,s.progress);return"<article><small>"+se(a)+" / "+se(s.goal)+"</small><strong>"+St(s.name)+'</strong><progress value="'+a+'" max="'+s.goal+'"></progress><span>'+ge(s.claimed?"check":"coin",15)+" "+(s.claimed?"Ödül alındı":se(s.reward)+" jeton")+"</span></article>"}).join("")+"</div></section>",i='<h3 class="tv-subheading">Başarımlar <small>'+t.achievements.length+" / "+Ba.length+'</small></h3><div class="tv-achievements">'+Ba.map(s=>{const a=t.achievements.includes(s.id);return'<article class="'+(a?"is-earned":"")+'"><i>'+ge(a?"trophy":"lock",22)+"</i><div><h4>"+St(s.name)+"</h4><p>"+St(s.description)+"</p><small>"+ge(a?"check":"coin",13)+" "+(a?"Kazanıldı":se(s.reward)+" jeton")+"</small></div></article>"}).join("")+"</div>";return{body:e+i}}function d_(n){const t=n.profile.data.settings,e=[["Gaz ve kalkış","Geri sayımda son saniyeyi bekle. Gazı doğru anda açarsan başlangıç turbosu kazanırsın.","throttle"],["Viraj çizgisi","Viraja dışarıdan yaklaş, iç noktaya yönel ve çıkışta yolu geniş kullan.","left","right"],["Fren ve geri vites","Keskin dönüşten önce yavaşla. Durduktan sonra freni basılı tutarak geri git.","brake"],["Drift","Yeterli hızda direksiyonu çevirirken drift tuşunu basılı tut. Kart kayarken direksiyonla açını ayarla.","drift","left","right"],["Mini turbo","Kaymayı sürdürdükçe kıvılcımların seviyesi yükselir. Çıkışta drift tuşunu bırak ve turboyu kullan.","drift"],["Eşya kullanımı","Pistteki parlayan kutulardan geç. Çark durunca eşyayı uygun anda kullan.","item"],["Kestirmeler","Pistin kenarındaki alternatif şeritleri ara. Gevşek zeminde hız kaybını turbo ile azalt."],["Sıçrama ve akrobasi","Rampaya hızlı gir. Havada drift tuşuna yeniden basarak bir hareket yap ve iniş turbosu kazan.","drift"]],i=e[n.tutorialStep];return{body:'<div class="tv-guide"><nav aria-label="Sürüş dersleri">'+e.map((a,r)=>'<button data-lesson="'+r+'" aria-current="'+(r===n.tutorialStep?"step":"false")+'"><span>'+String(r+1).padStart(2,"0")+"</span>"+St(a[0])+"</button>").join("")+'</nav><article><small class="tv-overline">Sürüş dersi '+(n.tutorialStep+1)+" / "+e.length+"</small><h3>"+St(i[0])+"</h3><p>"+St(i[1])+'</p><div class="tv-lesson-keys">'+i.slice(2).map(a=>"<kbd>"+St(rh(t,a))+"</kbd>").join("")+"</div>"+(n.tutorialStep<e.length-1?'<button class="tv-secondary" data-lesson="'+(n.tutorialStep+1)+'">Sonraki ders</button>':"")+'</article></div><details class="tv-disclosure"><summary>Eşya rehberi</summary><div class="tv-item-guide">'+Ri.map(a=>'<div><i style="color:'+us(a.color)+'">'+St(a.icon)+"</i><span><b>"+St(a.name)+"</b><small>"+St(a.description)+"</small></span></div>").join("")+"</div></details>",action:'<button class="tv-primary" data-go="practice">'+ge("race",18)+" Antrenmana geç</button>"}}function h_(n){return n.page==="stats"?l_(n):n.page==="achievements"?c_(n):n.page==="tutorial"?d_(n):{body:'<article class="tv-credits"><div class="tv-credits-stamp" aria-hidden="true">'+ge("race",74)+'</div><h3>Turboverse Grand Prix</h3><p>Starlit Games için geliştirilen özgün bir tarayıcı kart yarışı.</p><dl class="tv-details"><div><dt>Oyun dünyası</dt><dd>Özgün pistler, pilotlar ve kart tasarımları</dd></div><div><dt>Görüntü</dt><dd>Three.js · WebGL</dd></div><div><dt>Ses ve müzik</dt><dd>Web Audio ile üretilen özgün sesler</dd></div><div><dt>Kayıt</dt><dd>Bu tarayıcıda yerel oyuncu profili</dd></div></dl></article>'}}const lh={...qa,tracks:["Pist koleksiyonu","Parkurları incele, rekorlarını gör ve yarışacağın pisti seç."],garage:["Garaj","Pilotunu, kartını ve yarış parçalarını seç."],drivers:["Pilot seçimi","Yarış stiline uygun bir pilot seç."],settings:["Ayarlar",""],stats:["İstatistikler",""],achievements:["Başarımlar",""],tutorial:["Sürüş rehberi",""],credits:["Yapım ekibi",""]},u_={grandprix:"gp",timetrial:"time",characters:"drivers",collection:"tracks",statistics:"stats",help:"tutorial"};function f_({root:n,home:t=()=>{},startRace:e=()=>{},onSettingsChange:i=()=>{},sound:s=()=>{},save:a=Ce}={}){if(typeof n=="string"&&(n=document.querySelector(n)),!n)throw new Error("Oyun panelleri için bir ekran alanı gerekli.");const r={root:n,profile:a,home:t,startRace:e,onSettingsChange:i,sound:typeof s=="function"?s:M=>s?.sfx?.(M),page:null,config:nh(),preview:null,garage:null,settingsTab:"game",statsTab:"records",tutorialStep:0,rebinding:null,pendingData:null,rulesOpen:!1},o=new AbortController;let l=null,c=null,d=null;const h=(M,b,_,y={})=>M.addEventListener(b,_,{...y,signal:o.signal});function u(M){const b=n.querySelector(".tv-toast");b&&(b.textContent=M,b.classList.add("tv-show"),clearTimeout(c),c=setTimeout(()=>b.classList.remove("tv-show"),2300))}function f(){r.preview?.dispose(),r.preview=null}function g(){f(),clearTimeout(c),r.page=null,r.rebinding=null,r.pendingData=null,l=null,n.hidden=!0,n.classList.remove("tv-panels"),n.replaceChildren(),d?.isConnected&&d.focus({preventScroll:!0}),d=null}function v(){if(l){const M=l;l=null,p(M,{preserve:!0});return}g(),t()}function m(M=!1){if(!r.page)return;const b=["drivers","garage"].includes(r.page),_=b&&r.preview?n.querySelector("[data-preview]"):null;_||f();const y=M&&n.querySelector(".tv-panel-scroll")?.scrollTop||0,x=M?document.activeElement?.closest("button,select,input,summary"):null,A=x&&n.contains(x)?Object.entries(x.dataset)[0]:null,P=r.page in qa||r.page==="tracks"?Wv(r):b?Kv(r):r.page==="settings"?i_(r):h_(r),[E,T]=lh[r.page];if(n.innerHTML='<section class="tv-window" aria-labelledby="tv-panel-title"><header class="tv-panel-header"><div><button type="button" class="tv-back" data-action="back" aria-label="Geri">'+ge("back",17)+" "+(l?"Yarış ayarları":"Yarış merkezi")+'</button><h2 id="tv-panel-title" tabindex="-1">'+St(E)+"</h2>"+(T?"<p>"+St(T)+"</p>":"")+'</div><button class="tv-close" type="button" data-action="home" aria-label="Ana menüye dön">'+ge("close",21)+'</button></header><div class="tv-panel-scroll"><div class="tv-page-body">'+P.body+'</div></div><footer class="tv-panel-foot"><button class="tv-footer-back" data-action="back">'+ge("back",16)+' Geri</button><div class="tv-foot-actions">'+(P.action||"")+'</div></footer><div class="tv-toast" role="status"></div></section>',n.querySelector(".tv-panel-scroll").scrollTop=y,b){const C=n.querySelector("[data-preview]");if(_){C.replaceWith(_);const L=r.garage.draft;r.preview.setBuild({...L,character:ye(Ke,L.character),kart:ye(We,L.kart)})}else Jv(r,C)}if(!M)n.querySelector("#tv-panel-title").focus({preventScroll:!0});else if(A){const[C,L]=A;[...n.querySelectorAll("button,select,input")].find(B=>B.dataset[C]===L&&(!x.dataset.id||B.dataset.id===x.dataset.id))?.focus({preventScroll:!0})}}function p(M,b={}){if(M=u_[M]||M,!(M in lh))return!1;r.page||(d=document.activeElement),!b.preserve&&!b.fromRace&&(l=null,r.config={...nh(),...b.config||{}}),b.fromRace&&(l=r.page);for(const _ of Object.keys(r.config))Object.hasOwn(b,_)&&(r.config[_]=b[_]);return r.page=M,r.rebinding=null,r.pendingData=null,r.rulesOpen=M==="versus",(M==="garage"||M==="drivers")&&Ya(r,b.tab||(M==="drivers"?"drivers":"karts")),M==="settings"&&(r.settingsTab=b.tab||"game"),M==="stats"&&(r.statsTab=b.tab||"records"),M==="tutorial"&&(r.tutorialStep=0),n.hidden=!1,n.classList.add("tv-panels"),m(),!0}return r.draw=m,r.toast=u,h(n,"click",async M=>{const b=M.target.closest("button");if(!b||b.disabled||!r.page)return;const _=b.dataset,y=_.action;try{if(r.sound(y==="start"?"confirm":"menu"),y==="back")return v();if(y==="home"){g(),t();return}if(y==="start"){const x=Xv(r);g(),e(x);return}if(y==="garage"){p("garage",{fromRace:!0});return}if(y==="selected-track"){p("quick",{trackId:r.config.trackId});return}if(_.go){p(_.go);return}if(_.select){r.config[_.select]=_.id,m(!0);return}if(_.garageTab){Ya(r,_.garageTab),m(!0);return}if(_.part){r.garage.part=_.part,r.garage.draft={...a.data.garage},m(!0);return}if(_.gear){$v(r,_.gear),m(!0);return}if(y==="equip"){Zv(r),m(!0);return}if(y==="reset-build"){a.resetBuild(),Ya(r,"builds"),m(!0),u("Varsayılan araç seçildi.");return}if(_.loadBuild!=null){const x=a.data.builds[Number(_.loadBuild)]?.name;x&&a.loadBuild(x)&&(Ya(r,"builds"),m(!0),u(x+" yüklendi."));return}if(_.statsTab){r.statsTab=_.statsTab,m(!0);return}if(_.settingsTab){r.settingsTab=_.settingsTab,r.rebinding=null,r.pendingData=null,m(!0);return}if(_.bind){r.rebinding=r.rebinding===_.bind?null:_.bind,m(!0);return}if(y==="default-keys"){a.updateSettings({bindings:{...Vs.bindings}}),r.rebinding=null,i(a.data.settings),m(!0);return}if(_.lesson!=null){r.tutorialStep=Number(_.lesson),m(!0);return}r.page==="settings"&&y&&await r_(r,y)}catch(x){u(x?.message||"İşlem tamamlanamadı.")}}),h(n,"change",async M=>{const b=M.target;if(r.page)try{if(b.dataset.race){const _=b.dataset.race;r.config[_]=b.type==="checkbox"?b.checked:["racers","laps","speedClass"].includes(_)?Number(b.value):b.value}if(b.dataset.setting&&s_(r,b),b.dataset.gamepad){const _={...a.data.settings.gamepad},y=b.dataset.gamepad,x=Number(b.value);if(y!=="steerAxis"){const A=Object.keys(_).find(P=>P!=="steerAxis"&&P!==y&&_[P]===x);A&&(_[A]=_[y])}_[y]=x,a.updateSettings({gamepad:_}),i(a.data.settings),m(!0)}b.hasAttribute("data-import-file")&&b.files[0]&&await o_(r,b.files[0])}catch(_){u(_?.message||"Değişiklik kaydedilemedi.")}}),h(n,"input",M=>{const b=M.target;if(b.type==="range"){const _=b.parentElement.querySelector("output");_&&(_.textContent=b.dataset.unit==="%"?Math.round(Number(b.value)*100)+"%":b.value)}}),h(n,"toggle",M=>{r.page in qa&&M.target.matches?.(".tv-disclosure")&&(r.rulesOpen=M.target.open)},{capture:!0}),h(n,"submit",M=>{if(!M.target.matches("[data-build-form]"))return;M.preventDefault();const b=new FormData(M.target).get("buildName")?.trim();b&&(a.saveBuild(b)?(m(!0),u("Araç yapılandırması kaydedildi.")):u("En fazla 24 ayrı araç kaydedebilirsin."))}),h(window,"keydown",M=>{!r.page||M.defaultPrevented||a_(r,M)||M.code==="Escape"&&(M.preventDefault(),M.stopImmediatePropagation(),v())},{capture:!0}),{open:p,close:g,refresh:()=>m(!0),get page(){return r.page},destroy(){g(),o.abort()}}}const $a=n=>{const t=Math.floor(Math.max(0,n||0)*100);return Math.floor(t/6e3)+":"+String(Math.floor(t%6e3/100)).padStart(2,"0")+"."+String(t%100).padStart(2,"0")},p_=Object.fromEntries(Ri.map(n=>[n.id,n]));function m_(n){const t=Array.from({length:161},(h,u)=>n.kind==="arena"?{x:Math.sin(u/160*Math.PI*2)*n.arenaRadius,z:Math.cos(u/160*Math.PI*2)*n.arenaRadius}:n.sample(u/160)),e=t.map(h=>h.x),i=t.map(h=>h.z),s=Math.min(...e),a=Math.max(...e),r=Math.min(...i),o=Math.max(...i),l=Math.min(188/(a-s||1),132/(o-r||1)),c=h=>[108+(h.x-(a+s)/2)*l,77-(h.z-(o+r)/2)*l],d=new Path2D;return t.forEach((h,u)=>{const[f,g]=c(h);u===0?d.moveTo(f,g):d.lineTo(f,g)}),d.closePath(),{locate:c,path:d}}class g_{constructor(t,e,i,s){this.root=t,this.race=e,this.settings=i,this.map=m_(e.layout),this.messageUntil=0,this.goUntil=0;const a=e.layout.kind==="arena";t.innerHTML='<div class="hud-top"><div class="hud-stack"><div class="track-strip">'+Ye("flag")+' <span></span></div><div class="position"><b id="h-position"></b><small id="h-field"></small></div><div class="lap-strip"><span>'+(a?"İSABET":"TUR")+'</span><b id="h-lap"></b></div></div><div class="hud-right"><div class="clock-strip">'+Ye("clock")+'<b id="h-time"></b></div><button class="hud-pause" aria-label="Yarışı duraklat">'+Ye("pause")+'</button></div></div><div class="countdown" aria-live="polite"></div><div class="race-message" role="status" hidden></div><div class="wrong-way" hidden>TERS YÖN</div><div class="hud-bottom"><div class="hud-map"><canvas width="216" height="154" aria-label="Pist haritası"></canvas></div><div class="hud-dials"><div class="item-slot"><span id="h-item-symbol">◇</span><small id="h-item"></small></div><div class="speed-box"><span><b id="h-speed"></b> KM/SA</span><div class="speed-charge"><i></i><i></i><i></i></div><small id="h-charge"></small></div></div></div><div class="mobile-pad"><div><button data-drive="left" aria-label="Sol">'+Ye("left")+'</button><button data-drive="right" aria-label="Sağ">'+Ye("right")+'</button></div><div><button data-drive="brake">Fren</button><button data-drive="drift">Drift</button><button data-drive="item">Eşya</button><button data-drive="throttle">Gaz</button></div></div><div class="perf-meter" hidden></div>',this.els=Object.fromEntries([...t.querySelectorAll("[id]")].map(r=>[r.id.slice(2),r])),this.mapEl=t.querySelector(".hud-map"),this.ctx=this.mapEl.querySelector("canvas").getContext("2d"),t.querySelector(".track-strip span").textContent=(a?e.layout.arena:e.layout.track).name,t.querySelector(".hud-pause").onclick=s,this.countEl=t.querySelector(".countdown"),this.messageEl=t.querySelector(".race-message"),this.wrongEl=t.querySelector(".wrong-way"),this.perf=t.querySelector(".perf-meter"),this.bars=[...t.querySelectorAll(".speed-charge i")],this.els.field.textContent=a?"SIRA":"/ "+e.racers.length,this.draw(0,60)}event(t){if(t.type==="go"){this.goUntil=1.05;return}["lap","finalLap","final-lap","boost","notification","hit","item","respawn","charge","token","elimination","shortcut","trick","collision"].includes(t.type)&&(this.messageEl.textContent=t.text||t.message||t.label||"",this.messageUntil=this.race.elapsed+1.45)}draw(t,e){const i=this.race,s=i.player,a=this.settings,r=this.els,o=i.layout.kind==="arena";r.position.textContent=s.position,r.lap.textContent=o?s.score:Math.min(s.lap,i.laps)+" / "+i.laps,r.time.textContent=$a(o?i.remaining:i.elapsed),r.speed.textContent=Math.round(Math.abs(s.speed)*3.6);const l=s.roulette>0?Ri[Math.floor(s.roulette*20)%Ri.length]:p_[s.item];if(r.item.textContent=l?l.name:"Eşya yuvası",r["item-symbol"].textContent=l?.icon||"◇",r["item-symbol"].style.color=l?.color||"#9d96ab",this.bars.forEach((c,d)=>c.classList.toggle("charged",s.boost>0||d<s.driftLevel)),r.charge.textContent=s.boost>0?"TURBO":s.drift?"DRİFT "+(s.driftLevel||""):"DRİFT",this.countEl.textContent=i.state==="countdown"?String(Math.max(1,Math.ceil(i.countdown))):i.elapsed<this.goUntil?"BAŞLA!":"",this.messageEl.hidden=i.elapsed>this.messageUntil||!this.messageEl.textContent,this.wrongEl.hidden=s.wrongWay<1,this.perf.hidden=!a.debug,a.debug&&(this.perf.textContent=Math.round(e)+" FPS"),this.mapEl.hidden=!a.minimap,this.root.style.setProperty("--hud-scale",a.hudScale||1),this.root.classList.toggle("contrast",!!a.colorblind),a.minimap){const c=this.ctx;c.clearRect(0,0,216,154),c.lineJoin="round",c.lineWidth=8,c.strokeStyle="#100e1a",c.stroke(this.map.path),c.strokeStyle=a.colorblind?"white":"#adabc4",c.lineWidth=3,c.stroke(this.map.path);for(const d of[...i.racers.slice(1),s]){const[h,u]=this.map.locate(d),f=d===s;c.beginPath(),c.arc(h,u,f?5.5:3.4,0,2*Math.PI),c.fillStyle=f?"#ff916f":a.colorblind?"#ffffff":"#89dfd4",c.fill(),c.lineWidth=1.6,c.strokeStyle="#171423",c.stroke(),f&&(c.beginPath(),c.arc(h,u,8,0,Math.PI*2),c.lineWidth=1.4,c.strokeStyle="white",c.stroke())}}}}function v_(n){return{cup:n,stage:0,table:new Map,closed:!1}}function __(n,t){for(const e of t){const i=n.table.get(e.id)||{id:e.id,name:e.name,points:0,isPlayer:e.id===0};i.points+=e.points,n.table.set(e.id,i)}return[...n.table.values()].sort((e,i)=>i.points-e.points)}const ch={bronze:"Bronz",silver:"Gümüş",gold:"Altın",platinum:"Platin"};function x_(n,t){return'<div class="result-board"><table class="results-table"><thead><tr><th>Sıra</th><th>Pilot</th><th>'+t+"</th></tr></thead><tbody>"+n.map(([e,i,s,a])=>'<tr class="'+(a?"self":"")+'"><td>'+e+"</td><td>"+St(i)+(a?" · Sen":"")+"</td><td>"+St(s)+"</td></tr>").join("")+"</tbody></table></div>"}function y_(n,t,e,i){const s=n.result,a=s.mode==="battle",r=s.mode==="time",o=i?i.position+". sıra · Kupa finali":s.eliminated?"Elendin":r?"Zamana karşı":s.mode==="practice"?"Antrenman tamamlandı":s.position+". sıra",l=e?e.cup.name+" · "+(e.stage+1)+" / 4":a?n.layout.arena.name:n.track.name,c=[["Süre",$a(s.time)],...s.bestLap?[["En iyi tur",$a(s.bestLap)]]:[],...a?[["İsabet",s.battleScore]]:[],["Jeton","+"+(t.reward+(i?.reward||0))]];let d="";s.mode==="challenge"&&(d=s.challengeSuccess?"Görev tamamlandı.":"Görev hedefi tamamlanmadı."),r&&(d=(t.newRecord?"Yeni kişisel rekor. ":"")+(s.medal?ch[s.medal]+" madalya.":"")),i&&(d=(i.trophy?ch[i.trophy]+" kupa. ":"")+i.points+" puan.");const h=s.standings.map(g=>[g.position,g.name,a?g.score:e?g.points:g.time?$a(g.time):g.eliminated?"Elendi":"Pistte",g.id===0]),u=i?.standings.map((g,v)=>[v+1,g.name,g.points,g.isPlayer]),f=[...t.achievements||[],...i?.achievements||[]];return'<section class="race-dialog" role="dialog" aria-modal="true" aria-labelledby="result-title"><div class="result-trophy">'+Ye(s.position<=3?"cup":"flag")+'</div><div class="eyebrow">'+St(l)+'</div><h2 id="result-title">'+St(o)+"</h2>"+(d?"<p>"+St(d)+"</p>":"")+'<div class="result-badges">'+c.map(([g,v])=>"<span>"+g+" <b>"+v+"</b></span>").join("")+"</div>"+(s.racers>1?x_(u||h,e?"Puan":a?"İsabet":"Finiş"):"")+(f.length?"<p>Başarım · "+St(f.join(", "))+"</p>":"")+'<div class="race-actions"><button class="race-action primary" data-race-action="'+(e&&!i?"next":"retry")+'">'+Ye("flag")+(e&&!i?"Sonraki etap":i?"Yeni kupa":"Tekrar yarış")+'</button><button class="race-action" data-race-action="home">'+Ye("home")+"Yarış merkezi</button></div></section>"}const te=n=>document.getElementById(n);let $t=null,ai=null,fs=null,we=null,Za=null,Fe=null,Ei=null,fl=0,Gn=0,ps=performance.now(),dh=!0,qs=!1,hh=0,uh=!1,fh=!1;const ph=te("app"),pl=te("race-screen"),ri=te("race-overlay"),mh=te("lobby"),ms=te("collection-menu"),Ja=te("collection-toggle"),Hn=new _v({settings:Ce.data.settings,onPause:gl,onBlur:()=>{$t&&$t.state!=="paused"&&bh()}});Hn.bindTouch(pl);const Ys=f_({root:te("panel-root"),home:Qa,startRace:tr,save:Ce,sound:n=>Te.sfx(n)});function ml(n){const t=te("notice");t.textContent=n,t.hidden=!1,clearTimeout(hh),hh=setTimeout(()=>t.hidden=!0,3500)}function gh(n){const t=n.settings;Te.configure(t),Hn.setSettings(t),ai?.setSettings(t),Ei?.setSettings({...t,shadows:"off"}),fs&&(fs.settings=t),document.body.classList.toggle("motionless",!!t.reducedMotion),te("balance").textContent=n.currency.toLocaleString("tr-TR"),te("sound-btn").innerHTML=Ye(t.mute?"muted":"volume");const e=t.mute?"Sesi aç":"Sesi kapat";te("sound-btn").title=e,te("sound-btn").setAttribute("aria-label",e),t.reducedMotion&&Fe&&gs()}function js(){ms.hidden=!0,Ja.setAttribute("aria-expanded","false")}function M_(n){if(js(),gs(),ps=performance.now(),n==="home"){Qa();return}Ys.open(n)&&(mh.inert=!0,document.querySelector(".masthead").inert=!0,document.querySelector(".lobby-footer").inert=!0)}function vh(){mh.inert=!1,document.querySelector(".masthead").inert=!1,document.querySelector(".lobby-footer").inert=!1}function _h(n,t){let e=te(n);if(!uh)try{return new hv(e,t)}catch{uh=!0;const i=e.cloneNode(!1);e.replaceWith(i),e=i}return new Pd(e,t)}function xh(n,t){if(!n)return;n.dispose();const e=te(t);e.replaceWith(e.cloneNode(!1))}function yh(){if($t||Ys.page||Fe||document.hidden)return;const n=te("attract-canvas");n.hidden=!1;try{Fe=new Il({mode:"quick",trackId:Pe[0].id,racers:4,laps:5,assist:!1,difficulty:"hard"}),Fe.countdown=0,Fe.state="racing",Ei=Ei||_h("attract-canvas",{...Ce.data.settings,shadows:"off",resolution:.75}),Ei.setRace(Fe),te("track-camera").title="Pist çizimine dön",te("track-camera").setAttribute("aria-pressed","true")}catch{gs(),dh=!1,ml("Pist kamerası açılamadı.")}}function gs(){Fe=null,te("attract-canvas").hidden=!0,te("track-camera").title="Pist kamerasını aç",te("track-camera").setAttribute("aria-pressed","false")}function Qa(){js(),Ys.close(),vh(),$t&&(Te.stopEngine(),Te.pause(!1),Te.music("menu")),Hn.setActive(!1),$t=null,fs=null,we=null,qs=!1,pl.hidden=!0,ph.hidden=!1,ri.hidden=!0,ri.replaceChildren(),xh(ai,"race-canvas"),ai=null,ps=performance.now()}function Mh(n){ri.innerHTML=n,ri.hidden=!1,ri.querySelector("button")?.focus({preventScroll:!0})}function bh(){!$t||$t.state==="finished"||$t.state==="paused"||($t.pause(),Te.pause(!0),Mh('<section class="race-dialog" role="dialog" aria-modal="true" aria-label="Yarış duraklatıldı"><div class="eyebrow">'+$t.track.name+'</div><h2>Duraklatıldı</h2><div class="race-actions"><button class="race-action primary" data-race-action="resume">'+Ye("play")+'Devam et</button><button class="race-action" data-race-action="retry">'+Ye("reset")+'Yeniden başlat</button><button class="race-action" data-race-action="home">'+Ye("home")+"Yarış merkezi</button></div></section>"))}function gl(){$t?.state==="paused"?($t.resume(),Te.pause(!1),ri.hidden=!0,te("race-canvas").focus({preventScroll:!0})):bh()}function tr(n={},t=!1){n.mode==="gp"&&!t?we=v_(oi.find(a=>a.id===n.cupId)||oi[0]):n.mode!=="gp"&&(we=null);const e=Ce.data.garage,i=Ce.data.settings,s={difficulty:"normal",laps:3,racers:8,speedClass:100,modifier:"standard",trackId:"coast",mode:"quick",...n,assist:i.assist,autoAccelerate:i.autoAccelerate,driverId:e.character,kartId:e.kart,build:{...e}};we&&(s.trackId=we.cup.tracks[we.stage]),s.mode==="time"&&(s.ghost=Ce.getGhost(s.trackId,s)),Za=s,qs=!1,Ys.close(),vh(),js(),gs(),xh(Ei,"attract-canvas"),Ei=null,ph.hidden=!0,pl.hidden=!1,ri.hidden=!0,ri.replaceChildren();try{$t=new Il(s),ai=ai||_h("race-canvas",i),ai.setRace($t),fs=new g_(te("race-hud"),$t,i,gl),Hn.setActive(!1),Hn.setActive(!0),fl=performance.now(),Gn=0,Te.stopEngine(),Te.pause(!1),Te.music(s.mode==="battle"?"battle":"race",$t.track.id),ai.render($t,1/60),te("race-canvas").focus({preventScroll:!0})}catch(a){console.error("Yarış başlatılamadı",a),Qa(),ml("Yarış başlatılamadı. Sayfayı yenileyerek tekrar dene.")}}function b_(){if(qs)return;qs=!0,Hn.setActive(!1),Te.stopEngine();const n=$t.result,t=Ce.recordRace(n,Za)||{reward:0};let e=null;if(we){const i=__(we,n.standings);we.stage===we.cup.tracks.length-1&&(e=Ce.recordCup(we.cup.id,i,0),we.closed=!0)}Te.music(n.position<=3?"victory":"results"),Mh(y_($t,t,we,e))}function Sh(n){requestAnimationFrame(Sh);const t=Math.min(.25,Math.max(0,(n-(fl||n))/1e3));if(fl=n,document.hidden)return;if(!$t){if(!Fe&&dh&&!Ys.page&&!Ce.data.settings.reducedMotion&&n-ps>48e3&&!fh&&yh(),Fe){if(Gn+=t,Gn<1/24)return;const a=Math.min(Gn,.2);Gn=0,Fe.update(a,Tl(Fe,Fe.player,a)),Fe.drainEvents(),Ei.render(Fe,a,{attract:!0}),Fe.state==="finished"&&(gs(),ps=n)}return}Gn+=t;const e=1/(Ce.data.settings.fps||60);if(Gn+5e-4<e)return;const i=Math.min(Gn,.25);Gn=0;const s=Hn.read();if($t.state!=="paused"){if(!qs){s.horn&&Te.sfx("horn",Ce.data.garage.horn),$t.update(i,s);for(const a of $t.drainEvents())Te.event(a),fs.event(a),a.type==="collision"&&Hn.vibrate(.5,130),a.type==="boost"&&Hn.vibrate(.22,90);fs.draw(i,1/(i||.016)),Te.engine($t.player.speed,$t.player.drift?$t.player.driftLevel||1:0,$t.player.boost),$t.state==="finished"&&b_()}ai.render($t,i,{lookBack:s.lookBack})}}async function S_(){kv(),Iv(),await Ce.ready,Ce.subscribe(gh),gh(Ce.data),Te.music("menu");const n=()=>{Te.unlock()};window.addEventListener("pointerdown",n,{once:!0}),window.addEventListener("keydown",n,{once:!0}),document.addEventListener("pointerdown",()=>{ps=performance.now()},{passive:!0}),document.addEventListener("keydown",e=>{ps=performance.now(),e.key==="Escape"&&!ms.hidden&&js()});const t=te("track-camera");t.setAttribute("aria-pressed","false"),t.onclick=()=>{fh=!0,Fe?gs():yh()},te("quick-start").onclick=()=>tr(),te("sound-btn").onclick=()=>Ce.updateSettings({mute:!Ce.data.settings.mute}),Ja.onclick=()=>{const e=ms.hidden;ms.hidden=!e,Ja.setAttribute("aria-expanded",String(e))},document.addEventListener("click",e=>{const i=e.target.closest("button");if(i?.dataset.open){Te.sfx("menu"),M_(i.dataset.open);return}!ms.hidden&&!Ja.contains(e.target)&&!ms.contains(e.target)&&js();const s=i?.dataset.raceAction;s&&(s==="resume"&&gl(),s==="home"&&Qa(),s==="retry"&&tr(Za,we&&!we.closed),s==="next"&&we&&!we.closed&&(we.stage++,tr(Za,!0)))}),requestAnimationFrame(Sh)}S_().catch(n=>{console.error(n),ml("Oyun yüklenemedi. Sayfayı yenileyerek tekrar dene.")})})();
