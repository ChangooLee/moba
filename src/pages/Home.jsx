import { PhotoPair } from '../components/ui/Photography';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCopy } from '../i18n';
import {
  Photo,
  Icon,
  MemberList,
  EducationPath,
  RouteNote,
  Press,
} from '../components/ui/primitives';
import mask from '../assets/mask.svg';

const gallery = ['shorework', 'gear', 'bags'];
function Cover() {
  const { home, ui, language, nav } = useCopy();
  const [index, setIndex] = useState(0);
  const turn = by => setIndex(i => (i + by + gallery.length) % gallery.length);
  const name = gallery[index];
  return (
    <section className="opening">
      <div className="plate">
        <Photo name={name} eager wide priority />
      </div>
      <div className="opening-copy frame">
        <h1>
          {home.title.split('\n').map((line, i) => (
            <span key={line}>
              {i > 0 && ['ko', 'en'].includes(language) ? ' ' : ''}
              {line}
            </span>
          ))}
        </h1>
        <p>{home.launch}</p>
        <div className="opening-actions">
          <Link to="/contact" className="cta">
            {nav.contact}
          </Link>
          <a href="#field" className="under">
            {home.read}
          </a>
        </div>
      </div>
      <div className="credits frame">
        <a className="place" href="#field">
          <Icon name="pin" />
          {home.place}
          <span />
          <time dateTime="2025-09-20">
            {new Intl.DateTimeFormat(language, {
              dateStyle: 'medium',
              timeZone: 'UTC',
            }).format(new Date('2025-09-20'))}
          </time>
        </a>
        <div className="viewer">
          <button
            type="button"
            aria-label={ui.previous}
            onClick={() => turn(-1)}
          >
            <Icon name="prev" />
          </button>
          <span id="counter" aria-live="polite">
            <b>{index + 1}</b>
            <span />
            {gallery.length}
          </span>
          <button type="button" aria-label={ui.next} onClick={() => turn(1)}>
            <Icon name="next" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { home, ui, photos: labels, esg, nav, youth } = useCopy();
  return (
    <>
      <Cover />
      <section className="field frame" id="field">
        <div className="note">
          <h2>{home.field}</h2>
          <p>{home.story}</p>
          <p>{home.credit}</p>
          <Press />
        </div>
        <figure>
          <div className="detail">
            <Photo name="gear" />
          </div>
          <figcaption>{labels.gear}</figcaption>
        </figure>
      </section>
      <section className="mission">
        <Photo name="descent" wide />
        <div className="frame">
          <p>{home.mission}</p>
          <Link to="/about" className="under">
            {nav.about}
          </Link>
        </div>
      </section>
      <section className="quarterly">
        <div className="frame split">
          <div className="report-copy">
            <h2>{home.quarterly}</h2>
            <p>{home.summary}</p>
            <Link to="/esg" className="under">
              <Icon name="book" />
              {ui.report}
            </Link>
          </div>
          <div className="seasons">
            <dl>
              {esg.labels.map((label, i) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{esg.titles[i]}</dd>
                </div>
              ))}
            </dl>
            <RouteNote />
          </div>
        </div>
      </section>
      <section className="frame people split">
        <Photo name="bags" caption />
        <div>
          <h2>{home.people}</h2>
          <MemberList />
          <p className="training-note">{home.training}</p>
          <Link className="under" to="/members">
            {ui.all}
          </Link>
        </div>
      </section>
      <div className="closing-photos">
        <PhotoPair names={['seateam', 'sunset']} />
      </div>
      <section className="education">
        <div className="frame split">
          <div>
            <EducationPath />
            <Link className="under" to="/education">
              {ui.training}
            </Link>
          </div>
          <div className="youth-column">
            <img src={mask} alt="" className="mask" />
            <h2>{nav.youth}</h2>
            <p>{youth.teaser}</p>
            <Link className="under" to="/youth#guardians">
              {youth.safety}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
