import React from 'react'
import './Flag.css'
import { flags } from '../../data/List'
import { Link } from 'react-router-dom'
const API_IMAGE = "https://www.themealdb.com/images/icons/flags/big/64" 

function Flag() {
	return (
		<div className='flag'>
			{
				flags.map((item) => (
					<Link to={`/country/${item.title}`}>
					<img src={`${API_IMAGE}/${item.image}.png`} alt='' />
					</Link>
				))
			}
		</div>
	)
}

export default Flag
