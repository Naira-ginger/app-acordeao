// LEGÍTIMO 4x4 (Naira Tg8597/8623, 29/11): o app original app-8765 agora le
// a Biblia de biblia.js (window.BIBLIA: PT Almeida 1911, EN KJV, ES RV1909) e as
// 16 licoes de licoes.js (window.LICOES: 4 licoes x 4 idades, texto revisado da Naira).
const bibleData = window.BIBLIA || [];
const LIC = window.LICOES || { series: [], idades: [], ordem: [], licoes: {} };
const SERIES = Object.fromEntries(LIC.series.map((s) => [s.id, s]));

// Piloto 6-10 do Nascimento (texto auditado): vira abas extras da licao nasc-7.
const pilotModules = {
  "nasc-jesus-pt": {
    historia: `<p class="eyebrow">Lição auditada - 6 a 10 anos - PT-BR - Almeida 1911</p><h2>O nascimento de Jesus</h2><p>Uma viagem enorme, um rei com medo e uma fuga de madrugada - e nada disso atrapalhou, porque Deus já cuidava de Jesus antes mesmo de Ele nascer.</p><ol class="story"><li><b>Nazaré.</b> O anjo Gabriel aparece a Maria acordada; ela pergunta, ouve a resposta e aceita: "eis aqui a serva do Senhor".<small>Lucas 1.26-38</small></li><li><b>O sonho de José.</b> Um anjo fala a José dentro de um sonho; ele acorda e obedece em tudo, sem discutir nem adiar.<small>Mateus 1.18-25</small></li><li><b>Viagem a Belém.</b> Um decreto do imperador manda recensear o povo. A família de José vem de Davi, então vão a Belém. Não há lugar, e o menino é posto numa manjedoura.<small>Lucas 2.1-7</small></li><li><b>Os pastores.</b> De noite, no campo, o anjo anuncia o Salvador; uma multidão celestial louva a Deus. Os pastores vão depressa e acham tudo como foi dito.<small>Lucas 2.8-20</small></li><li><b>Os magos e Herodes.</b> Homens do Oriente seguem uma estrela até Jerusalém. Herodes se perturba. Eles encontram o menino numa casa, o adoram e abrem ouro, incenso e mirra.<small>Mateus 2.1-12</small></li><li><b>Fuga e volta.</b> Avisado em sonho, José parte de madrugada para o Egito. Depois da morte de Herodes, a família volta e vai morar em Nazaré.<small>Mateus 2.13-23</small></li></ol><p class="note">Texto bíblico da lição auditada. O cheiro, a palha e os animais da manjedoura são <span class="tag">dramatização</span> - Lucas 2.7 diz apenas que não havia lugar e que o menino foi posto numa manjedoura.</p>`,
    cenas: `<p class="eyebrow">6 cenas ilustradas</p><h2>Plano de cenas</h2><div class="scenes"><div class="scene"><span>01</span><strong>Gabriel e Maria em Nazaré</strong><small>Foco: o rosto de Maria ouvindo o anjo</small></div><div class="scene"><span>02</span><strong>O sonho de José</strong><small>Foco: José adormecido, a luz do anjo</small></div><div class="scene"><span>03</span><strong>A estrada até Belém</strong><small>Foco: os dois pequenos numa estrada larga</small></div><div class="scene"><span>04</span><strong>A manjedoura</strong><small>Foco: o menino enrolado em panos</small></div><div class="scene"><span>05</span><strong>O anúncio aos pastores</strong><small>Foco: a luz rompendo o campo escuro</small></div><div class="scene"><span>06</span><strong>A casa dos magos</strong><small>Foco: os tesouros abertos diante do menino</small></div></div><p class="note">Ilustrações <span class="tag">pendente: método de arte</span>. Não mostrar os magos como três reis nem junto da manjedoura (Mateus 2.11 diz "casa"). <span class="tag">dramatização</span>: número de animais e roupa de figurantes.</p>`,
    mapa: `<p class="eyebrow">Mapa da história</p><h2>Seis lugares para percorrer</h2><div class="route"><div><span>1</span><strong>Nazaré</strong></div><div><span>2</span><strong>Belém</strong></div><div><span>3</span><strong>Jerusalém</strong></div><div><span>4</span><strong>Belém</strong></div><div><span>5</span><strong>Egito</strong></div><div><span>6</span><strong>Nazaré</strong></div></div><p>Em cada ponto, conte o que aconteceu ali: o anúncio a Maria (Nazaré), o nascimento (Belém), a pergunta dos magos (Jerusalém), o encontro na casa (Belém), a fuga (Egito) e a volta (Nazaré).</p><p>Miqueias 5.2: Belém foi anunciada séculos antes como a cidade de onde viria aquele que governaria Israel (Mateus 2.4-6).</p>`,
    contexto: `<h2>Leia com cuidado</h2><div class="contexts"><article><b>Quatro relatos, dois nascimentos</b><p>Mateus, Marcos, Lucas e João contam a vida de Jesus; só Mateus e Lucas narram o nascimento. Mateus conta pelo lado de José; Lucas, pelo lado de Maria.</p></article><article><b>Anjo acordada, anjo em sonho</b><p>A Maria o anjo aparece acordada, e ela conversa (Lucas 1.28-38). A José o anjo aparece sempre em sonho, e ele nunca responde - só acorda e faz (Mateus 1.20; 2.13; 2.19).</p></article><article><b>O que o texto não diz</b><p>Lucas 2.7 não cita estábulo, animais nem dono de hospedaria. Mateus não diz que os magos eram três, nem reis, nem que chegaram na noite dos pastores.</p></article></div>`,
    desafio: `<p class="eyebrow">Tela de desafio</p><h2>O que a Bíblia não diz?</h2><p>Procure cada frase no texto bíblico antes de responder. As três são falsas.</p><ul class="checks"><li>Eram três reis magos, chamados Belchior, Gaspar e Baltazar.<small>Conferir: Mateus 2.1 e 2.11</small></li><li>Os homens do Oriente chegaram a manjedoura na mesma noite dos pastores.<small>Conferir: Mateus 2.11 e Lucas 2.16</small></li><li>O dono da hospedaria mandou a família embora.<small>Conferir: Lucas 2.7</small></li></ul><p class="note">Para fechar: por que aprendemos essas coisas se elas não estão escritas? Qual é a melhor maneira de saber se algo é verdade?</p>`,
    quiz: `<p class="eyebrow">Mini quiz</p><h2>Quatro perguntas</h2><ol class="story"><li>Quem apareceu a Maria em Nazaré? <b>O anjo Gabriel.</b><small>Lucas 1.26-27</small></li><li>Como o anjo falou com José? <b>Dentro de um sonho.</b><small>Mateus 1.20</small></li><li>Onde os magos encontraram o menino? <b>Numa casa, não na manjedoura.</b><small>Mateus 2.11</small></li><li>Para onde a família fugiu por causa de Herodes? <b>Para o Egito.</b><small>Mateus 2.13-14</small></li></ol>`,
    conversa: `<p class="eyebrow">Conversa em família</p><h2>Uma pergunta para abrir</h2><blockquote>"Olhando esse caminho todo - Nazaré, Belém, Egito, Nazaré de novo - quantas vezes a família teve que mudar de lugar por causa de um aviso de Deus?"</blockquote><p>Depois: Deus deu a notícia primeiro a uns pastores que trabalhavam de noite, e não aos reis nem aos ricos. Por que será que Ele escolheu assim?</p>`,
    missao: `<p class="eyebrow">Missão fora da tela</p><h2>Olhar para quem passa despercebido</h2><p>Nesta semana, junto com um adulto, escolha uma pessoa que quase ninguém nota - alguém que limpa, vigia ou atende - e faça algo concreto por ela: um bilhete de agradecimento, um lanche, uma ajuda.</p>`,
  },
};
const PILOT = Object.assign({}, window.EXTRAS || {}, { "nasc-7": pilotModules["nasc-jesus-pt"] });

