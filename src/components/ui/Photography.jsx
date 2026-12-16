import { useRef, useState } from 'react';
import { useCopy } from '../../i18n';
import { Icon, Photo } from './primitives';

export function PhotoLead({ photo, title, intro, children }) {
  return (
    <section className={'photo-lead scene-' + photo}>
      <Photo name={photo} eager priority wide />
      <div className="frame">
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function PhotoPair({ names, reverse = false }) {
  return (
    <div className={'photo-pair' + (reverse ? ' reversed' : '')}>
      {names.map((name, index) => (
        <Photo
          key={name}
          name={name}
          sizes={`(max-width: 700px) 100vw, ${index === Number(reverse) ? '63vw' : '37vw'}`}
        />
      ))}
    </div>
  );
}

const album = ['gear', 'bags', 'shorework', 'letters'];
export function FieldGallery() {
  const { impact, ui, photos } = useCopy();
  const dialog = useRef(null);
  const [selected, select] = useState(null);
  const step = by => select(i => (i + by + album.length) % album.length);
  const name = album[selected];
  return (
    <section className="frame field-gallery">
      <h2>{impact.gallery}</h2>
      <div className="contact-print">
        {album.map((key, i) => (
          <button
            type="button"
            key={key}
            onClick={() => {
              select(i);
              dialog.current.showModal();
            }}
            aria-haspopup="dialog"
            aria-label={impact.expand + ' / ' + photos[key]}
          >
            <Photo
              name={key}
              sizes={
                i < 2
                  ? '(max-width:700px) 48vw, 28vw'
                  : '(max-width:700px) 92vw, 42vw'
              }
            />
            <Icon name="expand" />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        onClose={() => select(null)}
        aria-label={impact.gallery}
        onClick={e => {
          if (e.target === e.currentTarget) dialog.current.close();
        }}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft') step(-1);
          if (e.key === 'ArrowRight') step(1);
        }}
      >
        <div className="viewer-tools">
          <span>
            {selected + 1} / {album.length}
          </span>
          <button
            type="button"
            aria-label={impact.close}
            onClick={() => dialog.current.close()}
          >
            <Icon name="close" />
          </button>
        </div>
        {name && <Photo name={name} wide eager />}
        <div className="viewer-tools">
          <button
            type="button"
            aria-label={ui.previous}
            onClick={() => step(-1)}
          >
            <Icon name="prev" />
          </button>
          <div aria-live="polite">{photos[name]}</div>
          <button type="button" aria-label={ui.next} onClick={() => step(1)}>
            <Icon name="next" />
          </button>
        </div>
      </dialog>
    </section>
  );
}
