import React from 'react'
import './Menu.css'
import { abc } from '../../data/MenuList'
import { Link } from 'react-router-dom'

function Menu() {
	return (
		<div className="menu">
			<h2 className="menu-title">Alphabet Menu</h2>
			<ul className="menu-list">
				{abc.map(item => (
					<Link to={`/letters/${item.title}`}>
					<li key={item.id} className="menu-item">
						{item.title}
					</li>
					</Link>
				))}
			</ul>
		</div>
	)
}

export default Menu

