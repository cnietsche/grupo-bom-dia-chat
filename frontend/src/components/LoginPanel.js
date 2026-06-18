import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
export function LoginPanel({ onEnter }) {
    const [name, setName] = useState('');
    function handleSubmit(event) {
        event.preventDefault();
        const trimmed = name.trim();
        if (!trimmed) {
            return;
        }
        onEnter(trimmed);
    }
    return (_jsxs("div", { className: "panel login-panel", children: [_jsx("h1", { children: "Grupo Bom Dia Chat" }), _jsx("p", { className: "subtitle", children: "Informe seu nome para entrar na conversa" }), _jsxs("form", { onSubmit: handleSubmit, children: [_jsx("label", { htmlFor: "userName", children: "Seu nome" }), _jsx("input", { id: "userName", type: "text", value: name, onChange: (e) => setName(e.target.value), placeholder: "Digite seu nome", autoFocus: true, maxLength: 100 }), _jsx("button", { type: "submit", disabled: !name.trim(), children: "Entrar" })] })] }));
}
