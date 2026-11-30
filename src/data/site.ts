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

export const heroLead =
  'Psicoterapia online para adultos, com abordagem em Terapia Cognitivo-Comportamental (TCC). Um espaço de acolhimento e reflexão para cuidar da saúde emocional, compreender padrões e desenvolver autonomia.';

export const heroCredential = `${site.givenName}, Psicóloga, ${site.crp}`;

export const whenToSeek = {
  title: 'Você reconhece alguma dessas situações?',
  paragraphs: [
    'Você sente que está repetindo os mesmos conflitos, que suas emoções estão difíceis de administrar ou que, em algum momento, começou a deixar suas próprias necessidades em segundo plano?',
    'Nem sempre é fácil identificar o momento de procurar ajuda psicológica. Às vezes, o sofrimento aparece de maneira evidente. Em outras, ele se manifesta em comportamentos que se repetem, relacionamentos desgastantes ou na sensação constante de que você precisa dar conta de tudo sem ajuda.',
  ],
  situations: [
    {
      title: 'Você sente que precisa escolher entre a relação e você mesmo?',
      text: 'Manter um relacionamento e continuar sendo quem você é não precisam ser escolhas opostas. Quando parecem ser, vale compreender o que está por trás desse dilema.',
    },
    {
      title: 'Você sente que está sempre no limite.',
      text: 'A ansiedade, as preocupações constantes, a autocobrança e a dificuldade para desacelerar parecem ocupar grande parte dos seus dias.',
    },
    {
      title: 'Você tem dificuldade de estabelecer limites.',
      text: 'Diz sim quando gostaria de dizer não, evita conflitos e, muitas vezes, deixa suas necessidades de lado para não decepcionar outras pessoas.',
    },
    {
      title: 'Seus relacionamentos parecem repetir os mesmos conflitos.',
      text: 'As discussões mudam de assunto, mas a sensação é sempre parecida. Você tenta fazer diferente, porém acaba reagindo de maneiras que gostaria de compreender melhor.',
    },
    {
      title: 'Você sente medo de abandono ou de rejeição.',
      text: 'Pequenas mudanças no comportamento de alguém importante podem despertar insegurança, preocupação ou uma necessidade intensa de confirmação afetiva.',
    },
    {
      title: 'Você está enfrentando uma perda ou mudança importante.',
      text: 'O fim de um relacionamento, o luto, uma mudança de vida ou uma transição inesperada podem trazer sentimentos difíceis de elaborar.',
    },
  ],
  closeTitle: 'Você não consegue compreender exatamente o que sente.',
  closeParagraphs: [
    'Em alguns momentos, suas emoções parecem intensas demais. Em outros, pode surgir desânimo ou dificuldade de reconhecer o que você realmente deseja.',
    'A psicoterapia não exige que você tenha todas as respostas ou saiba explicar perfeitamente o que está acontecendo. O processo pode começar justamente pela compreensão dessas experiências.',
  ],
};

