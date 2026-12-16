import { Link } from 'react-router-dom';
import { useCopy } from '../i18n';
import { PhotoLead, PhotoPair } from '../components/ui/Photography';
import {
  Passage,
  EducationPath,
  ContactLink,
} from '../components/ui/primitives';

export default function Education() {
  const { education: e } = useCopy();
  return (
    <>
      <PhotoLead title={e.title} intro={e.intro} photo="classroom">
        <ContactLink type="divers">{e.studentCTA}</ContactLink>
      </PhotoLead>
      <Passage title={e.training}>
        <p>{e.topics}</p>
        <p>{e.status}</p>
      </Passage>
      <Passage title={e.entry}>
        <p>{e.conditions}</p>
      </Passage>
      <PhotoPair names={['mermaid', 'openwater']} />
      <section className="education">
        <div className="frame split">
          <EducationPath detail />
          <div>
            <h2>{e.teachers}</h2>
            <p>{e.prereq}</p>
            <p>{e.model}</p>
            <Link className="under" to="/contact?member=instructors">
              {e.instructorCTA}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
