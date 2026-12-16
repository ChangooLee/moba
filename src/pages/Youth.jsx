import StudentLog from '../components/ui/StudentLog';
import { useCopy } from '../i18n';
import { PhotoLead, PhotoPair } from '../components/ui/Photography';
import {
  Passage,
  ContactLink,
  RouteNote,
  Photo,
} from '../components/ui/primitives';

export default function Youth() {
  const { youth: y, members, nav } = useCopy();
  return (
    <>
      <PhotoLead
        title={nav.youth}
        intro={members.students.first}
        photo="children"
      >
        <div className="youth-actions">
          <a href="#guardians" className="under">
            {y.safety}
          </a>
          <ContactLink type="students" />
        </div>
      </PhotoLead>
      <Passage id="guardians" title={y.safety}>
        <p>{y.landOnly}</p>
        <p>{y.guardian}</p>
        <p>{y.checks}</p>
      </Passage>
      <Passage title={y.title}>
        <p>{y.intro}</p>
        <div className="youth-example">
          <Photo name="letters" caption />
        </div>
      </Passage>
      <Passage title={y.shore}>
        <p>{y.tasks}</p>
      </Passage>
      <PhotoPair names={['surface', 'studentreef']} reverse />
      <div className="wash">
        <Passage title={y.portfolio}>
          <StudentLog />
        </Passage>
        <Passage title={y.courseTitle}>
          <p>{y.course}</p>
          <p>{y.optional}</p>
          <RouteNote />
        </Passage>
      </div>
      <Passage title={y.school}>
        <p>{y.service}</p>
        <p>{y.volunteer}</p>
        <p>{y.schoolRecord}</p>
        <a
          className="under"
          href="https://star.moe.go.kr/web/contents/m30103.do?id=110256&amp;schM=view"
        >
          {y.link}
        </a>
      </Passage>
    </>
  );
}