export const method = {
  title: 'Acolhimento, clareza e um caminho construído a quatro mãos.',
  paragraphs: [
    'Minha abordagem principal é a Terapia Cognitivo-Comportamental, conhecida como TCC. Ela busca compreender as relações entre pensamentos, emoções e comportamentos e como esses elementos influenciam a nossa maneira de interpretar e responder às experiências.',
    'Na prática, a psicoterapia não se limita a conversar sobre o que aconteceu durante a semana. É um processo clínico colaborativo, no qual investigamos dificuldades, identificamos padrões e construímos objetivos de trabalho de acordo com as suas necessidades.',
  ],
  steps: [
    {
      title: 'Escuta e acolhimento',
      text: 'O primeiro passo é compreender sua história, suas dificuldades e o que motivou a busca pela psicoterapia. Você não precisa chegar com um discurso pronto ou saber explicar tudo o que está sentindo.',
    },
    {
      title: 'Compreensão dos padrões',
      text: 'Ao longo do acompanhamento, buscamos identificar pensamentos, comportamentos e respostas emocionais que possam estar relacionados ao seu sofrimento. O objetivo não é julgar suas escolhas, mas compreender como determinados padrões se desenvolvem e se mantêm.',
    },
    {
      title: 'Desenvolvimento de habilidades',
      text: 'Conforme as necessidades de cada pessoa, o trabalho pode envolver estratégias para lidar com emoções intensas, melhorar a comunicação, reconhecer limites e responder de maneira mais consciente às situações difíceis. Recursos de atenção plena (mindfulness), validação emocional e habilidades de regulação podem integrar o processo quando clinicamente indicados.',
    },
    {
      title: 'Autonomia no cotidiano',
      text: 'A psicoterapia busca favorecer a construção de recursos que possam ser utilizados fora das sessões. Mais do que encontrar respostas prontas, a proposta é desenvolver condições para que você compreenda suas experiências e participe ativamente das decisões sobre a sua própria vida. O processo respeita sua individualidade, seu ritmo e os objetivos definidos em conjunto.',
    },
  ],
  emphasis: 'Emoções intensas não precisam comandar suas ações',
  emphasisText:
    'Sentir emoções intensas não significa que você precise agir imediatamente a partir delas. Reconhecer o que se sente pode criar espaço para responder de outras maneiras. Na prática, isso pode envolver perceber o pensamento que surge numa situação difícil, observar como o corpo reage e escolher uma resposta mais alinhada ao que importa para você.',
  exampleTitle: 'Um exemplo do dia a dia',
  example:
    'Alguém demora a responder uma mensagem e surge o pensamento automático: “eu fiz algo errado”. A ansiedade aumenta, e a reação pode ser insistir, cobrar ou se afastar. Na TCC, olhamos para essa sequência com calma: qual foi o pensamento, o que ele despertou e o que aconteceu em seguida. Compreender o caminho ajuda a testar outras interpretações e outras respostas.',
  closing:
    'Esse trabalho é gradual e respeita o seu ritmo. Você participa ativamente, e as estratégias são ajustadas ao que faz sentido para a sua realidade e para os seus objetivos.',
};

export const areas = {
  title: 'Um espaço para cuidar da sua saúde emocional e compreender seus padrões.',
  lead: 'A psicoterapia individual oferece um espaço de escuta, reflexão e trabalho clínico voltado às dificuldades, necessidades e objetivos de cada pessoa. Na minha atuação, alguns dos principais temas trabalhados são:',
  items: [
    {
      title: 'Ansiedade e dificuldades emocionais',
      text: 'Preocupações recorrentes, pensamentos difíceis de interromper, autocobrança, insegurança e dificuldade para lidar com situações que despertam ansiedade. A psicoterapia pode contribuir para compreender esses processos e desenvolver estratégias para lidar com eles no cotidiano.',
    },
    {
      title: 'Depressão, desânimo e autoestima',
      text: 'Tristeza que se prolonga, falta de interesse pelas coisas, autocrítica e dificuldade de se valorizar. O acompanhamento psicológico considera a experiência individual e pode integrar outros cuidados de saúde quando necessário.',
    },
    {
      title: 'Relacionamentos e conflitos afetivos',
      text: 'Dificuldades de comunicação, insegurança emocional, conflitos recorrentes, desgaste nos vínculos e dúvidas sobre a continuidade de relacionamentos e dúvidas sobre dinâmicas narcisistas. O trabalho busca compreender os padrões envolvidos e favorecer escolhas mais conscientes, respeitando os limites e valores de cada pessoa.',
      highlight: true,
    },
    {
      title: 'Apego, medo do abandono e dependência emocional',
      text: 'Medo intenso de rejeição, necessidade constante de validação, dificuldade de lidar com a solidão e comportamentos que podem comprometer a sua individualidade nos relacionamentos. Compreender essas dinâmicas pode ajudar a desenvolver formas mais seguras e equilibradas de se relacionar.',
    },
    {
      title: 'Regulação emocional e conflitos internos',
      text: 'Emoções intensas, reações impulsivas, dificuldade para lidar com frustrações e conflitos entre o que você sente, pensa e faz. A psicoterapia pode ajudar a reconhecer gatilhos emocionais, compreender respostas habituais e desenvolver habilidades de manejo emocional.',
    },
    {
      title: 'Luto, desapego e transições de vida',
      text: 'Perdas, separações, mudanças de rotina, encerramento de ciclos e momentos em que a vida já não corresponde ao que você imaginava. Essas experiências podem exigir tempo, acolhimento e espaço para construir novos significados.',
    },
  ],
  seal: 'Cada processo terapêutico é individual e as demandas são avaliadas caso a caso.',
};

