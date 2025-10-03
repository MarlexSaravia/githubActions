import React from "react";
import { View, Text } from "react-native";
import { base } from "../styles/base";

export default function Perfil() {
  return (
    <View style={base.container}>
      <View style={base.containerInterno}>
            <Text style={[base.titulos, {textAlign:"left"}]}>Perfil</Text>
      </View>
    </View>
  );
}