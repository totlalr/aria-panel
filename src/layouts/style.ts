import { AppBar, Box } from "@mui/material";
import { styled } from "@mui/system";

export const Logo = styled("img")({
  width: "118px",
  height: "30.45px",
});

export const DashboardSideBox = styled(Box)(() => ({
  backgroundColor: "#F1F5F9",
  borderRight: "1px solid #E2E8F0",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
}));

export const SideMainBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
}));

export const AppBarStyled = styled(AppBar)(() => ({
  background: "#F8FAFC",
  boxShadow: "none",
  borderBottom: "1px solid #E2E8F0",
}));
