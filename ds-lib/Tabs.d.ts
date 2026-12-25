import { ReactNode } from 'react';
interface TabsProps {
    defaultValue: string;
    children: ReactNode;
    className?: string;
}
export declare function Tabs({ defaultValue, children, className }: TabsProps): import("react/jsx-runtime").JSX.Element;
interface TabsListProps {
    children: ReactNode;
    className?: string;
}
export declare function TabsList({ children, className }: TabsListProps): import("react/jsx-runtime").JSX.Element;
interface TabsTriggerProps {
    value: string;
    children: ReactNode;
    className?: string;
}
export declare function TabsTrigger({ value, children, className }: TabsTriggerProps): import("react/jsx-runtime").JSX.Element;
interface TabsContentProps {
    value: string;
    children: ReactNode;
    className?: string;
}
export declare function TabsContent({ value, children, className }: TabsContentProps): import("react/jsx-runtime").JSX.Element;
export {};
