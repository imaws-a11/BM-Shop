export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function formatCompactNumber(number: number): string {
  if (number >= 1000000) {
    return (number / 1000000).toFixed(1).replace('.', ',') + 'M';
  }
  if (number >= 1000) {
    return (number / 1000).toFixed(1).replace('.', ',') + 'mil';
  }
  return number.toString();
}

export function generateRandomId(prefix: string = 'id'): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
}

export function generatePixCode(amount: number, orderId: string): string {
  const cleanAmount = amount.toFixed(2);
  return `00020126580014br.gov.bcb.pix0136bmshop-secure-escrow-payment-${orderId}520400005303986540${cleanAmount.length.toString().padStart(2, '0')}${cleanAmount}5802BR5925BM SHOP BRUMADINHO PAGAMENTOS6010BRUMADINHO62070503***6304${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
}

export function generateTrackingCode(): string {
  const letters = 'MG';
  const digits = Math.floor(100000000 + Math.random() * 900000000);
  return `BM${digits}${letters}`;
}

export function calculateShippingEstimate(cep: string): { price: number; days: number; carrier: string } {
  const cleanCep = cep.replace(/\D/g, '');
  if (!cleanCep || cleanCep.length < 8) {
    return { price: 11.9, days: 3, carrier: 'BM Log Express Brumadinho' };
  }
  const firstDigit = parseInt(cleanCep[0], 10);
  if (firstDigit <= 3) {
    return { price: 8.5, days: 2, carrier: 'BM Log Rápido (MG)' };
  } else if (firstDigit <= 6) {
    return { price: 15.5, days: 4, carrier: 'Correios Sedex' };
  } else {
    return { price: 21.9, days: 5, carrier: 'Loggi Transportes' };
  }
}
