import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { BackButton, Menu, ServiceDetails, StatusBar, Support, TaskBar, type Screen } from './IndustrialScreens'

const locations = [
  { name: 'Μεταμόρφωση', coords: [38.0620, 23.7560], address: 'Αγίων Αναργύρων 322, Μεταμόρφωση', postalCode: '32232' },
  { name: 'Κορωπί', coords: [37.8980, 23.8720], address: 'Καλαμπάκας 556, Κορωπί', postalCode: '55656' },
] satisfies { name: string; coords: L.LatLngTuple; address: string; postalCode: string }[]

const pinPath = 'M20 2C11.7 2 5 8.7 5 17c0 10 15 23 15 23s15-13 15-23C35 8.7 28.3 2 20 2Z'
const servicePin = L.divIcon({
  className: 'service-pin rounded-full !outline-offset-2 focus-visible:!outline-3 focus-visible:!outline-[#174936]',
  html: `<svg viewBox="0 0 40 44" width="44" height="44" aria-hidden="true"><path d="${pinPath}" fill="#174936" stroke="white" stroke-width="2.5"/><circle cx="20" cy="17" r="5" fill="white"/></svg>`,
  iconSize: [44, 44],
  iconAnchor: [22, 40],
  popupAnchor: [0, -35],
  tooltipAnchor: [16, -22],
})

function ServicePointDetails({ location, compact = false }: { location: typeof locations[number]; compact?: boolean }) {
  const Heading = compact ? 'h2' : 'h3'
  return (
    <article className={compact ? 'font-sans text-[#17352a]' : 'rounded-[22px] border border-[#dfe7df] bg-white p-[18px] sm:p-6'}>
      <Heading className={compact ? 'pr-4 text-base leading-5 font-bold' : "text-lg font-semibold text-[#123b2b] [font-family:'Inter:Semi_Bold',sans-serif]"}>
        Σημείο Τεχνικής Εξυπηρέτησης – {location.name}
      </Heading>
      <div className={`mt-3 grid gap-3 text-sm leading-5 text-[#405c50] ${compact ? 'max-h-[min(40dvh,17rem)] overflow-y-auto overscroll-contain pr-1' : ''}`}>
        <div className="flex items-start gap-2">
          <Icon kind="pin" small />
          <dl className="grid gap-1">
            <div><dt className="inline font-semibold text-[#174936]">Διεύθυνση:</dt>{' '}<dd className="inline">{location.address}</dd></div>
            <div><dt className="inline font-semibold text-[#174936]">Ταχυδρομικός κώδικας:</dt>{' '}<dd className="inline">{location.postalCode}</dd></div>
          </dl>
        </div>
        <div className="flex items-start gap-2">
          <Icon kind="clock" small />
          <div>
            <div className="font-semibold text-[#174936]">Ωράριο λειτουργίας</div>
            <ul className="mt-1 grid gap-1">
              <li>Δευτέρα – Σάββατο: 06:00 – 14:00</li>
              <li>Κυριακή: Κλειστά</li>
            </ul>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Icon kind="phone" small />
          <div>
            <div className="font-semibold text-[#174936]">Έκτακτη υποστήριξη</div>
            <p className="!mt-1 !mb-0">
              Σε περίπτωση έκτακτης ανάγκης ή εκτός ωραρίου λειτουργίας, επικοινωνήστε μαζί μας στο{' '}
              <span className="inline-block whitespace-nowrap"><a href="tel:+302102121212" className={`inline-flex min-h-11 items-center underline underline-offset-2 ${compact ? 'font-semibold !text-[#174936]' : location.name === 'Κορωπί' ? 'font-bold !text-[#901b1d]' : 'font-normal !text-[#901b1d]'}`}>210 2121212</a>.</span>
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}

function Icon({ kind, small = false }: { kind: 'pin' | 'locate' | 'fit' | 'plus' | 'minus' | 'clock' | 'phone'; small?: boolean }) {
  const paths = {
    pin: 'M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z M12 10h.01',
    locate: 'M12 2v4m0 12v4M2 12h4m12 0h4 M19 12a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z M12 12h.01',
    fit: 'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
    plus: 'M12 5v14M5 12h14',
    minus: 'M5 12h14',
    clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2',
    phone: 'M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a13 13 0 0 1-7-7l2-2-2-5Z',
  }
  return (
    <svg viewBox="0 0 24 24" width={small ? 14 : 20} height={small ? 14 : 20} className={small ? 'mt-[3px] shrink-0' : 'shrink-0'} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[kind]} />
    </svg>
  )
}

const mapButton = 'grid size-11 place-items-center rounded-xl border border-[#cbd6ce] bg-white text-[#174936] shadow-sm hover:bg-[#edf4ee] focus-visible:!outline-[#174936]'

