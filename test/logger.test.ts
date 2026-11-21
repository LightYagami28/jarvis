import { expect, test } from 'vitest';
import { Logger, redactSensitive } from '../src/logger.js';

const lines: string[] = [];
const sink = (line: string) => lines.push(line);

test('scrive eventi JSON con livello e contesto', () => {
  lines.length = 0;
  const logger = new Logger('debug', sink, { componente: 'test' });
  logger.info('avviato', { conteggio: 2 });
  expect(lines).toHaveLength(1);
  const record = JSON.parse(lines[0]!);
  expect(record.level).toBe('info');
  expect(record.message).toBe('avviato');
  expect(record.context).toEqual({ componente: 'test', conteggio: 2 });
  expect(Number.isNaN(Date.parse(record.timestamp))).toBe(false);
});

test('filtra i livelli inferiori alla soglia', () => {
  lines.length = 0;
  const logger = new Logger('warn', sink);
  logger.debug('dettaglio');
  logger.info('info');
  logger.warn('attenzione');
  logger.error('errore');
  expect(lines).toHaveLength(2);
});

test('il logger figlio eredita e arricchisce il contesto', () => {
  lines.length = 0;
  const logger = new Logger('debug', sink, { a: 1 });
  logger.child({ b: 2 }).debug('Messaggio', { c: 3 });
  const record = JSON.parse(lines[0]!);
  expect(record.context).toEqual({ a: 1, b: 2, c: 3 });
});

test('oscura le chiavi sensibili in modo ricorsivo', () => {
  const result = redactSensitive({
    token: 'segreto',
    annidato: { api_key: 'chiave', password: 'pwd', normale: 'ok' },
    lista: [{ secret: 'x' }],
  });
  expect(result).toEqual({
    token: '[REDACTED]',
    annidato: { api_key: '[REDACTED]', password: '[REDACTED]', normale: 'ok' },
    lista: [{ secret: '[REDACTED]' }],
  });
});
