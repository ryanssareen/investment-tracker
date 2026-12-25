import { ReactNode } from 'react';
interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: ReactNode;
}
export default function Modal({ isOpen, onClose, title, children }: ModalProps): import("react").ReactPortal;
export {};
