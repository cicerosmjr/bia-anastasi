export const site = {
  name: 'Bia Anastasi',
  givenName: 'Beatriz Anastácio Gomes de Andrade',
  url: 'https://bianastasi.com.br',
  title: 'Bia Anastasi | Psicóloga Online, TCC e Relacionamentos',
  description:
    'Bia Anastasi (Beatriz Anastácio Gomes de Andrade), psicóloga CRP 04/84326. Psicoterapia online em TCC para adultos: emoções, autonomia e relacionamentos.',
  locale: 'pt-BR',
  area: 'Psicologia Online',
  jobTitle: 'Psicóloga',
  crp: 'CRP 04/84326',
  crpValue: '04/84326',
  approach: 'Terapia Cognitivo-Comportamental',
  phrase: 'Compreender suas emoções. Transformar suas relações.',
  line: 'o tempo também transforma',
  email: 'psibeatrizanastacio@gmail.com',
  phoneDisplay: '(34) 99981-4153',
  phoneE164: '+5534999814153',
  whatsappNumber: '5534999814153',
  instagram: 'https://www.instagram.com/bianastasi/',
  instagramHandle: '@bianastasi',
  tiktok: 'https://www.tiktok.com/@bianastasi',
  tiktokHandle: '@bianastasi',
  city: 'Uberlândia',
  region: 'MG',
  regionName: 'Minas Gerais',
  privacyUpdated: '30 de novembro de 2026',
  privacyUpdatedIso: '2026-11-30',
  message:
    'Olá, Bia! Conheci seu trabalho e gostaria de saber mais sobre a psicoterapia online e o agendamento.',
  cta: 'Agendar pelo WhatsApp',
} as const;

export function waLink(message: string = site.message) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const heroParagraphs = [
  'Psicoterapia **online** para adultos, com abordagem em **Terapia Cognitivo-Comportamental (TCC)**.',
  'Um espaço de **acolhimento** e escuta para compreender suas emoções, reconhecer padrões de comportamento e desenvolver **autonomia** para lidar com os desafios da vida e dos relacionamentos.',
] as const;

export const heroCredential = `${site.givenName} | ${site.jobTitle} | ${site.crp}`;

export const whenToSeek = {
  title: 'Você se identifica com alguma dessas situações?',
  paragraphs: [
    'Nem sempre é fácil compreender o que estamos sentindo. Às vezes, o sofrimento aparece na **ansiedade**, na **autocobrança** ou nos conflitos que se repetem em nossas relações.',
  ],
  situations: [
    {
      title: '**Ansiedade** e sobrecarga emocional',
      text: '**Preocupações constantes**, pensamentos acelerados e a sensação de estar sempre **no limite**.',
    },
    {
      title: 'Dificuldade em estabelecer **limites**',
      text: 'Você prioriza as **necessidades dos outros** e sente dificuldade para **expressar as suas**.',
    },
    {
      title: 'Conflitos nos **relacionamentos**',
      text: '**Discussões recorrentes**, insegurança afetiva e **padrões** que parecem se repetir.',
    },
    {
      title: 'Medo do **abandono** e da rejeição',
      text: 'A possibilidade de **perder alguém** desperta ansiedade, insegurança ou necessidade constante de **confirmação**.',
    },
    {
      title: '**Luto** e mudanças de vida',
      text: '**Perdas**, separações e transições que exigem **adaptação emocional**.',
    },
    {
      title: 'Dificuldade em compreender suas **emoções**',
      text: '**Sentimentos intensos**, desânimo ou dúvidas sobre o que **deseja para si**.',
    },
  ],
  close:
    'A psicoterapia oferece um espaço para compreender essas experiências e desenvolver novas maneiras de lidar com elas.',
  cta: 'Quero conhecer a psicoterapia',
};

