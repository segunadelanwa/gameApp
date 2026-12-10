import { useState } from "react";

const useAlert = () => {
  const [openAlert, setOpenAlert] = useState(false);

  const AlertHandler = () => {
    setOpenAlert(true);
  };

  const AlertClose = () => {
    setOpenAlert(false);
  };

  return {
    openAlert,
    AlertHandler,
    AlertClose,
  };
};

export default useAlert;