import { useAppDispatch, useAppSelector } from "../app/hooks/hooks";

import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { setError } from "../app/store/uiSlice";

export default function ErrorSnackbar() {
  const error = useAppSelector((state) => state.ui.error);
  const dispatch = useAppDispatch();

  const handleClose = (
    _event?: React.SyntheticEvent | Event | null,
    reason?: string,
  ) => {
    if (reason === "clickaway") return;
    dispatch(setError(null));
  };

  return (
    <Snackbar
      open={error !== null}
      autoHideDuration={6000}
      onClose={handleClose}
    >
      <Alert
        onClose={() => handleClose(null)}
        severity="error"
        sx={{ width: "100%" }}
      >
        {error}
      </Alert>
    </Snackbar>
  );
}
