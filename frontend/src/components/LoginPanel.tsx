import { FormEvent, useState } from 'react';
import { AppBrand } from './AppBrand';

interface LoginPanelProps {
  onEnter: (userName: string) => void;
}

export function LoginPanel({ onEnter }: LoginPanelProps) {
  const [name, setName] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      return;
    }
    onEnter(trimmed);
  }

  return (
    <div className="panel login-panel">
      <AppBrand />
      <p className="subtitle">Informe seu nome para entrar na conversa</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="userName">Seu nome</label>
        <input
          id="userName"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Digite seu nome"
          autoFocus
          maxLength={100}
        />
        <button type="submit" disabled={!name.trim()}>
          Entrar
        </button>
      </form>
    </div>
  );
}
