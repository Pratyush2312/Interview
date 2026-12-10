import { useForm } from "react-hook-form";
import type { LoginUser, RegisterUser } from "../../../types/auth.type";
import { useAppDispatch } from "../../../app/hooks";
import { handleLoginThunk, handleRegisterThunk } from "../state/auth.action";
import { useNavigate } from "react-router";
const useAuth = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const loginForm = useForm<LoginUser>();

  const registerForm = useForm<RegisterUser>();

  const handleLogin = (data: LoginUser) => {
    try {
      dispatch(handleLoginThunk(data)).unwrap();
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
    }
  };
  const handleRegister = (data: RegisterUser) => {
    try {
      dispatch(handleRegisterThunk(data)).unwrap();
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
    }
  };

  return {
    loginForm,
    registerForm,
    handleLogin,
    handleRegister,
  };
};

export default useAuth;
