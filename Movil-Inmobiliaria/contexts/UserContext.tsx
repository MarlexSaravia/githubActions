import React, { createContext, useContext, useState, ReactNode } from "react";
import usuariosData from "../data/usuarios.json";

export interface UserData {
  id: number;
  usuario: string;
  password: string;
  nombre: string;
  rol: string;
  area: string;
  dni: string;
  edad: number;
  genero: string;
  telefono: string;
  correo: string;
  direccion: string;
  fotoPerfil?: string;
}

interface UserContextType {
  userData: UserData | null;
  isLoggedIn: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  updateUserData: (data: Partial<UserData>) => void;
  updateProfilePhoto: (photoUri: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = (username: string, password: string): boolean => {
    const user = (usuariosData as UserData[]).find(
      (u) => u.usuario === username && u.password === password
    );

    if (user) {
      setUserData({
        ...user,
        fotoPerfil:
          user.fotoPerfil ||
          "https://placehold.co/120x120/0ea4a3/ffffff?text=👤",
      });
      setIsLoggedIn(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUserData(null);
    setIsLoggedIn(false);
  };

  const updateUserData = (newData: Partial<UserData>) => {
    setUserData((prev) => (prev ? { ...prev, ...newData } : prev));
  };

  const updateProfilePhoto = (photoUri: string) => {
    setUserData((prev) =>
      prev ? { ...prev, fotoPerfil: photoUri } : prev
    );
  };

  return (
    <UserContext.Provider
      value={{
        userData,
        isLoggedIn,
        login,
        logout,
        updateUserData,
        updateProfilePhoto,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser debe ser usado dentro de un UserProvider");
  }
  return context;
};
