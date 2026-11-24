export type ChatMessage = { role: 'system' | 'user' | 'assistant'; content: string };

export async function askLocal(messages: ChatMessage[]): Promise<string> {
  const base = process.env.OLLAMA_URL ?? 'http://127.0.0.1:11434';
  const model = process.env.OLLAMA_MODEL ?? 'qwen2.5:7b';
  const response = await fetch(`${base}/api/chat`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ model, messages, stream: false }), signal: AbortSignal.timeout(60000) });
  if (!response.ok) throw new Error(`Motore locale non disponibile (${response.status}). Avvia Ollama o configura un provider compatibile.`);
  const data = await response.json() as { message?: { content?: string } };
  return data.message?.content ?? 'Risposta vuota dal modello locale.';
}
