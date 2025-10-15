import React from 'react'
import { Link } from 'react-router-dom'

export default function CharacterCard({ character, index }) {
  return (
    <div className="card">
      <img src={character.image} alt={character.character} className="card-img" />
      <h3>{character.character}</h3>
      <p>"{character.quote}"</p>
      <Link to={`/character/${index}`} className="btn">View Details</Link>

    </div>
  )
}