// Midia real (Tg11303; nasc-3/7 = videos por episodio Tg11309, Gemini Notebook): podcasts 15-18 e videos em partes <=10 min; leitura etapa 1/2 NAO e podcast (fora).
const MEDIA = [
  { lesson: "luz-3", serie: "luz", type: "video", format: "video", src: "./media/luz-3-ep1.mp4", title: { pt: "Vídeo · A Criação e a Luz Verdadeira · 3-6 · Parte 1/1 (7:41)", en: "Video · Creation and the True Light · 3-6 (PT) · Part 1/1 (7:41)", es: "Video · La Creación y la Luz Verdadera · 3-6 (PT) · Parte 1/1 (7:41)" }, status: "conferencia" },
  { lesson: "luz-7", serie: "luz", type: "video", format: "video", src: "./media/luz-7-ep1.mp4", title: { pt: "Vídeo · A Criação e a Luz Verdadeira · 7-10 · Parte 1/2 (8:50)", en: "Video · Creation and the True Light · 7-10 (PT) · Part 1/2 (8:50)", es: "Video · La Creación y la Luz Verdadera · 7-10 (PT) · Parte 1/2 (8:50)" }, status: "conferencia" },
  { lesson: "luz-7", serie: "luz", type: "video", format: "video", src: "./media/luz-7-ep2.mp4", title: { pt: "Vídeo · A Criação e a Luz Verdadeira · 7-10 · Parte 2/2 (6:05)", en: "Video · Creation and the True Light · 7-10 (PT) · Part 2/2 (6:05)", es: "Video · La Creación y la Luz Verdadera · 7-10 (PT) · Parte 2/2 (6:05)" }, status: "conferencia" },
  { lesson: "luz-11", serie: "luz", type: "video", format: "video", src: "./media/luz-11-ep1.mp4", title: { pt: "Vídeo · A Criação e a Luz Verdadeira · 11-14 · Parte 1/2 (5:34)", en: "Video · Creation and the True Light · 11-14 (PT) · Part 1/2 (5:34)", es: "Video · La Creación y la Luz Verdadera · 11-14 (PT) · Parte 1/2 (5:34)" }, status: "conferencia" },
  { lesson: "luz-11", serie: "luz", type: "video", format: "video", src: "./media/luz-11-ep2.mp4", title: { pt: "Vídeo · A Criação e a Luz Verdadeira · 11-14 · Parte 2/2 (7:54)", en: "Video · Creation and the True Light · 11-14 (PT) · Part 2/2 (7:54)", es: "Video · La Creación y la Luz Verdadera · 11-14 (PT) · Parte 2/2 (7:54)" }, status: "conferencia" },
  { lesson: "luz-15", serie: "luz", type: "podcast", format: "audio", src: "./media/luz-15-ep1.m4a", title: { pt: "Podcast · A Criação e a Luz Verdadeira · 15-18 · Parte 1/4 (16:14)", en: "Podcast · Creation and the True Light · 15-18 (PT) · Part 1/4 (16:14)", es: "Podcast · La Creación y la Luz Verdadera · 15-18 (PT) · Parte 1/4 (16:14)" }, status: "conferencia" },
  { lesson: "luz-15", serie: "luz", type: "podcast", format: "audio", src: "./media/luz-15-ep2.m4a", title: { pt: "Podcast · A Criação e a Luz Verdadeira · 15-18 · Parte 2/4 (12:47)", en: "Podcast · Creation and the True Light · 15-18 (PT) · Part 2/4 (12:47)", es: "Podcast · La Creación y la Luz Verdadera · 15-18 (PT) · Parte 2/4 (12:47)" }, status: "conferencia" },
  { lesson: "luz-15", serie: "luz", type: "podcast", format: "audio", src: "./media/luz-15-ep3.m4a", title: { pt: "Podcast · A Criação e a Luz Verdadeira · 15-18 · Parte 3/4 (24:45)", en: "Podcast · Creation and the True Light · 15-18 (PT) · Part 3/4 (24:45)", es: "Podcast · La Creación y la Luz Verdadera · 15-18 (PT) · Parte 3/4 (24:45)" }, status: "conferencia" },
  { lesson: "luz-15", serie: "luz", type: "podcast", format: "audio", src: "./media/luz-15-ep4.m4a", title: { pt: "Podcast · A Criação e a Luz Verdadeira · 15-18 · Parte 4/4 (21:07)", en: "Podcast · Creation and the True Light · 15-18 (PT) · Part 4/4 (21:07)", es: "Podcast · La Creación y la Luz Verdadera · 15-18 (PT) · Parte 4/4 (21:07)" }, status: "conferencia" },
  { lesson: "nasc-3", serie: "nasc", type: "video", format: "video", src: "./media/nasc-3-ep1.mp4", title: { pt: "Vídeo · O Nascimento de Jesus · 3-6 · Parte 1/2 (6:38)", en: "Video · The Birth of Jesus · 3-6 (PT) · Part 1/2 (6:38)", es: "Video · El Nacimiento de Jesús · 3-6 (PT) · Parte 1/2 (6:38)" }, status: "conferencia" },
  { lesson: "nasc-3", serie: "nasc", type: "video", format: "video", src: "./media/nasc-3-ep2.mp4", title: { pt: "Vídeo · O Nascimento de Jesus · 3-6 · Parte 2/2 (8:27)", en: "Video · The Birth of Jesus · 3-6 (PT) · Part 2/2 (8:27)", es: "Video · El Nacimiento de Jesús · 3-6 (PT) · Parte 2/2 (8:27)" }, status: "conferencia" },
  { lesson: "nasc-7", serie: "nasc", type: "video", format: "video", src: "./media/nasc-7-ep1.mp4", title: { pt: "Vídeo · O Nascimento de Jesus · 7-10 · Parte 1/3 (7:04)", en: "Video · The Birth of Jesus · 7-10 (PT) · Part 1/3 (7:04)", es: "Video · El Nacimiento de Jesús · 7-10 (PT) · Parte 1/3 (7:04)" }, status: "conferencia" },
  { lesson: "nasc-7", serie: "nasc", type: "video", format: "video", src: "./media/nasc-7-ep2.mp4", title: { pt: "Vídeo · O Nascimento de Jesus · 7-10 · Parte 2/3 (5:31)", en: "Video · The Birth of Jesus · 7-10 (PT) · Part 2/3 (5:31)", es: "Video · El Nacimiento de Jesús · 7-10 (PT) · Parte 2/3 (5:31)" }, status: "conferencia" },
  { lesson: "nasc-7", serie: "nasc", type: "video", format: "video", src: "./media/nasc-7-ep3.mp4", title: { pt: "Vídeo · O Nascimento de Jesus · 7-10 · Parte 3/3 (8:06)", en: "Video · The Birth of Jesus · 7-10 (PT) · Part 3/3 (8:06)", es: "Video · El Nacimiento de Jesús · 7-10 (PT) · Parte 3/3 (8:06)" }, status: "conferencia" },
  { lesson: "nasc-11", serie: "nasc", type: "video", format: "video", src: "./media/nasc-11-ep1.mp4", title: { pt: "Vídeo · O Nascimento de Jesus · 11-14 · Parte 1/8 (5:13)", en: "Video · The Birth of Jesus · 11-14 (PT) · Part 1/8 (5:13)", es: "Video · El Nacimiento de Jesús · 11-14 (PT) · Parte 1/8 (5:13)" }, status: "conferencia" },
  { lesson: "nasc-11", serie: "nasc", type: "video", format: "video", src: "./media/nasc-11-ep2.mp4", title: { pt: "Vídeo · O Nascimento de Jesus · 11-14 · Parte 2/8 (5:42)", en: "Video · The Birth of Jesus · 11-14 (PT) · Part 2/8 (5:42)", es: "Video · El Nacimiento de Jesús · 11-14 (PT) · Parte 2/8 (5:42)" }, status: "conferencia" },
  { lesson: "nasc-11", serie: "nasc", type: "video", format: "video", src: "./media/nasc-11-ep3.mp4", title: { pt: "Vídeo · O Nascimento de Jesus · 11-14 · Parte 3/8 (7:20)", en: "Video · The Birth of Jesus · 11-14 (PT) · Part 3/8 (7:20)", es: "Video · El Nacimiento de Jesús · 11-14 (PT) · Parte 3/8 (7:20)" }, status: "conferencia" },
  { lesson: "nasc-11", serie: "nasc", type: "video", format: "video", src: "./media/nasc-11-ep4.mp4", title: { pt: "Vídeo · O Nascimento de Jesus · 11-14 · Parte 4/8 (5:18)", en: "Video · The Birth of Jesus · 11-14 (PT) · Part 4/8 (5:18)", es: "Video · El Nacimiento de Jesús · 11-14 (PT) · Parte 4/8 (5:18)" }, status: "conferencia" },
  { lesson: "nasc-11", serie: "nasc", type: "video", format: "video", src: "./media/nasc-11-ep5.mp4", title: { pt: "Vídeo · O Nascimento de Jesus · 11-14 · Parte 5/8 (7:09)", en: "Video · The Birth of Jesus · 11-14 (PT) · Part 5/8 (7:09)", es: "Video · El Nacimiento de Jesús · 11-14 (PT) · Parte 5/8 (7:09)" }, status: "conferencia" },
  { lesson: "nasc-11", serie: "nasc", type: "video", format: "video", src: "./media/nasc-11-ep6.mp4", title: { pt: "Vídeo · O Nascimento de Jesus · 11-14 · Parte 6/8 (6:09)", en: "Video · The Birth of Jesus · 11-14 (PT) · Part 6/8 (6:09)", es: "Video · El Nacimiento de Jesús · 11-14 (PT) · Parte 6/8 (6:09)" }, status: "conferencia" },
  { lesson: "nasc-11", serie: "nasc", type: "video", format: "video", src: "./media/nasc-11-ep7.mp4", title: { pt: "Vídeo · O Nascimento de Jesus · 11-14 · Parte 7/8 (5:53)", en: "Video · The Birth of Jesus · 11-14 (PT) · Part 7/8 (5:53)", es: "Video · El Nacimiento de Jesús · 11-14 (PT) · Parte 7/8 (5:53)" }, status: "conferencia" },
  { lesson: "nasc-11", serie: "nasc", type: "video", format: "video", src: "./media/nasc-11-ep8.mp4", title: { pt: "Vídeo · O Nascimento de Jesus · 11-14 · Parte 8/8 (6:10)", en: "Video · The Birth of Jesus · 11-14 (PT) · Part 8/8 (6:10)", es: "Video · El Nacimiento de Jesús · 11-14 (PT) · Parte 8/8 (6:10)" }, status: "conferencia" },
  { lesson: "temp-3", serie: "temp", type: "video", format: "video", src: "./media/temp-3-ep1.mp4", title: { pt: "Vídeo · Jesus acalma a tempestade · 3-6 · Parte 1/1 (5:53)", en: "Video · Jesus calms the storm · 3-6 (PT) · Part 1/1 (5:53)", es: "Video · Jesús calma la tempestad · 3-6 (PT) · Parte 1/1 (5:53)" }, status: "conferencia" },
  { lesson: "temp-7", serie: "temp", type: "video", format: "video", src: "./media/temp-7-ep1.mp4", title: { pt: "Vídeo · Jesus acalma a tempestade · 7-10 · Parte 1/2 (6:34)", en: "Video · Jesus calms the storm · 7-10 (PT) · Part 1/2 (6:34)", es: "Video · Jesús calma la tempestad · 7-10 (PT) · Parte 1/2 (6:34)" }, status: "conferencia" },
  { lesson: "temp-7", serie: "temp", type: "video", format: "video", src: "./media/temp-7-ep2.mp4", title: { pt: "Vídeo · Jesus acalma a tempestade · 7-10 · Parte 2/2 (6:17)", en: "Video · Jesus calms the storm · 7-10 (PT) · Part 2/2 (6:17)", es: "Video · Jesús calma la tempestad · 7-10 (PT) · Parte 2/2 (6:17)" }, status: "conferencia" },
  { lesson: "temp-11", serie: "temp", type: "video", format: "video", src: "./media/temp-11-ep1.mp4", title: { pt: "Vídeo · Jesus acalma a tempestade · 11-14 · Parte 1/3 (6:47)", en: "Video · Jesus calms the storm · 11-14 (PT) · Part 1/3 (6:47)", es: "Video · Jesús calma la tempestad · 11-14 (PT) · Parte 1/3 (6:47)" }, status: "conferencia" },
  { lesson: "temp-11", serie: "temp", type: "video", format: "video", src: "./media/temp-11-ep2.mp4", title: { pt: "Vídeo · Jesus acalma a tempestade · 11-14 · Parte 2/3 (6:54)", en: "Video · Jesus calms the storm · 11-14 (PT) · Part 2/3 (6:54)", es: "Video · Jesús calma la tempestad · 11-14 (PT) · Parte 2/3 (6:54)" }, status: "conferencia" },
  { lesson: "temp-11", serie: "temp", type: "video", format: "video", src: "./media/temp-11-ep3.mp4", title: { pt: "Vídeo · Jesus acalma a tempestade · 11-14 · Parte 3/3 (7:54)", en: "Video · Jesus calms the storm · 11-14 (PT) · Part 3/3 (7:54)", es: "Video · Jesús calma la tempestad · 11-14 (PT) · Parte 3/3 (7:54)" }, status: "conferencia" },
  { lesson: "temp-15", serie: "temp", type: "podcast", format: "audio", src: "./media/temp-15-ep1.m4a", title: { pt: "Podcast · Jesus acalma a tempestade · 15-18 · Parte 1/4 (26:58)", en: "Podcast · Jesus calms the storm · 15-18 (PT) · Part 1/4 (26:58)", es: "Podcast · Jesús calma la tempestad · 15-18 (PT) · Parte 1/4 (26:58)" }, status: "conferencia" },
  { lesson: "temp-15", serie: "temp", type: "podcast", format: "audio", src: "./media/temp-15-ep2.m4a", title: { pt: "Podcast · Jesus acalma a tempestade · 15-18 · Parte 2/4 (23:08)", en: "Podcast · Jesus calms the storm · 15-18 (PT) · Part 2/4 (23:08)", es: "Podcast · Jesús calma la tempestad · 15-18 (PT) · Parte 2/4 (23:08)" }, status: "conferencia" },
  { lesson: "temp-15", serie: "temp", type: "podcast", format: "audio", src: "./media/temp-15-ep3.m4a", title: { pt: "Podcast · Jesus acalma a tempestade · 15-18 · Parte 3/4 (24:50)", en: "Podcast · Jesus calms the storm · 15-18 (PT) · Part 3/4 (24:50)", es: "Podcast · Jesús calma la tempestad · 15-18 (PT) · Parte 3/4 (24:50)" }, status: "conferencia" },
  { lesson: "temp-15", serie: "temp", type: "podcast", format: "audio", src: "./media/temp-15-ep4.m4a", title: { pt: "Podcast · Jesus acalma a tempestade · 15-18 · Parte 4/4 (22:14)", en: "Podcast · Jesus calms the storm · 15-18 (PT) · Part 4/4 (22:14)", es: "Podcast · Jesús calma la tempestad · 15-18 (PT) · Parte 4/4 (22:14)" }, status: "conferencia" },
  { lesson: "dan-3", serie: "dan", type: "video", format: "video", src: "./media/dan-3-desenho-novo.mp4", title: { pt: "Vídeo · Daniel na Cova dos Leões · 3-6 · Desenho novo com Téo e Nina (4:32)", en: "Video · Daniel in the Lions’ Den · 3-6 (PT) · New cartoon with Téo and Nina (4:32)", es: "Video · Daniel en el Foso de los Leones · 3-6 (PT) · Dibujo nuevo con Téo y Nina (4:32)" }, status: "ok" },
  { lesson: "dan-3", serie: "dan", type: "video", format: "video", src: "./media/dan-3-ep1-novo.mp4", title: { pt: "Vídeo · Daniel na Cova dos Leões · 3-6 · Vídeo 1 novo (4:26)", en: "Video · Daniel in the Lions’ Den · 3-6 (PT) · New video 1 (4:26)", es: "Video · Daniel en el Foso de los Leones · 3-6 (PT) · Video 1 nuevo (4:26)" }, status: "conferencia" },
  { lesson: "dan-3", serie: "dan", type: "video", format: "video", src: "./media/dan-3-ep2.mp4", title: { pt: "Vídeo · Daniel na Cova dos Leões · 3-6 · Vídeo 2 novo (6:24)", en: "Video · Daniel in the Lions’ Den · 3-6 (PT) · New video 2 (6:24)", es: "Video · Daniel en el Foso de los Leones · 3-6 (PT) · Video 2 nuevo (6:24)" }, status: "conferencia" },
  { lesson: "dan-3", serie: "dan", type: "video", format: "video", src: "./media/dan-3-ep1.mp4", title: { pt: "Vídeo · Daniel na Cova dos Leões · 3-6 · Versão antiga (7:41)", en: "Video · Daniel in the Lions’ Den · 3-6 (PT) · Old version (7:41)", es: "Video · Daniel en el Foso de los Leones · 3-6 (PT) · Versión antigua (7:41)" }, status: "conferencia" },
  { lesson: "dan-7", serie: "dan", type: "video", format: "video", src: "./media/dan-7-ep1.mp4", title: { pt: "Vídeo · Daniel na Cova dos Leões · 7-10 · Vídeo 1 novo (5:04)", en: "Video · Daniel in the Lions’ Den · 7-10 (PT) · New video 1 (5:04)", es: "Video · Daniel en el Foso de los Leones · 7-10 (PT) · Video 1 nuevo (5:04)" }, status: "conferencia" },
  { lesson: "dan-7", serie: "dan", type: "video", format: "video", src: "./media/dan-7-ep2.mp4", title: { pt: "Vídeo · Daniel na Cova dos Leões · 7-10 · Vídeo 2 (6:53)", en: "Video · Daniel in the Lions’ Den · 7-10 (PT) · Video 2 (6:53)", es: "Video · Daniel en el Foso de los Leones · 7-10 (PT) · Video 2 (6:53)" }, status: "conferencia" },
  { lesson: "dan-11", serie: "dan", type: "video", format: "video", src: "./media/dan-11-desenho.mp4", title: { pt: "Vídeo · Daniel na Cova dos Leões · 11-14 · Desenho com Jenny e Felipe (6:34)", en: "Video · Daniel in the Lions’ Den · 11-14 (PT) · Cartoon with Jenny and Felipe (6:34)", es: "Video · Daniel en el Foso de los Leones · 11-14 (PT) · Dibujo con Jenny y Felipe (6:34)" }, status: "ok" },
  { lesson: "dan-15", serie: "dan", type: "video", format: "video", src: "./media/dan-15-filme.mp4", title: { pt: "Filme · O Processo de Daniel · 15-18 (13:58)", en: "Film · The Trial of Daniel · 15-18 (PT) (13:58)", es: "Película · El Proceso de Daniel · 15-18 (PT) (13:58)" }, status: "ok" },
  ...LIC.series.filter((s) => s.id === "luz" || s.id === "dan").map((s) => ({ lesson: "", serie: s.id, type: "video", format: "video", src: "", title: s.titulo, status: "planned" })),
];

