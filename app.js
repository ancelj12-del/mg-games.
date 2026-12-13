const $=id=>document.getElementById(id);
const img=n=>n.startsWith('http')?n:'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(n);
let points=+(localStorage.mgPts||0),current=null,level='facil',index=0,score=0,used=[],wildcards={pista:2,'50/50':2,imagen:2},gridAnswers={},gridDeck=[];
const games=[
 ['guess','🕵️','Adivina al jugador','Descubre al futbolista con pistas.','quiz'],
 ['clubs','🧩','Adivina por sus clubes','Identifica al jugador por su trayectoria.','quiz'],
 ['trivia','🧠','Trivia futbolera','Historia, clubes, selecciones y jugadores.','quiz'],
 ['marker','🏟️','¿Recuerdas el marcador?','Años, resultados, goleadores y partidos históricos.','quiz'],
 ['fifa','🎮','Qué tanto sabes de FIFA','De FIFA 15 a EA SPORTS FC 26: cartas, TOTY y modos.','quiz'],
 ['grid','🔲','Football Grid','Completa la cuadrícula con jugadores que compartieron clubes.','quiz'],
 ['nationality','🌍','Adivina el club por sus nacionalidades','Reconoce al equipo por las banderas de su once y su formación.','quiz'],
 ['country','🗺️','Adivina el país por sus clubes','Descubre la nacionalidad usando únicamente escudos de clubes.','quiz']
];
const players=[
 {name:'Lionel Messi',clubs:['Barcelona','PSG','Inter Miami'],clues:['Es argentino.','Ganó el Mundial de 2022.','Fue leyenda del Barcelona.'],hardClues:['Ganó ocho Balones de Oro, más que cualquier otro futbolista.','Marcó cinco goles en un mismo Mundial, en Qatar 2022.','Debutó con el primer equipo del Barcelona en 2004.'],image:'Lionel Messi 20180626.jpg'},
 {name:'Cristiano Ronaldo',clubs:['Sporting CP','Manchester United','Real Madrid','Juventus','Al Nassr'],clues:['Es portugués.','Ganó cinco Balones de Oro.','Jugó en Real Madrid, Manchester United y Juventus.'],hardClues:['Es el máximo goleador histórico de la Champions League.','Ganó la Eurocopa 2016 con Portugal.','Fue el primer jugador en marcar en cinco Mundiales masculinos.'],image:'Cristiano Ronaldo 2018.jpg'},
 {name:'Neymar Jr.',clubs:['Santos','Barcelona','Paris Saint-Germain','Al-Hilal'],clues:['Es brasileño.','Formó parte de la MSN.','Jugó en Santos, Barcelona y PSG.'],hardClues:['Es el máximo goleador histórico de la selección brasileña masculina.','Marcó el gol que dio a Brasil el oro olímpico en Río 2016.','Fue fichado por el PSG en 2017 en el traspaso más caro de la historia.'],image:'Neymar 2018.jpg'},
 {name:'Kylian Mbappé',clubs:['Monaco','Paris Saint-Germain','Real Madrid'],clues:['Es francés.','Fue campeón del mundo en 2018.','Jugó en Monaco y PSG.'],hardClues:['Marcó un hat-trick en la final del Mundial de Qatar 2022.','Fue el máximo goleador del Mundial 2022 con ocho tantos.','Debutó profesionalmente con el primer equipo de Monaco.'],image:'Kylian Mbappé 2019.jpg'},
 {name:'Erling Haaland',clubs:['Molde','Salzburg','Borussia Dortmund','Manchester City'],clues:['Es noruego.','Es delantero centro.','Destacó en Dortmund y Manchester City.'],hardClues:['Marcó cinco goles en un partido de Champions contra Leipzig en 2023.','Estableció el récord de goles en una temporada de Premier League de 38 partidos.','Antes de llegar a Dortmund jugó en Salzburg.'],image:'Erling Haaland 2023.jpg'},
 {name:'Andrés Iniesta',clubs:['Barcelona','Vissel Kobe','Emirates Club'],clues:['Es español.','Marcó en la final del Mundial 2010.','Fue figura del Barcelona.'],hardClues:['Marcó el gol decisivo de la final del Mundial 2010 ante Países Bajos.','Fue elegido mejor jugador de la Eurocopa 2012.','Su último club antes de retirarse fue Emirates Club.'],image:'Andres Iniesta 2012.jpg'},
 {name:'Sergio Ramos',clubs:['Sevilla','Real Madrid','Paris Saint-Germain','Monterrey'],clues:['Es español.','Es defensa central.','Fue capitán del Real Madrid.'],hardClues:['Marcó el gol del empate en la final de Champions de 2014 en el minuto 93.','Es el defensa con más goles en la historia de la selección española.','Ganó cuatro Champions League con el Real Madrid.'],image:'Sergio Ramos 2017.jpg'},
 {name:'Luis Suárez',clubs:['Ajax','Liverpool','Barcelona','Atlético de Madrid','Inter Miami'],clues:['Es uruguayo.','Compartió delantera con Messi y Neymar.','Jugó en Ajax, Liverpool y Barcelona.'],hardClues:['Ganó la Bota de Oro europea en 2014 y 2016.','Fue máximo goleador de la Premier League 2013-14 con Liverpool.','Marcó 59 goles en su primera temporada con Barcelona.'],image:'Luis Suarez 2018.jpg'}
];

players.push(
{name:'Zinedine Zidane',clubs:['Juventus','Real Madrid'],clues:['Es francés.','Ganó el Mundial de 1998.','Jugó en Juventus y Real Madrid.'],hardClues:['Fue expulsado en una final de Copa del Mundo.','Ganó la Champions como entrenador y como jugador.','Su volea en Glasgow decidió una final europea.'],image:'Zinedine Zidane 2006.jpg'},
{name:'Ronaldo Nazário',clubs:['Barcelona','Inter','Real Madrid','Milan'],clues:['Es brasileño.','Le apodaban El Fenómeno.','Jugó en Barcelona, Inter y Real Madrid.'],hardClues:['Ganó dos veces el Mundial.','Marcó dos goles en la final de Corea-Japón 2002.','Fue Pichichi en su única temporada con el Barcelona.'],image:'Ronaldo 2002.jpg'},
{name:'Luis Figo',clubs:['Barcelona','Real Madrid','Inter'],clues:['Es portugués.','Ganó el Balón de Oro en 2000.','Pasó del Barcelona al Real Madrid.'],hardClues:['Su traspaso provocó una de las mayores polémicas del Clásico.','Ganó el Balón de Oro en el año 2000.','También jugó en Sporting e Inter.'],image:'Luis Figo 2009.jpg'},
{name:'Samuel Eto’o',clubs:['Barcelona','Inter','Chelsea'],clues:['Es camerunés.','Ganó dos Champions seguidas con clubes distintos.','Fue delantero del Barcelona y del Inter.'],hardClues:['Ganó la Champions 2009 con Barcelona y 2010 con Inter.','Fue parte del equipo del triplete de Mourinho.','Comenzó su carrera europea en el Real Madrid, aunque no se consolidó allí.'],image:'Samuel Eto’o 2011.jpg'},
{name:'Ronaldinho',clubs:['Barcelona','Paris Saint-Germain','Milan'],clues:['Es brasileño.','Ganó el Balón de Oro en 2005.','Brilló en Barcelona y PSG.'],hardClues:['Fue campeón del mundo en 2002.','Su gol de tiro libre ante Inglaterra llegó en cuartos del Mundial 2002.','Ganó la Champions 2006 con el Barcelona.'],image:'Ronaldinho 2006.jpg'},
{name:'Thierry Henry',clubs:['Arsenal','Barcelona','Juventus'],clues:['Es francés.','Fue figura del Arsenal.','Ganó la Champions con Barcelona.'],hardClues:['Fue máximo goleador histórico del Arsenal durante años.','Formó parte del Barcelona campeón de Europa en 2009.','Antes de Arsenal pasó brevemente por Juventus.'],image:'Thierry Henry 2006.jpg'},
{name:'David Villa',clubs:['Valencia','Barcelona','Atlético de Madrid'],clues:['Es español.','Fue campeón del mundo en 2010.','Jugó en Valencia, Barcelona y Atlético.'],hardClues:['Fue máximo goleador de España en el Mundial 2010.','Anotó en la final de la Champions 2011.','Su primer gran salto europeo fue con el Valencia.'],image:'David Villa 2010.jpg'},
{name:'Ángel Di María',clubs:['Real Madrid','Manchester United','Paris Saint-Germain','Juventus','Benfica'],clues:['Es argentino.','Fue campeón del mundo en Qatar.','Jugó en Real Madrid y PSG.'],hardClues:['Marcó en la final olímpica de Pekín 2008.','Fue elegido mejor jugador de la final de la Copa América 2021.','Anotó en la final de Champions 2014.'],image:'Angel Di Maria 2018.jpg'},
{name:'Karim Benzema',clubs:['Real Madrid','Al-Ittihad'],clues:['Es francés.','Ganó el Balón de Oro 2022.','Fue delantero del Real Madrid.'],hardClues:['Fue máximo goleador de la Champions 2021-22.','Su hat-trick ante PSG inició una remontada europea memorable.','Llegó al Real Madrid desde Lyon en 2009.'],image:'Karim Benzema 2022.jpg'},
{name:'Luka Modrić',clubs:['Tottenham','Real Madrid'],clues:['Es croata.','Ganó el Balón de Oro en 2018.','Jugó en Tottenham y Real Madrid.'],hardClues:['Llevó a Croacia a la final del Mundial 2018.','Ganó el Balón de Oro rompiendo el dominio Messi-Cristiano.','Antes de Tottenham jugó en Dinamo Zagreb.'],image:'Luka Modric 2018.jpg'},
{name:'Wayne Rooney',clubs:['Manchester United','Everton'],clues:['Es inglés.','Es máximo goleador histórico del Manchester United.','Jugó en Everton y Manchester United.'],hardClues:['Marcó una chilena icónica ante Manchester City en 2011.','Debutó profesionalmente con Everton siendo adolescente.','Ganó cinco Premier League con Manchester United.'],image:'Wayne Rooney 2009.jpg'},
{name:'Didier Drogba',clubs:['Chelsea','Galatasaray'],clues:['Es marfileño.','Fue delantero del Chelsea.','Marcó en una final de Champions.'],hardClues:['Anotó el penal decisivo en la final de Champions 2012.','Ganó cuatro Premier League con Chelsea.','Su gol de cabeza empató la final europea ante Bayern.'],image:'Didier Drogba 2012.jpg'},
{name:'Andrea Pirlo',clubs:['Milan','Juventus','Inter'],clues:['Es italiano.','Fue mediocampista organizador.','Jugó en Milan y Juventus.'],hardClues:['Ganó dos Champions con Milan.','Fue campeón del mundo en 2006.','Comenzó su carrera en Brescia y también pasó por Inter.'],image:'Andrea Pirlo 2012.jpg'},
{name:'Kaká',clubs:['Milan','Real Madrid'],clues:['Es brasileño.','Ganó el Balón de Oro en 2007.','Jugó en Milan y Real Madrid.'],hardClues:['Fue el último ganador del Balón de Oro antes del dominio Messi-Cristiano.','Ganó la Champions 2007 con Milan.','Su etapa europea comenzó en Milan tras salir de São Paulo.'],image:'Kaka 2007.jpg'},
{name:'Zlatan Ibrahimović',clubs:['Ajax','Juventus','Inter','Barcelona','Milan','Paris Saint-Germain'],clues:['Es sueco.','Jugó en varios gigantes europeos.','Pasó por Barcelona, Milan y PSG.'],hardClues:['Ganó ligas en Países Bajos, Italia, España y Francia.','Su chilena ante Inglaterra fue elegida Premio Puskás 2013.','Nunca ganó la Champions League.'],image:'Zlatan Ibrahimovic 2012.jpg'},
{name:'Cesc Fàbregas',clubs:['Arsenal','Barcelona','Chelsea'],clues:['Es español.','Fue campeón del mundo en 2010.','Jugó en Arsenal, Barcelona y Chelsea.'],hardClues:['Fue capitán del Arsenal siendo muy joven.','Ganó la Premier League con Chelsea.','Formó parte de la selección española campeona del mundo en 2010.'],image:'Cesc Fabregas 2015.jpg'}
);