export const bonds = {
  title: 'É possível construir vínculos sem deixar de ser você.',
  paragraphs: [
    'Você já percebeu que, em determinados relacionamentos, começa a mudar seu comportamento para evitar discussões, rejeições ou afastamentos? Talvez deixe de expressar opiniões, tenha dificuldade de dizer o que sente ou se responsabilize constantemente pelo bem-estar do outro.',
    'Em outras situações, o medo de se machucar pode levar ao distanciamento, à dificuldade de confiar ou à necessidade de controlar o que acontece na relação. Esses padrões nem sempre são percebidos com facilidade.',
    'A maneira como aprendemos a construir vínculos, interpretar comportamentos e responder emocionalmente às situações influencia nossas relações amorosas, familiares, sociais e profissionais.',
  ],
  blocks: [
    {
      title: 'Apego seguro e apego inseguro',
      paragraphs: [
        'Os estilos de apego são uma das formas de compreender como as pessoas vivenciam proximidade, confiança, intimidade e medo de rejeição. Reconhecer padrões de apego não significa definir alguém por um rótulo. Significa investigar como determinadas experiências e formas de se relacionar podem estar associadas às dificuldades atuais.',
      ],
    },
    {
      quote: 'Desapegar nem sempre significa ir embora.',
      paragraphs: [
        'Em alguns casos, o desapego envolve aprender a reconhecer os próprios limites, reduzir comportamentos de dependência emocional e compreender que é possível estar em uma relação sem abrir mão da individualidade. Em outros, pode envolver reconhecer quando um vínculo já não oferece condições saudáveis para continuar.',
        'A psicoterapia não tem como objetivo decidir por você se deve permanecer ou encerrar um relacionamento. O propósito é oferecer espaço e recursos para que você compreenda o que sente, reconheça suas necessidades e desenvolva maior autonomia para fazer suas escolhas.',
      ],
    },
    {
      quote: 'Interdependência, e não anulação',
      paragraphs: [
        'Relações saudáveis não exigem que duas pessoas pensem igual nem que uma deixe de existir para a outra. A interdependência madura envolve proximidade e individualidade ao mesmo tempo: poder pedir apoio sem se anular e dizer não sem ameaçar o vínculo.',
      ],
    },
    {
      title: 'Dependência emocional e limites',
      paragraphs: [
        'Depender emocionalmente de alguém não é o mesmo que se importar com essa pessoa. A dependência emocional aparece quando o bem-estar passa a ficar condicionado à aprovação, à presença ou ao humor do outro, e a individualidade vai ficando em segundo plano. Aprender a estabelecer limites não significa se afastar: é uma forma de cuidar da relação sem se anular nela.',
      ],
    },
    {
      title: 'Por que repetimos os mesmos padrões?',
      paragraphs: [
        'Muitas vezes repetimos padrões porque eles já cumpriram uma função em algum momento da vida, como evitar conflitos ou garantir proximidade. Compreender de onde vêm essas respostas ajuda a escolher se elas ainda fazem sentido hoje.',
      ],
    },
    {
      title: 'Quando a dúvida é sobre a dinâmica da relação',
      paragraphs: [
        'Muitas pessoas chegam à psicoterapia com uma pergunta difícil: será que o problema sou eu, ou meu parceiro ou parceira é narcisista? Narcisismo é um termo muito usado nas redes, mas nem toda relação desgastante envolve um transtorno, e ninguém pode ser diagnosticado a partir de relatos ou de comportamentos isolados.',
        'Algumas dinâmicas relacionais envolvem traços narcisistas. Entender o padrão ajuda a definir limites. Por isso, o meu trabalho é compreender a dinâmica antes de rotular a pessoa, sem julgamento e sem demonização, para que você reconheça o que vive, o que precisa e o que pode fazer a respeito.',
      ],
    },
    {
      title: 'E quando a relação é a dois?',
      paragraphs: [
        'Muitos conflitos acontecem entre duas pessoas, e é natural pensar em levar o parceiro ou a parceira para a terapia. Hoje meu atendimento é individual, e ele já permite trabalhar a sua parte na dinâmica: como você se comunica, que limites precisa construir e o que deseja para a relação.',
        'Tenho interesse em desenvolver, no futuro, grupos terapêuticos, como um grupo para casais e um grupo de regulação emocional. Ainda não há data nem formato definidos, e o atendimento disponível agora é a psicoterapia individual.',
      ],
    },
  ],
  close: 'Autonomia para se vincular.',
};

