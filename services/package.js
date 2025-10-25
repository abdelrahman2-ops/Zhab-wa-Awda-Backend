import Package from "../models/Package.js";

export const getAll = (filter) => {
    return Package.find(filter).populate('packageType', 'slug _id name').populate('country', 'slug _id name')
}

export const createOne = async (body) => {
    return Package.create(body)
}
export const getOneById = async (id ) => {
    return Package.findById(id)
}

export const updateOne = async (id, body ) => {
    return await Package.findByIdAndUpdate(id, body, {
        new: true,
    })
}
export const deleteOne = async (id ) => {
    return await Package.findByIdAndDelete(id)
}

export const getPackageBySlug = async (slug) => {
    return await Package.findOne({ slug })
}


export const getDistinctPackageTypeCountryIds = async (packageTypeId) => {
    return await Package.distinct('country',  { packageType: packageTypeId })
}


export const getAllCountryPackages = async (countryId, packageTypeId) => {
    return await Package.find({country: countryId, packageType: packageTypeId}).populate('country', 'name').select(' descText slug imageCover name price seo alt rate header country ')
}


export const getPackageInfo = async (packageSlug) => {
  return await Package.findOne({ slug: packageSlug })
    .populate({
      path: 'cities',
      select: 'imageCover slug name descText'
    })
    .populate({
      path: 'header.location',  
      select: 'name' 
    })
    .populate('packageType', 'name')
    .select('imageCover images name seo description itinerary packageType header rate descText price includes excludes cities');
};

export const getCityPackages = async (cityId) => {
    return await Package.find({ city: cityId}).populate('country', 'name').select('name descText imageCover price rate')
}