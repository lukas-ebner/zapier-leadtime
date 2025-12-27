'use strict';

const BASE_URL = 'https://leadtime.app/api/public';

/**
 * Generic request helper
 * @param {object} z - Zapier platform object
 * @param {string} method - HTTP method
 * @param {string} endpoint - API endpoint (relative to BASE_URL)
 * @param {object} data - Request data (params for GET, body for others)
 * @returns {Promise} Response data
 */
const makeRequest = async (z, method, endpoint, data = {}) => {
  const options = {
    method,
    url: `${BASE_URL}${endpoint}`,
  };

  if (method === 'GET') {
    options.params = data;
  } else {
    options.body = data;
  }

  const response = await z.request(options);
  return response.data;
};

/**
 * API helper functions
 */
module.exports = {
  BASE_URL,
  makeRequest,
  
  // Convenience methods
  get: (z, endpoint, params) => makeRequest(z, 'GET', endpoint, params),
  post: (z, endpoint, body) => makeRequest(z, 'POST', endpoint, body),
  put: (z, endpoint, body) => makeRequest(z, 'PUT', endpoint, body),
  patch: (z, endpoint, body) => makeRequest(z, 'PATCH', endpoint, body),
  delete: (z, endpoint) => makeRequest(z, 'DELETE', endpoint),
};

