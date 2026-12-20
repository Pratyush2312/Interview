import { useRef, useState } from "react";
import { useSpeechSynthesis } from "../../../hooks/useSpeechSynthesis";

export const useInterview = () => {
  const sentenceBufferRef = useRef<string>("");
  const { isSpeaking, speak, stop } = useSpeechSynthesis();
  const isSpeakerMutedRef = useRef(false);
  const [isSpeakerMuted, setIsSpeakerMuted] = useState(false);
  const toggleSpeaker = () => {
    isSpeakerMutedRef.current = !isSpeakerMutedRef.current;
    setIsSpeakerMuted(isSpeakerMutedRef.current);
    if (isSpeakerMutedRef.current) {
      stop();
    }
  };

  return {
    isSpeaking,
    speak,
    stop,
    toggleSpeaker,
    isSpeakerMuted,
    setIsSpeakerMuted,
    isSpeakerMutedRef,
    sentenceBufferRef,
  };
};
