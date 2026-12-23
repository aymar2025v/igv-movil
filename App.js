import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Switch,
} from 'react-native';
import Campo from './components/Campo';
import Boton from './components/Boton';
import { COLORES, ESPACIOS } from './utils/tema';
import {
  TASA_IGV,
  validarMonto,
  calcularIGV,
  formatearSoles,
} from './utils/igv';

export default function App() {
  const [monto, setMonto] = useState('');
  const [incluyeIGV, setIncluyeIGV] = useState(false);
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState('');

  const calcular = () => {
    const validacion = validarMonto(monto);
    if (!validacion.ok) {
      setError(validacion.error);
      setResultado(null);
      return;
    }
    const r = calcularIGV(validacion.monto, incluyeIGV);
    setError('');
    setResultado({ ...r, incluyeIGV });
  };

  const limpiar = () => {
    setMonto('');
    setResultado(null);
    setError('');
  };

  const cambiarSwitch = (valor) => {
    setIncluyeIGV(valor);
    setResultado(null);
    setError('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.pantalla}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.contenido}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.titulo}>Calculadora de IGV</Text>
          <Text style={styles.subtitulo}>
            Tasa aplicada: {Math.round(TASA_IGV * 100)} %
          </Text>

          <Campo
            etiqueta={incluyeIGV ? 'Monto con IGV incluido' : 'Monto sin IGV'}
            valor={monto}
            onCambio={setMonto}
            placeholder="Ej. 100.00"
            unidad="S/"
            teclado="decimal-pad"
            maxLength={10}
          />

          <View style={styles.switchRow}>
            <View style={styles.switchTexto}>
              <Text style={styles.switchEtiqueta}>
                El monto ya incluye IGV
              </Text>
              <Text style={styles.switchAyuda}>
                {incluyeIGV
                  ? 'Se descontará el IGV del monto ingresado.'
                  : 'Se agregará el IGV al monto ingresado.'}
              </Text>
            </View>
            <Switch
              value={incluyeIGV}
              onValueChange={cambiarSwitch}
              trackColor={{ false: COLORES.borde, true: COLORES.primario }}
              thumbColor="#ffffff"
              accessibilityLabel="El monto ya incluye IGV"
              accessibilityState={{ checked: incluyeIGV }}
            />
          </View>

          {error !== '' && <Text style={styles.error}>{error}</Text>}

          <View style={styles.filaBotones}>
            <Boton titulo="Limpiar" tipo="secundario" onPress={limpiar} />
            <Boton titulo="Calcular" onPress={calcular} />
          </View>

          {resultado && (
            <View style={styles.tarjeta}>
              <View style={styles.filaResultado}>
                <Text style={styles.resultadoEtiqueta}>Base imponible</Text>
                <Text style={styles.resultadoValor}>
                  S/ {formatearSoles(resultado.base)}
                </Text>
              </View>

              <View style={styles.separador} />

              <View style={styles.filaResultado}>
                <Text style={styles.resultadoEtiqueta}>IGV ({Math.round(TASA_IGV * 100)} %)</Text>
                <Text style={styles.resultadoValor}>
                  S/ {formatearSoles(resultado.igv)}
                </Text>
              </View>

              <View style={styles.separador} />

              <View style={styles.filaResultado}>
                <Text style={styles.resultadoTotalEtiqueta}>Total</Text>
                <Text style={styles.resultadoTotalValor}>
                  S/ {formatearSoles(resultado.total)}
                </Text>
              </View>

              <Text style={styles.tarjetaDetalle}>
                {resultado.incluyeIGV
                  ? `El monto de S/ ${formatearSoles(resultado.total)} ya incluía el IGV.`
                  : `Al monto de S/ ${formatearSoles(resultado.base)} se le agregó el IGV.`}
              </Text>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORES.fondo },
  pantalla: { flex: 1 },
  contenido: {
    padding: ESPACIOS.xl,
    paddingTop: ESPACIOS.xxl + ESPACIOS.lg,
    alignItems: 'center',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: COLORES.textoPrincipal,
  },
  subtitulo: {
    fontSize: 14,
    color: COLORES.textoTerciario,
    marginBottom: ESPACIOS.xl,
    textAlign: 'center',
  },
  switchRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORES.superficie,
    borderWidth: 1,
    borderColor: COLORES.borde,
    borderRadius: 10,
    padding: ESPACIOS.md + 2,
    marginBottom: ESPACIOS.lg,
    gap: ESPACIOS.md,
  },
  switchTexto: { flex: 1 },
  switchEtiqueta: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORES.textoPrincipal,
    marginBottom: 2,
  },
  switchAyuda: {
    fontSize: 12,
    color: COLORES.textoTerciario,
  },
  error: {
    width: '100%',
    color: COLORES.peligro,
    fontSize: 14,
    marginBottom: ESPACIOS.md,
  },
  filaBotones: {
    width: '100%',
    flexDirection: 'row',
    gap: ESPACIOS.md,
  },
  tarjeta: {
    width: '100%',
    backgroundColor: COLORES.superficie,
    borderWidth: 2,
    borderColor: COLORES.primario,
    borderRadius: 14,
    padding: ESPACIOS.xl,
    marginTop: ESPACIOS.xl,
  },
  filaResultado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingVertical: ESPACIOS.sm,
  },
  resultadoEtiqueta: {
    fontSize: 15,
    color: COLORES.textoSecundario,
  },
  resultadoValor: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORES.textoPrincipal,
  },
  resultadoTotalEtiqueta: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORES.textoPrincipal,
  },
  resultadoTotalValor: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORES.primario,
  },
  separador: {
    height: 1,
    backgroundColor: COLORES.secundario,
  },
  tarjetaDetalle: {
    fontSize: 12,
    color: COLORES.textoTerciario,
    textAlign: 'center',
    marginTop: ESPACIOS.md,
    fontStyle: 'italic',
  },
});