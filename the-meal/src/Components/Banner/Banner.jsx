import React from 'react'
import './Banner.css'

function Banner() {
	return (
		<div>
			<div className='listDiv'>
				<div>
					<img
						src='https://www.themealdb.com/images/meal-icon.png'
						alt=''
						className='listImage'
					/>
				</div>

				<div>
					<h1>Welcome to TheMealDB</h1>
					<p>
						Welcome to TheMealDB: An open, crowd-sourced database of recipes
						from around the world. We offer a free recipe API for anyone wanting
						to use it, with additional premium features if required.
					</p>
					<button>Free API</button>
					<button>Go Premium</button>
					<p>
						Click above to upgrade the free Recipe API to premium for $10
						lifetime one-off Currently 93 supporters.
					</p>
				</div>

				<div>
					<a href=''>
						<img
							src='https://www.themealdb.com/images/meal-icon.png'
							alt=''
							className='listImage'
						/>
					</a>
				</div>
			</div>
		</div>
	)
}

export default Banner
