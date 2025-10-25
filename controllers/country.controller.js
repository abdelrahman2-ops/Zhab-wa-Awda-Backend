import { getCountryBySlug } from "../services/country.js"
import { createOne, deleteOne, getAll, getOne, updateOne } from "../utils/handlerFactory.js"
import { successResponse, errorResponse } from "../utils/responseHandler.js"

export const getAllCountries = getAll('country')

export const addCountry = createOne('country')

export const getCountry = getOne('country')

export const updateCountry = updateOne('country')

export const deleteCountry = deleteOne('country')





export const getCountryDetails = async (req, res, next) => {
    const { countrySlug } = req.params
    const country = await getCountryBySlug(countrySlug)
    if (!country) {
        return errorResponse(res, 404, 'Not country found with this slug')
    }

    return successResponse(res, 200, 'all country details', country)
}