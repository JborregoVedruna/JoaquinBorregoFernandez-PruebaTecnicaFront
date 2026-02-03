import React, { createContext, useContext, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { type UserModel } from '../../../domain/model/UserModel';
import ApiRequestAdapter from '../../adapters/api/ApiRequestAdapter';
import type { Token } from '../../../domain/model/AccessToken';
import type { LoginRequestDTO } from '../../adapters/dto/AuthDTO';
import { MainConverter } from '../../adapters/converters/MainConverter';

interface AuthContextType {
  user: UserModel | null;
  login: (user: LoginRequestDTO) => void;
  logout: () => void;
  isAuthenticated: boolean;
  accessToken: Token | null;
  refreshToken: Token | null;
}

const apiRequestAdapter = new ApiRequestAdapter();

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser, removeUser] = useLocalStorage<UserModel | null>("user");
  const [accessToken, setAccessToken, removeAccessToken] = useLocalStorage<Token | null>("access_token");
  const [refreshToken, setRefreshToken, removeRefreshToken] = useLocalStorage<Token | null>("refresh_token");

  const login = (user: LoginRequestDTO) => {
    const userToLogin = MainConverter.loginToUserModel(user);
    apiRequestAdapter.login(userToLogin)
      .then((res) => {
        setAccessToken(res.access_token || null);
        setRefreshToken(res.refresh_token || null);
      })
      .catch((err) => console.log(err));
  };

  const logout = () => {
    removeUser();
    removeAccessToken();
    removeRefreshToken();
  };

  useEffect(() => {
    if (accessToken && !user) {
      apiRequestAdapter.getMyProfile()
        .then((userData) => {
          setUser(userData);
        })
        .catch((err) => console.log(err));
    }
  }, [accessToken]);

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated, accessToken, refreshToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
