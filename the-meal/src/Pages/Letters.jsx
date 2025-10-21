import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import ProductList from '../Components/ProductList/ProductList'
import { ApiClient } from '../Axios/ApiClient'

function Letters() {
  const { text } = useParams()
  const [meals, setMeals] = useState([])

  async function getMealsByFlag() {
    try {
      const res = await ApiClient.get(`/search.php?f=${text}`)
      setMeals(res.data.meals || [])
    } catch (error) {
      console.error("Error fetching meals:", error)
    }
  }

  useEffect(() => {
    getMealsByFlag()
  }, [text]) // 🔹 добавили зависимость text

  return (
    <div>
      <ProductList list={meals} />
    </div>
  )
}

export default Letters
