import { FormEvent, useEffect, useRef, useState } from 'react';
import { useChat } from '../hooks/useChat';
import { colorForUser } from '../utils/usernameColor';
import { AppBrand } from './AppBrand';

interface ChatRoomProps {
  userName: string;
  onLeave: () => void;
}

export function ChatRoom({ userName, onLeave }: ChatRoomProps) {
  const { messages, loading, error, sending, sendMessage } = useChat();
  const [text, setText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || sending) {
      return;
    }
    await sendMessage(userName, trimmed);
    setText('');
  }

  return (
    <div className="panel chat-panel">
      <header className="chat-header">
        <div>
          <AppBrand size="compact" />
          <p className="user-info">
            Você está como <strong style={{ color: colorForUser(userName) }}>{userName}</strong>
          </p>
        </div>
        <button type="button" className="secondary" onClick={onLeave}>
          Sair
        </button>
      </header>

      <div className="messages" aria-live="polite">
        {loading && <p className="status">Carregando mensagens...</p>}
        {!loading && messages.length === 0 && (
          <p className="status">Nenhuma mensagem ainda. Seja o primeiro a falar!</p>
        )}
        {messages.map((msg) => (
          <div key={msg.id} className="message">
            <span className="message-author" style={{ color: colorForUser(msg.userName) }}>
              {msg.userName}
            </span>
            <p className="message-text">{msg.message}</p>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {error && <p className="error">{error}</p>}

      <form className="message-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Digite sua mensagem..."
          disabled={loading || sending}
        />
        <button type="submit" disabled={loading || sending || !text.trim()}>
          Enviar
        </button>
      </form>
    </div>
  );
}
