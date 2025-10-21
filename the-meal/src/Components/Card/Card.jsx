import React from 'react'
import "./Card.css"
import { Link } from 'react-router-dom'

function Card({data}) {
	return (
		<Link to={`/info/${data.idMeal}`} className='card'>  
		<div>

		<div className='card'>
			<img src={data.strMealThumb} alt="" />
			<h3>{data.strMeal}</h3>
		</div>



		</div>
		</Link>
	)
}

export default Card
