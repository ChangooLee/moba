import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCopy } from '../i18n';
import {
  Lead,
  Photo,
  Passage,
  ContactLink,
  memberTypes,
  FieldNotes,
} from '../components/ui/primitives';
import { PhotoLead, PhotoPair } from '../components/ui/Photography';
import StudentLog from '../components/ui/StudentLog';
import BusinessPlan from './JoinBusiness';

function Company({ item }) {
  const { ui } = useCopy();
  return (
    <>
      <BusinessPlan />
      <Passage title={item.record}>
        <p>{item.teams}</p>
        <p>{item.benefit}</p>
        <Link className="under" to="/esg">
          {ui.report}
        </Link>
      </Passage>
      <PhotoPair names={['camera', 'notes']} />
      <Passage title={ui.first}>
        <p>{item.first}</p>
        <ContactLink type="business" />
      </Passage>
    </>
  );
}
function Center({ item }) {
  const { ui } = useCopy();
  return (
    <>
      <section className="frame site-visit">
        <div>
          <h2>{item.ready}</h2>
          <p>{item.first}</p>
          <FieldNotes rows={item.list} />
          <ContactLink type="centers" />
        </div>
        <div className="field-prints">
          <Photo name="sorting" caption />
          <Photo name="boat" caption />
        </div>
      </section>
      <div className="wash">
        <Passage title={ui.benefit}>
          <p>{item.benefit}</p>
          <Link className="under" to="/activity">
            {ui.method}
          </Link>
        </Passage>
      </div>
    </>
  );
}
function Instructor({ item }) {
  const { ui, education } = useCopy();
  return (
    <>
      <div className="wash lesson">
        <Passage title={item.lesson}>
          <p>{item.demo}</p>
          <FieldNotes rows={item.codes} />
          <p>{item.benefit}</p>
          <Link className="under" to="/education">
            {ui.training}
          </Link>
        </Passage>
      </div>
      <PhotoPair names={['coach', 'guidance']} reverse />
      <Passage title={education.path[1]}>
        <p>{education.prereq}</p>
        <p>{education.status}</p>
        <p>{item.first}</p>
        <ContactLink type="instructors">{education.instructorCTA}</ContactLink>
      </Passage>
    </>
  );
}
function Diver({ item }) {
  const { ui } = useCopy();
  return (
    <>
      <section className="frame dive-journal">
        <div>
          <h2>{item.log}</h2>
          <p>{item.benefit}</p>
          <Link className="under" to="/activity">
            {ui.method}
          </Link>
        </div>
        <ol>
          {item.entries.map(([label, entry], i) => (
            <li key={label}>
              <h3>{label}</h3>
              <p>{entry}</p>
              {i === 0 && <p>{item.first}</p>}
              {i === 1 && <Photo name="orange" caption />}
              {i === 2 && <Photo name="net" caption />}
            </li>
          ))}
        </ol>
        <ContactLink type="divers" />
      </section>
    </>
  );
}
function Student({ item }) {
  const { ui, youth } = useCopy();
  return (
    <>
      <section className="frame site-visit guardian-note">
        <div>
          <h2>{youth.safety}</h2>
          <p>{item.first}</p>
          <p>{youth.landOnly}</p>
          <p>{youth.guardian}</p>
          <Link className="under" to="/youth#guardians">
            {ui.students}
          </Link>
        </div>
        <Photo name="pool" caption />
      </section>
      <div className="wash">
        <section className="frame notebook">
          <div>
            <h2>{youth.portfolio}</h2>
            <Photo name="letters" caption />
          </div>
          <div>
            <StudentLog />
            <ContactLink type="students" />
          </div>
        </section>
      </div>
    </>
  );
}
const profiles = {
  business: ['company', Company],
  centers: ['training', Center],
  instructors: ['signals', Instructor],
  divers: ['freedive', Diver],
  students: ['gear', Student],
};
export default function MemberProfile({ type }) {
  const { nav, members } = useCopy();
  const item = members[type];
  const [photo, Profile] = profiles[type];
  const navigation = useRef(null);
  useLayoutEffect(() => {
    const nav = navigation.current;
    const current = nav.querySelector('[aria-current="page"]');
    function showSelection() {
      if (!current || nav.scrollWidth <= nav.clientWidth) return;
      const offset =
        current.getBoundingClientRect().left - nav.getBoundingClientRect().left;
      nav.scrollLeft += offset - (nav.clientWidth - current.offsetWidth) / 2;
    }
    showSelection();
    const observer = new ResizeObserver(showSelection);
    observer.observe(nav);
    document.fonts.addEventListener('loadingdone', showSelection);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener('loadingdone', showSelection);
    };
  }, [type, members]);
  return (
    <>
      <nav ref={navigation} className="frame subnav" aria-label={nav.members}>
        <Link to="/members">{nav.members}</Link>
        {memberTypes.map(k => (
          <Link
            key={k}
            aria-current={type === k ? 'page' : undefined}
            to={'/members/' + k}
          >
            {members[k].name}
          </Link>
        ))}
      </nav>
      {['divers', 'instructors'].includes(type) ? (
        <PhotoLead title={item.title} intro={item.role} photo={photo} />
      ) : (
        <div className="member-opening">
          <Lead title={item.title} intro={item.role} photo={photo} />
        </div>
      )}
      <Profile item={item} />
    </>
  );
}
