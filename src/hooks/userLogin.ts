import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { loginUser } from "../api/auth";
import { useAuthStore, type UserRole } from "../store/auth";
import { handleErrorMessage } from "../utils/errorHandler";
import type { LoginFormData, LoginResponse } from "../types/auth";

const userTypeToRole: Record<1 | 2, UserRole> = {
  1: "MIS_ADMIN",
  2: "PRIVATE_NETWORK",
};

export function useLogin(
  setErrorMessage: (msg: string) => void,
  setSuccessMessage: (msg: string) => void,
  reset: () => void
) {
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation<
    LoginResponse,
    AxiosError<{ message?: string }>,
    LoginFormData
  >({
    mutationFn: loginUser,
    onSuccess: (response) => {
      console.log("Login API response:", response);
      setErrorMessage("");
      setSuccessMessage("");

      if (response?.result === 200 && response.content) {
        const { loginName, token, userType } = response.content;

        if (token && loginName && userType) {
          const role = userTypeToRole[userType];
          setAuth(token, loginName, role);
        }

        setSuccessMessage("Login successful!");
        reset();
        const id = setTimeout(() => setSuccessMessage(""), 3000);
        return () => clearTimeout(id);
      } else {
        setErrorMessage(response.message || "Unexpected server response.");
      }
    },

    onError: (error) => {
      console.error("Login error:", error);
      setErrorMessage(handleErrorMessage(undefined, error));
    },
  });
}
