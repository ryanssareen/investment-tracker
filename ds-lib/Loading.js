import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function Loading({ size = 'md', className = '' }) {
    const sizes = {
        sm: 'w-4 h-4 border-2',
        md: 'w-8 h-8 border-2',
        lg: 'w-12 h-12 border-4',
    };
    return (_jsx("div", { className: `flex items-center justify-center ${className}`, children: _jsx("div", { className: `${sizes[size]} border-primary-500 border-t-transparent rounded-full animate-spin` }) }));
}
export function LoadingScreen({ message = 'Loading...' }) {
    return (_jsx("div", { className: "min-h-screen bg-background flex items-center justify-center", children: _jsxs("div", { className: "flex flex-col items-center gap-4", children: [_jsx(Loading, { size: "lg" }), _jsx("p", { className: "text-slate-400", children: message })] }) }));
}
