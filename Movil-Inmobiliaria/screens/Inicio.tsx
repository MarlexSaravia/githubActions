import React from "react";
import { View, Text } from "react-native";
import { base } from "../styles/base";

export default function Inicio() {
  return (
    <View style={base.container}>
      <View style={base.containerInterno}>
          <Text style={base.titulos}>Mis Gastos</Text>
          <View style={base.linea} />
      </View>
    </View>
  );
}