export const about = {
  title: 'Prazer, eu sou a Bia.',
  paragraphs: [
    'Meu nome é Beatriz Anastácio Gomes de Andrade, mas profissionalmente escolhi ser conhecida como Bia Anastasi. Anastasi vem do grego anastasis, que significa levantar-se de novo. Para mim, é a ideia de recomeçar e ressignificar com o tempo.',
    'Sou psicóloga, formada pela Universidade do Estado de Minas Gerais (UEMG), com pós-graduação em Terapia Cognitivo-Comportamental.',
    'Meu interesse pela Psicologia sempre esteve relacionado à curiosidade sobre o comportamento humano e sobre a maneira como pensamos, sentimos e construímos nossas relações. Ao longo da minha formação e experiência clínica, desenvolvi um interesse especial pelos vínculos emocionais, pelos padrões que se repetem nos relacionamentos e pelas possibilidades de mudança que surgem quando começamos a compreender melhor a nós mesmos.',
    'Acredito em uma psicoterapia que una acolhimento e conhecimento científico. Um processo em que exista espaço para falar, sentir, refletir e também desenvolver estratégias práticas para lidar com as dificuldades da vida.',
    'Não acredito que o papel da psicóloga seja determinar as escolhas de quem a procura ou oferecer respostas prontas. Meu compromisso é construir, junto com você, um espaço de escuta e trabalho clínico que favoreça clareza, autoconhecimento e autonomia.',
    'Atendo exclusivamente online, com referência profissional em Uberlândia, Minas Gerais.',
  ],
  credentials: [
    'Bia Anastasi',
    'Beatriz Anastácio Gomes de Andrade',
    'Psicóloga, CRP 04/84326',
    'Pós-graduação em Terapia Cognitivo-Comportamental',
  ],
};

export const time = {
  title: 'Nem toda transformação acontece de uma vez.',
  paragraphs: [
    'Às vezes, mudar começa quando percebemos um comportamento que antes parecia automático. Quando conseguimos reconhecer um sentimento antes de agir por impulso. Quando aprendemos a dizer não sem sentir que estamos abandonando alguém. Ou quando compreendemos que uma relação pode mudar, inclusive na forma como escolhemos estar nela.',
    'O tempo, por si só, não resolve todas as dificuldades. Mas o processo de olhar para nossas experiências com atenção, desenvolver novas habilidades e experimentar outras maneiras de agir pode abrir possibilidades de mudança.',
  ],
  line: 'O tempo também transforma.',
  close: 'E cada pessoa tem sua própria história, seu ritmo e seu caminho.',
};

