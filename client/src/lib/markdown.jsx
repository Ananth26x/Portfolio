function isSafeHref(url) {
  try {
    const parsed = new URL(url, 'https://github.com');
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' || parsed.protocol === 'mailto:';
  } catch {
    return false;
  }
}

function renderInline(text, keyPrefix) {
  const tokens = [];
  const pattern = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match;
  let index = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `${keyPrefix}-${index++}`;

    if (token.startsWith('`') && token.endsWith('`')) {
      tokens.push(
        <code
          key={key}
          className="font-mono-code text-xs px-1.5 py-0.5 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--accent-terracotta)]"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      tokens.push(
        <strong key={key} className="font-semibold text-[var(--text-primary)]">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch && isSafeHref(linkMatch[2])) {
        tokens.push(
          <a
            key={key}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[var(--accent-cerulean)] underline-offset-4 text-[var(--accent-cerulean)] hover:text-[var(--accent-terracotta)] transition-colors duration-300 ease-smooth"
          >
            {linkMatch[1]}
          </a>,
        );
      } else {
        tokens.push(token);
      }
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }

  return tokens;
}

export function renderMarkdownBlocks(markdown) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const elements = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim() === '') {
      i++;
      continue;
    }

    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      elements.push(
        <div
          key={`code-${i}`}
          className="my-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] overflow-x-auto"
        >
          {lang ? (
            <div className="px-3 py-1.5 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] caption-5 uppercase text-[var(--text-muted)]">
              {lang}
            </div>
          ) : null}
          <pre className="p-3 font-mono-code text-xs leading-5 text-[var(--text-primary)] overflow-x-auto">
            <code>{codeLines.join('\n')}</code>
          </pre>
        </div>,
      );
      continue;
    }

    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = renderInline(headingMatch[2], `h-${i}`);
      if (level === 1) {
        elements.push(
          <h3 key={`h1-${i}`} className="heading-5 font-display text-[var(--text-primary)] mt-6 mb-3">
            {content}
          </h3>,
        );
      } else if (level === 2) {
        elements.push(
          <h4 key={`h2-${i}`} className="title-2 font-semibold text-[var(--text-primary)] mt-6 mb-2">
            {content}
          </h4>,
        );
      } else {
        elements.push(
          <h5 key={`h3-${i}`} className="title-4 font-semibold text-[var(--text-primary)] mt-4 mb-2">
            {content}
          </h5>,
        );
      }
      i++;
      continue;
    }

    if (/^(-{3,}|\*{3,})$/.test(line.trim())) {
      elements.push(<hr key={`hr-${i}`} className="my-6 border-0 border-t border-[var(--border-hairline)]" />);
      i++;
      continue;
    }

    if (line.trim().startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      elements.push(
        <blockquote
          key={`bq-${i}`}
          className="my-4 p-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--accent-ochre-soft)] body-6 text-[var(--text-primary)]"
        >
          {renderInline(quoteLines.join(' '), `bq-${i}`)}
        </blockquote>,
      );
      continue;
    }

    if (/^[-*+]\s+/.test(line.trim())) {
      const items = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*+]\s+/, ''));
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} className="my-3 space-y-2 pl-2">
          {items.map((item, idx) => (
            <li key={`li-${i}-${idx}`} className="body-6 text-[var(--text-secondary)] flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 rounded-full shrink-0 bg-[var(--accent-terracotta)]" aria-hidden="true" />
              <span>{renderInline(item, `ul-${i}-${idx}`)}</span>
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+\.\s+/.test(line.trim())) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      elements.push(
        <ol key={`ol-${i}`} className="my-3 space-y-2 pl-2">
          {items.map((item, idx) => (
            <li key={`oli-${i}-${idx}`} className="body-6 text-[var(--text-secondary)] flex items-start gap-2">
              <span className="caption-3 text-[var(--accent-cerulean)] shrink-0">{String(idx + 1).padStart(2, '0')}.</span>
              <span>{renderInline(item, `ol-${i}-${idx}`)}</span>
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    const paragraphLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('```') &&
      !/^(#{1,4})\s+/.test(lines[i]) &&
      !/^[-*+]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith('>')
    ) {
      paragraphLines.push(lines[i].trim());
      i++;
    }

    elements.push(
      <p key={`p-${i}`} className="my-3 body-6 text-[var(--text-secondary)] leading-6">
        {renderInline(paragraphLines.join(' '), `p-${i}`)}
      </p>,
    );
  }

  return elements;
}
