export const handleApiError = (error) => {
  if (error.response) {
    // Server responded

    switch (error.response.status) {
      case 400:
        console.error('Bad Request');
        break;

      case 401:
        console.error('Unauthorized');
        break;

      case 403:
        console.error('Forbidden');
        break;

      case 404:
        console.error('Resource Not Found');
        break;

      case 500:
        console.error('Server Error');
        break;

      default:
        console.error(error.response.data?.message || 'Something went wrong');
    }
  } else if (error.request) {
    // No response received
    console.error('Network Error');
  } else {
    // Request setup issue
    console.error(error.message);
  }
};
