import FieldFilm from '../components/ui/FieldFilm';
import { Link } from 'react-router-dom';
import { useCopy } from '../i18n';
import { PhotoLead, PhotoPair } from '../components/ui/Photography';
import { Passage, FieldNotes } from '../components/ui/primitives';

export default function About() {
  const { about, home, ui } = useCopy();
  return (
    <>
      <PhotoLead title={about.title} intro={about.intro} photo="arch">
        <Link className="under" to="/activity">
          {ui.method}
        </Link>
      </PhotoLead>
      <Passage title={about.why}>
        <p>{about.reason}</p>
        <p>{home.training}</p>
      </Passage>
      <FieldFilm illustration />
      <Passage title={about.team}>
        <p>{about.teamText}</p>
        <Link className="under" to="/members">
          {ui.all}
        </Link>
      </Passage>
      <Passage title={about.future}>
        <p>{about.condition}</p>
        <FieldNotes
          rows={about.regions.map((region, i) => [2027 + i, region])}
        />
      </Passage>
      <PhotoPair names={['light', 'bags']} />
    </>
  );
}
