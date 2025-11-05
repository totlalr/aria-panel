import { Outlet, useNavigate } from "react-router-dom";
import { Toolbar, Box, Avatar, Button } from "@mui/material";
import Ariana from "../assets/ariana-second-logo.png";
import { useEffect, useState } from "react";
import axiosInstance from "../services/axiosInstance";
import LogoutIcon from "@mui/icons-material/Logout";
import { toast } from "react-toastify";
import { AppBarStyled, DashboardSideBox, Logo, SideMainBox } from "./style";
import type { User } from "../utils/dashboard";
import ConfirmDialog from "../components/Dialog";

function DashboardLayout() {
  const [users, setUsers] = useState<User>();
  const [loading, setLoading] = useState<boolean>(true);
  const [open, setOpen] = useState<boolean>(false);

  const navigate = useNavigate();

  const handleClickOpen: () => void = () => {
    setOpen(true);
  };

  const handleClose: () => void = () => {
    setOpen(false);
  };

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axiosInstance.get("staff/current_user/", {});
        setUsers(response.data);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleLogout = async (): Promise<void> => {
    try {
      const response = await axiosInstance.delete(`staff/auth/`);
      if (response && response.status === 200) {
        toast.success("success logout");
        localStorage.removeItem("token");
        navigate("/login");
      }
    } catch (error) {}
  };

  return (
    <Box display="flex" height="100vh">
      <DashboardSideBox width="16.6667%">
        <SideMainBox>
          {loading ? (
            "loading"
          ) : (
            <>
              <Avatar
                alt="Remy Sharp"
                src={users?.avatar}
                sx={{ width: 64, height: 64, marginTop: "20px" }}
              />
              <p style={{ fontWeight: 500, fontSize: "14px" }}>
                {users && users?.first_name}
              </p>
            </>
          )}
        </SideMainBox>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            marginBottom: "20px",
          }}
        >
          <Button
            sx={{ width: "90%" }}
            color="error"
            variant="contained"
            startIcon={<LogoutIcon />}
            onClick={handleClickOpen}
          >
            Logout
          </Button>

          <ConfirmDialog
            open={open}
            onClose={handleClose}
            onConfirm={handleLogout}
            cancelText="cancel"
            confirmText="Log out"
            description="Are you sureyou want sign out of your account?"
            title="Log out"
          />
        </Box>
      </DashboardSideBox>

      <Box
        flexGrow={1}
        display="flex"
        flexDirection="column"
        sx={{
          background: "white",
        }}
      >
        <AppBarStyled position="static">
          <Toolbar>
            <Logo src={Ariana} alt="Ariana Labs Logo" />
          </Toolbar>
        </AppBarStyled>

        <Box flexGrow={1} p={3}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}

export default DashboardLayout;
