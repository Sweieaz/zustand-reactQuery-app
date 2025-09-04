import { useState } from "react";
import { useForm, type FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { loginSchema, type LoginFormData } from "../types/auth";
import { useLogin } from "../hooks/userLogin";

function LoginPage() {
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { userType: 1 },
  });

  const { mutate, isPending } = useLogin(
    setErrorMessage,
    setSuccessMessage,
    reset
  );

  const onSubmit = (data: LoginFormData) => {
    mutate(data);
  };

  const onError = (error: FieldErrors<LoginFormData>) => {
    console.error("Validation errors:", error);
    setErrorMessage("Please fix the errors before submitting.");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow p-8">
        <h1 className="text-2xl font-semibold mb-6 text-center">Sign in</h1>

        <form onSubmit={handleSubmit(onSubmit, onError)} className="space-y-4">
          <div>
            <label
              htmlFor="loginName"
              className="block text-sm font-medium mb-1"
            >
              Email/Username
            </label>
            <input
              id="loginName"
              type="text"
              {...register("loginName")}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200 bg-gray-50"
            />
            {errors.loginName && (
              <p className="text-red-500 text-sm">{errors.loginName.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium mb-1"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              {...register("password")}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200 bg-gray-50"
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium">Role</label>
            <select
              className="w-full border rounded-lg p-2"
              {...register("userType", { valueAsNumber: true })}
            >
              <option value={1}>MIS Admin</option>
              <option value={2}>Private Network</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-savixGreen text-white py-2 rounded-lg bg-blue-500"
            disabled={isPending}
          >
            {isPending ? "Logging in..." : "Login"}
          </button>
        </form>

        {errorMessage && (
          <p className="text-red-500 text-sm mt-3">{errorMessage}</p>
        )}
        {successMessage && (
          <p className="text-green-500 text-sm mt-3">{successMessage}</p>
        )}
      </div>
    </div>
  );
}

export default LoginPage;
