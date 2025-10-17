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
  botonActivo: {
  backgroundColor: '#0ea4a3', // El color verde/turquesa para el botón seleccionado
  borderWidth: 1,
  borderColor: '#0ea4a3',
},
botonInactivo: {
  backgroundColor: '#172139', // Un color más oscuro para los botones no seleccionados
  borderWidth: 1,
  borderColor: 'transparent',
},
detalleRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingVertical: 12,
  borderBottomWidth: 1,
  borderBottomColor: '#1f2937',
},
detalleLabel: {
  color: '#9ca3af',
  fontSize: 16,
},
detalleValor: {
  color: '#ffffff',
  fontSize: 16,
  fontWeight: '600',
  flex: 1,
  textAlign: 'right',
  marginLeft: 10,
},
botonDesplegable: {
  backgroundColor: '#172139',
  borderRadius: 10,
  padding: 12,
  marginVertical: 10,
  marginHorizontal: 15,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
},
textoDesplegableActivo: {
  color: '#0ea4a3', // Color turquesa para resaltar
  fontWeight: 'bold',
  fontSize: 14,
},
modalOverlay: {
  flex: 1,
  backgroundColor: 'rgba(0, 0, 0, 0.7)',
  justifyContent: 'center',
  alignItems: 'center',
},
modalContainer: {
  backgroundColor: '#1f2937', // Un gris oscuro
  borderRadius: 15,
  padding: 10,
  width: '80%',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.25,
  shadowRadius: 4,
  elevation: 5,
},
modalOpcion: {
  paddingVertical: 15,
  borderBottomWidth: 1,
  borderBottomColor: '#374151',
},
modalTextoOpcion: {
  color: '#fff',
  textAlign: 'center',
  fontSize: 16,
},
});