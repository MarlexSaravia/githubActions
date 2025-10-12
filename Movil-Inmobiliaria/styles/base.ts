import { StyleSheet } from "react-native";

export const base = StyleSheet.create({

// Estilos para los contenedores
  container: {
    flex: 1,
    backgroundColor: "#0e1628",
  },
  containerInterno: {
    flex: 1,
    backgroundColor: "#0b1220",
    borderRadius: 10,
    margin: 5,
    padding: 5,
  },
  Aprobado: {
    backgroundColor: "#034b38",
    borderRadius: 30,
    marginBottom: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 20,
    width: 90
  },
  Pendiente: {
    backgroundColor: "#ab7640ff",
    borderRadius: 30,
    marginBottom: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 20,
    width: 90
  },
  Rechazado: {
    backgroundColor: "#921b1bff",
    borderRadius: 30,
    marginBottom: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 20,
    width: 90
  },
  contenedorNaranja: {
    backgroundColor: "#d97706",
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 20,
  },

// Estilos para los textos
  titulos: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
    paddingTop: 20,
    textAlign: "center",
    paddingLeft: 20,
  },
  
  subtitulos: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
    paddingTop: 10,
    paddingLeft: 20,
  },

  textoSimple: {
    fontSize: 12,
    color: "#707e90",
  },

  textoSimpleBlanco: {
    fontSize: 12,
    color: "#fff",
  },

// Estilos para las lineas divisorias
  linea: {
  borderBottomColor: "#172139ff",
  borderBottomWidth: 1,
  marginVertical: 10,
  },

// Estilos para los botones
  botones_Principal: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
    backgroundColor: "#0da3a4",
    borderRadius: 10,
    padding: 5,
  },
});