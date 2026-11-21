import { expect, test } from 'vitest';
import { ConfigError, loadConfig } from '../src/config.js';

test('usa i valori predefiniti con un ambiente vuoto', () => {
  const config = loadConfig({});
  expect(config.name).toBe('Jarvis');
  expect(config.dataDir).toBe('./data');
  expect(config.ollamaUrl).toBe('http://127.0.0.1:11434');
  expect(config.ollamaModel).toBe('qwen2.5:7b');
  expect(config.vaultPath).toBe('');
  expect(config.allowedUsers).toEqual([]);
  expect(config.wakeWord).toBe('Sveglia Jarvis');
});

test('legge e ripulisce i valori presenti', () => {
  const config = loadConfig({
    JARVIS_NAME: '  Jarvis  ',
    JARVIS_DATA_DIR: '/tmp/dati',
    JARVIS_VAULT_PATH: ' /vault ',
    OLLAMA_MODEL: ' llama3 ',
    JARVIS_ALLOWED_USERS: ' 11, ,22 ,33 ',
    WAKE_WORD: '  Ehi Jarvis ',
  });
  expect(config.name).toBe('Jarvis');
  expect(config.dataDir).toBe('/tmp/dati');
  expect(config.vaultPath).toBe('/vault');
  expect(config.ollamaModel).toBe('llama3');
  expect(config.allowedUsers).toEqual(['11', '22', '33']);
  expect(config.wakeWord).toBe('Ehi Jarvis');
});

test('rifiuta un OLLAMA_URL non valido', () => {
  expect(() => loadConfig({ OLLAMA_URL: 'non-un-url' })).toThrow(ConfigError);
  expect(() => loadConfig({ OLLAMA_URL: 'ftp://solo-ftp.example' })).not.toThrow();
});
