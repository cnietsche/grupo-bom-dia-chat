import { useCallback, useEffect, useRef, useState } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import type { ChatMessage } from '../types';
import { lastCreatedAt, mergeMessages } from '../utils/messages';

const SYNC_INTERVAL_MS = 1000;

async function fetchMessages(after?: string | null): Promise<ChatMessage[]> {
  const url = after
    ? `/api/messages?after=${encodeURIComponent(after)}`
    : '/api/messages';
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Não foi possível carregar as mensagens');
  }
  return response.json();
}

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const messagesRef = useRef<ChatMessage[]>([]);
  const messageIdsRef = useRef<Set<string>>(new Set());

  const applyMessages = useCallback((updater: (prev: ChatMessage[]) => ChatMessage[]) => {
    setMessages((prev) => {
      const next = updater(prev);
      messagesRef.current = next;
      messageIdsRef.current = new Set(next.map((m) => m.id));
      return next;
    });
  }, []);

  const addMessage = useCallback((message: ChatMessage) => {
    applyMessages((prev) => mergeMessages(prev, [message]));
  }, [applyMessages]);

  const syncMessages = useCallback(async () => {
    try {
      const after = lastCreatedAt(messagesRef.current);
      const incoming = await fetchMessages(after);
      if (incoming.length > 0) {
        applyMessages((prev) => mergeMessages(prev, incoming));
      }
      setError(null);
    } catch {
      setError('Não foi possível sincronizar as mensagens');
    }
  }, [applyMessages]);

  useEffect(() => {
    let cancelled = false;

    async function loadHistory() {
      try {
        const data = await fetchMessages();
        if (!cancelled) {
          applyMessages(() => data);
          setError(null);
        }
      } catch {
        if (!cancelled) {
          setError('Não foi possível carregar o histórico');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadHistory();

    const client = new Client({
      webSocketFactory: () => new SockJS('/ws/chat'),
      reconnectDelay: 3000,
      heartbeatIncoming: 10000,
      heartbeatOutgoing: 10000,
      onConnect: () => {
        client.subscribe('/topic/messages', (frame) => {
          const message: ChatMessage = JSON.parse(frame.body);
          addMessage(message);
        });
      },
    });

    client.activate();

    const syncInterval = window.setInterval(() => {
      void syncMessages();
    }, SYNC_INTERVAL_MS);

    return () => {
      cancelled = true;
      window.clearInterval(syncInterval);
      client.deactivate();
    };
  }, [addMessage, applyMessages, syncMessages]);

  const sendMessage = useCallback(async (userName: string, text: string) => {
    setSending(true);
    setError(null);
    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userName, message: text }),
      });
      if (!response.ok) {
        throw new Error('Não foi possível enviar a mensagem');
      }
      const message: ChatMessage = await response.json();
      addMessage(message);
    } catch {
      setError('Não foi possível enviar a mensagem');
    } finally {
      setSending(false);
    }
  }, [addMessage]);

  return { messages, loading, error, sending, sendMessage };
}
