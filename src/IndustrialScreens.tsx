import { useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

export type Screen = 'menu' | 'map' | 'support' | 'details'

const semi = "font-semibold [font-family:'Inter:Semi_Bold','Noto_Sans:SemiBold',sans-serif]"
const bold = "font-bold [font-family:'Inter:Bold','Noto_Sans:Bold',sans-serif]"
const work = "[font-family:'Work_Sans:Regular','Noto_Sans:Regular',sans-serif]"
const workBold = "font-bold [font-family:'Work_Sans:Bold','Noto_Sans:Bold',sans-serif]"

const images = {
  status: '4930c2e93ffee1b9',
  map: '82614ae545e09a3f',
  menu: '03bb93c1afd476bf',
  support: '44672a6e2e5622c8',
  back: '3381668bcb9373eb',
  facet: 'ead052a61030e122',
  light: '1fd9321c862f3b14',
  next: '8be872656072ee7c',
}

function Asset({ file, className = '' }: { file: string; className?: string }) {
  return <img alt="" src={`${import.meta.env.BASE_URL}assets/${file}.svg`} className={`block shrink-0 ${className}`} />
}

export function StatusBar() {
  const time = new Intl.DateTimeFormat('el-GR', { hour: 'numeric', minute: '2-digit', hourCycle: 'h23' }).format(new Date())
  return (
    <div aria-hidden="true" className={`pointer-events-none fixed inset-x-0 top-[max(16px,env(safe-area-inset-top))] z-40 mx-auto flex h-7 max-w-[440px] items-center justify-between bg-transparent px-[23px] text-base leading-4 text-[#123b2b] [text-shadow:0_0_0.75px_#f3f5f2eb] ${semi}`}>
      <span>{time}</span><Asset file={images.status} />
    </div>
  )
}

export function TaskBar({ screen, navigate }: { screen: Screen; navigate: (screen: Screen) => void }) {
  const links = [
    ['map', 'Χάρτης'],
    ['menu', 'Μενού'],
    ['support', 'Υποστήριξη'],
  ] as const
  const active = screen === 'details' ? 'menu' : screen
  return (
    <nav aria-label="Κύρια πλοήγηση" className="fixed inset-x-0 bottom-[max(29px,env(safe-area-inset-bottom))] z-40 mx-auto grid w-[calc(100%-22px)] max-w-[418px] grid-cols-[105fr_96fr_126fr] gap-[clamp(6px,4.3vw,19px)] rounded-[27px] border border-[#dfe7df] bg-white py-1.5 pr-[clamp(7px,3.7vw,16px)] pl-[clamp(7px,8.4vw,36px)] shadow-[0_4px_20px_#123b2b21]">
      {links.map(([id, title]) => (
        <button key={id} type="button" aria-current={active === id ? 'page' : undefined} onClick={() => navigate(id)}
          className={`flex h-[59px] min-w-0 flex-col items-center justify-center gap-[2px] rounded-[20px] border border-transparent bg-[#f3f5f2] text-xs leading-[18px] whitespace-nowrap min-[350px]:text-sm aria-[current=page]:border-[#a7c5b1] aria-[current=page]:bg-[#dceae0] ${semi}`}>
          <span className="grid h-[33px] place-items-center"><Asset file={images[id]} /></span>
          {title}
        </button>
      ))}
    </nav>
  )
}

export function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={`flex h-11 items-center gap-2 rounded-[14px] border border-[#bbd2c1] bg-[#eff6f0] pr-4 pl-3.5 text-sm text-[#123b2b] ${semi}`}>
      <Asset file={images.back} />Πίσω στο μενού
    </button>
  )
}

