import { Link } from 'react-router-dom';
import { useCopy } from '../../i18n';
import { Mark, Icon } from '../ui/primitives';

export default function Footer() {
  const { nav, ui } = useCopy();
  return (
    <footer>
      <div className="bottom frame">
        <Link to="/" aria-label={nav.home}>
          <Mark />
        </Link>
        <span className="brand">Make Ocean Blue Again</span>
        <nav>
          {['about', 'impact', 'news', 'contact', 'privacy'].map(k => (
            <Link to={k === 'privacy' ? '/privacy-policy' : '/' + k} key={k}>
              {nav[k]}
            </Link>
          ))}
        </nav>
        <a href="#top" className="back">
          <Icon name="up" />
          {ui.top}
        </a>
      </div>
    </footer>
  );
}
