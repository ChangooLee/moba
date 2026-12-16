import SurveyBasis from '../components/ui/SurveyBasis';
import { PhotoPair } from '../components/ui/Photography';
import { Link } from 'react-router-dom';
import { useCopy } from '../i18n';
import { Lead, Passage, Photo } from '../components/ui/primitives';

export default function Activity() {
  const { activity: a, ui } = useCopy();
  return (
    <>
      <Lead title={a.title} intro={a.intro} photo="coast" />
      <SurveyBasis />
      <div className="edge">
        <Photo name="seabed" wide />
      </div>
      <Passage title={a.dive}>
        <p>{a.diveText}</p>
      </Passage>
      <PhotoPair names={['collection', 'sponges']} reverse />
      <div className="wash">
        <Passage title={ui.submit}>
          <p>{a.routing}</p>
          <p>{a.labels}</p>
          <p>{a.caveat}</p>
          <p>{a.quality}</p>
        </Passage>
        <Passage title={a.records}>
          <p>{a.review}</p>
          <Link className="under" to="/esg">
            {ui.report}
          </Link>
        </Passage>
      </div>
    </>
  );
}
