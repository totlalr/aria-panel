import { Box } from "@mui/material";
import { styled } from "@mui/system";

export const Logo = styled("img")({
  width: "100px",
  height: "70px",
});

export const MainBox = styled(Box)(() => ({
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
