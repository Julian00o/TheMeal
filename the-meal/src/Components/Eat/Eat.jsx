import React from 'react'
import './Eat.css'

function Eat() {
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

export default Eat