const services = [
  {
    title: 'Προληπτική Συντήρηση',
    summary: 'Τακτικοί έλεγχοι, λίπανση και προγραμματισμένη συντήρηση.',
    image: '21de49d44f26b0f9',
    overview: 'Προγραμματισμένη φροντίδα και συστηματικός έλεγχος του εξοπλισμού για τη πρόληψη των βλαβών και τη διασφάλιση της ομαλής λειτουργίας του.',
    scope: ['Περιοδικούς ελέγχους του εξοπλισμού', 'Λίπανση και έλεγχο των μηχανικών μερών', 'Έγκαιρος εντοπισμός φθορών'],
    before: 'Καταγράψτε τον τύπο του εξοπλισμού, τις ώρες λειτουργίας και την ημερομηνία της τελευταίας συντήρησης.',
  },
  {
    title: 'Επισκευές Βιομηχανικού Εξοπλισμού',
    summary: 'Επισκευές μηχανημάτων, αντικατάσταση ανταλλακτικών και αποκατάσταση βλαβών.',
    image: '2e8371155038a6a8',
    overview: 'Άμεση και αποτελεσματική αποκατάσταση των βλαβών του βιομηχανικού εξοπλισμού, με στόχο την ασφαλή επαναλειτουργία του και τη μείωση του χρόνου διακοπής της παραγωγής.',
    scope: ['Έλεγχος του μηχανήματος που παρουσιάζει βλάβη', 'Επισκευή ή αντικατάσταση φθαρμένων εξαρτημάτων', 'Έλεγχος λειτουργίας μετά την επισκευή'],
    before: 'Καταγράψτε το μοντέλο και τον τύπο του μηχανήματος, πότε εμφανίστηκε η βλάβη και τι ενδείξεις - προβλήματα παρουσίασε κατά τη λειτουργία του.',
  },
  {
    title: 'Τεχνική Διάγνωση',
    summary: 'Εντοπισμός βλαβών, επιθεώρηση εξοπλισμού και διάγνωση προβλημάτων.',
    image: '84e6e1e34e96336b',
    overview: 'Εξειδικευμένος τεχνικός έλεγχος του βιομηχανικού εξοπλισμού για τον ακριβή εντοπισμό δυσλειτουργιών και την έγκαιρη διάγνωση πιθανών βλαβών.',
    scope: ['Αναλυτική επιθεώρηση του εξοπλισμού', 'Έλεγχος συμπτωμάτων και ενδείξεων σφάλματος', 'Διερεύνηση της αιτίας του προβλήματος και πρόταση κατάλληλων διορθωτικών ενεργειών.'],
    before: 'Καταγράψτε τυχόν κωδικούς σφάλματος, τα συμπτώματα δυσλειτουργίας και τις συνθήκες στις οποίες εμφανίζεται το πρόβλημα.',
  },
  {
    title: 'Έκτακτη Υποστήριξη',
    summary: 'Επείγουσα υποστήριξη σε περίπτωση βλάβης του εξοπλισμού.',
    image: 'b282e3e3d0cdb560',
    overview: 'Επείγουσα υποστήριξη σε περίπτωση βλάβης του εξοπλισμού, με στόχο την ταχεία αποκατάσταση της λειτουργίας του εξοπλισμού και την ελαχιστοποίηση των διακοπών παραγωγής.',
    scope: ['Άμεση ανταπόκριση σε έκτακτα περιστατικά', 'Καταγραφή της βλάβης, της κατάστασης του εξοπλισμού και εκτίμηση του επείγοντος', 'Συντονισμός των επόμενων τεχνικών ενεργειών και υποστήριξη για την ασφαλή επαναλειτουργία του εξοπλισμού'],
    before: 'Έχετε διαθέσιμα την ακριβή τοποθεσία, τον εξοπλισμό που επηρεάζεται, μια σύντομη περιγραφή της βλάβης και ένα τηλέφωνο επικοινωνίας.',
  },
]

function EmergencyNumber({ className = '' }: { className?: string }) {
  return <a href="tel:+302102121212" className={`inline-flex items-center underline underline-offset-2 ${className}`}>+30 210 2121212</a>
}

