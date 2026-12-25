'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createPortal } from 'react-dom';
export default function Modal({ isOpen, onClose, title, children }) {
    if (!isOpen)
        return null;
    const modalContent = (_jsxs("div", { className: "fixed inset-0 z-50 overflow-y-auto", children: [_jsx("div", { className: "fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity", onClick: onClose }), _jsx("div", { className: "flex min-h-full items-center justify-center p-4", children: _jsxs("div", { className: "relative w-full max-w-md transform rounded-xl bg-background-secondary border border-slate-700 p-6 shadow-xl transition-all", children: [_jsx("button", { onClick: onClose, className: "absolute top-4 right-4 text-slate-400 hover:text-slate-200 transition-colors", children: _jsx("svg", { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M6 18L18 6M6 6l12 12" }) }) }), title && (_jsx("h2", { className: "text-xl font-semibold text-slate-100 mb-4 pr-8", children: title })), children] }) })] }));
    if (typeof document === 'undefined')
        return null;
    return createPortal(modalContent, document.body);
}