export const method = {
  title: 'Acolhimento, clareza e um caminho construído a quatro mãos.',
  paragraphs: [
    'Minha abordagem principal é a **Terapia Cognitivo-Comportamental (TCC)**, que trabalha a relação entre **pensamentos**, **emoções** e **comportamentos**.',
    'O processo terapêutico é **colaborativo** e considera as **necessidades** de cada pessoa.',
  ],
  steps: [
    {
      title: 'Escuta e acolhimento',
      text: 'Compreendemos sua **história**, suas dificuldades e o que motivou a busca pela psicoterapia.',
    },
    {
      title: 'Identificação de padrões',
      text: 'Investigamos **pensamentos**, emoções e **comportamentos** que podem estar relacionados ao sofrimento.',
    },
    {
      title: 'Desenvolvimento de habilidades',
      text: 'Trabalhamos estratégias para lidar com emoções, conflitos, **limites** e situações difíceis. Recursos de **mindfulness** e regulação emocional podem ser utilizados conforme a necessidade clínica.',
    },
    {
      title: 'Autonomia no cotidiano',
      text: 'O objetivo é favorecer a construção de **recursos** que possam ser utilizados também fora das sessões.',
    },
  ],
};

export const areas = {
  title: 'Psicoterapia individual para cuidar da sua saúde emocional.',
  lead: 'A psicoterapia individual oferece um espaço de escuta, reflexão e trabalho clínico voltado às dificuldades, necessidades e objetivos de cada pessoa. Na minha atuação, alguns dos principais temas trabalhados são:',
  items: [
    {
      title: '**Ansiedade** e dificuldades emocionais',
      text: '**Preocupações recorrentes**, pensamentos difíceis de interromper, **autocobrança**, insegurança e dificuldade para lidar com situações que despertam ansiedade.',
    },
    {
      title: '**Depressão**, desânimo e autoestima',
      text: '**Tristeza** que se prolonga, falta de interesse pelas coisas, **autocrítica** e dificuldade de se valorizar. O acompanhamento psicológico considera a experiência individual e pode integrar outros cuidados de saúde quando necessário.',
    },
    {
      title: '**Relacionamentos** e conflitos afetivos',
      text: 'Dificuldades de **comunicação**, insegurança emocional, **conflitos recorrentes**, desgaste nos vínculos e dúvidas sobre a continuidade de relacionamentos e dúvidas sobre dinâmicas narcisistas.',
      highlight: true,
    },
    {
      title: 'Apego, medo do **abandono** e dependência emocional',
      text: '**Medo intenso de rejeição**, necessidade constante de validação, dificuldade de lidar com a **solidão** e comportamentos que podem comprometer a sua individualidade nos relacionamentos.',
    },
    {
      title: '**Regulação emocional** e conflitos internos',
      text: 'A psicoterapia pode ajudar a reconhecer **gatilhos emocionais**, compreender respostas habituais e desenvolver **habilidades de manejo emocional**.',
    },
    {
      title: '**Luto**, desapego e transições de vida',
      text: '**Perdas**, separações, mudanças de rotina, encerramento de ciclos e momentos em que a vida já não corresponde ao que você imaginava. Essas experiências podem exigir tempo, **acolhimento** e espaço para construir novos significados.',
    },
  ],
};

export const bonds = {
  title: 'É possível construir vínculos sem deixar de ser você.',
  paragraphs: [
    'Você já percebeu que, em alguns relacionamentos, acaba deixando suas **necessidades** de lado por medo de **conflitos**, rejeição ou **abandono**?',
    'A forma como construímos **vínculos** pode influenciar nossas emoções, escolhas e comportamentos.',
    'Na psicoterapia, podemos trabalhar questões como **apego inseguro**, **dependência emocional**, dificuldades de comunicação e **padrões relacionais** que se repetem.',
    'Também é possível compreender dinâmicas emocionalmente desgastantes, inclusive aquelas que despertam dúvidas sobre comportamentos **narcisistas**. Algumas dinâmicas relacionais envolvem traços narcisistas, e entender o padrão ajuda a definir **limites**, sem recorrer a diagnósticos ou rótulos precipitados.',
  ],
  card: {
    quote: 'Desapegar nem sempre significa ir embora.',
    paragraphs: [
      'Às vezes, significa aprender a estabelecer **limites**, reconhecer suas **necessidades** e preservar sua **individualidade** dentro de uma relação.',
      'A psicoterapia não decide se você deve permanecer ou partir. Ela oferece recursos para que suas decisões sejam construídas com mais **clareza** e **autonomia**.',
    ],
  },
  close: 'Autonomia para se vincular.',
  cta: 'Agendar atendimento',
};

