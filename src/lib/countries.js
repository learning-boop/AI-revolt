// ISO 3166-1 codes. English names come from the browser, so there is no list to keep in step.
const CODES =
  'AF AX AL DZ AS AD AO AI AQ AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BQ BA BW BR IO VG BN BG BF BI KH CM CA CV KY CF TD CL CN CX CC CO KM CG CD CK CR CI HR CU CW CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FK FO FJ FI FR GF PF GA GM GE DE GH GI GR GL GD GP GU GT GG GN GW GY HT HN HK HU IS IN ID IR IQ IE IM IL IT JM JP JE JO KZ KE KI KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MQ MR MU YT MX FM MD MC MN ME MS MA MZ MM NA NR NP NL NC NZ NI NE NG NU NF KP MK MP NO OM PK PW PS PA PG PY PE PH PN PL PT PR QA RE RO RU RW WS SM ST SA SN RS SC SL SG SX SK SI SB SO ZA KR SS ES LK BL SH KN LC MF PM VC SD SR SJ SE CH SY TW TJ TZ TH TL TG TK TO TT TN TR TM TC TV UG UA AE GB US UM VI UY UZ VU VA VE VN WF EH YE ZM ZW'
const ALIASES = { AE: 'uae', GB: 'uk britain england scotland wales', US: 'usa america', IN: 'bharat', TR: 'turkey', CZ: 'czech republic', CI: 'ivory coast', MM: 'burma', NL: 'holland' }

const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

let list
export function countries() {
  if (!list) {
    const names = new Intl.DisplayNames(['en'], { type: 'region' })
    list = CODES.split(' ')
      .map((code) => {
        const name = names.of(code)
        return { code, name, plain: plain(name), search: plain(`${name} ${ALIASES[code] ?? ''}`) }
      })
      .sort((a, b) => a.name.localeCompare(b.name, 'en'))
  }
  return list
}

// Names that start with the query come first.
export function searchCountries(query) {
  const q = plain(query.trim())
  if (!q) return countries()
  const hits = countries().filter((c) => c.search.split(/\s+/).some((w) => w.startsWith(q)) || c.search.includes(q))
  return hits.sort((a, b) => Number(b.plain.startsWith(q)) - Number(a.plain.startsWith(q)))
}

export const findCountry = (text) => countries().find((c) => c.plain === plain(text.trim()))
