/**
 * Isolates English phrases, code tokens, escape sequences (\n, \t),
 * and operators (//, /*, &&, ||, !=) inside Arabic RTL text.
 */
const TOKEN_REGEX =
  /(\\[nrtab\\'"]|\/\*[\s\S]*?\*\/|\/\/[^\s]*|[A-Za-z][A-Za-z0-9_+#.*&|<>=!/:;()\[\]{}'"%~,\- ]*[A-Za-z0-9_+#)*\]}'";%]|[A-Za-z0-9_+#]+[()\[\]{}]*|&&|\|\||!=|==|>=|<=|>>=|<<=|>>|<<|\+=|-=|\*=|\/=|%=)/g;

export default function BidiText({ text, isEn = false }) {
  if (!text) return null;
  if (isEn) return <>{text}</>;

  const parts = [];
  let lastIndex = 0;
  let match;

  TOKEN_REGEX.lastIndex = 0;
  while ((match = TOKEN_REGEX.exec(text)) !== null) {
    const raw = match[0];
    const token = raw.trim();
    const isCodeSymbol =
      /[A-Za-z\\/*&|!=<>]/.test(token) && !/^\d+$/.test(token);
    if (!isCodeSymbol) continue;

    if (match.index > lastIndex) {
      parts.push({ type: 'ar', value: text.slice(lastIndex, match.index) });
    }

    const lead = raw.length - raw.trimStart().length;
    const trail = raw.length - raw.trimEnd().length;
    if (lead > 0) parts.push({ type: 'ar', value: ' ' });
    parts.push({ type: 'en', value: token });
    if (trail > 0) parts.push({ type: 'ar', value: ' ' });

    lastIndex = match.index + raw.length;
  }

  if (lastIndex < text.length) {
    parts.push({ type: 'ar', value: text.slice(lastIndex) });
  }

  return (
    <>
      {parts.map((part, idx) =>
        part.type === 'en' ? (
          <bdi
            key={idx}
            dir="ltr"
            style={{ unicodeBidi: 'isolate' }}
            className="mx-0.5 inline-block font-mono text-[0.9em] font-semibold text-sky-200"
          >
            {part.value}
          </bdi>
        ) : (
          <span key={idx}>{part.value}</span>
        )
      )}
    </>
  );
}