const T = {
  pt: {
    nav: { bible: "Bíblia", reader: "Leitura", lessons: "MERGULHANDO NA PALAVRA", media: "Mídia", path: "Minha trilha", access: "Acesso", admin: "Painel", preflight: "Preflight" },
    kick: { reader: "Modo leitura", lessons: "4 mergulhos × 4 idades", media: "Áudios e vídeos", path: "Sequência de estudo", access: "Produto internacional", admin: "Dados locais", preflight: "Checklist técnico" },
    brandSub: "Bíblia e mergulhos em contexto", bookmark: "Marcador", savedHere: "Salvo neste dispositivo", continue: "Continuar leitura", search: "Buscar", searchPh: "Livro, mergulho ou tema", lang: "Idioma",
    all: "Todos", allAges: "Idades", old: "Antigo", new: "Novo", openBookmark: "Abrir marcador", oldT: "Antigo Testamento", newT: "Novo Testamento",
    readChapter: "Ler capítulo", usedIn: (n) => (n ? "Usado em " + n + (n === 1 ? " mergulho" : " mergulhos") : "Leitura"),
    back: "Voltar", backLesson: "Voltar ao mergulho", prev: "Anterior", next: "Próximo", mark: "Marcador", copy: "Copiar", fav: "Favorito",
    years: "anos", open: "Abrir mergulho", done: "Feito", markDone: "Marcar feito", undone: "Desmarcar", noLesson: "Nenhum mergulho para este filtro.", noChapter: "Nenhum capítulo para este filtro.",
    tabs: { inicio: "Para começar", historia: "A história", biblia: "Na Bíblia", desafio: "Desafio", aprend: "Aprendemos", orar: "Oração", diario: "Mergulho no mistério", midia: "Vídeo e podcast", midiaPod: "Podcast", midiaVid: "Vídeo", mapa: "Mapa", contexto: "Contexto", quiz: "Quiz", conversa: "Conversa", missao: "Missão" },
    answers: "Ver respostas", central: "Frase central", passage: "Passagem", refsHelp: "Toque numa referência para ler o versículo na Bíblia, destacado.",
    diaryHelp: "Mergulho no mistério é o seu diário. Aqui é o seu tempo em secreto, em que você conversa com o Espírito Santo e anota tudo o que Ele traz ao seu coração. Fica salvo só neste aparelho.", diaryPh: "Hoje eu aprendi que...", saved: "Salvo", empty: "Esta parte ainda não foi escrita nesta faixa.", soon: "O vídeo e o podcast desta lição estão sendo preparados e chegam em breve.", soonPod: "O podcast desta lição está sendo preparado e chega em breve.", soonVid: "O vídeo desta lição está sendo preparado e chega em breve.",
    trans: "", lessonsWord: "MERGULHANDO NA PALAVRA", progress: "Progresso", languages: "Idiomas", doneLocal: "feitos neste aparelho",
    chapters: "Capítulos", testaments: "Testamentos", favs: "Favoritos", offline: "no app, offline", oldnew: "antigo e novo", local: "salvos localmente",
    audios: "Áudios", videos: "Vídeos", planned: "em preparação", ready: "pronto", videoOf: "Vídeo do mergulho",
    pathTitle: "4 mergulhos × 4 idades", pathText: (d) => d + " de 16 mergulhos feitos neste aparelho.", summaryNone: "Este capítulo aparece nos mergulhos:", summaryNoLessons: "Resumo ainda não escrito para este capítulo.",
    copied: "Copiado.",
  },

  en: {
    nav: { bible: "Bible", reader: "Reading", lessons: "DIVING INTO THE WORD", media: "Media", path: "My path", access: "Access", admin: "Panel", preflight: "Preflight" },
    kick: { reader: "Reading mode", lessons: "4 dives × 4 ages", media: "Audio and video", path: "Study sequence", access: "International product", admin: "Local data", preflight: "Technical checklist" },
    brandSub: "Bible and dives in context", bookmark: "Bookmark", savedHere: "Saved on this device", continue: "Continue reading", search: "Search", searchPh: "Book, dive or theme", lang: "Language",
    all: "All", allAges: "Ages", old: "Old", new: "New", openBookmark: "Open bookmark", oldT: "Old Testament", newT: "New Testament",
    readChapter: "Read chapter", usedIn: (n) => (n ? "Used in " + n + (n === 1 ? " dive" : " dives") : "Reading"),
    back: "Back", backLesson: "Back to the dive", prev: "Previous", next: "Next", mark: "Bookmark", copy: "Copy", fav: "Favorite",
    years: "years", open: "Open dive", done: "Done", markDone: "Mark done", undone: "Unmark", noLesson: "No dives for this filter.", noChapter: "No chapters for this filter.",
    tabs: { inicio: "Getting started", historia: "The story", biblia: "In the Bible", desafio: "Challenge", aprend: "What we learned", orar: "Prayer", diario: "Into the mystery", midia: "Video and podcast", midiaPod: "Podcast", midiaVid: "Video", mapa: "Map", contexto: "Context", quiz: "Quiz", conversa: "Talk", missao: "Mission" },
    answers: "Show answers", central: "Key sentence", passage: "Passage", refsHelp: "Tap a reference to read the highlighted verse in the Bible.",
    diaryHelp: "Into the mystery is your journal. This is your secret time to talk with the Holy Spirit and write down everything He brings to your heart. It is saved only on this device.", diaryPh: "Today I learned that...", saved: "Saved", empty: "This part has not been written for this age group yet.", soon: "The video and podcast for this lesson are being prepared and are coming soon.", soonPod: "The podcast for this lesson is being prepared and is coming soon.", soonVid: "The video for this lesson is being prepared and is coming soon.",
    transOk: "English translation of the dive, under review. Bible verses: KJV.", trans: "Translation of the dive text is under review: the text below is in Portuguese. Bible verses are in English (KJV).", lessonsWord: "DIVING INTO THE WORD", progress: "Progress", languages: "Languages", doneLocal: "done on this device",
    chapters: "Chapters", testaments: "Testaments", favs: "Favorites", offline: "in the app, offline", oldnew: "old and new", local: "saved locally",
    audios: "Audio", videos: "Videos", planned: "in preparation", ready: "ready", videoOf: "Dive video",
    pathTitle: "4 dives × 4 ages", pathText: (d) => d + " of 16 dives done on this device.", summaryNone: "This chapter appears in the dives:", summaryNoLessons: "Summary not written yet for this chapter.",
    copied: "Copied.",
  },

  es: {
    nav: { bible: "Biblia", reader: "Lectura", lessons: "SUMERGIDOS EN LA PALABRA", media: "Medios", path: "Mi camino", access: "Acceso", admin: "Panel", preflight: "Preflight" },
    kick: { reader: "Modo lectura", lessons: "4 inmersiones × 4 edades", media: "Audios y videos", path: "Secuencia de estudio", access: "Producto internacional", admin: "Datos locales", preflight: "Lista técnica" },
    brandSub: "Biblia e inmersiones en contexto", bookmark: "Marcador", savedHere: "Guardado en este dispositivo", continue: "Seguir leyendo", search: "Buscar", searchPh: "Libro, inmersión o tema", lang: "Idioma",
    all: "Todos", allAges: "Edades", old: "Antiguo", new: "Nuevo", openBookmark: "Abrir marcador", oldT: "Antiguo Testamento", newT: "Nuevo Testamento",
    readChapter: "Leer capítulo", usedIn: (n) => (n ? "Usado en " + n + (n === 1 ? " inmersión" : " inmersiones") : "Lectura"),
    back: "Volver", backLesson: "Volver a la inmersión", prev: "Anterior", next: "Siguiente", mark: "Marcador", copy: "Copiar", fav: "Favorito",
    years: "años", open: "Abrir inmersión", done: "Hecha", markDone: "Marcar hecha", undone: "Desmarcar", noLesson: "Ninguna inmersión para este filtro.", noChapter: "Ningún capítulo para este filtro.",
    tabs: { inicio: "Para empezar", historia: "La historia", biblia: "En la Biblia", desafio: "Desafío", aprend: "Aprendimos", orar: "Oración", diario: "Inmersión en el misterio", midia: "Video y podcast", midiaPod: "Podcast", midiaVid: "Video", mapa: "Mapa", contexto: "Contexto", quiz: "Quiz", conversa: "Conversación", missao: "Misión" },
    answers: "Ver respuestas", central: "Frase central", passage: "Pasaje", refsHelp: "Toca una referencia para leer el versículo destacado en la Biblia.",
    diaryHelp: "Inmersión en el misterio es tu diario. Aquí es tu tiempo en lo secreto, donde conversas con el Espíritu Santo y anotas todo lo que Él trae a tu corazón. Se guarda solo en este dispositivo.", diaryPh: "Hoy aprendí que...", saved: "Guardado", empty: "Esta parte aún no fue escrita para esta edad.", soon: "El video y el podcast de esta lección se están preparando y llegan pronto.", soonPod: "El podcast de esta lección se está preparando y llega pronto.", soonVid: "El video de esta lección se está preparando y llega pronto.",
    trans: "Traducción del texto de la inmersión en revisión: el texto de abajo está en portugués. Los versículos están en español (RV 1909).", lessonsWord: "SUMERGIDOS EN LA PALABRA", progress: "Progreso", languages: "Idiomas", doneLocal: "hechas en este dispositivo",
    chapters: "Capítulos", testaments: "Testamentos", favs: "Favoritos", offline: "en la app, sin conexión", oldnew: "antiguo y nuevo", local: "guardados localmente",
    audios: "Audios", videos: "Videos", planned: "en preparación", ready: "listo", videoOf: "Video de la inmersión",
    pathTitle: "4 inmersiones × 4 edades", pathText: (d) => d + " de 16 inmersiones hechas en este dispositivo.", summaryNone: "Este capítulo aparece en las inmersiones:", summaryNoLessons: "Resumen aún no escrito para este capítulo.",
    copied: "Copiado.",
  },
};
const t = () => T[state.language] || T.pt;
const L3 = (obj) => (obj ? obj[state.language] || obj.pt || "" : "");


const state = {
  view: "lessons",
  testament: "all",
  mediaType: "all",
  podcastFormat: "all",
  query: "",
  lessonSerie: "all",
  lessonAge: ["3-6", "7-10", "11-14", "15-18"].includes(localStorage.getItem("cv-idade")) ? localStorage.getItem("cv-idade") : "all",
  language: localStorage.getItem("bible-atmos-language") || "pt",
  theme: localStorage.getItem("bible-atmos-theme") || "light",
  plan: "individual",
  loggedIn: false,
  activeIndex: 0,
  highlight: null,
  returnLesson: null,
  watched: loadWatched(),
  favoriteChapters: JSON.parse(localStorage.getItem("bible-atmos-favorites") || "[]"),
  blue: loadBlueLight(),
  veil: loadVeil(),
  activeModulePanel: "inicio",
  activeModuleLesson: null,
};

const preflightItems = [
  { status: "ok", label: "Bíblia", text: "132 capítulos citados nas 16 lições, em PT (Almeida 1911), EN (KJV) e ES (RV 1909), domínio público." },
  { status: "ok", label: "Lições 4x4", text: "16 lições (Luz Verdadeira, Nascimento, Tempestade, Daniel 6) x (3-6, 7-10, 11-14, 15-18), texto revisado da Naira." },
  { status: "warn", label: "Tradução", text: "Corpo das lições em EN/ES em revisão: aparece em português, com aviso. Títulos, frase central e Bíblia já traduzidos." },
  { status: "warn", label: "Vídeos", text: "Vídeos das lições em preparação." },
];

function loadWatched() {
  try { return JSON.parse(localStorage.getItem("cv-feitas") || "[]"); } catch { return []; }
}
function saveWatched() {
  localStorage.setItem("cv-feitas", JSON.stringify(state.watched));
}

function getBookmark() {
  return JSON.parse(localStorage.getItem("bible-atmos-bookmark") || '{"book":"GEN","chapter":1}');
}

function saveBookmark(book, chapter) {
  localStorage.setItem("bible-atmos-bookmark", JSON.stringify({ book, chapter }));
  renderBookmarkLabel();
}

function loadBlueLight() {
  try {
    const saved = JSON.parse(localStorage.getItem("bible-atmos-bluelight") || "null");
    if (saved && typeof saved === "object") {
      return { on: Boolean(saved.on), level: Number.isFinite(saved.level) ? saved.level : 0 };
    }
  } catch (error) {
    console.log("bluelight parse", error);
  }
  // Naira 09/09 (7a rodada): sem valor salvo, a luz azul comeca DESLIGADA (nivel 0).
  // Antes o fallback 35 fazia applyBlueLight() ligar o ambar sozinho (level > 0).
  return { on: false, level: 0 };
}

function saveBlueLight() {
  localStorage.setItem("bible-atmos-bluelight", JSON.stringify(state.blue));
}

// Correcao #5: overlay quente com potencia real (mix-blend no CSS).
function applyBlueLight({ persist = true } = {}) {
  const overlay = document.getElementById("blueLight");
  const level = document.getElementById("blueLightLevel");
  // Naira 09/09: sem botao liga/desliga - a propria regua manda (0 = desligado).
  // Filtro bem mais suave, sem mix-blend: nivel 50 ~= .10, nivel 100 ~= .17.
  // So um aquecimento discreto, nao distorce a cor da tela.
  state.blue.on = state.blue.level > 0;
  const opacity = state.blue.on ? (0.03 + state.blue.level / 100 * 0.14) : 0;
  overlay.style.opacity = opacity.toFixed(3);
  overlay.hidden = !state.blue.on;
  // Espelha a opacidade numa CSS var: o #blueLight sozinho (z-index 40) nao
  // alcanca uma licao aberta com showModal() - o dialog sobe pro top layer.
  // Os pseudo-elementos .module-dialog::after & cia leem esta var.
  document.documentElement.style.setProperty("--blue-opacity", opacity.toFixed(3));
  if (level.value !== String(state.blue.level)) level.value = String(state.blue.level);
  if (persist) saveBlueLight();
}

function setBlueLight(on, options) {
  state.blue.on = Boolean(on);
  applyBlueLight(options);
}

function setBlueLevel(level) {
  state.blue.level = Math.max(0, Math.min(100, Number(level) || 0));
  applyBlueLight();
}

