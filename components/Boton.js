import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { COLORES, ESPACIOS } from '../utils/tema';

export default function Boton({
  titulo,
  onPress,
  tipo = 'primario',
  deshabilitado = false,
  pequeno = false,
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={deshabilitado}
      style={({ pressed }) => [
        styles.base,
        pequeno && styles.pequeno,
        tipo === 'primario' ? styles.primario : styles.secundario,
        pressed && styles.presionado,
        deshabilitado && styles.deshabilitado,
      ]}
      accessibilityRole="button"
      accessibilityLabel={titulo}
      accessibilityState={{ disabled: deshabilitado }}
    >
      <Text
        style={[
          styles.texto,
          pequeno && styles.textoPequeno,
          tipo === 'secundario' && styles.textoSecundario,
        ]}
      >
        {titulo}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  pequeno: {
    flex: 0,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  primario: { backgroundColor: COLORES.primario },
  secundario: { backgroundColor: COLORES.secundario },
  presionado: { opacity: 0.7 },
  deshabilitado: { opacity: 0.4 },
  texto: { color: '#ffffff', fontSize: 16, fontWeight: 'bold' },
  textoPequeno: { fontSize: 13 },
  textoSecundario: { color: COLORES.secundarioTexto },
});