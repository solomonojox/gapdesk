import { API_BASE_URL } from "/src/config/variablesProvider.js";

/**
 * Function to consume the API
 * @param {string} relativeEndpoint - The relative URL of the endpoint.
 * @param {string} method - The HTTP method (GET, POST, PUT, DELETE).
 * @param {Object} payload - The payload to be sent with the request (for POST, PUT).
 * @param {Object} routeParams - Object containing route parameters, if any.
 * @returns {Promise} - Returns a promise that resolves to the API response.
 */
async function ConsumeApi(relativeEndpoint, method = 'GET', payload = null, routeParams = {}) {
  // console.clear();
  var activityData = {};
  Object.keys(routeParams).forEach((key) => {
    const regex = new RegExp(`:${key}(,)?`, 'g');
    relativeEndpoint = relativeEndpoint.replace(regex, `${routeParams[key]}$1`);
  });

  const url = `${API_BASE_URL}${relativeEndpoint}`;
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  if (payload && (method === 'POST' || method === 'PUT')) {
    options.body = JSON.stringify(payload);
    activityData.payload = payload;
  }

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      console.log(await response.json());
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    var mainResponseFromApi = await response.json();
    activityData.endpoint = url;
    activityData.options = options;
    activityData.repsonseMetadata = response;
    activityData.responseFromApi = mainResponseFromApi;

    if (mainResponseFromApi.Status) {
      return mainResponseFromApi;
    }
    throw new Error(mainResponseFromApi.ResponseMessage);
  } catch (error) {
    console.error('Error consuming API:', error);
    throw error;
  } finally {
    console.log("API CONSUMPTION SUMMARY: ", activityData);
  }
}

export default ConsumeApi;
