/**
 * Isolates English/code segments inside Arabic RTL sentences using <bdi dir="ltr">
 * so punctuation, parentheses, operators, and word order never scramble.
 */
const EN_CHUNK_REGEX =
  /([A-Za-z][A-Za-z0-9_+#.*&|<>=!/:;()\[\]{}'"%~,\- ]*[A-Za-z0-9_+#)*\]}'";%]|[A-Za-z0-9_+#]+[()\[\]{}]*)/g;

export default function BidiText({ text, isEn = false }) {
  if (!text) return null;
  if (isEn) return <>{text}</>;

  const parts = [];
  let lastIndex = 0;
  let match;

  EN_CHUNK_REGEX.lastIndex = 0;
  while ((match = EN_CHUNK_REGEX.exec(text)) !== null) {
    // Ignore pure numbers unless attached to code
    const token = match[0].trim();
    if (!/[A-Za-z]/.test(token)) {
      continue;
    }

    if (match.index > lastIndex) {
      parts.push({ type: 'ar', value: text.slice(lastIndex, match.index) });
    }
    const leadingSpaces = match[0].length - match[0].trimStart().length;
    const trailingSpaces = match[0].length - match[0].trimEnd().length;

    if (leadingSpaces > 0) parts.push({ type: 'ar', value: ' ' });
    parts.push({ type: 'en', value: token });
    if (trailingSpaces > 0) parts.push({ type: 'ar', value: ' ' });

    lastIndex = match.index + match[0].length;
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
            className="mx-0.5 inline-block font-mono text-[0.92em] font-semibold text-sky-200"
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
