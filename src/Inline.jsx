// Mengubah `kode` menjadi <code> dan *teks* menjadi <em>
export default function Inline({ text }) {
  const parts = text.split(/(`[^`]+`|\*[^*]+\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith('`') && p.endsWith('`') && p.length > 2) {
      return <code key={i}>{p.slice(1, -1)}</code>;
    }
    if (p.startsWith('*') && p.endsWith('*') && p.length > 2) {
      return <em key={i}>{p.slice(1, -1)}</em>;
    }
    return p;
  });
}
