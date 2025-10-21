import React, {useState, useEffect} from 'react'
import Banner from '../Components/Banner/banner'
import ProductList from '../Components/ProductList/ProductList'
import { ApiClient } from '../Axios/ApiClient'
import Flag from '../Components/Flag/Flag'
import Menu from '../Components/Menu/Menu'

function Home() {
	const [product, setProduct] = useState([])

	async function getMeals() {
		try{
			const res = await ApiClient.get("/search.php?s=a")
			console.log(res);
			setProduct(res.data.meals)
		} catch (error) {

			console.log(error);
			
		}
	}


	useEffect (() => {
		getMeals()
	}, [])



	return (
		<div>
			<Banner />
			<ProductList list={product}/>
			<Flag />
			<Menu />
		</div>
	)
}

export default Home
