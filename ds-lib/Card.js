import { jsx as _jsx } from "react/jsx-runtime";
import { forwardRef } from 'react';
const Card = forwardRef(({ className = '', variant = 'default', children, ...props }, ref) => {
    const variants = {
        default: 'bg-background-secondary',
        bordered: 'bg-background-secondary border border-slate-700',
    };
    return (_jsx("div", { ref: ref, className: `rounded-xl p-6 ${variants[variant]} ${className}`, ...props, children: children }));
});
Card.displayName = 'Card';
const CardHeader = forwardRef(({ className = '', ...props }, ref) => (_jsx("div", { ref: ref, className: `mb-4 ${className}`, ...props })));
CardHeader.displayName = 'CardHeader';
const CardTitle = forwardRef(({ className = '', ...props }, ref) => (_jsx("h3", { ref: ref, className: `text-lg font-semibold text-slate-100 ${className}`, ...props })));
CardTitle.displayName = 'CardTitle';
const CardDescription = forwardRef(({ className = '', ...props }, ref) => (_jsx("p", { ref: ref, className: `text-sm text-slate-400 mt-1 ${className}`, ...props })));
CardDescription.displayName = 'CardDescription';
const CardContent = forwardRef(({ className = '', ...props }, ref) => (_jsx("div", { ref: ref, className: className, ...props })));
CardContent.displayName = 'CardContent';
export { Card, CardHeader, CardTitle, CardDescription, CardContent };
export default Card;
