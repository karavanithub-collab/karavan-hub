import Link from 'next/link'
import { Underlined } from '@/components/home/marks'
import { sectors, sectorPath, whoWeHelp } from '@/content/sectors'

// The six sectors as a ruled list of links. Used on /who-we-help and in the homepage band.
export function SectorList() {
  return (
    <ul className="lw-p-index">
      {sectors.map((s) => (
        <li key={s.slug}>
          <Link href={sectorPath(s.slug)}>
            <span className="lw-p-index-name">{s.name}</span>
            <span className="lw-p-index-line">{s.line}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

// The "Who We Help" band on the homepage (copy deck, Part 1, section 4). On /v3 only.
export function WhoWeHelp() {
  return (
    <section id="who" className="lw-section is-pale">
      <div className="lw-p-split">
        <div className="lw-p-body">
          <h2 className="lw-display lw-h2" style={{ marginBottom: 22 }}><Underlined>{whoWeHelp.h}</Underlined></h2>
          <p>{whoWeHelp.intro}</p>
        </div>
        <div className="lw-p-body">
          <SectorList />
          <p><a href="#call">{whoWeHelp.bandClose}</a></p>
        </div>
      </div>
    </section>
  )
}
