import React, {useState, useEffect} from 'react'
import { useParams } from 'react-router-dom'
import { ApiClient } from '../Axios/ApiClient'
import ProductList from '../Components/ProductList/ProductList'

function Search() {
	const {title} = useParams()
	const [box, setBox] = useState([])

	async function getMealsByName() {
		try {
			const res = await ApiClient.get(`/search.php?s=${title}`)
			setBox(res.data.meals)

		} catch (error) {
			console.log(error);
			
		}
	}

	useEffect(() => {
		getMealsByName()
	},[title]) 

	console.log(box);
	

	return (
		<div>
			<ProductList list={box} />
		</div>

	)
}

export default Search
