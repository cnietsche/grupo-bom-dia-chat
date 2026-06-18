import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { useChat } from '../hooks/useChat';
import { colorForUser } from '../utils/usernameColor';
export function ChatRoom({ userName, onLeave }) {
    const { messages, loading, error, sending, sendMessage } = useChat();
    const [text, setText] = useState('');
    const messagesEndRef = useRef(null);
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);
    async function handleSubmit(event) {
        event.preventDefault();
        const trimmed = text.trim();
        if (!trimmed || sending) {
            return;
        }
        await sendMessage(userName, trimmed);
        setText('');
    }
    return (_jsxs("div", { className: "panel chat-panel", children: [_jsxs("header", { className: "chat-header", children: [_jsxs("div", { children: [_jsx("h1", { children: "Grupo Bom Dia Chat" }), _jsxs("p", { className: "user-info", children: ["Voc\u00EA est\u00E1 como ", _jsx("strong", { style: { color: colorForUser(userName) }, children: userName })] })] }), _jsx("button", { type: "button", className: "secondary", onClick: onLeave, children: "Sair" })] }), _jsxs("div", { className: "messages", "aria-live": "polite", children: [loading && _jsx("p", { className: "status", children: "Carregando mensagens..." }), !loading && messages.length === 0 && (_jsx("p", { className: "status", children: "Nenhuma mensagem ainda. Seja o primeiro a falar!" })), messages.map((msg) => (_jsxs("div", { className: "message", children: [_jsx("span", { className: "message-author", style: { color: colorForUser(msg.userName) }, children: msg.userName }), _jsx("p", { className: "message-text", children: msg.message })] }, msg.id))), _jsx("div", { ref: messagesEndRef })] }), error && _jsx("p", { className: "error", children: error }), _jsxs("form", { className: "message-form", onSubmit: handleSubmit, children: [_jsx("input", { type: "text", value: text, onChange: (e) => setText(e.target.value), placeholder: "Digite sua mensagem...", disabled: loading || sending }), _jsx("button", { type: "submit", disabled: loading || sending || !text.trim(), children: "Enviar" })] })] }));
}
