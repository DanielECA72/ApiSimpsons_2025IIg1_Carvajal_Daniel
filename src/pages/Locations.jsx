import React, { useEffect, useState } from 'react'

export default function Locations() {
  const [locations, setLocations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://thesimpsonsapi.com/api/locations')
      .then(res => res.json())
      .then(data => {
        setLocations(data.results || [])
        setLoading(false)
      })
      .catch(err => console.error('Error al cargar lugares:', err))
  }, [])

  if (loading) return <p>Cargando lugares...</p>

  return (
    <section className="locations">
      <h2>Lugares</h2>
      <div className="location-list">
        {locations.map((loc) => (
          <div key={loc.id} className="location-card">
            <h3>{loc.name}</h3>
            <p>{loc.description || 'Sin descripción disponible.'}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
