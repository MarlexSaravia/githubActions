import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { base } from "../styles/base";

interface InformacionPersonalProps {
  onVolver: () => void;
}

export default function InformacionPersonal({ onVolver }: InformacionPersonalProps) {
  return (
    <View style={base.container}>
      <View style={base.containerInterno}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onVolver} style={styles.botonVolver}>
            <Text style={styles.textoVolver}>‹ Volver</Text>
          </TouchableOpacity>
          <Text style={[base.titulos, { flex: 1, textAlign: "center", paddingRight: 60 }]}>
            Información Personal
          </Text>
        </View>

        <View style={base.linea} />

        <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          {/* Datos Personales */}
          <View style={styles.seccion}>
            <Text style={base.subtitulos}>Datos Personales</Text>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Nombre Completo</Text>
              <Text style={styles.valor}>Juan Pérez López</Text>
            </View>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>DNI</Text>
              <Text style={styles.valor}>72345678</Text>
            </View>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Fecha de Nacimiento</Text>
              <Text style={styles.valor}>15 de Marzo, 1990</Text>
            </View>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Género</Text>
              <Text style={styles.valor}>Masculino</Text>
            </View>
          </View>

          <View style={base.linea} />

          {/* Datos de Contacto */}
          <View style={styles.seccion}>
            <Text style={base.subtitulos}>Contacto</Text>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Teléfono</Text>
              <Text style={styles.valor}>+51 987 654 321</Text>
            </View>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Correo Electrónico</Text>
              <Text style={styles.valor}>juan.perez@sanfelipe.com</Text>
            </View>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Dirección</Text>
              <Text style={styles.valor}>Av. Los Álamos 456, San Isidro, Lima</Text>
            </View>
          </View>

          <View style={base.linea} />

          {/* Datos Laborales */}
          <View style={styles.seccion}>
            <Text style={base.subtitulos}>Información Laboral</Text>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Cargo</Text>
              <Text style={styles.valor}>Técnico de Mantenimiento</Text>
            </View>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Área</Text>
              <Text style={styles.valor}>Mantenimiento y Operaciones</Text>
            </View>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Código de Empleado</Text>
              <Text style={styles.valor}>EMP-2024-0125</Text>
            </View>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Fecha de Ingreso</Text>
              <Text style={styles.valor}>01 de Enero, 2024</Text>
            </View>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Supervisor</Text>
              <Text style={styles.valor}>Carlos Ramírez Torres</Text>
            </View>
          </View>

          <View style={{ height: 20 }} />
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  botonVolver: {
    padding: 10,
  },
  textoVolver: {
    fontSize: 18,
    color: "#0da3a4",
    fontWeight: "bold",
  },
  scrollContainer: {
    flex: 1,
    paddingHorizontal: 10,
  },
  seccion: {
    paddingVertical: 10,
  },
  campoContainer: {
    backgroundColor: "#172139",
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
  },
  etiqueta: {
    fontSize: 12,
    color: "#707e90",
    marginBottom: 5,
    fontWeight: "500",
  },
  valor: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "600",
  },
});
