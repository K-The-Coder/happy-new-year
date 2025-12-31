export interface ModalProps{
    isOpen: boolean;
    onClose: React.MouseEventHandler<HTMLButtonElement | HTMLDivElement>;
    children: React.ReactNode;
    title: string;
}