import type { ChatMessage } from '../types';

export function mergeMessages(existing: ChatMessage[], incoming: ChatMessage[]): ChatMessage[] {
  if (incoming.length === 0) {
    return existing;
  }
  const map = new Map(existing.map((m) => [m.id, m]));
  for (const message of incoming) {
    map.set(message.id, message);
  }
  return Array.from(map.values()).sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
  );
}

export function lastCreatedAt(messages: ChatMessage[]): string | null {
  if (messages.length === 0) {
    return null;
  }
  return messages[messages.length - 1].createdAt;
}
