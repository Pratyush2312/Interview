export interface TranscriptionResult {
    transcript: string;
    language: string;
    duration: number;
    processing_time: number;
}

export interface SpeechProvider {
    transcribe(audio: Buffer): Promise<TranscriptionResult|undefined>;
}