import type { ChatMessage } from '../types';
export declare function useChat(): {
    messages: ChatMessage[];
    loading: boolean;
    error: string | null;
    sending: boolean;
    sendMessage: (userName: string, text: string) => Promise<void>;
};
