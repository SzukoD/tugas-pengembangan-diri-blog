import { useEffect, useState } from 'react';

const KEY = 'catatan-artisan:buku-tamu';

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function Guestbook() {
  const [items, setItems] = useState([]);
  const [nama, setNama] = useState('');
  const [pesan, setPesan] = useState('');

  useEffect(() => {
    setItems(load());
  }, []);

  const submit = (e) => {
    e.preventDefault();
    if (!nama.trim() || !pesan.trim()) return;
    const next = [
      {
        nama: nama.trim(),
        pesan: pesan.trim(),
        tgl: new Date().toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }),
      },
      ...items,
    ];
    setItems(next);
    setNama('');
    setPesan('');
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* penyimpanan diblokir, abaikan */
    }
  };

  return (
    <section className="guest" aria-label="Buku tamu">
      <h3>Buku Tamu</h3>
      <form onSubmit={submit}>
        <label>
          <span>nama</span>
          <input value={nama} onChange={(e) => setNama(e.target.value)} maxLength={40} />
        </label>
        <label>
          <span>catatan</span>
          <textarea rows="3" value={pesan} onChange={(e) => setPesan(e.target.value)} />
        </label>
        <button type="submit" className="solid">
          Tulis catatan
        </button>
        <p className="fine">Catatan hanya tersimpan di browser ini, tidak dikirim ke mana pun.</p>
      </form>

      {items.length > 0 && (
        <ul className="guest-list">
          {items.map((it, i) => (
            <li key={i}>
              <p>{it.pesan}</p>
              <p className="by">
                {it.nama} · {it.tgl}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
