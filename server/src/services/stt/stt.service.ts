import axios from "axios";
import type { SpeechProvider, TranscriptionResult } from "./speech.interface.js";

class LocalWhisperProvider implements SpeechProvider {

    async transcribe(audio: Buffer): Promise<TranscriptionResult | undefined> {
        try {
            // converting audio to blob
            const blob = new Blob([new Uint8Array(audio)], {
                type: 'audio/webm'
            })

            // creates form data and append the audio file
            const formData = new FormData();
            formData.append('file', blob)


            const res = await axios.post('http://localhost:8000/upload', formData);
            console.log(res.data);
            return res.data;
        } catch (error) {
            console.log(error);
        }
    }
}

const SttInstance = new LocalWhisperProvider();
export default SttInstance;