// Barra Clean<->Dark (Naira 09/09; 10a rodada 09/09: refeita com potencia real).
// Antes: veu branco so no Dia (nunca escurecia) + veu preto so no Noite, cada um
// preso num gradiente do <body> - efeito ~10%, "so na borda". Agora e UM overlay
// unico bipolar (#veilLayer, fixo, igual ao da luz azul), independente de tema:
//   nivel 50 = neutro (sem veu) | <50 clareia (veu BRANCO) | >50 escurece (veu PRETO).
// Os mesmos --veil-color/--veil-opacity alimentam os pseudos dos dialogos, entao
// a licao aberta escurece/clareia junto com a pagina - 100% em qualquer tela.
function loadVeil() {
  try {
    const saved = JSON.parse(localStorage.getItem("bible-atmos-veil") || "null");
    if (saved && typeof saved === "object" && Number.isFinite(saved.level)) {
      return { level: Math.max(0, Math.min(100, saved.level)) };
    }
  } catch (error) {
    console.log("veil parse", error);
  }
  // 44 ~= o veu branco leve (.066) que o Dia abria antes; slider vivo nos 2 lados.
  return { level: 44 };
}

function saveVeil() {
  localStorage.setItem("bible-atmos-veil", JSON.stringify(state.veil));
}

// level: 0 = clean total (branco .55), 50 = neutro (0), 100 = dark total (preto .72).
function veilLayer(level) {
  if (level < 50) {
    return { color: "255, 255, 255", opacity: ((50 - level) / 50) * 0.55 };
  }
  return { color: "9, 12, 15", opacity: ((level - 50) / 50) * 0.72 };
}

function applyVeil({ persist = true } = {}) {
  const root = document.documentElement;
  const range = document.getElementById("veilLevel");
  const layer = veilLayer(state.veil.level);
  root.style.setProperty("--veil-color", layer.color);
  root.style.setProperty("--veil-opacity", layer.opacity.toFixed(3));
  if (range && range.value !== String(state.veil.level)) range.value = String(state.veil.level);
  if (persist) saveVeil();
}

function setVeilLevel(level) {
  state.veil.level = Math.max(0, Math.min(100, Number(level) || 0));
  applyVeil();
}


// ---------- Licoes 4x4 ----------
function getLesson(id) {
  return LIC.licoes[id];
}
// Tg1264: 3-10 so video; 11-14 video e podcast; 15-18 so podcast.
function mediaKind(id) {
  const l = getLesson(id), a = l ? String(l.idade) : "";
  if (a === "3-6" || a === "7-10") return "vid";
  if (a === "11-14") return "both";
  // 15-18 com filme (Daniel): a aba mostra video; com filme e podcast, mostra os dois.
  const doId = MEDIA.filter((m) => m.lesson === id && m.src);
  const filme = doId.some((m) => m.format === "video"), audio = doId.some((m) => m.format === "audio");
  return filme ? (audio ? "both" : "vid") : "pod";
}
function mediaLabel(tr, id) { const k = mediaKind(id); return k === "vid" ? tr.tabs.midiaVid : k === "both" ? tr.tabs.midia : tr.tabs.midiaPod; }
function mediaSoon(tr, id) { const k = mediaKind(id); return k === "vid" ? tr.soonVid : k === "both" ? tr.soon : tr.soonPod; }
function isKids(id) {
  const l = getLesson(id);
  return !!l && ["3-6", "7-10", "11-14"].includes(String(l.idade));
}

function diveAge(lesson) {
  const [a, b] = String(lesson.idade).split("-");
  if (state.language === "en") return `DIVING INTO THE WORD, AGES ${a} TO ${b}`;
  if (state.language === "es") return `SUMERGIDOS EN LA PALABRA DE ${a} A ${b} AÑOS`;
  return `MERGULHANDO NA PALAVRA DE ${a} A ${b} ANOS`;
}

function lessonTitle(lesson) {
  return L3(SERIES[lesson.serie] && SERIES[lesson.serie].titulo);
}
function lessonTheme(lesson) {
  return L3(SERIES[lesson.serie] && SERIES[lesson.serie].tema);
}
function lessonPassage(lesson) {
  return state.language === "pt" ? lesson.passagem_pt : L3(SERIES[lesson.serie].passagem);
}
function esc(text) {
  return String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}


/* POR IDADE (Naira Tg1280/1286, 29/11): fichas 00 - FICHAS-MAE / INTERFACE E CARDS */
const AGES = ["3-6", "7-10", "11-14", "15-18"];
const AGE_INFO = {
  "3-6": { icon: "🐑", nick: { pt: "Pequenos", en: "Little ones", es: "Pequeños" } },
  "7-10": { icon: "🧭", nick: { pt: "Exploradores", en: "Explorers", es: "Exploradores" } },
  "11-14": { icon: "⛰️", nick: { pt: "Jornada", en: "Journey", es: "Jornada" } },
  "15-18": { icon: "🌳", nick: { pt: "Raiz", en: "Roots", es: "Raíz" } },
};
const AGE_TABS_PT = {
  "3-6": { inicio: "Vamos lá!", historia: "Era uma vez...", biblia: "Deus fala", aprend: "Guardei no coração", orar: "Falando com Deus" },
  "7-10": { inicio: "Pra começar", historia: "A aventura", biblia: "Na Bíblia", aprend: "Descobri!", orar: "Minha oração" },
  "11-14": { inicio: "Ponto de partida", historia: "A história", biblia: "Na Palavra", aprend: "Pra levar comigo", orar: "Conversa com Deus" },
  "15-18": { inicio: "Abertura", historia: "Contexto", biblia: "Texto bíblico", aprend: "Na prática", orar: "Oração" },
};
function ageLabel(age) {
  const [a, b] = String(age).split("-");
  if (state.language === "en") return `Ages ${a} to ${b}`;
  if (state.language === "es") return `${a} a ${b} años`;
  return `${a} a ${b} anos`;
}
const AGE_TABS_EN = {
  "3-6": { inicio: "Let's go!", historia: "Once upon a time...", biblia: "God speaks", aprend: "Kept in my heart", orar: "Talking with God" },
  "7-10": { inicio: "Let's start", historia: "The adventure", biblia: "In the Bible", aprend: "I found out!", orar: "My prayer" },
  "11-14": { inicio: "Starting point", historia: "The story", biblia: "In the Word", aprend: "To take with me", orar: "Talk with God" },
  "15-18": { inicio: "Opening", historia: "Context", biblia: "Bible text", aprend: "In practice", orar: "Prayer" },
};
const AGE_TABS_ES = {
  "3-6": { inicio: "¡Vamos!", historia: "Había una vez...", biblia: "Dios habla", aprend: "Lo guardé en el corazón", orar: "Hablando con Dios" },
  "7-10": { inicio: "Para empezar", historia: "La aventura", biblia: "En la Biblia", aprend: "¡Descubrí!", orar: "Mi oración" },
  "11-14": { inicio: "Punto de partida", historia: "La historia", biblia: "En la Palabra", aprend: "Para llevar conmigo", orar: "Charla con Dios" },
  "15-18": { inicio: "Apertura", historia: "Contexto", biblia: "Texto bíblico", aprend: "En la práctica", orar: "Oración" },
};
function tabName(panel, id) {
  const l = getLesson(id);
  const tbl = { pt: AGE_TABS_PT, en: AGE_TABS_EN, es: AGE_TABS_ES }[state.language];
  const m = tbl && l && tbl[String(l.idade)];
  return (m && m[panel]) || t().tabs[panel];
}
function setAge(age) {
  state.lessonAge = AGES.includes(age) ? age : "all";
  localStorage.setItem("cv-idade", state.lessonAge);
  document.querySelectorAll(".age-filter").forEach((peer) => peer.classList.toggle("active", peer.dataset.value === state.lessonAge));
  renderLessons();
}
function renderAgeCards(grid) {
  const pick = { pt: "Escolha a idade", en: "Choose the age", es: "Elige la edad" }[state.language] || "Escolha a idade";
  const head = document.createElement("h2");
  head.className = "age-pick-title";
  head.textContent = pick;
  grid.appendChild(head);
  AGES.forEach((age) => {
    const n = LIC.ordem.filter((id) => getLesson(id) && String(getLesson(id).idade) === age).length;
    const card = document.createElement("button");
    card.type = "button";
    card.className = "age-card";
    card.dataset.age = age;
    card.innerHTML = `<span class="age-icon" aria-hidden="true">${AGE_INFO[age].icon}</span><strong>${ageLabel(age)}</strong><span class="age-nick">${esc(L3(AGE_INFO[age].nick))}</span><span class="age-count">${n} ${({ pt: "mergulhos", en: "dives", es: "inmersiones" })[state.language] || "mergulhos"}</span>`;
    card.addEventListener("click", () => setAge(age));
    grid.appendChild(card);
  });
}

function lessonTabs(id) {
  const tabs = ["inicio", "historia", "biblia", "desafio", "aprend", "orar", "diario"];
  tabs.push("midia");
  if (PILOT[id]) tabs.push("mapa", "contexto", "quiz", "conversa", "missao");
  return tabs;
}

function chapterIndex(book, chapter) {
  return bibleData.findIndex((item) => item.livro_id === book && item.capitulo === chapter);
}

function refLabel(ref) {
  const index = chapterIndex(ref.b, ref.c);
  const chapter = bibleData[index];
  const name = chapter ? getBookName(chapter) : ref.label;
  if (!ref.v) return `${name} ${ref.c}`;
  const sep = state.language === "pt" ? "." : ":";
  return `${name} ${ref.c}${sep}${ref.v}${ref.v2 && ref.v2 > ref.v ? "-" + ref.v2 : ""}`;
}

function verseText(chapter, verse) {
  const lines = chapter.textos_biblicos[state.language] || chapter.textos_biblicos.pt;
  const line = lines.find((item) => item.split(" ")[0] === String(verse));
  return line ? line.slice(line.indexOf(" ") + 1) : "";
}

function refPreview(ref) {
  const chapter = bibleData[chapterIndex(ref.b, ref.c)];
  if (!chapter || !ref.v) return "";
  const text = verseText(chapter, ref.v);
  return text.length > 150 ? text.slice(0, 147) + "..." : text;
}

const TAB_SUM = {
  inicio: "A porta de entrada da lição. A frase central e a passagem bíblica que vamos mergulhar.",
  historia: "A história bíblica contada parte por parte, para ler com calma.",
  biblia: "Os versículos da lição. Toque em cada um para ler direto na Bíblia.",
  desafio: "Atividade para pensar e conferir no texto bíblico. As respostas ficam no final.",
  aprend: "O resumo do que esta lição nos ensina.",
  orar: "Uma oração para fechar a lição com Deus.",
  diario: "",
  midia: "Para ver e ouvir a lição.",
  mapa: "Os lugares por onde a história passa.",
  contexto: "Detalhes do tempo e do texto bíblico que ajudam a entender melhor a história.",
  quiz: "Perguntas rápidas para ver o que ficou da lição. A resposta certa vem em negrito.",
  conversa: "Perguntas para conversar em família ou no grupo depois da lição.",
  missao: "Uma tarefa prática para viver a lição durante a semana, fora da tela.",
};

function moduleHtml(id, panel) {
  const sum = state.language === "pt" && TAB_SUM[panel] ? `<p class="tab-sum">${TAB_SUM[panel]}</p>` : "";
  return sum + moduleHtmlBody(id, panel);
}

function moduleHtmlBody(id, panel) {
  const base = getLesson(id);
  const trd = base.tr && base.tr[state.language];
  const lesson = trd ? Object.assign({}, base, trd) : base;
  const tr = t();
  const notice = trd ? (tr.transOk ? `<p class="note trans">${tr.transOk}</p>` : "") : (tr.trans ? `<p class="note trans">${tr.trans}</p>` : "");
  const emptyBox = `<p class="note">${tr.empty}</p>`;
  if (PILOT[id] && PILOT[id][panel] && ["mapa", "contexto", "quiz", "conversa", "missao"].includes(panel)) {
    return notice + PILOT[id][panel];
  }
  if (panel === "inicio") {
    return (L3(lesson.frase) ? `<blockquote class="frase"><small>${tr.central}</small>${esc(L3(lesson.frase))}</blockquote>` : "") +
      `<p class="passagem"><b>${tr.passage}:</b> ${esc(lessonPassage(lesson))}</p>` + notice + (lesson.inicio || (PILOT[id] && PILOT[id].inicio) || emptyBox);
  }
  if (panel === "historia") {
    if (!lesson.partes.length) return notice + emptyBox;
    return notice + lesson.partes.map((part, i) =>
      `<section class="parte"><h3><span class="parte-num">${i + 1}</span>${part.t ? esc(part.t) : ""}</h3>${part.h}</section>`).join("");
  }
  if (panel === "biblia") {
    return `<p class="eyebrow">${esc(lessonPassage(lesson))}</p><h2>${tabName("biblia", id)}</h2><p>${tr.refsHelp}</p><div class="refs">` +
      lesson.refs.map((ref, i) => `<button type="button" class="ref-btn" data-ref="${i}"><b>${esc(refLabel(ref))}</b><span>${esc(refPreview(ref))}</span></button>`).join("") + "</div>";
  }
  if (panel === "desafio") {
    return notice + (lesson.desafio || emptyBox) + (lesson.resp ? `<details class="respostas"><summary>${tr.answers}</summary>${lesson.resp}</details>` : "");
  }
  if (panel === "aprend") return notice + (lesson.aprend || emptyBox);
  if (panel === "orar") return notice + (lesson.orar || emptyBox);
  if (panel === "diario") {
    const saved = localStorage.getItem(`cv-diario-${id}`) || "";
    return `<h2>${tr.tabs.diario}</h2><p>${tr.diaryHelp}</p>` +
      `<textarea id="diaryText" class="diary" rows="9" placeholder="${esc(tr.diaryPh)}">${esc(saved)}</textarea><p class="result-text" id="diaryStatus"></p>`;
  }
  if (panel === "midia") {
    const k = mediaKind(id);
    const items = MEDIA.filter((m) => m.lesson === id && ((m.src && m.status === "ok" && !(k === "vid" && m.format !== "video") && !(k === "pod" && m.format === "video")) || m.status === "conferencia" || m.status === "notebooklm"));
    const head = `<h2>${mediaLabel(tr, id)}</h2>`;
    if (!items.length) return head + `<p>${mediaSoon(tr, id)}</p>`;
    return head + items.map((m) =>
      `<div class="audio-item"><b>${esc(L3(m.title))}</b>${m.status === "conferencia" ? `<span class="media-selo">EM CONFERÊNCIA</span>` : m.status === "notebooklm" ? `<span class="media-selo">SÓ NO NOTEBOOKLM, FALTA BAIXAR</span>` : ""}${!m.src ? "" : m.format === "video" ? `<video controls playsinline preload="metadata" src="${m.src}"></video>` : `<audio controls preload="none" src="${m.src}"></audio>`}</div>`).join("");
  }
  return emptyBox;
}