function ServiceMap() {
  const container = useRef<HTMLDivElement>(null)
  const controls = useRef<{
    map: L.Map
    markers: L.Marker[]
    fit: () => void
  } | null>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const [popupHosts, setPopupHosts] = useState<HTMLElement[]>([])
  const [locating, setLocating] = useState(false)
  const [locationStatus, setLocationStatus] = useState('')
  const [tilesUnavailable, setTilesUnavailable] = useState(false)

  useEffect(() => {
    const element = container.current
    if (!element) return
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
    const map = L.map(element, {
      zoomControl: false,
      zoomSnap: 0.25,
      touchZoom: true,
      zoomAnimation: !reduceMotion,
      fadeAnimation: !reduceMotion,
      markerZoomAnimation: !reduceMotion,
    })
    map.attributionControl.setPrefix(false)
    const bounds = L.latLngBounds(locations.map(({ coords }) => coords))
    const fit = () => map.fitBounds(bounds, {
      paddingTopLeft: [34, 102],
      paddingBottomRight: [60, 32],
      maxZoom: 14,
      animate: false,
    })
    fit()

    const tiles = L.tileLayer('https://tile-a.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> · <a href="https://www.hotosm.org/">HOT</a> · <a href="https://www.openstreetmap.fr/usage/">OSM France</a>',
    })
    let tileLoaded = false
    tiles.on('tileload', () => {
      tileLoaded = true
      setTilesUnavailable(false)
    })
    tiles.on('load', () => setTilesUnavailable(!tileLoaded))
    tiles.addTo(map)

    const hosts = locations.map(() => {
      const host = document.createElement('div')
      L.DomEvent.disableScrollPropagation(host)
      return host
    })
    setPopupHosts(hosts)
    const markers = locations.map(({ name, coords }, index) => {
      const marker = L.marker(coords, { icon: servicePin, title: name, alt: name })
        .addTo(map)
        .bindPopup(hosts[index], {
          minWidth: 180,
          maxWidth: Math.max(180, Math.min(270, element.clientWidth - 68)),
          autoPanPaddingTopLeft: [12, 88],
          autoPanPaddingBottomRight: [54, 24],
        })
      marker.getElement()?.setAttribute('aria-label', name)
      marker.on('popupopen', () => setSelected(index))
      marker.on('popupclose', () => {
        setSelected(null)
      })
      return marker
    })
    controls.current = { map, markers, fit }

    let userPosition: L.CircleMarker | undefined
    map.on('locationfound', (event: L.LocationEvent) => {
      if (!userPosition) {
        userPosition = L.circleMarker(event.latlng, {
          radius: 8, color: 'white', weight: 3, fillColor: '#1765ad', fillOpacity: 1,
        }).addTo(map).bindTooltip('Η θέση σας')
      } else {
        userPosition.setLatLng(event.latlng)
      }
      map.setView(event.latlng, Math.max(map.getZoom(), 14), { animate: false })
      setLocating(false)
      setLocationStatus('Η θέση σας εμφανίζεται στον χάρτη.')
    })
    map.on('locationerror', (event: L.ErrorEvent) => {
      setLocating(false)
      setLocationStatus(event.code === 1
        ? 'Δεν δόθηκε πρόσβαση στην τοποθεσία σας.'
        : 'Δεν ήταν δυνατός ο εντοπισμός σας. Δοκιμάστε ξανά.')
    })
    const observer = new ResizeObserver(() => {
      if (element.clientWidth && element.clientHeight) map.invalidateSize({ pan: false })
    })
    observer.observe(element)
    return () => {
      observer.disconnect()
      controls.current = null
      map.remove()
    }
  }, [])

  const locate = () => {
    if (!controls.current || locating) return
    setLocating(true)
    setLocationStatus('Εντοπισμός θέσης…')
    controls.current.map.locate({ timeout: 12_000, maximumAge: 30_000 })
  }

  return (
    <>
    <header className="mb-4 grid gap-2">
      <h2 className="text-[23px] leading-[29px] font-bold text-[#123b2b] [font-family:'Inter:Bold',sans-serif]">Σημεία Τεχνικής Εξυπηρέτησης</h2>
      <p className="text-sm leading-5 text-[#54615a]">Επιλέξτε ένα από τα σημεία τεχνικής εξυπηρέτησης για να ενημερωθείτε σχετικά με την τοποθεσία, το ωράριο λειτουργίας και τις δυνατότητες επικοινωνίας.</p>
    </header>
    <div className="grid h-[max(420px,calc(100dvh-406px))] min-h-0 grid-rows-[minmax(0,1fr)_auto] overflow-hidden rounded-[22px] border border-[#dfe7df] bg-[#e8efe7] font-sans text-[#17352a]">
      <section aria-label="Χάρτης" className="relative isolate min-h-0 min-w-0">
        <div
          ref={container}
          aria-label="Διαδραστικός χάρτης τεχνικής εξυπηρέτησης"
          className="absolute inset-0 z-0 !bg-[#e8efe7] [&_.leaflet-control-attribution]:!text-xs [&_.leaflet-popup-close-button]:!size-11 [&_.leaflet-popup-close-button]:!leading-[44px] [&_.leaflet-popup-close-button]:!text-[#174936] [&_.leaflet-popup-close-button:focus-visible]:!outline-2 [&_.leaflet-popup-close-button:focus-visible]:!-outline-offset-4"
        />
        <div className="absolute bottom-8 right-3 z-10 grid gap-2 sm:right-5">
          <button type="button" className={mapButton} aria-label="Μεγέθυνση" onClick={() => controls.current?.map.zoomIn(1)}><Icon kind="plus" /></button>
          <button type="button" className={mapButton} aria-label="Σμίκρυνση" onClick={() => controls.current?.map.zoomOut(1)}><Icon kind="minus" /></button>
          <button type="button" className={mapButton} aria-label="Εμφάνιση και των δύο σημείων" onClick={() => { controls.current?.map.closePopup(); controls.current?.fit() }}><Icon kind="fit" /></button>
          <button type="button" className={mapButton} aria-label="Η θέση μου" aria-disabled={locating} onClick={locate}>
            <Icon kind="locate" />
          </button>
        </div>
        <div aria-live="polite" className="pointer-events-none absolute bottom-8 left-3 right-[4.25rem] z-10 grid justify-items-start gap-2 sm:left-5">
          {tilesUnavailable && <p className="rounded-lg bg-white px-3 py-2 text-sm shadow-sm">Δεν φορτώθηκε το υπόβαθρο του χάρτη. Ελέγξτε τη σύνδεσή σας.</p>}
          {locationStatus && <p className="rounded-lg bg-white px-3 py-2 text-sm shadow-sm">{locationStatus}</p>}
        </div>
      </section>
      <nav aria-label="Σημεία τεχνικής εξυπηρέτησης" className="z-20 flex justify-center gap-2 border-t border-[#cbd6ce] bg-white px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] sm:gap-3">
        {locations.map(({ name }, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={selected === index}
            aria-controls="map-service-detail"
            className="flex min-h-11 min-w-0 flex-1 max-w-56 items-center justify-center gap-1.5 rounded-xl border border-[#cbd6ce] px-2 text-sm font-semibold text-[#174936] hover:bg-[#edf4ee] aria-pressed:border-[#174936] aria-pressed:bg-[#174936] aria-pressed:text-white focus-visible:!outline-[#174936]"
            onClick={() => {
              const marker = controls.current?.markers[index]
              if (marker?.isPopupOpen()) marker.closePopup()
              else marker?.openPopup()
            }}
          >
            <Icon kind="pin" />
            {name}
          </button>
        ))}
      </nav>
    </div>
    <div id="map-service-detail" hidden={selected === null} className="mt-[18px]">
      {selected !== null && <ServicePointDetails location={locations[selected]} />}
    </div>
    {popupHosts.map((host, index) => createPortal(<ServicePointDetails location={locations[index]} compact />, host, locations[index].name))}
    </>
  )
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('menu')
  const [service, setService] = useState(0)
  const [openedMap, setOpenedMap] = useState(false)
  const [openedSupport, setOpenedSupport] = useState(false)
  const main = useRef<HTMLElement>(null)
  const pendingFocus = useRef(false)

  useEffect(() => {
    if (pendingFocus.current) {
      main.current?.querySelector<HTMLElement>('[data-page-title]:not([hidden] *)')?.focus({ preventScroll: true })
      pendingFocus.current = false
    }
  }, [screen])

  function navigate(next: Screen) {
    if (next === 'map') setOpenedMap(true)
    if (next === 'support') setOpenedSupport(true)
    if (screen !== next) pendingFocus.current = true
    setScreen(next)
    window.scrollTo(0, 0)
  }

  return (
    <div lang="el" className="min-h-dvh bg-[#f3f5f2] text-[#252b29] [font-family:'Inter:Regular',sans-serif]">
      <StatusBar />
      <main ref={main} className="mx-auto w-full max-w-[440px] px-4 pb-[max(119px,calc(env(safe-area-inset-bottom)+94px))] pt-[max(56px,calc(env(safe-area-inset-top)+42px))] min-[375px]:px-6">
        {screen === 'menu' && <Menu openService={(index) => { setService(index); navigate('details') }} />}
        {screen !== 'menu' && <BackButton onClick={() => navigate('menu')} />}
        {screen === 'details' && <ServiceDetails index={service} />}
        {openedSupport && <div hidden={screen !== 'support'}><Support /></div>}
        {openedMap && (
          <div hidden={screen !== 'map'}>
            <h1 data-page-title tabIndex={-1} className="mt-4 rounded-[28px] bg-[#123b2b] px-7 py-8 text-[36px] leading-[44px] font-bold text-[#f3f5f2] [font-family:'Inter:Bold',sans-serif]">Χάρτης</h1>
            <div className="mt-6"><ServiceMap /></div>
          </div>
        )}
      </main>
      <TaskBar screen={screen} navigate={navigate} />
    </div>
  )
}
