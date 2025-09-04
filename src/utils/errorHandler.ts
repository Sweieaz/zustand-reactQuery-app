import { AxiosError } from "axios";

type BackendResponse = { result?: number; message?: string };

export function handleErrorMessage(
  response?: BackendResponse,
  error?: AxiosError<{ message?: string }>
): string {
  // Handle backend result codes (custom API)
  if (response?.result) {
    switch (response.result) {
      case 200:
        return "Login successful!";
      case 401:
        return "Invalid login credentials.";
      case 403:
        return "You don’t have permission to access this account.";
      case 404:
        return "Account not found. Please check your details.";
      case 500:
        return "Server error. Please try again later.";
      default:
        return response.message || "Something went wrong. Please try again.";
    }
  }

  // Handle axios / network errors
  if (error?.response) {
    const status = error.response.status;
    switch (status) {
      case 401:
        return "Invalid login credentials.";
      case 403:
        return "Access denied. Contact your administrator.";
      case 404:
        return "Resource not found.";
      case 500:
        return "Internal server error. Please try again later.";
      default:
        return (
          error.response.data?.message || "An unexpected server error occurred."
        );
    }
  }

  if (error?.request) {
    return "Network error. Please check your internet connection.";
  }

  return "Unexpected error occurred. Please try again.";
}
