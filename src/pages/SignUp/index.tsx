import React, { useState } from "react";
import {
  Avatar,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
  Link,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import Ariana from "../../assets/ariana.png";
import axiosInstance from "../../services/axiosInstance";
import { toast } from "react-toastify";
import { ImageBox, Logo, MainBox } from "./style";
import { signUpSchema, type SignUpFormValues } from "../../utils/signUp";

const SignUp: React.FC = () => {
  const navigate = useNavigate();
  const [preview, setPreview] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [confirmShowPassword, setConfrimPassword] = useState<boolean>(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: yupResolver(signUpSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      password: "",
      userName: "",
      confirmPassword: "",
      profileImage: null as FileList | null,
    },
  });

  const onSubmit: SubmitHandler<SignUpFormValues> = async (data) => {
    try {
      const formData = new FormData();
      formData.append("first_name", data.firstName);
      formData.append("last_name", data.lastName);
      formData.append("username", data.userName);
      formData.append("password", data.password);
      formData.append("confirm_password", data.confirmPassword);

      const avatarFile = data?.profileImage;

      if (avatarFile) {
        // @ts-ignore
        formData.append("avatar", avatarFile);
      }
      const response = await axiosInstance.post("staff/register/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response && response?.status === 201) {
        localStorage.setItem("token", response?.data?.token);
        toast.success("Login successful!");
        navigate("/dashboard");
      }
    } catch (error) {}
  };

  return (
    <MainBox>
      <Card
        sx={{
          width: "400px",
          p: 2,
          borderRadius: 3,
          boxShadow: 3,
          paddingBottom: 0,
          paddingTop: "5px",
        }}
      >
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <ImageBox>
              <Logo src={Ariana} alt="Ariana Labs Logo" />
            </ImageBox>

            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Sign Up
            </Typography>

            <Typography variant="body2" color="text.secondary" mb={3}>
              Enter your information to create an account.
            </Typography>

            <Stack
              spacing={2}
              alignItems="center"
              mb={2}
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                "&.MuiStack-root": {
                  border: "1px solid rgba(0, 0, 0, 0.23)",
                  borderRadius: "5px",
                  padding: "2%",
                  marginBottom: 0,
                },
              }}
            >
              <Avatar
                src={preview || undefined}
                sx={{ width: 40, height: 40 }}
              />
              <Controller
                name="profileImage"
                control={control}
                render={({ field }) => (
                  <>
                    <Button
                      variant="outlined"
                      component="label"
                      size="small"
                      sx={{
                        textTransform: "none",
                        "&.MuiButtonBase-root": {
                          marginTop: 0,
                        },
                      }}
                    >
                      Upload
                      <input
                        type="file"
                        hidden
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            field.onChange(file);
                            setPreview(URL.createObjectURL(file));
                          }
                        }}
                      />
                    </Button>
                    {errors.profileImage && (
                      <Typography
                        variant="caption"
                        color="error"
                        sx={{ mt: 0.5 }}
                      >
                        {errors.profileImage.message}
                      </Typography>
                    )}
                  </>
                )}
              />
            </Stack>

            <Stack
              spacing={2}
              sx={{
                "&>.MuiFormControl-root": {
                  marginTop: "7px",
                },
                "&>.MuiTypography-root": {
                  marginTop: "7px",
                },
              }}
            >
              <Typography
                variant="subtitle2"
                mb={1}
                sx={{
                  color: errors.firstName ? "#d32f2f" : "#000",
                  fontSize: "14px",
                }}
              >
                First Name
              </Typography>

              <Controller
                name="firstName"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    placeholder="Please enter your first name"
                    variant="outlined"
                    margin="dense"
                    error={!!errors.firstName}
                    helperText={errors.firstName?.message}
                    slotProps={{
                      input: {
                        sx: {
                          height: 38,
                          padding: "0 3px",
                          fontSize: 14,
                        },
                      },
                    }}
                  />
                )}
              />
              <Typography
                variant="subtitle2"
                mb={1}
                sx={{
                  color: errors.lastName ? "#d32f2f" : "#000",
                  fontSize: "14px",
                }}
              >
                Last Name
              </Typography>

              <Controller
                name="lastName"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    placeholder="Please enter your last name"
                    variant="outlined"
                    margin="dense"
                    error={!!errors.lastName}
                    helperText={errors.lastName?.message}
                    slotProps={{
                      input: {
                        sx: {
                          height: 38,
                          padding: "0 3px",
                          fontSize: 14,
                        },
                      },
                    }}
                  />
                )}
              />

              <Typography
                variant="subtitle2"
                mb={1}
                sx={{
                  color: errors.lastName ? "#d32f2f" : "#000",
                  fontSize: "14px",
                }}
              >
                User Name
              </Typography>

              <Controller
                name="userName"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    placeholder="Please enter user name"
                    variant="outlined"
                    margin="dense"
                    error={!!errors.userName}
                    helperText={errors.userName?.message}
                    slotProps={{
                      input: {
                        sx: {
                          height: 38,
                          padding: "0 3px",
                          fontSize: 14,
                        },
                      },
                    }}
                  />
                )}
              />

              <Typography
                variant="subtitle2"
                mt={2}
                mb={1}
                sx={{
                  color: errors.password ? "#d32f2f" : "#000",
                  fontSize: "14px",
                }}
              >
                Password
              </Typography>
              <Controller
                name="password"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    placeholder="Please enter password"
                    type={showPassword ? "text" : "password"}
                    variant="outlined"
                    margin="dense"
                    error={!!errors.password}
                    helperText={errors.password?.message}
                    slotProps={{
                      input: {
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              aria-label={
                                showPassword ? "Hide password" : "Show password"
                              }
                              onClick={() => setShowPassword((s) => !s)}
                              edge="end"
                              size="small"
                            >
                              {showPassword ? (
                                <VisibilityOff />
                              ) : (
                                <Visibility />
                              )}
                            </IconButton>
                          </InputAdornment>
                        ),
                        sx: {
                          height: 38,
                          padding: "0 3px",
                          fontSize: 14,
                        },
                      },
                    }}
                  />
                )}
              />

              <Typography
                variant="subtitle2"
                mt={2}
                mb={1}
                sx={{
                  color: errors.password ? "#d32f2f" : "#000",
                  fontSize: "14px",
                }}
              >
                confirm Password
              </Typography>
              <Controller
                name="confirmPassword"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    placeholder="Please enter confirm Password"
                    type={confirmShowPassword ? "text" : "password"}
                    variant="outlined"
                    margin="dense"
                    error={!!errors.confirmPassword}
                    helperText={errors.confirmPassword?.message}
                    slotProps={{
                      input: {
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              aria-label={
                                confirmShowPassword
                                  ? "Hide password"
                                  : "Show password"
                              }
                              onClick={() => setConfrimPassword((s) => !s)}
                              edge="end"
                              size="small"
                            >
                              {confirmShowPassword ? (
                                <VisibilityOff />
                              ) : (
                                <Visibility />
                              )}
                            </IconButton>
                          </InputAdornment>
                        ),
                        sx: {
                          height: 38,
                          padding: "0 3px",
                          fontSize: 14,
                        },
                      },
                    }}
                  />
                )}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  mt: 3,
                  backgroundColor: "#0a1128",
                  "&:hover": { backgroundColor: "#1b2a5e" },
                  borderRadius: "8px",
                  textTransform: "none",
                  fontSize: "16px",
                  py: 1,
                }}
              >
                {isSubmitting ? "Logging in..." : "register"}
              </Button>
            </Stack>
          </form>

          <Typography
            variant="body2"
            color="text.secondary"
            align="center"
            sx={{ mt: 2 }}
          >
            Already have an account?{" "}
            <Link
              component="button"
              onClick={() => navigate("/login")}
              underline="hover"
            >
              Sign in
            </Link>
          </Typography>
        </CardContent>
      </Card>
    </MainBox>
  );
};

export default SignUp;
