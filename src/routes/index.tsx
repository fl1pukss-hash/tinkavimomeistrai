import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const TESTIMONIALS = [
  { name: 'Tomas K.', city: 'Klaipėda', text: 'Sienos idealiai lygios, darbas atliktas greitai ir švariai! Meistrai atvyko laiku, dirbo kruopščiai. Rekomenduoju visiems.' },
  { name: 'Nerijus M.', city: 'Gargždai', text: 'Cementinis tinkas atliktas nepriekaištingai. Labai patenkinti rezultatu – sienos kaip veidrodis.' },
  { name: 'Lina B.', city: 'Klaipėda', text: 'Užsisakėme su medžiagomis – labai patogu. Viskas nuo A iki Z. Kaina ir kokybė nepriekaištinga.' },
  { name: 'Andrius P.', city: 'Šilutė', text: 'Atvyko iš Klaipėdos, darbas atliktas per sutartą laiką. Kalkinis tinkas atrodo puikiai. Tikrai kreipsiuosi dar kartą.' },
  { name: 'Rasa V.', city: 'Klaipėda', text: 'Profesionalūs meistrai, švariai dirba. Po jų nereikėjo papildomai valyti. Puikus darbas, puiki kaina.' },
  { name: 'Mindaugas Š.', city: 'Palanga', text: 'Pradžioje bijojau didelių kaštų, bet kaina buvo labai protinga. Kokybė 10/10. Draugams jau rekomendavau.' },
]

const SERVICES = [
  { icon: '🏗️', title: 'Be medžiagų', price: 'nuo 10 €/m²', desc: 'Dirbame su jūsų paruoštomis medžiagomis. Greitas ir efektyvus darbas.' },
  { icon: '📦', title: 'Su medžiagomis', price: 'nuo 12 €/m²', desc: 'Pasirūpiname viskuo nuo A iki Z – medžiagos, darbas, kokybė.' },
  { icon: '🏛️', title: 'Kalkinis tinkas', price: 'Tradicinis', desc: 'Ekologiškas, kvėpuojantis tinkas. Idealus seno stiliaus ar ekologiškiems namams.' },
  { icon: '⚙️', title: 'Cementinis tinkas', price: 'Atsparus', desc: 'Maksimalus atsparumas drėgmei. Puikus rūsiams, vonios kambariams, lauko sienoms.' },
]

const STATS = [
  { value: '500+', label: 'Užbaigtų projektų' },
  { value: '8+', label: 'Metų patirtis' },
  { value: '98%', label: 'Patenkintų klientų' },
  { value: '2', label: 'Skiedinių tipai' },
]

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.12 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function useNavScroll() {
  useEffect(() => {
    const nav = document.getElementById('main-nav')
    const handler = () => {
      if (!nav) return
      if (window.scrollY > 50) nav.classList.add('nav-scrolled')
      else nav.classList.remove('nav-scrolled')
    }
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])
}

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
}

function PriceCalc() {
  const [area, setArea] = useState(100)
  const [type, setType] = useState(12)
  const [loc, setLoc] = useState(0)
  const total = area * (type + loc)

  return (
    <div className="reveal">
      <div className="glass-strong accent-glow rounded-2xl p-8">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <span className="text-2xl">🧮</span> Greita kainos skaičiuoklė
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Sienų plotas (m²)</label>
            <input
              type="number"
              value={area}
              min={1}
              onChange={(e) => setArea(parseFloat(e.target.value) || 0)}
              className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white text-lg transition-all"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Tipas</label>
            <select
              value={type}
              onChange={(e) => setType(parseFloat(e.target.value))}
              className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white text-base transition-all"
            >
              <option value={12}>Su medžiagomis (12 €/m²)</option>
              <option value={10}>Be medžiagų (10 €/m²)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Vieta</label>
            <select
              value={loc}
              onChange={(e) => setLoc(parseFloat(e.target.value))}
              className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white text-base transition-all"
            >
              <option value={0}>Klaipėda</option>
              <option value={1}>Kitas miestas (+1 €/m²)</option>
            </select>
          </div>
        </div>
        <div className="bg-black/50 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-gray-400 text-sm mb-1">Preliminari kaina</p>
            <p className="text-4xl font-extrabold gradient-text">{total.toLocaleString('lt-LT')} €</p>
          </div>
          <a
            href="#rezervacija"
            className="bg-orange-500 hover:bg-orange-400 text-white font-bold px-8 py-3 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/30 text-center"
          >
            Rezervuoti laiką →
          </a>
        </div>
      </div>
    </div>
  )
}

