import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import ProductList from '../Components/ProductList/ProductList'
import { ApiClient } from '../Axios/ApiClient'

function Country() {
	const {text} = useParams()
  const [meals, setMeals] =	useState ([])

	async function getMealsByFlag() {
		try {
			const res = await ApiClient.get(`/filter.php?a=${text}`)
			setMeals(res.data.meals)
		} catch (error) {
			console.log(error);
			
		}
	}

	useEffect(() => {
		getMealsByFlag()
	}, [])

	return (
		<div>
			<ProductList list={meals} />
		</div>
	)
}

export default Country
