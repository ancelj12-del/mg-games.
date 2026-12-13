const $=id=>document.getElementById(id);
const img=n=>n.startsWith('http')?n:'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(n);
let points=+(localStorage.mgPts||0),current=null,level='facil',index=0,score=0,used=[],wildcards=5,gridAnswers={};
const games=[
 ['guess','🕵️','Adivina al jugador','Descubre al futbolista con pistas.','quiz'],
 ['clubs','🧩','Adivina por sus clubes','Identifica al jugador por su trayectoria.','quiz'],
 ['trivia','🧠','Trivia futbolera','Historia, clubes, selecciones y jugadores.','quiz'],
 ['marker','🏟️','¿Recuerdas el marcador?','Años, resultados, goleadores y partidos históricos.','quiz'],
 ['fifa','🎮','Qué tanto sabes de FIFA','De FIFA 15 a EA SPORTS FC 26: cartas, TOTY y modos.','quiz'],
 ['grid','🔲','Football Grid','Completa la cuadrícula con jugadores que compartieron clubes.','quiz'],
 ['wheel','🎡','Ruleta de retos','Desafíos futboleros al azar.','fun']
];
const players=[
 {name:'Lionel Messi',clubs:['Barcelona','PSG','Inter Miami'],clues:['Es argentino.','Ganó el Mundial de 2022.','Fue leyenda del Barcelona.'],image:'Lionel Messi 20180626.jpg'},
 {name:'Cristiano Ronaldo',clubs:['Sporting CP','Manchester United','Real Madrid','Juventus','Al Nassr'],clues:['Es portugués.','Ganó cinco Balones de Oro.','Jugó en Real Madrid, Manchester United y Juventus.'],image:'Cristiano Ronaldo 2018.jpg'},
 {name:'Neymar Jr.',clubs:['Santos','Barcelona','Paris Saint-Germain','Al-Hilal'],clues:['Es brasileño.','Formó parte de la MSN.','Jugó en Santos, Barcelona y PSG.'],image:'Neymar 2018.jpg'},
 {name:'Kylian Mbappé',clubs:['Monaco','Paris Saint-Germain','Real Madrid'],clues:['Es francés.','Fue campeón del mundo en 2018.','Jugó en Monaco y PSG.'],image:'Kylian Mbappé 2019.jpg'},
 {name:'Erling Haaland',clubs:['Molde','Salzburg','Borussia Dortmund','Manchester City'],clues:['Es noruego.','Es delantero centro.','Destacó en Dortmund y Manchester City.'],image:'Erling Haaland 2023.jpg'},
 {name:'Andrés Iniesta',clubs:['Barcelona','Vissel Kobe','Emirates Club'],clues:['Es español.','Marcó en la final del Mundial 2010.','Fue figura del Barcelona.'],image:'Andres Iniesta 2012.jpg'},
 {name:'Sergio Ramos',clubs:['Sevilla','Real Madrid','Paris Saint-Germain','Monterrey'],clues:['Es español.','Es defensa central.','Fue capitán del Real Madrid.'],image:'Sergio Ramos 2017.jpg'},
 {name:'Luis Suárez',clubs:['Ajax','Liverpool','Barcelona','Atlético de Madrid','Inter Miami'],clues:['Es uruguayo.','Compartió delantera con Messi y Neymar.','Jugó en Ajax, Liverpool y Barcelona.'],image:'Luis Suarez 2018.jpg'}
];
const pools={
 facil:[
 ['¿Qué selección ganó el Mundial de Qatar 2022?',['Argentina','Francia','Brasil','Croacia'],0,'Argentina ganó la final ante Francia.'],
 ['¿Qué club juega en Anfield?',['Liverpool','Chelsea','Arsenal','Everton'],0,'Anfield es el estadio histórico del Liverpool.'],
 ['¿Qué país tiene cinco Mundiales masculinos?',['Alemania','Brasil','Italia','Argentina'],1,'Brasil es la selección más laureada, con cinco títulos.'],
 ['¿De qué país es Kylian Mbappé?',['España','Francia','Bélgica','Portugal'],1,'Mbappé es internacional francés.'],
 ['¿Qué club es conocido como los merengues?',['Barcelona','Real Madrid','Atlético','Valencia'],1,'Los merengues es un apodo del Real Madrid.'],
 ['¿Quién es conocido como CR7?',['Cristiano Ronaldo','Ronaldo Nazário','Rivaldo','Ronaldinho'],0,'CR7 es el apodo de Cristiano Ronaldo.'],
 ['¿Qué selección ganó el Mundial de 2018?',['Croacia','Francia','Alemania','Brasil'],1,'Francia venció a Croacia en la final.'],
 ['¿Qué equipo juega en el Camp Nou?',['Real Madrid','Barcelona','Sevilla','Valencia'],1,'El Camp Nou es el estadio del FC Barcelona.'],
 ['¿De qué país es Lionel Messi?',['Uruguay','Argentina','Chile','Brasil'],1,'Messi nació en Rosario, Argentina.'],
 ['¿Qué torneo juegan las selecciones europeas cada cuatro años?',['Copa América','Eurocopa','Libertadores','FA Cup'],1,'La Eurocopa reúne a selecciones nacionales de Europa.'],
 ['¿Qué posición suele llevar el número 1?',['Portero','Delantero','Extremo','Central'],0,'El número 1 se asocia tradicionalmente al guardameta.'],
 ['¿Qué club juega en Old Trafford?',['Manchester City','Manchester United','Liverpool','Arsenal'],1,'Old Trafford es la casa del Manchester United.'],
 ['¿Qué selección ganó el Mundial femenino 2023?',['Inglaterra','España','Suecia','Estados Unidos'],1,'España ganó su primer Mundial femenino en 2023.'],
 ['¿Cuántos jugadores por equipo hay en cancha al iniciar un partido?',['9','10','11','12'],2,'Cada equipo inicia con once jugadores.'],
 ['¿Qué país organiza la Liga MX?',['España','México','Argentina','Colombia'],1,'La Liga MX es la máxima categoría del fútbol mexicano.']
 ],
 medio:[
 ['¿En qué año España ganó su primer Mundial masculino?',['2006','2010','2014','2018'],1,'España ganó el Mundial de Sudáfrica 2010.'],
 ['¿Qué equipo ganó la Champions 2014-15?',['Barcelona','Juventus','Real Madrid','Bayern'],0,'Barcelona venció 3-1 a Juventus en Berlín.'],
 ['¿Quién marcó el gol decisivo de España en la final del Mundial 2010?',['Xavi','David Villa','Andrés Iniesta','Fernando Torres'],2,'Iniesta anotó en la prórroga ante Países Bajos.'],
 ['¿Qué club ganó la Champions 2022-23?',['Inter','Manchester City','Real Madrid','Bayern'],1,'Manchester City venció al Inter en Estambul.'],
 ['¿En qué año Leicester City ganó la Premier League?',['2014','2015','2016','2017'],2,'Leicester conquistó la Premier 2015-16.'],
 ['¿Qué selección ganó la Euro 2024?',['Inglaterra','España','Francia','Italia'],1,'España venció a Inglaterra en la final.'],
 ['¿Qué club fichó a Luis Suárez procedente del Liverpool en 2014?',['Real Madrid','Barcelona','Atlético','PSG'],1,'Suárez llegó al Barcelona en 2014.'],
 ['¿En qué estadio se jugó la final del Mundial 2014?',['Maracaná','Wembley','Azteca','Olímpico de Roma'],0,'La final se disputó en el Maracaná, Río de Janeiro.'],
 ['¿Qué país fue subcampeón del Mundial 2018?',['Bélgica','Croacia','Inglaterra','Brasil'],1,'Croacia perdió la final ante Francia.'],
 ['¿Qué equipo eliminó al Barcelona en semifinales de Champions 2010?',['Inter','Chelsea','Arsenal','Manchester United'],0,'Inter avanzó tras superar al Barcelona.'],
 ['¿Quién entrenó al Barcelona en la temporada del triplete 2014-15?',['Luis Enrique','Pep Guardiola','Tito Vilanova','Ronald Koeman'],0,'Luis Enrique dirigió al equipo del triplete.'],
 ['¿Qué selección ganó la Copa América 2021?',['Brasil','Argentina','Chile','Uruguay'],1,'Argentina venció a Brasil en el Maracaná.'],
 ['¿Qué club ganó la Champions 2004?',['Porto','Mónaco','Milan','Deportivo'],0,'Porto derrotó al Mónaco en la final.'],
 ['¿Qué equipo ganó la Euro 2016?',['Francia','Portugal','Alemania','Gales'],1,'Portugal venció a Francia en la final.'],
 ['¿Qué selección ganó el Mundial de 2006?',['Francia','Italia','Alemania','Brasil'],1,'Italia venció a Francia en penales.']
 ],
 dificil:[
 ['¿En qué año se disputó la final de Champions entre Inter y Bayern en Madrid?',['2009','2010','2011','2012'],1,'La final de 2010 se jugó en el Santiago Bernabéu.'],
 ['¿Quién anotó los dos goles del Inter en la final de Champions 2010?',['Eto’o','Milito','Sneijder','Pandev'],1,'Diego Milito marcó ambos goles ante Bayern.'],
 ['¿Qué equipo perdió la final de Champions 2008 ante Manchester United?',['Chelsea','Liverpool','Barcelona','Arsenal'],0,'Manchester United venció al Chelsea en penales.'],
 ['¿Quién marcó el gol del título de Alemania en la final del Mundial 2014?',['Müller','Klose','Götze','Kroos'],2,'Mario Götze anotó en la prórroga.'],
 ['¿Qué club ganó la primera edición de la Premier League (1992-93)?',['Arsenal','Manchester United','Blackburn','Liverpool'],1,'Manchester United fue el primer campeón de la era Premier League.'],
 ['¿Contra quién ganó Porto la final de Champions 2004?',['Mónaco','Milan','Deportivo','Chelsea'],0,'Porto venció al Mónaco por 3-0.'],
 ['¿Qué selección eliminó a Brasil en cuartos del Mundial 2006?',['Italia','Francia','Alemania','Portugal'],1,'Francia ganó 1-0 con gol de Thierry Henry.'],
 ['¿Quién fue el máximo goleador del Mundial 2014?',['Messi','Müller','James Rodríguez','Neymar'],2,'James Rodríguez terminó con seis goles.'],
 ['¿Qué equipo remontó un 3-0 global ante Barcelona en Champions 2017?',['Roma','Liverpool','Juventus','Chelsea'],0,'Roma avanzó por goles de visitante tras ganar 3-0 la vuelta.'],
 ['¿En qué año ganó Grecia la Eurocopa?',['2000','2004','2008','2012'],1,'Grecia sorprendió al ganar la Euro 2004.'],
 ['¿Quién anotó el gol más rápido de una final de Mundial masculino?',['Pelé','Johan Neeskens','Zidane','Ronaldo'],1,'Neeskens marcó de penal para Países Bajos en 1974.'],
 ['¿Qué club ganó la Copa de Europa 1992?',['Barcelona','Sampdoria','Milan','Ajax'],0,'Barcelona ganó su primera Copa de Europa en Wembley.'],
 ['¿Qué selección perdió la final del Mundial 1998?',['Brasil','Italia','Alemania','Países Bajos'],0,'Francia venció a Brasil en la final.'],
 ['¿Qué equipo ganó la Champions 2012 tras vencer al Bayern en Múnich?',['Chelsea','Real Madrid','Dortmund','Barcelona'],0,'Chelsea ganó en penales en el Allianz Arena.'],
 ['¿Quién entrenaba al Inter campeón de Champions 2010?',['Rafa Benítez','José Mourinho','Roberto Mancini','Antonio Conte'],1,'José Mourinho dirigió al Inter campeón.']
 ]
};
const fifaQuestions=[
 ['¿En qué edición apareció por primera vez el modo The Journey?',['FIFA 16','FIFA 17','FIFA 18','FIFA 19'],1,'The Journey debutó en FIFA 17.'],
 ['¿Qué edición introdujo FUT Champions Weekend League?',['FIFA 16','FIFA 17','FIFA 18','FIFA 20'],1,'FUT Champions llegó en FIFA 17.'],
 ['¿Qué edición fue la última en llamarse FIFA antes del cambio de marca?',['FIFA 22','FIFA 23','EA SPORTS FC 24','FIFA 21'],1,'FIFA 23 fue la última entrega con la marca FIFA.'],
 ['¿Qué juego estrenó la marca EA SPORTS FC?',['FIFA 23','FC 24','FC 25','FIFA 22'],1,'EA SPORTS FC 24 inició la nueva marca.'],
 ['¿En qué FIFA debutó Volta Football?',['FIFA 19','FIFA 20','FIFA 21','FIFA 22'],1,'Volta debutó en FIFA 20.'],
 ['¿En qué FIFA llegó el modo carrera de Alex Hunter?',['FIFA 16','FIFA 17','FIFA 18','FIFA 19'],1,'The Journey debutó en FIFA 17.'],
 ['¿Qué edición incluyó por primera vez fútbol femenino de selecciones?',['FIFA 14','FIFA 16','FIFA 18','FIFA 20'],1,'FIFA 16 incorporó selecciones nacionales femeninas.'],
 ['¿Cuál fue la edición de 2020?',['FIFA 19','FIFA 20','FIFA 21','FIFA 22'],1,'FIFA 20 se lanzó en 2019.'],
 ['¿Qué edición salió en 2021?',['FIFA 20','FIFA 21','FIFA 22','FIFA 23'],1,'FIFA 21 fue la entrega de esa temporada.'],
 ['¿Qué edición salió en 2022?',['FIFA 21','FIFA 22','FIFA 23','FC 24'],1,'FIFA 22 se lanzó en 2021, para la temporada 2021-22.'],
 ['¿Qué edición tuvo a Mbappé como figura de portada?',['FIFA 18','FIFA 19','FIFA 21','FIFA 23'],2,'Mbappé fue portada global de FIFA 21.'],
 ['¿Qué edición tuvo a Jude Bellingham en portada estándar?',['FIFA 23','FC 24','FC 25','FC 26'],2,'Bellingham fue una de las figuras de portada de FC 25.'],
 ['¿Cómo se llama el modo de cartas de Ultimate Team?',['MyClub','Ultimate Team','Dream Team','Pro Clubs'],1,'Ultimate Team permite crear plantillas con cartas.'],
 ['¿Qué significan las siglas TOTY?',['Team of the Year','Team of Youth','Tournament of Year','Team of Yesterday'],0,'TOTY significa Team of the Year.'],
 ['¿Qué edición fue la primera de la saga con nombre EA SPORTS FC?',['FC 24','FC 25','FC 26','FIFA 23'],0,'FC 24 fue la primera entrega tras el cambio de nombre.']
];
const markerExtra=[
 ['¿En qué año se jugó la final del Mundial entre España y Países Bajos?',['2006','2010','2014','2018'],1,'La final se disputó en 2010.'],
 ['¿Quién marcó el segundo gol del Inter en la semifinal de vuelta contra Barcelona en 2010?',['Diego Milito','Goran Pandev','Wesley Sneijder','Maicon'],0,'Milito marcó el gol del Inter en la ida; en la vuelta no anotó el Inter.'],
 ['¿Qué equipo ganó la final de Champions 2005 tras remontar ante Milan?',['Liverpool','Chelsea','Porto','Barcelona'],0,'Liverpool remontó y ganó en penales en Estambul.'],
 ['¿En qué año ocurrió el 6-1 del Barcelona al PSG?',['2015','2016','2017','2018'],2,'La remontada ocurrió en marzo de 2017.'],
 ['¿Quién anotó el gol decisivo en la final de Champions 1999?',['Teddy Sheringham','Ole Gunnar Solskjær','David Beckham','Ryan Giggs'],1,'Solskjær marcó el gol de la victoria del Manchester United.'],
 ['¿Qué año ganó Tigres su primer título de Liga MX en la era de torneos cortos?',['2011','2013','2015','2017'],0,'Tigres ganó el Apertura 2011.'],
 ['¿Contra qué equipo ganó Tigres la final del Clausura 2023?',['América','Chivas','Pachuca','Monterrey'],1,'Tigres remontó ante Chivas y ganó el título.'],
 ['¿Quién anotó el gol del empate de Tigres en la final de vuelta del Clausura 2023?',['André-Pierre Gignac','Sebastián Córdova','Guido Pizarro','Fernando Gorriarán'],1,'Córdova marcó el empate que llevó el partido a la prórroga.'],
 ['¿Quién marcó el gol del título de Tigres en la final del Clausura 2023?',['Guido Pizarro','Nahuel Guzmán','Fernando Gorriarán','André-Pierre Gignac'],2,'Gorriarán anotó el gol que puso el 3-2 en la prórroga.'],
 ['¿En qué año se jugó la final de Champions 2012 entre Chelsea y Bayern?',['2010','2011','2012','2013'],2,'La final se jugó en mayo de 2012.'],
 ['¿Qué equipo ganó el Mundial de Clubes 2023?',['Fluminense','Manchester City','Real Madrid','Al Ahly'],1,'Manchester City venció a Fluminense en la final.'],
 ['¿En qué año se disputó el famoso 7-1 de Alemania a Brasil?',['2010','2012','2014','2018'],2,'Ocurrió en la semifinal del Mundial 2014.'],
 ['¿Quién marcó el gol de la victoria de Argentina en la final del Mundial 2022?',['Messi','Di María','Montiel','Álvarez'],2,'Gonzalo Montiel convirtió el penal decisivo.'],
 ['¿Qué año ganó el Leicester la Premier League?',['2015','2016','2017','2018'],1,'La temporada histórica fue 2015-16.'],
 ['¿En qué año se jugó la final de Champions 2023 entre City e Inter?',['2021','2022','2023','2024'],2,'La final se jugó en Estambul en 2023.']
];
const fifaYears=['FIFA 15','FIFA 16','FIFA 17','FIFA 18','FIFA 19','FIFA 20','FIFA 21','FIFA 22','FIFA 23','FC 24','FC 25','FC 26'];
function update(){ $('total').textContent=points;localStorage.mgPts=points; }
function award(n){points+=n;update();}
function open(html){$('content').innerHTML=html;$('modal').classList.remove('hidden');}
function closeGame(){$('modal').classList.add('hidden');}
function header(t,d){return '<p class="eyebrow">MG GAMES · RETOS FUTBOLEROS</p><h2>'+t+'</h2><p class="muted">'+d+'</p>';}
function render(list=games){$('grid').innerHTML=list.map(g=>'<article class="card" onclick="start(\''+g[0]+'\')"><div class="ico">'+g[1]+'</div><div class="tag">'+(g[4]==='quiz'?'🧠 PREGUNTAS':'⚡ RETOS')+'</div><h3>'+g[2]+'</h3><p>'+g[3]+'</p><button type="button">VER JUEGO →</button></article>').join('');}
function filter(k,b){document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');render(k==='all'?games:games.filter(g=>g[4]===k));}
function showRecords(){open(header('🏆 TUS RÉCORDS','Tu progreso en MG GAMES')+'<div class="box big"><h3>'+points+' puntos</h3></div>');}
function start(id){current=id;const g=games.find(x=>x[0]===id);if(!g)return;open(header(g[1]+' '+g[2],g[3])+'<div class="box"><h3>¿Cómo se juega?</h3><p class="muted">'+description(id)+'</p><h3>Comodines · 5 por partida</h3><p class="muted">💡 Pista: revela una ayuda · ✂️ 50/50: elimina dos opciones · 🖼️ Imagen: muestra una referencia visual · 📚 Dato: aporta contexto · 🧠 Experto: da una pista más concreta. Cada comodín se puede usar una vez por partida.</p><h3>Elige dificultad</h3><div class="levels"><button class="level selected" onclick="chooseLevel(\'facil\',this)">Fácil</button><button class="level" onclick="chooseLevel(\'medio\',this)">Medio</button><button class="level" onclick="chooseLevel(\'dificil\',this)">Difícil</button></div><button class="primary" onclick="begin()">JUGAR AHORA ⚽</button></div>');}
function description(id){return ({trivia:'Responde preguntas de fútbol sobre clubes, selecciones, jugadores y torneos.',marker:'Responde sobre partidos: año, marcador, goleadores, estadio y competición. Algunas preguntas son de memoria futbolera.',fifa:'Pon a prueba tu memoria de FIFA 15 a FC 26: ediciones, portadas, modos y cartas especiales.',grid:'Completa las nueve casillas. Cada casilla cruza dos clubes: escribe un jugador que haya pertenecido a ambos. No repitas jugadores en la misma cuadrícula.',clubs:'Observa los escudos y la trayectoria de clubes del jugador y elige su nombre.',guess:'Lee pistas progresivas e identifica al futbolista antes de revelar todas.',wheel:'Recibe un reto futbolero al azar y complétalo.'})[id]||'Completa el reto y suma puntos.';}
function chooseLevel(l,b){level=l;document.querySelectorAll('.level').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');}
function begin(){index=0;score=0;wildcards=5;used=[];if(current==='grid')return footballGrid();if(current==='clubs')return clubs();if(current==='guess')return guess();if(current==='wheel')return wheel();let bank=current==='fifa'?fifaQuestions:current==='marker'?pools[level].concat(markerExtra):pools[level];if(current==='trivia')bank=pools[level];bank=bank.slice().sort(()=>Math.random()-.5).slice(0,15);askQuestions(bank);}
function askQuestions(bank){if(index>=bank.length){award(score*10);open(header('¡RONDA TERMINADA!','Dificultad '+level)+'<div class="box big">🏆<h2>'+score+'/15</h2><p>'+score*10+' puntos</p><button class="primary" onclick="start(current)">Volver a jugar</button></div>');return;}const q=bank[index];window.activeBank=bank;window.activeQuestion=q;let opts=q[1];open(header('Pregunta '+(index+1)+' de 15 · '+level,'Comodines disponibles: '+wildcards)+'<div class="box"><div class="bar"><span>⚽ '+(current==='fifa'?'QUÉ TANTO SABES DE FIFA':current==='marker'?'¿RECUERDAS EL MARCADOR?':'TRIVIA FUTBOLERA')+'</span><span>⭐ '+score+' correctas</span></div><h3>'+q[0]+'</h3><div class="options">'+opts.map((o,i)=>'<button class="option" onclick="answerQ('+i+')">'+String.fromCharCode(65+i)+'. '+o+'</button>').join('')+'</div><div class="wildcards"><button onclick="wild(\'pista\')">💡 Pista</button><button onclick="wild(\'50/50\')">✂️ 50/50</button><button onclick="wild(\'imagen\')">🖼️ Imagen</button><button onclick="wild(\'dato\')">📚 Dato</button><button onclick="wild(\'experto\')">🧠 Experto</button></div><p id="hint" class="muted"></p><div id="feedback"></div></div>');}
function wild(type){if(wildcards<=0||used.includes(type)){document.getElementById('hint').textContent='Ese comodín ya se usó o no quedan comodines.';return;}used.push(type);wildcards--;let q=window.activeQuestion;let msg=type==='50/50'?'Se eliminaron dos opciones incorrectas.':type==='pista'?'Pista: piensa en el contexto histórico y la época del acontecimiento.':type==='imagen'?'Referencia visual: '+(current==='fifa'?'piensa en el diseño y época de las cartas especiales.':'recuerda el torneo y sus protagonistas.') :type==='dato'?'Dato: '+q[3]:'Pista experta: la respuesta está relacionada con '+q[1][q[2]]+'.';document.getElementById('hint').textContent=msg;if(type==='50/50'){let wrong=[...document.querySelectorAll('.option')].map((b,i)=>i).filter(i=>i!==q[2]).slice(0,2);wrong.forEach(i=>{let b=document.querySelectorAll('.option')[i];b.disabled=true;b.style.opacity='.25';});}document.querySelector('.bar').lastElementChild.textContent='🃏 '+wildcards+' comodines';}
function answerQ(i){let q=window.activeQuestion;document.querySelectorAll('.option').forEach((b,j)=>{b.disabled=true;if(j===q[2])b.style.borderColor='#66e0a3';});if(i===q[2]){score++;document.getElementById('feedback').innerHTML='<p class="feedback">¡Correcto!</p>';}else document.getElementById('feedback').innerHTML='<p class="feedback">Respuesta correcta: '+q[1][q[2]]+'</p>';document.getElementById('feedback').innerHTML+='<p class="muted">'+q[3]+'</p><button class="primary" onclick="index++;askQuestions(window.activeBank)">SIGUIENTE →</button>';}
function clubs(){const p=players[Math.floor(Math.random()*players.length)];const opts=[p.name,...players.filter(x=>x!==p).sort(()=>Math.random()-.5).slice(0,3).map(x=>x.name)].sort(()=>Math.random()-.5);open(header('🧩 ADIVINA POR SUS CLUBES','Elige el futbolista que pasó por todos estos equipos.')+'<div class="box"><div class="club-logos">'+p.clubs.map(c=>'<span class="club-chip">'+c+'</span>').join('')+'</div><div class="options">'+opts.map(n=>'<button class="option" onclick="clubAnswer(\''+n+'\',\''+p.name+'\',\''+p.image+'\')">'+n+'</button>').join('')+'</div><div id="feedback"></div><div id="reveal"></div></div>');}
function clubAnswer(n,c,photo){if(n===c)award(15);$('feedback').textContent=n===c?'¡Correcto! +15 puntos':'La respuesta era '+c;$('reveal').innerHTML='<img class="answer-image" src="'+img(photo)+'" alt="'+c+'"><button class="primary" onclick="clubs()">Otro jugador</button>';}
function guess(){let p=players[Math.floor(Math.random()*players.length)],i=0;window.guessData={p,i};open(header('🕵️ ADIVINA AL JUGADOR','Usa las pistas para descubrir quién es.')+'<div class="box"><p id="clue">'+p.clues[0]+'</p><button class="secondary" onclick="nextHint()">Siguiente pista</button><div class="options">'+[p.name,...players.filter(x=>x!==p).sort(()=>Math.random()-.5).slice(0,3).map(x=>x.name)].sort(()=>Math.random()-.5).map(n=>'<button class="option" onclick="guessAnswer(\''+n+'\')">'+n+'</button>').join('')+'</div><div id="feedback"></div><div id="reveal"></div></div>');}
function nextHint(){let s=window.guessData;s.i=Math.min(s.i+1,2);$('clue').textContent=s.p.clues[s.i];}
function guessAnswer(n){let p=window.guessData.p;if(n===p.name)award(20);$('feedback').textContent=n===p.name?'¡Lo adivinaste! +20 puntos':'Era '+p.name;$('reveal').innerHTML='<img class="answer-image" src="'+img(p.image)+'" alt="'+p.name+'"><button class="primary" onclick="guess()">Siguiente jugador</button>';}
const grids=[
 {top:['Barcelona','Manchester City','Real Madrid'],left:['Paris Saint-Germain','Liverpool','Juventus'],answers:[['Messi'],['Dani Alves'],['Neymar'],['Xavi'],['Thierry Henry'],['Cristiano Ronaldo'],['Neymar'],['Dani Alves'],['Cristiano Ronaldo']]},
 {top:['Barcelona','Liverpool','Bayern Múnich'],left:['Real Madrid','Manchester United','Juventus'],answers:[['Luis Suárez'],['Thierry Henry'],['Coutinho'],['Cristiano Ronaldo'],['Cristiano Ronaldo'],['Di María'],['Dani Alves'],['Cristiano Ronaldo'],['Douglas Costa']]}
];
function footballGrid(){let g=grids[Math.floor(Math.random()*grids.length)];window.grid=g;gridAnswers={};let html=header('🔲 FOOTBALL GRID','Cada casilla cruza el club de arriba con el de la izquierda. Escribe un jugador que haya jugado en ambos.')+'<div class="grid-clubs"><div></div>'+g.top.map(c=>'<b>'+c+'</b>').join('')+g.left.map((c,r)=>'<b>'+c+'</b>'+g.top.map((t,col)=>'<div class="grid-cell"><input id="cell'+(r*3+col)+'" placeholder="Jugador" autocomplete="off"></div>').join('')).join('')+'</div><p class="muted">Completa las nueve casillas. No repitas nombres.</p><button class="primary" onclick="checkGrid()">COMPROBAR</button><div id="gridResult"></div>';open(html);}
function checkGrid(){let g=window.grid,correct=0;g.answers.forEach((a,i)=>{let v=$('cell'+i).value.trim().toLowerCase();if(v&&a.some(n=>n.toLowerCase()===v)){correct++;$('cell'+i).style.borderColor='#66e0a3';}else $('cell'+i).style.borderColor='#ff7676';});if(correct)award(correct*5);$('gridResult').innerHTML='<p class="feedback">'+correct+'/9 respuestas aceptadas · +'+correct*5+' puntos</p><button class="secondary" onclick="footballGrid()">Otra cuadrícula</button>';}
function wheel(){let tasks=['Nombra cinco campeones del mundo.','Menciona tres jugadores que hayan jugado en Barcelona y PSG.','Nombra cuatro estadios europeos.','Di cinco clubes de la Liga MX.','Menciona tres ganadores del Balón de Oro.','Nombra cuatro selecciones sudamericanas.'];open(header('🎡 RULETA DE RETOS','Desafío al azar')+'<div class="box big">🎡<h3>'+tasks[Math.floor(Math.random()*tasks.length)]+'</h3><button class="primary" onclick="wheel()">OTRO RETO</button><button class="secondary" onclick="award(5)">¡RETO COMPLETADO! +5</button></div>');}
render();update();