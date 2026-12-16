import FieldFilm from '../components/ui/FieldFilm';
import { Link } from 'react-router-dom';
import { useCopy } from '../i18n';
import { Lead, Photo, Press } from '../components/ui/primitives';

export default function News() {
  const { news, home, event, ui } = useCopy();
  return (
    <article className="story">
      <Lead title={news.title} intro={event.date} />
      <figure className="frame panorama">
        <Photo name="shorework" eager wide />
      </figure>
      <div className="frame story-copy">
        <h2>{news.headline}</h2>
        <p>{news.body}</p>
        <p>{home.credit}</p>
        <div className="story-links">
          <Link className="under" to="/impact">
            {ui.log}
          </Link>
          <Press />
        </div>
      </div>
      <FieldFilm />
    </article>
  );
}
