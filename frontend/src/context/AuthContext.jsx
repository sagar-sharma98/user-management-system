import { createContext, useContext, useEffect, useState } from "react";
import apiClient, {
  clearSessionData,
  getAccessToken,
  getRefreshToken,
  saveOnlyUserData,
  saveSessionData,
} from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshMyProfile = async () => {
    const myProfileResponse = await apiClient.get("/auth/me");
    setUser(myProfileResponse.data.data);
    saveOnlyUserData(myProfileResponse.data.data);
    return myProfileResponse.data.data;
  };

  const refreshTokenLogin = async () => {
    const refreshToken = getRefreshToken();

    if (!refreshToken) {
      throw new Error("Refresh token is missing");
    }

    const refreshResponse = await apiClient.post("/auth/refresh", { refreshToken });
    saveSessionData(refreshResponse.data.data);
    setUser(refreshResponse.data.data.user);
    return refreshResponse.data.data.user;
  };

  const loadUserData = async () => {
    try {
      if (!getAccessToken()) {
        setIsLoading(false);
        return;
      }

      await refreshMyProfile();
    } catch (error) {
      try {
        await refreshTokenLogin();
        await refreshMyProfile();
      } catch (refreshError) {
        clearSessionData();
        setUser(null);
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadUserData();
  }, []);

  const loginUser = async (loginFormData) => {
    const response = await apiClient.post("/auth/login", loginFormData);
    saveSessionData(response.data.data);
    setUser(response.data.data.user);
    return response.data.data.user;
  };

  const signupAdminUser = async (signupFormData) => {
    const response = await apiClient.post("/auth/signup-admin", signupFormData);
    saveSessionData(response.data.data);
    setUser(response.data.data.user);
    return response.data.data.user;
  };

  const logoutUser = async () => {
    try {
      const refreshToken = getRefreshToken();
      if (refreshToken) {
        await apiClient.post("/auth/logout", { refreshToken });
      }
    } catch (error) {
      console.log("Logout api skipped");
    } finally {
      clearSessionData();
      setUser(null);
    }
  };

  const updateUserInState = (updatedUser) => {
    setUser(updatedUser);
    saveOnlyUserData(updatedUser);
  };

  const authValue = {
    user,
    isLoading,
    loginUser,
    signupAdminUser,
    logoutUser,
    refreshMyProfile,
    updateUserInState,
  };

  return <AuthContext.Provider value={authValue}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
