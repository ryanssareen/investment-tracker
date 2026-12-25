interface LoadingProps {
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}
export default function Loading({ size, className }: LoadingProps): import("react/jsx-runtime").JSX.Element;
interface LoadingScreenProps {
    message?: string;
}
export declare function LoadingScreen({ message }: LoadingScreenProps): import("react/jsx-runtime").JSX.Element;
export {};
