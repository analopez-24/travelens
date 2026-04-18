'use client'

import { useState } from 'react'

const DESTINATIONS = [
  {
    id: 1,
    name: 'Tokio, Japón',
    description: 'Ciudad futurista con raíces ancestrales',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    type: 'Ciudad',
    itinerary: [
      { day: 1, title: 'Shinjuku y Harajuku', activities: ['Jardín Nacional de Shinjuku', 'Takeshita Street', 'Meiji Shrine'] },
      { day: 2, title: 'Asakusa y Akihabara', activities: ['Senso-ji Temple', 'Nakamise Shopping Street', 'Electric Town'] },
      { day: 3, title: 'Shibuya y Roppongi', activities: ['Shibuya Crossing', 'Mori Art Museum', 'Tokyo Tower'] },
    ],
  },
  {
    id: 2,
    name: 'Santorini, Grecia',
    description: 'Islas blancas sobre el mar Egeo',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80',
    type: 'Playa',
    itinerary: [
      { day: 1, title: 'Oia y atardecer', activities: ['Castillo de Oia', 'Windmills', 'Sunset Point'] },
      { day: 2, title: 'Fira y playas', activities: ['Museo Prehistórico', 'Playa Roja', 'Perissa Beach'] },
      { day: 3, title: 'Akrotiri y volcán', activities: ['Sitio Arqueológico Akrotiri', 'Volcán Nea Kameni', 'Ammoudi Bay'] },
    ],
  },
  {
    id: 3,
    name: 'Machu Picchu, Perú',
    description: 'Ciudad perdida de los Incas',
    image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&q=80',
    type: 'Aventura',
    itinerary: [
      { day: 1, title: 'Llegada a Cusco', activities: ['Plaza de Armas', 'Catedral del Cusco', 'Mercado San Pedro'] },
      { day: 2, title: 'Valle Sagrado', activities: ['Pisac Ruins', 'Ollantaytambo', 'Urubamba'] },
      { day: 3, title: 'Machu Picchu', activities: ['Puerta del Sol', 'Ciudadela Inca', 'Huayna Picchu'] },
    ],
  },
  {
    id: 4,
    name: 'París, Francia',
    description: 'La ciudad del amor y la luz',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
    type: 'Ciudad',
    itinerary: [
      { day: 1, title: 'Monuments Icónicos', activities: ['Torre Eiffel', 'Arc de Triomphe', 'Champs-Élysées'] },
      { day: 2, title: 'Arte y Cultura', activities: ['Museo del Louvre', 'Notre-Dame', 'Sainte-Chapelle'] },
      { day: 3, title: 'Montmartre', activities: ['Sacré-Cœur', 'Place du Tertre', 'Moulin Rouge'] },
    ],
  },
  {
    id: 5,
    name: 'Safari Kenia',
    description: 'La gran migración en las sabanas',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80',
    type: 'Aventura',
    itinerary: [
      { day: 1, title: 'Masai Mara', activities: ['Game Drive mañana', 'Visita aldea Masai', 'Sundowner en la sabana'] },
      { day: 2, title: 'Big Five', activities: ['Dawn patrol', 'Observación de leones', 'Tarde en el río'] },
      { day: 3, title: 'Amboseli', activities: ['Vista del Kilimanjaro', 'Manadas de elefantes', 'Campamento de lujo'] },
    ],
  },
  {
    id: 6,
    name: 'Maldivas',
    description: 'Paraíso de aguas cristalinas',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80',
    type: 'Playa',
    itinerary: [
      { day: 1, title: 'Llegada al resort', activities: ['Snorkeling en el arrecife', 'Sunset cruise', 'Cena en el agua'] },
      { day: 2, title: 'Exploración marina', activities: ['Buceo con rayas manta', 'Banco de tiburones nodriza', 'Kayak al atardecer'] },
      { day: 3, title: 'Relajación', activities: ['Spa overwater', 'Paddleboard', 'Stargazing en la playa'] },
    ],
  },
]

type Destination = typeof DESTINATIONS[0]