function renderModuleNav(id) {
  const nav = document.getElementById("moduleNav");
  const scenes = ["a", "b", "c", "d"];
  nav.replaceChildren(...lessonTabs(id).map((panel, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.panel = panel;
    button.dataset.scene = scenes[i % 4];
    button.textContent = panel === "midia" ? mediaLabel(t(), id) : tabName(panel, id);
    button.addEventListener("click", () => renderModulePanel(panel));
    return button;
  }));
}

function renderModulePanel(panel) {
  const id = state.activeModuleLesson;
  if (!id || !getLesson(id)) return;
  if (!lessonTabs(id).includes(panel)) panel = "inicio";
  state.activeModulePanel = panel;
  const content = document.getElementById("moduleContent");
  content.innerHTML = moduleHtml(id, panel);
  content.scrollTop = 0;
  let sceneLetter = "";
  document.querySelectorAll("#moduleNav button").forEach((button) => {
    const on = button.dataset.panel === panel;
    button.classList.toggle("active", on);
    if (on && button.dataset.scene) sceneLetter = button.dataset.scene;
  });
  const dlg = document.getElementById("lessonModuleDialog");
  if (dlg && sceneLetter) dlg.dataset.scene = sceneLetter;
  content.querySelectorAll(".ref-btn").forEach((button) => {
    button.addEventListener("click", () => openRef(id, getLesson(id).refs[Number(button.dataset.ref)]));
  });
  content.querySelectorAll("a.vref").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const d = link.dataset;
      const v = Number(d.v) || 0;
      openRef(id, { b: d.b, c: Number(d.c), v, v2: Number(d.v2) || v }, panel);
    });
  });
  const diary = document.getElementById("diaryText");
  if (diary) {
    diary.addEventListener("input", () => {
      localStorage.setItem(`cv-diario-${id}`, diary.value);
      document.getElementById("diaryStatus").textContent = `${t().saved} · ${new Date().toLocaleTimeString()}`;
    });
  }
}

function renderModuleHeader(id) {
  const lesson = getLesson(id);
  document.getElementById("moduleMeta").textContent = diveAge(lesson);
  document.getElementById("moduleTitle").textContent = lessonTitle(lesson).toUpperCase();
  const done = document.getElementById("moduleDone");
  done.textContent = state.watched.includes(id) ? `✓ ${t().done}` : t().markDone;
  done.classList.toggle("active", state.watched.includes(id));
}

function openLessonModule(id, panel = "inicio") {
  if (!getLesson(id)) return;
  state.activeModuleLesson = id;
  document.getElementById("lessonModuleDialog").dataset.age = getLesson(id).idade;
  renderModuleHeader(id);
  renderModuleNav(id);
  if (panel !== "inicio") renderModulePanel(panel); else renderModuleNav(id);
  const dlg = document.getElementById("lessonModuleDialog");
  if (!dlg.open) dlg.showModal();
  history.replaceState(null, "", `#lesson=${id}`);
}

function toggleDone(id) {
  const index = state.watched.indexOf(id);
  if (index >= 0) state.watched.splice(index, 1);
  else state.watched.push(id);
  saveWatched();
  renderLessons();
  renderTimeline();
  if (state.activeModuleLesson === id) renderModuleHeader(id);
}

function openRef(id, ref, panel = "biblia") {
  const index = chapterIndex(ref.b, ref.c);
  if (index < 0) return;
  state.returnLesson = { id, panel };
  state.highlight = ref.v ? { book: ref.b, chapter: ref.c, from: ref.v, to: Math.max(ref.v, ref.v2 || ref.v) } : null;
  document.getElementById("lessonModuleDialog").close();
  openChapter(index, { keepHighlight: true });
  const first = document.querySelector("#verseList p.hl");
  if (first) first.scrollIntoView({ block: "center" });
}

function backFromReader() {
  if (state.returnLesson) {
    const back = state.returnLesson;
    state.returnLesson = null;
    state.highlight = null;
    setView("lessons");
    openLessonModule(back.id, back.panel);
    return;
  }
  setView("bible");
}


// ---------- Biblia e telas (base do app-8765) ----------
function getChapter(index = state.activeIndex) {
  return bibleData[index] || bibleData[0];
}
function getBookName(chapter = getChapter()) {
  return chapter.book_names[state.language] || chapter.book_names.pt;
}
function getUi(chapter = getChapter()) {
  return chapter.interface_traducoes[state.language] || chapter.interface_traducoes.pt;
}

function setView(view) {
  if (!document.getElementById(`${view}View`)) return;
  state.view = view;
  document.querySelectorAll(".nav-tab").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  document.querySelectorAll(".view").forEach((section) => section.classList.toggle("active", section.id === `${view}View`));
  const sceneTab = document.querySelector(`.nav-tab[data-view="${view}"]`);
  if (sceneTab && sceneTab.dataset.scene) document.body.dataset.scene = sceneTab.dataset.scene;
  document.getElementById("viewTitle").textContent = t().nav[view];
  document.getElementById("viewKicker").textContent = view === "bible" ? getUi().titulo_app : t().kick[view];
  document.body.classList.toggle("reader-active", view === "reader");
  renderStatus();
  if (view === "reader") renderReader();
  if (view === "lessons") renderLessons();
  if (view === "media") renderMedia();
  if (view === "path") renderTimeline();
}

const SUN_SVG = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#F2B138" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3.8" fill="#F2B138" stroke="none"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.5 1.5M16.9 16.9l1.5 1.5M18.4 5.6l-1.5 1.5M7.1 16.9l-1.5 1.5"/></svg>';
const MOON_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M15.4 2.1a9 9 0 1 0 6.5 12.4A7.4 7.4 0 0 1 15.4 2.1z"/></svg>';

function setTheme(theme) {
  state.theme = theme;
  localStorage.setItem("bible-atmos-theme", theme);
  document.documentElement.dataset.theme = theme;
  document.getElementById("themeToggle").innerHTML = theme === "dark" ? MOON_SVG : SUN_SVG;
  applyVeil({ persist: false });
}

function applyStaticText() {
  const tr = t();
  document.documentElement.lang = state.language === "pt" ? "pt-BR" : state.language;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = tr[el.dataset.i18n];
    if (typeof value === "string") el.textContent = value;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    el.placeholder = tr[el.dataset.i18nPh];
  });
  document.querySelectorAll(".nav-tab").forEach((button) => {
    const label = button.querySelector(".nav-label");
    if (label) label.textContent = tr.nav[button.dataset.view];
  });
  renderSerieFilter();
}

function renderSerieFilter() {
  const box = document.getElementById("serieFilter");
  const items = [{ id: "all", label: t().all }, ...LIC.series.map((s) => ({ id: s.id, label: L3(s.titulo) }))];
  box.replaceChildren(...items.map((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "lesson-filter" + (state.lessonSerie === item.id ? " active" : "");
    button.textContent = item.label;
    button.addEventListener("click", () => {
      state.lessonSerie = item.id;
      renderSerieFilter();
      renderLessons();
    });
    return button;
  }));
}

function setLanguage(language) {
  state.language = T[language] ? language : "pt";
  localStorage.setItem("bible-atmos-language", state.language);
  document.getElementById("languageSelect").value = state.language;
  applyStaticText();
  renderBooks();
  renderReader();
  renderBookmarkLabel();
  renderLessons();
  renderTimeline();
  renderMedia();
  renderStatus();
  document.getElementById("viewTitle").textContent = t().nav[state.view];
  document.getElementById("viewKicker").textContent = state.view === "bible" ? getUi().titulo_app : t().kick[state.view];
  const dlg = document.getElementById("lessonModuleDialog");
  if (dlg.open && state.activeModuleLesson) {
    renderModuleHeader(state.activeModuleLesson);
    renderModuleNav(state.activeModuleLesson);
    renderModulePanel(state.activeModulePanel);
  }
}

