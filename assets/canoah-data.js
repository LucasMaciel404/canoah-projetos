/*
 * Canoah — dados compartilhados por todos os projetos.
 * Fonte: docs/briefing-restaurante.md (levantamento de 04/12/2026).
 * Somente o que foi confirmado. Sem preços, endereço, horários ou história.
 */
(function () {
  const BASE = '../assets/photos/';

  const data = {
    nome: 'Canoah',
    cidade: 'Paracuru, Ceará',
    frase: 'Na calçada mais charmosa de Paracuru.',
    assinatura: 'Feito por pessoas que amam servir.',
    instagram: { handle: '@canoahrestaurante', url: 'https://www.instagram.com/canoahrestaurante/' },
    whatsapp: { label: '(85) 98997-9944', url: 'https://wa.me/5585989979944' },
    avisoAlcool: 'Aprecie com moderação. (+18) Venda e consumo proibidos para menores de 18 anos.',
    taxa: 'Cobramos uma taxa de 10% de serviços.',
    saude: 'O Canoah preza pela saúde de seus clientes.',
    duvida: 'Caso fique na dúvida, estaremos à disposição para melhor atendê-los.',
    alergenicos: 'Tem alguma alergia ou restrição? Fale com a equipe antes de pedir.',
    precos: 'Valores sob consulta pelo WhatsApp.',

    cores: {
      verdeNoite: '#0E3326', palha: '#F7EDD6', neon: '#12C08A', folha: '#2F6E46',
      ambar: '#E9A825', barro: '#6B3420', ceu: '#1D447C'
    },

    /* Fotos oficiais: podem representar a casa. O alt descreve só o que aparece. */
    fotos: {
      balcao:      { src: BASE + 'balcao-letreiro-lampadas.jpg', alt: 'Balcão do Canoah à noite, com o letreiro de lâmpadas aceso, luminária de palha e plantas' },
      luminaria:   { src: BASE + 'balcao-luminaria-palha.jpg', alt: 'Luminária de palha, letreiro de lâmpadas e plantas, com a lua ao fundo' },
      fachada:     { src: BASE + 'fachada-letreiro-neon.jpg', alt: 'Fachada do Canoah à noite, com o letreiro verde iluminado' },
      drinqueHortela: { src: BASE + 'drinque-hortela-limao.jpg', alt: 'Drinque com limão, gelo e hortelã diante do letreiro de lâmpadas' },
      drinqueTaca: { src: BASE + 'drinque-taca.jpg', alt: 'Drinque alaranjado em taça sobre o balcão' },
      chapa:       { src: BASE + 'chapa-batatas-pesto.jpg', alt: 'Chapa com polvo, batatas, tomatinhos e pesto' },
      camaroes:    { src: BASE + 'camaroes-empanados-arroz.jpg', alt: 'Camarões empanados sobre arroz cremoso com couve crocante' },
      cubos:       { src: BASE + 'cubos-empanados-geleia.jpg', alt: 'Cubos empanados com queijo ralado e potinho de geleia' },
      peixe:       { src: BASE + 'peixe-camaroes-molho.jpg', alt: 'Peixe com camarões e tomatinhos em molho amarelo, arroz e farofa' },
      travessa:    { src: BASE + 'travessa-barro-pesto.jpg', alt: 'Travessa de barro com peixe, tomate, azeitona e pesto' },
      panelaBarro: { src: BASE + 'panela-barro-manjericao.jpg', alt: 'Panela de barro com molho de tomate, pesto, queijo e manjericão' },
      panelaMesa:  { src: BASE + 'panela-mesa-05.jpg', alt: 'Panela com molho, queijo e tomatinhos, cesta de pães e cartão de mesa' }
    },

    /* Fotos externas (Unsplash). Comida/bebida: sempre com a legenda "Imagem ilustrativa". */
    externas: {
      duasTacas:    { src: BASE + 'externas/duas-tacas-mesa-escura.jpg', alt: 'Duas taças de vinho em mesa escura', ilustrativa: false },
      velas:        { src: BASE + 'externas/mesa-velas-tacas.jpg', alt: 'Mesa com velas e taças', ilustrativa: false },
      trancada:     { src: BASE + 'externas/luminaria-trancada.jpg', alt: 'Luminária trançada acesa', ilustrativa: false },
      gaiola:       { src: BASE + 'externas/luminarias-gaiola.jpg', alt: 'Luminárias de gaiola acesas', ilustrativa: false },
      filamento:    { src: BASE + 'externas/lampadas-filamento.jpg', alt: 'Lâmpadas de filamento acesas', ilustrativa: false },
      pendentes:    { src: BASE + 'externas/luminarias-pendentes-janela.jpg', alt: 'Luminárias pendentes diante de uma janela', ilustrativa: false },
      costela:      { src: BASE + 'externas/folhas-costela-de-adao.jpg', alt: 'Folhas de costela-de-adão em fundo escuro', ilustrativa: false },
      drinqueLuzes: { src: BASE + 'externas/drinque-limao-luzes.jpg', alt: 'Drinque com limão e luzes ao fundo', ilustrativa: true },
      drinquesHortela: { src: BASE + 'externas/drinques-limao-hortela.jpg', alt: 'Drinques com limão e hortelã', ilustrativa: true },
      camaroesPanela: { src: BASE + 'externas/camaroes-panela-escura.jpg', alt: 'Camarões em panela escura', ilustrativa: true },
      frutosDoMar:  { src: BASE + 'externas/panela-frutos-do-mar.jpg', alt: 'Panela de frutos do mar', ilustrativa: true }
    },

    creditos: [
      ['Farhad Ibrahimzade', 'https://unsplash.com/photos/HNmcgpzPHag'],
      ['Maggie Hung', 'https://unsplash.com/photos/4LoGKVmUJsI'],
      ['Young Shih', 'https://unsplash.com/photos/MEW5M1WhMQE'],
      ['David Foodphototasty', 'https://unsplash.com/photos/Sz0sTpO8U6g'],
      ['Sam Hojati', 'https://unsplash.com/photos/pb7oJwtNVU4'],
      ['Jennifer Schmidt', 'https://unsplash.com/photos/yrNg91a3Opk'],
      ['Faezeh Taheri', 'https://unsplash.com/photos/kKrVUsw0aQU'],
      ['Alexandra Slo', 'https://unsplash.com/photos/sjRFypj_XrY'],
      ['Siednji Leon', 'https://unsplash.com/photos/WIAzM82tO88'],
      ['Trac Vu', 'https://unsplash.com/photos/s1S0-KvVEDc'],
      ['Luiz Felipe', 'https://unsplash.com/photos/p1MrRrw5sd4'],
      ['Daniel Herron', 'https://unsplash.com/photos/nPdrPYeShk4'],
      ['Erol Ahmed', 'https://unsplash.com/photos/yP_8zvXWd_c'],
      ['wallace Henry', 'https://unsplash.com/photos/epx0jN-9YrQ']
    ],

    /* Cardápio, transcrito do impresso. tags: vegano | para2 | kids | casa | semAlcool | alcool */
    cardapio: [
      {
        id: 'comeco', titulo: 'Para começo de conversa…', curto: 'Para começar',
        itens: [
          { nome: 'Burrata com tomate confit e pesto', desc: 'Servido com mix de pães' },
          { nome: 'Filé trinchado', desc: '250g, com fritas (150g)' },
          { nome: 'Camarão crocante', desc: 'Com maionese temperada · 12 unidades' },
          { nome: 'Dadinhos de tapioca', desc: 'Com geleia de pimenta · 10 unidades' },
          { nome: 'Mini pastéis', desc: 'De camarão ou de mix de queijos, com maionese temperada · 8 unidades' }
        ]
      },
      {
        id: 'individuais', titulo: 'Pratos individuais', curto: 'Individuais',
        itens: [
          { nome: 'Salada de frango', desc: 'Alface, tomate cereja, cenoura e abobrinha em lascas ao molho francês' },
          { nome: 'Strogonoff de grão de bico e palmito', desc: 'Com arroz branco e farofa crocante', tags: ['vegano'] },
          { nome: 'Filé de peixe', desc: 'Com purê de macaxeira e farofa crocante' },
          { nome: 'Atum selado na crosta de gergelim', desc: 'Com purê de macaxeira e macaxeiras crocante' },
          { nome: 'Filé de salmão', desc: 'Com risoto de limão siciliano' },
          { nome: 'Spaghetti de camarão ao pesto', desc: '' },
          { nome: 'Spaghetti de camarão ao molho cremoso e queijo', desc: '' },
          { nome: 'Polvo grelhado', desc: 'Com tomates confits e batatas rústicas' },
          { nome: 'Filé bovino', desc: 'Com risoto ao funghi' }
        ]
      },
      {
        id: 'serio', titulo: 'Vamos falar sério…', curto: 'Para dois', nota: 'Refeições para 2 pessoas',
        itens: [
          { nome: 'Berinjela à parmegiana', desc: 'Com mix de pães', tags: ['para2'] },
          { nome: 'Filé de peixe ao molho de camarão', desc: 'Com arroz branco e farofa crocante', tags: ['para2'] },
          { nome: 'Lasanha à bolonhesa', desc: '', tags: ['para2'] },
          { nome: 'Lasanha de filé', desc: '', tags: ['para2'] },
          { nome: 'Camarões crocantes recheados de queijo', desc: 'Sobre arroz cremoso e crispy de couve', tags: ['para2'] }
        ]
      },
      {
        id: 'kids', titulo: 'Prato kids', curto: 'Kids',
        itens: [ { nome: 'Prato kids', desc: 'Filé trinchado, arroz e batata frita', tags: ['kids'] } ]
      },
      {
        id: 'porcoes', titulo: 'Porções individuais', curto: 'Porções',
        itens: [
          { nome: 'Arroz branco', desc: '' },
          { nome: 'Queijo parmesão', desc: '' },
          { nome: 'Cestinho de mix de pães', desc: '' }
        ]
      },
      {
        id: 'doce', titulo: 'Terminando em doçura', curto: 'Sobremesas',
        itens: [
          { nome: 'Petit gateau de chocolate', desc: 'Com sorvete de creme' },
          { nome: 'Maria Bonita e Lampião', desc: 'Sorvete de queijo com geleia de goiaba' }
        ]
      },
      {
        id: 'drinks', titulo: 'Drinks', curto: 'Drinks', nota: '450ml · 1,5 dose', alcool: true,
        itens: [
          { nome: 'Caipirinha', desc: 'Ypioca Prata ou Ypioca 150 · limão, maracujá, cajá, abacaxi ou manga' },
          { nome: 'Caipiroska', desc: 'Smirnoff ou Absolut · limão, maracujá, cajá, abacaxi ou manga' },
          { nome: 'Caipiroska Top', desc: 'Tangerina, kiwi, morango, morango com limão, ou mix de abacaxi, maracujá e kiwi' },
          { nome: 'Moscow Mule', desc: 'Vodka, xarope caseiro de gengibre, suco de limão e água com gás', tags: ['casa'] },
          { nome: 'Gin Tônica', desc: 'Gin, água tônica, rodelas de limão siciliano e especiarias' },
          { nome: 'Aperol', desc: 'Aperol, laranja bahia, água com gás e espumante' },
          { nome: 'Gengibradas', desc: 'Vodka, suco de limão e muito gengibre · com ou sem álcool', tags: ['semAlcool'] },
          { nome: 'Mojito', desc: 'Rum, hortelã, açúcar, limão e água com gás · com ou sem álcool', tags: ['semAlcool'] }
        ]
      },
      {
        id: 'doses', titulo: 'Doses e digestivos', curto: 'Doses', alcool: true,
        itens: [
          { nome: 'Limoncello da casa', desc: 'Digestivo feito na casa', tags: ['casa'] },
          { nome: 'Cachaças', desc: 'Ypióca' },
          { nome: 'Vodkas', desc: 'Smirnoff e Absolut' },
          { nome: 'Whiskies', desc: 'Black e White, Jack Daniels, Old Parr' },
          { nome: 'Tequila', desc: 'José Cuervo' },
          { nome: 'Gin', desc: 'Gordons' },
          { nome: 'Campari', desc: '' }
        ]
      },
      {
        id: 'sucos', titulo: 'Sucos da fruta', curto: 'Sucos', nota: '450ml',
        itens: [
          { nome: 'Limão', desc: '' }, { nome: 'Laranja', desc: '' }, { nome: 'Maracujá', desc: '' },
          { nome: 'Maracujá com manjericão', desc: '' }, { nome: 'Abacaxi', desc: '' },
          { nome: 'Abacaxi com hortelã', desc: '' }, { nome: 'Manga com gengibre', desc: '' }, { nome: 'Manga', desc: '' }
        ]
      },
      {
        id: 'quentes', titulo: 'Bebidas quentes', curto: 'Café',
        itens: [ { nome: 'Café expresso', desc: '' }, { nome: 'Capuccino italiano', desc: '' } ]
      },
      {
        id: 'cervejas', titulo: 'Cervejas', curto: 'Cervejas', alcool: true,
        itens: [
          { nome: '600ml', desc: 'Spaten, Corona, Stella Pure Gold, Stella Artois, Original' },
          { nome: 'Long neck', desc: 'Spaten, Corona, Stella Pure Gold, Stella Artois, Budweiser, Heineken, Michelob' },
          { nome: 'Sem álcool', desc: 'Corona Cero, Heineken Zero, Budweiser Zero', tags: ['semAlcool'] }
        ]
      },
      {
        id: 'semalcool', titulo: 'Sem álcool', curto: 'Refri & água',
        itens: [
          { nome: 'Refrigerantes', desc: 'Guaraná Antarctica, Coca-Cola, Coca-Cola Zero, Fanta, Sprite' },
          { nome: 'Tônica Antarctica', desc: '' }, { nome: 'H2OH!', desc: '' }, { nome: 'Schweppes Citrus', desc: '' },
          { nome: 'Água mineral', desc: 'Com e sem gás' }
        ]
      }
    ],

    vinhos: [
      { tipo: 'Taça de vinho', grupos: [ { pais: '', itens: ['Branco', 'Rosé', 'Tinto'] } ] },
      { tipo: 'Espumantes', grupos: [
        { pais: '', itens: ['Santa Collina · Brut | Rosé', 'Santa Collina · Moscatel'] },
        { pais: 'Chile', itens: ['Undurraga Brut'] },
        { pais: 'França', itens: ['La Roche · Brut | Rosé'] }
      ] },
      { tipo: 'Brancos', grupos: [
        { pais: 'Argentina', itens: ['Sol Sul · Torrontes'] },
        { pais: 'Chile', itens: ['Foye Reserva · Sauvignon Blanc', 'Foye Reserva · Chardonnay', 'La Tierra Rocosa · Sauvignon Blanc'] },
        { pais: 'França', itens: ['Peyrassol – Cuvée des Commandeurs · Branco'] }
      ] },
      { tipo: 'Rosés', grupos: [
        { pais: 'Chile', itens: ['La Tierra Rocosa rosé · Cabernet Sauvignon'] },
        { pais: 'França', itens: ['Peyrassol – Cuvée des Commandeurs · Rosé'] }
      ] },
      { tipo: 'Tintos', grupos: [
        { pais: 'Argentina', itens: ['Trapezio Vineyards · Pinot Noir', 'Chac Chac Reserva · Malbec'] },
        { pais: 'Chile', itens: ['Casillero Del Diablo · Malbec', 'Gravedad · Carmenere', 'La Tierra Rocosa · Cabernet Sauvignon'] },
        { pais: 'França', itens: ['Peyrassol – Cuvée des Commandeurs · Tinto'] },
        { pais: 'Portugal', itens: ['Villa Rosa · Baga / Aragonês e Touriga nacional'] }
      ] }
    ],

    tagLabel: { vegano: 'Vegano', para2: 'Para 2', kids: 'Kids', casa: 'Da casa', semAlcool: 'Tem sem álcool' }
  };

  /* Pequeno utilitário: monta o HTML dos créditos das fotos externas. */
  data.creditosHTML = function () {
    return 'Fotos externas via Unsplash: ' + data.creditos
      .map(([n, u]) => '<a href="' + u + '" target="_blank" rel="noopener">' + n + '</a>')
      .join(', ') + '.';
  };

  window.CANOAH = data;
})();