export const about = {
  title: 'Prazer, eu sou a Bia.',
  paragraphs: [
    'Meu nome é Beatriz Anastácio Gomes de Andrade, mas escolhi ser conhecida profissionalmente como **Bia Anastasi**. Anastasi vem do grego anastasis, que significa **levantar-se de novo**. Para mim, é a ideia de recomeçar e ressignificar com o tempo.',
    'Sou psicóloga, formada pela Universidade do Estado de Minas Gerais (UEMG), com pós-graduação em **Terapia Cognitivo-Comportamental**. Atendo **online em todo o Brasil** e brasileiros no exterior, com referência profissional em Uberlândia.',
    'Tenho especial interesse pela compreensão das **emoções**, dos vínculos humanos e dos padrões que influenciam a maneira como nos relacionamos.',
    'Acredito em uma psicoterapia que una **acolhimento**, conhecimento científico e estratégias práticas, respeitando a individualidade de cada pessoa.',
  ],
  quote:
    'Meu papel não é oferecer respostas prontas, mas construir com você um espaço de escuta, reflexão e desenvolvimento da autonomia.',
  quoteAuthor: 'Bia Anastasi',
  credentials: [
    'Bia Anastasi',
    'Beatriz Anastácio Gomes de Andrade',
    'Psicóloga, CRP 04/84326',
    'Pós-graduação em Terapia Cognitivo-Comportamental',
    'Referência profissional em Uberlândia, Minas Gerais',
  ],
  cta: 'Entre em contato',
};

export const time = {
  title: 'Nem toda mudança acontece de uma vez.',
  paragraphs: [
    'Às vezes, **transformar** é reconhecer um **padrão**, compreender uma **emoção** ou aprender a fazer uma **escolha** diferente.',
    'A psicoterapia respeita o seu **tempo** e oferece espaço para construir novas **perspectivas**.',
  ],
  line: 'O tempo também transforma.',
  close: 'Cada processo tem sua **história**. Cada pessoa, seu **ritmo**.',
};

export const online = {
  title: 'Um espaço de cuidado, onde você estiver.',
  lead: 'Os atendimentos são realizados exclusivamente **online**, por videochamada, com **privacidade** e acompanhamento individualizado.',
  cta: 'Solicitar informações pelo WhatsApp',
  items: [
    {
      icon: 'message',
      title: 'Para quem?',
      text: 'Adultos de **18 a 45 anos**. Atendo em português, em todo o Brasil e também brasileiros que moram no exterior. O atendimento internacional é regulamentado pelo **CFP** e segue as normas e a legislação brasileira.',
    },
    {
      icon: 'camera',
      title: 'Como acontecem as sessões?',
      text: 'Por **Google Meet**, em horários previamente agendados.',
    },
    {
      icon: 'calendar',
      title: 'Como agendar e confirmar?',
      text: 'O primeiro contato é pelo **WhatsApp**, onde são informados valores, disponibilidade e condições. A confirmação é feita mediante pagamento antecipado por **Pix**.',
    },
    {
      icon: 'clock',
      title: 'Plantão psicológico',
      text: 'Disponível para pacientes que já estão em acompanhamento, conforme **avaliação** e disponibilidade. Não substitui serviços de emergência.',
    },
  ],
} as const;

export const faqTitle = 'Dúvidas sobre a psicoterapia';

