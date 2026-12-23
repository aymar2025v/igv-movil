import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { COLORES, ESPACIOS } from '../utils/tema';

export default function Campo({
  etiqueta,
  valor,
  onCambio,
  placeholder,
  unidad,
  teclado = 'decimal-pad',
  maxLength = 6,
}) {
  return (
    <View style={styles.grupo}>
      <Text style={styles.etiqueta}>{etiqueta}</Text>
      <View style={styles.fila}>
        <TextInput
          style={styles.input}
          value={valor}
          onChangeText={onCambio}
          placeholder={placeholder}
          placeholderTextColor={COLORES.placeholder}
          keyboardType={teclado}
          maxLength={maxLength}
          accessibilityLabel={etiqueta}
        />
        {unidad ? <Text style={styles.unidad}>{unidad}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grupo: { width: '100%', marginBottom: ESPACIOS.lg },
  etiqueta: {
    fontSize: 14,
    color: COLORES.textoSecundario,
    marginBottom: ESPACIOS.xs + 2,
    fontWeight: '600',
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACIOS.sm + 2,
  },
  input: {
    flex: 1,
    backgroundColor: COLORES.superficie,
    borderWidth: 1,
    borderColor: COLORES.borde,
    borderRadius: 10,
    paddingHorizontal: ESPACIOS.md + 2,
    paddingVertical: ESPACIOS.md,
    fontSize: 18,
    color: COLORES.textoPrincipal,
  },
  unidad: {
    minWidth: 48,
    textAlign: 'right',
    fontSize: 16,
    color: COLORES.textoTerciario,
  },
});