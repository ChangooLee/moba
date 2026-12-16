import { useCopy } from '../i18n';
import { PhotoLead } from '../components/ui/Photography';
import { MemberList, Photo, ContactLink } from '../components/ui/primitives';

export default function Members() {
  const { members } = useCopy();
  return (
    <>
      <PhotoLead photo="shoal" title={members.title} intro={members.intro} />
      <section className="frame member-index">
        <div className="member-photos">
          <Photo name="team" />
          <Photo name="meadow" />
        </div>
        <div>
          <MemberList />
          <ContactLink />
        </div>
      </section>
    </>
  );
}
