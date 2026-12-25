'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useState } from 'react';
const TabsContext = createContext(undefined);
export function Tabs({ defaultValue, children, className = '' }) {
    const [activeTab, setActiveTab] = useState(defaultValue);
    return (_jsx(TabsContext.Provider, { value: { activeTab, setActiveTab }, children: _jsx("div", { className: className, children: children }) }));
}
export function TabsList({ children, className = '' }) {
    return (_jsx("div", { className: `flex gap-1 bg-background-tertiary p-1 rounded-lg ${className}`, children: children }));
}
export function TabsTrigger({ value, children, className = '' }) {
    const context = useContext(TabsContext);
    if (!context)
        throw new Error('TabsTrigger must be used within Tabs');
    const { activeTab, setActiveTab } = context;
    const isActive = activeTab === value;
    return (_jsx("button", { onClick: () => setActiveTab(value), className: `flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors ${isActive
            ? 'bg-background-secondary text-primary-400'
            : 'text-slate-400 hover:text-slate-200'} ${className}`, children: children }));
}
export function TabsContent({ value, children, className = '' }) {
    const context = useContext(TabsContext);
    if (!context)
        throw new Error('TabsContent must be used within Tabs');
    const { activeTab } = context;
    if (activeTab !== value)
        return null;
    return _jsx("div", { className: `mt-4 ${className}`, children: children });
}
