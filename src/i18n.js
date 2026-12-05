// Site translations (English / Spanish / Valencian).
// English is read from the DOM on load, so only es + va are stored here.
// The project name "Cloud Gardens" / "Cloud Garden" and personal names are
// kept untranslated. Values may contain inline HTML (links, <strong>).

const LINK = (href, text) =>
  `<a class="inline-link" href="${href}" target="_blank" rel="noopener">${text}</a>`;

const BC3 = 'https://www.bc3research.org/en/';
const MESO =
  'https://journals.ametsoc.org/view/journals/clim/18/5/jcli-3283.1.xml';
const ORG = 'https://tba21.org/organismoanouno';
const TBA = 'https://tba21.org/';
const THY = 'https://www.museothyssen.org/';

const translations = {
  es: {
    heroSubtitle: `Un protocolo para cultivar nubes en la cuenca del Mediterráneo occidental, iniciado por Last Resorts en ${LINK(ORG, 'Organismo')}, ${LINK(TBA, 'TBA-21')}, el ${LINK(THY, 'Museo Nacional Thyssen-Bornemisza')} y el Centro Vasco para el Cambio Climático (BC3)`,
    essayLead: `<strong>Cloud Gardens</strong> cultiva nubes para restaurar el ciclo del agua en la <strong>costa mediterránea</strong>. Su proyecto piloto es el <strong>valle del Palancia</strong>, en Valencia, donde reúne <strong>el conocimiento y la imaginación de quienes trabajan la tierra</strong>, la <strong>modelización atmosférica</strong> con el Centro Vasco para el Cambio Climático y <strong>nuevas formas de custodia y financiación</strong>. El objetivo es un primer conjunto de cloud gardens y un método que otras costas puedan utilizar.`,
    overviewTitle: `Visión general`,
    sourcesLabel: `Fuentes`,
    s01Label: `01 La costa`,
    s01Head: `Menos nubes, estaciones más secas, lluvias más intensas.`,
    s01Body: `En torno al Mediterráneo ha desaparecido aproximadamente la mitad de los humedales, y los veranos del interior se han vuelto más secos. La investigación sobre costas desecadas, de Valencia a Florida, sugiere que el uso del suelo puede cambiar dónde cae la lluvia. En la llanura litoral valenciana, marjales y arrozales se desecaron para plantar cítricos, y buena parte de esa tierra ha quedado después sellada por pueblos, carreteras e industria. Empezamos en el valle del Palancia, al norte de la ciudad.`,
    s01Cap: `Flujo de la brisa marina sobre el Mediterráneo occidental. Render ilustrativo del modelo de paisaje del proyecto.`,
    s02Label: `02 ¿Qué es un cloud garden?`,
    s02Head: `Tierra que devuelve agua al aire.`,
    s02Body: `Los árboles, los humedales y el suelo cultivado exhalan humedad en la brisa de la tarde y hacen bajar la altura a la que condensan las nubes. Un cloud garden es una parcela de tierra cultivada para la resiliencia climática regional. El primero puede empezar como una obra de land art y un lugar de encuentro; mediante la investigación y la negociación se convierte en un protocolo al que pueden sumarse los propietarios de todo un valle.`,
    s02Cap: `La base de las nubes justo por encima de las crestas del valle del Palancia. Render del modelo de paisaje del proyecto.`,
    s03Label: `03 El valle del Palancia`,
    s03Head: `El camino que sigue el agua por el aire.`,
    s03Body: `Cada tarde de verano la brisa marina llega a la costa de Sagunto cargada de humedad del Mediterráneo. Cruza la llanura litoral, recoge más de humedales, campos y árboles, y asciende por los cauces del valle hacia las crestas más allá de El Toro. Allí se enfría. Si lleva suficiente agua, se forman nubes y la lluvia vuelve río abajo. El valle bajo es una zona oficial de riesgo de inundación que abarca 13 municipios, su acuífero costero está en mal estado por la intrusión marina y en julio de 2024 el río bajó de su caudal ecológico mínimo.`,
    s03Cap: `Modelo en relieve del valle desde el puerto de Sagunto hacia el interior. El flujo de aire es ilustrativo.`,
    s04Label: `04 El mecanismo`,
    s04Head: `Cuando la tierra se seca, las nubes dejan de formarse.`,
    s04Body: `Los humedales han menguado, la tierra se ha desecado y sellado, y el aire es más cálido. La brisa llega ahora a las montañas con demasiada poca humedad, y demasiado calor, para condensar. Las nubes no se forman, la lluvia no cae y el agua deja de recircular por el valle. Esta explicación se basa en tres décadas de investigación de Millán Millán y María José Sanz, desde principios de los años noventa en el CEAM y ahora en el <a class="inline-link" href="https://www.bc3research.org/en/" target="_blank" rel="noopener">Centro Vasco para el Cambio Climático</a>, incluido <a class="inline-link" href="https://journals.ametsoc.org/view/journals/clim/18/5/jcli-3283.1.xml" target="_blank" rel="noopener">un modelo a mesoescala de los flujos atmosféricos de la región</a>. Modelos independientes respaldan el primer paso; poner a prueba la cadena completa forma parte del trabajo.`,
    s04Cap: `El umbral. Sección desde el puerto de Sagunto hasta Javalambre, escala vertical ×10. Una tarde húmeda las nubes pueden formarse a unos 1.700 m, por debajo de las crestas; una tarde seca, solo a unos 2.300 m, por encima de ellas.`,
    s05Label: `05 Lo que está en juego`,
    s05Head: `El agua que no cae en el interior vuelve de otra manera.`,
    s05Body: `Los estudios estiman que el calentamiento hizo que la lluvia del 29 de octubre de 2024 en Valencia fuera aproximadamente una quinta parte más intensa. Que el uso del suelo también influya en estas tormentas es una hipótesis creíble, aún sin comprobar. En el Palancia, la inundación oficial de 500 años de periodo de retorno afectaría a 12.798 personas.`,
    s05Cap: `Sagunto y el Palancia, con la zona oficial de inundación de 500 años en azul. Zonas inundables del SNCZI (MITECO); calados aproximados.`,
    s06Label: `06 Desde la base: el jardín digital`,
    s06Head: `Donde toman forma los futuros del valle.`,
    s06Body: `Entrevistas y talleres recogen el conocimiento, la imaginación y la esperanza que la gente tiene para este paisaje. Los dibujos de campo se convierten en esculturas dentro de un modelo del valle: Erik, voluntario en La Marjal d’Almenara, dibujó el nido de águila marina que ayudó a construir en el marjal. En el jardín digital todo ello se convierte en futuros construidos sobre el terreno real, unos realistas y otros lúdicos, y en un espacio de negociación entre ellos. Hoy el jardín digital es un modelo del terreno del valle en un motor de videojuegos, utilizado hasta ahora para filmar escenas simuladas; las funciones de escenarios son lo que construirá la próxima fase.`,
    s06Cap: `El dibujo de Erik de un nido de águila marina, convertido en escultura en el jardín digital.`,
    s07Label: `07 Técnica: modelizar tierra y cielo`,
    s07Head: `¿Qué tierra, plantada cómo, cambia la tarde?`,
    s07Body: `Con el BC3 vinculamos el uso del suelo con la modelización atmosférica en todo el valle, para encontrar las intervenciones y los lugares donde más efecto tendrían. A partir de datos de inventario ecológico, trabajamos hacia un mapa de cada parcela del valle: la intervención que le conviene, el efecto que tendría y quién la posee y la utiliza, en la medida en que se sepa.`,
    s07Cap: `Vista en nube de puntos valle arriba, desde el modelo de paisaje. Un mapa parcela por parcela es un objetivo de la próxima fase, no un resultado existente.`,
    s08Label: `08 Gobernanza: prevención con recursos locales`,
    s08Head: `Hoy el dinero llega después de la inundación.`,
    s08Body: `El Consorcio de Compensación de Seguros había pagado más de 4.000 millones de euros en indemnizaciones por las inundaciones de 2024 en noviembre de 2025. Nada de eso financia la prevención. Proponemos lo contrario: recursos locales invertidos en la tierra que mantiene viable el valle, para quienes la cultivan y para quienes viven aguas abajo. Un propietario se sumaría cumpliendo unos criterios públicos, con la tierra inscrita en un registro público y señalizada sobre el terreno. La red valenciana de refugios climáticos ya funciona así para edificios y zonas verdes, y la ley española pide a las comunidades autónomas que recompensen la tierra bajo acuerdos de custodia que protege el agua y reduce el riesgo. El piloto mide lo que hace la tierra plantada, pone precio al coste que evita y comprueba si esa evidencia puede sostener seguros y financiación pública.`,
    s08Cap: `Dibujos de encinas en el jardín digital. En el piedemonte del Palancia, iniciativas en torno a las encinas truferas muestran una forma en que la agricultura ya se está adaptando.`,
    s09Label: `09 Objetivos`,
    s09Head: `Un primer conjunto de cloud gardens.`,
    s09Body: `La próxima fase es un proyecto de 12 a 18 meses con dos niveles de ambición. Su base es el jardín digital, un borrador de protocolo puesto a prueba con propietarios, una primera parcela de ensayo y una primera estimación del coste que evitan los cloud gardens. Su forma más completa añade un primer conjunto de cloud gardens firmados, el escenario de plantación del BC3, parcelas monitorizadas y una primera mesa de negociación. La lluvia no es un resultado del piloto. Un método listo para una segunda costa, sí.`,
    s09Cap: `Nubes de tormenta formándose sobre las crestas del valle del Palancia. Render del modelo de paisaje del proyecto.`,
    locationTitle: 'Ubicación',
    capTrueTitle: 'Satélite en color real',
    capTrueDesc:
      'Observaciones anuales del Landsat sin nubes de la cuenca del Palancia y la Marjal dels Moros (1984–2026)',
    capHydroTitle: 'Mapa hidrológico por satélite',
    capHydroDesc:
      'Dinámica anual del agua superficial y los humedales (NDWI) en la cuenca del Palancia y la Marjal dels Moros (1984–2026)',
    gifCredit: 'Imágenes: Google Earth',
    teamTitle: 'Equipo',
    bioInes: `Inês Barros investiga la práctica artística como gesto ecológico, diseñando dispositivos especulativos que funcionan como prótesis ecosistémicas. Desarrolla herramientas y experimentos de campo que exploran imaginarios ecológicos más-que-humanos.`,
    bioHugo: `Hugo F. García es diseñador e investigador que trabaja en la intersección del diseño regenerativo, la innovación de materiales y las ecologías forestales. Su obra explora cómo los biomateriales pueden actuar como catalizadores de un cambio sistémico.`,
    bioJulian: `Julián Guerrero es un investigador y gestor de proyectos colombiano afincado en Madrid, cuya práctica explora el conocimiento como un proceso ecológico y relacional entre investigación, cultura y territorio.`,
    bioMahwish: `Mahwish Khalil es una arquitecta e investigadora pakistaní que actualmente enseña en la Escuela de Arquitectura de la Universidad de Syracuse. A través de la narración, el diseño y el análisis espacial, propone imaginarios alternativos para el entorno construido.`,
    bioSarina: `Sarina Lincoln es una investigadora que trabaja en gestión y gobernanza ambiental. Su investigación se centra en los sistemas socioecológicos marinos mediante una investigación e implicación participativas y orientadas a la acción.`,
    bioHarry: `El artista e investigador Harry Meadows dirige Critical Zone Observatory, un marco que explora la práctica artística, la sensorización ambiental y las colaboraciones entre artistas, diseñadores de videojuegos y ecólogos.`,
    bioLucia: `Lucia Rebolino es artista, arquitecta y diseñadora computacional que entreteje ciencia y arte en la contracartografía, los datos y las estéticas web, con un enfoque en las investigaciones sobre justicia ambiental.`,
    bioGary: `Gary Zhexi Zhang es un artista y escritor cuya obra explora las conexiones sistémicas entre la cosmología, la tecnología y la economía. Publica ampliamente sobre arte, tecnología, economía y China.`,
    interlocutorsTitle: 'Interlocutores',
    contactTitle: 'Contacto',
    contactBody: `Este es un proyecto en curso arraigado en la colaboración, el intercambio y la transdisciplinariedad. Si lo que proponemos resuena contigo o te conmueve, ponte en contacto con nosotros. Nos encantaría conocerte y escuchar tus ideas.`,
    footerFramework: 'Proyecto concebido en el marco de',
    footerCase: 'Como parte del caso',
    footerCaseSub: 'Cómo los imaginarios climáticos llegan a importar',
    footerWith: `en colaboración con el Centro Vasco para el Cambio Climático (BC3), con el apoyo adicional del Servicio Europeo de Acción Exterior`,
    roleLead: 'Artista principal',
    roleCoord: 'Coordinador de TBA-21',
    roleTeam: 'Equipo',
    footerLegal: `Los contenidos presentados en este sitio web son obra exclusiva de los investigadores de Organismo 2026. TBA21-Academy y el Museo Nacional Thyssen-Bornemisza no ejercen control editorial sobre estos contenidos y no se responsabilizan de las opiniones o representaciones expresadas en ellos. Los autores conservan sus derechos de autor, y las instituciones mencionadas respetan y utilizan sus obras de acuerdo con los términos acordados en el programa. Todas las creaciones desarrolladas en el marco del proyecto Organismo están bajo la licencia Creative Commons CC BY-SA 4.0.`
  },
  va: {
    heroSubtitle: `Un protocol per a cultivar núvols a la conca del Mediterrani occidental, iniciat per Last Resorts en ${LINK(ORG, 'Organismo')}, ${LINK(TBA, 'TBA-21')}, el ${LINK(THY, 'Museo Nacional Thyssen-Bornemisza')} i el Centre Basc per al Canvi Climàtic (BC3)`,
    essayLead: `<strong>Cloud Gardens</strong> cultiva núvols per a restaurar el cicle de l’aigua a la <strong>costa mediterrània</strong>. El seu projecte pilot és la <strong>vall del Palància</strong>, a València, on reunix <strong>el coneixement i la imaginació de qui treballa la terra</strong>, la <strong>modelització atmosfèrica</strong> amb el Centre Basc per al Canvi Climàtic i <strong>noves formes de custòdia i finançament</strong>. L’objectiu és un primer conjunt de cloud gardens i un mètode que altres costes puguen utilitzar.`,
    overviewTitle: `Visió general`,
    sourcesLabel: `Fonts`,
    s01Label: `01 La costa`,
    s01Head: `Menys núvols, estacions més seques, pluges més intenses.`,
    s01Body: `Al voltant de la Mediterrània ha desaparegut aproximadament la meitat de les zones humides, i els estius de l’interior s’han tornat més secs. La investigació sobre costes dessecades, de València a Florida, suggerix que l’ús del sòl pot canviar on cau la pluja. A la plana litoral valenciana, marjals i arrossars es van dessecar per a plantar cítrics, i bona part d’eixa terra ha quedat després segellada per pobles, carreteres i indústria. Comencem a la vall del Palància, al nord de la ciutat.`,
    s01Cap: `Flux de la marinada sobre la Mediterrània occidental. Render il·lustratiu del model de paisatge del projecte.`,
    s02Label: `02 Què és un cloud garden?`,
    s02Head: `Terra que torna aigua a l’aire.`,
    s02Body: `Els arbres, les zones humides i el sòl cultivat exhalen humitat en la marinada de la vesprada i fan baixar l’altura a què condensen els núvols. Un cloud garden és una parcel·la de terra cultivada per a la resiliència climàtica regional. El primer pot començar com una obra de land art i un lloc de trobada; per mitjà de la investigació i la negociació es convertix en un protocol al qual poden sumar-se els propietaris de tota una vall.`,
    s02Cap: `La base dels núvols just per damunt de les crestes de la vall del Palància. Render del model de paisatge del projecte.`,
    s03Label: `03 La vall del Palància`,
    s03Head: `El camí que seguix l’aigua per l’aire.`,
    s03Body: `Cada vesprada d’estiu la marinada arriba a la costa de Sagunt carregada d’humitat de la Mediterrània. Travessa la plana litoral, en replega més de zones humides, camps i arbres, i puja pels llits de la vall cap a les crestes més enllà d’El Toro. Allí es refreda. Si porta prou aigua, es formen núvols i la pluja torna riu avall. La vall baixa és una zona oficial de risc d’inundació que abasta 13 municipis, el seu aqüífer costaner està en mal estat per la intrusió marina i al juliol de 2024 el riu va baixar del seu cabal ecològic mínim.`,
    s03Cap: `Model en relleu de la vall des del port de Sagunt cap a l’interior. El flux d’aire és il·lustratiu.`,
    s04Label: `04 El mecanisme`,
    s04Head: `Quan la terra s’asseca, els núvols deixen de formar-se.`,
    s04Body: `Les zones humides han minvat, la terra s’ha dessecat i segellat, i l’aire és més càlid. La marinada arriba ara a les muntanyes amb massa poca humitat, i massa calor, per a condensar. Els núvols no es formen, la pluja no cau i l’aigua deixa de recircular per la vall. Esta explicació es basa en tres dècades d’investigació de Millán Millán i María José Sanz, des de principis dels anys noranta al CEAM i ara al <a class="inline-link" href="https://www.bc3research.org/en/" target="_blank" rel="noopener">Centre Basc per al Canvi Climàtic</a>, inclòs <a class="inline-link" href="https://journals.ametsoc.org/view/journals/clim/18/5/jcli-3283.1.xml" target="_blank" rel="noopener">un model a mesoescala dels fluxos atmosfèrics de la regió</a>. Models independents donen suport al primer pas; posar a prova la cadena completa forma part del treball.`,
    s04Cap: `El llindar. Secció des del port de Sagunt fins a Javalambre, escala vertical ×10. Una vesprada humida els núvols poden formar-se a uns 1.700 m, per davall de les crestes; una vesprada seca, només a uns 2.300 m, per damunt d’elles.`,
    s05Label: `05 El que està en joc`,
    s05Head: `L’aigua que no cau a l’interior torna d’una altra manera.`,
    s05Body: `Els estudis estimen que l’escalfament va fer que la pluja del 29 d’octubre de 2024 a València fora aproximadament una quinta part més intensa. Que l’ús del sòl també influïsca en estes tempestes és una hipòtesi creïble, encara sense comprovar. Al Palància, la inundació oficial de 500 anys de període de retorn afectaria 12.798 persones.`,
    s05Cap: `Sagunt i el Palància, amb la zona oficial d’inundació de 500 anys en blau. Zones inundables del SNCZI (MITECO); calats aproximats.`,
    s06Label: `06 Des de la base: el jardí digital`,
    s06Head: `On prenen forma els futurs de la vall.`,
    s06Body: `Entrevistes i tallers arrepleguen el coneixement, la imaginació i l’esperança que la gent té per a este paisatge. Els dibuixos de camp es convertixen en escultures dins d’un model de la vall: Erik, voluntari a La Marjal d’Almenara, va dibuixar el niu d’àguila marina que va ajudar a construir a la marjal. En el jardí digital tot això es convertix en futurs construïts sobre el terreny real, uns realistes i altres lúdics, i en un espai de negociació entre ells. Hui el jardí digital és un model del terreny de la vall en un motor de videojocs, utilitzat fins ara per a filmar escenes simulades; les funcions d’escenaris són el que construirà la pròxima fase.`,
    s06Cap: `El dibuix d’Erik d’un niu d’àguila marina, convertit en escultura en el jardí digital.`,
    s07Label: `07 Tècnica: modelitzar terra i cel`,
    s07Head: `Quina terra, plantada com, canvia la vesprada?`,
    s07Body: `Amb el BC3 vinculem l’ús del sòl amb la modelització atmosfèrica en tota la vall, per a trobar les intervencions i els llocs on més efecte tindrien. A partir de dades d’inventari ecològic, treballem cap a un mapa de cada parcel·la de la vall: la intervenció que li convé, l’efecte que tindria i qui la posseïx i la utilitza, en la mesura que se sàpia.`,
    s07Cap: `Vista en núvol de punts vall amunt, des del model de paisatge. Un mapa parcel·la per parcel·la és un objectiu de la pròxima fase, no un resultat existent.`,
    s08Label: `08 Governança: prevenció amb recursos locals`,
    s08Head: `Hui els diners arriben després de la inundació.`,
    s08Body: `El Consorci de Compensació d’Assegurances havia pagat més de 4.000 milions d’euros en indemnitzacions per les inundacions de 2024 al novembre de 2025. Res d’això finança la prevenció. Proposem el contrari: recursos locals invertits en la terra que manté viable la vall, per a qui la cultiva i per a qui viu aigües avall. Un propietari s’hi sumaria complint uns criteris públics, amb la terra inscrita en un registre públic i senyalitzada sobre el terreny. La xarxa valenciana de refugis climàtics ja funciona així per a edificis i zones verdes, i la llei espanyola demana a les comunitats autònomes que recompensen la terra sota acords de custòdia que protegix l’aigua i reduïx el risc. El pilot mesura el que fa la terra plantada, posa preu al cost que evita i comprova si eixa evidència pot sostindre assegurances i finançament públic.`,
    s08Cap: `Dibuixos d’alzines en el jardí digital. Al peu de muntanya del Palància, iniciatives al voltant de les alzines tofoneres mostren una manera en què l’agricultura ja s’està adaptant.`,
    s09Label: `09 Objectius`,
    s09Head: `Un primer conjunt de cloud gardens.`,
    s09Body: `La pròxima fase és un projecte de 12 a 18 mesos amb dos nivells d’ambició. La seua base és el jardí digital, un esborrany de protocol posat a prova amb propietaris, una primera parcel·la d’assaig i una primera estimació del cost que eviten els cloud gardens. La seua forma més completa afig un primer conjunt de cloud gardens signats, l’escenari de plantació del BC3, parcel·les monitoritzades i una primera taula de negociació. La pluja no és un resultat del pilot. Un mètode a punt per a una segona costa, sí.`,
    s09Cap: `Núvols de tempesta formant-se sobre les crestes de la vall del Palància. Render del model de paisatge del projecte.`,
    locationTitle: 'Ubicació',
    capTrueTitle: 'Satèl·lit en color real',
    capTrueDesc:
      'Observacions anuals del Landsat sense núvols de la conca del Palància i la Marjal dels Moros (1984–2026)',
    capHydroTitle: 'Mapa hidrològic per satèl·lit',
    capHydroDesc:
      'Dinàmica anual de l’aigua superficial i les zones humides (NDWI) a la conca del Palància i la Marjal dels Moros (1984–2026)',
    gifCredit: 'Imatges: Google Earth',
    teamTitle: 'Equip',
    bioInes: `Inês Barros investiga la pràctica artística com a gest ecològic, dissenyant dispositius especulatius que funcionen com a pròtesis ecosistèmiques. Desenvolupa ferramentes i experiments de camp que exploren imaginaris ecològics més-que-humans.`,
    bioHugo: `Hugo F. García és dissenyador i investigador que treballa en la intersecció del disseny regeneratiu, la innovació de materials i les ecologies forestals. La seua obra explora com els biomaterials poden actuar com a catalitzadors d’un canvi sistèmic.`,
    bioJulian: `Julián Guerrero és un investigador i gestor de projectes colombià establit a Madrid, la pràctica del qual explora el coneixement com un procés ecològic i relacional entre investigació, cultura i territori.`,
    bioMahwish: `Mahwish Khalil és una arquitecta i investigadora pakistanesa que actualment ensenya a l’Escola d’Arquitectura de la Universitat de Syracuse. A través de la narració, el disseny i l’anàlisi espacial, proposa imaginaris alternatius per a l’entorn construït.`,
    bioSarina: `Sarina Lincoln és una investigadora que treballa en gestió i governança ambiental. La seua investigació se centra en els sistemes socioecològics marins mitjançant una investigació i implicació participatives i orientades a l’acció.`,
    bioHarry: `L’artista i investigador Harry Meadows dirigix Critical Zone Observatory, un marc que explora la pràctica artística, la sensorització ambiental i les col·laboracions entre artistes, dissenyadors de videojocs i ecòlegs.`,
    bioLucia: `Lucia Rebolino és artista, arquitecta i dissenyadora computacional que entrellaça ciència i art en la contracartografia, les dades i les estètiques web, amb un enfocament en les investigacions sobre justícia ambiental.`,
    bioGary: `Gary Zhexi Zhang és un artista i escriptor l’obra del qual explora les connexions sistèmiques entre la cosmologia, la tecnologia i l’economia. Publica àmpliament sobre art, tecnologia, economia i la Xina.`,
    interlocutorsTitle: 'Interlocutors',
    contactTitle: 'Contacte',
    contactBody: `Este és un projecte en curs arrelat en la col·laboració, l’intercanvi i la transdisciplinarietat. Si el que proposem ressona amb tu o et commou, posa’t en contacte amb nosaltres. Ens encantaria conéixer-te i escoltar les teues idees.`,
    footerFramework: 'Projecte concebut en el marc de',
    footerCase: 'Com a part del cas',
    footerCaseSub: 'Com els imaginaris climàtics arriben a importar',
    footerWith: `en col·laboració amb el Centre Basc per al Canvi Climàtic (BC3), amb el suport addicional del Servici Europeu d’Acció Exterior`,
    roleLead: 'Artista principal',
    roleCoord: 'Coordinador de TBA-21',
    roleTeam: 'Equip',
    footerLegal: `Els continguts presentats en este lloc web són obra exclusiva dels investigadors d’Organismo 2026. TBA21-Academy i el Museo Nacional Thyssen-Bornemisza no exercixen control editorial sobre estos continguts i no es responsabilitzen de les opinions o representacions expressades en ells. Els autors conserven els seus drets d’autor, i les institucions mencionades respecten i utilitzen les seues obres d’acord amb els termes acordats en el programa. Totes les creacions desenvolupades en el marc del projecte Organismo estan sota la llicència Creative Commons CC BY-SA 4.0.`
  }
};

const STORAGE_KEY = 'cloud-gardens-lang';
const HTML_LANG = { en: 'en', es: 'es', va: 'ca-ES-valencia' };

const nodes = Array.from(document.querySelectorAll('[data-i18n]'));
// Capture the English baseline (may contain inline HTML) once.
const english = new Map();
nodes.forEach(node => english.set(node, node.innerHTML));

const buttons = Array.from(document.querySelectorAll('.lang-btn'));

function applyLanguage(lang) {
  const dict = translations[lang];
  nodes.forEach(node => {
    const key = node.dataset.i18n;
    if (lang === 'en' || !dict || dict[key] == null) {
      node.innerHTML = english.get(node);
    } else {
      node.innerHTML = dict[key];
    }
  });

  document.documentElement.lang = HTML_LANG[lang] || 'en';
  buttons.forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch (e) {
    /* ignore storage failures (private mode) */
  }
}

buttons.forEach(btn => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

let initial = 'en';
try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && (saved === 'en' || translations[saved])) initial = saved;
} catch (e) {
  /* ignore */
}
applyLanguage(initial);