export const online = {
  title: 'A psicoterapia pode fazer parte da sua rotina, de onde você estiver.',
  lead: 'Os atendimentos são realizados exclusivamente online, por videochamada, no Google Meet, sem a necessidade de deslocamento. A modalidade permite manter um espaço reservado para o cuidado com a saúde emocional, respeitando as condições técnicas e clínicas necessárias ao atendimento.',
  items: [
    {
      title: 'Como agendar e confirmar?',
      text: 'O primeiro contato é pelo WhatsApp, onde você recebe informações sobre as sessões, os valores e a disponibilidade. A confirmação é feita mediante pagamento antecipado por Pix, e as orientações de remarcação e cancelamento são apresentadas antes da contratação. Para quem já está em acompanhamento comigo, há também a possibilidade de plantão psicológico (veja as perguntas frequentes).',
    },
    {
      title: 'Quem pode agendar?',
      text: 'Adultos de 18 a 45 anos, com demandas compatíveis com a minha atuação profissional. Atendo em português, com referência em Uberlândia (MG), pessoas de todo o Brasil e brasileiros que moram no exterior. O atendimento internacional é regulamentado pelo CFP e segue as normas e a legislação brasileira.',
    },
    {
      title: 'Onde acontecem as sessões?',
      text: 'Pelo Google Meet. O link de acesso é enviado após a confirmação do agendamento.',
    },
    {
      title: 'Como agendar?',
      text: 'O primeiro contato acontece pelo WhatsApp. Nesse momento, você pode receber informações sobre o funcionamento das sessões, as condições de atendimento, os valores e a disponibilidade.',
    },
    {
      title: 'Como funciona a confirmação?',
      text: 'O agendamento é confirmado mediante pagamento antecipado por Pix, seguindo as condições informadas antes da contratação. As orientações sobre remarcação, cancelamento e demais condições são apresentadas previamente.',
    },
    {
      title: 'E se eu já estiver em acompanhamento?',
      text: 'Para pacientes que já fazem psicoterapia comigo, também existe a possibilidade de plantão psicológico, conforme a necessidade, a avaliação profissional e a disponibilidade. Essa modalidade não funciona como serviço de emergência.',
    },
  ],
};

export const faqs = [
  {
    question: 'A terapia online é tão eficaz quanto a presencial?',
    answer:
      'A literatura científica indica que a psicoterapia online pode ser eficaz para diversas demandas. A adequação depende das necessidades e da avaliação clínica de cada pessoa, e nem toda situação é indicada para acompanhamento exclusivamente online.',
  },
  {
    question: 'Nunca fiz terapia. Preciso saber o que falar na primeira sessão?',
    answer:
      'Não. Você pode começar falando sobre o que motivou sua busca, mesmo sem saber explicar claramente o que sente. A primeira conversa também serve para conhecer o funcionamento da psicoterapia.',
  },
  {
    question: 'Como a TCC pode ajudar com ansiedade e conflitos emocionais?',
    answer:
      'A TCC trabalha a relação entre pensamentos, emoções e comportamentos. Dependendo da demanda, o processo pode envolver a identificação de padrões, o desenvolvimento de habilidades e a construção de estratégias para lidar com situações difíceis.',
  },
  {
    question: 'Posso procurar terapia por causa de problemas no meu relacionamento?',
    answer:
      'Sim. Conflitos afetivos, dificuldades de comunicação, insegurança emocional, medo do abandono e dúvidas sobre relacionamentos podem ser trabalhados na psicoterapia individual. O objetivo não é decidir pela pessoa, mas ajudá-la a compreender suas experiências e ampliar sua autonomia.',
  },
  {
    question: 'Você faz terapia de casal?',
    answer:
      'Hoje meu atendimento é individual. Dificuldades de relacionamento podem ser trabalhadas na psicoterapia individual, a partir da sua experiência e das suas necessidades. Tenho interesse em desenvolver, no futuro, atendimentos voltados a casais e grupos terapêuticos, mas ainda não há data nem formato definidos.',
  },
  {
    question: 'Como saber se meu parceiro ou parceira é narcisista?',
    answer:
      'Não é possível diagnosticar alguém a partir do relato de outra pessoa, e rótulos muitas vezes atrapalham mais do que ajudam. Algumas dinâmicas relacionais envolvem traços narcisistas, e entender o padrão ajuda a definir limites. Na psicoterapia individual, o foco é você: compreender o que se repete na relação, reconhecer suas necessidades e desenvolver recursos para se posicionar e decidir com mais clareza.',
  },
  {
    question: 'Quanto tempo dura a psicoterapia?',
    answer:
      'Varia conforme as necessidades e a evolução de cada processo. Não existe um prazo único, e essa questão pode ser conversada e reavaliada ao longo do acompanhamento.',
  },
  {
    question: 'A psicoterapia é sigilosa?',
    answer:
      'Sim. O sigilo é um dever ético da psicóloga, observadas as exceções previstas nas normas. No atendimento online, é importante realizar as sessões em um ambiente reservado e com boa conexão.',
  },
  {
    question: 'Você atende brasileiros que vivem no exterior?',
    answer:
      'Sim. Os atendimentos são 100% online, em português, para brasileiros que estão no Brasil e também para brasileiros que moram no exterior. O atendimento internacional é regulamentado pelo CFP e segue as normas e a legislação brasileira.',
  },
  {
    question: 'Como funciona o pagamento e a remarcação?',
    answer:
      'O pagamento é antecipado, por Pix, para confirmação da sessão. A política habitual prevê antecedência mínima de 24 horas para cancelamento ou remarcação, e as condições completas são informadas antes da contratação.',
  },
  {
    question: 'Você emite recibo?',
    answer: 'Sim. Emito recibo pelo sistema Receita Saúde.',
  },
  {
    question: 'O que é o plantão psicológico?',
    answer:
      'É um atendimento pontual, voltado, neste momento, a pacientes que já estão em acompanhamento comigo. Depende de avaliação e disponibilidade e não substitui serviços de urgência ou emergência.',
  },
] as const;