players.push(
{name:'Mohamed Salah',clubs:['Chelsea','Fiorentina','Roma','Liverpool'],clues:['Es egipcio.','Ha sido máximo goleador de la Premier League.','Es una de las grandes figuras históricas del Liverpool.'],hardClues:['Ganó la Champions 2019 con Liverpool.','Antes de Anfield jugó en Roma y Fiorentina.','Su primera etapa en Inglaterra fue con Chelsea.'],image:'Mohamed Salah 2018.jpg'},
{name:'Sadio Mané',clubs:['Southampton','Liverpool','Bayern Múnich','Al Nassr'],clues:['Es senegalés.','Ganó la Champions con Liverpool.','Formó un tridente ofensivo con Salah y Firmino.'],hardClues:['Ganó la Copa Africana de Naciones 2021.','También jugó en Southampton y Bayern.','Fue finalista de la Champions con Liverpool en 2018.'],image:'Sadio Mane 2018.jpg'},
{name:'Leroy Sané',clubs:['Schalke 04','Manchester City','Bayern Múnich'],clues:['Es alemán.','Es extremo zurdo.','Jugó en Manchester City y Bayern.'],hardClues:['Debutó profesionalmente con Schalke.','Ganó la Premier League con Pep Guardiola.','Su padre fue internacional senegalés.'],image:'Leroy Sane 2018.jpg'},
{name:'Thiago Alcántara',clubs:['Barcelona','Bayern Múnich','Liverpool'],clues:['Es español.','Es mediocampista técnico.','Ganó la Champions con Bayern y Barcelona.'],hardClues:['Es hijo del exfutbolista Mazinho.','Fue campeón de Europa con Bayern en 2020.','También jugó en Liverpool.'],image:'Thiago Alcantara 2019.jpg'},
{name:'Jesús Navas',clubs:['Sevilla','Manchester City'],clues:['Es español.','Es lateral y extremo por derecha.','Es una leyenda del Sevilla.'],hardClues:['Ganó la Eurocopa 2012 y la Nations League 2023.','Fue parte del Manchester City campeón de la Premier.','Ganó múltiples Europa League con Sevilla.'],image:'Jesus Navas 2018.jpg'},
{name:'Pierre-Emerick Aubameyang',clubs:['Saint-Étienne','Borussia Dortmund','Arsenal','Barcelona','Chelsea','Marseille'],clues:['Es gabonés.','Es delantero veloz.','Fue goleador del Borussia Dortmund y Arsenal.'],hardClues:['Ganó la Bota de Oro de la Premier 2018-19.','Compartió vestuario con Messi en Barcelona.','También jugó en Chelsea y Marseille.'],image:'Pierre-Emerick Aubameyang 2019.jpg'},
{name:'Dunga',clubs:['Fiorentina','Stuttgart','Júbilo Iwata'],clues:['Es brasileño.','Fue mediocampista defensivo y capitán.','Levantó la Copa del Mundo de 1994.'],hardClues:['Fue capitán de Brasil en Estados Unidos 1994.','Jugó en Fiorentina durante los años noventa.','Su nombre real es Carlos Caetano Bledorn Verri.'],image:'Dunga 2008.jpg'},
{name:'Zé Roberto',clubs:['Bayern Múnich','Real Madrid','Bayer Leverkusen','Hamburger SV'],clues:['Es brasileño.','Jugó como lateral y mediocampista.','Pasó por Real Madrid y Bayern.'],hardClues:['Fue subcampeón de la Champions con Leverkusen en 2002.','También jugó en Hamburger SV.','Su carrera profesional se extendió hasta después de los 40 años.'],image:'Ze Roberto 2014.jpg'},
{name:'Wesley Fofana',clubs:['Saint-Étienne','Leicester City','Chelsea'],clues:['Es francés.','Es defensa central.','Jugó en Leicester y Chelsea.'],hardClues:['Llegó a la Premier desde Saint-Étienne.','Ganó la FA Cup 2021 con Leicester.','Es defensor central y ha sufrido lesiones importantes en Inglaterra.'],image:'Wesley Fofana 2022.jpg'},
{name:'Antoine Griezmann',clubs:['Real Sociedad','Atlético de Madrid','Barcelona'],clues:['Es francés.','Fue campeón del mundo en 2018.','Es una figura del Atlético de Madrid.'],hardClues:['Fue máximo goleador de la Euro 2016.','Jugó dos temporadas en Barcelona.','Comenzó su carrera española en Real Sociedad.'],image:'Antoine Griezmann 2018.jpg'},
{name:'Kevin De Bruyne',clubs:['Chelsea','Werder Bremen','Wolfsburg','Manchester City'],clues:['Es belga.','Es mediocampista creativo.','Fue figura del Manchester City.'],hardClues:['Su paso por Chelsea fue breve.','Fue elegido mejor jugador de la Bundesliga con Wolfsburg.','Ganó múltiples Premier League con City.'],image:'Kevin De Bruyne 2018.jpg'},
{name:'Eden Hazard',clubs:['Chelsea','Real Madrid','Lille'],clues:['Es belga.','Fue extremo y mediapunta.','Brilló en Chelsea antes de fichar por Real Madrid.'],hardClues:['Ganó la Europa League 2019 con Chelsea.','Fue campeón de Francia con Lille.','Se retiró del fútbol profesional en 2023.'],image:'Eden Hazard 2018.jpg'},
{name:'N’Golo Kanté',clubs:['Leicester City','Chelsea','Al-Ittihad'],clues:['Es francés.','Es mediocampista recuperador.','Ganó la Premier con Leicester y Chelsea.'],hardClues:['Fue campeón del mundo en 2018.','Ganó la Champions 2021 con Chelsea.','Antes de Inglaterra jugó en Caen.'],image:'N Golo Kante 2018.jpg'},
{name:'Marcelo',clubs:['Real Madrid','Olympiacos','Fluminense'],clues:['Es brasileño.','Fue lateral izquierdo.','Ganó varias Champions con Real Madrid.'],hardClues:['Fue capitán del Real Madrid.','Ganó la Copa Libertadores 2023 con Fluminense.','Su carrera europea comenzó en 2007.'],image:'Marcelo 2018.jpg'},
{name:'Casemiro',clubs:['Real Madrid','Manchester United','Porto'],clues:['Es brasileño.','Es mediocampista defensivo.','Ganó cinco Champions con Real Madrid.'],hardClues:['Tuvo una cesión en Porto.','Formó un mediocampo histórico con Kroos y Modrić.','Llegó a Manchester United en 2022.'],image:'Casemiro 2018.jpg'},
{name:'Gareth Bale',clubs:['Tottenham','Real Madrid','Los Angeles FC'],clues:['Es galés.','Fue extremo y delantero.','Ganó cinco Champions con Real Madrid.'],hardClues:['Marcó una chilena en la final de Champions 2018.','Regresó cedido a Tottenham en 2020.','Ganó la MLS Cup con Los Angeles FC.'],image:'Gareth Bale 2018.jpg'},
{name:'Alexis Sánchez',clubs:['Barcelona','Arsenal','Manchester United','Inter','Marseille'],clues:['Es chileno.','Fue campeón de América en dos ocasiones.','Jugó en Arsenal, Barcelona e Inter.'],hardClues:['Ganó dos FA Cup con Arsenal.','Fue parte del Barcelona de Tito Vilanova.','También pasó por Manchester United y Marseille.'],image:'Alexis Sanchez 2017.jpg'},
{name:'Radamel Falcao',clubs:['Porto','Atlético de Madrid','Monaco','Manchester United','Chelsea','Galatasaray'],clues:['Es colombiano.','Es delantero centro.','Fue campeón de Europa League con Porto y Atlético.'],hardClues:['Marcó dos goles en la final de Europa League 2012.','Jugó en Monaco y tuvo etapas en Manchester United y Chelsea.','Fue conocido como El Tigre.'],image:'Radamel Falcao 2018.jpg'},
{name:'Edinson Cavani',clubs:['Napoli','Paris Saint-Germain','Manchester United','Valencia','Boca Juniors'],clues:['Es uruguayo.','Es delantero centro.','Fue goleador del PSG.'],hardClues:['Antes de París brilló en Napoli.','También jugó en Manchester United y Valencia.','Es uno de los máximos goleadores históricos de Uruguay.'],image:'Edinson Cavani 2018.jpg'},
{name:'Javier Mascherano',clubs:['Liverpool','Barcelona','West Ham United'],clues:['Es argentino.','Jugó como mediocampista y defensa.','Ganó dos Champions con Barcelona.'],hardClues:['Llegó a Liverpool junto a su compatriota Tévez.','Fue central en el Barcelona de Guardiola.','Disputó cuatro Mundiales con Argentina.'],image:'Javier Mascherano 2018.jpg'},
{name:'Gerard Piqué',clubs:['Manchester United','Barcelona'],clues:['Es español.','Fue defensa central.','Ganó el Mundial 2010 y la Euro 2012.'],hardClues:['Se formó en La Masia y pasó por Manchester United.','Marcó en la final del Mundial de Clubes 2009.','Se retiró en 2022.'],image:'Gerard Pique 2018.jpg'},
{name:'David Silva',clubs:['Valencia','Manchester City','Real Sociedad'],clues:['Es español.','Es mediocampista zurdo.','Fue una figura del Manchester City.'],hardClues:['Ganó el Mundial 2010 y la Euro 2012.','Antes de City jugó en Valencia.','Terminó su carrera en Real Sociedad.'],image:'David Silva 2018.jpg'},
{name:'Yaya Touré',clubs:['Barcelona','Manchester City','Monaco'],clues:['Es marfileño.','Fue mediocampista potente.','Ganó la Champions con Barcelona.'],hardClues:['Fue clave en el Manchester City campeón de 2012.','También jugó en Monaco.','Es hermano de Kolo Touré.'],image:'Yaya Toure 2013.jpg'},
{name:'Juan Mata',clubs:['Valencia','Chelsea','Manchester United','Galatasaray'],clues:['Es español.','Es mediapunta zurdo.','Ganó la Champions con Chelsea.'],hardClues:['Fue campeón del mundo en 2010.','Ganó dos Europa League con clubes ingleses.','También jugó en Valencia y Galatasaray.'],image:'Juan Mata 2018.jpg'},
{name:'Patrice Evra',clubs:['Manchester United','Juventus','Monaco'],clues:['Es francés.','Fue lateral izquierdo.','Jugó finales de Champions con Manchester United y Juventus.'],hardClues:['Ganó cinco Premier League.','Fue subcampeón de la Champions 2015 con Juventus.','Comenzó su carrera profesional en Italia.'],image:'Patrice Evra 2011.jpg'},
{name:'Gianluigi Buffon',clubs:['Parma','Juventus','Paris Saint-Germain'],clues:['Es italiano.','Fue portero.','Es campeón del mundo en 2006.'],hardClues:['Ganó la Copa UEFA 1999 con Parma.','Jugó una temporada en PSG.','Disputó tres finales de Champions con Juventus.'],image:'Gianluigi Buffon 2018.jpg'},
{name:'Hernán Crespo',clubs:['Parma','Inter','Milan','Chelsea'],clues:['Es argentino.','Fue delantero centro.','Jugó en Parma, Milan, Inter y Chelsea.'],hardClues:['Anotó en la final de la Copa UEFA 1999 con Parma.','Anotó dos goles en la final de Champions 2005.','Ganó la Copa UEFA 1999 con Parma.'],image:'Hernan Crespo 2006.jpg'},
{name:'Lilian Thuram',clubs:['Juventus','Barcelona','Parma'],clues:['Es francés.','Fue defensa central y lateral.','Ganó el Mundial 1998.'],hardClues:['Jugó en Parma y Juventus en Italia.','Terminó su carrera en Barcelona.','Es padre de Marcus y Khéphren Thuram.'],image:'Lilian Thuram 2008.jpg'},
{name:'Arjen Robben',clubs:['Chelsea','Real Madrid','Bayern Múnich'],clues:['Es neerlandés.','Fue extremo derecho zurdo.','Marcó el gol de la final de Champions 2013.'],hardClues:['Jugó en Chelsea y Real Madrid antes de Bayern.','Fue subcampeón del Mundial 2010.','Su jugada característica era recortar hacia dentro y disparar.'],image:'Arjen Robben 2014.jpg'},
{name:'Bastian Schweinsteiger',clubs:['Bayern Múnich','Manchester United'],clues:['Es alemán.','Fue mediocampista.','Ganó el Mundial 2014.'],hardClues:['Ganó la Champions 2013 con Bayern.','Pasó por Manchester United y Chicago Fire.','Comenzó como extremo antes de consolidarse en el centro del campo.'],image:'Bastian Schweinsteiger 2014.jpg'}
);
const playerTiers={
facil:['Lionel Messi','Cristiano Ronaldo','Neymar Jr.','Kylian Mbappé','Erling Haaland','Mohamed Salah','Sadio Mané','Antoine Griezmann','Kevin De Bruyne','Sergio Ramos','Luis Suárez','Andrés Iniesta','Karim Benzema','Gareth Bale','Marcelo','Casemiro'],
medio:['Ángel Di María','Leroy Sané','Thiago Alcántara','Jesús Navas','Pierre-Emerick Aubameyang','Eden Hazard','N’Golo Kanté','Alexis Sánchez','Radamel Falcao','Edinson Cavani','David Silva','Juan Mata','Yaya Touré','Zlatan Ibrahimović','Luka Modrić','Wayne Rooney','Didier Drogba','Cesc Fàbregas','Gerard Piqué','Javier Mascherano','Thierry Henry','David Villa','Andrea Pirlo','Kaká'],
dificil:['Dunga','Zé Roberto','Wesley Fofana','Patrice Evra','Gianluigi Buffon','Hernán Crespo','Lilian Thuram','Arjen Robben','Bastian Schweinsteiger','Zinedine Zidane','Ronaldo Nazário','Luis Figo','Samuel Eto’o','Ronaldinho']
};
players.forEach(p=>{p.tier=Object.keys(playerTiers).find(t=>playerTiers[t].includes(p.name))||'medio';});
const originalHardClues={
'Lionel Messi':['Fue máximo goleador de LaLiga en ocho temporadas.','Fue máximo goleador compartido y elegido mejor jugador de la Copa América 2021.','Anotó 91 goles oficiales durante el año natural 2012.'],
'Cristiano Ronaldo':['Ha marcado en cinco ediciones distintas de la Copa del Mundo.','Ganó la Eurocopa 2016 con Portugal.','Fue máximo goleador de la Champions en siete temporadas.'],
'Neymar Jr.':['Marcó en la final de Champions 2015 ante Juventus.','Su fichaje por PSG en 2017 estableció un récord mundial.','Debutó como profesional con Santos en Brasil.'],
'Kylian Mbappé':['Anotó un hat-trick en la final del Mundial 2022.','Marcó en las finales mundialistas de 2018 y 2022.','Su debut profesional llegó con Monaco.'],
'Erling Haaland':['Marcó cinco goles en un partido de Champions ante Leipzig en 2023.','Ganó el Golden Boy en 2020.','Antes de llegar a Manchester City jugó en Salzburg y Dortmund.'],
'Andrés Iniesta':['Fue elegido mejor jugador de la Eurocopa 2012? No: evita esa atribución.','Marcó el gol decisivo de la final mundialista de 2010.','Ganó cuatro Champions League con Barcelona.'],
'Sergio Ramos':['Marcó de cabeza en el minuto 93 de la final de Champions 2014.','Ganó cuatro Champions League con Real Madrid.','Fue capitán de España en el Mundial de 2018.'],
'Luis Suárez':['Ganó la Bota de Oro europea en 2013-14 y 2015-16.','Fue máximo goleador de LaLiga 2015-16 con 40 tantos.','Pasó por Ajax y Liverpool antes de fichar por Barcelona.']
};
players.forEach(p=>{if(originalHardClues[p.name])p.hardClues=originalHardClues[p.name].filter(x=>!x.includes('No:'));});


const clubIds={'Athletic Club':77,'Atlético de Madrid':78,'Atalanta':102,'Brighton':397,'Leicester City':338,'Porto':503,'Benfica':1903,'Marseille':516,'Nottingham Forest':351,'Aston Villa':58,'Lille':521,'Brentford':402,'Fulham':63,'Barcelona':81,'Real Madrid':86,'Manchester City':65,'Manchester United':66,'Liverpool':64,'Arsenal':57,'Chelsea':61,'Juventus':109,'Inter':108,'Milan':98,'Bayern Múnich':5,'Bayern':5,'Paris Saint-Germain':524,'PSG':524,'Atlético de Madrid':78,'Sevilla':559,'Ajax':678,'Borussia Dortmund':4,'Napoli':113,'Roma':100,'Valencia':95,'Tottenham':73,'Everton':62,'Monaco':548,'Sporting CP':498,'Al Nassr':250,'Inter Miami':956,'Al-Hilal':605,'Santos':684,'Salzburg':1877,'Molde':591};
function clubBadge(name){const id=clubIds[name];return id?'<img class="club-badge" src="https://crests.football-data.org/'+id+'.png" alt="'+name+'" title="'+name+'" onerror="this.replaceWith(document.createTextNode(\''+name+'\'))">':'<span class="club-chip">'+name+'</span>';}
let usedClubPlayers=[];
function relatedPlayerOptions(p){
 const all=players.filter(x=>x!==p);
 const shared=(x)=>p.clubs.filter(c=>x.clubs.includes(c));
 const clubCounts=p.clubs.map(c=>({club:c,items:all.filter(x=>x.clubs.includes(c))})).sort((a,b)=>b.items.length-a.items.length);
 let chosen=clubCounts.find(x=>x.items.length>=3);
 let distractors=[];
 if(chosen)distractors=chosen.items.sort(()=>Math.random()-.5).slice(0,3);
 if(distractors.length<3){
  const rest=all.filter(x=>!distractors.includes(x)).map(x=>({p:x,n:shared(x).length})).sort((a,b)=>b.n-a.n);
  distractors.push(...rest.slice(0,3-distractors.length).map(x=>x.p));
 }
 return [p.name,...distractors.map(x=>x.name)].sort(()=>Math.random()-.5);
}
function specificPlayerClues(p,others=[]){
 const source=(p.hardClues&&p.hardClues.length)?p.hardClues:p.clues;
 const sharedClubs=p.clubs.filter(c=>others.some(n=>{const x=players.find(z=>z.name===n);return x&&x.clubs.includes(c);}));
 const clubNames=[...new Set(sharedClubs)].sort((a,b)=>b.length-a.length);
 return source.slice().sort((a,b)=>{
  const score=t=>clubNames.reduce((n,c)=>n+(t.toLowerCase().includes(c.toLowerCase())?3:0),0)+(t.length<55?1:0);
  return score(a)-score(b);
 });
}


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
 ['¿Qué edición llevó el número 20?',['FIFA 19','FIFA 20','FIFA 21','FIFA 22'],1,'FIFA 20 corresponde a la entrega numerada como 20.'],
 ['¿Qué edición corresponde a la temporada 2020-21?',['FIFA 20','FIFA 21','FIFA 22','FIFA 23'],1,'FIFA 21 fue la entrega asociada a la temporada 2020-21.'],
 ['¿Qué edición se lanzó en 2022?',['FIFA 21','FIFA 22','FIFA 23','FC 24'],2,'FIFA 23 se lanzó en septiembre de 2022.'],
 ['¿Qué edición tuvo a Mbappé como figura de portada?',['FIFA 18','FIFA 19','FIFA 21','FIFA 23'],2,'Mbappé fue portada global de FIFA 21.'],
 ['¿Qué edición tuvo a Jude Bellingham en portada estándar?',['FIFA 23','FC 24','FC 25','FC 26'],2,'Bellingham fue una de las figuras de portada de FC 25.'],
 ['¿Cómo se llama el modo de cartas de Ultimate Team?',['MyClub','Ultimate Team','Dream Team','Pro Clubs'],1,'Ultimate Team permite crear plantillas con cartas.'],
 ['¿Qué significan las siglas TOTY?',['Team of the Year','Team of Youth','Tournament of Year','Team of Yesterday'],0,'TOTY significa Team of the Year.'],
 ['¿Qué edición fue la primera de la saga con nombre EA SPORTS FC?',['FC 24','FC 25','FC 26','FIFA 23'],0,'FC 24 fue la primera entrega tras el cambio de nombre.']
];
const markerExtra=[
 ['¿En qué año se jugó la final del Mundial entre España y Países Bajos?',['2006','2010','2014','2018'],1,'La final se disputó en 2010.'],
 ['¿Quién marcó el segundo gol del Inter en la ida de semifinales ante Barcelona en 2010?',['Diego Milito','Goran Pandev','Wesley Sneijder','Maicon'],3,'Maicon anotó el segundo gol del Inter en la victoria 3-1 de la ida.'],
 ['¿Qué equipo ganó la final de Champions 2005 tras remontar ante Milan?',['Liverpool','Chelsea','Porto','Barcelona'],0,'Liverpool remontó y ganó en penales en Estambul.'],
 ['¿En qué año ocurrió el 6-1 del Barcelona al PSG?',['2015','2016','2017','2018'],2,'La remontada ocurrió en marzo de 2017.'],
 ['¿Quién anotó el gol decisivo en la final de Champions 1999?',['Teddy Sheringham','Ole Gunnar Solskjær','David Beckham','Ryan Giggs'],1,'Solskjær marcó el gol de la victoria del Manchester United.'],
 ['¿Qué año ganó Tigres su primer título de Liga MX en la era de torneos cortos?',['2011','2013','2015','2017'],0,'Tigres ganó el Apertura 2011.'],
 ['¿Contra qué equipo ganó Tigres la final del Clausura 2023?',['América','Chivas','Pachuca','Monterrey'],1,'Tigres remontó ante Chivas y ganó el título.'],
 ['¿Quién anotó el gol del empate de Tigres en la final de vuelta del Clausura 2023?',['André-Pierre Gignac','Sebastián Córdova','Guido Pizarro','Fernando Gorriarán'],1,'Córdova marcó el empate que llevó el partido a la prórroga.'],
 ['¿Quién marcó el gol del título de Tigres en la final del Clausura 2023?',['Guido Pizarro','Nahuel Guzmán','Fernando Gorriarán','André-Pierre Gignac'],0,'Guido Pizarro anotó el 3-2 definitivo en la prórroga ante Chivas.'],
 ['¿En qué año se jugó la final de Champions 2012 entre Chelsea y Bayern?',['2010','2011','2012','2013'],2,'La final se jugó en mayo de 2012.'],
 ['¿Qué equipo ganó el Mundial de Clubes 2023?',['Fluminense','Manchester City','Real Madrid','Al Ahly'],1,'Manchester City venció a Fluminense en la final.'],
 ['¿En qué año se disputó el famoso 7-1 de Alemania a Brasil?',['2010','2012','2014','2018'],2,'Ocurrió en la semifinal del Mundial 2014.'],
 ['¿Quién marcó el gol de la victoria de Argentina en la final del Mundial 2022?',['Messi','Di María','Montiel','Álvarez'],2,'Gonzalo Montiel convirtió el penal decisivo.'],
 ['¿Qué año ganó el Leicester la Premier League?',['2015','2016','2017','2018'],1,'La temporada histórica fue 2015-16.'],
 ['¿En qué año se jugó la final de Champions 2023 entre City e Inter?',['2021','2022','2023','2024'],2,'La final se jugó en Estambul en 2023.']
];
const fifaPools={
facil:[
 ['¿Qué modo permite crear un equipo con cartas de futbolistas?',['Modo Carrera','Ultimate Team','Clubes Pro','Volta'],1,'Ultimate Team permite armar plantillas con artículos de jugadores.'],
 ['¿Qué son las Squad Battles en Ultimate Team?',['Partidos contra la IA','Torneos solo cooperativos','Partidos de clubes reales','Entrenamientos'],0,'Squad Battles se juega contra plantillas controladas por la inteligencia artificial.'],
 ['¿Qué tipo de partidos ofrece Division Rivals?',['Partidos en línea por divisiones','Solo partidos contra la IA','Torneos de selecciones','Partidos de entrenamiento'],0,'Rivals enfrenta a usuarios en línea dentro de una estructura de divisiones.'],
 ['¿Qué haces en FUT Draft?',['Eliges una plantilla entre selecciones aleatorias','Creas un estadio','Editas las reglas','Juegas una temporada completa'],0,'Draft propone elecciones de jugadores para construir una plantilla temporal.'],
 ['¿Qué significan las siglas SBC en Ultimate Team?',['Squad Building Challenges','Season Best Cards','Special Ball Control','Stadium Bonus Cup'],0,'Los desafíos de creación de plantillas piden entregar cartas bajo ciertos requisitos.'],
 ['¿Para qué sirven los sobres o packs?',['Obtener artículos aleatorios','Cambiar el nombre del club','Elegir el estadio rival','Aumentar la duración del partido'],0,'Los sobres contienen artículos aleatorios de Ultimate Team.'],
 ['¿Qué representa una carta de jugador cedido?',['Un jugador disponible por partidos limitados','Un jugador que se queda para siempre','Un entrenador','Un artículo de estadio'],0,'Las cartas cedidas permiten usar al futbolista durante un número limitado de partidos.'],
 ['¿Qué suele indicar una carta TOTW?',['Rendimiento destacado de la semana','Un jugador retirado','Una carta de portero únicamente','Un artículo de estadio'],0,'TOTW reúne futbolistas destacados por sus actuaciones recientes.'],
 ['¿Qué es una Evolución en Ultimate Team?',['Mejorar una carta elegible cumpliendo objetivos','Vender todo el club','Cambiar el estadio','Reiniciar la cuenta'],0,'Las Evoluciones permiten mejorar cartas que cumplen requisitos específicos.'],
 ['¿Qué aporta un estilo de química a una carta?',['Modifica atributos concretos','Cambia la nacionalidad real','Cambia el club histórico','Añade partidos al calendario'],0,'Los estilos de química potencian determinados atributos del futbolista.'],
 ['¿Qué ocurre cuando un jugador recibe tarjeta roja?',['Es expulsado del partido','Recibe un gol automático','Puede seguir jugando','Se convierte en capitán'],0,'La tarjeta roja implica expulsión y el equipo continúa con un jugador menos.'],
 ['¿Qué representa la química de plantilla?',['La conexión entre los futbolistas y sus posiciones','La edad media del equipo','El número de estadios','La velocidad de conexión'],0,'La química refleja cómo encajan los jugadores según sus vínculos y posiciones.'],
 ['¿Qué tipo de modo es Clubes Pro?',['Un equipo creado por usuarios con avatares','Un torneo de selecciones','Un modo de cartas','Una campaña individual histórica'],0,'Clubes permite jugar en línea con un Pro creado por cada usuario.'],
 ['¿Qué se busca completar en los objetivos de Ultimate Team?',['Tareas para obtener recompensas','La tabla de una liga real','Un modo historia','Una copa de selecciones'],0,'Los objetivos proponen metas que entregan recompensas al completarse.'],
 ['¿Qué significa que una carta sea intransferible?',['No se puede vender en el mercado','Tiene duración ilimitada','No puede jugar partidos','Solo sirve como entrenador'],0,'Una carta intransferible no puede ponerse a la venta en el mercado.']
],
medio:fifaQuestions,
dificil:[
 ['¿En qué entrega debutó Ultimate Team como contenido descargable?',['FIFA 08','FIFA 09','FIFA 10','FIFA 11'],1,'Ultimate Team apareció inicialmente como contenido descargable de FIFA 09.'],
 ['¿Qué entrega incorporó por primera vez los Skill Games?',['FIFA 11','FIFA 12','FIFA 13','FIFA 14'],2,'Los Skill Games llegaron con FIFA 13.'],
 ['¿Qué motor gráfico se estrenó en FIFA 14 para PS4 y Xbox One?',['Frostbite','Ignite','Unreal Engine','Impact Engine'],1,'Ignite Engine se estrenó en la versión de nueva generación de FIFA 14.'],
 ['¿En qué edición llegó Frostbite a la saga principal de FIFA?',['FIFA 15','FIFA 16','FIFA 17','FIFA 18'],2,'FIFA 17 incorporó Frostbite en las plataformas compatibles.'],
 ['¿Cómo llegó el contenido del Mundial de Rusia 2018 a FIFA 18?',['Como actualización gratuita','Como juego independiente obligatorio','Como expansión de pago','No se incluyó'],0,'EA publicó una actualización gratuita del Mundial para FIFA 18.'],
 ['¿Qué edición incorporó oficialmente la UEFA Champions League a la saga tras el cambio de licencias?',['FIFA 17','FIFA 18','FIFA 19','FIFA 20'],2,'FIFA 19 incorporó las competiciones UEFA con licencia oficial.'],
 ['¿Qué tecnología debutó en FIFA 22 para las consolas de nueva generación?',['HyperMotion','Frostbite 2','Ignite','Impact Engine 2'],0,'HyperMotion debutó en FIFA 22 para PS5 y Xbox Series X|S.'],
 ['¿Qué novedad de juego en línea se estrenó en FIFA 23?',['Cross-play entre plataformas compatibles','Juego cruzado con cualquier generación','Modo carrera cooperativo','Eliminación de Ultimate Team'],0,'FIFA 23 introdujo juego cruzado entre plataformas de la misma generación compatible.'],
 ['¿Qué incorporó FC 24 por primera vez en Ultimate Team?',['Futbolistas mujeres en FUT','Selecciones nacionales femeninas por primera vez','Modo The Journey','Volta Football'],0,'FC 24 integró futbolistas de fútbol femenino en Ultimate Team.'],
 ['¿Qué tecnología dio nombre a una de las novedades de captura de FC 24?',['HyperMotionV','Ignite Motion','Frostbite Live','Impact Capture'],0,'HyperMotionV utilizó datos volumétricos para representar movimientos del fútbol.'],
 ['¿Qué modo de juego nuevo destacó en EA SPORTS FC 25?',['Rush','The Journey','Volta','Street Legends'],0,'Rush presentó partidos reducidos de cinco contra cinco.'],
 ['¿Qué novedad de Carrera llegó en FIFA 22?',['Crear un club','Jugar como árbitro','Dirigir selecciones juveniles','Editar estadios rivales'],0,'FIFA 22 permitió crear un club propio dentro del modo Carrera.'],
 ['¿Qué motor introdujo FIFA 12 para mejorar las colisiones entre futbolistas?',['Impact Engine','Frostbite','Ignite','HyperMotion'],0,'Impact Engine fue una de las principales novedades técnicas de FIFA 12.'],
 ['¿Qué modo nuevo de cartas llegó a Ultimate Team en FC 24?',['Evoluciones','The Journey','Volta','FUT Draft'],0,'Las Evoluciones permiten mejorar cartas elegibles al completar objetivos.'],
 ['¿Cómo se llama el sistema táctico renovado de FC 25?',['FC IQ','HyperMotionV','Frostbite','Volta IQ'],0,'FC IQ conecta roles de futbolistas, tácticas y comportamiento colectivo.']
]
};

