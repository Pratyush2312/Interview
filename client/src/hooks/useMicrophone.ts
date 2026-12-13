import { useEffect, useRef, useState } from "react";

interface MicrphoneOptions { 
    onRecordingStart:()=>void,
    onAudioChunk: (blob: Blob) => void,
    onRecordingStop:()=>void
}

export const useMicrophone = (options:MicrphoneOptions) => {
    const streamRef = useRef<MediaStream | null>(null);
    const recorderRef = useRef<MediaRecorder | null>(null);

    const [isRecording, setIsRecording] = useState(false);

    const startRecording = async () => {
        if (streamRef.current) return;

        try {
            options.onRecordingStart();
            const stream =
                await navigator.mediaDevices.getUserMedia({
                    audio: true,
                    video: false
                });

            streamRef.current = stream;
            // const chunks: Blob[] = [];
            const recorder = new MediaRecorder(stream);

            recorderRef.current = recorder;

            recorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    // console.log(event.data);
                    // const audio = new Audio(URL.createObjectURL(event.data));

                    // audio.play().catch(console.error);
                    // onAudioChunk(event.data);
                    options.onAudioChunk(event.data);
                }
            };

            // recorder.onstop = () => {
            //     const audioBlob = new Blob(chunks, {
            //         type: recorder.mimeType
            //     });

            //     console.log("Complete recording:", audioBlob);

            //     const url = URL.createObjectURL(audioBlob);
            //     const audio = new Audio(url);
                
            //     audio.onended = () => URL.revokeObjectURL(url);
            //     audio.play().catch(console.error);
            // };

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
        options.onRecordingStop();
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