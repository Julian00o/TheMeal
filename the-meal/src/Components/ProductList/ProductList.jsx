import React from 'react'
import './List.css'
import Card from '../Card/Card'

function ProductList({ list }) {
	return (
		<section className='productSection'>
			<div className='list'>
				{list?.map(item => (
					<Card key={item.idMeal} data={item} />
				))}
			</div>
		</section>
	)
}

export default ProductList

