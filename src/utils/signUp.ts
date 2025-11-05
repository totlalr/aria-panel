import * as yup from "yup";

export const signUpSchema = yup.object({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  userName: yup.string().required("user name is required"),
  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Please confirm your password"),
});

export type SignUpFormValues = {
  firstName: string;
  lastName: string;
  userName: string;
  password: string;
  confirmPassword: string;
  profileImage?: FileList | null;
};