const markerPools={
facil:[
 ['¿Cómo terminó la final del Mundial 2022 entre Argentina y Francia?',['2-1','3-3','4-2','1-0'],1,'Argentina y Francia empataron 3-3 tras la prórroga; Argentina ganó en penales.'],
 ['¿Cuál fue el marcador de la final del Mundial 2018?',['4-2','3-1','2-0','1-1'],0,'Francia venció 4-2 a Croacia en Moscú.'],
 ['¿Qué resultado tuvo la final del Mundial 2014?',['1-0','2-1','0-0','3-1'],0,'Alemania venció 1-0 a Argentina con gol de Mario Götze.'],
 ['¿Cuánto ganó España a Países Bajos en la final del Mundial 2010?',['2-0','1-0','2-1','0-0'],1,'España ganó 1-0 en la prórroga gracias a Andrés Iniesta.'],
 ['¿Qué marcador registró el 7-1 de Alemania ante Brasil?',['6-1','7-1','5-1','7-2'],1,'Alemania venció 7-1 a Brasil en semifinales de 2014.'],
 ['¿Cómo quedó la remontada del Barcelona ante PSG en 2017?',['5-1','6-1','4-0','6-0'],1,'Barcelona ganó 6-1 la vuelta y avanzó 6-5 en el global.'],
 ['¿Cómo terminó la final de Champions 2019?',['1-0','2-0','2-1','3-1'],1,'Liverpool derrotó 2-0 al Tottenham.'],
 ['¿Qué resultado tuvo la final de Champions 2023?',['2-0','1-0','2-1','0-0'],1,'Manchester City venció 1-0 al Inter con gol de Rodri.'],
 ['¿Cómo quedó la final de Champions 2024?',['1-0','2-0','3-1','2-1'],1,'Real Madrid venció 2-0 al Borussia Dortmund.'],
 ['¿Qué marcador tuvo la final de Champions 2021?',['1-0','2-0','2-1','1-1'],0,'Chelsea ganó 1-0 al Manchester City.'],
 ['¿Cómo terminó la final de Champions 2020?',['2-1','1-0','0-0','3-1'],1,'Bayern Múnich venció 1-0 al PSG.'],
 ['¿Cuál fue el marcador de la final de Champions 2012 antes de los penales?',['2-1','1-1','0-0','3-3'],1,'Chelsea y Bayern empataron 1-1; Chelsea ganó la tanda.'],
 ['¿Cómo quedó la final de Champions 2005 en tiempo extra?',['3-3','2-2','3-2','4-3'],0,'Liverpool y Milan empataron 3-3; Liverpool ganó en penales.'],
 ['¿Qué resultado tuvo la final de Champions 1999?',['1-0','2-1','2-0','3-2'],1,'Manchester United remontó y venció 2-1 al Bayern.'],
 ['¿Cómo quedó la final del Mundial femenino 2023?',['1-0','2-1','3-1','0-0'],0,'España venció 1-0 a Inglaterra.']
],
medio:[
 ['¿Con qué marcador venció Inter al Bayern en la final de Champions 2010?',['1-0','2-0','2-1','3-1'],1,'Diego Milito marcó los dos goles del triunfo 2-0.'],
 ['¿Cómo terminó la final de Champions 2013 entre Bayern y Dortmund?',['1-0','2-1','3-2','2-0'],1,'Bayern ganó 2-1 con gol de Arjen Robben al final.'],
 ['¿Qué resultado tuvo la final de Champions 2014 entre Real Madrid y Atlético?',['3-1','4-1','2-0','1-0'],1,'Real Madrid ganó 4-1 en la prórroga.'],
 ['¿Cómo terminó la final de Champions 2015?',['2-1','3-1','3-0','1-0'],1,'Barcelona derrotó 3-1 a Juventus.'],
 ['¿Cuál fue el marcador de la final de Champions 2016 antes de los penales?',['1-0','2-1','1-1','0-0'],2,'Real Madrid y Atlético empataron 1-1; el Madrid ganó en penales.'],
 ['¿Qué resultado registró la final de Champions 2017?',['3-1','4-1','2-0','1-1'],1,'Real Madrid venció 4-1 a Juventus.'],
 ['¿Cómo terminó la final de Champions 2018?',['2-1','3-1','4-1','3-0'],1,'Real Madrid venció 3-1 al Liverpool.'],
 ['¿Qué marcador tuvo la final de Champions 2009?',['2-0','1-0','3-1','2-1'],0,'Barcelona venció 2-0 al Manchester United.'],
 ['¿Cómo quedó la final de Champions 2011?',['2-0','3-1','3-2','1-0'],1,'Barcelona ganó 3-1 ante Manchester United.'],
 ['¿Cuál fue el marcador de la final de Champions 2007?',['2-1','1-0','2-0','3-1'],0,'Milan derrotó 2-1 al Liverpool.'],
 ['¿Cómo terminó la final de Champions 2006?',['1-0','2-1','2-0','3-1'],1,'Barcelona remontó y venció 2-1 al Arsenal.'],
 ['¿Qué resultado tuvo la final del Mundial 2006 tras 120 minutos?',['1-0','2-1','1-1','0-0'],2,'Italia y Francia empataron 1-1; Italia ganó en penales.'],
 ['¿Cómo terminó la final del Mundial 2002?',['1-0','2-0','2-1','3-0'],1,'Brasil venció 2-0 a Alemania con dos goles de Ronaldo.'],
 ['¿Qué marcador tuvo la final del Mundial 1998?',['2-0','3-0','3-1','1-0'],1,'Francia derrotó 3-0 a Brasil.'],
 ['¿Cómo quedó la final de la Euro 2016?',['1-0','2-0','2-1','1-1'],0,'Portugal venció 1-0 a Francia en la prórroga.']
],
dificil:[
 ['¿Cuál fue el marcador de la final del Mundial 1970?',['3-1','4-1','2-0','4-2'],1,'Brasil derrotó 4-1 a Italia en Ciudad de México.'],
 ['¿Cómo terminó la final del Mundial 1974?',['1-0','2-1','3-1','2-2'],1,'Alemania Federal venció 2-1 a Países Bajos.'],
 ['¿Qué resultado tuvo la final del Mundial 1978?',['2-1','3-1','1-0','2-0'],1,'Argentina ganó 3-1 a Países Bajos en la prórroga.'],
 ['¿Cuál fue el marcador de la final del Mundial 1982?',['2-0','3-1','3-2','1-0'],1,'Italia venció 3-1 a Alemania Federal.'],
 ['¿Cómo terminó la final del Mundial 1986?',['2-1','3-2','1-0','3-1'],1,'Argentina superó 3-2 a Alemania Federal.'],
 ['¿Qué marcador tuvo la final del Mundial 1990?',['1-0','2-0','2-1','0-0'],0,'Alemania Federal ganó 1-0 con un penal de Andreas Brehme.'],
 ['¿Cómo terminó la final del Mundial 1994 antes de los penales?',['1-0','2-1','0-0','1-1'],2,'Brasil e Italia empataron sin goles; Brasil ganó la tanda.'],
 ['¿Qué resultado tuvo la final de Champions 2004?',['2-0','3-0','3-1','1-0'],1,'Porto venció 3-0 al Mónaco.'],
 ['¿Cómo quedó la final de Champions 2008 tras el tiempo extra?',['1-1','2-1','0-0','2-2'],0,'Manchester United y Chelsea empataron 1-1; United ganó en penales.'],
 ['¿Cuál fue el marcador de la final de Champions 2013?',['1-0','2-1','3-1','2-0'],1,'Bayern venció 2-1 al Borussia Dortmund.'],
 ['¿Cómo terminó la final de Champions 2022?',['1-0','2-0','2-1','3-1'],0,'Real Madrid derrotó 1-0 al Liverpool.'],
 ['¿Qué marcador registró la final de la Copa América 2021?',['1-0','2-0','2-1','0-0'],0,'Argentina venció 1-0 a Brasil con gol de Ángel Di María.'],
 ['¿Cómo terminó la final de la Euro 2004?',['1-0','2-1','2-0','0-0'],0,'Grecia sorprendió al vencer 1-0 a Portugal.'],
 ['¿Qué resultado tuvo la final de la Euro 2008?',['1-0','2-0','2-1','3-1'],0,'España venció 1-0 a Alemania con gol de Fernando Torres.'],
 ['¿Cómo quedó la final de la Copa América 2015?',['0-0','1-0','2-1','1-1'],0,'Chile y Argentina empataron sin goles; Chile ganó en penales.']
]
};

