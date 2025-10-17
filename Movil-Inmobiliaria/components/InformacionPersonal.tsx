import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Alert } from "react-native";
import { useState, useEffect } from "react";
import { base } from "../styles/base";
import { useUser } from "../contexts/UserContext";

interface InformacionPersonalProps {
  onVolver: () => void;
}

export default function InformacionPersonal({ onVolver }: InformacionPersonalProps) {
  const [editando, setEditando] = useState(false);
  const { userData, updateUserData } = useUser();

  // Estados para Datos Personales (editables)
  const [nombreCompleto, setNombreCompleto] = useState(userData.nombreCompleto);
  const [dni, setDni] = useState(userData.dni);
  const [fechaNacimiento, setFechaNacimiento] = useState(userData.fechaNacimiento);
  const [genero, setGenero] = useState(userData.genero);

  // Estados para Contacto (editables)
  const [telefono, setTelefono] = useState(userData.telefono);
  const [correo, setCorreo] = useState(userData.correo);
  const [direccion, setDireccion] = useState(userData.direccion);

  // Actualizar estados cuando cambian los datos del contexto
  useEffect(() => {
    setNombreCompleto(userData.nombreCompleto);
    setDni(userData.dni);
    setFechaNacimiento(userData.fechaNacimiento);
    setGenero(userData.genero);
    setTelefono(userData.telefono);
    setCorreo(userData.correo);
    setDireccion(userData.direccion);
  }, [userData]);

  const handleGuardar = () => {
    updateUserData({
      nombreCompleto,
      dni,
      fechaNacimiento,
      genero,
      telefono,
      correo,
      direccion,
    });
    Alert.alert("Éxito", "Los cambios han sido guardados correctamente");
    setEditando(false);
  };

  const handleCancelar = () => {
    // Revertir los cambios
    setNombreCompleto(userData.nombreCompleto);
    setDni(userData.dni);
    setFechaNacimiento(userData.fechaNacimiento);
    setGenero(userData.genero);
    setTelefono(userData.telefono);
    setCorreo(userData.correo);
    setDireccion(userData.direccion);
    setEditando(false);
  };

  return (
    <View style={base.container}>
      <View style={base.containerInterno}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onVolver} style={styles.botonVolver}>
            <Text style={styles.textoVolver}>‹ Volver</Text>
          </TouchableOpacity>
          <Text style={[base.titulos, { flex: 1, textAlign: "center" }]}>
            Información Personal
          </Text>
          {!editando && (
            <TouchableOpacity onPress={() => setEditando(true)} style={styles.botonEditar}>
              <Text style={styles.textoEditar}>Editar</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={base.linea} />

        <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          {/* Datos Personales */}
          <View style={styles.seccion}>
            <Text style={base.subtitulos}>Datos Personales</Text>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Nombre Completo</Text>
              {editando ? (
                <TextInput
                  style={styles.input}
                  value={nombreCompleto}
                  onChangeText={setNombreCompleto}
                  placeholderTextColor="#707e90"
                />
              ) : (
                <Text style={styles.valor}>{nombreCompleto}</Text>
              )}
            </View>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>DNI</Text>
              {editando ? (
                <TextInput
                  style={styles.input}
                  value={dni}
                  onChangeText={setDni}
                  keyboardType="numeric"
                  placeholderTextColor="#707e90"
                />
              ) : (
                <Text style={styles.valor}>{dni}</Text>
              )}
            </View>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Fecha de Nacimiento</Text>
              {editando ? (
                <TextInput
                  style={styles.input}
                  value={fechaNacimiento}
                  onChangeText={setFechaNacimiento}
                  placeholderTextColor="#707e90"
                />
              ) : (
                <Text style={styles.valor}>{fechaNacimiento}</Text>
              )}
            </View>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Género</Text>
              {editando ? (
                <TextInput
                  style={styles.input}
                  value={genero}
                  onChangeText={setGenero}
                  placeholderTextColor="#707e90"
                />
              ) : (
                <Text style={styles.valor}>{genero}</Text>
              )}
            </View>
          </View>

          <View style={base.linea} />

          {/* Datos de Contacto */}
          <View style={styles.seccion}>
            <Text style={base.subtitulos}>Contacto</Text>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Teléfono</Text>
              {editando ? (
                <TextInput
                  style={styles.input}
                  value={telefono}
                  onChangeText={setTelefono}
                  keyboardType="phone-pad"
                  placeholderTextColor="#707e90"
                />
              ) : (
                <Text style={styles.valor}>{telefono}</Text>
              )}
            </View>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Correo Electrónico</Text>
              {editando ? (
                <TextInput
                  style={styles.input}
                  value={correo}
                  onChangeText={setCorreo}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  placeholderTextColor="#707e90"
                />
              ) : (
                <Text style={styles.valor}>{correo}</Text>
              )}
            </View>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Dirección</Text>
              {editando ? (
                <TextInput
                  style={styles.input}
                  value={direccion}
                  onChangeText={setDireccion}
                  multiline
                  placeholderTextColor="#707e90"
                />
              ) : (
                <Text style={styles.valor}>{direccion}</Text>
              )}
            </View>
          </View>

          <View style={base.linea} />

          {/* Datos Laborales */}
          <View style={styles.seccion}>
            <Text style={base.subtitulos}>Información Laboral</Text>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Cargo</Text>
              <Text style={styles.valor}>{userData.cargo}</Text>
            </View>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Área</Text>
              <Text style={styles.valor}>{userData.area}</Text>
            </View>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Código de Empleado</Text>
              <Text style={styles.valor}>{userData.codigoEmpleado}</Text>
            </View>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Fecha de Ingreso</Text>
              <Text style={styles.valor}>{userData.fechaIngreso}</Text>
            </View>

            <View style={styles.campoContainer}>
              <Text style={styles.etiqueta}>Supervisor</Text>
              <Text style={styles.valor}>{userData.supervisor}</Text>
            </View>
          </View>

          {editando && (
            <View style={styles.botonesContainer}>
              <TouchableOpacity
                onPress={handleCancelar}
                style={[styles.boton, styles.botonCancelar]}
              >
                <Text style={styles.textoBoton}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleGuardar}
                style={[styles.boton, styles.botonGuardar]}
              >
                <Text style={styles.textoBoton}>Guardar</Text>
              </TouchableOpacity>
            </View>
          )}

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
  botonEditar: {
    padding: 10,
    backgroundColor: "#0da3a4",
    borderRadius: 8,
    paddingHorizontal: 15,
  },
  textoEditar: {
    fontSize: 14,
    color: "#fff",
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
  input: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "600",
    borderBottomWidth: 1,
    borderBottomColor: "#0da3a4",
    paddingVertical: 5,
  },
  botonesContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    gap: 10,
  },
  boton: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  botonCancelar: {
    backgroundColor: "#707e90",
  },
  botonGuardar: {
    backgroundColor: "#0da3a4",
  },
  textoBoton: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "bold",
  },
});
