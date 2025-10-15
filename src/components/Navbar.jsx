import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="navbar">
      <h1>API de Los Simpsons</h1>
      <nav>
        <NavLink to="/" end>Inicio</NavLink>
        <NavLink to="/characters">Personajes</NavLink>
        <NavLink to="/episodes">Episodios</NavLink>
        <NavLink to="/locations">Lugares</NavLink>
      </nav>
    </header>
  )
}
