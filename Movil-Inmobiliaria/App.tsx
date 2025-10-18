import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View } from "react-native";
import { base } from "./styles/base";
import { UserProvider } from "./contexts/UserContext";

import Inicio, { Gasto } from "./screens/Inicio";
import Historial from "./screens/Historial";
import Perfil from "./screens/Perfil";
import DetalleGasto from "./screens/DetalleGasto";

import InicioIcono from "./assets/icons/InicioIcon";
import UserIcono from "./assets/icons/UserIcon";
import ListIcono from "./assets/icons/ListIcon";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

interface Notificacion {
  id: number;
  tipo: "aprobado" | "pendiente" | "rechazado" | "info";
  titulo: string;
  mensaje: string;
  fecha: string;
  leido: boolean;
}

// Este componente anidado es la clave.
// Permite que la pestaña "Historial" tenga su propia navegación interna.
function HistorialStack({ gastos }: { gastos: Gasto[] }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false, // Ocultamos la cabecera del Stack para un look limpio
      }}
    >
      {/* La primera pantalla del stack es la lista del historial */}
      <Stack.Screen name="HistorialList">
        {(props) => <Historial {...props} gastos={gastos} />}
      </Stack.Screen>
      {/* La segunda pantalla es el detalle, a la que se navega desde la lista */}
      <Stack.Screen name="DetalleGasto" component={DetalleGasto} />
    </Stack.Navigator>
  );
}

export default function App() {
  // El estado de los gastos vive aquí, en el nivel más alto.
  const [gastos, setGastos] = useState<Gasto[]>([
    { id: "1", fecha: "2025-10-15", descripcion: "Almuerzo con proveedor", monto: "45.00", estado: "Aprobado", comprobante: "https://placehold.co/400x240/0ea4a3/ffffff?text=Comprobante" },
    { id: "2", fecha: "2025-10-13", descripcion: "Transporte a obra", monto: "15.00", estado: "Pendiente", comprobante: "https://placehold.co/400x240/f59e0b/ffffff?text=Comprobante" },
    { id: "3", fecha: "2025-10-10", descripcion: "Compra de tornillos", monto: "20.50", estado: "Rechazado", comprobante: "https://placehold.co/400x240/ef4444/ffffff?text=Comprobante" },
    { id: "4", fecha: "2025-10-15", descripcion: "Suministros de oficina", monto: "125.00", estado: "Aprobado", comprobante: "https://placehold.co/400x240/0ea4a3/ffffff?text=Comprobante" },
    { id: "5", fecha: "2025-10-14", descripcion: "Mantenimiento de vehículo", monto: "85.50", estado: "Pendiente", comprobante: "https://placehold.co/400x240/f59e0b/ffffff?text=Comprobante" },
  ]);

  const [notificaciones, setNotificaciones] = useState<Notificacion[]>([]);

    // La función para agregar gastos también está centralizada.
    const agregarGasto = (nuevoGasto: Gasto) => {
    const gastoConImagen = {
      ...nuevoGasto,
      comprobante:
        nuevoGasto.comprobante ||
        "https://placehold.co/400x240/64748b/ffffff?text=Sin+Imagen",
    };

    // Agregar gasto a la lista
    setGastos((prev) => [gastoConImagen, ...prev]);

    // Generar notificación automática
    const nuevaNotificacion: Notificacion = {
      id: Date.now(),
      tipo: "pendiente",
      titulo: "Nuevo gasto registrado",
      mensaje: `Se registró un nuevo gasto de S/. ${gastoConImagen.monto} (${gastoConImagen.descripcion}).`,
      fecha: "Hace unos segundos",
      leido: false,
    };

    setNotificaciones((prev) => [nuevaNotificacion, ...prev]);

    return gastoConImagen;
  };

  return (
  <UserProvider>
    <View style={base.container}>
      <NavigationContainer>
        <View style={base.containerInterno}>
          <Tab.Navigator
            screenOptions={{
              headerShown: false,
              tabBarStyle: { backgroundColor: "#0e1628", borderTopWidth: 0 },
              tabBarActiveBackgroundColor: "#0ea4a3",
              tabBarInactiveBackgroundColor: "#0e1628",
              tabBarActiveTintColor: "#fff",
              tabBarInactiveTintColor: "#888",
            }}
          >
            {/* La pantalla Inicio recibe la lista de gastos y la función para agregar uno nuevo */}
            <Tab.Screen
              name="Inicio"
              options={{
                tabBarIcon: ({ color, size }) => <InicioIcono color={color} size={size} />,
              }}
            >
              {(props) => <Inicio {...props} gastos={gastos} agregarGasto={agregarGasto} />}
            </Tab.Screen>

            {/* La pestaña Historial ahora renderiza el Stack Navigator, pasándole la lista de gastos */}
            <Tab.Screen
              name="Historial"
              options={{
                tabBarIcon: ({ color, size }) => <ListIcono color={color} size={size} />,
              }}
            >
              {() => <HistorialStack gastos={gastos} />}
            </Tab.Screen>

            <Tab.Screen
              name="Perfil"
              options={{
                tabBarIcon: ({ color, size }) => <UserIcono color={color} size={size} />,
              }}
            >
              {(props) => <Perfil {...props} gastos={gastos}/>}
            </Tab.Screen>

          </Tab.Navigator>
        </View>
      </NavigationContainer>
    </View>
    </UserProvider>
  );
}