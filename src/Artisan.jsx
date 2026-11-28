import { useEffect, useRef, useState } from 'react';

const SEED = [
  ['Hari pertama dengan artisan', 'serve berjalan, lampu menyala.'],
  ['Form yang menolak menyimpan', 'ternyata lupa @csrf.'],
  ['Pagar bernama fillable', 'tidak semua kolom boleh diisi massal.'],
];

const MISSING =
  "SQLSTATE[42S02]: Base table or view not found: 1146 Table 'blog.catatan' doesn't exist";
const MASS =
  'MassAssignmentException: Add [judul] to fillable property to allow mass assignment on [App\\Models\\Catatan].';

const pad = (n) => String(n).padStart(2, '0');
const stamp = () => {
  const d = new Date();
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
};

const initial = () => ({
  migrated: false,
  rows: [],
  nextId: 1,
  log: [{ k: 'dim', t: 'Simulasi siap. Tabel catatan belum dibuat.' }],
});

const COMMANDS = [
  { cmd: 'migrate' },
  { cmd: 'db:seed' },
  { cmd: 'migrate:rollback' },
  { cmd: 'migrate:fresh', danger: true },
];

export default function Artisan() {
  const [s, setS] = useState(initial);
  const [fillable, setFillable] = useState(false);
  const [judul, setJudul] = useState('');
  const [isi, setIsi] = useState('');
  const term = useRef(null);

  useEffect(() => {
    const el = term.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [s.log]);

  const run = (cmd) => {
    const lines = [{ k: 'cmd', t: '$ php artisan ' + cmd }];
    let next = { ...s };

    if (cmd === 'migrate') {
      if (s.migrated) {
        lines.push({ k: 'dim', t: 'INFO  Nothing to migrate.' });
      } else {
        next = { ...s, migrated: true };
        lines.push(
          { k: 'dim', t: 'INFO  Running migrations.' },
          { k: 'ok', t: 'create_catatan_table ........ DONE' }
        );
      }
    }

    if (cmd === 'db:seed') {
      if (!s.migrated) {
        lines.push({ k: 'err', t: MISSING });
      } else {
        let id = s.nextId;
        const rows = SEED.map(([j, i]) => ({ id: id++, judul: j, isi: i, at: stamp() }));
        next = { ...s, rows: [...s.rows, ...rows], nextId: id };
        lines.push(
          { k: 'dim', t: 'INFO  Seeding database.' },
          { k: 'ok', t: `DatabaseSeeder ........ ${SEED.length} baris ditambahkan` }
        );
      }
    }

    if (cmd === 'migrate:rollback') {
      if (!s.migrated) {
        lines.push({ k: 'dim', t: 'INFO  Nothing to rollback.' });
      } else {
        next = { ...s, migrated: false, rows: [], nextId: 1 };
        lines.push(
          { k: 'dim', t: 'INFO  Rolling back migration.' },
          { k: 'ok', t: 'create_catatan_table ........ DONE' }
        );
      }
    }

    if (cmd === 'migrate:fresh') {
      next = { ...s, migrated: true, rows: [], nextId: 1 };
      lines.push(
        { k: 'dim', t: 'Dropping all tables ........ DONE' },
        { k: 'dim', t: 'INFO  Running migrations.' },
        { k: 'ok', t: 'create_catatan_table ........ DONE' }
      );
      if (s.rows.length > 0) {
        lines.push({
          k: 'err',
          t: `${s.rows.length} baris data ikut terhapus. Tidak ada tombol undo.`,
        });
      }
    }

    setS({ ...next, log: [...s.log, ...lines] });
  };

  const submit = (e) => {
    e.preventDefault();
    const lines = [{ k: 'cmd', t: '> Catatan::create($data);' }];
    let next = { ...s };

    if (!s.migrated) {
      lines.push({ k: 'err', t: MISSING });
    } else if (!fillable) {
      lines.push({ k: 'err', t: MASS });
    } else if (!judul.trim() || !isi.trim()) {
      lines.push({ k: 'err', t: 'ValidationException: judul dan isi wajib diisi.' });
    } else {
      next = {
        ...s,
        rows: [...s.rows, { id: s.nextId, judul: judul.trim(), isi: isi.trim(), at: stamp() }],
        nextId: s.nextId + 1,
      };
      lines.push({ k: 'ok', t: `Catatan #${s.nextId} tersimpan.` });
      setJudul('');
      setIsi('');
    }

    setS({ ...next, log: [...s.log, ...lines] });
  };

  const reset = () => {
    setS(initial());
    setFillable(false);
    setJudul('');
    setIsi('');
  };

  return (
    <section className="bench" aria-label="Simulasi artisan">
      <header className="bench-head">
        <h3>Meja Artisan</h3>
        <button type="button" className="linkish" onClick={reset}>
          mulai dari awal
        </button>
      </header>

      <div className="bench-cmds" role="group" aria-label="Perintah artisan">
        {COMMANDS.map((c) => (
          <button
            key={c.cmd}
            type="button"
            className={'cmd-btn' + (c.danger ? ' danger' : '')}
            onClick={() => run(c.cmd)}
          >
            {c.cmd}
          </button>
        ))}
      </div>

      <div className="term" ref={term} role="log" aria-live="polite">
        {s.log.map((l, i) => (
          <div key={i} className={'ln ln-' + l.k}>
            {l.t}
          </div>
        ))}
      </div>

      <form className="bench-form" onSubmit={submit}>
        <div className="fillable-row">
          <code>
            protected $fillable = {fillable ? "['judul', 'isi']" : '[]'};
          </code>
          <button type="button" className="linkish" onClick={() => setFillable((f) => !f)}>
            {fillable ? 'kosongkan' : 'isi $fillable'}
          </button>
        </div>
        <label>
          <span>judul</span>
          <input value={judul} onChange={(e) => setJudul(e.target.value)} maxLength={80} />
        </label>
        <label>
          <span>isi</span>
          <input value={isi} onChange={(e) => setIsi(e.target.value)} />
        </label>
        <button type="submit" className="solid">
          Catatan::create()
        </button>
      </form>

      <div className="table-wrap">
        <p className="table-cap">
          tabel <code>catatan</code>
          {s.migrated ? ` · ${s.rows.length} baris` : ' · belum ada'}
        </p>
        {s.migrated ? (
          <table>
            <thead>
              <tr>
                <th>id</th>
                <th>judul</th>
                <th>isi</th>
                <th>created_at</th>
              </tr>
            </thead>
            <tbody>
              {s.rows.length === 0 ? (
                <tr>
                  <td colSpan="4" className="empty">
                    kosong
                  </td>
                </tr>
              ) : (
                s.rows.map((r) => (
                  <tr key={r.id}>
                    <td>{r.id}</td>
                    <td>{r.judul}</td>
                    <td>{r.isi}</td>
                    <td>{r.at}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        ) : (
          <p className="empty-note">
            Jalankan <code>migrate</code> untuk membuat tabelnya.
          </p>
        )}
      </div>
    </section>
  );
}