function ReservationForm() {
  const [fields, setFields] = useState({
    vardas: '', telefonas: '', kvadratai: '', miestas: 'Klaipėda',
    skiedinys: 'Kalkinis', zinute: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFields({ ...fields, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await fetch('/rezervacija-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'rezervacija', ...fields }),
      })
      setSubmitted(true)
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">✅</div>
        <h3 className="text-2xl font-bold mb-2">Užklausa išsiųsta!</h3>
        <p className="text-gray-400">Susisieksime su Jumis kuo greičiau.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input type="hidden" name="form-name" value="rezervacija" />
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm text-gray-400 mb-2">Vardas *</label>
          <input
            type="text" name="vardas" required placeholder="Jūsų vardas"
            value={fields.vardas} onChange={handleChange}
            className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white transition-all"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-2">Telefonas *</label>
          <input
            type="tel" name="telefonas" required placeholder="+370..."
            value={fields.telefonas} onChange={handleChange}
            className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white transition-all"
          />
        </div>
      </div>
      <div className="grid sm:grid-cols-3 gap-5">
        <div>
          <label className="block text-sm text-gray-400 mb-2">Plotas (m²) *</label>
          <input
            type="number" name="kvadratai" required placeholder="120"
            value={fields.kvadratai} onChange={handleChange}
            className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white transition-all"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-2">Miestas</label>
          <select name="miestas" value={fields.miestas} onChange={handleChange}
            className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white transition-all">
            <option>Klaipėda</option>
            <option>Kitas miestas</option>
          </select>
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-2">Skiedinys</label>
          <select name="skiedinys" value={fields.skiedinys} onChange={handleChange}
            className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white transition-all">
            <option value="Kalkinis">Kalkinis</option>
            <option value="Cementinis">Cementinis</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-2">Žinutė</label>
        <textarea
          name="zinute" rows={4} placeholder="Papildoma informacija apie projektą..."
          value={fields.zinute} onChange={handleChange}
          className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white resize-none transition-all"
        />
      </div>
      <button
        type="submit" disabled={loading}
        className="w-full py-4 bg-orange-500 hover:bg-orange-400 disabled:opacity-60 text-white font-bold text-lg rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-orange-500/30"
      >
        {loading ? 'Siunčiama...' : 'Siųsti užklausą →'}
      </button>
    </form>
  )
}

export default function HomePage() {
  useScrollReveal()
  useNavScroll()

  return (
    <div className="min-h-screen">
      {/* NAV */}
      <nav
        id="main-nav"
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-6"
        style={{ background: 'transparent' }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="font-extrabold text-lg tracking-tight">
            <span className="text-white">Klaipėdos</span>{' '}
            <span className="gradient-text">Tinkavimo Meistrai</span>
          </div>
          <a
            href="#rezervacija"
            className="hidden sm:block bg-orange-500 hover:bg-orange-400 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-all duration-200"
          >
            Rezervuoti
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #ff7a00, transparent)', animation: 'float 6s ease-in-out infinite' }}
          />
          <div
            className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10 blur-3xl"
            style={{ background: 'radial-gradient(circle, #ff4d00, transparent)', animation: 'float 8s ease-in-out infinite reverse' }}
          />
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.03) 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }} />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="reveal inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
            Priimame užsakymus Klaipėdoje ir kituose miestuose
          </div>
          <h1 className="reveal delay-100 text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight mb-6">
            <span className="text-white">Profesionalus</span><br />
            <span className="gradient-text">tinkavimas</span><br />
            <span className="text-white">Klaipėdoje</span>
          </h1>
          <p className="reveal delay-200 text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            Kalkinis ir cementinis tinkas. Darbas su arba be medžiagų. Preciziškas darbas, konkurencinga kaina.
          </p>
          <div className="reveal delay-300 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#rezervacija"
              className="bg-orange-500 hover:bg-orange-400 text-white font-bold px-8 py-4 rounded-xl text-lg transition-all duration-200 hover:shadow-xl hover:shadow-orange-500/30"
            >
              Gauti pasiūlymą →
            </a>
            <a
              href="#paslaugos"
              className="glass border border-white/10 hover:border-white/20 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all duration-200"
            >
              Sužinoti daugiau
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-xs text-gray-500">Slinkite žemyn</span>
          <div className="w-5 h-8 border border-gray-600 rounded-full flex justify-center pt-1">
            <div className="w-1 h-2 bg-gray-400 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 px-6 border-y border-white/5">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s, i) => (
            <div key={i} className={`reveal delay-${i * 100} text-center`}>
              <div className="text-4xl font-extrabold gradient-text mb-1">{s.value}</div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="paslaugos" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="reveal text-center mb-16">
            <p className="text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3">Mūsų paslaugos</p>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Ką mes siūlome</h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">Premium tinkavimo paslaugos pritaikytos kiekvienam poreikiui</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((s, i) => (
              <div
                key={i}
                className={`reveal delay-${i * 100} glass rounded-2xl p-6 hover:border-orange-500/30 transition-all duration-300 group cursor-default`}
              >
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-orange-400 transition-colors">{s.title}</h3>
                <div className="text-orange-400 font-semibold text-sm mb-3">{s.price}</div>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOKACIJA */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="reveal glass rounded-2xl p-8 border-l-4 border-orange-500 flex flex-col sm:flex-row items-start gap-6">
            <div className="text-5xl flex-shrink-0">📍</div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Lokacija ir išvykos</h3>
              <p className="text-gray-300 leading-relaxed">
                Pagrindinė veikla – <strong className="text-white">Klaipėda</strong>. Į kitus miestus vykstame už papildomai suderintą mokestį. Skambinkite ir aptarsime jūsų projekto detales.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CALCULATOR */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="reveal text-center mb-10">
            <p className="text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3">Skaičiuoklė</p>
            <h2 className="text-4xl font-extrabold text-white">Apskaičiuokite kainą</h2>
          </div>
          <PriceCalc />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="reveal text-center mb-16">
            <p className="text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3">Atsiliepimai</p>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Ką sako mūsų klientai</h2>
            <p className="text-gray-400 text-lg">Tikros klientų nuomonės apie mūsų darbą</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className={`reveal delay-${(i % 3) * 100} glass rounded-2xl p-6 hover:border-white/15 transition-all duration-300 flex flex-col`}
              >
                <div className="flex text-yellow-400 mb-4 text-lg">★★★★★</div>
                <p className="text-gray-300 leading-relaxed flex-1 mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{t.name}</div>
                    <div className="text-gray-500 text-xs">{t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESERVATION FORM */}
      <section id="rezervacija" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="reveal text-center mb-12">
            <p className="text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3">Kontaktas</p>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Rezervuokite laiką</h2>
            <p className="text-gray-400 text-lg">Užpildykite formą ir susisieksime per 24 val.</p>
          </div>
          <div className="reveal glass-strong accent-glow rounded-2xl p-8 sm:p-10">
            <ReservationForm />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-bold">
            <span className="text-white">Klaipėdos</span>{' '}
            <span className="gradient-text">Tinkavimo Meistrai</span>
          </div>
          <p className="text-gray-600 text-sm">© 2026 Visos teisės saugomos.</p>
        </div>
      </footer>
    </div>
  )
}