function openRouteFromHash() {
  const hash = new URLSearchParams(location.hash.replace(/^#/, ""));
  const view = hash.get("view");
  const book = hash.get("book");
  const chapter = Number(hash.get("chapter"));
  const lesson = hash.get("lesson");
  if (book) {
    const index = bibleData.findIndex((item) => item.livro_id === book && (!chapter || item.capitulo === chapter));
    if (index >= 0) state.activeIndex = index;
  }
  if (view) setView(view);
  if (lesson && getLesson(lesson)) {
    setView("lessons");
    requestAnimationFrame(() => openLessonModule(lesson));
  }
}

function updateHash() {
  const chapter = getChapter();
  history.replaceState(null, "", `#view=${state.view}&book=${chapter.livro_id}&chapter=${chapter.capitulo}`);
}

function metric(label, value, note) {
  return `<div class="metric"><span class="eyebrow">${label}</span><strong>${value}</strong><span>${note}</span></div>`;
}

function renderStatus() {
  const tr = t();
  const oldCount = bibleData.filter((item) => item.testament === "old").length;
  const newCount = bibleData.filter((item) => item.testament === "new").length;
  const audios = MEDIA.filter((m) => m.src).length;
  const videos = MEDIA.filter((m) => m.type === "video").length;
  document.getElementById("libraryStatus").innerHTML = metric(tr.chapters, bibleData.length, tr.offline) + metric(tr.testaments, `${oldCount}/${newCount}`, tr.oldnew) + metric(tr.favs, state.favoriteChapters.length, tr.local);
  document.getElementById("lessonStatus").innerHTML = metric(tr.lessonsWord, LIC.ordem.length, tr.kick.lessons) + metric(tr.progress, state.watched.length, tr.doneLocal) + metric(tr.languages, "PT/EN/ES", "Almeida 1911 · KJV · RV 1909");
  document.getElementById("mediaStatus").innerHTML = metric(tr.audios, audios, tr.ready) + metric(tr.videos, videos, tr.planned) + metric(tr.lessonsWord, LIC.ordem.length, tr.kick.lessons);
  document.getElementById("accessStatus").innerHTML = metric("Conta", state.loggedIn ? "Ativa" : "Demo", state.loggedIn ? "professora logada" : "visitante") + metric("Plano", state.plan === "church" ? "Grupo" : "Solo", "checkout simulado") + metric("Missao", "Codigo", "validacao local");
}


function lessonMatches(lesson) {
  const query = state.query.trim().toLowerCase();
  const serieOk = state.lessonSerie === "all" || lesson.serie === state.lessonSerie;
  const ageOk = state.lessonAge === "all" || lesson.idade === state.lessonAge;
  const hay = `${lessonTitle(lesson)} ${lessonTheme(lesson)} ${L3(lesson.frase)} ${lesson.passagem_pt} ${lesson.idade}`.toLowerCase();
  return serieOk && ageOk && (!query || hay.includes(query));
}

function renderLessons() {
  const grid = document.getElementById("lessonGrid");
  const template = document.getElementById("lessonCardTemplate");
  const tr = t();
  const lessons = LIC.ordem.map(getLesson).filter(Boolean).filter(lessonMatches);
  grid.replaceChildren();
  const view = document.getElementById("lessonsView");
  document.querySelectorAll(".age-filter").forEach((b) => {
    b.classList.toggle("active", b.dataset.value === state.lessonAge);
    if (b.dataset.value !== "all") b.textContent = ageLabel(b.dataset.value);
  });
  if (state.lessonAge === "all") delete view.dataset.age; else view.dataset.age = state.lessonAge;
  grid.classList.toggle("age-picker", state.lessonAge === "all" && !state.query.trim());
  if (state.lessonAge === "all" && !state.query.trim()) { renderAgeCards(grid); renderStatus(); return; }
  lessons.forEach((lesson) => {
    const node = template.content.firstElementChild.cloneNode(true);
    const done = state.watched.includes(lesson.id);
    node.dataset.tone = SERIES[lesson.serie].tone || "teal";
    if (lesson.serie === LIC.ordem[0].split("-")[0]) node.classList.add("featured");
    node.querySelector("h2").textContent = lessonTitle(lesson).toUpperCase();
    node.querySelector("p").textContent = L3(lesson.frase) || lessonTheme(lesson);
    node.dataset.age = lesson.idade;
    node.querySelector(".lesson-art").innerHTML = `<span class="art-age">${AGE_INFO[lesson.idade] ? AGE_INFO[lesson.idade].icon : ""}</span>`;
    node.querySelector(".meta-row").innerHTML = `<span class="pill path-age">${diveAge(lesson)}</span><span class="pill">${esc(lessonTheme(lesson))}</span>` + (done ? `<span class="pill">✓ ${tr.done}</span>` : "");
    const primary = node.querySelector(".primary-action");
    primary.textContent = tr.open;
    primary.addEventListener("click", () => openLessonModule(lesson.id));
    const secondary = node.querySelector(".secondary-action");
    secondary.textContent = done ? tr.undone : tr.markDone;
    secondary.addEventListener("click", () => toggleDone(lesson.id));
    grid.appendChild(node);
  });
  if (!lessons.length) {
    const empty = document.createElement("p");
    empty.className = "result-text";
    empty.textContent = tr.noLesson;
    grid.appendChild(empty);
  }
  renderStatus();
}

function renderTimeline() {
  const tr = t();
  const timeline = document.getElementById("timeline");
  const done = LIC.ordem.filter((id) => state.watched.includes(id)).length;
  document.getElementById("pathTitle").textContent = tr.pathTitle;
  document.getElementById("pathText").textContent = tr.pathText(done);
  document.getElementById("pathBar").style.width = `${Math.round((done / LIC.ordem.length) * 100)}%`;
  timeline.replaceChildren(...LIC.series.map((serie, index) => {
    const item = document.createElement("li");
    const ages = LIC.ordem.filter((id) => getLesson(id).serie === serie.id).map((id) => {
      const lesson = getLesson(id);
      const on = state.watched.includes(id);
      return `<button type="button" class="path-age${on ? " active" : ""}" data-lesson="${id}">${on ? "✓ " : ""}${lesson.idade}</button>`;
    }).join("");
    item.innerHTML = `<strong>${index + 1}. ${esc(L3(serie.titulo))}</strong><br><span class="result-text">${esc(L3(serie.tema))}</span><div class="path-ages">${ages}</div>`;
    item.querySelectorAll("button[data-lesson]").forEach((button) => button.addEventListener("click", () => {
      setView("lessons");
      openLessonModule(button.dataset.lesson);
    }));
    return item;
  }));
}

function renderMedia() {
  const tr = t();
  const grid = document.getElementById("mediaGrid");
  const query = state.query.trim().toLowerCase();
  grid.replaceChildren();
  MEDIA
    .filter((item) => state.mediaType === "all" || item.type === state.mediaType)
    .filter((item) => !query || `${L3(item.title)} ${item.type}`.toLowerCase().includes(query))
    .forEach((item) => {
      const card = document.createElement("article");
      card.className = "media-card";
      const typeLabel = item.type === "video" ? tr.videoOf : tr.audios;
      const ready = item.status === "ok" && item.src;
      const player = !ready ? "" : item.format === "video" ? `<video controls playsinline preload="metadata" src="${item.src}"></video>` : `<audio controls preload="none" src="${item.src}"></audio>`;
      card.innerHTML = `
        <div class="media-thumb" data-type="${item.type}" aria-hidden="true"><span>${item.type === "video" ? "▶" : "♪"}</span></div>
        <div class="media-body">
          <span class="eyebrow">${typeLabel}</span>
          <h2>${esc(L3(item.title))}</h2>
          ${player}
          <span class="pill">${ready ? tr.ready : tr.planned}</span>
        </div>`;
      grid.appendChild(card);
    });
}

function renderBooks() {
  const tr = t();
  const grid = document.getElementById("bookGrid");
  const query = state.query.trim().toLowerCase();
  grid.replaceChildren();
  bibleData.forEach((chapter, realIndex) => {
    if (state.testament !== "all" && chapter.testament !== state.testament) return;
    const hay = `${getBookName(chapter)} ${chapter.capitulo} ${chapter.resumos_estaticos[state.language] || ""}`.toLowerCase();
    if (query && !hay.includes(query)) return;
    const card = document.createElement("article");
    card.className = "book-card";
    card.dataset.testament = chapter.testament;
    card.innerHTML = `
      <div class="book-art" aria-hidden="true"><span>${chapter.livro_id}</span></div>
      <div class="book-body">
        <span class="eyebrow">${chapter.testament === "old" ? tr.oldT : tr.newT}</span>
        <h2>${esc(getBookName(chapter))} ${chapter.capitulo}</h2>
        <p>${tr.usedIn((chapter.licoes || []).length)}</p>
        <button type="button">${tr.readChapter}</button>
      </div>`;
    card.querySelector("button").addEventListener("click", () => openChapter(realIndex));
    grid.appendChild(card);
  });
  if (!grid.children.length) {
    const empty = document.createElement("p");
    empty.className = "result-text";
    empty.textContent = tr.noChapter;
    grid.appendChild(empty);
  }
}


function renderReader() {
  const tr = t();
  const chapter = getChapter();
  const ui = getUi(chapter);
  const hl = state.highlight && state.highlight.book === chapter.livro_id && state.highlight.chapter === chapter.capitulo ? state.highlight : null;
  document.getElementById("readerBookMeta").textContent = chapter.testament === "old" ? tr.oldT : tr.newT;
  document.getElementById("readerTitle").textContent = `${getBookName(chapter)} ${chapter.capitulo}`;
  document.getElementById("summaryButton").textContent = ui.botao_resumo;
  document.getElementById("backToLibrary").textContent = state.returnLesson ? tr.backLesson : tr.back;
  document.getElementById("prevChapter").textContent = tr.prev;
  document.getElementById("nextChapter").textContent = tr.next;
  document.getElementById("saveBookmark").textContent = tr.mark;
  document.getElementById("copyChapter").textContent = tr.copy;
  document.getElementById("favoriteChapter").textContent = tr.fav;
  document.getElementById("chapterCount").textContent = `${state.activeIndex + 1} / ${bibleData.length}`;
  document.getElementById("prevChapter").disabled = state.activeIndex === 0;
  document.getElementById("nextChapter").disabled = state.activeIndex === bibleData.length - 1;
  document.getElementById("verseList").replaceChildren(
    ...(chapter.textos_biblicos[state.language] || chapter.textos_biblicos.pt).map((line) => {
      const cut = line.indexOf(" ");
      const number = line.slice(0, cut);
      const p = document.createElement("p");
      const n = Number(number);
      if (hl && n >= hl.from && n <= hl.to) p.classList.add("hl");
      p.innerHTML = `<span>${esc(number)}</span>${esc(line.slice(cut + 1))}`;
      return p;
    })
  );
  document.getElementById("favoriteChapter").classList.toggle("active", state.favoriteChapters.includes(`${chapter.livro_id}-${chapter.capitulo}`));
  if (state.view === "reader") {
    saveBookmark(chapter.livro_id, chapter.capitulo);
    updateHash();
  }
}

function renderBookmarkLabel() {
  const bookmark = getBookmark();
  const chapter = bibleData.find((item) => item.livro_id === bookmark.book && item.capitulo === bookmark.chapter) || bibleData[0];
  document.getElementById("bookmarkLabel").textContent = `${getBookName(chapter)} ${chapter.capitulo}`;
}

function openChapter(index, { keepHighlight = false } = {}) {
  if (!keepHighlight) state.highlight = null;
  state.activeIndex = Math.max(0, Math.min(index, bibleData.length - 1));
  setView("reader");
  document.getElementById("readerStage").scrollTop = 0;
  window.scrollTo(0, 0);
}

function openBookmarkedChapter() {
  const bookmark = getBookmark();
  const index = chapterIndex(bookmark.book, bookmark.chapter);
  state.returnLesson = null;
  openChapter(index >= 0 ? index : 0);
}

function showSummary() {
  const tr = t();
  const chapter = getChapter();
  const ui = getUi(chapter);
  const text = chapter.resumos_estaticos[state.language] || chapter.resumos_estaticos.pt || "";
  document.getElementById("summaryMeta").textContent = `${getBookName(chapter)} ${chapter.capitulo}`;
  document.getElementById("summaryTitle").textContent = `${ui.titulo_resumo} ${chapter.capitulo}`;
  const box = document.getElementById("summaryText");
  const ids = (chapter.licoes || []).filter(getLesson);
  box.innerHTML = (text ? `<p>${esc(text)}</p>` : "") +
    (ids.length ? `<p><b>${tr.summaryNone}</b></p><div class="refs">` + ids.map((id) => {
      const lesson = getLesson(id);
      return `<button type="button" class="ref-btn" data-lesson="${id}"><b>${esc(lessonTitle(lesson).toUpperCase())}</b><span>${diveAge(lesson)}</span></button>`;
    }).join("") + "</div>" : (text ? "" : `<p>${tr.summaryNoLessons}</p>`));
  box.querySelectorAll("button[data-lesson]").forEach((button) => button.addEventListener("click", () => {
    document.getElementById("summaryDialog").close();
    state.returnLesson = null;
    state.highlight = null;
    setView("lessons");
    openLessonModule(button.dataset.lesson);
  }));
  document.getElementById("summaryDialog").showModal();
}

function renderPreflight() {
  const list = document.getElementById("preflightList");
  list.replaceChildren(...preflightItems.map((item) => {
    const row = document.createElement("article");
    row.className = "preflight-item";
    row.innerHTML = `<span class="status ${item.status}">${item.status.toUpperCase()}</span><div><strong>${item.label}</strong><p>${item.text}</p></div>`;
    return row;
  }));
}

function renderDataModel() {
  const list = document.getElementById("dataModelList");
  const rows = ["biblia.js · livro_id, capitulo, textos_biblicos pt/en/es", "licoes.js · 4 séries × 4 idades", "partes, refs (livro, capítulo, versículo)", "marcador, favoritos, feitas, diário (local)"];
  list.replaceChildren(...rows.map((row) => {
    const item = document.createElement("div");
    item.className = "model-row";
    item.textContent = row;
    return item;
  }));
}


// ---------- Eventos ----------
document.querySelectorAll(".nav-tab").forEach((button) => button.addEventListener("click", () => {
  if (button.dataset.view === "reader") state.highlight = null;
  setView(button.dataset.view);
}));
document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    state[button.dataset.filter] = button.dataset.value;
    document.querySelectorAll(`.filter[data-filter="${button.dataset.filter}"]`).forEach((peer) => peer.classList.toggle("active", peer === button));
    renderBooks();
  });
});
document.querySelectorAll(".age-filter").forEach((button) => {
  button.addEventListener("click", () => setAge(button.dataset.value));
});
document.querySelectorAll(".media-filter").forEach((button) => {
  button.addEventListener("click", () => {
    state.mediaType = button.dataset.value;
    document.querySelectorAll(".media-filter").forEach((peer) => peer.classList.toggle("active", peer === button));
    renderMedia();
  });
});
document.getElementById("searchInput").addEventListener("input", (event) => {
  state.query = event.target.value;
  renderBooks();
  renderLessons();
  renderMedia();
});
document.getElementById("languageSelect").addEventListener("change", (event) => setLanguage(event.target.value));
document.getElementById("themeToggle").addEventListener("click", () => setTheme(state.theme === "dark" ? "light" : "dark"));
document.getElementById("continueReading").addEventListener("click", openBookmarkedChapter);
document.getElementById("openBookmark").addEventListener("click", openBookmarkedChapter);
document.getElementById("backToLibrary").addEventListener("click", backFromReader);
document.getElementById("summaryButton").addEventListener("click", showSummary);
document.getElementById("closeSummary").addEventListener("click", () => document.getElementById("summaryDialog").close());
document.getElementById("prevChapter").addEventListener("click", () => openChapter(state.activeIndex - 1));
document.getElementById("nextChapter").addEventListener("click", () => openChapter(state.activeIndex + 1));
document.getElementById("saveBookmark").addEventListener("click", () => {
  const chapter = getChapter();
  saveBookmark(chapter.livro_id, chapter.capitulo);
  document.getElementById("saveBookmark").classList.add("active");
  setTimeout(() => document.getElementById("saveBookmark").classList.remove("active"), 900);
});
document.getElementById("copyChapter").addEventListener("click", async () => {
  const chapter = getChapter();
  const text = `${getBookName(chapter)} ${chapter.capitulo}\n${(chapter.textos_biblicos[state.language] || chapter.textos_biblicos.pt).join("\n")}`;
  try {
    await navigator.clipboard.writeText(text);
    document.getElementById("copyChapter").textContent = t().copied;
  } catch {
    console.log(text);
  }
});
document.getElementById("favoriteChapter").addEventListener("click", () => {
  const chapter = getChapter();
  const key = `${chapter.livro_id}-${chapter.capitulo}`;
  state.favoriteChapters = state.favoriteChapters.includes(key) ? state.favoriteChapters.filter((item) => item !== key) : [...state.favoriteChapters, key];
  localStorage.setItem("bible-atmos-favorites", JSON.stringify(state.favoriteChapters));
  renderReader();
  renderStatus();
});
document.getElementById("moduleDone").addEventListener("click", () => {
  if (state.activeModuleLesson) toggleDone(state.activeModuleLesson);
});
document.getElementById("closeModule").addEventListener("click", () => document.getElementById("lessonModuleDialog").close());
document.getElementById("lessonModuleDialog").addEventListener("close", () => {
  if (location.hash.startsWith("#lesson=")) history.replaceState(null, "", "#view=lessons");
});
document.getElementById("codeForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const code = document.getElementById("accessCode").value.trim().toUpperCase();
  document.getElementById("codeResult").textContent = code.startsWith("MISSION") ? "Codigo aceito na demonstracao. O fluxo real ainda precisa de aprovacao e logs." : "Codigo nao reconhecido nesta demonstracao.";
});
document.querySelectorAll(".plan-option").forEach((button) => {
  button.addEventListener("click", () => {
    state.plan = button.dataset.plan;
    document.querySelectorAll(".plan-option").forEach((peer) => peer.classList.toggle("active", peer === button));
    renderStatus();
  });
});
document.getElementById("startCheckout").addEventListener("click", () => {
  state.loggedIn = true;
  document.getElementById("codeResult").textContent = `Checkout ${state.plan === "church" ? "igreja/escola" : "individual"} concluido na demonstracao.`;
  renderStatus();
});
document.getElementById("blueLightLevel").addEventListener("input", (event) => setBlueLevel(event.target.value));
document.getElementById("veilLevel").addEventListener("input", (event) => setVeilLevel(event.target.value));
document.getElementById("chapterForm").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("adminResult").textContent = "Exemplo registrado apenas nesta demonstracao; biblia.js continua como fonte offline.";
  event.currentTarget.reset();
});
document.getElementById("lessonForm").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("lessonAdminResult").textContent = "Demonstracao: os mergulhos oficiais vem de licoes.js (texto revisado da Naira).";
  event.currentTarget.reset();
});

