import { z } from "zod";

export const loginSchema = z.object({
  loginName: z.email(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  userType: z.union([z.literal(1), z.literal(2)]),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// export interface LoginResponse {
//   result: number;
//   token?: string;
//   userType?: 1 | 2;
//   loginName?: string;
//   message?: string;
// }

export interface LoginResponse {
  result: number;
  message: string;
  content?: {
    loginName: string;
    userId: string;
    misId: string;
    projectId: string;
    trainerId: string;
    token?: string;
    userType?: 1 | 2;
  };
  errors?: string[] | null;
}
