import hero from '../assets/foto-1.jpg';
import { about, areas, faqs, knowsAbout, online, site, waLink } from './site';

const portraitUrl = new URL(hero.src, site.url).href;

const personId = `${site.url}/#person`;
const practiceId = `${site.url}/#practice`;
const websiteId = `${site.url}/#website`;

const address = {
  '@type': 'PostalAddress',
  addressLocality: site.city,
  addressRegion: site.region,
  addressCountry: 'BR',
};

const person = {
  '@type': 'Person',
  '@id': personId,
  name: site.givenName,
  alternateName: site.name,
  jobTitle: site.jobTitle,
  description: site.description,
  url: `${site.url}/`,
  image: portraitUrl,
  email: site.email,
  telephone: site.phoneE164,
  address,
  knowsAbout: [...knowsAbout],
  sameAs: [site.instagram, site.tiktok],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Universidade do Estado de Minas Gerais',
    alternateName: 'UEMG',
  },
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'registro profissional',
      name: site.crp,
      identifier: site.crpValue,
      recognizedBy: {
        '@type': 'Organization',
        name: 'Conselho Regional de Psicologia de Minas Gerais',
      },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: 'Pós-graduação em Terapia Cognitivo-Comportamental',
    },
  ],
};

const practice = {
  '@type': 'ProfessionalService',
  '@id': practiceId,
  name: `${site.name} | ${site.area}`,
  description: site.description,
  url: `${site.url}/`,
  image: portraitUrl,
  telephone: site.phoneE164,
  email: site.email,
  address,
  areaServed: [
    { '@type': 'Country', name: 'Brasil' },
    { '@type': 'AdministrativeArea', name: 'Brasileiros no exterior' },
  ],
  availableLanguage: ['pt-BR'],
  knowsAbout: [...knowsAbout],
  serviceType: [
    'Psicoterapia individual online',
    site.approach,
    ...areas.items.map((item) => item.title),
  ],
  founder: { '@id': personId },
  employee: { '@id': personId },
  sameAs: [site.instagram, site.tiktok],
};

export function homeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${site.url}/`,
        name: site.name,
        description: site.description,
        inLanguage: site.locale,
        publisher: { '@id': personId },
      },
      {
        '@type': 'WebPage',
        '@id': `${site.url}/#webpage`,
        url: `${site.url}/`,
        name: site.title,
        description: site.description,
        isPartOf: { '@id': websiteId },
        about: { '@id': personId },
        inLanguage: site.locale,
        primaryImageOfPage: `${site.url}/og.png`,
      },
      person,
      practice,
      {
        '@type': 'FAQPage',
        '@id': `${site.url}/#faq`,
        url: `${site.url}/#faq`,
        isPartOf: { '@id': websiteId },
        inLanguage: site.locale,
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function privacyJsonLd() {
  const url = `${site.url}/politica-de-privacidade`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: `Política de Privacidade | ${site.name}`,
        description:
          'Como Bia Anastasi trata os dados pessoais recebidos pelo site, pelo WhatsApp e pelo e-mail. Rascunho para revisão jurídica.',
        isPartOf: { '@id': websiteId },
        about: { '@id': personId },
        inLanguage: site.locale,
        dateModified: site.privacyUpdatedIso,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Início',
            item: `${site.url}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Política de Privacidade',
            item: url,
          },
        ],
      },
      person,
    ],
  };
}

export function serializeLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function llmsTxt() {
  const blocks = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `${site.givenName}, psicóloga, ${site.crp}, atende com o nome profissional ${site.name}. ${about.paragraphs[1].replaceAll('**', '')} O atendimento é individual, exclusivamente online, por Google Meet, em português, para adultos de 18 a 45 anos no Brasil e brasileiros no exterior. O atendimento internacional é regulamentado pelo CFP e segue as normas e a legislação brasileira. Referência profissional: ${site.city}, ${site.regionName}.`,
    '',
    `Frase principal: ${site.phrase}`,
    `Assinatura: ${site.line}`,
    '',
    '## Contato',
    '',
    `- WhatsApp: ${site.phoneDisplay} (${waLink()})`,
    `- E-mail: ${site.email}`,
    `- Instagram: ${site.instagram}`,
    `- TikTok: ${site.tiktok}`,
    `- Mensagem sugerida: ${site.message}`,
    '- O formulário de contato abre uma conversa no WhatsApp e não grava os dados no site. O agendamento segue pelo WhatsApp, com confirmação por Pix antecipado.',
    '- O site não é serviço de urgência ou emergência.',
    '',
    '## Atendimento',
    '',
    online.lead,
    '',
    `- Seção: ${site.url}/#atendimento`,
    '',
    '## Temas de trabalho',
    '',
    ...areas.items.flatMap((item) => [`- ${item.title}: ${item.text}`, '']),
    '## Páginas',
    '',
    `- [Home](${site.url}/): ${site.phrase}`,
    `- [Quando procurar](${site.url}/#quando)`,
    `- [Como funciona a psicoterapia](${site.url}/#psicoterapia)`,
    `- [Áreas de atendimento](${site.url}/#areas)`,
    `- [Relacionamentos](${site.url}/#relacionamentos)`,
    `- [Sobre](${site.url}/#sobre)`,
    `- [Atendimento online](${site.url}/#atendimento)`,
    `- [Perguntas frequentes](${site.url}/#faq)`,
    `- [Contato](${site.url}/#contato)`,
    `- [Política de Privacidade](${site.url}/politica-de-privacidade): rascunho LGPD atualizado em ${site.privacyUpdated}.`,
    '',
    '## Perguntas frequentes',
    '',
    ...faqs.flatMap((item) => [`### ${item.question}`, '', item.answer, '']),
  ];
  return `${blocks.join('\n').trim()}\n`;
}

export function robotsTxt() {
  const bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'PerplexityBot', 'Google-Extended'];
  const lines = ['User-agent: *', 'Allow: /', ''];
  for (const bot of bots) {
    lines.push(`User-agent: ${bot}`, 'Allow: /', '');
  }
  lines.push(`Sitemap: ${site.url}/sitemap-index.xml`, '');
  return lines.join('\n');
}
