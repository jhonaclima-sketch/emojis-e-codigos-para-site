(function(){
  "use strict";

  var CATS = [
    ["todos","Todos","✨"],
    ["rostos","Rostos","😀"],
    ["gestos","Gestos e pessoas","👍"],
    ["coracoes","Corações","❤️"],
    ["natureza","Natureza","🌳"],
    ["comida","Comida","🍕"],
    ["objetos","Objetos e tecnologia","💻"],
    ["transporte","Transporte e lugares","🚀"],
    ["simbolos","Símbolos","✅"]
  ];
  var CAT_LABEL = {};
  CATS.forEach(function(c){ CAT_LABEL[c[0]] = c[1]; });

  /* emoji | nome | categoria | palavras de busca */
  var RAW = [
    /* Rostos */
    "😀|Rosto sorrindo|rostos|feliz alegre sorriso",
    "😁|Sorrindo com olhos felizes|rostos|feliz dentes alegre",
    "😂|Chorando de rir|rostos|rir gargalhada engraçado lágrimas",
    "🤣|Rolando de rir|rostos|rir gargalhada engraçado",
    "😊|Sorrindo contente|rostos|feliz envergonhado bochechas",
    "😍|Apaixonado|rostos|amor coração olhos apaixonada",
    "🥰|Apaixonado com corações|rostos|amor carinho apaixonada",
    "😘|Mandando beijo|rostos|beijo amor carinho",
    "😎|Óculos escuros|rostos|estiloso legal sol descolado",
    "🤩|Deslumbrado|rostos|estrela olhos uau incrível",
    "🥳|Festejando|rostos|festa aniversário comemoração chapéu",
    "😜|Piscando com a língua|rostos|brincadeira piscada língua",
    "🤔|Pensando|rostos|dúvida ideia refletindo",
    "😐|Neutro|rostos|sem expressão sério",
    "😴|Dormindo|rostos|sono cansado dormir",
    "🥱|Bocejando|rostos|sono cansado tédio",
    "😢|Chorando|rostos|triste lágrima tristeza",
    "😭|Chorando muito|rostos|triste lágrimas desespero",
    "😱|Gritando de medo|rostos|susto terror pavor",
    "😡|Bravo|rostos|raiva irritado vermelho",
    "🤯|Cabeça explodindo|rostos|chocado surpreso mente",
    "🥵|Com calor|rostos|quente suor verão",
    "🥶|Com frio|rostos|congelando gelo inverno",
    "🤒|Doente|rostos|febre termômetro mal",
    "😷|De máscara|rostos|doente proteção saúde",
    "🤠|Cowboy|rostos|chapéu caubói sertanejo",
    "🥸|Disfarçado|rostos|óculos bigode disfarce",
    "😇|Anjo|rostos|inocente auréola bonzinho",
    "😈|Diabinho|rostos|travesso malvado chifres",
    "💀|Caveira|rostos|morte esqueleto morto",
    "👻|Fantasma|rostos|halloween assombração medo",
    "👽|Alienígena|rostos|et extraterrestre espaço",
    "🤖|Robô|rostos|tecnologia máquina inteligência artificial",
    "🎃|Abóbora de Halloween|rostos|halloween dia das bruxas",
    "😺|Gato sorrindo|rostos|gatinho feliz",
    "🙈|Macaco tapando os olhos|rostos|vergonha não vi macaco",
    /* Gestos e pessoas */
    "👍|Joinha|gestos|positivo like gostei aprovado sim",
    "👎|Negativo|gestos|dislike não gostei reprovado",
    "👏|Palmas|gestos|aplauso parabéns bater palmas",
    "🙏|Mãos juntas|gestos|obrigado por favor rezando gratidão",
    "💪|Força|gestos|músculo braço academia forte",
    "✌️|Vitória e paz|gestos|paz vitória dedos v",
    "🤞|Dedos cruzados|gestos|sorte torcendo",
    "🤟|Eu te amo|gestos|amor gesto mão",
    "👌|OK|gestos|perfeito certo beleza mão",
    "👋|Mão acenando|gestos|olá tchau oi aceno",
    "✋|Mão levantada|gestos|pare alto cinco mão",
    "🖐️|Mão aberta|gestos|dedos mão pare",
    "👉|Apontando para a direita|gestos|dedo direita indicar",
    "👈|Apontando para a esquerda|gestos|dedo esquerda indicar",
    "👆|Apontando para cima|gestos|dedo cima indicar",
    "👇|Apontando para baixo|gestos|dedo baixo indicar",
    "☝️|Dedo para cima|gestos|atenção número um indicar",
    "👀|Olhos olhando|gestos|olhar vendo atenção",
    "🧠|Cérebro|gestos|mente ideia inteligência estudo",
    "👨‍💻|Homem programador|gestos|programador computador desenvolvedor código",
    "👩‍💻|Mulher programadora|gestos|programadora computador desenvolvedora código",
    "🧑‍💻|Pessoa programadora|gestos|programador computador desenvolvedor código",
    "👨‍👩‍👧|Família|gestos|pai mãe filha família",
    "💃|Mulher dançando|gestos|dança festa vestido",
    "🕺|Homem dançando|gestos|dança festa",
    "🏃|Correndo|gestos|corrida esporte exercício pressa",
    "🧘|Meditando|gestos|ioga meditação calma zen",
    /* Corações */
    "❤️|Coração vermelho|coracoes|amor coração vermelho paixão",
    "🧡|Coração laranja|coracoes|amor laranja",
    "💛|Coração amarelo|coracoes|amor amarelo amizade",
    "💚|Coração verde|coracoes|amor verde esperança",
    "💙|Coração azul|coracoes|amor azul confiança",
    "💜|Coração roxo|coracoes|amor roxo",
    "🖤|Coração preto|coracoes|amor preto luto",
    "🤍|Coração branco|coracoes|amor branco paz",
    "🤎|Coração marrom|coracoes|amor marrom",
    "💖|Coração brilhando|coracoes|amor brilho apaixonado",
    "💕|Dois corações|coracoes|amor casal corações",
    "💞|Corações girando|coracoes|amor girando",
    "💓|Coração batendo|coracoes|amor batimento",
    "💗|Coração crescendo|coracoes|amor crescendo",
    "💘|Coração com flecha|coracoes|cupido amor flecha",
    "💝|Coração com laço|coracoes|presente amor laço",
    "💔|Coração partido|coracoes|triste término quebrado",
    "❣️|Exclamação de coração|coracoes|amor exclamação",
    "💟|Coração decorativo|coracoes|amor enfeite",
    "🫶|Mãos em coração|coracoes|amor mãos carinho",
    "💋|Beijo|coracoes|lábios boca beijo amor",
    "💌|Carta de amor|coracoes|carta coração mensagem",
    /* Natureza */
    "🌞|Sol com rosto|natureza|sol dia verão",
    "☀️|Sol|natureza|dia verão calor ensolarado",
    "🌙|Lua crescente|natureza|noite lua dormir",
    "⭐|Estrela|natureza|estrela favorito brilho",
    "🌟|Estrela brilhante|natureza|brilho estrela destaque",
    "⚡|Raio|natureza|energia eletricidade rápido trovão",
    "🔥|Fogo|natureza|chama quente popular em alta",
    "💧|Gota de água|natureza|água gota chuva",
    "🌊|Onda do mar|natureza|mar praia onda oceano",
    "🌈|Arco-íris|natureza|arco iris cores chuva",
    "❄️|Floco de neve|natureza|neve frio inverno gelo",
    "☁️|Nuvem|natureza|céu nublado",
    "🌧️|Chuva|natureza|nuvem chuva tempo",
    "⛈️|Tempestade|natureza|chuva raio trovão tempo",
    "🌸|Flor de cerejeira|natureza|flor rosa primavera sakura",
    "🌹|Rosa|natureza|flor vermelha amor rosa",
    "🌻|Girassol|natureza|flor amarela sol",
    "🌷|Tulipa|natureza|flor rosa primavera",
    "🌱|Muda de planta|natureza|broto planta crescer verde",
    "🌳|Árvore|natureza|verde natureza parque",
    "🍀|Trevo de quatro folhas|natureza|sorte trevo verde",
    "🍁|Folha de outono|natureza|folha bordo outono",
    "🐶|Cachorro|natureza|cão pet animal cachorrinho",
    "🐱|Gato|natureza|gatinho pet animal",
    "🦁|Leão|natureza|rei selva animal",
    "🐼|Panda|natureza|urso animal fofo",
    "🦋|Borboleta|natureza|inseto asas primavera",
    "🐝|Abelha|natureza|mel inseto",
    "🐢|Tartaruga|natureza|lento animal mar",
    "🦄|Unicórnio|natureza|mágico cavalo chifre",
    "🐙|Polvo|natureza|mar animal tentáculos",
    "🦉|Coruja|natureza|noite sabedoria ave",
    /* Comida */
    "🍎|Maçã vermelha|comida|fruta maçã saudável",
    "🍌|Banana|comida|fruta amarela",
    "🍓|Morango|comida|fruta vermelha doce",
    "🍇|Uvas|comida|fruta uva roxa",
    "🍉|Melancia|comida|fruta verão",
    "🍊|Laranja|comida|fruta cítrica",
    "🍋|Limão|comida|fruta azedo cítrico",
    "🍍|Abacaxi|comida|fruta tropical",
    "🥑|Abacate|comida|fruta verde saudável",
    "🍅|Tomate|comida|vermelho salada",
    "🥕|Cenoura|comida|legume laranja coelho",
    "🌽|Milho|comida|espiga festa junina",
    "🍞|Pão|comida|padaria café da manhã",
    "🧀|Queijo|comida|amarelo rato",
    "🍕|Pizza|comida|fatia italiana queijo",
    "🍔|Hambúrguer|comida|lanche burger fast food",
    "🍟|Batata frita|comida|fritas fast food",
    "🌭|Cachorro-quente|comida|hot dog lanche",
    "🍿|Pipoca|comida|cinema filme",
    "🍩|Rosquinha|comida|donut doce cobertura",
    "🍰|Fatia de bolo|comida|bolo doce morango",
    "🎂|Bolo de aniversário|comida|aniversário festa velas",
    "🍫|Chocolate|comida|barra doce cacau",
    "🍬|Bala|comida|doce bala confeito",
    "🍦|Sorvete|comida|casquinha doce verão",
    "☕|Café|comida|xícara café quente manhã",
    "🍺|Cerveja|comida|caneca bebida bar",
    "🍷|Taça de vinho|comida|vinho tinto bebida",
    "🥤|Refrigerante|comida|copo canudo bebida gelada",
    "🧃|Suco de caixinha|comida|suco caixa bebida",
    /* Objetos e tecnologia */
    "💻|Notebook|objetos|laptop computador programação código trabalho",
    "🖥️|Computador|objetos|desktop monitor pc tela",
    "⌨️|Teclado|objetos|digitar computador teclas",
    "🖱️|Mouse|objetos|computador clique",
    "📱|Celular|objetos|smartphone telefone móvel",
    "📷|Câmera|objetos|foto fotografia máquina",
    "📸|Câmera com flash|objetos|foto selfie fotografia",
    "🎥|Filmadora|objetos|vídeo gravar cinema",
    "📺|Televisão|objetos|tv assistir série",
    "🎧|Fones de ouvido|objetos|música áudio headset",
    "🎤|Microfone|objetos|cantar karaokê áudio",
    "🎵|Nota musical|objetos|música canção som",
    "🎶|Notas musicais|objetos|música canção som",
    "🎸|Guitarra|objetos|violão música rock instrumento",
    "🎮|Controle de videogame|objetos|jogo game jogar controle",
    "🏆|Troféu|objetos|prêmio campeão vitória conquista",
    "🥇|Medalha de ouro|objetos|primeiro lugar campeão prêmio",
    "🎁|Presente|objetos|caixa aniversário surpresa",
    "🎈|Balão|objetos|festa aniversário bexiga",
    "🎉|Festa|objetos|confete comemoração parabéns celebração",
    "🎊|Bola de confete|objetos|festa comemoração confete",
    "✂️|Tesoura|objetos|cortar recortar",
    "📌|Alfinete|objetos|pin fixar aviso",
    "📎|Clipe de papel|objetos|anexo papel prender",
    "📚|Livros|objetos|estudo leitura biblioteca",
    "📖|Livro aberto|objetos|leitura estudo ler",
    "✏️|Lápis|objetos|escrever desenhar escola",
    "🖊️|Caneta|objetos|escrever assinatura",
    "💡|Lâmpada|objetos|ideia luz criatividade",
    "🔑|Chave|objetos|abrir acesso senha",
    "🔒|Cadeado fechado|objetos|segurança senha trancado privado",
    "🔓|Cadeado aberto|objetos|destrancado acesso aberto",
    "⚙️|Engrenagem|objetos|configuração ajustes sistema",
    "🔧|Chave inglesa|objetos|ferramenta conserto manutenção",
    "🛒|Carrinho de compras|objetos|loja comprar mercado e-commerce",
    "💰|Saco de dinheiro|objetos|dinheiro rico pagamento",
    "💳|Cartão de crédito|objetos|pagamento compra banco",
    "📧|E-mail|objetos|email mensagem correio eletrônico",
    "📞|Telefone|objetos|ligar ligação contato",
    "🕐|Relógio|objetos|hora tempo uma hora",
    "📅|Calendário|objetos|data agenda dia compromisso",
    "📍|Localização|objetos|pin mapa lugar endereço",
    "🔍|Lupa|objetos|busca pesquisar procurar zoom",
    /* Transporte e lugares */
    "🚗|Carro|transporte|automóvel dirigir viagem",
    "🚕|Táxi|transporte|carro corrida transporte",
    "🚌|Ônibus|transporte|coletivo transporte viagem",
    "🚲|Bicicleta|transporte|bike pedalar ciclismo",
    "🏍️|Motocicleta|transporte|moto duas rodas",
    "✈️|Avião|transporte|voo viagem aeroporto",
    "🚀|Foguete|transporte|lançamento espaço decolar sucesso",
    "🚁|Helicóptero|transporte|voo céu",
    "⛵|Barco a vela|transporte|veleiro mar barco",
    "🚢|Navio|transporte|barco mar cruzeiro",
    "🏠|Casa|transporte|lar moradia início home",
    "🏢|Prédio|transporte|empresa escritório trabalho",
    "🏖️|Praia|transporte|guarda-sol mar férias verão",
    "🏝️|Ilha|transporte|ilha deserta praia férias",
    "🗺️|Mapa|transporte|mapa mundo viagem rota",
    "🧭|Bússola|transporte|direção norte orientação viagem",
    "🌍|Globo Europa e África|transporte|terra mundo planeta globo",
    "🌎|Globo Américas|transporte|terra mundo planeta américa brasil globo",
    "🇧🇷|Bandeira do Brasil|transporte|brasil bandeira brasileiro",
    "🏁|Bandeira de chegada|transporte|corrida chegada quadriculada meta",
    /* Símbolos */
    "✅|Certo|simbolos|check verde aprovado concluído sim",
    "✔️|Marca de verificação|simbolos|check certo feito",
    "❌|Errado|simbolos|x erro fechar cancelar não",
    "❗|Exclamação|simbolos|atenção importante aviso",
    "❓|Interrogação|simbolos|pergunta dúvida ajuda",
    "⚠️|Aviso|simbolos|alerta atenção cuidado perigo",
    "🚫|Proibido|simbolos|não proibido bloqueado",
    "♻️|Reciclagem|simbolos|reciclar meio ambiente sustentável",
    "⬆️|Seta para cima|simbolos|seta cima subir voltar ao topo",
    "⬇️|Seta para baixo|simbolos|seta baixo descer download",
    "➡️|Seta para a direita|simbolos|seta direita avançar próximo",
    "⬅️|Seta para a esquerda|simbolos|seta esquerda voltar anterior",
    "↗️|Seta diagonal|simbolos|seta cima direita externo",
    "🔄|Atualizar|simbolos|recarregar girar sincronizar refresh",
    "➕|Mais|simbolos|adição somar adicionar plus",
    "➖|Menos|simbolos|subtração remover",
    "✖️|Multiplicação|simbolos|vezes multiplicar x fechar",
    "➗|Divisão|simbolos|dividir matemática",
    "💯|Cem por cento|simbolos|100 perfeito total nota máxima",
    "🔴|Círculo vermelho|simbolos|vermelho bolinha gravando",
    "🟢|Círculo verde|simbolos|verde bolinha online disponível",
    "🔵|Círculo azul|simbolos|azul bolinha",
    "🟡|Círculo amarelo|simbolos|amarelo bolinha atenção",
    "🟣|Círculo roxo|simbolos|roxo bolinha",
    "✨|Brilhos|simbolos|faíscas mágica novo destaque",
    "💥|Explosão|simbolos|colisão impacto boom",
    "💫|Estrela girando|simbolos|tontura brilho girando",
    "🎯|Alvo|simbolos|objetivo meta mira foco",
    "🔔|Sino|simbolos|notificação alerta aviso som",
    "🔕|Sino silenciado|simbolos|silêncio sem notificação mudo",
    "⏰|Despertador|simbolos|alarme relógio acordar hora",
    "⏳|Ampulheta|simbolos|tempo espera carregando paciência"
  ];

  function norm(s){
    return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  }

  var EMOJIS = RAW.map(function(line){
    var p = line.split("|");
    var cps = Array.from(p[0]).map(function(ch){ return ch.codePointAt(0); });
    var hexes = cps.map(function(cp){ return cp.toString(16).toUpperCase(); });
    return {
      glyph:p[0], name:p[1], cat:p[2],
      search:norm(p[1]+" "+p[3]+" "+CAT_LABEL[p[2]]),
      uni:hexes.map(function(h){ return "U+"+h; }).join(" "),
      htmlDec:cps.map(function(cp){ return "&#"+cp+";"; }).join(""),
      htmlHex:hexes.map(function(h){ return "&#x"+h+";"; }).join(""),
      css:hexes.map(function(h){ return "\\"+h; }).join(""),
      js:hexes.map(function(h){ return "\\u{"+h+"}"; }).join("")
    };
  });

  var grid = document.getElementById("grid");
  var chipsEl = document.getElementById("chips");
  var searchEl = document.getElementById("search");
  var resultLine = document.getElementById("resultLine");
  var emptyEl = document.getElementById("empty");
  var toastEl = document.getElementById("toast");
  var recentEl = document.getElementById("recent");
  var backdrop = document.getElementById("backdrop");

  var activeCat = "todos";
  var mode = "detail";
  var current = null;
  var recent = [];
  var toastTimer = null;
  var lastFocus = null;

  document.getElementById("statTotal").textContent = EMOJIS.length;
  document.getElementById("statCats").textContent = CATS.length - 1;

  /* chips */
  CATS.forEach(function(c){
    var count = c[0] === "todos" ? EMOJIS.length
      : EMOJIS.filter(function(e){ return e.cat === c[0]; }).length;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.dataset.cat = c[0];
    b.setAttribute("aria-pressed", c[0] === activeCat ? "true" : "false");
    b.innerHTML = "";
    var g = document.createElement("span"); g.textContent = c[2]; g.setAttribute("aria-hidden","true");
    var t = document.createElement("span"); t.textContent = c[1];
    var n = document.createElement("span"); n.className = "n"; n.textContent = count;
    b.appendChild(g); b.appendChild(t); b.appendChild(n);
    b.addEventListener("click", function(){
      activeCat = c[0];
      Array.prototype.forEach.call(chipsEl.children, function(ch){
        ch.setAttribute("aria-pressed", ch.dataset.cat === activeCat ? "true" : "false");
      });
      render();
    });
    chipsEl.appendChild(b);
  });

  /* click mode */
  Array.prototype.forEach.call(document.querySelectorAll(".mode button"), function(b){
    b.addEventListener("click", function(){
      mode = b.dataset.mode;
      Array.prototype.forEach.call(document.querySelectorAll(".mode button"), function(x){
        x.setAttribute("aria-pressed", x === b ? "true" : "false");
      });
      render();
      if(mode === "emoji") toast("Agora, clicar num emoji copia o emoji direto 📋");
      else if(mode === "html") toast("Agora, clicar num emoji copia o código HTML 📋");
      else toast("Agora, clicar num emoji abre os códigos dele");
    });
  });

  function filtered(){
    var q = norm(searchEl.value.trim());
    return EMOJIS.filter(function(e){
      if(activeCat !== "todos" && e.cat !== activeCat) return false;
      if(q && e.search.indexOf(q) === -1 && e.glyph !== searchEl.value.trim()) return false;
      return true;
    });
  }

  function render(){
    var list = filtered();
    grid.innerHTML = "";
    list.forEach(function(e){
      var card = document.createElement("button");
      card.type = "button";
      card.className = "card";
      card.setAttribute("aria-label", e.name + " — ver códigos");
      var g = document.createElement("span"); g.className = "glyph"; g.textContent = e.glyph;
      var nm = document.createElement("span"); nm.className = "name"; nm.textContent = e.name;
      var un = document.createElement("span"); un.className = "uni"; un.textContent = e.uni;
      card.appendChild(g); card.appendChild(nm); card.appendChild(un);
      card.addEventListener("click", function(){ onCard(e, card); });
      grid.appendChild(card);
    });
    emptyEl.classList.toggle("show", list.length === 0);
    grid.style.display = list.length === 0 ? "none" : "";
    var catName = activeCat === "todos" ? "todas as categorias" : CAT_LABEL[activeCat];
    resultLine.innerHTML = "";
    var strong = document.createElement("strong");
    strong.textContent = list.length + (list.length === 1 ? " emoji" : " emojis");
    resultLine.appendChild(strong);
    resultLine.appendChild(document.createTextNode(" em " + catName +
      (searchEl.value.trim() ? " para “" + searchEl.value.trim() + "”" : "") +
      ". Clique num deles para " +
      (mode === "detail" ? "ver e copiar os códigos." : mode === "emoji" ? "copiar o emoji." : "copiar o código HTML.")));
  }

  searchEl.addEventListener("input", render);

  function onCard(e, el){
    if(mode === "emoji"){ copyText(e.glyph, "Emoji copiado: " + e.glyph + " " + e.name, null, e); }
    else if(mode === "html"){ copyText(e.htmlDec, "Código HTML copiado: " + e.htmlDec, null, e); }
    else openSheet(e, el);
  }

  /* ---------- copy ---------- */
  function copyText(text, msg, btn, emojiObj){
    function done(){
      toast(msg);
      if(btn){
        var old = btn.textContent;
        btn.textContent = "Copiado ✓";
        btn.classList.add("done");
        setTimeout(function(){ btn.textContent = old; btn.classList.remove("done"); }, 1600);
      }
      if(emojiObj) addRecent(emojiObj);
    }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
    } else fallback();
    function fallback(){
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try{ document.execCommand("copy"); done(); }
      catch(err){ toast("Não consegui copiar automaticamente — selecione o código e copie manualmente."); }
      document.body.removeChild(ta);
    }
  }

  function toast(msg){
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toastEl.classList.remove("show"); }, 2400);
  }

  function addRecent(e){
    recent = recent.filter(function(r){ return r.glyph !== e.glyph; });
    recent.unshift(e);
    recent = recent.slice(0, 10);
    Array.prototype.slice.call(recentEl.querySelectorAll("button")).forEach(function(b){ b.remove(); });
    recent.forEach(function(r){
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = r.glyph;
      b.title = r.name + " — abrir códigos";
      b.setAttribute("aria-label", r.name + " — abrir códigos");
      b.addEventListener("click", function(){ openSheet(r, b); });
      recentEl.appendChild(b);
    });
    recentEl.classList.add("show");
  }

  /* ---------- detail sheet ---------- */
  var sheetGlyph = document.getElementById("sheetGlyph");
  var sheetName = document.getElementById("sheetName");
  var sheetCat = document.getElementById("sheetCat");
  var sheetUni = document.getElementById("sheetUni");
  var codeRows = document.getElementById("codeRows");
  var examplesEl = document.getElementById("examples");
  var sizeRange = document.getElementById("sizeRange");
  var sizeOut = document.getElementById("sizeOut");

  function codeRow(label, hint, value, big, e){
    var row = document.createElement("div"); row.className = "code-row";
    var what = document.createElement("div"); what.className = "what";
    var b = document.createElement("b"); b.textContent = label;
    var s = document.createElement("span"); s.textContent = hint;
    what.appendChild(b); what.appendChild(s);
    var code = document.createElement("code");
    if(big) code.className = "big-emoji";
    code.textContent = value;
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "copy-btn"; btn.textContent = "Copiar";
    btn.setAttribute("aria-label", "Copiar " + label + " de " + e.name);
    btn.addEventListener("click", function(){
      copyText(value, label + " copiado: " + value, btn, e);
    });
    row.appendChild(what); row.appendChild(code); row.appendChild(btn);
    return row;
  }

  function exampleBlock(title, codeText, e){
    var wrap = document.createElement("div");
    var head = document.createElement("div"); head.className = "example-head";
    var b = document.createElement("b"); b.textContent = title;
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "copy-btn"; btn.textContent = "Copiar exemplo";
    btn.addEventListener("click", function(){
      copyText(codeText, "Exemplo de " + title + " copiado ✓", btn, e);
    });
    head.appendChild(b); head.appendChild(btn);
    var pre = document.createElement("pre");
    pre.textContent = codeText;
    wrap.appendChild(head); wrap.appendChild(pre);
    return wrap;
  }

  function openSheet(e, opener){
    current = e;
    lastFocus = opener || null;
    sheetGlyph.textContent = e.glyph;
    sheetGlyph.style.fontSize = sizeRange.value + "px";
    sheetName.textContent = e.name;
    sheetCat.textContent = CAT_LABEL[e.cat];
    sheetUni.textContent = "Unicode " + e.uni;
    sizeOut.textContent = "font-size: " + sizeRange.value + "px";

    codeRows.innerHTML = "";
    codeRows.appendChild(codeRow("Emoji direto", "colar no HTML", e.glyph, true, e));
    codeRows.appendChild(codeRow("HTML decimal", "no texto da página", e.htmlDec, false, e));
    codeRows.appendChild(codeRow("HTML hexadecimal", "no texto da página", e.htmlHex, false, e));
    codeRows.appendChild(codeRow("CSS", "dentro de content", e.css, false, e));
    codeRows.appendChild(codeRow("JavaScript", "dentro de uma string", e.js, false, e));
    codeRows.appendChild(codeRow("Unicode", "nome oficial do código", e.uni, false, e));

    examplesEl.innerHTML = "";
    examplesEl.appendChild(exampleBlock("HTML",
      '<p class="emoji">' + e.htmlDec + "</p>\n" +
      "<!-- ou colando o emoji direto: -->\n" +
      '<p class="emoji">' + e.glyph + "</p>", e));
    examplesEl.appendChild(exampleBlock("CSS",
      ".emoji::before {\n" +
      '  content: "' + e.css + '";\n' +
      "  font-size: " + sizeRange.value + "px;\n" +
      "}", e));
    examplesEl.appendChild(exampleBlock("JavaScript",
      'const emoji = "' + e.js + '";\n' +
      'document.querySelector(".emoji")\n' +
      "  .textContent = emoji;", e));

    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
    document.getElementById("closeBtn").focus();
  }

  function closeSheet(){
    backdrop.classList.remove("open");
    document.body.style.overflow = "";
    if(lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.getElementById("closeBtn").addEventListener("click", closeSheet);
  backdrop.addEventListener("click", function(ev){ if(ev.target === backdrop) closeSheet(); });
  document.addEventListener("keydown", function(ev){
    if(ev.key === "Escape" && backdrop.classList.contains("open")) closeSheet();
  });

  sizeRange.addEventListener("input", function(){
    sheetGlyph.style.fontSize = sizeRange.value + "px";
    sizeOut.textContent = "font-size: " + sizeRange.value + "px";
    if(current) openSheetRefreshCss();
  });
  function openSheetRefreshCss(){
    /* atualiza só o exemplo de CSS com o novo tamanho, sem remontar a folha */
    var pres = examplesEl.querySelectorAll("pre");
    if(pres.length > 1 && current){
      pres[1].textContent =
        ".emoji::before {\n" +
        '  content: "' + current.css + '";\n' +
        "  font-size: " + sizeRange.value + "px;\n" +
        "}";
    }
  }

  /* ---------- theme ---------- */
  var themeBtn = document.getElementById("themeBtn");
  function isDark(){
    var t = document.documentElement.getAttribute("data-theme");
    if(t) return t === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function syncThemeBtn(){
    themeBtn.textContent = isDark() ? "☀️ Tema" : "🌙 Tema";
  }
  themeBtn.addEventListener("click", function(){
    document.documentElement.setAttribute("data-theme", isDark() ? "light" : "dark");
    syncThemeBtn();
  });
  syncThemeBtn();

  render();
})();
