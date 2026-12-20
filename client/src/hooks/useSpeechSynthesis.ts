import { useCallback, useEffect, useState } from "react";

interface SpeechOptions {
    speak: (text: string) => void,
    stop: () => void,
    isSpeaking: boolean
}

export const useSpeechSynthesis = (): SpeechOptions => {
    const [isSpeaking, setIsSpeaking] = useState(false);
    const speak = useCallback((text: string) => {
        if (!text.trim()) return;
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 1;
        utterance.pitch = 1;
        utterance.onstart = () => { setIsSpeaking(true) };
        utterance.onend = () => { setIsSpeaking(window.speechSynthesis.speaking || window.speechSynthesis.pending) };
        utterance.onerror = (error) => {
            console.log('Speech Error:', error.error);
            setIsSpeaking(window.speechSynthesis.speaking || window.speechSynthesis.pending);
        }
        window.speechSynthesis.speak(utterance);
    }, [])

    const stop = useCallback(() => {
        setIsSpeaking(false);
        window.speechSynthesis.cancel();

    }, []);

    useEffect(() => {
        return () => {
            window.speechSynthesis.cancel();
        }
    }, [])

    return {
        speak,
        stop,
        isSpeaking,
    }

}