import { jsx as _jsx } from "react/jsx-runtime";
import { useState } from 'react';
import { ChatRoom } from './components/ChatRoom';
import { LoginPanel } from './components/LoginPanel';
const STORAGE_KEY = 'chat-user-name';
function App() {
    const [userName, setUserName] = useState(() => {
        return sessionStorage.getItem(STORAGE_KEY);
    });
    function handleEnter(name) {
        sessionStorage.setItem(STORAGE_KEY, name);
        setUserName(name);
    }
    function handleLeave() {
        sessionStorage.removeItem(STORAGE_KEY);
        setUserName(null);
    }
    return (_jsx("main", { className: "app", children: userName ? (_jsx(ChatRoom, { userName: userName, onLeave: handleLeave })) : (_jsx(LoginPanel, { onEnter: handleEnter })) }));
}
export default App;
