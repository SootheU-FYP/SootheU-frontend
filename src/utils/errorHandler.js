export const getApiErrorMessage = (error, fallback = 'Something went wrong') => {
  const data = error?.response?.data;

  if (!data) {
    return error?.message || fallback;
  }

  if (data.error?.message) {
    const message = data.error.message;
    return typeof message === 'string' ? message : JSON.stringify(message);
  }

  if (typeof data.detail === 'string') {
    return data.detail;
  }

  if (typeof data.message === 'string') {
    return data.message;
  }

  return fallback;
};

export const handleApiError = (error) => {
  if (error.response) {
    switch (error.response.status) {
      case 400:
        console.error('Bad Request:', getApiErrorMessage(error));
        break;
      case 401:
        console.error('Unauthorized:', getApiErrorMessage(error));
        break;
      case 403:
        console.error('Forbidden:', getApiErrorMessage(error));
        break;
      case 404:
        console.error('Resource Not Found');
        break;
      case 500:
        console.error('Server Error:', getApiErrorMessage(error));
        break;
      default:
        console.error(getApiErrorMessage(error));
    }
  } else if (error.request) {
    console.error('Network Error — is the backend running?');
  } else {
    console.error(error.message);
  }
};
