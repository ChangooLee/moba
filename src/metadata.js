export const memberTypes = [
  'business',
  'centers',
  'instructors',
  'divers',
  'students',
];
export const locales = { ko: 'ko_KR', en: 'en_US', ja: 'ja_JP', zh: 'zh_CN' };
const origin = 'https://moba-project.org';
export const previewImage =
  origin + '/images/20250920_pohang/shorework.jpg';

export function pageDirectory(copy) {
  const {
    home,
    about,
    activity,
    members,
    education,
    youth,
    esg,
    impact,
    news,
    contact,
    privacy,
  } = copy;
  return {
    '/': [home.title, home.mission],
    '/about': [about.title, about.intro],
    '/activity': [activity.title, activity.intro],
    '/members': [members.title, members.intro],
    ...Object.fromEntries(
      memberTypes.map(type => [
        '/members/' + type,
        [members[type].name, members[type].role],
      ])
    ),
    '/education': [education.title, education.intro],
    '/youth': ['MOBA Youth | ' + youth.story.title, youth.story.intro],
    '/esg': [esg.title, esg.intro],
    '/impact': [impact.title, home.credit],
    '/news': [news.title, news.body],
    '/contact': [contact.title, contact.intro],
    '/privacy-policy': [privacy.title, privacy.intro],
  };
}

export function sharePath(route, language) {
  const slug = route === '/' ? 'home' : route.slice(1).replaceAll('/', '-');
  return '/share/' + language + '/' + slug + '.html';
}

export function metadata(copy, pathname) {
  const pages = pageDirectory(copy);
  const current = pathname.replace(/\/$/, '');
  const route = Object.hasOwn(pages, current) ? current : '/';
  const { language, photos } = copy;
  const [heading, description] = pages[route];
  const title =
    heading.replaceAll('\n', ['ko', 'en'].includes(language) ? ' ' : '') +
    ' | MOBA';
  const href = route + '?lang=' + language;
  const share = origin + sharePath(route, language);
  const tags = {
    description,
    'og:locale': locales[language],
    'og:title': title,
    'og:description': description,
    'og:image': previewImage,
    'og:image:alt': photos.shorework,
    'og:url': share,
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': previewImage,
    'twitter:image:alt': photos.shorework,
    'twitter:url': share,
  };
  return { title, description, href, canonical: origin + href, tags };
}