export default function Page() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('Todos')
  const [selected, setSelected] = useState<Destination | null>(null)

  const types = ['Todos', 'Ciudad', 'Playa', 'Aventura']

  const filtered = DESTINATIONS.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.description.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'Todos' || d.type === filter
    return matchSearch && matchFilter
  })

  return (
    <main style={{ minHeight: '100vh', background: 'var(--dark)' }}>
      {/* Header */}
      <header style={{
        padding: '2rem',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div>
          <h1 style={{ fontSize: '2rem', color: 'var(--gold)', letterSpacing: '0.1em' }}>TraveLens</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.2rem' }}>
            Planificación de viajes con IA
          </p>
        </div>
      </header>

      {/* Search + Filters */}
      <section style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <input
          type="text"
          placeholder="Buscar destinos..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          data-testid="search-input"
          style={{
            width: '100%',
            padding: '0.9rem 1.2rem',
            background: 'var(--dark-card)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            color: 'var(--text)',
            fontSize: '1rem',
            marginBottom: '1rem',
            outline: 'none',
          }}
        />

        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          {types.map(t => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              style={{
                padding: '0.4rem 1rem',
                borderRadius: '20px',
                border: `1px solid ${filter === t ? 'var(--gold)' : 'var(--border)'}`,
                background: filter === t ? 'var(--gold)' : 'transparent',
                color: filter === t ? 'var(--dark)' : 'var(--text-muted)',
                cursor: 'pointer',
                fontFamily: 'Georgia, serif',
                fontSize: '0.85rem',
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Destination Grid */}
        {selected ? (
          <ItineraryView destination={selected} onBack={() => setSelected(null)} />
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}>
            {filtered.map(dest => (
              <DestinationCard key={dest.id} destination={dest} onSelect={setSelected} />
            ))}
            {filtered.length === 0 && (
              <p style={{ color: 'var(--text-muted)', gridColumn: '1/-1', textAlign: 'center', padding: '3rem' }}>
                No se encontraron destinos.
              </p>
            )}
          </div>
        )}
      </section>
    </main>
  )
}

function DestinationCard({ destination, onSelect }: { destination: Destination, onSelect: (d: Destination) => void }) {
  return (
    <div
      onClick={() => onSelect(destination)}
      data-testid="destination-card"
      style={{
        borderRadius: '12px',
        overflow: 'hidden',
        background: 'var(--dark-card)',
        border: '1px solid var(--border)',
        cursor: 'pointer',
        transition: 'transform 0.2s',
      }}
      onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-4px)')}
      onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
    >
      <img
        src={destination.image}
        alt={destination.name}
        style={{ width: '100%', height: '200px', objectFit: 'cover' }}
      />
      <div style={{ padding: '1.2rem' }}>
        <span style={{
          fontSize: '0.7rem',
          color: 'var(--gold)',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
        }}>
          {destination.type}
        </span>
        <h3 style={{ fontSize: '1.2rem', margin: '0.3rem 0', color: 'var(--text)' }}>{destination.name}</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{destination.description}</p>
        <button
          style={{
            marginTop: '1rem',
            padding: '0.5rem 1.2rem',
            background: 'var(--gold)',
            color: 'var(--dark)',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontFamily: 'Georgia, serif',
            fontSize: '0.85rem',
          }}
        >
          Ver itinerario →
        </button>
      </div>
    </div>
  )
}

function ItineraryView({ destination, onBack }: { destination: Destination, onBack: () => void }) {
  return (
    <div data-testid="itinerary-view">
      <button
        onClick={onBack}
        style={{
          background: 'none',
          border: '1px solid var(--border)',
          color: 'var(--text-muted)',
          padding: '0.4rem 1rem',
          borderRadius: '6px',
          cursor: 'pointer',
          marginBottom: '1.5rem',
          fontFamily: 'Georgia, serif',
        }}
      >
        ← Volver
      </button>

      <div style={{
        borderRadius: '16px',
        overflow: 'hidden',
        background: 'var(--dark-card)',
        border: '1px solid var(--border)',
      }}>
        <img
          src={destination.image}
          alt={destination.name}
          style={{ width: '100%', height: '300px', objectFit: 'cover' }}
        />
        <div style={{ padding: '2rem' }}>
          <span style={{ color: 'var(--gold)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            {destination.type}
          </span>
          <h2 style={{ fontSize: '2rem', margin: '0.5rem 0', color: 'var(--text)' }}>{destination.name}</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>{destination.description}</p>

          <h3 style={{ color: 'var(--gold)', marginBottom: '1.5rem', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Itinerario de 3 días
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {destination.itinerary.map(day => (
              <div key={day.day} style={{
                padding: '1.5rem',
                background: 'rgba(201,168,76,0.05)',
                border: '1px solid rgba(201,168,76,0.2)',
                borderRadius: '10px',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <span style={{
                    background: 'var(--gold)',
                    color: 'var(--dark)',
                    borderRadius: '50%',
                    width: '32px',
                    height: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.85rem',
                    fontWeight: 'bold',
                    flexShrink: 0,
                  }}>
                    {day.day}
                  </span>
                  <strong style={{ color: 'var(--text)' }}>{day.title}</strong>
                </div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {day.activities.map((act, i) => (
                    <li key={i} style={{ color: 'var(--text-muted)', fontSize: '0.9rem', paddingLeft: '1rem', borderLeft: '2px solid var(--border)' }}>
                      {act}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