export const faqs = [
  {
    question: 'A terapia online funciona?',
    answer:
      'A psicoterapia online pode ser eficaz para diversas demandas. Sua adequação depende das necessidades e da avaliação clínica de cada pessoa.',
  },
  {
    question: 'Preciso saber o que falar na primeira sessão?',
    answer:
      'Não. Você pode começar contando o que motivou sua busca. A compreensão das suas dificuldades faz parte do processo.',
  },
  {
    question: 'Posso procurar terapia por problemas no relacionamento?',
    answer:
      'Sim. Conflitos afetivos, insegurança, medo do abandono e dificuldades de comunicação podem ser trabalhados na psicoterapia individual.',
  },
  {
    question: 'Você realiza terapia de casal?',
    answer:
      'Atualmente, ofereço psicoterapia individual. Questões conjugais podem ser trabalhadas individualmente, considerando a sua experiência e suas necessidades. Tenho interesse em desenvolver, no futuro, atendimentos para casais e grupos terapêuticos, mas ainda não há data nem formato definidos.',
  },
  {
    question: 'Como saber se meu parceiro ou parceira é narcisista?',
    answer:
      'Não é possível diagnosticar alguém a partir do relato de outra pessoa, e rótulos muitas vezes atrapalham mais do que ajudam. Na psicoterapia individual, o foco é você: compreender o que se repete na relação, reconhecer suas necessidades e se posicionar com mais clareza.',
  },
  {
    question: 'Quanto tempo dura o acompanhamento?',
    answer:
      'A duração varia conforme as necessidades e os objetivos de cada pessoa, sendo reavaliada ao longo do processo.',
  },
  {
    question: 'A psicoterapia é sigilosa?',
    answer:
      'Sim. O sigilo é um dever ético da psicóloga, observadas as exceções previstas nas normas profissionais.',
  },
  {
    question: 'Como funcionam pagamento e remarcação?',
    answer:
      'O pagamento é antecipado, via Pix. Cancelamentos e remarcações seguem as condições informadas previamente, incluindo a antecedência habitual de 24 horas.',
  },
  {
    question: 'Você emite recibo?',
    answer: 'Sim. Os recibos são emitidos pelo sistema Receita Saúde, conforme aplicável.',
  },
] as const;

export const contactIntro = {
  title: 'Cuidar da sua saúde emocional também é uma forma de olhar para si.',
  paragraphs: [
    'Você não precisa ter todas as respostas para começar a psicoterapia.',
    'Se deseja compreender melhor suas emoções, seus relacionamentos e os desafios que está vivendo, entre em contato para conhecer o funcionamento do atendimento.',
  ],
  note: 'Atendimento psicológico exclusivamente online.',
};

export const knowsAbout = [
  'Terapia Cognitivo-Comportamental',
  'Psicoterapia online',
  'Ansiedade',
  'Relacionamentos',
  'Apego e dependência emocional',
  'Regulação emocional',
  'Autoestima',
  'Luto e transições de vida',
] as const;

