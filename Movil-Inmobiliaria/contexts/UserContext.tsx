import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface UserData {
  // Datos Personales
  nombreCompleto: string;
  dni: string;
  fechaNacimiento: string;
  genero: string;

  // Contacto
  telefono: string;
  correo: string;
  direccion: string;

  // Información Laboral (no editable)
  cargo: string;
  area: string;
  codigoEmpleado: string;
  fechaIngreso: string;
  supervisor: string;

  // Foto de perfil
  fotoPerfil: string;
}

interface UserContextType {
  userData: UserData;
  updateUserData: (data: Partial<UserData>) => void;
  updateProfilePhoto: (photoUri: string) => void;
}

const defaultUserData: UserData = {
  nombreCompleto: "Juan Pérez López",
  dni: "72345678",
  fechaNacimiento: "15 de Marzo, 1990",
  genero: "Masculino",
  telefono: "+51 987 654 321",
  correo: "juan.perez@sanfelipe.com",
  direccion: "Av. Los Álamos 456, San Isidro, Lima",
  cargo: "Técnico de Mantenimiento",
  area: "Mantenimiento y Operaciones",
  codigoEmpleado: "EMP-2024-0125",
  fechaIngreso: "01 de Enero, 2024",
  supervisor: "Carlos Ramírez Torres",
  fotoPerfil: "https://via.placeholder.com/100",
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [userData, setUserData] = useState<UserData>(defaultUserData);

  const updateUserData = (newData: Partial<UserData>) => {
    setUserData(prevData => ({ ...prevData, ...newData }));
  };

  const updateProfilePhoto = (photoUri: string) => {
    setUserData(prevData => ({ ...prevData, fotoPerfil: photoUri }));
  };

  return (
    <UserContext.Provider value={{ userData, updateUserData, updateProfilePhoto }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser debe ser usado dentro de un UserProvider');
  }
  return context;
};