let touchStartX = 0;
document.getElementById("readerStage").addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].screenX;
});
document.getElementById("readerStage").addEventListener("touchend", (event) => {
  const delta = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(delta) < 48) return;
  if (delta < 0) openChapter(state.activeIndex + 1);
  if (delta > 0) openChapter(state.activeIndex - 1);
});

// ---------- Inicio ----------
if (!state.blue.on) state.blue.level = 0;
applyBlueLight({ persist: false });
applyVeil({ persist: false });
setTheme(state.theme);
setLanguage(state.language);
renderPreflight();
renderDataModel();
setView("lessons");
openRouteFromHash();
window.addEventListener("hashchange", openRouteFromHash);


// Painel e Preflight sao internos: so aparecem com ?admin=1 (Naira Tg1222)
if (!new URLSearchParams(location.search).has("admin")) {
  document.querySelectorAll('.nav-tab[data-view="admin"], .nav-tab[data-view="preflight"], .nav-tab[data-view="access"]').forEach((b) => b.remove());
}


// ---------- ACORDEAO (Naira Tg11194, 14/12/2026) ----------
// Uma tela so: cada parte e um botao; tocar abre o conteudo embaixo, tocar de novo fecha.
// No fim da parte, "Terminei" marca com check, fecha e abre a proxima.
const ACO_CORES = {
  "3-6": ["#F3D15F", "#FFC1B8", "#7DBE6F", "#DCCBF2", "#5BBFE3"],
  "7-10": ["#2CBAC2", "#F8D32A", "#1F5FA8", "#FFFFFF", "#FA2D46"],
  "11-14": ["#C53A33", "#084546", "#ED5D1E", "#E0B63B", "#C53A33"],
  "15-18": ["#5F3074", "#E07F07", "#00818B", "#FBBC02", "#5F3074"],
};
const ACO_ESCURAS = ["#1F5FA8", "#C53A33", "#084546", "#ED5D1E", "#5F3074", "#E07F07", "#00818B", "#FA2D46"];

function acoFeitas(id) {
  try { return JSON.parse(localStorage.getItem(`cv-feito-${id}`) || "[]"); } catch (e) { return []; }
}
function acoMarca(id, panel) {
  const f = acoFeitas(id);
  if (!f.includes(panel)) f.push(panel);
  localStorage.setItem(`cv-feito-${id}`, JSON.stringify(f));
}

function wirePanel(box, id, panel) {
  box.querySelectorAll(".ref-btn").forEach((button) => {
    button.addEventListener("click", () => openRef(id, getLesson(id).refs[Number(button.dataset.ref)], panel));
  });
  box.querySelectorAll("a.vref").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const d = link.dataset;
      const v = Number(d.v) || 0;
      openRef(id, { b: d.b, c: Number(d.c), v, v2: Number(d.v2) || v }, panel);
    });
  });
  const diary = box.querySelector("#diaryText");
  if (diary) {
    diary.addEventListener("input", () => {
      localStorage.setItem(`cv-diario-${id}`, diary.value);
      box.querySelector("#diaryStatus").textContent = `${t().saved} · ${new Date().toLocaleTimeString()}`;
    });
  }
}

// Naira Tg11202: 5 partes principais (13 botoes = poluido). Cada parte junta abas antigas.
const ACO_GRUPOS = [
  ["inicio", "contexto", "mapa"],
  ["historia", "midia"],
  ["biblia", "quiz"],
  ["desafio", "aprend", "conversa", "missao"],
  ["orar", "diario"],
];
const ACO_NOMES = {
  "3-6": ["Vamos lá!", "Era uma vez...", "Deus fala", "Guardei no coração", "Falando com Deus"],
  "7-10": ["Pra começar", "A aventura", "Na Bíblia", "Descobri!", "Minha oração"],
  "11-14": ["Ponto de partida", "A história", "Na Palavra", "Pra levar comigo", "Conversa com Deus"],
  "15-18": ["Abertura", "Contexto", "Texto bíblico", "Na prática", "Oração"],
};
function acoPartes(id) {
  const tabs = lessonTabs(id);
  const nomes = ACO_NOMES[getLesson(id).idade] || ACO_NOMES["11-14"];
  return ACO_GRUPOS.map((g, i) => ({ key: `p${i + 1}`, nome: nomes[i], abas: g.filter((x) => tabs.includes(x)) })).filter((x) => x.abas.length);
}
function acoParteDe(id, panel) {
  const ps = acoPartes(id);
  return ps.find((x) => x.key === panel) || ps.find((x) => x.abas.includes(panel)) || ps[0];
}

function renderModuleNav(id) {
  document.getElementById("moduleNav").replaceChildren();
  const content = document.getElementById("moduleContent");
  content.classList.add("aco");
  const partes = acoPartes(id);
  const cores = ACO_CORES[getLesson(id).idade] || ACO_CORES["11-14"];
  const feitas = acoFeitas(id);
  const n = partes.filter((x) => feitas.includes(x.key)).length;
  const barra = `<div class="aco-prog"><div class="aco-barra"><i style="width:${(n / partes.length) * 100}%"></i></div><span>${n} de ${partes.length} partes</span></div>`;
  content.innerHTML = barra + partes.map((x, i) => {
    const cor = cores[i % cores.length];
    const feito = feitas.includes(x.key);
    return `<section class="aco-item${feito ? " feito" : ""}" data-panel="${x.key}" style="--cor:${cor};--tinta:${ACO_ESCURAS.includes(cor) ? "#FFFFFF" : "#1A1A1A"}">` +
      `<button type="button" class="aco-cab" aria-expanded="false"><span class="aco-num">${feito ? "✓" : i + 1}</span><span class="aco-nome">${esc(x.nome)}</span><span class="aco-seta">▾</span></button>` +
      `<div class="aco-corpo" hidden></div></section>`;
  }).join("");
  content.querySelectorAll(".aco-item").forEach((item) => {
    item.querySelector(".aco-cab").addEventListener("click", () => {
      if (item.classList.contains("aberto")) acoFecha(item); else renderModulePanel(item.dataset.panel);
    });
  });
}

function acoFecha(item) {
  item.classList.remove("aberto");
  item.querySelector(".aco-cab").setAttribute("aria-expanded", "false");
  const corpo = item.querySelector(".aco-corpo");
  corpo.hidden = true;
  corpo.innerHTML = "";
}

function renderModulePanel(panel, rolar = true) {
  const id = state.activeModuleLesson;
  if (!id || !getLesson(id)) return;
  const content = document.getElementById("moduleContent");
  if (!content.querySelector(".aco-item")) renderModuleNav(id);
  const parte = acoParteDe(id, panel);
  state.activeModulePanel = parte.abas[0];
  localStorage.setItem("cv-licao-marcador", JSON.stringify({ id, parte: parte.key }));
  content.querySelectorAll(".aco-item.aberto").forEach(acoFecha);
  const item = content.querySelector(`.aco-item[data-panel="${parte.key}"]`);
  const corpo = item.querySelector(".aco-corpo");
  const feito = acoFeitas(id).includes(parte.key);
  corpo.innerHTML = parte.abas.map((aba) => {
    const nome = aba === "midia" ? mediaLabel(t(), id) : tabName(aba, id);
    return `<div class="aco-sub" data-aba="${aba}"><h3 class="aco-subtit">${esc(nome)}</h3>${moduleHtml(id, aba)}</div>`;
  }).join("") +
    `<button type="button" class="aco-ok${feito ? " sim" : ""}">${feito ? "✓ Parte feita" : "Terminei esta parte"}</button>`;
  corpo.hidden = false;
  item.classList.add("aberto");
  item.querySelector(".aco-cab").setAttribute("aria-expanded", "true");
  corpo.querySelectorAll(".aco-sub").forEach((sub) => wirePanel(sub, id, sub.dataset.aba));
  corpo.querySelector(".aco-ok").addEventListener("click", (ev) => {
    const b = ev.currentTarget;
    b.classList.add("sim");
    b.textContent = "✓ Feito!";
    acoMarca(id, parte.key);
    setTimeout(() => {
      const ps = acoPartes(id).map((x) => x.key);
      const prox = ps.slice(ps.indexOf(parte.key) + 1).find((k) => !acoFeitas(id).includes(k));
      renderModuleNav(id);
      if (prox) renderModulePanel(prox);
      else content.querySelector(`.aco-item[data-panel="${parte.key}"]`).scrollIntoView({ block: "start", behavior: "smooth" });
    }, 700);
  });
  const alvo = parte.abas.includes(panel) && panel !== parte.abas[0] ? corpo.querySelector(`.aco-sub[data-aba="${panel}"]`) : item;
  if (rolar) setTimeout(() => alvo.scrollIntoView({ block: "start", behavior: "smooth" }), 30);
}

// Naira Tg11202: marcador da licao - lembra onde a pessoa parou (licao + parte).
const _renderLessonsAco = renderLessons;
renderLessons = function () {
  _renderLessonsAco();
  let m = null;
  try { m = JSON.parse(localStorage.getItem("cv-licao-marcador") || "null"); } catch (e) { m = null; }
  if (!m || !getLesson(m.id)) return;
  if (state.lessonAge !== "all" && getLesson(m.id).idade !== state.lessonAge) return;
  const parte = acoParteDe(m.id, m.parte);
  const n = acoPartes(m.id).findIndex((x) => x.key === parte.key) + 1;
  const b = document.createElement("button");
  b.type = "button";
  b.className = "aco-marcador";
  b.innerHTML = `<span class="aco-marc-ico">🔖</span><span><small>Onde você parou</small><strong>${esc(lessonTitle(getLesson(m.id)))}</strong><em>${esc(ageLabel(getLesson(m.id).idade))} · parte ${n}: ${esc(parte.nome)}</em></span><span class="aco-marc-ir">Continuar ▸</span>`;
  b.addEventListener("click", () => openLessonModule(m.id, parte.key));
  document.getElementById("lessonGrid").prepend(b);
};

// ---------- ENTRADA NEUTRA + IDADE COLORIDA (Naira Tg11255, 14/12/2026) ----------
// 1a pagina: so "Qual e a sua idade?" e 4 botoes, sem numeros nem filtros.
// Dentro da idade: tela toda na cor da idade, faixa com a idade e botao "Trocar idade".
const ENT_TXT = {
  pt: { q: "Qual é a sua idade?", sub: "Toque na sua idade para entrar", troca: "Trocar idade", hist: "histórias" },
  en: { q: "How old are you?", sub: "Tap your age to come in", troca: "Change age", hist: "stories" },
  es: { q: "¿Cuántos años tienes?", sub: "Toca tu edad para entrar", troca: "Cambiar edad", hist: "historias" },
};
renderAgeCards = function (grid) {
  const tx = ENT_TXT[state.language] || ENT_TXT.pt;
  const head = document.createElement("div");
  head.className = "ent-cab";
  head.innerHTML = `<h2>${esc(tx.q)}</h2><p>${esc(tx.sub)}</p>`;
  grid.appendChild(head);
  AGES.forEach((age) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "ent-idade";
    card.innerHTML = `<strong>${esc(ageLabel(age))}</strong><span aria-hidden="true">›</span>`;
    card.addEventListener("click", () => { setAge(age); window.scrollTo({ top: 0 }); });
    grid.appendChild(card);
  });
};
const _renderLessonsEnt = renderLessons;
renderLessons = function () {
  _renderLessonsEnt();
  const entrada = state.lessonAge === "all" && !state.query.trim();
  const naIdade = state.lessonAge !== "all";
  const onLessons = state.view === "lessons";
  document.body.classList.toggle("ent-neutra", entrada && onLessons);
  AGES.forEach((a) => document.body.classList.toggle("ent-cor-" + a, naIdade && onLessons && state.lessonAge === a));
  const grid = document.getElementById("lessonGrid");
  if (entrada) { grid.querySelectorAll(".aco-marcador").forEach((m) => m.remove()); return; }
  if (!naIdade) return;
  const tx = ENT_TXT[state.language] || ENT_TXT.pt;
  const age = state.lessonAge;
  const n = LIC.ordem.filter((id) => getLesson(id) && String(getLesson(id).idade) === age).length;
  const faixa = document.createElement("div");
  faixa.className = "ent-faixa";
  faixa.innerHTML = `<span class="ent-ico" aria-hidden="true">${AGE_INFO[age].icon}</span><span class="ent-tit"><strong>${esc(ageLabel(age))}</strong><em>${esc(L3(AGE_INFO[age].nick))} · ${n} ${esc(tx.hist)}</em></span><button type="button" class="ent-troca">‹ ${esc(tx.troca)}</button>`;
  faixa.querySelector(".ent-troca").addEventListener("click", () => { setAge("all"); window.scrollTo({ top: 0 }); });
  grid.prepend(faixa);
};
const _setViewEnt = setView;
setView = function (view) { _setViewEnt(view); renderLessons(); };
// Toda abertura comeca na entrada neutra (irmaos no mesmo aparelho escolhem a propria idade).
state.lessonAge = "all";
renderLessons();

