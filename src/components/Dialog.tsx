import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Slide,
} from "@mui/material";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import type { TransitionProps } from "@mui/material/transitions";

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & { children: React.ReactElement },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export interface ConfirmDialogProps {
  open: boolean;
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onClose: () => void;
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title = "Are you sure?",
  description = "Do you want to continue?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onClose,
}) => {
  return (
    <Dialog
      open={open}
      slots={{
        transition: Transition,
      }}
      fullWidth
      maxWidth="xs"
      keepMounted
      onClose={onClose}
      aria-describedby="alert-dialog-slide-description"
    >
      <DialogTitle sx={{ textAlign: "center" }}>
        <ErrorOutlineIcon sx={{ width: 40, height: 40, color: "#0a1128" }} />
        <p
          style={{
            padding: 0,
            margin: 0,
            fontSize: "14px",
            fontWeight: 600,
          }}
        >
          {title}
        </p>
      </DialogTitle>

      <DialogContent>
        <DialogContentText
          id="alert-dialog-slide-description"
          sx={{ textAlign: "center" }}
        >
          {description}
        </DialogContentText>
      </DialogContent>

      <DialogActions>
        <Button
          fullWidth
          variant="contained"
          sx={{
            color: "#0a1128",
            border: "1px solid #0a1128 !important",
            backgroundColor: "transparent",
            "&:hover": { backgroundColor: "transparent" },
            borderRadius: "8px",
            textTransform: "none",
            fontSize: "16px",
            py: 1,
          }}
          onClick={onConfirm}
        >
          {confirmText}
        </Button>

        <Button
          fullWidth
          variant="contained"
          sx={{
            backgroundColor: "#0a1128",
            "&:hover": { backgroundColor: "#1b2a5e" },
            borderRadius: "8px",
            textTransform: "none",
            fontSize: "16px",
            py: 1,
          }}
          onClick={onClose}
        >
          {cancelText}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmDialog;
