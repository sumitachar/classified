import axiosInstance from "./axiosInstance";

export const fetchModalData = async (slug, formData) => {
  try {
    const payload = {
      ...formData,
      slug, 
    };

    const response = await axiosInstance.post('/api/sitevisitandmodal', payload);
    return response.data.data || response.data;
  } catch (err) {
    console.error("Error fetching site image:", err);
    throw err;
  }
};
export const fetchLoanForm = async (formData) => {
  try {
    const payload = {
      ...formData
    };

    const response = await axiosInstance.post('/api/loan', payload);
    return response.data.data || response.data;
  } catch (err) {
    console.error("Error fetching site image:", err);
    throw err;
  }
};



export const fetchAboutCompany = async () => {
  try {
    const response = await axiosInstance.get('/api/about');
    return response.data.data || response.data;
  } catch (err) {
    console.error("Error fetching about:", err);
  }
};
export const fetchEventsCompany = async () => {
  try {
    const response = await axiosInstance.get('/api/events');
    return response.data.data || response.data;
  } catch (err) {
    console.error("Error fetching about:", err);
  }
};

export const fetchBlogCompany = async () => {
  try {
    const response = await axiosInstance.get('/api/blogs');
    return response.data.data || response.data;
  } catch (err) {
    console.error("Error fetching about:", err);
  }
};
export const fetchBlogDetailsCompany = async (id) => {
  // https://classified.royaldreamhouse.com/api/blogs/1
  try {
    const response = await axiosInstance.get(`/api/blogs/${id}`);
    return response.data;
  } catch (err) {
    console.error("Error fetching about:", err);
  }
};

export const fetchContactCompany = async (formData) => {
  try {
    const response = await axiosInstance.post('/api/contact', formData);
    return response.data.data || response.data;
  } catch (err) {
    console.error("Error sending contact form:", err);
    throw err; // optional: rethrow if you want the caller to handle it
  }
};


export const fetchCareerCompany = async (formData) => {
  console.log("📦 FormData Contents:");
  for (let [key, value] of formData.entries()) {
    console.log(`${key}:`, value);
  }

  try {
    const response = await axiosInstance.post('/api/career', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.data || response.data;
  } catch (err) {
    console.error("❌ Error submitting career form:", err);
    throw err;
  }
};