// ---------- IDENTIDADE + MENU DAS IDADES (Naira Tg11270, 14/12/2026) ----------
// "Mergulhando na Palavra" no alto do menu da esquerda, as 4 idades logo embaixo, cores solidas.
(function () {
  const tabs = document.querySelector(".nav-tabs");
  const merg = tabs && tabs.querySelector('.nav-tab[data-view="lessons"]');
  if (!merg) return;
  tabs.prepend(merg);
  const box = document.createElement("div");
  box.className = "nav-idades";
  AGES.forEach((age) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "nav-idade nav-idade-" + age;
    b.dataset.age = age;
    b.textContent = ageLabel(age);
    b.addEventListener("click", () => { setView("lessons"); setAge(age); window.scrollTo({ top: 0 }); });
    box.appendChild(b);
  });
  merg.after(box);
})();
const _renderLessonsId = renderLessons;
renderLessons = function () {
  _renderLessonsId();
  document.querySelectorAll(".nav-idade").forEach((b) => {
    b.textContent = ageLabel(b.dataset.age);
    b.classList.toggle("active", state.view === "lessons" && state.lessonAge === b.dataset.age);
  });
  document.querySelectorAll("#lessonGrid .ent-idade").forEach((c, i) => c.classList.add("ent-idade-" + AGES[i]));
};
renderLessons();

// ---------- CORES E FONTES DEFINIDAS + AREAS DENTRO DA IDADE (Naira Tg11271, 14/12/2026) ----------
// Biblia, Leitura, Midia e Minha trilha saem do menu e entram dentro de cada idade.
const ENT_AREAS = ["bible", "reader", "media", "path"];
const _renderLessonsAreas = renderLessons;
renderLessons = function () {
  _renderLessonsAreas();
  const age = state.lessonAge;
  const dentro = age !== "all" && (state.view === "lessons" || ENT_AREAS.includes(state.view));
  AGES.forEach((a) => document.body.classList.toggle("ent-cor-" + a, dentro && age === a));
  const faixa = document.querySelector("#lessonGrid .ent-faixa");
  if (!faixa || faixa.querySelector(".ent-areas")) return;
  const row = document.createElement("div");
  row.className = "ent-areas";
  ENT_AREAS.forEach((v) => {
    const tab = document.querySelector('.nav-tab[data-view="' + v + '"] .nav-label');
    const b = document.createElement("button");
    b.type = "button";
    b.className = "ent-area";
    b.textContent = tab ? tab.textContent : v;
    b.addEventListener("click", () => { setView(v); window.scrollTo({ top: 0 }); });
    row.appendChild(b);
  });
  faixa.appendChild(row);
};
renderLessons();

// ---------- CORRECOES Naira Tg11303/11305 (14/12/2026) ----------
// (4) Midia mostra so a idade em que a pessoa esta; nada "em preparacao" de outra idade.
renderMedia = function () {
  const tr = t();
  const grid = document.getElementById("mediaGrid");
  const query = state.query.trim().toLowerCase();
  const age = state.lessonAge;
  const daIdade = MEDIA.filter((m) => m.src && m.lesson && getLesson(m.lesson) && (age === "all" || String(getLesson(m.lesson).idade) === age));
  const fpod = document.querySelector('.media-filter[data-value="podcast"]');
  if (fpod) fpod.hidden = age !== "all" && age !== "15-18";
  if (fpod && fpod.hidden && state.mediaType === "podcast") state.mediaType = "all";
  const itens = daIdade
    .filter((m) => state.mediaType === "all" || m.type === state.mediaType)
    .filter((m) => !query || `${L3(m.title)} ${m.type}`.toLowerCase().includes(query));
  const st = document.getElementById("mediaStatus");
  if (st) st.innerHTML = metric(tr.audios, daIdade.filter((m) => m.format !== "video").length, age === "all" ? "" : ageLabel(age)) + metric(tr.videos, daIdade.filter((m) => m.format === "video").length, age === "all" ? "" : ageLabel(age));
  grid.replaceChildren();
  itens.forEach((m) => {
    const card = document.createElement("article");
    card.className = "media-card";
    const player = m.format === "video" ? `<video controls playsinline preload="metadata" src="${m.src}"></video>` : `<audio controls preload="none" src="${m.src}"></audio>`;
    card.innerHTML = `
      <div class="media-thumb" data-type="${m.type}" aria-hidden="true"><span>${m.type === "video" ? "▶" : "♪"}</span></div>
      <div class="media-body">
        <span class="eyebrow">${m.type === "video" ? tr.videoOf : tr.audios} · ${esc(lessonTitle(getLesson(m.lesson)))}</span>
        <h2>${esc(L3(m.title))}</h2>
        ${player}
        ${m.status === "conferencia" ? `<span class="media-selo">EM CONFERÊNCIA</span>` : ""}
      </div>`;
    grid.appendChild(card);
  });
  if (!itens.length) {
    const p = document.createElement("p");
    p.className = "result-text";
    p.textContent = ({ pt: "Ainda não há vídeo para esta idade.", en: "No video for this age yet.", es: "Aún no hay video para esta edad." })[state.language] || "Ainda não há vídeo para esta idade.";
    grid.appendChild(p);
  }
};

// (5) Botao voltar do celular: cada tela vira um passo no historico (antes fechava o app).
const NAV = { prof: 0, restaurando: false };
function navFoto() {
  const dlg = document.getElementById("lessonModuleDialog");
  return { nav: 1, v: state.view, a: state.lessonAge, l: dlg.open ? state.activeModuleLesson : null, i: state.activeIndex, d: 0 };
}
function navEmbrulha(fn) {
  return function (...args) {
    if (NAV.restaurando || NAV.prof > 0) return fn.apply(this, args);
    const antes = history.state && history.state.nav ? history.state : navFoto();
    const urlAntes = location.href;
    NAV.prof++;
    let r;
    try { r = fn.apply(this, args); } finally { NAV.prof--; }
    const depois = navFoto();
    const d0 = antes.d || 0;
    const sem = (o) => JSON.stringify(Object.assign({}, o, { d: 0 }));
    if (sem(antes) !== sem(depois)) {
      const urlDepois = location.href;
      history.replaceState(antes, "", urlAntes);
      history.pushState(Object.assign(depois, { d: d0 + 1 }), "", urlDepois);
    } else history.replaceState(Object.assign(depois, { d: d0 }), "", location.href);
    return r;
  };
}
setAge = navEmbrulha(setAge);
setView = navEmbrulha(setView);
openLessonModule = navEmbrulha(openLessonModule);
openChapter = navEmbrulha(openChapter);
openRef = navEmbrulha(openRef);
backFromReader = navEmbrulha(backFromReader);
function fecharLicao() {
  const dlg = document.getElementById("lessonModuleDialog");
  if (dlg.open) dlg.close();
}
const _fecharLicaoNav = navEmbrulha(fecharLicao);
// Fechar a licao (X ou Esc) = um passo no historico.
(function () {
  const x = document.getElementById("closeModule");
  const novo = x.cloneNode(true);
  x.replaceWith(novo);
  novo.addEventListener("click", () => _fecharLicaoNav());
  document.getElementById("lessonModuleDialog").addEventListener("cancel", (e) => { e.preventDefault(); _fecharLicaoNav(); });
})();
window.addEventListener("popstate", (e) => {
  const s = e.state;
  if (!s || !s.nav) return;
  NAV.restaurando = true;
  try {
    const dlg = document.getElementById("lessonModuleDialog");
    if (!s.l && dlg.open) dlg.close();
    if (s.i !== state.activeIndex && bibleData[s.i]) state.activeIndex = s.i;
    if (state.lessonAge !== s.a) setAge(s.a);
    setView(s.v);
    if (s.l) openLessonModule(s.l);
    window.scrollTo({ top: 0 });
  } finally { NAV.restaurando = false; }
  history.replaceState(s, "", location.href);
});
history.replaceState(navFoto(), "", location.href);

// Botao "Voltar" visivel no alto de Biblia, Midia e Minha trilha.
["bibleView", "mediaView", "pathView"].forEach((id) => {
  const sec = document.getElementById(id);
  if (!sec || sec.querySelector(".area-voltar")) return;
  const b = document.createElement("button");
  b.type = "button";
  b.className = "area-voltar";
  b.textContent = "‹ " + (t().back || "Voltar");
  b.addEventListener("click", () => {
    if (history.state && history.state.nav && history.state.d > 0) history.back();
    else { setView("lessons"); window.scrollTo({ top: 0 }); }
  });
  sec.prepend(b);
});
const _setLangVoltar = setLanguage;
setLanguage = function (lang) { _setLangVoltar(lang); document.querySelectorAll(".area-voltar").forEach((b) => { b.textContent = "‹ " + (t().back || "Voltar"); }); };

// (6) Imagem da licao no card (Canva da Naira, Tg11305). Licao sem imagem continua com o icone da idade.
const LICAO_IMG = { "nasc-3": "./media/nasc-pastores.jpg", "nasc-7": "./media/nasc-belem.jpg", "nasc-11": "./media/nasc-anjo-maria.jpg", "nasc-15": "./media/nasc-belem.jpg" };
const _renderLessonsImg = renderLessons;
renderLessons = function () {
  _renderLessonsImg();
  document.querySelectorAll("#lessonGrid .lesson-card").forEach((card) => {
    const id = [...LIC.ordem].find((x) => { const l = getLesson(x); return l && card.querySelector("h2") && card.querySelector("h2").textContent === lessonTitle(l).toUpperCase() && String(l.idade) === card.dataset.age; });
    const art = card.querySelector(".lesson-art");
    if (!id || !LICAO_IMG[id] || !art) return;
    art.classList.add("tem-img");
    art.innerHTML = `<img src="${LICAO_IMG[id]}" alt="" loading="lazy">`;
  });
};
renderLessons();

// Contador da Midia = so a idade atual (renderStatus rodava depois e voltava a contar tudo).
function mediaStatusIdade() {
  const tr = t(); const age = state.lessonAge;
  const st = document.getElementById("mediaStatus");
  if (!st) return;
  const d = MEDIA.filter((m) => m.src && m.lesson && getLesson(m.lesson) && (age === "all" || String(getLesson(m.lesson).idade) === age));
  const rot = age === "all" ? "" : ageLabel(age);
  st.innerHTML = metric(tr.audios, d.filter((m) => m.format !== "video").length, rot) + metric(tr.videos, d.filter((m) => m.format === "video").length, rot);
}
const _renderStatusMid = renderStatus;
renderStatus = function () { _renderStatusMid(); mediaStatusIdade(); };
mediaStatusIdade();

// Tg11549: video abre GRANDE (tela cheia) ao tocar no card, na miniatura ▶ ou no play.
function abrirVideoGrande(v) {
  if (!v) return;
  const p = v.play(); if (p && p.catch) p.catch(() => {});
  if (document.fullscreenElement || document.webkitFullscreenElement) return;
  try {
    if (v.requestFullscreen) v.requestFullscreen().catch(() => { if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); });
    else if (v.webkitRequestFullscreen) v.webkitRequestFullscreen();
    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
  } catch (e) {}
}
document.addEventListener("click", (ev) => {
  if (ev.target.closest("video, audio, a, button")) return;
  const box = ev.target.closest(".media-card, .audio-item");
  if (!box) return;
  const v = box.querySelector("video");
  if (v) { ev.preventDefault(); abrirVideoGrande(v); }
});
document.addEventListener("play", (ev) => {
  if (ev.target && ev.target.tagName === "VIDEO") abrirVideoGrande(ev.target);
}, true);

// Tg11549: tocar no topo do card (imagem ou circulo sem foto) abre o 1o video da licao em TELA CHEIA.
// Sem video (15-18 = podcast) -> abre o mergulho.
function cardLicaoId(card) {
  return [...LIC.ordem].find((x) => { const l = getLesson(x); return l && card.querySelector("h2") && card.querySelector("h2").textContent === lessonTitle(l).toUpperCase() && String(l.idade) === card.dataset.age; });
}
function videoGrandeDaLicao(id) {
  const m = MEDIA.find((x) => x.lesson === id && x.format === "video" && x.src);
  if (!m) { openLessonModule(id); return; }
  let v = document.getElementById("videoGrande");
  if (!v) {
    v = document.createElement("video");
    v.id = "videoGrande"; v.controls = true; v.setAttribute("playsinline", "");
    v.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;background:#000;z-index:9999;display:none";
    const sair = () => { if (!document.fullscreenElement && !document.webkitFullscreenElement) { v.pause(); v.style.display = "none"; } };
    document.addEventListener("fullscreenchange", sair);
    document.addEventListener("webkitfullscreenchange", sair);
    v.addEventListener("webkitendfullscreen", () => { v.pause(); v.style.display = "none"; });
    document.body.appendChild(v);
  }
  if (!v.src.endsWith(m.src.replace("./", "/"))) v.src = m.src;
  v.style.display = "block";
  abrirVideoGrande(v);
}
document.addEventListener("click", (ev) => {
  const art = ev.target.closest("#lessonGrid .lesson-card .lesson-art");
  if (!art) return;
  const id = cardLicaoId(art.closest(".lesson-card"));
  if (id) videoGrandeDaLicao(id);
});

// Tg11549: botao X para fechar o video grande (quando o aparelho nao entra em tela cheia).
(function () {
  const _vg = videoGrandeDaLicao;
  videoGrandeDaLicao = function (id) {
    _vg(id);
    const v = document.getElementById("videoGrande");
    if (!v || v.style.display === "none") return;
    let x = document.getElementById("videoGrandeX");
    if (!x) {
      x = document.createElement("button");
      x.id = "videoGrandeX"; x.type = "button"; x.textContent = "✕"; x.setAttribute("aria-label", "Fechar vídeo");
      x.style.cssText = "position:fixed;top:12px;right:12px;z-index:10000;width:48px;height:48px;border-radius:50%;border:0;background:rgba(0,0,0,.65);color:#fff;font-size:24px;cursor:pointer";
      x.addEventListener("click", () => { v.pause(); v.style.display = "none"; x.style.display = "none"; });
      document.body.appendChild(x);
      const sync = () => { if (v.style.display === "none") x.style.display = "none"; };
      new MutationObserver(sync).observe(v, { attributes: true, attributeFilter: ["style"] });
    }
    x.style.display = "block";
  };
})();
