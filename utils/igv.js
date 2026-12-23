// Lógica de negocio: funciones puras, sin dependencias de React Native

export const TASA_IGV = 0.18; // 18 %

export function aNumero(texto) {
  return parseFloat(String(texto).replace(',', '.'));
}

export function validarMonto(montoTxt) {
  if (String(montoTxt).trim() === '') {
    return { ok: false, error: 'Ingresa un monto.' };
  }
  const monto = aNumero(montoTxt);
  if (isNaN(monto)) {
    return { ok: false, error: 'El monto debe ser un número válido.' };
  }
  if (monto <= 0) {
    return { ok: false, error: 'El monto debe ser mayor que cero.' };
  }
  return { ok: true, monto };
}

// Calcula base imponible, IGV y total.
// Si incluyeIGV = true, el monto ingresado ya trae el IGV incluido.
// Si incluyeIGV = false, el monto es la base imponible.
export function calcularIGV(monto, incluyeIGV) {
  if (incluyeIGV) {
    const total = monto;
    const base = total / (1 + TASA_IGV);
    const igv = total - base;
    return { base, igv, total };
  }
  const base = monto;
  const igv = base * TASA_IGV;
  const total = base + igv;
  return { base, igv, total };
}

export function formatearSoles(valor) {
  return valor.toFixed(2);
}