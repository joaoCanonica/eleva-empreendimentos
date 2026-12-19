/**
 * Link do Google Maps por BUSCA DE ENDEREÇO (sem coordenada: geo ainda é 'aviso').
 * Nada de iframe nem script de mapa de terceiros na página.
 */
export function linkMapa(endereco: string): string {
  const q = endereco.replace(/\s+—\s+/g, ', ').replace(/\s+/g, ' ').trim();
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}
