import axios from "axios";
import type { SpeechProvider, TranscriptionResult } from "./speech.interface.js";
import { config } from "../../config/config.js";
import { AppError } from "../../utils/appError.util.js";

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
            if (!config.TRANSCRIPTION_URL) { 
                throw new AppError('Transcription url is required', 400);
            }

            const res = await axios.post(config.TRANSCRIPTION_URL, formData);
            return res.data;
        } catch (error) {
            console.log(error);
        }
    }
}

const SttInstance = new LocalWhisperProvider();
export default SttInstance;