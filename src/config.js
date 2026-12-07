// Template de site para academia. A "LUIZX Fitness" é uma marca fictícia.
// Todos os textos e dados do site vêm daqui.
// Listas vazias fazem a seção correspondente desaparecer sozinha.

export const config = {
  nome: 'LUIZX Fitness',
  cidade: 'Sua Cidade - UF',
  endereco: 'Rua das Palmeiras, 100, Centro, Sua Cidade - UF',
  enderecoCurto: 'Rua das Palmeiras, 100, Centro',
  mapsLink: 'https://www.google.com/maps',

  tituloAba: 'LUIZX Fitness | Template de site para academia',
  descricaoSEO:
    'Modelo demonstrativo de site para academia, com planos, modalidades, horários, localização e contato pelo WhatsApp.',

  whatsapp: '5500000000000', // número fictício: trocar pelo do cliente
  mensagemWhatsapp: 'Olá! Vim pelo site da LUIZX Fitness e gostaria de saber mais.',
  mensagemExperimental: 'Olá! Vim pelo site da LUIZX Fitness e gostaria de agendar uma aula experimental.',
  mensagemPlano: (plano) => `Olá! Vim pelo site da LUIZX Fitness e gostaria de saber mais sobre o plano ${plano}.`,
  mensagemModalidade: (nome) => `Olá! Vim pelo site da LUIZX Fitness e gostaria de saber mais sobre ${nome}.`,

  instagram: '', // @ sem o arroba; vazio esconde o link
  instagramLink: '',

  // Mostra no rodapé o aviso de que o site é um modelo.
  previa: true,

  // Logo: coloque o arquivo em public/ e informe o caminho em src. Vazio mostra o nome em texto.
  logo: { src: '', alt: 'LUIZX Fitness' },

  // Horários de funcionamento (fuso America/Fortaleza). dias: 0 = domingo ... 6 = sábado.
  horarios: [
    { rotulo: 'Segunda a sexta', curto: 'Seg a sex', dias: [1, 2, 3, 4, 5], abre: '06:00', fecha: '23:00' },
    { rotulo: 'Sábado', curto: 'Sábado', dias: [6], abre: '08:00', fecha: '16:00' },
    { rotulo: 'Domingo', curto: 'Domingo', dias: [0], abre: '09:00', fecha: '12:00' },
  ],

  textos: {
    nav: { planos: 'Planos', modalidades: 'Modalidades', horarios: 'Horários', localizacao: 'Localização' },
    botaoWhatsapp: 'Falar no WhatsApp',
    hero: {
      titulo: 'Musculação, lutas e aulas coletivas em um só lugar',
      apoio:
        'Planos para quem quer só musculação, só aulas ou os dois. Fale com a recepção pelo WhatsApp e combine sua aula experimental.',
      botaoPrincipal: 'Agendar aula experimental',
      botaoSecundario: 'Ver planos',
      precoPrefixo: 'a partir de',
      painelTitulo: 'Informações rápidas',
    },
    horarios: { titulo: 'Horários de funcionamento', hoje: 'Hoje' },
    planos: {
      titulo: 'Planos',
      apoio: 'Escolha o grupo e veja as opções.',
      botao: 'Quero este plano',
      botaoSemPreco: 'Perguntar sobre este plano',
      selo: 'Em destaque',
      consultar: 'Consultar valor',
    },
    modalidades: {
      titulo: 'Modalidades',
      apoio: 'O que você encontra na LUIZX Fitness.',
      acao: 'Perguntar no WhatsApp',
      selo: 'Aula experimental: agende pelo WhatsApp',
      anterior: 'Modalidades anteriores',
      proximo: 'Próximas modalidades',
    },
    chamada: { titulo: 'Agende uma aula experimental', apoio: 'Chame a recepção pelo WhatsApp.', botao: 'Agendar pelo WhatsApp' },
    estrutura: { titulo: 'Estrutura' },
    localizacao: { titulo: 'Localização', botao: 'Como chegar', horarios: 'Horários' },
    faq: { titulo: 'Dúvidas' },
    rodape: { previa: 'Site demonstrativo, com dados fictícios' },
  },

  modalidades: [
    { id: 'musculacao', nome: 'Musculação', grupo: 'Musculação' },
    { id: 'funcional', nome: 'Funcional', grupo: 'Aulas' },
    { id: 'danca', nome: 'Dança', grupo: 'Aulas' },
    { id: 'pilates', nome: 'Pilates', grupo: 'Aulas' },
    { id: 'boxe', nome: 'Boxe', grupo: 'Lutas', horarios: 'Terça e quinta, 19h', experimental: true },
    { id: 'muay-thai', nome: 'Muay Thai', grupo: 'Lutas', horarios: 'Segunda e quarta, 20h', experimental: true },
    { id: 'jiu-jitsu', nome: 'Jiu-Jitsu', grupo: 'Lutas' },
    { id: 'judo-kids', nome: 'Judô infantil', grupo: 'Kids' },
  ],

  mostrarPreco: true,
  avisoPrecos: 'Valores ilustrativos.',

  // parcelas: quando existir, o preço é mostrado como "Nx de R$ valor".
  planos: [
    { id: 'mensal', grupo: 'Musculação', nome: 'Mensal', preco: 109.9 },
    { id: 'semestral', grupo: 'Musculação', nome: 'Semestral', preco: 99.9, parcelas: 6 },
    { id: 'anual', grupo: 'Musculação', nome: 'Anual', preco: 89.9, parcelas: 12 },

    { id: 'musc-aulas', grupo: 'Musculação + aulas', nome: 'Musculação + Aulas coletivas', preco: 139.9 },
    { id: 'musc-lutas', grupo: 'Musculação + aulas', nome: 'Musculação + Lutas', preco: 169.9, destaque: true },

    { id: 'coletivas', grupo: 'Só aulas', nome: 'Aulas coletivas', preco: 79.9, observacao: 'Por modalidade' },
    { id: 'lutas', grupo: 'Só aulas', nome: 'Lutas', preco: 94.9, observacao: 'Por modalidade' },

    { id: 'familia', grupo: 'Família e empresa', nome: 'Família (a partir de 2 pessoas)', preco: 94.9, observacao: 'Por pessoa' },
    { id: 'empresa', grupo: 'Família e empresa', nome: 'Empresa (a partir de 4 pessoas)', preco: 89.9, observacao: 'Por pessoa' },
  ],

  // Fotos da academia. Só entram as que tiverem src preenchido; sem nenhuma, a seção some.
  // O arquivo fica em public/ (ex.: src: 'fotos/fachada.jpg').
  fotos: [
    { src: '', alt: 'Fachada da LUIZX Fitness', legenda: 'Fachada' },
    { src: '', alt: 'Salão de musculação da LUIZX Fitness', legenda: 'Salão de musculação' },
    { src: '', alt: 'Área de lutas da LUIZX Fitness', legenda: 'Área de lutas' },
    { src: '', alt: 'Vista da janela da LUIZX Fitness', legenda: 'Vista da janela' },
  ],

  // usarHorarios: true monta a resposta a partir de config.horarios.
  faq: [
    {
      pergunta: 'Como agendo uma aula experimental?',
      resposta: 'Chame a recepção pelo WhatsApp e combine o dia e o horário.',
    },
    { pergunta: 'Quais são os horários?', usarHorarios: true },
    {
      pergunta: 'Existe plano família ou empresa?',
      resposta: 'Sim. O plano Família vale a partir de 2 pessoas e o plano Empresa, a partir de 4 pessoas.',
    },
    {
      pergunta: 'O que os valores incluem?',
      resposta: 'Consulte as condições na recepção.',
    },
  ],
}

const wa = (texto) => `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(texto)}`

export const linkWhatsapp = wa(config.mensagemWhatsapp)
export const linkWhatsappExperimental = wa(config.mensagemExperimental)
export const linkWhatsappPlano = (nome) => wa(config.mensagemPlano(nome))
export const linkWhatsappModalidade = (nome) => wa(config.mensagemModalidade(nome))

export const formatarPreco = (valor) =>
  `R$ ${valor.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
