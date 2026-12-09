import Link from 'next/link'
import { Underlined } from '@/components/home/marks'
import { sectors, sectorPath, whoWeHelp } from '@/content/sectors'
import { TradeSketch } from './Sketches'

// The six sectors as a ruled list of links. Used on /who-we-help and in the homepage band.
// `drawn` (d77, 8 Dec 2026): each row starts with the trade’s small hand-drawn picture. The homepage band passes it; the
// Who We Help page does not, so that page is unchanged.
export function SectorList({ drawn = false }: { drawn?: boolean }) {
  return (
    <ul className={`lw-p-index${drawn ? ' is-drawn' : ''}`}>
      {sectors.map((s) => (
        <li key={s.slug}>
          <Link href={sectorPath(s.slug)}>
            {drawn && <span className="lw-p-index-art"><TradeSketch slug={s.slug} /></span>}
            <span className="lw-p-index-name">{s.name}</span>
            <span className="lw-p-index-line">{s.line}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

// The "Who We Help" band on the homepage (copy deck, Part 1, section 4), with a drawing per trade (d76 and d77, 8 Dec 2026;
// Nyah: "A, hand-drawn", then "Yes, make it real"). Its styles are the "Who We Help on the homepage" block at the end of
// globals.css: names that look tappable, the selling line in full ink, warm hairlines, the heading follows on computers.
// TRY, 8 Dec 2026 (the Who We Help words in the words owners search; waiting for Nyah’s yes): the draft lines in
// src/content/sectors/drafts.ts are longer, so in the dev server only the section carries is-words-try and its lines break
// evenly (last block of globals.css). A built site never has the class. Remove both when the last trade is made real.
const WORDS_TRY = process.env.NODE_ENV !== 'production'

export function WhoWeHelp() {
  return (
    <section id="who" className={`lw-section is-pale${WORDS_TRY ? ' is-words-try' : ''}`}>
      <div className="lw-p-split">
        <div className="lw-p-body">
          <h2 className="lw-display lw-h2" style={{ marginBottom: 22 }}><Underlined>{whoWeHelp.h}</Underlined></h2>
          <p>{whoWeHelp.intro}</p>
        </div>
        <div className="lw-p-body">
          <SectorList drawn />
          <p><a href="#call">{whoWeHelp.bandClose}</a></p>
        </div>
      </div>
    </section>
  )
}
