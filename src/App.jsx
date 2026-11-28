import { useEffect, useState } from 'react';
import { chapters, deck, judul, profile } from './content.js';
import Inline from './Inline.jsx';
import Code from './Code.jsx';
import Rail from './Rail.jsx';
import Artisan from './Artisan.jsx';
import Guestbook from './Guestbook.jsx';

function Block({ b }) {
  switch (b.t) {
    case 'p':
      return (
        <p className={b.lede ? 'lede' : undefined}>
          <Inline text={b.text} />
        </p>
      );
    case 'code':
      return <Code file={b.file} code={b.code} />;
    case 'demo':
      return <Artisan />;
    case 'guestbook':
      return <Guestbook />;
    case 'quote':
      return (
        <blockquote className="pull">
          <Inline text={b.text} />
        </blockquote>
      );
    case 'errata':
      return (
        <div className="errata">
          {b.items.map((it) => (
            <article key={it.title} className="erratum">
              <div className="e-code" aria-hidden="true">
                {it.code}
              </div>
              <div>
                <h3>{it.title}</h3>
                <p>
                  <Inline text={it.text} />
                </p>
              </div>
            </article>
          ))}
        </div>
      );
    case 'lessons':
      return (
        <ol className="lessons">
          {b.items.map((it) => (
            <li key={it.h}>
              <strong>{it.h}</strong> <Inline text={it.text} />
            </li>
          ))}
        </ol>
      );
    default:
      return null;
  }
}

export default function App() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let idx = 0;
      chapters.forEach((c, i) => {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top <= line) idx = i;
      });
      setActive(idx);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <div className="strip">
        <span>Catatan Artisan</span>
        <span>Edisi Sabtu, {profile.terbit}</span>
      </div>

      <header className="hero">
        <h1>
          {judul.sebelum} <span className="cmd">{judul.cmd}</span> {judul.sesudah}
        </h1>
        <p className="deck">{deck}</p>
        <dl className="meta">
          <div>
            <dt>Penulis</dt>
            <dd>{profile.nama}</dd>
          </div>
          <div>
            <dt>Kampus</dt>
            <dd>
              {profile.prodi}, {profile.kampus}, semester {profile.semester}
            </dd>
          </div>
          <div>
            <dt>Tugas</dt>
            <dd>{profile.mataKuliah}</dd>
          </div>
          <div>
            <dt>Baca</dt>
            <dd>{profile.waktuBaca}</dd>
          </div>
        </dl>
      </header>

      <div className="shell">
        <Rail chapters={chapters} active={active} />
        <main>
          {chapters.map((c, i) => (
            <section key={c.id} id={c.id} className="chapter">
              <p className="chapter-label">
                Bab {String(i + 1).padStart(2, '0')} · {c.label}
              </p>
              <h2>{c.title}</h2>
              {c.blocks.map((b, j) => (
                <Block key={j} b={b} />
              ))}
            </section>
          ))}
        </main>
      </div>

      <footer className="foot">
        <span>
          {profile.nama} · Tugas mata kuliah {profile.mataKuliah}
        </span>
        <span>Dibuat dengan React + Vite</span>
      </footer>
    </>
  );
}