export function Menu({ openService }: { openService: (index: number) => void }) {
  return (
    <div className="pt-[5px]">
      <div className="relative flex h-[161px] items-center overflow-hidden rounded-[28px] bg-[#123b2b] pl-[clamp(18px,7.5vw,39px)] shadow-[0_7px_22px_#123b2b21]">
        <div aria-hidden="true" className="absolute top-[5px] right-1 h-[151px] w-32 opacity-[.52]">
          {Array.from({ length: 7 }, (_, i) => <span key={i} className="absolute top-[5px] h-[151px] w-px bg-[#a5d6a726]" style={{ left: 14 + i * 16 }} />)}
          {Array.from({ length: 9 }, (_, i) => <span key={i} className="absolute left-1.5 h-px w-[116px] bg-[#a5d6a726]" style={{ top: 12 + i * 16 }} />)}
          <span className="absolute top-[12px] left-[94px] size-[17px] border-t-2 border-r-2 border-[#a5d6a7c2]" />
          <span className="absolute top-[132px] left-[14px] size-[17px] border-b-2 border-l-2 border-[#a5d6a7a6]" />
          {[ [45, 43], [93, 107], [61, 123] ].map(([left, top]) => <span key={left} className="absolute size-[3px] bg-[#a5d6a7cc]" style={{ left, top }} />)}
        </div>
        <div className="relative -mt-2 flex items-center gap-[13px]">
          <span className="relative block h-[28px] w-[34px]"><Asset file={images.facet} /><Asset file={images.light} className="absolute top-0 left-0" /></span>
          <p className="text-[clamp(36px,10.5vw,46px)] leading-[54px] font-bold tracking-[1px] whitespace-nowrap text-[#f3f5f2] [font-family:'Barlow_Condensed:Bold',sans-serif]">BE ACTIVE</p>
        </div>
      </div>
      <div className="mt-[31px] px-4">
        <h1 data-page-title tabIndex={-1} className={`text-[30px] leading-[37px] tracking-[-.02em] text-[#123b2b] ${workBold}`}>Οι Υπηρεσίες μας</h1>
        <p className={`mt-[7px] text-[13px] leading-[normal] tracking-[-.02em] text-[#123b2bd4] ${work}`}>Προγραμματισμένη συντήρηση, εξειδικευμένες επισκευές και άμεση υποστήριξη 24/7.</p>
      </div>
      <div className="mx-2 mt-6 grid gap-[14px] min-[375px]:mx-[11px]">
        {services.map((item, index) => (
          <button key={item.title} type="button" onClick={() => openService(index)}
            className={`flex items-center gap-3 rounded-2xl border border-[#dce4dd] bg-white px-3.5 py-3 text-left shadow-[0_3px_5px_#123b2b14] ${index === 3 ? 'min-h-[113px]' : 'min-h-[122px]'}`}>
            <span className={`grid size-[42px] shrink-0 place-items-center rounded-xl ${index === 3 ? 'bg-[#f8eddc]' : 'bg-[#e5f0e7]'}`}><Asset file={item.image} /></span>
            <span className="grid min-w-0 flex-1 gap-1">
              <span className={`text-base leading-5 tracking-[-.01em] text-[#123b2b] ${semi}`}>{item.title}</span>
              <span className="text-xs leading-[17px] text-[#52645b]">{item.summary}</span>
            </span>
            <Asset file={images.next} />
          </button>
        ))}
      </div>
      <p className="mx-[11px] mt-1 text-right text-xs leading-[17px] text-[#52645b]">Emergency call <EmergencyNumber className={`${semi} text-[#123b2b]`} /></p>
      <section className="mt-1 rounded-[18px] bg-[#e4efe7] px-4 py-2.5 tracking-[-.02em]">
        <h2 className={`text-xl leading-[25px] text-[#123b2b] ${workBold}`}>Αξιοπιστία &amp; Απόδοση</h2>
        <div className={`mt-[5px] grid gap-[13px] text-[13px] leading-[normal] text-[#52645b] ${work}`}>
          <p>Διατηρούμε τον βιομηχανικό σας εξοπλισμό σε συνεχή και αποδοτική λειτουργία, προσφέροντας άμεση ανταπόκριση στις ανάγκες συντήρησης και ολοκληρωμένες λύσεις προληπτικής συντήρησης.</p>
          <p>Στόχος μας είναι η μεγιστοποίηση του χρόνου λειτουργίας, η ελαχιστοποίηση των απρόβλεπτων διακοπών και η διασφάλιση της αξιοπιστίας του εξοπλισμού σας.</p>
        </div>
      </section>
    </div>
  )
}

