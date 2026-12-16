import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCopy } from '../../i18n';
import LanguageSelector from './LanguageSelector';
import { Mark } from '../ui/primitives';

const primary = ['about', 'activity', 'esg', 'members', 'education', 'youth'];
export default function Header({ overlay }) {
  const { nav, ui } = useCopy();
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const trigger = useRef(null);
  useEffect(() => {
    if (!open) return;
    const dismiss = event => {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current.focus();
      }
      if (!header.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', dismiss);
    };
  }, [open]);
  return (
    <header ref={header} className={'mast frame' + (overlay ? ' overlay' : '')}>
      <Link
        to="/"
        aria-label={'MOBA ' + nav.home}
        onClick={() => setOpen(false)}
      >
        <Mark />
      </Link>
      <nav>
        {primary.map(k => (
          <NavLink key={k} to={'/' + k}>
            {nav[k]}
          </NavLink>
        ))}
      </nav>
      <LanguageSelector />
      <Link className="contact" to="/contact">
        {nav.contact}
      </Link>
      <div
        className="menu"
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setOpen(false);
        }}
      >
        <button
          ref={trigger}
          className="toggle"
          type="button"
          aria-expanded={open}
          aria-controls="navigation"
          aria-label={ui.menu}
          onClick={() => setOpen(!open)}
        ></button>
        <nav id="navigation" hidden={!open}>
          {[...primary, 'impact', 'news', 'contact'].map(k => (
            <NavLink key={k} to={'/' + k} onClick={() => setOpen(false)}>
              {nav[k]}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