export const contact = {
  title: 'Você não precisa esperar que tudo fique insustentável para cuidar de si.',
  paragraphs: [
    'Reconhecer que algo precisa de atenção já pode ser um passo importante. A psicoterapia oferece um espaço para compreender suas emoções, olhar para os seus vínculos com mais clareza e desenvolver recursos para lidar com os desafios da vida.',
    'Não é necessário saber exatamente por onde começar. Podemos conversar sobre como funciona o atendimento e verificar se a psicoterapia que ofereço é adequada ao que você procura.',
  ],
  note: 'Atendimento psicológico exclusivamente online para adultos.',
};

export const footerNotes = [
  'O conteúdo deste site tem finalidade informativa e não substitui avaliação psicológica individualizada. Os atendimentos são realizados conforme a avaliação profissional e as normas aplicáveis.',
  'Este site não oferece serviço de urgência ou emergência. Em situações de risco imediato, procure a rede de urgência da sua localidade.',
];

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
      'Este texto é um rascunho de política de privacidade, escrito para o site poder informar o tratamento de dados antes da revisão jurídica. Ele descreve apenas os canais que o site realmente oferece: WhatsApp, e-mail e Instagram. Não há formulário, cadastro, área de pacientes nem cookies de marketing nesta página.',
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
      'O site não pede cadastro e não possui formulário. Os dados pessoais surgem quando você escolhe um canal de contato.',
    ],
    items: [
      'WhatsApp: o número de telefone da sua conta, o nome visível no aplicativo e o conteúdo da mensagem que você enviar.',
      'E-mail: o endereço usado por você, o nome que acompanhar a mensagem e o conteúdo do e-mail.',
      'Instagram: os dados do perfil e da mensagem, tratados na plataforma da Meta quando você entra em contato por lá.',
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
  { href: '/#psicoterapia', id: 'psicoterapia', label: 'Psicoterapia' },
  { href: '/#areas', id: 'areas', label: 'Áreas' },
  { href: '/#sobre', id: 'sobre', label: 'Sobre' },
  { href: '/#atendimento', id: 'atendimento', label: 'Atendimento' },
  { href: '/#faq', id: 'faq', label: 'FAQ' },
  { href: '/#contato', id: 'contato', label: 'Contato' },
] as const;