export function ServiceDetails({ index }: { index: number }) {
  const entrySection = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    entrySection.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [])

  return (
    <div className="mt-[18px] grid gap-[18px] motion-safe:animate-[service-dissolve_160ms_ease-out]">
      {services.map((item, serviceIndex) => (
        <ServiceArticle
          key={item.title}
          item={item}
          selected={serviceIndex === index}
          entryRef={serviceIndex === index && index !== 0 ? entrySection : undefined}
        />
      ))}
    </div>
  )
}

function ServiceArticle({ item, selected, entryRef }: {
  item: typeof services[number]
  selected: boolean
  entryRef?: React.Ref<HTMLElement>
}) {
  return (
    <article ref={entryRef} className="grid scroll-mt-[calc(max(56px,calc(env(safe-area-inset-top)+42px))+62px)] content-start gap-[18px] last:min-h-[calc(100dvh-max(56px,calc(env(safe-area-inset-top)+42px))-62px-max(119px,calc(env(safe-area-inset-bottom)+94px)))]">
      <header className="grid gap-[9px] rounded-[28px] bg-[#123b2b] p-[26px]">
        <p className={`text-[11px] leading-4 tracking-[1.15px] text-[#b0d6bd] ${semi}`}>ΛΕΠΤΟΜΕΡΕΙΕΣ ΥΠΗΡΕΣΙΑΣ</p>
        <h1 data-page-title={selected ? '' : undefined} tabIndex={-1} className={`text-[34px] leading-[41px] tracking-[-.55px] text-[#f3f5f2] ${bold}`}>{item.title}</h1>
      </header>
      <div className="grid gap-4 rounded-[22px] border border-[#dfe7df] bg-white p-6 text-[15px] leading-[23px]">
        <section className="grid gap-1.5">
          <h2 className={`text-[19px] leading-[26px] text-[#123b2b] ${semi}`}>Επισκόπηση</h2>
          <p>{item.overview}</p>
        </section>
        <section className="grid gap-1.5 border-t border-[#dfe7df] pt-4">
          <h2 className={`text-[19px] leading-[26px] text-[#123b2b] ${semi}`}>Τι περιλαμβάνει</h2>
          <ul className="grid list-disc gap-2 pl-[17px] marker:text-[#123b2b]">{item.scope.map((text) => <li key={text}>{text}</li>)}</ul>
        </section>
      </div>
      <section className="grid gap-1.5 rounded-[22px] bg-[#e4efe7] p-[22px]">
        <h2 className={`text-[17px] leading-6 text-[#123b2b] ${semi}`}>Πριν επικοινωνήσετε</h2>
        <p className="text-[15px] leading-[23px]">{item.before}</p>
      </section>
    </article>
  )
}

