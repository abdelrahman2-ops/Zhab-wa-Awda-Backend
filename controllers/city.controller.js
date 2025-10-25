import Package from "../models/Package.js"
import { getCityBySlug } from "../services/city.js"
import { getCityPackages, getPackageBySlug } from "../services/package.js"
import { createOne, deleteOne, getAll, getOne, updateOne } from "../utils/handlerFactory.js"
import { successResponse } from "../utils/responseHandler.js"

export const getAllCities = getAll('city')

export const addCity = createOne('city')

export const getCity = getOne('city')

export const updateCity = updateOne('city')

export const deleteCity = deleteOne('city')



export const getCityDetails = async (req, res, next) => {
    const { citySlug } = req.params
    const city = await getCityBySlug(citySlug)
    if (!city) {
        return errorResponse(res, 404, "City not found");
    }
    const packages = await getCityPackages(city._id) 
    const apiKey = process.env.OPENWEATHER_API_KEY
    if (!apiKey) {
        return successResponse(res, 200, undefined, { ...city, ...packages })
    }
    const weather = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.name)}&appid=${apiKey}&units=metric&lang=ar`);
    const cityWeather = await weather.json()
    return successResponse(res, 200, undefined, {
        city: city.toObject(),
        packages: packages.map(p => p.toObject()),
        cityWeather
    })
}