export const privacySections: {
  title: string;
  paragraphs: string[];
  items?: string[];
  after?: string[];
}[] = [
  {
    title: 'Rascunho para revisão',
    paragraphs: [
      'Este texto é um rascunho de política de privacidade, escrito para o site poder informar o tratamento de dados antes da revisão jurídica. Ele descreve os canais que o site oferece: WhatsApp, e-mail, Instagram, TikTok e o formulário de contato, que apenas abre uma conversa no WhatsApp. Não há cadastro, área de pacientes nem cookies de marketing nesta página. O formulário não grava os dados no site.',
    ],
  },
  {
    title: 'Quem é a responsável',
    paragraphs: [
      'A responsável pelo tratamento dos dados pessoais recebidos por este site é Beatriz Anastácio Gomes de Andrade, psicóloga, CRP 04/84326, conhecida profissionalmente como Bia Anastasi, com referência em Uberlândia, Minas Gerais.',
      'O contato para assuntos de privacidade é psibeatrizanastacio@gmail.com.',
    ],
  },
  {
    title: 'Quais dados podem ser recebidos',
    paragraphs: [
      'O site não pede cadastro. Os dados pessoais surgem quando você escolhe um canal de contato ou preenche o formulário, que monta a mensagem e abre o WhatsApp. Nada fica armazenado nesta página.',
    ],
    items: [
      'WhatsApp: o número de telefone da sua conta, o nome visível no aplicativo e o conteúdo da mensagem que você enviar.',
      'E-mail: o endereço usado por você, o nome que acompanhar a mensagem e o conteúdo do e-mail.',
      'Instagram: os dados do perfil e da mensagem, tratados na plataforma da Meta quando você entra em contato por lá.',
      'TikTok: os dados do perfil e da mensagem, tratados na plataforma da ByteDance quando você entra em contato por lá.',
      'Formulário de contato: nome, e-mail, telefone e o recado que você escrever. Esses dados só seguem se você enviar a mensagem pelo WhatsApp.',
    ],
    after: [
      'O site não solicita documentos, dados de saúde em formulário, nem dados de pagamento. Informações clínicas, quando existirem, são tratadas no contexto do atendimento psicológico e do sigilo profissional, fora desta página.',
    ],
  },
  {
    title: 'Para que os dados são usados',
    paragraphs: [
      'Os dados recebidos pelos canais de contato são usados para responder sua mensagem, informar valores e disponibilidade, e organizar o agendamento, quando for o caso. A base usada para essa troca inicial é a realização de procedimentos preliminares relacionados ao atendimento que você pretende contratar, além do dever de responder a quem entra em contato.',
    ],
  },
  {
    title: 'Com quem os dados podem ser compartilhados',
    paragraphs: [
      'Ao tocar no botão de WhatsApp, a conversa passa a ocorrer no aplicativo, operado pela Meta. O envio de e-mail depende do serviço de correio usado por você e por mim. A hospedagem do site pode tratar dados técnicos de acesso, como endereço IP e registros de requisição, para manter a página no ar e protegê-la.',
      'Não vendo dados pessoais e não uso esta página para anúncios comportamentais.',
    ],
  },
  {
    title: 'Cookies e medição',
    paragraphs: [
      'Esta versão do site não instala cookies de análise, publicidade ou remarketing, e não carrega o Google Tag Manager. Se uma ferramenta de medição for adicionada depois, esta política será atualizada antes da publicação.',
    ],
  },
  {
    title: 'Por quanto tempo os dados ficam guardados',
    paragraphs: [
      'Mensagens de WhatsApp e e-mails são mantidos pelo tempo necessário para responder, agendar e cumprir deveres profissionais e legais. Você pode pedir a eliminação do que não precise ser conservado por obrigação ética, legal ou para a defesa de direitos.',
    ],
  },
  {
    title: 'Seus direitos',
    paragraphs: [
      'A Lei Geral de Proteção de Dados assegura, entre outros, os direitos de confirmação, acesso, correção, anonimização, portabilidade, informação sobre compartilhamentos e eliminação de dados desnecessários. Para exercer esses direitos, escreva para psibeatrizanastacio@gmail.com.',
      'Você também pode apresentar uma reclamação à Autoridade Nacional de Proteção de Dados.',
    ],
  },
  {
    title: 'O que este site não é',
    paragraphs: [
      'O conteúdo tem finalidade informativa e não substitui avaliação psicológica individualizada. Este site não oferece serviço de urgência ou emergência. Em situação de risco imediato, procure a rede de urgência da sua localidade.',
    ],
  },
];

export const nav = [
  { href: '/#inicio', id: 'inicio', label: 'Início' },
  { href: '/#areas', id: 'areas', label: 'Áreas' },
  { href: '/#psicoterapia', id: 'psicoterapia', label: 'Psicoterapia' },
  { href: '/#sobre', id: 'sobre', label: 'Sobre' },
  { href: '/#atendimento', id: 'atendimento', label: 'Atendimento' },
  { href: '/#faq', id: 'faq', label: 'FAQ' },
  { href: '/#contato', id: 'contato', label: 'Contato' },
] as const;