const equipment = ['Ηλεκτροκινητήρες / μειωτήρες', 'Συστήματα άντλησης', 'Αεροσυμπιεστές', 'Υδραυλικά συστήματα', 'Πνευματικά συστήματα', 'Μεταφορικές ταινίες και συστήματα μεταφοράς', 'Μηχανήματα παραγωγής και επεξεργασίας', 'Εξοπλισμός συσκευασίας', 'Βιομηχανικά ρομπότ', 'Συστήματα αυτοματισμού (PLC, HMI)', 'Ηλεκτρολογικοί πίνακες', 'Ανυψωτικός εξοπλισμός', 'Συστήματα ψύξης / θέρμανσης', 'Άλλος εξοπλισμός']
const priorities = ['Χαμηλή – Υπενθύμιση / Προγραμματισμένη συντήρηση', 'Κανονική – Μη επείγον', 'Υψηλή – Περιορισμένη λειτουργία εξοπλισμού', 'Επείγουσα – Πλήρης διακοπή λειτουργίας']
const control = 'min-h-11 w-full min-w-0 rounded-[10px] border border-[#d4dfd7] bg-[#f7faf7] px-3 text-base leading-[19px] placeholder:text-[#54615a] sm:text-sm'
const submitStyle = `min-h-12 rounded-xl bg-[#123b2b] px-4 py-2.5 text-sm leading-5 text-white ${semi}`
const star = <span className="text-[#a32424]" aria-hidden="true"> *</span>

function FormSection({ letter, title, children }: { letter: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`form-${letter}`} className="grid gap-3 rounded-[22px] border border-[#d4dfd7] bg-white p-[18px]">
      <h3 id={`form-${letter}`} className={`flex items-center gap-[11px] text-[18px] leading-6 text-[#123b2b] ${semi}`}><span className={`grid size-[30px] shrink-0 place-items-center rounded-lg bg-[#e9f1e9] text-base leading-4 ${bold}`}>{letter}</span>{title}</h3>
      {children}
    </section>
  )
}

