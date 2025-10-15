import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function CharacterDetail() {
  const { id } = useParams()
  const [character, setCharacter] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`https://thesimpsonsapi.com/api/characters/${id}`)
      .then(res => res.json())
      .then(data => {
        setCharacter(data) // ✅ el objeto viene directo
        setLoading(false)
      })
      .catch(err => console.error('Error al cargar personaje:', err))
  }, [id])

  if (loading) return <p>Cargando personaje...</p>
  if (!character) return <p>No se encontró el personaje.</p>

  return (
    <section className="character-detail">
      <h2>{character.name}</h2>
      <img
  src={`https://cdn.thesimpsonsapi.com/1000${character.portrait_path.startsWith('/') 
    ? character.portrait_path 
    : '/' + character.portrait_path}`}
  alt={character.name}
  loading="lazy"
  onError={(e) => {
    e.target.src = "https://upload.wikimedia.org/wikipedia/en/0/0d/Homer_Simpson_2006.png"
  }}
/>

      <p><strong>Ocupación:</strong> {character.occupation || 'No especificada'}</p>
      <p><strong>Estado:</strong> {character.status || 'Desconocido'}</p>
      <p><strong>Género:</strong> {character.gender || 'N/A'}</p>

      {character.phrases && character.phrases.length > 0 && (
        <div className="phrases">
          <h3>Frases icónicas:</h3>
          <ul>
            {character.phrases.map((p, i) => (
              <li key={i}>“{p}”</li>
            ))}
          </ul>
        </div>
      )}

      <Link to="/characters" className="btn">← Volver a Personajes</Link>
    </section>
  )
}
