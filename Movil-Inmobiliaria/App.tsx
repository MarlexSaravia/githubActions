import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View } from "react-native";
import { base } from "./styles/base";
import { UserProvider } from "./contexts/UserContext";

import Inicio from "./screens/Inicio";
import Historial from "./screens/Historial";
import Perfil from "./screens/Perfil";
import Icon from "react-native-vector-icons/Ionicons";
import InicioIcono from "./assets/icons/InicioIcon";
import UserIcono from "./assets/icons/UserIcon";
import ListIcono from "./assets/icons/ListIcon";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <UserProvider>
      <View style={base.container}>
        <NavigationContainer>
        <View style={base.containerInterno}>





        {/* Menu de navegación Inferior */}
          <Tab.Navigator
            screenOptions={{
              headerShown: false,
              tabBarStyle: { backgroundColor: "#0e1628" },
              tabBarActiveBackgroundColor: "#0ea4a3",
              tabBarInactiveBackgroundColor: "#0e1628",
              tabBarActiveTintColor: "#fff", 
              tabBarInactiveTintColor: "#888",
            }}
          >
            <Tab.Screen 
              name="Inicio"
              component={Inicio}
              options={{
                tabBarIcon: ({ color, size }) => (
                  <InicioIcono color={color} size={size} />
                ),
              }}
              />
            <Tab.Screen 
              name="Historial" 
              component={Historial} 
              options={{
                tabBarIcon: ({ color, size }) => (
                  <ListIcono color={color} size={size} />
                ),
              }}
            />
            <Tab.Screen 
            name="Perfil" 
            component={Perfil} 
            options={{
                tabBarIcon: ({ color, size }) => (
                  <UserIcono color={color} size={size} />
                ),
              }}
            />
          </Tab.Navigator>

        </View>
      </NavigationContainer>
    </View>
    </UserProvider>
  );
}
