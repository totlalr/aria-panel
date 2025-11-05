import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";

function AuthLayout() {
  return (
    <Box>
      <Outlet />
    </Box>
  );
}

export default AuthLayout;
