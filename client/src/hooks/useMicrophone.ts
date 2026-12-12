import { useEffect, useRef, useState } from "react";

export const useMicrophone = (onAudioChunk:(blob:Blob)=>void) => {
    const streamRef = useRef<MediaStream | null>(null);
    const recorderRef = useRef<MediaRecorder | null>(null);

    const [isRecording, setIsRecording] = useState(false);

    const startRecording = async () => {
        if (streamRef.current) return;

        try {
            const stream =
                await navigator.mediaDevices.getUserMedia({
                    audio: true,
                    video: false
                });

            streamRef.current = stream;

            const recorder = new MediaRecorder(stream);

            recorderRef.current = recorder;

            recorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    onAudioChunk(event.data);
                }
            };

            recorder.start(250);

            setIsRecording(true);

        } catch (error) {
            streamRef.current?.getTracks().forEach(
                track => track.stop()
            );

            streamRef.current = null;
            recorderRef.current = null;

            console.error("Microphone error:", error);
        }
    };

    const stopRecording = () => {
        if (
            recorderRef.current &&
            recorderRef.current.state !== "inactive"
        ) {
            recorderRef.current.stop();
        }

        streamRef.current?.getTracks().forEach(
            track => track.stop()
        );

        streamRef.current = null;
        recorderRef.current = null;

        setIsRecording(false);
    };


    // releases the microphone once the user leaves live interview
    useEffect(() => {
        return () => {
            stopRecording();
        };
    }, []);

    return {
        isRecording,
        startRecording,
        stopRecording
    };
};