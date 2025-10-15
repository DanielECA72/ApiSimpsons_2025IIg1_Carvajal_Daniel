import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Characters() {
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [nextUrl, setNextUrl] = useState(null)
  const [prevUrl, setPrevUrl] = useState(null)
  const [page, setPage] = useState(1)

  const fetchCharacters = (url) => {
    setLoading(true)
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setCharacters(data.results || [])
        setNextUrl(data.next)
        setPrevUrl(data.prev)
        setLoading(false)
      })
      .catch(err => console.error('Error al cargar personajes:', err))
  }

  useEffect(() => {
    fetchCharacters(`https://thesimpsonsapi.com/api/characters?page=${page}`)
  }, [page])

  const handleNext = () => {
    if (nextUrl) setPage(page + 1)
  }

  const handlePrev = () => {
    if (prevUrl) setPage(page - 1)
  }

  if (loading) return <p>Cargando personajes...</p>

  return (
    <section className="characters">
      <h2>Personajes (Página {page})</h2>
      <div className="character-grid">
        {characters.map((char) => (
          <div key={char.id} className="character-card">
            <img
  src={`https://cdn.thesimpsonsapi.com/500${char.portrait_path}`}
  alt={char.name}
  loading="lazy"
  onError={(e) => {
    e.target.src = "https://upload.wikimedia.org/wikipedia/en/0/0d/Homer_Simpson_2006.png"
  }}
/>

            <h3>{char.name}</h3>
            <p>{char.occupation || 'Sin ocupación'}</p>
            <Link to={`/character/${char.id}`} className="btn">
              Ver Detalles
            </Link>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button onClick={handlePrev} disabled={!prevUrl}>← Anterior</button>
        <button onClick={handleNext} disabled={!nextUrl}>Siguiente →</button>
      </div>
    </section>
  )
}
