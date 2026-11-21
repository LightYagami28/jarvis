/** Configurazione tipizzata e validata per JARVIS. */

/** Errore sollevato quando una variabile d'ambiente obbligatoria è assente o non valida. */
export class ConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ConfigError';
  }
}

/** Valori di configurazione risolti e pronti per l'uso. */
export interface JarvisConfig {
  /** Nome mostrato all'avvio. */
  name: string;
  /** Cartella che contiene il database SQLite. */
  dataDir: string;
  /** Percorso del vault da indicizzare; vuoto disattiva l'indicizzazione. */
  vaultPath: string;
  /** URL del server Ollama. */
  ollamaUrl: string;
  /** Modello locale usato per le risposte. */
  ollamaModel: string;
  /** Identificatori degli utenti ammessi nei futuri connettori. */
  allowedUsers: string[];
  /** Parola di attivazione del futuro listener vocale. */
  wakeWord: string;
}

const DEFAULTS = {
  name: 'Jarvis',
  dataDir: './data',
  ollamaUrl: 'http://127.0.0.1:11434',
  ollamaModel: 'qwen2.5:7b',
  wakeWord: 'Sveglia Jarvis',
} as const;

function nonEmpty(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}

/**
 * Costruisce la configurazione da una qualsiasi mappa di variabili d'ambiente.
 * Funzione pura: può essere chiamata con un oggetto finto nei test.
 * @throws {ConfigError} se `OLLAMA_URL` non è un URL assoluto valido.
 */
export function loadConfig(env: NodeJS.ProcessEnv = process.env): JarvisConfig {
  const ollamaUrl = nonEmpty(env.OLLAMA_URL, DEFAULTS.ollamaUrl);
  try {
    new URL(ollamaUrl);
  } catch {
    throw new ConfigError(`OLLAMA_URL non è un URL valido: "${ollamaUrl}"`);
  }
  return {
    name: nonEmpty(env.JARVIS_NAME, DEFAULTS.name),
    dataDir: nonEmpty(env.JARVIS_DATA_DIR, DEFAULTS.dataDir),
    vaultPath: (env.JARVIS_VAULT_PATH ?? '').trim(),
    ollamaUrl,
    ollamaModel: nonEmpty(env.OLLAMA_MODEL, DEFAULTS.ollamaModel),
    allowedUsers: (env.JARVIS_ALLOWED_USERS ?? '')
      .split(',')
      .map((id) => id.trim())
      .filter(Boolean),
    wakeWord: nonEmpty(env.WAKE_WORD, DEFAULTS.wakeWord),
  };
}

/** Restituisce la configurazione dell'ambiente di processo corrente. */
export function getConfig(): JarvisConfig {
  return loadConfig(process.env);
}
