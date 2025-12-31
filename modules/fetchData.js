const axios = require('axios');

module.exports = async function fetchData(url) {
  const result = { data: null, isLoading: true, error: null };
  
  try {
    const response = await axios.get(url);
    result.data = response.data;
    result.isLoading = false;
  } catch (err) {
    result.error = err.message;
    result.isLoading = false;
  }
  
  return result;
};