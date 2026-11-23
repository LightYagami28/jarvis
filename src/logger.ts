/** Logging strutturato in formato JSON line, senza dipendenze esterne. */

/** Livelli di gravità supportati, dal più verboso al più grave. */
export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const LEVEL_WEIGHT: Record<LogLevel, number> = { debug: 10, info: 20, warn: 30, error: 40 };

/** Un singolo evento di log serializzato. */
export interface LogRecord {
  /** Timestamp ISO 8601. */
  timestamp: string;
  level: LogLevel;
  message: string;
  /** Contesto strutturale opzionale (senza segreti). */
  context?: Record<string, unknown>;
}

/** Chiavi i cui valori vengono sempre sostituiti prima della serializzazione. */
const SENSITIVE_KEY = /(token|secret|password|passphrase|authorization|apikey|api_key|seed)/i;
const REDACTED = '[REDACTED]';

/**
 * Restituisce una copia dell'oggetto con le chiavi sensibili oscurate, in modo
 * ricorsivo. Nessun valore sensibile viene mai scritto nei log.
 */
export function redactSensitive(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(redactSensitive);
  if (value !== null && typeof value === 'object') {
    const result: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) {
      result[key] = SENSITIVE_KEY.test(key) ? REDACTED : redactSensitive(item);
    }
    return result;
  }
  return value;
}

/** Versione tipizzata di {@link redactSensitive} per i contesti di log. */
function redactContext(context: Record<string, unknown>): Record<string, unknown> {
  return redactSensitive(context) as Record<string, unknown>;
}

/** Scrive una riga JSON per evento. Sostituibile nei test. */
export type LogSink = (line: string) => void;

/** Logger minimale con filtro per livello e contesto ereditabile. */
export class Logger {
  private readonly minLevel: LogLevel;
  private readonly sink: LogSink;
  private readonly context: Record<string, unknown>;

  constructor(
    minLevel: LogLevel = 'info',
    sink: LogSink = (line) => console.log(line),
    context: Record<string, unknown> = {},
  ) {
    this.minLevel = minLevel;
    this.sink = sink;
    this.context = context;
  }

  /** Crea un logger figlio che eredita livello, sink e contesto. */
  child(context: Record<string, unknown>): Logger {
    return new Logger(this.minLevel, this.sink, { ...this.context, ...context });
  }

  debug(message: string, context: Record<string, unknown> = {}): void {
    this.emit('debug', message, context);
  }

  info(message: string, context: Record<string, unknown> = {}): void {
    this.emit('info', message, context);
  }

  warn(message: string, context: Record<string, unknown> = {}): void {
    this.emit('warn', message, context);
  }

  error(message: string, context: Record<string, unknown> = {}): void {
    this.emit('error', message, context);
  }

  private emit(level: LogLevel, message: string, context: Record<string, unknown>): void {
    if (LEVEL_WEIGHT[level] < LEVEL_WEIGHT[this.minLevel]) return;
    const merged = { ...this.context, ...context };
    const record: LogRecord = {
      timestamp: new Date().toISOString(),
      level,
      message,
      ...(Object.keys(merged).length ? { context: redactContext(merged) } : {}),
    };
    this.sink(JSON.stringify(record));
  }
}

/** Logger predefinito, con livello minimo `info`. */
export const logger = new Logger();
