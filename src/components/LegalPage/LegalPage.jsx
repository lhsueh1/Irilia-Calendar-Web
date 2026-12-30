import { Link } from 'react-router-dom'
import { CONTACT_EMAIL } from '../../context/LanguageContext'
import './LegalPage.css'

// Renders the small Markdown subset the legal texts use (src/content/legal/*.md):
// # / ## / ### headings, paragraphs, - and 1. lists, tables, **bold**, [text](url),
// and {email} for the contact address.

const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)|\{email\}/g

function renderInline(text) {
  const out = []
  let last = 0
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const key = m.index
    if (m[1] !== undefined) {
      out.push(<strong key={key}>{renderInline(m[1])}</strong>)
    } else if (m[2] !== undefined) {
      const href = m[3]
      out.push(href.startsWith('/')
        ? <Link key={key} to={href}>{m[2]}</Link>
        : <a key={key} href={href} target="_blank" rel="noopener noreferrer">{m[2]}</a>)
    } else {
      out.push(<a key={key} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>)
    }
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

const cells = (row) => row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())

function parse(markdown) {
  return markdown.trim().split(/\n\s*\n/).map((block) => {
    const lines = block.split('\n')
    const first = lines[0]
    const heading = first.match(/^(#{1,3}) (.*)/)
    if (heading) return { type: `h${heading[1].length}`, text: heading[2] }
    if (lines.every((l) => l.startsWith('- '))) {
      return { type: 'ul', items: lines.map((l) => l.slice(2)) }
    }
    if (lines.every((l) => /^\d+\. /.test(l))) {
      return { type: 'ol', items: lines.map((l) => l.replace(/^\d+\. /, '')) }
    }
    if (lines.every((l) => l.startsWith('|'))) {
      const [head, , ...rows] = lines
      return { type: 'table', head: cells(head), rows: rows.map(cells) }
    }
    return { type: 'p', text: lines.join(' ') }
  })
}

function LegalPage({ markdown }) {
  const blocks = parse(markdown)

  return (
    <div className="legal-page">
      <article className="page-container">
        {blocks.map((b, i) => {
          switch (b.type) {
            case 'h1': return <h1 key={i} className="page-title">{b.text}</h1>
            case 'h2': return <h2 key={i}>{renderInline(b.text)}</h2>
            case 'h3': return <h3 key={i}>{renderInline(b.text)}</h3>
            case 'ul': return <ul key={i}>{b.items.map((t, j) => <li key={j}>{renderInline(t)}</li>)}</ul>
            case 'ol': return <ol key={i}>{b.items.map((t, j) => <li key={j}>{renderInline(t)}</li>)}</ol>
            case 'table':
              return (
                <div key={i} className="table-scroll" tabIndex={0}>
                  <table>
                    <thead><tr>{b.head.map((c, j) => <th key={j} scope="col">{renderInline(c)}</th>)}</tr></thead>
                    <tbody>
                      {b.rows.map((row, r) => (
                        <tr key={r}>{row.map((c, j) => <td key={j}>{renderInline(c)}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            default:
              return (
                <p key={i} className={blocks[i - 1]?.type === 'h1' ? 'last-updated' : undefined}>
                  {renderInline(b.text)}
                </p>
              )
          }
        })}
      </article>
    </div>
  )
}

export default LegalPage
