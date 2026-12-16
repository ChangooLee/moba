// Run from the repository root after changing public copy: node src/generate-share.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { locales, metadata, pageDirectory, sharePath } from './metadata.js';

const escape = value =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
function metaBlock({ title, canonical, tags }) {
  const tagsHtml = Object.entries(tags)
    .map(([key, value]) => {
      const attribute = key.startsWith('og:') ? 'property' : 'name';
      return `    <meta ${attribute}="${key}" content="${escape(value)}" />`;
    })
    .join('\n');
  return `    <title>${escape(title)}</title>
    <link rel="canonical" href="${escape(canonical)}" />
    <meta name="author" content="MOBA" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="MOBA" />
    <meta name="twitter:card" content="summary_large_image" />
${tagsHtml}`;
}
for (const language of Object.keys(locales)) {
  const copy = {
    language,
    ...JSON.parse(
      readFileSync('src/locales/' + language + '/pages.json', 'utf8')
    ),
  };
  const directory = pageDirectory(copy);
  const links = Object.entries(directory)
    .map(
      ([path, [title]]) =>
        `<li><a href="${sharePath(path, language)}">${escape(title)}</a></li>`
    )
    .join('\n');
  for (const route of Object.keys(directory)) {
    const data = metadata(copy, route);
    const file = join('public', sharePath(route, language));
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(
      file,
      `<!doctype html>
<html lang="${language}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
${metaBlock(data)}
  </head>
  <body>
    <main>
      <h1><a href="${escape(data.href)}">${escape(data.title)}</a></h1>
      <p>${escape(data.description)}</p>
    </main>
    <script>location.replace(document.querySelector('main a').getAttribute('href') + location.hash)</script>
    <nav><ul>${links}</ul></nav>
  </body>
</html>
`
    );
    if (language === 'ko' && route === '/') {
      const index = readFileSync('index.html', 'utf8');
      const start = '    <!-- Static metadata -->';
      const end = '    <!-- End static metadata -->';
      if (!index.includes(start) || !index.includes(end))
        throw Error('Missing index metadata markers');
      writeFileSync(
        'index.html',
        index.slice(0, index.indexOf(start)) +
          start +
          '\n' +
          metaBlock(data) +
          '\n' +
          index.slice(index.indexOf(end))
      );
    }
  }
}