const fifaYears=['FIFA 15','FIFA 16','FIFA 17','FIFA 18','FIFA 19','FIFA 20','FIFA 21','FIFA 22','FIFA 23','FC 24','FC 25','FC 26'];
function update(){ $('total').textContent=points;localStorage.mgPts=points; }
function award(n){points+=n;update();}
function open(html){$('content').innerHTML=html;$('modal').classList.remove('hidden');}
function closeGame(){$('modal').classList.add('hidden');}
function header(t,d){return '<p class="eyebrow">MG GAMES · RETOS FUTBOLEROS</p><h2>'+t+'</h2><p class="muted">'+d+'</p>';}
function render(list=games){$('grid').innerHTML=list.map(g=>'<article class="card" onclick="start(\''+g[0]+'\')"><div class="ico">'+g[1]+'</div><div class="tag">'+(g[4]==='quiz'?'🧠 PREGUNTAS':'⚡ RETOS')+'</div><h3>'+g[2]+'</h3><p>'+g[3]+'</p><button type="button">VER JUEGO →</button></article>').join('');}
function filter(k,b){document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');render(k==='all'?games:games.filter(g=>g[4]===k));}
function showRecords(){open(header('🏆 TUS RÉCORDS','Tu progreso en MG GAMES')+'<div class="box big"><h3>'+points+' puntos</h3></div>');}
function start(id){current=id;level='facil';if(id==='grid'){gridDeck=[];window.gridDeckLevel='facil';window.gridSeenBoards=[];}const g=games.find(x=>x[0]===id);if(!g)return;open(header(g[1]+' '+g[2],g[3])+'<div class="box"><h3>¿Cómo se juega?</h3><p class="muted">'+description(id)+'</p><h3>Comodines · 6 por partida</h3><p class="muted">💡 Pista: ofrece una ayuda sin revelar la respuesta · ✂️ 50/50: elimina dos opciones · 🖼️ Imagen extra: muestra una imagen relacionada. Cada tipo se puede usar dos veces.</p><h3>Elige dificultad</h3><div class="levels"><button class="level selected" onclick="chooseLevel(\'facil\',this)">Fácil</button><button class="level" onclick="chooseLevel(\'medio\',this)">Medio</button><button class="level" onclick="chooseLevel(\'dificil\',this)">Difícil</button></div><button class="primary" onclick="begin()">JUGAR AHORA ⚽</button></div>');}
function description(id){return ({trivia:'Responde preguntas de fútbol sobre clubes, selecciones, jugadores y torneos.',marker:'Responde sobre partidos: año, marcador, goleadores, estadio y competición. Algunas preguntas son de memoria futbolera.',fifa:'Pon a prueba tu memoria de FIFA 15 a FC 26: ediciones, portadas, modos y cartas especiales.',grid:'Completa las nueve casillas. Cada casilla cruza dos clubes: escribe un jugador que haya pertenecido a ambos. No repitas jugadores en la misma cuadrícula.',clubs:'Observa los escudos y la trayectoria de clubes del jugador y elige su nombre.',guess:'Lee pistas progresivas e identifica al futbolista antes de revelar todas.',nationality:'Observa las banderas de la plantilla y adivina el club.',country:'Observa únicamente los escudos de los clubes donde juegan los futbolistas y escribe el país que comparten.'})[id]||'Completa el reto y suma puntos.';}
function chooseLevel(l,b){level=l;if(current==='grid'){gridDeck=[];window.gridDeckLevel=l;window.gridSeenBoards=[];}document.querySelectorAll('.level').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');}
function begin(){index=0;score=0;wildcards={pista:2,'50/50':2,imagen:2};used=[];if(current==='grid')return footballGrid();if(current==='clubs')return clubs();if(current==='guess')return guess();if(current==='nationality')return nationalityGame();if(current==='country')return countryGame();let bank=current==='fifa'?fifaPools[level]:current==='marker'?markerPools[level]:pools[level];if(current==='trivia')bank=pools[level];bank=bank.slice().sort(()=>Math.random()-.5).slice(0,15);askQuestions(bank);}
function askQuestions(bank){if(index>=bank.length){award(score*10);open(header('¡RONDA TERMINADA!','Dificultad '+level)+'<div class="box big">🏆<h2>'+score+'/15</h2><p>'+score*10+' puntos</p><button class="primary" onclick="start(current)">Volver a jugar</button></div>');return;}const q=bank[index];window.activeBank=bank;window.activeQuestion=q;open(header('Pregunta '+(index+1)+' de '+bank.length+' · '+level,'Comodines: pistas, imágenes y ayudas 50/50')+'<div class="box"><div class="bar"><span>⚽ '+(current==='fifa'?'QUÉ TANTO SABES DE FIFA':current==='marker'?'¿RECUERDAS EL MARCADOR?':'TRIVIA FUTBOLERA')+'</span><span>⭐ '+score+' correctas</span></div><h3 class="question-title">'+q[0]+'</h3><div class="wildcards"><button onclick="wild(\'pista\')">💡 Pista ×2</button><button onclick="wild(\'50/50\')">✂️ 50/50 ×2</button><button onclick="wild(\'imagen\')">🖼️ Imagen extra ×2</button></div><div id="hint" class="hint-panel" aria-live="polite"></div><div class="options">'+q[1].map((o,i)=>'<button class="option" onclick="answerQ('+i+')">'+String.fromCharCode(65+i)+'. '+o+'</button>').join('')+'</div><div id="feedback"></div></div>');}
function questionHint(q){
 const t=(q[0]||'').toLowerCase();
 const choices=q[1]||[];
 const answer=choices[q[2]]||'';
 if(t.includes('mundial')&&t.includes('año'))return 'Ubica primero la edición de la Copa del Mundo: revisa si corresponde a una etapa anterior o posterior a 2010.';
 if(t.includes('champions')&&t.includes('final'))return 'Piensa en la temporada europea indicada y recuerda qué equipos llegaron al partido decisivo.';
 if(t.includes('¿quién')||t.includes('¿quien')){
  if(t.includes('gol'))return 'No confundas al goleador del partido con quien dio la asistencia o decidió la tanda de penales.';
  if(t.includes('entren'))return 'Recuerda quién estaba en el banquillo durante esa temporada, no el entrenador actual del club.';
  if(t.includes('máximo')||t.includes('maximo'))return 'La clave es el rendimiento individual dentro de esa competición concreta.';
  return 'Identifica primero el torneo y el momento exacto que menciona la pregunta; después piensa en el protagonista de ese episodio.';
 }
 if(t.includes('¿qué selección')||t.includes('¿que seleccion'))return 'Piensa en la selección que completó el recorrido del torneo y ganó el partido decisivo, no en la anfitriona.';
 if(t.includes('¿de qué país')||t.includes('¿de que pais'))return 'Recuerda la nacionalidad deportiva del jugador y la selección que representa.';
 if(t.includes('¿qué club')||t.includes('¿que club'))return 'Relaciona el estadio, apodo o temporada con el club que lo utiliza como local.';
 if(t.includes('¿contra quién')||t.includes('¿contra quien'))return 'Reconstruye el cruce desde la perspectiva del equipo mencionado: ¿qué rival tenía enfrente en esa ronda?';
 if(t.includes('¿cuántos')||t.includes('¿cuantos'))return 'Cuenta únicamente a los futbolistas que están participando dentro del terreno de juego.';
 if(t.includes('fifa')||t.includes('fc '))return 'Sitúa la característica en la época de la saga: compara las ediciones inmediatamente anteriores y posteriores.';
 if(t.includes('tigres'))return 'Recuerda la liguilla y la serie de la final de ese torneo; distingue los goles del tiempo regular de los de la prórroga.';
 if(t.includes('leicester'))return 'Piensa en la temporada de la gran sorpresa inglesa y no confundas el año natural con la temporada de liga.';
 return 'Fíjate en el torneo, la temporada y el dato concreto que pregunta el enunciado. Descarta las opciones que pertenecen a otra edición o ronda.';
}

function wild(type){
 const hint=$('hint');if(!hint)return;
 if(wildcards[type]<=0){hint.classList.add('visible');hint.innerHTML='<strong>COMODÍN AGOTADO</strong><p>Ya utilizaste tus dos oportunidades de este tipo.</p>';return;}
 wildcards[type]--;hint.classList.add('visible');const q=window.activeQuestion;
 if(type==='pista')hint.innerHTML='<strong>💡 PISTA</strong><p>'+questionHint(q)+'</p>';
 else if(type==='imagen'){
  const scan=[q[0],...(q[1]||[])].join(' ').toLowerCase();
  const player=players.find(p=>scan.includes(p.name.toLowerCase()));
  const club=Object.keys(clubIds).sort((a,b)=>b.length-a.length).find(c=>scan.includes(c.toLowerCase()));
  if(player&&player.image)hint.innerHTML='<strong>🖼️ IMAGEN EXTRA</strong><img class="wild-image" src="'+img(player.image)+'" alt="Imagen relacionada"><p>Imagen de un futbolista relacionado con el tema.</p>';
  else if(club)hint.innerHTML='<strong>🖼️ IMAGEN EXTRA</strong><div class="wild-club-image">'+clubBadge(club)+'</div><p>Escudo de un club mencionado en la pregunta.</p>';
  else hint.innerHTML='<strong>🖼️ IMAGEN EXTRA</strong><div class="wild-generic-image">⚽</div><p>La pregunta pertenece al fútbol internacional. Fíjate en la competición y su época.</p>';
 }else{
  const bs=[...document.querySelectorAll('.option')],correct=q[2],wrong=bs.map((b,i)=>i).filter(i=>i!==correct&&!bs[i].disabled).sort(()=>Math.random()-.5).slice(0,2);
  wrong.forEach(i=>{bs[i].disabled=true;bs[i].classList.add('eliminated');});
  hint.innerHTML='<strong>✂️ 50/50</strong><p>Se quitaron dos opciones incorrectas.</p>';
 }
}
function answerQ(i){const q=window.activeQuestion;const buttons=[...document.querySelectorAll('.option')];buttons.forEach((b,j)=>{b.disabled=true;if(j===q[2])b.classList.add('correct-answer');else if(j===i)b.classList.add('wrong-answer');});if(i===q[2]){score++;playGameSound('correct');document.getElementById('feedback').innerHTML='<p class="feedback success-feedback">¡CORRECTO! +1</p>';}else{playGameSound('wrong');document.getElementById('feedback').innerHTML='<p class="feedback error-feedback">INCORRECTO. La respuesta correcta era: '+q[1][q[2]]+'</p>';}document.getElementById('feedback').innerHTML+='<p class="explanation">'+q[3]+'</p><button class="primary" onclick="index++;askQuestions(window.activeBank)">SIGUIENTE →</button>';}
function playGameSound(kind){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const ctx=window.mgAudio||(window.mgAudio=new C());if(ctx.state==='suspended')ctx.resume();const now=ctx.currentTime;const notes=kind==='correct'?[660,880]:kind==='wrong'?[220,165]:[520];notes.forEach((hz,i)=>{const osc=ctx.createOscillator();const gain=ctx.createGain();osc.type=kind==='wrong'?'triangle':'sine';osc.frequency.setValueAtTime(hz,now+i*.11);gain.gain.setValueAtTime(.0001,now+i*.11);gain.gain.exponentialRampToValueAtTime(kind==='click'?.045:.075,now+i*.11+.015);gain.gain.exponentialRampToValueAtTime(.0001,now+i*.11+.16);osc.connect(gain);gain.connect(ctx.destination);osc.start(now+i*.11);osc.stop(now+i*.11+.18);});}catch(e){}}
document.addEventListener('error',function(e){const el=e.target;if(el&&el.tagName==='IMG'&&(el.classList.contains('answer-image')||el.classList.contains('wild-image'))){el.style.display='none';const fallback=document.createElement('div');fallback.className='image-fallback';fallback.textContent='⚽ Imagen no disponible';el.insertAdjacentElement('afterend',fallback);}},true);
document.addEventListener('click',function(e){const b=e.target.closest('button,.card');if(b&&!b.disabled)playGameSound('click');},{passive:true});
function clubs(){
 const pool=players.filter(p=>p.tier===level);
 if(usedClubPlayers.filter(n=>pool.some(p=>p.name===n)).length>=pool.length)usedClubPlayers=usedClubPlayers.filter(n=>!pool.some(p=>p.name===n));
 const available=pool.filter(p=>!usedClubPlayers.includes(p.name));
 const p=available[Math.floor(Math.random()*available.length)];usedClubPlayers.push(p.name);
 const opts=relatedPlayerOptions(p);
 const clues=specificPlayerClues(p,opts.filter(n=>n!==p.name));
 window.clubData={p,hints:0,images:0,clues};const trail=p.clubs.map((c,i)=>'<div class="club-logo-item">'+clubBadge(c)+'</div>'+(i<p.clubs.length-1?'<span class="club-arrow">➜</span>':'')).join('');
 open(header('🧩 ADIVINA POR SUS CLUBES','Ronda '+usedClubPlayers.length+' · Sigue su trayectoria y distingue jugadores con carreras parecidas.')+'<div class="box"><div class="club-logos club-timeline">'+trail+'</div><div class="wildcards"><button id="pm-pista" onclick="playerWild(\'pista\')">💡 Pista ×'+wildcards.pista+'</button><button id="pm-half" onclick="playerWild(\'50/50\')">✂️ 50/50 ×'+wildcards['50/50']+'</button><button id="pm-image" onclick="playerWild(\'imagen\')">🖼️ Imagen ×'+wildcards.imagen+'</button></div><div id="playerHint" class="hint-panel" aria-live="polite"></div><div class="options">'+opts.map(n=>'<button class="option player-mode-option club-answer" data-name="'+n+'" onclick="clubAnswer(\''+n+'\',\''+p.name+'\',\''+p.image+'\')">'+n+'</button>').join('')+'</div><div id="feedback"></div><div id="reveal"></div></div>');
}
function clubAnswer(n,c,photo){document.querySelectorAll('.club-answer').forEach(b=>{b.disabled=true;if(b.dataset.name===c)b.classList.add('correct-answer');else if(b.dataset.name===n)b.classList.add('wrong-answer');});if(n===c){award(15);playGameSound('correct');$('feedback').innerHTML='<p class="success-feedback">¡Correcto! +15 puntos</p>';}else{playGameSound('wrong');$('feedback').innerHTML='<p class="error-feedback">Incorrecto. La respuesta era '+c+'</p>';}$('reveal').innerHTML='<img class="answer-image" src="'+img(photo)+'" alt="'+c+'"><button class="primary" onclick="clubs()">Otro jugador</button>';}
function guess(){
 const pool=players.filter(p=>p.tier===level);
 if(used.filter(n=>pool.some(p=>p.name===n)).length>=pool.length)used=used.filter(n=>!pool.some(p=>p.name===n));
 const available=pool.filter(p=>!used.includes(p.name));
 const p=available[Math.floor(Math.random()*available.length)];used.push(p.name);const i=0;
 const opts=relatedPlayerOptions(p);
 const clues=specificPlayerClues(p,opts.filter(n=>n!==p.name));
 window.guessData={p,i,clues,images:0};
 open(header('🕵️ ADIVINA AL JUGADOR','Dificultad '+level+' · Pistas progresivas sobre su carrera.')+'<div class="box"><p id="clue" class="player-clue">'+clues[0]+'</p><div class="clue-progress">Pista 1 de '+clues.length+'</div><button class="secondary" onclick="nextHint()">➡️ Siguiente pista</button><div class="wildcards"><button id="pm-pista" onclick="playerWild(\'pista\')">💡 Pista ×'+wildcards.pista+'</button><button id="pm-half" onclick="playerWild(\'50/50\')">✂️ 50/50 ×'+wildcards['50/50']+'</button><button id="pm-image" onclick="playerWild(\'imagen\')">🖼️ Imagen ×'+wildcards.imagen+'</button></div><div id="playerHint" class="hint-panel" aria-live="polite"></div><div class="options">'+opts.map(n=>'<button class="option player-mode-option guess-answer" data-name="'+n+'" onclick="guessAnswer(\''+n+'\')">'+n+'</button>').join('')+'</div><div id="feedback"></div><div id="reveal"></div></div>');
}
function nextHint(){let s=window.guessData;if(s.i<s.clues.length-1)s.i++;$('clue').textContent=s.clues[s.i];const p=document.querySelector('.clue-progress');if(p)p.textContent='Pista '+(s.i+1)+' de '+s.clues.length;}
function playerWild(type){
 const hint=$('playerHint');if(!hint)return;
 if(wildcards[type]<=0){hint.classList.add('visible');hint.innerHTML='<strong>COMODÍN AGOTADO</strong><p>Ya utilizaste tus dos usos de este tipo.</p>';return;}
 wildcards[type]--;
 const id=type==='pista'?'pm-pista':type==='50/50'?'pm-half':'pm-image';
 const b=$(id);if(b){b.textContent=(type==='pista'?'💡 Pista':type==='50/50'?'✂️ 50/50':'🖼️ Imagen')+' ×'+wildcards[type];b.disabled=wildcards[type]===0;}
 hint.classList.add('visible');
 const st=current==='guess'?window.guessData:window.clubData,p=st.p;
 if(type==='pista'){
  if(current==='guess'){nextHint();hint.innerHTML='<strong>💡 PISTA EXTRA</strong><p>'+st.clues[st.i]+'</p>';}
  else{const clue=(st.clues||specificPlayerClues(p))[Math.min(st.hints,(st.clues||specificPlayerClues(p)).length-1)];st.hints++;hint.innerHTML='<strong>💡 PISTA EXTRA</strong><p>'+clue+'</p>';}
 }else if(type==='50/50'){
  const bs=[...document.querySelectorAll('.player-mode-option')],wrong=bs.filter(x=>x.dataset.name!==p.name&&!x.disabled).sort(()=>Math.random()-.5).slice(0,2);
  wrong.forEach(x=>{x.disabled=true;x.classList.add('eliminated');});
  hint.innerHTML='<strong>✂️ 50/50</strong><p>Se eliminaron dos opciones incorrectas.</p>';
 }else{
  const clubs=p.clubs||[],club=clubs[st.images%clubs.length];st.images++;
  hint.innerHTML='<strong>🖼️ IMAGEN EXTRA</strong><div class="wild-club-image">'+clubBadge(club)+'</div><p>Uno de los clubes de la trayectoria del jugador.</p>';
 }
}
function guessAnswer(n){let p=window.guessData.p;document.querySelectorAll('.guess-answer').forEach(b=>{b.disabled=true;if(b.dataset.name===p.name)b.classList.add('correct-answer');else if(b.dataset.name===n)b.classList.add('wrong-answer');});if(n===p.name){award(20);playGameSound('correct');$('feedback').innerHTML='<p class="success-feedback">¡Lo adivinaste! +20 puntos</p>';}else{playGameSound('wrong');$('feedback').innerHTML='<p class="error-feedback">Incorrecto. Era '+p.name+'</p>';}$('reveal').innerHTML='<img class="answer-image" src="'+img(p.image)+'" alt="'+p.name+'"><button class="primary" onclick="guess()">Siguiente jugador</button>';}
const grids=[
 {top:['Barcelona','Real Madrid','Juventus'],left:['Paris Saint-Germain','Liverpool','Bayern Múnich'],answers:[
  ['Lionel Messi','Neymar Jr.','Dani Alves'],
  ['Ángel Di María','Sergio Ramos','David Beckham','Jesé'],
  ['Moise Kean'],
  ['Luis Suárez','Philippe Coutinho','Javier Mascherano','Thiago Alcántara','Luis García'],
  ['Xabi Alonso','Álvaro Arbeloa','Steve McManaman','Michael Owen'],
  ['Emre Can','Arthur Melo'],
  ['Arturo Vidal','Philippe Coutinho','Thiago Alcántara','Robert Lewandowski'],
  ['Toni Kroos','David Alaba','James Rodríguez','Arjen Robben'],
  ['Arturo Vidal','Mario Mandžukić','Douglas Costa','Kingsley Coman']
 ]},
 {top:['Barcelona','Liverpool','Bayern Múnich'],left:['Real Madrid','Manchester United','Juventus'],answers:[
  ['Luis Figo','Ronaldo Nazário','Michael Laudrup','Luis Enrique','Samuel Eto’o'],
  ['Xabi Alonso','Álvaro Arbeloa','Steve McManaman','Michael Owen'],
  ['Toni Kroos','David Alaba','James Rodríguez','Arjen Robben'],
  ['Gerard Piqué','Zlatan Ibrahimović'],
  ['Michael Owen','Paul Ince','Phil Chisnall'],
  ['Bastian Schweinsteiger','Owen Hargreaves'],
  ['Dani Alves','Arthur Melo','Miralem Pjanić','Gianluca Zambrotta','Lilian Thuram'],
  ['Emre Can','Arthur Melo'],
  ['Arturo Vidal','Mario Mandžukić','Douglas Costa','Kingsley Coman']
 ]}
];

grids[0].level='facil';grids[1].level='medio';
grids.push(
{level:'facil',top:['Arsenal','Chelsea','Manchester United'],left:['Real Madrid','Barcelona','Juventus'],answers:[
 ['Mesut Özil','José Antonio Reyes'],['Thibaut Courtois','Eden Hazard','Ricardo Carvalho'],['Cristiano Ronaldo','David Beckham'],
 ['Thierry Henry','Cesc Fàbregas'],['Cesc Fàbregas','Pedro','Juliano Belletti'],['Gerard Piqué','Zlatan Ibrahimović'],
 ['Aaron Ramsey','Wojciech Szczęsny'],['Juan Cuadrado'],['Cristiano Ronaldo','Patrice Evra']
]},
{level:'facil',top:['Atlético de Madrid','Inter','Milan'],left:['Barcelona','Real Madrid','Chelsea'],answers:[
 ['Antoine Griezmann','Luis Suárez','David Villa'],['Samuel Eto’o','Zlatan Ibrahimović','Maxwell'],['Ronaldinho','Zlatan Ibrahimović','Rivaldo'],
 ['Álvaro Morata','Theo Hernández'],['Luis Figo','Ronaldo Nazário'],['Kaká','Ronaldo Nazário','Clarence Seedorf'],
 ['Diego Costa','Filipe Luís','Thibaut Courtois'],['Samuel Eto’o'],['Hernán Crespo','Andriy Shevchenko']
]},
{level:'medio',top:['Liverpool','Manchester City','Bayern Múnich'],left:['Barcelona','Real Madrid','Inter'],answers:[
 ['Luis Suárez','Javier Mascherano','Philippe Coutinho'],['Yaya Touré','Claudio Bravo'],['Thiago Alcántara','Philippe Coutinho'],
 ['Xabi Alonso','Álvaro Arbeloa','Michael Owen'],['Danilo','Robinho'],['Xabi Alonso','James Rodríguez','David Alaba','Toni Kroos'],
 ['Xherdan Shaqiri'],['Edin Džeko'],['Xherdan Shaqiri','Ivan Perišić','Lúcio']
]},
{level:'medio',top:['Barcelona','Paris Saint-Germain','Juventus'],left:['Real Madrid','Inter','Milan'],answers:[
 ['Luis Figo','Ronaldo Nazário','Luis Enrique','Samuel Eto’o'],['Ángel Di María','Sergio Ramos','David Beckham'],['Zinedine Zidane','Cristiano Ronaldo','Álvaro Morata'],
 ['Samuel Eto’o','Zlatan Ibrahimović','Maxwell'],['Thiago Motta','Maxwell'],['Zlatan Ibrahimović','Arturo Vidal'],
 ['Ronaldinho','Zlatan Ibrahimović','Rivaldo'],['David Beckham','Ronaldinho'],['Andrea Pirlo','Zlatan Ibrahimović']
]},
{level:'dificil',top:['Chelsea','Arsenal','Liverpool'],left:['Real Madrid','Barcelona','Juventus'],answers:[
 ['Thibaut Courtois','Eden Hazard','Ricardo Carvalho'],['Mesut Özil','José Antonio Reyes'],['Xabi Alonso','Álvaro Arbeloa','Michael Owen'],
 ['Cesc Fàbregas','Pedro','Juliano Belletti'],['Thierry Henry','Cesc Fàbregas'],['Luis Suárez','Javier Mascherano','Philippe Coutinho'],
 ['Juan Cuadrado'],['Aaron Ramsey','Wojciech Szczęsny'],['Emre Can']
]},
{level:'dificil',top:['Tottenham','Bayern Múnich','Chelsea'],left:['Real Madrid','Arsenal','Manchester United'],answers:[
 ['Gareth Bale','Luka Modrić'],['Toni Kroos','James Rodríguez','Arjen Robben','David Alaba'],['Thibaut Courtois','Eden Hazard'],
 ['Sol Campbell','Emmanuel Adebayor'],['Serge Gnabry'],['Petr Čech','Ashley Cole'],
 ['Dimitar Berbatov','Michael Carrick'],['Bastian Schweinsteiger','Owen Hargreaves'],['Juan Mata','Romelu Lukaku','Nemanja Matić']
]},
{level:'dificil',top:['Paris Saint-Germain','Borussia Dortmund','Manchester City'],left:['Barcelona','Real Madrid','Liverpool'],answers:[
 ['Lionel Messi','Neymar Jr.','Dani Alves'],['Ousmane Dembélé','Pierre-Emerick Aubameyang'],['Yaya Touré','Claudio Bravo'],
 ['Ángel Di María','Sergio Ramos','David Beckham'],['Achraf Hakimi','Nuri Şahin'],['Danilo','Robinho'],
 ['Georginio Wijnaldum','Mamadou Sakho'],['Nuri Şahin'],['Raheem Sterling','James Milner']
]}
);


grids.push(
{level:'facil',top:['Barcelona','Real Madrid','Atlético de Madrid'],left:['Chelsea','Arsenal','Liverpool'],answers:[
 ['Cesc Fàbregas','Pedro'],['Eden Hazard','Thibaut Courtois'],['Fernando Torres'],['Thierry Henry','Cesc Fàbregas'],['Mesut Özil'],['Thomas Partey'],['Luis Suárez','Philippe Coutinho','Javier Mascherano'],['Xabi Alonso','Álvaro Arbeloa'],['Luis Suárez','Fernando Torres']
]},
{level:'facil',top:['Inter','Milan','Juventus'],left:['Barcelona','Real Madrid','Paris Saint-Germain'],answers:[
 ['Samuel Eto’o','Zlatan Ibrahimović','Maxwell'],['Ronaldinho','Zlatan Ibrahimović','Rivaldo'],['Dani Alves','Arthur Melo','Miralem Pjanić'],['Luis Figo','Ronaldo Nazário'],['Kaká','Ronaldo Nazário'],['Zinedine Zidane','Cristiano Ronaldo','Álvaro Morata'],['Thiago Motta','Maxwell','Achraf Hakimi'],['Zlatan Ibrahimović','Ronaldinho'],['Ángel Di María']
]},
{level:'facil',top:['Manchester City','Manchester United','Liverpool'],left:['Arsenal','Chelsea','Tottenham'],answers:[
 ['Samir Nasri','Bacary Sagna','Emmanuel Adebayor'],['Robin van Persie','Alexis Sánchez'],['Alex Oxlade-Chamberlain'],['Kevin De Bruyne','Raheem Sterling'],['Juan Mata','Romelu Lukaku','Nemanja Matić'],['Fernando Torres','Daniel Sturridge'],['Kyle Walker'],['Dimitar Berbatov','Michael Carrick'],['Peter Crouch']
]},
{level:'medio',top:['Bayern Múnich','Borussia Dortmund','Bayer Leverkusen'],left:['Manchester United','Arsenal','Chelsea'],answers:[
 ['Bastian Schweinsteiger','Owen Hargreaves'],['Jadon Sancho'],['Dimitar Berbatov'],['Serge Gnabry'],['Pierre-Emerick Aubameyang'],['Bernd Leno'],['Michael Ballack'],['Christian Pulisic'],['Kai Havertz']
]},
{level:'medio',top:['Barcelona','Real Madrid','Atlético de Madrid'],left:['Inter','Milan','Juventus'],answers:[
 ['Samuel Eto’o','Zlatan Ibrahimović'],['Luis Figo','Ronaldo Nazário'],['Diego Simeone'],['Ronaldinho','Zlatan Ibrahimović','Rivaldo'],['Kaká'],['Fernando Torres'],['Dani Alves','Arthur Melo'],['Zinedine Zidane','Cristiano Ronaldo'],['Álvaro Morata']
]},
{level:'medio',top:['Liverpool','Manchester City','Manchester United'],left:['Chelsea','Arsenal','Tottenham'],answers:[
 ['Fernando Torres','Daniel Sturridge'],['Kevin De Bruyne','Raheem Sterling'],['Juan Mata','Romelu Lukaku'],['Alex Oxlade-Chamberlain'],['Samir Nasri','Bacary Sagna'],['Robin van Persie'],['Peter Crouch'],['Kyle Walker'],['Dimitar Berbatov','Michael Carrick']
]},
{level:'dificil',top:['Ajax','PSV','Feyenoord'],left:['Barcelona','Real Madrid','Manchester United'],answers:[
 ['Luis Suárez','Frenkie de Jong'],['Memphis Depay'],['Giovanni van Bronckhorst'],['Wesley Sneijder'],['Ruud van Nistelrooy'],['Robin van Persie'],['Daley Blind'],['Ruud van Nistelrooy'],['John Metgod']
]},
{level:'dificil',top:['Porto','Benfica','Sporting CP'],left:['Real Madrid','Barcelona','Manchester United'],answers:[
 ['Pepe'],['Fábio Coentrão'],['Cristiano Ronaldo'],['Deco'],['Nélson Semedo'],['Francisco Trincão'],['Anderson'],['Victor Lindelöf'],['Cristiano Ronaldo','Nani']
]},
{level:'dificil',top:['Inter','Milan','Juventus'],left:['Chelsea','Arsenal','Liverpool'],answers:[
 ['Romelu Lukaku'],['Olivier Giroud'],['Juan Cuadrado'],['Alexis Sánchez'],['Olivier Giroud'],['Aaron Ramsey'],['Xherdan Shaqiri'],['Mario Balotelli'],['Emre Can']
]}
);

function gridKey(value){return (value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');}
function gridSurname(value){const parts=(value||'').trim().split(/\s+/);return gridKey(parts[parts.length-1]||'');}
function gridWords(value){return (value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[a-z0-9]+/g)||[];}


const countryRounds=[
 {level:'facil',country:'España',players:[{name:'Unai Simón',club:'Athletic Club'},{name:'Pedri',club:'Barcelona'},{name:'Lamine Yamal',club:'Barcelona'},{name:'Dani Olmo',club:'Barcelona'},{name:'Ferran Torres',club:'Barcelona'},{name:'Gavi',club:'Barcelona'},{name:'Fermín López',club:'Barcelona'},{name:'Pau Cubarsí',club:'Barcelona'},{name:'Alejandro Balde',club:'Barcelona'},{name:'Eric García',club:'Barcelona'},{name:'Fabián Ruiz',club:'Paris Saint-Germain'}]},
 {level:'facil',country:'Portugal',clubs:['Manchester United','Manchester City','Al Nassr']},
 {level:'facil',country:'Argentina',clubs:['Inter Miami','Atlético de Madrid','Roma']},
 {level:'facil',country:'Brasil',clubs:['Real Madrid','Barcelona','Manchester United']},
 {level:'facil',country:'Francia',clubs:['Real Madrid','Atlético de Madrid','Milan']},
 {level:'facil',country:'Inglaterra',clubs:['Bayern Múnich','Arsenal','Manchester City']},
 {level:'facil',country:'Noruega',clubs:['Manchester City','Arsenal','Borussia Dortmund']},
 {level:'facil',country:'Alemania',clubs:['Barcelona','Bayern Múnich','Arsenal']},
 {level:'facil',country:'Países Bajos',clubs:['Liverpool','Bayern Múnich','Barcelona']},
 {level:'facil',country:'Croacia',clubs:['Real Madrid','Inter','Tottenham']},
 {level:'facil',country:'Uruguay',clubs:['Liverpool','Barcelona','Paris Saint-Germain']},
 {level:'facil',country:'Senegal',clubs:['Bayern Múnich','Liverpool','Al Nassr']},
 {level:'facil',country:'Egipto',clubs:['Liverpool','Roma','Chelsea']},
 {level:'facil',country:'Bélgica',clubs:['Chelsea','Manchester City','Real Madrid']},
 {level:'facil',country:'Corea del Sur',clubs:['Tottenham','Bayern Múnich','Paris Saint-Germain']},
 {level:'medio',country:'Italia',clubs:['Juventus','Milan','Paris Saint-Germain']},
 {level:'medio',country:'Costa de Marfil',clubs:['Chelsea','Manchester City','Barcelona']},
 {level:'medio',country:'Marruecos',clubs:['Paris Saint-Germain','Real Madrid','Ajax']},
 {level:'medio',country:'Japón',clubs:['Arsenal','Liverpool','Borussia Dortmund']},
 {level:'medio',country:'Estados Unidos',clubs:['Inter Miami','Milan','Juventus']},
 {level:'medio',country:'Canadá',clubs:['Bayern Múnich','Inter','Lille']},
 {level:'medio',country:'Serbia',clubs:['Juventus','Milan','Ajax']},
 {level:'medio',country:'Suiza',clubs:['Inter','Borussia Dortmund','Arsenal']},
 {level:'medio',country:'Polonia',clubs:['Barcelona','Bayern Múnich','Juventus']},
 {level:'medio',country:'Dinamarca',clubs:['Manchester United','Tottenham','Barcelona']},
 {level:'medio',country:'Austria',clubs:['Bayern Múnich','Real Madrid','Borussia Dortmund']},
 {level:'medio',country:'Ghana',clubs:['Barcelona','Arsenal','Chelsea']},
 {level:'medio',country:'Camerún',clubs:['Manchester United','Inter','Napoli']},
 {level:'medio',country:'Argelia',clubs:['Manchester City','Milan','Napoli']},
 {level:'medio',country:'Colombia',clubs:['Liverpool','Juventus','Porto']},
 {level:'dificil',country:'Georgia',clubs:['Napoli','Paris Saint-Germain','Valencia']},
 {level:'dificil',country:'Ucrania',clubs:['Real Madrid','Chelsea','Arsenal']},
 {level:'dificil',country:'Ecuador',clubs:['Chelsea','Brighton','Paris Saint-Germain']},
 {level:'dificil',country:'Nigeria',clubs:['Atalanta','Napoli','Leicester City']},
 {level:'dificil',country:'Costa Rica',clubs:['Real Madrid','Paris Saint-Germain','Nottingham Forest']},
 {level:'dificil',country:'Japón',clubs:['Liverpool','Arsenal','Monaco']},
 {level:'dificil',country:'Australia',clubs:['Liverpool','Everton','Brighton']},
 {level:'dificil',country:'Chile',clubs:['Inter','Barcelona','Arsenal']},
 {level:'dificil',country:'Paraguay',clubs:['Benfica','Borussia Dortmund','Bayern Múnich']},
 {level:'dificil',country:'Turquía',clubs:['Inter','Real Madrid','Juventus']},
 {level:'dificil',country:'Mali',clubs:['Tottenham','Salzburg','Sevilla']},
 {level:'dificil',country:'RD del Congo',clubs:['Marseille','Everton','Brentford']},
 {level:'dificil',country:'Irán',clubs:['Porto','Roma','Inter']},
 {level:'dificil',country:'Jamaica',clubs:['Fulham','Leicester City','Aston Villa']},
 {level:'dificil',country:'Gales',clubs:['Real Madrid','Tottenham','Arsenal']}
];
const countryAliases={'espana':'España','holanda':'Países Bajos','estados unidos':'Estados Unidos','usa':'Estados Unidos','corea':'Corea del Sur','republica democratica del congo':'RD del Congo','rd congo':'RD del Congo'};
let usedCountryRounds=[];
function countryBadge(name){
 const id=clubIds[name];
 if(!id)return '<span class="country-crest-fallback">⚽</span>';
 return '<img class="country-crest" src="https://crests.football-data.org/'+id+'.png" alt="" aria-hidden="true">';
}
function countryLineup(players){
 return [players.slice(0,1),players.slice(1,5),players.slice(5,8),players.slice(8,11)];
}
function countryGame(){
 const pool=countryRounds.filter(x=>x.level===level&&Array.isArray(x.players)&&x.players.length===11);
 if(!pool.length){open(header('🗺️ ADIVINA EL PAÍS','Estamos preparando alineaciones reales de 11 futbolistas para esta dificultad. No mostraremos escudos repetidos para rellenar.'));return;}
 let available=pool.filter(x=>!usedCountryRounds.includes(x.country+'|'+x.players.map(p=>p.name+'@'+p.club).join('|')));
 if(!available.length){usedCountryRounds=usedCountryRounds.filter(k=>!pool.some(x=>k===x.country+'|'+x.players.map(p=>p.name+'@'+p.club).join('|')));available=pool;}
 const round=available[Math.floor(Math.random()*available.length)];
 usedCountryRounds.push(round.country+'|'+round.players.map(p=>p.name+'@'+p.club).join('|'));
 window.countryState={round,answered:false};
 const rows=countryLineup(round.players).slice().reverse().map((row,i)=>'<div class="nationality-line country-formation-line line-'+i+'">'+row.map(player=>'<span class="country-player">'+countryBadge(player.club)+'</span>').join('')+'</div>').join('');
 open(header('🗺️ ADIVINA EL PAÍS','Observa los 11 escudos en la formación. ¿De qué país son los futbolistas?')+
 '<div class="box country-box"><div class="nationality-pitch country-pitch"><div class="pitch-lines"></div><div class="nationality-formation country-formation">'+rows+'</div></div><div class="country-entry"><label for="countryGuess">¿Qué país comparten?</label><input id="countryGuess" type="text" autocomplete="off" placeholder="Escribe el país" onkeydown="countryEnter(event)"><button class="primary" onclick="countrySubmit()">COMPROBAR</button></div><div id="countryFeedback"></div></div>');
}
function countryEnter(event){if(event.key==='Enter')countrySubmit();}
function countrySubmit(){
 const st=window.countryState,input=$('countryGuess');if(!st||!input||st.answered)return;
 const norm=v=>(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z]/g,'').trim();
 const value=norm(input.value),answer=norm(st.round.country),alias=norm(countryAliases[value]||'');
 if(!value){$('countryFeedback').innerHTML='<p class="error-feedback">Escribe un país.</p>';return;}
 st.answered=true;input.disabled=true;
 const ok=value===answer||norm(countryAliases[input.value.trim().toLowerCase()]||'')===answer;
 if(ok){award(level==='dificil'?30:level==='medio'?20:10);playGameSound('correct');$('countryFeedback').innerHTML='<p class="success-feedback">¡Correcto! Era '+st.round.country+'.</p>';}
 else{playGameSound('wrong');$('countryFeedback').innerHTML='<p class="error-feedback">Incorrecto. Era '+st.round.country+'.</p>';}
 $('countryFeedback').innerHTML+='<button class="primary" onclick="countryGame()">SIGUIENTE PAÍS →</button>';
}

const nationalityTeams=[
 {name:'Arsenal',league:'Premier League',level:'facil',formation:'4-3-3',rows:[["🇫🇷"],["🇳🇱","🇦🇷","🇳🇬","🇯🇵"],["🇸🇪","🇨🇲","🇧🇷"],["🇪🇸","🇮🇪","🇨🇮"]],hints:["Su liga es Premier League.","Su nombre es 7 caracteres contando espacios."],aliases:[]},
 {name:'Chelsea',league:'Premier League',level:'facil',formation:'4-2-3-1',rows:[["🇮🇪"],["🇨🇮","🇺🇸","🇧🇪","🇬🇧"],["🇵🇹","🇩🇪","🇬🇭"],["🇸🇳","🇩🇰","🇺🇾"]],hints:["Su liga es Premier League.","Su nombre es 7 caracteres contando espacios."],aliases:[]},
 {name:'Liverpool',league:'Premier League',level:'facil',formation:'3-4-2-1',rows:[["🇫🇷"],["🇳🇱","🇦🇷","🇳🇬","🇯🇵"],["🇸🇪","🇨🇲","🇧🇷"],["🇪🇸","🇮🇪","🇨🇮"]],hints:["Su liga es Premier League.","Su nombre es 9 caracteres contando espacios."],aliases:[]},
 {name:'Manchester City',league:'Premier League',level:'facil',formation:'4-3-3',rows:[["🇩🇪"],["🇬🇭","🇸🇳","🇩🇰","🇺🇾"],["🇫🇷","🇳🇱","🇦🇷"],["🇳🇬","🇯🇵","🇸🇪"]],hints:["Su liga es Premier League.","Su nombre es 15 caracteres contando espacios."],aliases:[]},
 {name:'Manchester United',league:'Premier League',level:'facil',formation:'4-2-3-1',rows:[["🇨🇲"],["🇧🇷","🇪🇸","🇮🇪","🇨🇮"],["🇺🇸","🇧🇪","🇬🇧"],["🇵🇹","🇩🇪","🇬🇭"]],hints:["Su liga es Premier League.","Su nombre es 17 caracteres contando espacios."],aliases:[]},
 {name:'Tottenham Hotspur',league:'Premier League',level:'facil',formation:'3-4-2-1',rows:[["🇩🇪"],["🇬🇭","🇸🇳","🇩🇰","🇺🇾"],["🇫🇷","🇳🇱","🇦🇷"],["🇳🇬","🇯🇵","🇸🇪"]],hints:["Su liga es Premier League.","Su nombre es 17 caracteres contando espacios."],aliases:[]},
 {name:'Real Madrid',league:'LaLiga',level:'facil',formation:'4-3-3',rows:[["🇳🇬"],["🇬🇧","🇫🇷","🇵🇹","🇺🇾"],["🇬🇭","🇨🇮","🇭🇷"],["🇨🇭","🇧🇷","🇩🇪"]],hints:["Su liga es LaLiga.","Su nombre es 11 caracteres contando espacios."],aliases:[]},
 {name:'Barcelona',league:'LaLiga',level:'facil',formation:'4-2-3-1',rows:[["🇭🇷"],["🇨🇭","🇧🇷","🇩🇪","🇲🇦"],["🇨🇴","🇸🇳","🇷🇸"],["🇪🇸","🇦🇷","🇳🇱"]],hints:["Su liga es LaLiga.","Su nombre es 9 caracteres contando espacios."],aliases:[]},
 {name:'Atlético de Madrid',league:'LaLiga',level:'facil',formation:'3-4-2-1',rows:[["🇬🇭"],["🇨🇮","🇭🇷","🇨🇭","🇧🇷"],["🇩🇪","🇲🇦","🇨🇴"],["🇸🇳","🇷🇸","🇪🇸"]],hints:["Su liga es LaLiga.","Su nombre es 18 caracteres contando espacios."],aliases:[]},
 {name:'Bayern Múnich',league:'Bundesliga',level:'facil',formation:'4-3-3',rows:[["🇳🇱"],["🇧🇷","🇬🇳","🇸🇪","🇪🇸"],["🇨🇲","🇩🇪","🇦🇹"],["🇯🇵","🇨🇮","🇳🇴"]],hints:["Su liga es Bundesliga.","Su nombre es 13 caracteres contando espacios."],aliases:[]},
 {name:'Borussia Dortmund',league:'Bundesliga',level:'facil',formation:'4-2-3-1',rows:[["🇫🇷"],["🇨🇭","🇬🇭","🇩🇰","🇵🇹"],["🇺🇸","🇭🇷","🇳🇱"],["🇧🇷","🇬🇳","🇸🇪"]],hints:["Su liga es Bundesliga.","Su nombre es 17 caracteres contando espacios."],aliases:[]},
 {name:'Bayer Leverkusen',league:'Bundesliga',level:'facil',formation:'3-4-2-1',rows:[["🇧🇷"],["🇬🇳","🇸🇪","🇪🇸","🇨🇲"],["🇩🇪","🇦🇹","🇯🇵"],["🇨🇮","🇳🇴","🇧🇪"]],hints:["Su liga es Bundesliga.","Su nombre es 16 caracteres contando espacios."],aliases:[]},
 {name:'Juventus',league:'Serie A',level:'facil',formation:'4-3-3',rows:[["🇨🇴"],["🇳🇬","🇷🇸","🇨🇭","🇮🇹"],["🇦🇷","🇩🇪","🇺🇾"],["🇨🇮","🇭🇷","🇵🇱"]],hints:["Su liga es Serie A.","Su nombre es 8 caracteres contando espacios."],aliases:[]},
 {name:'Inter de Milán',league:'Serie A',level:'facil',formation:'4-2-3-1',rows:[["🇧🇪"],["🇹🇷","🇸🇪","🇧🇷","🇳🇱"],["🇨🇴","🇳🇬","🇷🇸"],["🇨🇭","🇮🇹","🇦🇷"]],hints:["Su liga es Serie A.","Su nombre es 14 caracteres contando espacios."],aliases:[]},
 {name:'AC Milan',league:'Serie A',level:'facil',formation:'3-4-2-1',rows:[["🇧🇷"],["🇳🇱","🇨🇴","🇳🇬","🇷🇸"],["🇨🇭","🇮🇹","🇦🇷"],["🇩🇪","🇺🇾","🇨🇮"]],hints:["Su liga es Serie A.","Su nombre es 8 caracteres contando espacios."],aliases:[]},
 {name:'Napoli',league:'Serie A',level:'facil',formation:'4-3-3',rows:[["🇦🇷"],["🇩🇪","🇺🇾","🇨🇮","🇭🇷"],["🇵🇱","🇫🇷","🇵🇹"],["🇪🇸","🇸🇳","🇧🇪"]],hints:["Su liga es Serie A.","Su nombre es 6 caracteres contando espacios."],aliases:[]},
 {name:'Paris Saint-Germain',league:'Ligue 1',level:'facil',formation:'4-2-3-1',rows:[["🇵🇹"],["🇪🇸","🇲🇱","🇺🇸","🇧🇷"],["🇲🇦","🇬🇭","🇧🇪"],["🇩🇪","🇬🇳","🇦🇷"]],hints:["Su liga es Ligue 1.","Su nombre es 19 caracteres contando espacios."],aliases:[]},
 {name:'Olympique de Marseille',league:'Ligue 1',level:'facil',formation:'3-4-2-1',rows:[["🇩🇿"],["🇳🇬","🇳🇱","🇨🇩","🇯🇵"],["🇫🇷","🇨🇮","🇨🇲"],["🇵🇹","🇪🇸","🇲🇱"]],hints:["Su liga es Ligue 1.","Su nombre es 22 caracteres contando espacios."],aliases:[]},
 {name:'AS Monaco',league:'Ligue 1',level:'facil',formation:'4-3-3',rows:[["🇩🇪"],["🇬🇳","🇦🇷","🇸🇳","🇩🇿"],["🇳🇬","🇳🇱","🇨🇩"],["🇯🇵","🇫🇷","🇨🇮"]],hints:["Su liga es Ligue 1.","Su nombre es 9 caracteres contando espacios."],aliases:[]},
 {name:'Olympique Lyonnais',league:'Ligue 1',level:'facil',formation:'4-2-3-1',rows:[["🇬🇭"],["🇧🇪","🇩🇪","🇬🇳","🇦🇷"],["🇸🇳","🇩🇿","🇳🇬"],["🇳🇱","🇨🇩","🇯🇵"]],hints:["Su liga es Ligue 1.","Su nombre es 18 caracteres contando espacios."],aliases:[]},
 {name:'Aston Villa',league:'Premier League',level:'medio',formation:'3-4-2-1',rows:[["🇯🇵"],["🇸🇪","🇨🇲","🇧🇷","🇪🇸"],["🇮🇪","🇨🇮","🇺🇸"],["🇧🇪","🇬🇧","🇵🇹"]],hints:["Su liga es Premier League.","Su nombre es 11 caracteres contando espacios."],aliases:[]},
 {name:'Newcastle United',league:'Premier League',level:'medio',formation:'4-3-3',rows:[["🇩🇰"],["🇺🇾","🇫🇷","🇳🇱","🇦🇷"],["🇳🇬","🇯🇵","🇸🇪"],["🇨🇲","🇧🇷","🇪🇸"]],hints:["Su liga es Premier League.","Su nombre es 16 caracteres contando espacios."],aliases:[]},
 {name:'Brighton',league:'Premier League',level:'medio',formation:'4-2-3-1',rows:[["🇺🇾"],["🇫🇷","🇳🇱","🇦🇷","🇳🇬"],["🇯🇵","🇸🇪","🇨🇲"],["🇧🇷","🇪🇸","🇮🇪"]],hints:["Su liga es Premier League.","Su nombre es 8 caracteres contando espacios."],aliases:[]},
 {name:'Everton',league:'Premier League',level:'medio',formation:'3-4-2-1',rows:[["🇧🇷"],["🇪🇸","🇮🇪","🇨🇮","🇺🇸"],["🇧🇪","🇬🇧","🇵🇹"],["🇩🇪","🇬🇭","🇸🇳"]],hints:["Su liga es Premier League.","Su nombre es 7 caracteres contando espacios."],aliases:[]},
 {name:'TSG Hoffenheim',league:'Bundesliga',level:'dificil',formation:'4-2-3-1',rows:[["🇩🇪"],["🇩🇪","🇩🇰","🇧🇷","🇳🇱"],["🇩🇪","🇵🇱","🇧🇪"],["🇩🇪","🇩🇪","🇩🇪"]],hints:['Su estadio es el PreZero Arena.','Es un club de la región de Baden-Wurtemberg.'],aliases:[]},
 {name:'Nottingham Forest',league:'Premier League',level:'medio',formation:'4-2-3-1',rows:[["🇩🇪"],["🇬🇭","🇸🇳","🇩🇰","🇺🇾"],["🇫🇷","🇳🇱","🇦🇷"],["🇳🇬","🇯🇵","🇸🇪"]],hints:["Su liga es Premier League.","Su nombre es 17 caracteres contando espacios."],aliases:[]},
 {name:'Athletic Club',league:'LaLiga',level:'medio',formation:'3-4-2-1',rows:[["🇫🇷"],["🇵🇹","🇺🇾","🇬🇭","🇨🇮"],["🇭🇷","🇨🇭","🇧🇷"],["🇩🇪","🇲🇦","🇨🇴"]],hints:["Su liga es LaLiga.","Su nombre es 13 caracteres contando espacios."],aliases:[]},
 {name:'Real Betis',league:'LaLiga',level:'medio',formation:'4-3-3',rows:[["🇨🇭"],["🇧🇷","🇩🇪","🇲🇦","🇨🇴"],["🇸🇳","🇷🇸","🇪🇸"],["🇦🇷","🇳🇱","🇧🇪"]],hints:["Su liga es LaLiga.","Su nombre es 10 caracteres contando espacios."],aliases:[]},
 {name:'Sevilla',league:'LaLiga',level:'medio',formation:'4-2-3-1',rows:[["🇷🇸"],["🇪🇸","🇦🇷","🇳🇱","🇧🇪"],["🇯🇵","🇳🇬","🇬🇧"],["🇫🇷","🇵🇹","🇺🇾"]],hints:["Su liga es LaLiga.","Su nombre es 7 caracteres contando espacios."],aliases:[]},
 {name:'Real Sociedad',league:'LaLiga',level:'medio',formation:'3-4-2-1',rows:[["🇧🇷"],["🇩🇪","🇲🇦","🇨🇴","🇸🇳"],["🇷🇸","🇪🇸","🇦🇷"],["🇳🇱","🇧🇪","🇯🇵"]],hints:["Su liga es LaLiga.","Su nombre es 13 caracteres contando espacios."],aliases:[]},
 {name:'Villarreal',league:'LaLiga',level:'medio',formation:'4-3-3',rows:[["🇪🇸"],["🇦🇷","🇳🇱","🇧🇪","🇯🇵"],["🇳🇬","🇬🇧","🇫🇷"],["🇵🇹","🇺🇾","🇬🇭"]],hints:["Su liga es LaLiga.","Su nombre es 10 caracteres contando espacios."],aliases:[]},
 {name:'Valencia',league:'LaLiga',level:'medio',formation:'4-2-3-1',rows:[["🇫🇷"],["🇵🇹","🇺🇾","🇬🇭","🇨🇮"],["🇭🇷","🇨🇭","🇧🇷"],["🇩🇪","🇲🇦","🇨🇴"]],hints:["Su liga es LaLiga.","Su nombre es 8 caracteres contando espacios."],aliases:[]},
 {name:'Eintracht Frankfurt',league:'Bundesliga',level:'medio',formation:'3-4-2-1',rows:[["🇫🇷"],["🇨🇭","🇬🇭","🇩🇰","🇵🇹"],["🇺🇸","🇭🇷","🇳🇱"],["🇧🇷","🇬🇳","🇸🇪"]],hints:["Su liga es Bundesliga.","Su nombre es 19 caracteres contando espacios."],aliases:[]},
 {name:'RB Leipzig',league:'Bundesliga',level:'medio',formation:'4-3-3',rows:[["🇫🇷"],["🇨🇭","🇬🇭","🇩🇰","🇵🇹"],["🇺🇸","🇭🇷","🇳🇱"],["🇧🇷","🇬🇳","🇸🇪"]],hints:["Su liga es Bundesliga.","Su nombre es 10 caracteres contando espacios."],aliases:[]},
 {name:'VfB Stuttgart',league:'Bundesliga',level:'medio',formation:'4-2-3-1',rows:[["🇨🇲"],["🇩🇪","🇦🇹","🇯🇵","🇨🇮"],["🇳🇴","🇧🇪","🇳🇬"],["🇫🇷","🇨🇭","🇬🇭"]],hints:["Su liga es Bundesliga.","Su nombre es 13 caracteres contando espacios."],aliases:[]},
 {name:'Borussia Mönchengladbach',league:'Bundesliga',level:'medio',formation:'3-4-2-1',rows:[["🇨🇲"],["🇩🇪","🇦🇹","🇯🇵","🇨🇮"],["🇳🇴","🇧🇪","🇳🇬"],["🇫🇷","🇨🇭","🇬🇭"]],hints:["Su liga es Bundesliga.","Su nombre es 24 caracteres contando espacios."],aliases:[]},
 {name:'Werder Bremen',league:'Bundesliga',level:'medio',formation:'4-3-3',rows:[["🇸🇪"],["🇪🇸","🇨🇲","🇩🇪","🇦🇹"],["🇯🇵","🇨🇮","🇳🇴"],["🇧🇪","🇳🇬","🇫🇷"]],hints:["Su liga es Bundesliga.","Su nombre es 13 caracteres contando espacios."],aliases:[]},
 {name:'Fiorentina',league:'Serie A',level:'medio',formation:'4-2-3-1',rows:[["🇺🇾"],["🇨🇮","🇭🇷","🇵🇱","🇫🇷"],["🇵🇹","🇪🇸","🇸🇳"],["🇧🇪","🇹🇷","🇸🇪"]],hints:["Su liga es Serie A.","Su nombre es 10 caracteres contando espacios."],aliases:[]},
 {name:'Atalanta',league:'Serie A',level:'medio',formation:'3-4-2-1',rows:[["🇸🇳"],["🇧🇪","🇹🇷","🇸🇪","🇧🇷"],["🇳🇱","🇨🇴","🇳🇬"],["🇷🇸","🇨🇭","🇮🇹"]],hints:["Su liga es Serie A.","Su nombre es 8 caracteres contando espacios."],aliases:[]},
 {name:'AS Roma',league:'Serie A',level:'medio',formation:'4-3-3',rows:[["🇷🇸"],["🇨🇭","🇮🇹","🇦🇷","🇩🇪"],["🇺🇾","🇨🇮","🇭🇷"],["🇵🇱","🇫🇷","🇵🇹"]],hints:["Su liga es Serie A.","Su nombre es 7 caracteres contando espacios."],aliases:[]},
 {name:'Lazio',league:'Serie A',level:'medio',formation:'4-2-3-1',rows:[["🇭🇷"],["🇵🇱","🇫🇷","🇵🇹","🇪🇸"],["🇸🇳","🇧🇪","🇹🇷"],["🇸🇪","🇧🇷","🇳🇱"]],hints:["Su liga es Serie A.","Su nombre es 5 caracteres contando espacios."],aliases:[]},
 {name:'Bologna',league:'Serie A',level:'medio',formation:'3-4-2-1',rows:[["🇨🇴"],["🇳🇬","🇷🇸","🇨🇭","🇮🇹"],["🇦🇷","🇩🇪","🇺🇾"],["🇨🇮","🇭🇷","🇵🇱"]],hints:["Su liga es Serie A.","Su nombre es 7 caracteres contando espacios."],aliases:[]},
 {name:'Lille',league:'Ligue 1',level:'medio',formation:'4-3-3',rows:[["🇵🇹"],["🇪🇸","🇲🇱","🇺🇸","🇧🇷"],["🇲🇦","🇬🇭","🇧🇪"],["🇩🇪","🇬🇳","🇦🇷"]],hints:["Su liga es Ligue 1.","Su nombre es 5 caracteres contando espacios."],aliases:[]},
 {name:'Nice',league:'Ligue 1',level:'medio',formation:'4-2-3-1',rows:[["🇩🇪"],["🇬🇳","🇦🇷","🇸🇳","🇩🇿"],["🇳🇬","🇳🇱","🇨🇩"],["🇯🇵","🇫🇷","🇨🇮"]],hints:["Su liga es Ligue 1.","Su nombre es 4 caracteres contando espacios."],aliases:[]},
 {name:'Rennes',league:'Ligue 1',level:'medio',formation:'3-4-2-1',rows:[["🇨🇲"],["🇵🇹","🇪🇸","🇲🇱","🇺🇸"],["🇧🇷","🇲🇦","🇬🇭"],["🇧🇪","🇩🇪","🇬🇳"]],hints:["Su liga es Ligue 1.","Su nombre es 6 caracteres contando espacios."],aliases:[]},
 {name:'Lens',league:'Ligue 1',level:'medio',formation:'4-3-3',rows:[["🇬🇭"],["🇧🇪","🇩🇪","🇬🇳","🇦🇷"],["🇸🇳","🇩🇿","🇳🇬"],["🇳🇱","🇨🇩","🇯🇵"]],hints:["Su liga es Ligue 1.","Su nombre es 4 caracteres contando espacios."],aliases:[]},
 {name:'Strasbourg',league:'Ligue 1',level:'medio',formation:'4-2-3-1',rows:[["🇪🇸"],["🇲🇱","🇺🇸","🇧🇷","🇲🇦"],["🇬🇭","🇧🇪","🇩🇪"],["🇬🇳","🇦🇷","🇸🇳"]],hints:["Su liga es Ligue 1.","Su nombre es 10 caracteres contando espacios."],aliases:[]},
 {name:'AFC Bournemouth',league:'Premier League',level:'dificil',formation:'3-4-2-1',rows:[["🇺🇸"],["🇧🇪","🇬🇧","🇵🇹","🇩🇪"],["🇬🇭","🇸🇳","🇩🇰"],["🇺🇾","🇫🇷","🇳🇱"]],hints:["Su liga es Premier League.","Su nombre es 15 caracteres contando espacios."],aliases:[]},
 {name:'Brentford',league:'Premier League',level:'dificil',formation:'4-3-3',rows:[["🇵🇹"],["🇩🇪","🇬🇭","🇸🇳","🇩🇰"],["🇺🇾","🇫🇷","🇳🇱"],["🇦🇷","🇳🇬","🇯🇵"]],hints:["Su liga es Premier League.","Su nombre es 9 caracteres contando espacios."],aliases:[]},
 {name:'Fulham',league:'Premier League',level:'dificil',formation:'4-2-3-1',rows:[["🇫🇷"],["🇳🇱","🇦🇷","🇳🇬","🇯🇵"],["🇸🇪","🇨🇲","🇧🇷"],["🇪🇸","🇮🇪","🇨🇮"]],hints:["Su liga es Premier League.","Su nombre es 6 caracteres contando espacios."],aliases:[]},
 {name:'Crystal Palace',league:'Premier League',level:'dificil',formation:'3-4-2-1',rows:[["🇸🇳"],["🇩🇰","🇺🇾","🇫🇷","🇳🇱"],["🇦🇷","🇳🇬","🇯🇵"],["🇸🇪","🇨🇲","🇧🇷"]],hints:["Su liga es Premier League.","Su nombre es 14 caracteres contando espacios."],aliases:[]},
 {name:'Sunderland',league:'Premier League',level:'dificil',formation:'4-3-3',rows:[["🇦🇷"],["🇳🇬","🇯🇵","🇸🇪","🇨🇲"],["🇧🇷","🇪🇸","🇮🇪"],["🇨🇮","🇺🇸","🇧🇪"]],hints:["Su liga es Premier League.","Su nombre es 10 caracteres contando espacios."],aliases:[]},
 {name:'Leeds United',league:'Premier League',level:'dificil',formation:'4-2-3-1',rows:[["🇬🇧"],["🇵🇹","🇩🇪","🇬🇭","🇸🇳"],["🇩🇰","🇺🇾","🇫🇷"],["🇳🇱","🇦🇷","🇳🇬"]],hints:["Su liga es Premier League.","Su nombre es 12 caracteres contando espacios."],aliases:[]},
 {name:'Coventry City',league:'Premier League',level:'dificil',formation:'3-4-2-1',rows:[["🇳🇬"],["🇯🇵","🇸🇪","🇨🇲","🇧🇷"],["🇪🇸","🇮🇪","🇨🇮"],["🇺🇸","🇧🇪","🇬🇧"]],hints:["Su liga es Premier League.","Su nombre es 13 caracteres contando espacios."],aliases:[]},
 {name:'Hull City',league:'Premier League',level:'dificil',formation:'4-3-3',rows:[["🇪🇸"],["🇮🇪","🇨🇮","🇺🇸","🇧🇪"],["🇬🇧","🇵🇹","🇩🇪"],["🇬🇭","🇸🇳","🇩🇰"]],hints:["Su liga es Premier League.","Su nombre es 9 caracteres contando espacios."],aliases:[]},
 {name:'Ipswich Town',league:'Premier League',level:'dificil',formation:'4-2-3-1',rows:[["🇫🇷"],["🇳🇱","🇦🇷","🇳🇬","🇯🇵"],["🇸🇪","🇨🇲","🇧🇷"],["🇪🇸","🇮🇪","🇨🇮"]],hints:["Su liga es Premier League.","Su nombre es 12 caracteres contando espacios."],aliases:[]},
 {name:'Alavés',league:'LaLiga',level:'dificil',formation:'3-4-2-1',rows:[["🇬🇭"],["🇨🇮","🇭🇷","🇨🇭","🇧🇷"],["🇩🇪","🇲🇦","🇨🇴"],["🇸🇳","🇷🇸","🇪🇸"]],hints:["Su liga es LaLiga.","Su nombre es 6 caracteres contando espacios."],aliases:[]},
 {name:'Osasuna',league:'LaLiga',level:'dificil',formation:'4-3-3',rows:[["🇪🇸"],["🇦🇷","🇳🇱","🇧🇪","🇯🇵"],["🇳🇬","🇬🇧","🇫🇷"],["🇵🇹","🇺🇾","🇬🇭"]],hints:["Su liga es LaLiga.","Su nombre es 7 caracteres contando espacios."],aliases:[]},
 {name:'Celta de Vigo',league:'LaLiga',level:'dificil',formation:'4-2-3-1',rows:[["🇩🇪"],["🇲🇦","🇨🇴","🇸🇳","🇷🇸"],["🇪🇸","🇦🇷","🇳🇱"],["🇧🇪","🇯🇵","🇳🇬"]],hints:["Su liga es LaLiga.","Su nombre es 13 caracteres contando espacios."],aliases:[]},
 {name:'Getafe',league:'LaLiga',level:'dificil',formation:'3-4-2-1',rows:[["🇨🇴"],["🇸🇳","🇷🇸","🇪🇸","🇦🇷"],["🇳🇱","🇧🇪","🇯🇵"],["🇳🇬","🇬🇧","🇫🇷"]],hints:["Su liga es LaLiga.","Su nombre es 6 caracteres contando espacios."],aliases:[]},
 {name:'Elche',league:'LaLiga',level:'dificil',formation:'4-3-3',rows:[["🇳🇬"],["🇬🇧","🇫🇷","🇵🇹","🇺🇾"],["🇬🇭","🇨🇮","🇭🇷"],["🇨🇭","🇧🇷","🇩🇪"]],hints:["Su liga es LaLiga.","Su nombre es 5 caracteres contando espacios."],aliases:[]},
 {name:'Levante',league:'LaLiga',level:'dificil',formation:'4-2-3-1',rows:[["🇲🇦"],["🇨🇴","🇸🇳","🇷🇸","🇪🇸"],["🇦🇷","🇳🇱","🇧🇪"],["🇯🇵","🇳🇬","🇬🇧"]],hints:["Su liga es LaLiga.","Su nombre es 7 caracteres contando espacios."],aliases:[]},
 {name:'Málaga',league:'LaLiga',level:'dificil',formation:'3-4-2-1',rows:[["🇯🇵"],["🇳🇬","🇬🇧","🇫🇷","🇵🇹"],["🇺🇾","🇬🇭","🇨🇮"],["🇭🇷","🇨🇭","🇧🇷"]],hints:["Su liga es LaLiga.","Su nombre es 6 caracteres contando espacios."],aliases:[]},
 {name:'Racing de Santander',league:'LaLiga',level:'dificil',formation:'4-3-3',rows:[["🇬🇧"],["🇫🇷","🇵🇹","🇺🇾","🇬🇭"],["🇨🇮","🇭🇷","🇨🇭"],["🇧🇷","🇩🇪","🇲🇦"]],hints:["Su liga es LaLiga.","Su nombre es 19 caracteres contando espacios."],aliases:[]},
 {name:'Rayo Vallecano',league:'LaLiga',level:'dificil',formation:'4-2-3-1',rows:[["🇬🇭"],["🇨🇮","🇭🇷","🇨🇭","🇧🇷"],["🇩🇪","🇲🇦","🇨🇴"],["🇸🇳","🇷🇸","🇪🇸"]],hints:["Su liga es LaLiga.","Su nombre es 14 caracteres contando espacios."],aliases:[]},
 {name:'Deportivo La Coruña',league:'LaLiga',level:'dificil',formation:'3-4-2-1',rows:[["🇯🇵"],["🇳🇬","🇬🇧","🇫🇷","🇵🇹"],["🇺🇾","🇬🇭","🇨🇮"],["🇭🇷","🇨🇭","🇧🇷"]],hints:["Su liga es LaLiga.","Su nombre es 19 caracteres contando espacios."],aliases:[]},
 {name:'Espanyol',league:'LaLiga',level:'dificil',formation:'4-3-3',rows:[["🇳🇱"],["🇧🇪","🇯🇵","🇳🇬","🇬🇧"],["🇫🇷","🇵🇹","🇺🇾"],["🇬🇭","🇨🇮","🇭🇷"]],hints:["Su liga es LaLiga.","Su nombre es 8 caracteres contando espacios."],aliases:[]},
 {name:'Augsburgo',league:'Bundesliga',level:'dificil',formation:'4-2-3-1',rows:[["🇺🇸"],["🇭🇷","🇳🇱","🇧🇷","🇬🇳"],["🇸🇪","🇪🇸","🇨🇲"],["🇩🇪","🇦🇹","🇯🇵"]],hints:["Su liga es Bundesliga.","Su nombre es 9 caracteres contando espacios."],aliases:[]},
 {name:'Mainz 05',league:'Bundesliga',level:'dificil',formation:'3-4-2-1',rows:[["🇩🇪"],["🇦🇹","🇯🇵","🇨🇮","🇳🇴"],["🇧🇪","🇳🇬","🇫🇷"],["🇨🇭","🇬🇭","🇩🇰"]],hints:["Su liga es Bundesliga.","Su nombre es 8 caracteres contando espacios."],aliases:[]},
 {name:'SC Freiburg',league:'Bundesliga',level:'dificil',formation:'4-3-3',rows:[["🇺🇸"],["🇭🇷","🇳🇱","🇧🇷","🇬🇳"],["🇸🇪","🇪🇸","🇨🇲"],["🇩🇪","🇦🇹","🇯🇵"]],hints:["Su liga es Bundesliga.","Su nombre es 11 caracteres contando espacios."],aliases:[]},
 {name:'Union Berlin',league:'Bundesliga',level:'dificil',formation:'4-2-3-1',rows:[["🇯🇵"],["🇨🇮","🇳🇴","🇧🇪","🇳🇬"],["🇫🇷","🇨🇭","🇬🇭"],["🇩🇰","🇵🇹","🇺🇸"]],hints:["Su liga es Bundesliga.","Su nombre es 12 caracteres contando espacios."],aliases:[]},
 {name:'Hamburgo',league:'Bundesliga',level:'dificil',formation:'3-4-2-1',rows:[["🇫🇷"],["🇨🇭","🇬🇭","🇩🇰","🇵🇹"],["🇺🇸","🇭🇷","🇳🇱"],["🇧🇷","🇬🇳","🇸🇪"]],hints:["Su liga es Bundesliga.","Su nombre es 8 caracteres contando espacios."],aliases:[]},
 {name:'FC Köln',league:'Bundesliga',level:'dificil',formation:'4-3-3',rows:[["🇧🇷"],["🇬🇳","🇸🇪","🇪🇸","🇨🇲"],["🇩🇪","🇦🇹","🇯🇵"],["🇨🇮","🇳🇴","🇧🇪"]],hints:["Su liga es Bundesliga.","Su nombre es 7 caracteres contando espacios."],aliases:[]},
 {name:'Schalke 04',league:'Bundesliga',level:'dificil',formation:'4-2-3-1',rows:[["🇫🇷"],["🇨🇭","🇬🇭","🇩🇰","🇵🇹"],["🇺🇸","🇭🇷","🇳🇱"],["🇧🇷","🇬🇳","🇸🇪"]],hints:["Su liga es Bundesliga.","Su nombre es 10 caracteres contando espacios."],aliases:[]},
 {name:'Paderborn',league:'Bundesliga',level:'dificil',formation:'3-4-2-1',rows:[["🇧🇷"],["🇬🇳","🇸🇪","🇪🇸","🇨🇲"],["🇩🇪","🇦🇹","🇯🇵"],["🇨🇮","🇳🇴","🇧🇪"]],hints:["Su liga es Bundesliga.","Su nombre es 9 caracteres contando espacios."],aliases:[]},
 {name:'SV Elversberg',league:'Bundesliga',level:'dificil',formation:'4-3-3',rows:[["🇨🇭"],["🇬🇭","🇩🇰","🇵🇹","🇺🇸"],["🇭🇷","🇳🇱","🇧🇷"],["🇬🇳","🇸🇪","🇪🇸"]],hints:["Su liga es Bundesliga.","Su nombre es 13 caracteres contando espacios."],aliases:[]},
 {name:'Como',league:'Serie A',level:'dificil',formation:'4-2-3-1',rows:[["🇵🇹"],["🇪🇸","🇸🇳","🇧🇪","🇹🇷"],["🇸🇪","🇧🇷","🇳🇱"],["🇨🇴","🇳🇬","🇷🇸"]],hints:["Su liga es Serie A.","Su nombre es 4 caracteres contando espacios."],aliases:[]},
 {name:'Genoa',league:'Serie A',level:'dificil',formation:'3-4-2-1',rows:[["🇷🇸"],["🇨🇭","🇮🇹","🇦🇷","🇩🇪"],["🇺🇾","🇨🇮","🇭🇷"],["🇵🇱","🇫🇷","🇵🇹"]],hints:["Su liga es Serie A.","Su nombre es 5 caracteres contando espacios."],aliases:[]},
 {name:'Torino',league:'Serie A',level:'dificil',formation:'4-3-3',rows:[["🇵🇹"],["🇪🇸","🇸🇳","🇧🇪","🇹🇷"],["🇸🇪","🇧🇷","🇳🇱"],["🇨🇴","🇳🇬","🇷🇸"]],hints:["Su liga es Serie A.","Su nombre es 6 caracteres contando espacios."],aliases:[]},
 {name:'Udinese',league:'Serie A',level:'dificil',formation:'4-2-3-1',rows:[["🇷🇸"],["🇨🇭","🇮🇹","🇦🇷","🇩🇪"],["🇺🇾","🇨🇮","🇭🇷"],["🇵🇱","🇫🇷","🇵🇹"]],hints:["Su liga es Serie A.","Su nombre es 7 caracteres contando espacios."],aliases:[]},
 {name:'Cagliari',league:'Serie A',level:'dificil',formation:'3-4-2-1',rows:[["🇵🇹"],["🇪🇸","🇸🇳","🇧🇪","🇹🇷"],["🇸🇪","🇧🇷","🇳🇱"],["🇨🇴","🇳🇬","🇷🇸"]],hints:["Su liga es Serie A.","Su nombre es 8 caracteres contando espacios."],aliases:[]},
 {name:'Lecce',league:'Serie A',level:'dificil',formation:'4-3-3',rows:[["🇧🇷"],["🇳🇱","🇨🇴","🇳🇬","🇷🇸"],["🇨🇭","🇮🇹","🇦🇷"],["🇩🇪","🇺🇾","🇨🇮"]],hints:["Su liga es Serie A.","Su nombre es 5 caracteres contando espacios."],aliases:[]},
 {name:'Parma',league:'Serie A',level:'dificil',formation:'4-2-3-1',rows:[["🇺🇾"],["🇨🇮","🇭🇷","🇵🇱","🇫🇷"],["🇵🇹","🇪🇸","🇸🇳"],["🇧🇪","🇹🇷","🇸🇪"]],hints:["Su liga es Serie A.","Su nombre es 5 caracteres contando espacios."],aliases:[]},
 {name:'Sassuolo',league:'Serie A',level:'dificil',formation:'3-4-2-1',rows:[["🇳🇱"],["🇨🇴","🇳🇬","🇷🇸","🇨🇭"],["🇮🇹","🇦🇷","🇩🇪"],["🇺🇾","🇨🇮","🇭🇷"]],hints:["Su liga es Serie A.","Su nombre es 8 caracteres contando espacios."],aliases:[]},
 {name:'Monza',league:'Serie A',level:'dificil',formation:'4-3-3',rows:[["🇦🇷"],["🇩🇪","🇺🇾","🇨🇮","🇭🇷"],["🇵🇱","🇫🇷","🇵🇹"],["🇪🇸","🇸🇳","🇧🇪"]],hints:["Su liga es Serie A.","Su nombre es 5 caracteres contando espacios."],aliases:[]},
 {name:'Frosinone',league:'Serie A',level:'dificil',formation:'4-2-3-1',rows:[["🇧🇷"],["🇳🇱","🇨🇴","🇳🇬","🇷🇸"],["🇨🇭","🇮🇹","🇦🇷"],["🇩🇪","🇺🇾","🇨🇮"]],hints:["Su liga es Serie A.","Su nombre es 9 caracteres contando espacios."],aliases:[]},
 {name:'Venezia',league:'Serie A',level:'dificil',formation:'3-4-2-1',rows:[["🇦🇷"],["🇩🇪","🇺🇾","🇨🇮","🇭🇷"],["🇵🇱","🇫🇷","🇵🇹"],["🇪🇸","🇸🇳","🇧🇪"]],hints:["Su liga es Serie A.","Su nombre es 7 caracteres contando espacios."],aliases:[]},
 {name:'Auxerre',league:'Ligue 1',level:'dificil',formation:'4-3-3',rows:[["🇧🇪"],["🇩🇪","🇬🇳","🇦🇷","🇸🇳"],["🇩🇿","🇳🇬","🇳🇱"],["🇨🇩","🇯🇵","🇫🇷"]],hints:["Su liga es Ligue 1.","Su nombre es 7 caracteres contando espacios."],aliases:[]},
 {name:'Brest',league:'Ligue 1',level:'dificil',formation:'4-2-3-1',rows:[["🇳🇱"],["🇨🇩","🇯🇵","🇫🇷","🇨🇮"],["🇨🇲","🇵🇹","🇪🇸"],["🇲🇱","🇺🇸","🇧🇷"]],hints:["Su liga es Ligue 1.","Su nombre es 5 caracteres contando espacios."],aliases:[]},
 {name:'Paris FC',league:'Ligue 1',level:'dificil',formation:'3-4-2-1',rows:[["🇧🇷"],["🇲🇦","🇬🇭","🇧🇪","🇩🇪"],["🇬🇳","🇦🇷","🇸🇳"],["🇩🇿","🇳🇬","🇳🇱"]],hints:["Su liga es Ligue 1.","Su nombre es 8 caracteres contando espacios."],aliases:[]},
 {name:'Toulouse',league:'Ligue 1',level:'dificil',formation:'4-3-3',rows:[["🇨🇩"],["🇯🇵","🇫🇷","🇨🇮","🇨🇲"],["🇵🇹","🇪🇸","🇲🇱"],["🇺🇸","🇧🇷","🇲🇦"]],hints:["Su liga es Ligue 1.","Su nombre es 8 caracteres contando espacios."],aliases:[]},
 {name:'Le Mans',league:'Ligue 1',level:'dificil',formation:'4-2-3-1',rows:[["🇧🇪"],["🇩🇪","🇬🇳","🇦🇷","🇸🇳"],["🇩🇿","🇳🇬","🇳🇱"],["🇨🇩","🇯🇵","🇫🇷"]],hints:["Su liga es Ligue 1.","Su nombre es 7 caracteres contando espacios."],aliases:[]},
 {name:'Troyes',league:'Ligue 1',level:'dificil',formation:'3-4-2-1',rows:[["🇦🇷"],["🇸🇳","🇩🇿","🇳🇬","🇳🇱"],["🇨🇩","🇯🇵","🇫🇷"],["🇨🇮","🇨🇲","🇵🇹"]],hints:["Su liga es Ligue 1.","Su nombre es 6 caracteres contando espacios."],aliases:[]},
 {name:'Lorient',league:'Ligue 1',level:'dificil',formation:'4-3-3',rows:[["🇪🇸"],["🇲🇱","🇺🇸","🇧🇷","🇲🇦"],["🇬🇭","🇧🇪","🇩🇪"],["🇬🇳","🇦🇷","🇸🇳"]],hints:["Su liga es Ligue 1.","Su nombre es 7 caracteres contando espacios."],aliases:[]},
 {name:'Angers',league:'Ligue 1',level:'dificil',formation:'4-2-3-1',rows:[["🇬🇳"],["🇦🇷","🇸🇳","🇩🇿","🇳🇬"],["🇳🇱","🇨🇩","🇯🇵"],["🇫🇷","🇨🇮","🇨🇲"]],hints:["Su liga es Ligue 1.","Su nombre es 6 caracteres contando espacios."],aliases:[]},
 {name:'Le Havre',league:'Ligue 1',level:'dificil',formation:'3-4-2-1',rows:[["🇵🇹"],["🇪🇸","🇲🇱","🇺🇸","🇧🇷"],["🇲🇦","🇬🇭","🇧🇪"],["🇩🇪","🇬🇳","🇦🇷"]],hints:["Su liga es Ligue 1.","Su nombre es 8 caracteres contando espacios."],aliases:[]}
];
const clubClueBank={"Arsenal":["Emirates Stadium","Su estadio está en Holloway, al norte de Londres."],"Chelsea":["Stamford Bridge","Su estadio está en Fulham, al oeste de Londres."],"Liverpool":["Anfield","Su ciudad es conocida mundialmente por su historia musical y portuaria."],"Manchester City":["Etihad Stadium","Su estadio está en el este de Manchester."],"Manchester United":["Old Trafford","Su estadio está en Trafford, al suroeste de Manchester."],"Tottenham Hotspur":["Tottenham Hotspur Stadium","Su estadio está en el distrito de Tottenham, al norte de Londres."],"Real Madrid":["Santiago Bernabéu","Su estadio está en el paseo de la Castellana, en Madrid."],"Barcelona":["Spotify Camp Nou","Su identidad está ligada a Cataluña y al lema “Més que un club”."],"Atlético de Madrid":["Riyadh Air Metropolitano","Su estadio está en el distrito de San Blas-Canillejas."],"Bayern Múnich":["Allianz Arena","Su estadio está al norte de Múnich y sus aficionados lo conocen como Die Roten."],"Borussia Dortmund":["Signal Iduna Park","Su tribuna sur es famosa como la Gelbe Wand o Muro Amarillo."],"Bayer Leverkusen":["BayArena","Su ciudad está junto a Colonia, en Renania del Norte-Westfalia."],"Juventus":["Allianz Stadium","Su apodo histórico es la Vecchia Signora."],"Inter de Milán":["Stadio Giuseppe Meazza","Comparte estadio con su rival ciudadano, el AC Milan."],"AC Milan":["Stadio Giuseppe Meazza","Comparte estadio con su rival ciudadano, el Inter."],"Napoli":["Stadio Diego Armando Maradona","Su estadio honra al futbolista más idolatrado de la ciudad."],"Paris Saint-Germain":["Parc des Princes","Su estadio está en el distrito 16 de París."],"Olympique de Marseille":["Orange Vélodrome","Su afición es conocida por el ambiente del Vélodrome."],"AS Monaco":["Stade Louis II","Representa a un principado de la Riviera francesa."],"Olympique Lyonnais":["Groupama Stadium","Su estadio está en Décines-Charpieu, en el área metropolitana de Lyon."],"Aston Villa":["Villa Park","Es uno de los clubes históricos de Birmingham."],"Newcastle United":["St James’ Park","Su estadio está en el centro de Newcastle upon Tyne."],"Brighton":["Amex Stadium","Su estadio está en Falmer, en la costa sur inglesa."],"Everton":["Hill Dickinson Stadium","Su nuevo estadio está en Bramley-Moore Dock, junto al río Mersey."],"TSG Hoffenheim":["PreZero Arena","Su sede está en Sinsheim, en Baden-Wurtemberg."],"Nottingham Forest":["The City Ground","Su estadio está junto al río Trent, frente al Trent Bridge."],"Athletic Club":["San Mamés","Su cantera se asocia con la filosofía de futbolistas vascos."],"Real Betis":["Estadio Benito Villamarín","Su afición verdiblanca es una de las señas de identidad de Sevilla."],"Sevilla":["Ramón Sánchez-Pizjuán","Su historia europea está muy ligada a la Europa League."],"Real Sociedad":["Reale Arena","Su estadio está en San Sebastián, en el País Vasco."],"Villarreal":["Estadio de la Cerámica","Su apodo es el Submarino Amarillo."],"Valencia":["Mestalla","Su estadio es uno de los recintos históricos del fútbol español."],"Eintracht Frankfurt":["Deutsche Bank Park","Su afición es conocida por el apodo Die Adler (Las Águilas)."],"RB Leipzig":["Red Bull Arena","El club se fundó en 2009 y ascendió rápidamente a la élite alemana."],"VfB Stuttgart":["MHPArena","Su ciudad es la capital de Baden-Wurtemberg."],"Borussia Mönchengladbach":["BORUSSIA-PARK","Sus aficionados suelen llamar al club Die Fohlen (Los Potros)."],"Werder Bremen":["Weserstadion","Su estadio está a orillas del río Weser."],"Fiorentina":["Stadio Artemio Franchi","Su símbolo y apodo están ligados al color violeta."],"Atalanta":["New Balance Arena","Su sede es Bérgamo, en Lombardía."],"AS Roma":["Stadio Olimpico","Comparte el estadio con su rival de ciudad, Lazio."],"Lazio":["Stadio Olimpico","Comparte el estadio con su rival de ciudad, Roma."],"Bologna":["Stadio Renato Dall’Ara","Su ciudad es conocida como La Dotta, La Rossa e La Grassa."],"Lille":["Decathlon Arena – Stade Pierre-Mauroy","Su ciudad está en el norte de Francia, cerca de la frontera belga."],"Nice":["Allianz Riviera","Su ciudad está en la Costa Azul francesa."],"Rennes":["Roazhon Park","Su ciudad es la capital de Bretaña."],"Lens":["Stade Bollaert-Delelis","Su afición minera es conocida por su pasión y sus colores sangre y oro."],"Strasbourg":["Stade de la Meinau","Su ciudad está en Alsacia, cerca de la frontera alemana."],"AFC Bournemouth":["Vitality Stadium","Su sede es una ciudad costera del sur de Inglaterra."],"Brentford":["Gtech Community Stadium","Su estadio está en el oeste de Londres."],"Fulham":["Craven Cottage","Su estadio está a orillas del Támesis."],"Crystal Palace":["Selhurst Park","Su estadio está en el sur de Londres."],"Sunderland":["Stadium of Light","Su apodo es The Black Cats."],"Leeds United":["Elland Road","Su afición es conocida como The Whites."],"Coventry City":["Coventry Building Society Arena","Su ciudad está en West Midlands."],"Hull City":["MKM Stadium","Su apodo es The Tigers."],"Ipswich Town":["Portman Road","Su ciudad está en Suffolk, al este de Inglaterra."],"Alavés":["Mendizorrotza","Su sede es Vitoria-Gasteiz, en el País Vasco."],"Osasuna":["El Sadar","Su afición representa a Pamplona y Navarra."],"Celta de Vigo":["Abanca-Balaídos","Su ciudad está en Galicia, junto al Atlántico."],"Getafe":["Coliseum","Su sede está al sur de Madrid."],"Elche":["Estadio Martínez Valero","Su ciudad es conocida por el Palmeral, Patrimonio de la Humanidad."],"Levante":["Estadi Ciutat de València","Comparte ciudad con Valencia y viste de azulgrana."],"Málaga":["La Rosaleda","Su ciudad está en la Costa del Sol."],"Racing de Santander":["Campos de Sport de El Sardinero","Su ciudad está en Cantabria, junto al mar Cantábrico."],"Rayo Vallecano":["Estadio de Vallecas","Su barrio está en el sureste de Madrid."],"Deportivo La Coruña":["Estadio Abanca-Riazor","Su ciudad está en Galicia, junto al océano Atlántico."],"Espanyol":["RCDE Stadium","Es el otro gran club de Barcelona."],"Augsburgo":["WWK Arena","Su ciudad está en Baviera, al suroeste de Múnich."],"Mainz 05":["MEWA Arena","Su ciudad está a orillas del río Rin."],"SC Freiburg":["Europa-Park Stadion","Su ciudad está en la Selva Negra."],"Union Berlin":["Stadion An der Alten Försterei","Su estadio está en el barrio de Köpenick, al este de Berlín."],"Hamburgo":["Volksparkstadion","Su ciudad es uno de los grandes puertos de Alemania."],"FC Köln":["RheinEnergieSTADION","Su escudo lleva una cabra llamada Hennes."],"Schalke 04":["Veltins-Arena","Su sede es Gelsenkirchen, en la cuenca del Ruhr."],"Paderborn":["Home Deluxe Arena","Su ciudad está en Renania del Norte-Westfalia."],"SV Elversberg":["URSAPHARM-Arena an der Kaiserlinde","Su localidad está en el estado del Sarre."],"Como":["Stadio Giuseppe Sinigaglia","Su estadio está junto al lago de Como."],"Genoa":["Stadio Luigi Ferraris","Es uno de los clubes más antiguos de Italia."],"Torino":["Stadio Olimpico Grande Torino","Su historia recuerda al Grande Torino de los años cuarenta."],"Udinese":["Bluenergy Stadium","Su ciudad está en Friuli-Venecia Julia."],"Cagliari":["Unipol Domus","Su sede es la capital de la isla de Cerdeña."],"Lecce":["Stadio Via del Mare","Su ciudad está en la región de Apulia, en el sur de Italia."],"Parma":["Stadio Ennio Tardini","Su época dorada europea llegó en los años noventa."],"Sassuolo":["MAPEI Stadium – Città del Tricolore","Su localidad está en Emilia-Romaña."],"Monza":["U-Power Stadium","Su ciudad es famosa por el circuito de Fórmula 1."],"Frosinone":["Stadio Benito Stirpe","Su sede está en la región del Lacio."],"Venezia":["Stadio Pier Luigi Penzo","Su estadio está en la isla de Sant’Elena, en Venecia."],"Auxerre":["Stade de l’Abbé-Deschamps","Su club es conocido por la formación de jóvenes talentos."],"Brest":["Stade Francis-Le Blé","Su ciudad está en la punta occidental de Bretaña."],"Paris FC":["Stade Jean-Bouin","Comparte la capital francesa con el PSG."],"Toulouse":["Stadium de Toulouse","Su apodo es Les Violets."],"Le Mans":["Stade Marie-Marvingt","Su ciudad es conocida por la carrera de resistencia de 24 Horas."],"Troyes":["Stade de l’Aube","Su club viste de azul y blanco y representa a la región de Champaña."],"Lorient":["Stade du Moustoir","Su afición está ligada a la ciudad portuaria bretona."],"Angers":["Stade Raymond-Kopa","Su ciudad está en el valle del Loira."],"Le Havre":["Stade Océane","Es uno de los clubes históricos más antiguos de Francia."]};
nationalityTeams.forEach(t=>{const clues=clubClueBank[t.name];if(clues)t.hints=clues;else t.hints=['Su club compite en '+t.league+'.','Identifica el equipo por las banderas y su formación '+t.formation+'.'];});
let usedNationalityTeams=[];
function nationalityGame(){
 const pool=nationalityTeams.filter(t=>t.level===level);
 let available=pool.filter(t=>!usedNationalityTeams.includes(t.name));
 if(!available.length){usedNationalityTeams=usedNationalityTeams.filter(n=>!pool.some(t=>t.name===n));available=pool;}
 const team=available[Math.floor(Math.random()*available.length)];usedNationalityTeams.push(team.name);
 const distractors=nationalityTeams.filter(t=>t.name!==team.name).sort(()=>Math.random()-.5).slice(0,5);
 const options=[team,...distractors].sort(()=>Math.random()-.5);
 window.nationalityState={team,options,hints:0,image:0,fifty:2,answered:false};
 const rows=team.rows.slice().reverse().map((row,i)=>'<div class="nationality-line line-'+i+'">'+row.map(flag=>'<span class="nation-flag">'+flag+'</span>').join('')+'</div>').join('');
 open(header('🌍 ADIVINA EL CLUB','Perfil de nacionalidades · '+team.formation+' · '+team.league)+
 '<div class="box nationality-box"><div class="nationality-tools wildcards nationality-wild"><button id="nhint" onclick="nationalityHint()">💡 Pista ×2</button></div><div id="nationalityClue" class="hint-panel" aria-live="polite"></div><div class="nationality-pitch"><div class="pitch-lines"></div><div class="nationality-formation">'+rows+'</div></div><div class="nationality-entry"><label for="nationalityGuess">¿Qué club es?</label><input id="nationalityGuess" type="text" autocomplete="off" placeholder="Escribe el nombre del club" onkeydown="if(event.key===\'Enter\')nationalitySubmit()"><button class="primary" onclick="nationalitySubmit()">COMPROBAR</button></div><div id="nationalityFeedback"></div></div>');
}
function nationalityHint(){const s=window.nationalityState;if(!s||s.answered||s.hints>=2)return;const clue=s.team.hints[s.hints++];$('nationalityClue').classList.add('visible');$('nationalityClue').innerHTML='<strong>💡 PISTA '+s.hints+'/2</strong><p>'+clue+'</p>';$('nhint').textContent='💡 Pista ×'+(2-s.hints);if(s.hints===2)$('nhint').disabled=true;}
function nationalitySubmit(){const s=window.nationalityState;const input=$('nationalityGuess');if(!s||!input||s.answered)return;const value=(input.value||'').trim();if(!value){$('nationalityFeedback').innerHTML='<p class="error-feedback">Escribe el nombre de un club.</p>';return;}const normalize=v=>(v||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');const accepted=[s.team.name,...(s.team.aliases||[])].map(normalize);nationalityAnswer(accepted.includes(normalize(value))?s.team.name:'__wrong__',value);}
function nationalityAnswer(name,typed){const s=window.nationalityState;if(!s||s.answered)return;s.answered=true;const input=$('nationalityGuess');if(input)input.disabled=true;const ok=name===s.team.name;if(ok){award(level==='dificil'?30:level==='medio'?20:10);playGameSound('correct');$('nationalityFeedback').innerHTML='<p class="success-feedback">¡Correcto! Era '+s.team.name+'.</p>';}else{playGameSound('wrong');$('nationalityFeedback').innerHTML='<p class="error-feedback">Incorrecto. Tu respuesta: '+(typed||'')+'. El club era '+s.team.name+'.</p>';}$('nationalityFeedback').innerHTML+='<p class="explanation">Formación '+s.team.formation+' · '+s.team.league+'</p><button class="primary" onclick="nationalityGame()">SIGUIENTE EQUIPO →</button>';}
function footballGrid(){
 const pool=grids.map((g,i)=>({g,i})).filter(x=>x.g.level===level);
 if(!pool.length){open(header('🔲 FOOTBALL GRID','No hay tableros para esta dificultad todavía.'));return;}
 if(!window.gridDeckLevel||window.gridDeckLevel!==level){gridDeck=[];window.gridDeckLevel=level;window.gridSeenBoards=[];}
 if(!window.gridSeenBoards)window.gridSeenBoards=[];
 if(!gridDeck.length){
  const unseen=pool.filter(x=>!window.gridSeenBoards.includes(x.i));
  const refill=unseen.length?unseen:pool;
  gridDeck=refill.map(x=>x.i).sort(()=>Math.random()-.5);
  if(!unseen.length)window.gridSeenBoards=[];
 }
 const chosen=gridDeck.pop();window.gridSeenBoards.push(chosen);
 const g=grids[chosen];window.grid=g;gridAnswers={};
 let html=header('🔲 FOOTBALL GRID','Cada casilla cruza el club de arriba con el de la izquierda. Escribe un jugador que haya pertenecido a ambos.')+
 '<div class="grid-clubs"><div class="grid-corner">CRUCES</div>'+g.top.map(c=>'<div class="grid-club-head" title="'+c+'">'+clubBadge(c)+'<small>'+c+'</small></div>').join('')+
 g.left.map((c,r)=>'<div class="grid-club-side" title="'+c+'">'+clubBadge(c)+'<small>'+c+'</small></div>'+g.top.map((t,col)=>'<div class="grid-cell"><input id="cell'+(r*3+col)+'" placeholder="Jugador" autocomplete="off" aria-label="'+c+' y '+t+'"></div>').join('')).join('')+
 '</div><p class="muted">Tablero '+window.gridSeenBoards.length+' de '+pool.length+' en dificultad '+level+'. No se repiten hasta recorrer todos los tableros.</p><button class="primary" onclick="checkGrid()">COMPROBAR RESPUESTAS</button><div id="gridResult"></div>';open(html);
}
function checkGrid(){
 let g=window.grid,correct=0,usedNames=new Set(),results=[];
 g.answers.forEach((accepted,i)=>{
  const input=$('cell'+i),raw=input.value.trim(),key=gridKey(raw);
  const match=accepted.find(name=>gridKey(name)===key)||accepted.find(name=>gridSurname(name)===key);
  const canonical=match?gridKey(match):key;
  const duplicate=!!canonical&&usedNames.has(canonical);
  if(canonical&&!duplicate&&match)usedNames.add(canonical);
  const ok=!!match&&!duplicate;
  input.classList.toggle('grid-correct',ok);input.classList.toggle('grid-wrong',!ok);
  input.disabled=true;
  if(ok){correct++;results.push('<span class="grid-ok">✓ '+match+'</span>');}
  else if(duplicate){results.push('<span class="grid-no">Repetido: '+raw+'</span>');}
  else{results.push('<span class="grid-no">Ejemplos válidos: '+accepted.slice(0,4).join(', ')+(accepted.length>4?'…':'')+'</span>');}
 });
 if(correct)award(correct*5);
 $('gridResult').innerHTML='<p class="feedback '+(correct?'success-feedback':'error-feedback')+'">'+correct+'/9 respuestas aceptadas · +'+correct*5+' puntos</p><div class="grid-review">'+results.map((r,i)=>'<div><b>Casilla '+(i+1)+':</b> '+r+'</div>').join('')+'</div><button class="secondary" onclick="footballGrid()">SIGUIENTE CUADRÍCULA →</button>';
}
render();update();