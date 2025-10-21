import axios from 'axios'

export const ApiClient = axios.create({
	baseURL: "https://www.themealdb.com/api/json/v1/1"
})