import { getHotelBySlug } from "../services/hotel.js"
import { createOne, deleteOne, getAll, getOne, updateOne } from "../utils/handlerFactory.js"
import { errorResponse, successResponse } from "../utils/responseHandler.js"

export const getAllHotels = getAll('hotel')

export const addHotel = createOne('hotel')

export const getHotel = getOne('hotel')

export const updateHotel = updateOne('hotel')

export const deleteHotel = deleteOne('hotel')




export const getHotelDetails = async (req, res, next) => {
    const { hotelSlug } = req.params
    const hotel = await getHotelBySlug(hotelSlug)
    if (!hotel) {
        return errorResponse(res, 404, 'Not hotel found with this slug')
    }

    return successResponse(res, 200, 'all hotel details', hotel)
}