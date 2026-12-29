// src/api/homeApi.js

import axiosInstance from "./axiosInstance";

export const fetchHomeSliderProperties = async (slug, category) => {
  // console.log("fetchHomeSliderProperties",slug, category)
  const params = {
    slug: slug,
    category: category || undefined,
  };

  const response = await axiosInstance.get('/api/property', { params });
  return response.data.data || response.data;
};

export const fetchFeaturedProperties = async () => {
  const response = await axiosInstance.get('/api/property?slug=featured');
  return response.data.data || response.data;
};

export const fetchRecentviews = async (ids) => {
  const params = new URLSearchParams();

  ids.forEach(id => params.append('id[]', id));

  const response = await axiosInstance.get('/api/property-recentlyview', {
    params,
  });

  return response.data.data || response.data;
};

export const fetchOurDevelopers = async () => {
  const response = await axiosInstance.get('/api/clients');
  return response.data.data || response.data;
};

export const fetchProductDetails = async (id) => {
  const response = await axiosInstance.get(`/api/property-details/${id}`)
  return response.data.data || response.data;
}

export const fetchGoogleMapDetails = async (id) => {
  const response = await axiosInstance.get(`/api/get_map_details/${id}`)
  return response.data;
}

export const fetchRelatedProject = async (id) => {
  const response = await axiosInstance.get(`/api/related-property/${id}`)
  // console.log("fetchGoogleMapDetails",response.data)
  return response.data.related_properties;
}

// export const fetchFilteredProperties = async () => {
//   const response = await axiosInstance.get('/api/property');
//   return response.data.data || response.data;
// };
export const fetchFilteredProperties = async (page) => {
  // console.log("fetchFilteredProperties",page)
    const response = await axiosInstance.get(`/api/allproperty/${page}`);
    return response.data || [];
};
export const fetchReview = async () => {
  // console.log("fetchFilteredProperties",page)
    const response = await axiosInstance.get('/api/reviews');
    return response.data || [];
};

export const fetchOurDeveloper = async () => {
  // console.log("fetchFilteredProperties",page)
    const response = await axiosInstance.get('/api/esdeveloper');
    return response.data || [];
};


// Add more functions as needed
