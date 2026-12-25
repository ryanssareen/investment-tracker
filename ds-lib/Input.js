import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { forwardRef } from 'react';
const Input = forwardRef(({ className = '', label, error, id, ...props }, ref) => {
    return (_jsxs("div", { className: "w-full", children: [label && (_jsx("label", { htmlFor: id, className: "block text-sm font-medium text-slate-300 mb-2", children: label })), _jsx("input", { ref: ref, id: id, className: `w-full px-4 py-3 bg-background-secondary border rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors ${error ? 'border-red-500' : 'border-slate-600'} ${className}`, ...props }), error && _jsx("p", { className: "mt-1 text-sm text-red-400", children: error })] }));
});
Input.displayName = 'Input';
export default Input;
