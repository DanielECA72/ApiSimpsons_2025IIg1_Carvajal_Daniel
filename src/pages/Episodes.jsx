import React, { useEffect, useState } from 'react'

export default function Episodes() {
  const [episodes, setEpisodes] = useState([])
  const [loading, setLoading] = useState(true)
  const [nextUrl, setNextUrl] = useState(null)
  const [prevUrl, setPrevUrl] = useState(null)
  const [page, setPage] = useState(1)

  const fetchEpisodes = (url) => {
    setLoading(true)
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setEpisodes(data.results || [])
        setNextUrl(data.next)
        setPrevUrl(data.prev)
        setLoading(false)
      })
      .catch(err => console.error('Error al cargar episodios:', err))
  }

  useEffect(() => {
    fetchEpisodes(`https://thesimpsonsapi.com/api/episodes?page=${page}`)
  }, [page])

  const handleNext = () => {
    if (nextUrl) setPage(page + 1)
  }

  const handlePrev = () => {
    if (prevUrl) setPage(page - 1)
  }

  if (loading) return <p>Cargando episodios...</p>

  return (
    <section className="episodes">
      <h2>Episodios (Página {page})</h2>
      <div className="episode-list">
        {episodes.map((ep) => (
          <div key={ep.id} className="episode-card">
            <h3>{ep.title}</h3>
            <p><strong>Temporada:</strong> {ep.season}</p>
            <p><strong>Episodio:</strong> {ep.episode}</p>
            <p><strong>Fecha de emisión:</strong> {ep.airdate || 'No disponible'}</p>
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
