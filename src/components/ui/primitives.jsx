import { Link } from 'react-router-dom';
import { useCopy } from '../../i18n';

import { memberTypes } from '../../metadata';
export { memberTypes };
const images = import.meta.glob('../../assets/**/*.webp', {
  eager: true,
  import: 'default',
});
export function source(name) {
  return images['../../assets/' + name + '.webp'];
}
const photoWidths = {
  gear: 1640,
  bags: 1640,
  letters: 1179,
  shorework: 1920,
  team: 1080,
  coast: 1080,
  descent: 1920,
  seabed: 1920,
  surface: 1920,
  light: 1920,
  classroom: 1920,
  children: 1920,
  arch: 1920,
  shoal: 1920,
  notes: 1333,
  studentreef: 1920,
  silver: 1920,
  coral: 1920,
  openwater: 1920,
  seateam: 1920,
};
const symbols = {
  close: <path d="m5 5 14 14M5 19 19 5" />,
  expand: <path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6" />,
  play: <path fill="currentColor" stroke="none" d="M6 3v18l15-9Z" />,
  pause: <path strokeWidth="4" d="M7.5 4v16M16.5 4v16" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <ellipse cx="12" cy="12" rx="4.2" ry="10" />
      <path d="M2 12h20" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="2.9" />
    </>
  ),
  book: (
    <path d="M2 4.2q5-1.8 10 .8 5-2.6 10-.8v15q-5-1.8-10 .8-5-2.6-10-.8ZM12 5v15" />
  ),
  up: <path d="M4 11l8-8 8 8M12 3v18" />,
  prev: <path d="M15 4.5 7.5 12 15 19.5" />,
  next: <path d="m9 4.5 7.5 7.5L9 19.5" />,
};
export function Icon({ name }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    >
      {symbols[name]}
    </svg>
  );
}
export function Mark() {
  return (
    <span className="mark">
      <img src="/images/logo-512-transparent.png" alt="MOBA" />
    </span>
  );
}
export function Photo({
  name,
  caption = false,
  eager = false,
  wide = false,
  priority = false,
  sizes,
}) {
  const copy = useCopy();
  const alt = copy.photos[name];
  const image = (
    <img
      className={'shot shot-' + name}
      src={source(name)}
      srcSet={
        source('small/' + name) +
        ' 768w, ' +
        source(name) +
        ' ' +
        (photoWidths[name] || 1440) +
        'w'
      }
      sizes={
        sizes ||
        (wide
          ? '100vw'
          : '(max-width: 700px) 100vw, (max-width: 1440px) 46vw, 630px')
      }
      alt={alt}
      fetchpriority={priority ? 'high' : 'auto'}
      loading={eager ? 'eager' : 'lazy'}
    />
  );
  return caption ? (
    <figure>
      {image}
      <figcaption>{alt}</figcaption>
    </figure>
  ) : (
    image
  );
}
export function Lead({ title, intro, photo, children }) {
  return (
    <section className={'frame lead' + (photo ? ' illustrated' : '')}>
      <div>
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
        {children}
      </div>
      {photo && <Photo name={photo} eager />}
    </section>
  );
}
export function Passage({ id, title, children }) {
  return (
    <section id={id} className="passage frame">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}
export function FieldNotes({ rows }) {
  return (
    <dl className="field-notes">
      {rows.map(([term, value]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
export function RouteNote() {
  const { ui, activity } = useCopy();
  return (
    <details className="routing">
      <summary>{ui.submit}</summary>
      <p>{activity.routing}</p>
      <p>{activity.labels}</p>
      <p>{activity.caveat}</p>
      <p>{activity.quality}</p>
    </details>
  );
}
export function MemberList() {
  const { members } = useCopy();
  return (
    <dl className="member-list">
      {memberTypes.map(k => (
        <div key={k}>
          <dt>
            <Link to={'/members/' + k}>{members[k].name}</Link>
          </dt>
          <dd>{members[k].role}</dd>
        </div>
      ))}
    </dl>
  );
}
export function EducationPath({ detail = false }) {
  const { education } = useCopy();
  return (
    <div className="course">
      <h2>{detail ? education.progression : education.title}</h2>
      {!detail && <p>{education.intro}</p>}
      <dl className="path">
        {education.path.map((name, i) => (
          <div key={name}>
            <dt>{education.stages[i]}</dt>
            <dd>{name}</dd>
          </div>
        ))}
      </dl>
      <p className="fine">{education.trainer}</p>
    </div>
  );
}
export function ContactLink({ type, children }) {
  const { ui } = useCopy();
  return (
    <Link className="cta" to={type ? '/contact?member=' + type : '/contact'}>
      {children || ui.inquire}
    </Link>
  );
}
export function Press() {
  const { ui, event } = useCopy();
  return (
    <a className="under" href={event.press}>
      {ui.press}
    </a>
  );
}
