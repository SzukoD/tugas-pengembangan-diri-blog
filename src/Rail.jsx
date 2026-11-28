// Daftar bab dibuat menyerupai keluaran `php artisan migrate:status`
export default function Rail({ chapters, active }) {
  return (
    <nav className="rail" aria-label="Daftar bab">
      <p className="rail-title">$ php artisan migrate:status</p>
      <ol>
        {chapters.map((c, i) => {
          const st = i < active ? 'Ran' : i === active ? 'Reading' : 'Pending';
          return (
            <li key={c.id} className={'st-' + st.toLowerCase()}>
              <a href={'#' + c.id} aria-current={i === active ? 'true' : undefined}>
                <span className="st">{st}</span>
                <span className="fn">{c.file}</span>
              </a>
            </li>
          );
        })}
      </ol>
      <p className="rail-now">
        Bab {active + 1}/{chapters.length} · {chapters[active].label}
      </p>
    </nav>
  );
}
