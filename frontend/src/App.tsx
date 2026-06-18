import { useState } from 'react';
import { ChatRoom } from './components/ChatRoom';
import { LoginPanel } from './components/LoginPanel';

const STORAGE_KEY = 'chat-user-name';

function App() {
  const [userName, setUserName] = useState<string | null>(() => {
    return sessionStorage.getItem(STORAGE_KEY);
  });

  function handleEnter(name: string) {
    sessionStorage.setItem(STORAGE_KEY, name);
    setUserName(name);
  }

  function handleLeave() {
    sessionStorage.removeItem(STORAGE_KEY);
    setUserName(null);
  }

  return (
    <main className="app">
      {userName ? (
        <ChatRoom userName={userName} onLeave={handleLeave} />
      ) : (
        <LoginPanel onEnter={handleEnter} />
      )}
    </main>
  );
}

export default App;
