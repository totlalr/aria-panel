import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Box,
  Button,
  Link,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useState } from "react";
import Ariana from "../../assets/ariana.png";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../services/axiosInstance";
import { toast } from "react-toastify";
import { ImageBox, LoginBox, Logo, MainBox, MainContainer } from "./style";
import { loginSchema, type LoginFormValues } from "../../utils/login";

function Login() {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit: SubmitHandler<LoginFormValues> = async (data) => {
    try {
      const response = await axiosInstance.post("staff/auth/", {
        username: data.username,
        password: data.password,
      });
      if (response && response?.status === 200) {
        localStorage.setItem("token", response?.data?.token);
        toast.success("Login successful!");
        navigate("/dashboard");
      }
    } catch (error) {}
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <MainBox>
        <MainContainer>
          <LoginBox elevation={3}>
            <ImageBox>
              <Logo src={Ariana} alt="Ariana Labs Logo" />
            </ImageBox>

            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Login
            </Typography>

            <Typography variant="body2" color="text.secondary" mb={3}>
              Enter your username and password to login to your account.
            </Typography>

            <Box>
              <Typography
                variant="subtitle2"
                mb={1}
                sx={{
                  color: errors.username ? "#d32f2f" : "#000",
                  fontSize: "14px",
                }}
              >
                Username
              </Typography>
              <Controller
                name="username"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    placeholder="Please enter your username"
                    variant="outlined"
                    margin="dense"
                    error={!!errors.username}
                    helperText={errors.username?.message}
                    slotProps={{
                      input: {
                        sx: {
                          height: 42,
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
                    placeholder="Please enter your password"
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
                          height: 42,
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
                {isSubmitting ? "Logging in..." : "Login"}
              </Button>
            </Box>

            <Typography
              variant="body2"
              align="center"
              mt={3}
              color="text.secondary"
            >
              Don’t have an account?
              <Link
                href="#"
                underline="hover"
                fontWeight="medium"
                onClick={() => navigate("/register")}
              >
                Sign up
              </Link>
            </Typography>
          </LoginBox>
        </MainContainer>
      </MainBox>
    </form>
  );
}

export default Login;
