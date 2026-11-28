const TOKEN =
  /(\/\/.*$)|('[^']*'|"[^"]*")|(\$\w+)|\b(public|function|return|use|class|extends|protected|new|static|void)\b|(::|->|=>)/gm;

function highlight(code) {
  const out = [];
  let last = 0;
  let key = 0;
  for (const m of code.matchAll(TOKEN)) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const cls = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'v' : m[4] ? 'k' : 'o';
    out.push(
      <span key={key++} className={'tk-' + cls}>
        {m[0]}
      </span>
    );
    last = m.index + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

export default function Code({ file, code }) {
  return (
    <figure className="slip">
      <figcaption className="slip-head">
        <span>{file}</span>
        <span aria-hidden="true">php</span>
      </figcaption>
      <pre>
        <code>{highlight(code)}</code>
      </pre>
    </figure>
  );
}
