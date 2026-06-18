import { useCallback, useEffect, useRef, useState } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
export function useChat() {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [sending, setSending] = useState(false);
    const clientRef = useRef(null);
    const messageIdsRef = useRef(new Set());
    const addMessage = useCallback((message) => {
        if (messageIdsRef.current.has(message.id)) {
            return;
        }
        messageIdsRef.current.add(message.id);
        setMessages((prev) => [...prev, message]);
    }, []);
    useEffect(() => {
        let cancelled = false;
        async function loadHistory() {
            try {
                const response = await fetch('/api/messages');
                if (!response.ok) {
                    throw new Error('Não foi possível carregar o histórico');
                }
                const data = await response.json();
                if (!cancelled) {
                    messageIdsRef.current = new Set(data.map((m) => m.id));
                    setMessages(data);
                    setError(null);
                }
            }
            catch {
                if (!cancelled) {
                    setError('Não foi possível carregar o histórico');
                }
            }
            finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }
        loadHistory();
        const client = new Client({
            webSocketFactory: () => new SockJS('/ws/chat'),
            reconnectDelay: 3000,
            onConnect: () => {
                client.subscribe('/topic/messages', (frame) => {
                    const message = JSON.parse(frame.body);
                    addMessage(message);
                });
            },
        });
        client.activate();
        clientRef.current = client;
        return () => {
            cancelled = true;
            client.deactivate();
            clientRef.current = null;
        };
    }, [addMessage]);
    const sendMessage = useCallback(async (userName, text) => {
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
            const message = await response.json();
            addMessage(message);
        }
        catch {
            setError('Não foi possível enviar a mensagem');
        }
        finally {
            setSending(false);
        }
    }, [addMessage]);
    return { messages, loading, error, sending, sendMessage };
}
