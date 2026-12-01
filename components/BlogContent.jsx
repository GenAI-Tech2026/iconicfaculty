import React from "react";

export function extractHeadings(content) {
  const lines = String(content || "").split(/\r?\n/);
  const headings = [];
  lines.forEach((raw) => {
    const line = raw.trim();
    if (line.startsWith("## ")) {
      const text = line.slice(3).trim();
      if (text) {
        headings.push({
          id: `sec-${headings.length + 1}`,
          text,
        });
      }
    }
  });
  return headings;
}

function renderInlineFormatting(text) {
  const parts = String(text || "").split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} style={{ color: "var(--ink)", fontWeight: 600 }}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function parseTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());
}

export function renderArticleBlocks(content) {
  const lines = String(content || "").split(/\r?\n/);
  const blocks = [];
  let ulItems = [];
  let olItems = [];
  let quoteLines = [];
  let tableRows = [];
  let headingCounter = 0;

  const flushUl = (keyBase) => {
    if (ulItems.length > 0) {
      blocks.push(
        <ul
          key={`ul-${keyBase}`}
          style={{
            margin: "0 0 18px",
            paddingLeft: "22px",
            display: "grid",
            gap: "9px",
            color: "var(--ink-muted)",
            lineHeight: 1.7,
            fontSize: "15.5px",
          }}
        >
          {ulItems.map((item, idx) => (
            <li key={idx}>{renderInlineFormatting(item)}</li>
          ))}
        </ul>
      );
      ulItems = [];
    }
  };

  const flushOl = (keyBase) => {
    if (olItems.length > 0) {
      blocks.push(
        <ol
          key={`ol-${keyBase}`}
          style={{
            margin: "0 0 18px",
            paddingLeft: "22px",
            display: "grid",
            gap: "10px",
            color: "var(--ink-muted)",
            lineHeight: 1.7,
            fontSize: "15.5px",
          }}
        >
          {olItems.map((item, idx) => (
            <li key={idx}>{renderInlineFormatting(item)}</li>
          ))}
        </ol>
      );
      olItems = [];
    }
  };

  const flushQuote = (keyBase) => {
    if (quoteLines.length > 0) {
      blocks.push(
        <blockquote
          key={`qt-${keyBase}`}
          style={{
            margin: "22px 0",
            padding: "16px 20px",
            borderRadius: "12px",
            borderLeft: "4px solid var(--accent)",
            background: "var(--bg-tint)",
            color: "var(--ink)",
            fontSize: "14.5px",
            lineHeight: 1.65,
          }}
        >
          {quoteLines.map((q, idx) => (
            <p key={idx} style={{ margin: idx === quoteLines.length - 1 ? 0 : "0 0 8px" }}>
              {renderInlineFormatting(q)}
            </p>
          ))}
        </blockquote>
      );
      quoteLines = [];
    }
  };

  const flushTable = (keyBase) => {
    if (tableRows.length > 0) {
      const cleaned = tableRows.filter(
        (r) => !r.every((cell) => /^:?-{2,}:?$/.test(cell))
      );
      if (cleaned.length > 0) {
        const [header, ...body] = cleaned;
        blocks.push(
          <div key={`tbl-${keyBase}`} style={{ overflowX: "auto", margin: "22px 0" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                border: "1px solid var(--line-solid)",
                borderRadius: "12px",
                overflow: "hidden",
                fontSize: "13.5px",
                textAlign: "left",
              }}
            >
              <thead>
                <tr style={{ background: "var(--bg-tint)", borderBottom: "1px solid var(--line-solid)" }}>
                  {header.map((cell, ci) => (
                    <th key={ci} style={{ padding: "11px 12px", fontWeight: 600, color: "var(--ink)" }}>
                      {renderInlineFormatting(cell)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.map((row, ri) => (
                  <tr
                    key={ri}
                    style={{
                      borderBottom: ri === body.length - 1 ? "none" : "1px solid var(--line)",
                      background: ri % 2 === 1 ? "var(--bg-gray)" : "#fff",
                    }}
                  >
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        style={{
                          padding: "11px 12px",
                          color: ci === 0 ? "var(--ink)" : "var(--ink-muted)",
                          fontWeight: ci === 0 ? 600 : 400,
                        }}
                      >
                        {renderInlineFormatting(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      tableRows = [];
    }
  };

  const flushAll = (keyBase) => {
    flushUl(keyBase);
    flushOl(keyBase);
    flushQuote(keyBase);
    flushTable(keyBase);
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      let nextNonEmpty = "";
      for (let j = idx + 1; j < lines.length; j += 1) {
        const candidate = lines[j].trim();
        if (candidate) {
          nextNonEmpty = candidate;
          break;
        }
      }
      if (!(nextNonEmpty.startsWith("|") && nextNonEmpty.endsWith("|"))) {
        flushTable(idx);
      }
      if (!/^[-*]\s+/.test(nextNonEmpty)) {
        flushUl(idx);
      }
      if (!/^\d+\.\s+/.test(nextNonEmpty)) {
        flushOl(idx);
      }
      if (!nextNonEmpty.startsWith("> ")) {
        flushQuote(idx);
      }
      return;
    }

    if (line.startsWith("|") && line.endsWith("|")) {
      flushUl(idx);
      flushOl(idx);
      flushQuote(idx);
      tableRows.push(parseTableRow(line));
      return;
    }
    flushTable(idx);

    if (line.startsWith("> ")) {
      flushUl(idx);
      flushOl(idx);
      quoteLines.push(line.slice(2).trim());
      return;
    }
    flushQuote(idx);

    const imgMatch = line.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
    if (imgMatch) {
      flushAll(idx);
      const [, alt, src] = imgMatch;
      blocks.push(
        <figure key={`img-${idx}`} style={{ margin: "22px 0" }}>
          <img
            src={src}
            alt={alt || "Article visual"}
            style={{
              width: "100%",
              aspectRatio: "16 / 9",
              objectFit: "cover",
              borderRadius: "14px",
              border: "1px solid var(--line)",
              display: "block",
            }}
          />
          {alt && (
            <figcaption style={{ fontSize: "12.5px", color: "var(--ink-subtle)", marginTop: "8px", textAlign: "center" }}>
              {alt}
            </figcaption>
          )}
        </figure>
      );
      return;
    }

    if (line.startsWith("## ")) {
      flushAll(idx);
      headingCounter += 1;
      blocks.push(
        <h2
          key={`h2-${idx}`}
          id={`sec-${headingCounter}`}
          style={{
            fontSize: "22px",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: "var(--ink)",
            margin: "30px 0 12px",
            paddingBottom: "8px",
            borderBottom: "1px solid var(--line)",
            scrollMarginTop: "72px",
          }}
        >
          {line.slice(3).trim()}
        </h2>
      );
      return;
    }

    if (line.startsWith("### ")) {
      flushAll(idx);
      blocks.push(
        <h3
          key={`h3-${idx}`}
          style={{
            fontSize: "18px",
            fontWeight: 600,
            color: "var(--ink)",
            margin: "20px 0 8px",
          }}
        >
          {line.slice(4).trim()}
        </h3>
      );
      return;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      flushOl(idx);
      ulItems.push(line.slice(2).trim());
      return;
    }

    const olMatch = line.match(/^\d+\.\s+(.+)$/);
    if (olMatch) {
      flushUl(idx);
      olItems.push(olMatch[1].trim());
      return;
    }

    flushAll(idx);
    blocks.push(
      <p
        key={`p-${idx}`}
        style={{
          fontSize: "15.5px",
          lineHeight: 1.74,
          color: "var(--ink-muted)",
          margin: "0 0 15px",
        }}
      >
        {renderInlineFormatting(line)}
      </p>
    );
  });

  flushAll("end");
  return blocks;
}

export function BlogArticleBody({
  content,
  coverImage,
  coverAlt = "Article cover",
}) {
  const blocks = renderArticleBlocks(content);

  return (
    <>
      {coverImage && (
        <figure style={{ margin: "0 0 26px" }}>
          <div
            style={{
              width: "100%",
              aspectRatio: "16 / 9",
              borderRadius: "16px",
              overflow: "hidden",
              border: "1px solid var(--line)",
              background: "var(--bg-gray)",
            }}
          >
            <img
              src={coverImage}
              alt={coverAlt}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
          {coverAlt && (
            <figcaption style={{ fontSize: "12.5px", color: "var(--ink-subtle)", marginTop: "8px", textAlign: "center" }}>
              {coverAlt}
            </figcaption>
          )}
        </figure>
      )}
      <div>{blocks}</div>
    </>
  );
}
