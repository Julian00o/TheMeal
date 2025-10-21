import React, { useEffect, useState } from 'react'
import Eat from '../Components/Eat/Eat'
import { useParams } from 'react-router-dom'
import { ApiClient } from '../Axios/ApiClient'

function Info() {
  const { id } = useParams()
  const [meal, setMeal] = useState(null)

  async function getMealInfo() {
    try {
      const res = await ApiClient.get(`/lookup.php?i=${id}`)
      setMeal(res.data.meals ? res.data.meals[0] : null)
    } catch (error) {
      console.error("Error fetching meal info:", error)
    }
  }

  useEffect(() => {
    getMealInfo()
  }, [id])

  if (!meal) {
    return <p className="loading">Loading meal info...</p>
  }


  const ingredients = []
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]
    const measure = meal[`strMeasure${i}`]
    if (ingredient) {
      ingredients.push(`${ingredient} - ${measure}`)
    }
  }

  return (
     <div className="meal-info">
      <h1 className="meal-title">{meal.strMeal}</h1>
      <img src={meal.strMealThumb} alt={meal.strMeal} className="meal-image" />

      <div className="meal-details">
        <p><strong>Category:</strong> {meal.strCategory}</p>
        <p><strong>Area:</strong> {meal.strArea}</p>
      </div>

      <h3>Ingredients:</h3>
      <ul className="ingredients-list">
        {ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h3>Instructions:</h3>
      <p className="meal-instructions">{meal.strInstructions}</p>
    </div>
  )
}

export default Info