function Field({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return <label className="grid gap-[5px]"><span className={`text-[13px] leading-[19px] ${semi}`}>{label}{required && star}</span>{children}</label>
}

export function Support() {
  const [equipmentType, setEquipment] = useState('')
  const [priority, setPriority] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const form = useRef<HTMLFormElement>(null)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    dialog.current?.showModal()
  }

  function reset() {
    dialog.current?.close()
    form.current?.reset()
    setEquipment('')
    setPriority('')
    window.scrollTo(0, 0)
    document.getElementById('support-title')?.focus({ preventScroll: true })
  }

  return (
    <>
      <h1 id="support-title" data-page-title tabIndex={-1} className={`mt-4 rounded-[28px] bg-[#123b2b] px-7 py-8 text-[36px] leading-[44px] text-[#f3f5f2] ${bold}`}>Υποστήριξη</h1>
      <form ref={form} onSubmit={submit} className="grid gap-3">
        <header className="grid gap-1">
          <h2 className={`text-[23px] leading-[29px] text-[#123b2b] ${bold}`}>Αίτημα τεχνικής υποστήριξης</h2>
          <p className="text-sm leading-5 text-[#54615a]">Συμπληρώστε τα στοιχεία του αιτήματός σας.</p>
          <p className="text-xs leading-[17px] font-medium text-[#901b1d] [font-family:'Inter:Medium',sans-serif]">* Υποχρεωτικό πεδίο</p>
        </header>
        <FormSection letter="A" title="Στοιχεία εξοπλισμού">
          <Field label="Τύπος βιομηχανικού εξοπλισμού" required>
            <span className="relative block">
              <select required name="equipment" value={equipmentType} onChange={(event) => setEquipment(event.target.value)} className={`${control} appearance-none pr-9 ${equipmentType ? '' : 'text-[#54615a]'}`}>
                <option value="" disabled>Επιλέξτε τύπο εξοπλισμού</option>
                {equipment.map((type) => <option key={type}>{type}</option>)}
              </select>
              <span aria-hidden="true" className={`pointer-events-none absolute top-2.5 right-5 text-base leading-5 text-[#123b2b] ${semi}`}>⌄</span>
            </span>
          </Field>
          {equipmentType === equipment.at(-1) && <Field label="Προσδιορίστε τον τύπο εξοπλισμού" required><input className={control} name="otherEquipment" required pattern=".*\S.*" /></Field>}
          <Field label="Μοντέλο εξοπλισμού"><input className={control} name="model" placeholder="π.χ. Μοντέλο ABC123" /></Field>
        </FormSection>
        <FormSection letter="B" title="Περιγραφή προβλήματος">
          <Field label="Περιγραφή προβλήματος / συμβάντος" required>
            <textarea className={`${control} min-h-[76px] resize-y py-[9px]`} name="description" required
              onChange={(event) => event.currentTarget.setCustomValidity(event.target.value && !event.target.value.trim() ? 'Συμπληρώστε την περιγραφή.' : '')}
              placeholder="Περιγράψτε τη βλάβη, το συμβάν ή τις ανάγκες συντήρησης." />
          </Field>
        </FormSection>
        <FormSection letter="C" title="Βαθμός προτεραιότητας">
          <fieldset className="grid gap-2">
            <legend className="mb-3 text-[13px] leading-[19px] text-[#54615a]">Επιλέξτε παρακάτω.{star}</legend>
            {priorities.map((option, index) => (
              <div key={option} className={`rounded-[9px] border border-[#d4dfd7] ${priority === option ? 'bg-[#e9f1e9]' : 'bg-[#f7faf7]'}`}>
                <label className="flex min-h-11 items-center gap-[9px] px-2.5 py-2 text-[13px] leading-[18px] font-medium [font-family:'Inter:Medium',sans-serif]">
                  <input type="radio" required name="priority" value={option} checked={priority === option} onChange={() => setPriority(option)} className="size-[18px] shrink-0 appearance-none rounded-[4px] border border-[#81978a] bg-white checked:border-[#123b2b] checked:bg-[#123b2b] checked:after:block checked:after:text-center checked:after:text-white checked:after:content-['✓']" />
                  {option}
                </label>
                {index === 3 && <EmergencyNumber className="ml-[37px] min-h-[26px] pb-1 text-[13px] leading-[18px] text-[#a32424]" />}
              </div>
            ))}
          </fieldset>
        </FormSection>
        <FormSection letter="D" title="Στοιχεία επικοινωνίας">
          <Field label="Επωνυμία εταιρείας" required><input className={control} name="company" autoComplete="organization" required pattern=".*\S.*" placeholder="π.χ. Βιομηχανία Α.Ε." /></Field>
          <Field label="ΑΦΜ (προαιρετικό)"><input className={control} name="tax" inputMode="numeric" pattern="[0-9]{9}" title="9 ψηφία" maxLength={9} placeholder="π.χ. 123456789" /></Field>
          <Field label="Τηλέφωνο επικοινωνίας" required><input className={control} name="phone" type="tel" autoComplete="tel-national" inputMode="tel" required pattern="[0-9]{10}" title="10 ψηφία" maxLength={10} placeholder="Εισαγάγετε 10 ψηφία" /></Field>
          <Field label="Ακριβής τοποθεσία εγκατάστασης" required><input className={control} name="address" autoComplete="street-address" required pattern=".*\S.*" placeholder="π.χ. ΒΙ.ΠΕ. ΚΗΦΙΣΙΑΣ, κτίριο Α" /></Field>
        </FormSection>
        <button type="submit" className={submitStyle}>Υποβολή αιτήματος</button>
      </form>
      <dialog ref={dialog} aria-labelledby="support-confirmation" className="fixed inset-0 m-auto w-[calc(100%-48px)] max-w-sm rounded-[22px] border border-[#d4dfd7] bg-white p-6 text-[#252b29] backdrop:bg-[#123b2b66]">
        <h2 id="support-confirmation" className={`text-xl text-[#123b2b] ${bold}`}>Το δοκιμαστικό αίτημα ολοκληρώθηκε</h2>
        <p className="mt-2 text-sm">Τα στοιχεία ελέγχθηκαν, αλλά δεν στάλθηκαν ούτε αποθηκεύτηκαν.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className={submitStyle} onClick={reset}>Νέο δοκιμαστικό αίτημα</button>
          <button type="button" className={`min-h-11 px-3 text-sm text-[#123b2b] ${semi}`} onClick={() => dialog.current?.close()}>Κλείσιμο</button>
        </div>
      </dialog>
    </>
  )
}
