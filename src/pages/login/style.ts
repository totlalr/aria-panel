import { Box, Container, Paper } from "@mui/material";
import { styled } from "@mui/system";

export const Logo = styled("img")({
  width: "100px",
});

export const LoginBox = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  maxWidth: 350,
  width: "100%",
  textAlign: "left",
  borderRadius: "16px",
  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
}));

export const MainBox = styled(Box)(() => ({
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "#f5f7fa",
}));

export const MainContainer = styled(Container)(() => ({
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "#f5f7fa",
}));

export const ImageBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
}));
