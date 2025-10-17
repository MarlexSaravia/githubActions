import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { base } from "../styles/base";

const DetalleGasto = ({ route, navigation }: any) => {
  const { gasto } = route.params;

  const getEstadoStyle = (estado: string) => {
    switch (estado) {
      case "Aprobado": return base.Aprobado;
      case "Pendiente": return base.Pendiente;
      case "Rechazado": return base.Rechazado;
    }
  };

  return (
    <View style={base.container}>
      <Text style={base.titulos}>Detalle del Gasto</Text>

      <View style={base.containerInterno}>
        <Text style={base.subtitulos}>Descripción:</Text>
        <Text style={base.textoSimpleBlanco}>{gasto.descripcion}</Text>

        <Text style={base.subtitulos}>Monto:</Text>
        <Text style={base.textoSimpleBlanco}>S/ {gasto.monto}</Text>

        <Text style={base.subtitulos}>Fecha:</Text>
        <Text style={base.textoSimpleBlanco}>{gasto.fecha}</Text>

        <View style={{ marginTop: 10, alignItems: "center" }}>
          <View style={getEstadoStyle(gasto.estado)}>
            <Text style={base.textoSimpleBlanco}>{gasto.estado}</Text>
          </View>
        </View>

        <View style={base.linea} />

        <Text style={base.subtitulos}>Comprobante:</Text>
        <Image
          source={{ uri: "https://via.placeholder.com/200x150" }}
          style={{ width: 200, height: 150, alignSelf: "center", borderRadius: 10 }}
        />

        <TouchableOpacity
          style={[base.botones_Principal, { marginTop: 20 }]}
          onPress={() => navigation.goBack()}
        >
          <Text style={base.textoSimpleBlanco}>Volver</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default DetalleGasto;
