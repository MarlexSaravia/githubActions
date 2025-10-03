import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View } from "react-native";
import { base } from "./styles/base";

import Inicio from "./screens/Inicio";
import Historial from "./screens/Historial";
import Perfil from "./screens/Perfil";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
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
            <Tab.Screen name="Inicio" component={Inicio} />
            <Tab.Screen name="Historial" component={Historial} />
            <Tab.Screen name="Perfil" component={Perfil} />
          </Tab.Navigator>

        </View>
      </NavigationContainer>
    </View>
  );
}
