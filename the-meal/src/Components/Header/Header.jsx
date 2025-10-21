import React, {useState} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Header.css'

function Header() {
  const [text, setText] = useState("")
  const navigate = useNavigate()

  function handleGoSearch(e) {
    if(e.keyCode == 13) {
      navigate(`/search/${text}`)
      setText("")
    }
    
  }

  return (
    <header className="headerContainer">
      <div className="headerInner">
        <div className="logo">
          <img
            src="https://www.themealdb.com/images/logo.svg"
            alt="Site logo"
            className="logoImage"
          />
        </div>

        <nav className="navLinks">
          <Link to="/" className="navLink">Home</Link>
          <Link to="/about" className="navLink">About</Link>
					 <input
           value={text}
          type="text"
          placeholder="Search..."
          className="searchInput"
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleGoSearch}
        />
        </nav>

      </div>
    </header>
  )
}

export default Header

