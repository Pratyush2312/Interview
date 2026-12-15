import type { Socket } from "socket.io";
import type { AuthPayload } from "../types/jwt.type.js";
import mongoose from "mongoose";
import InterviewDaoInstance from "../DAO/interview.dao.js";
import { AppError } from "../utils/appError.util.js";
import { generateInterviewResponse } from "../services/ai/main.service.js";
import SttInstance from "../services/stt/stt.service.js";
import MessageDaoInstance from "../DAO/message.dao.js";




export const registerInterviewEvents = (socket: Socket) => {
    let audioChunks: Buffer[] = [];
    let isRecording = false;


    const handleInterviewMessage = async (content: string) => {
        const user = socket.data.user as AuthPayload;
        const interviewId = socket.data.interviewId;

        if (!interviewId) {
            throw new AppError("Join an interview first", 400);
        }

        if (!content?.trim()) {
            throw new AppError("Invalid message", 400);
        }

        if (socket.data.isGenerating) {
            throw new AppError("Generation already in progress", 409);
        }

        socket.data.isGenerating = true;

        try {
            socket.emit("interview:thinking");

            const response = generateInterviewResponse(
                interviewId,
                user,
                content
            );

            for await (const chunk of response) {
                socket.emit("interview:token", chunk);
            }

            socket.emit("interview:done");
        } finally {
            socket.data.isGenerating = false;
        }
    };

    socket.on("interview:start", async () => { 
        try {
            const interviewId = socket.data.interviewId;

            if (!interviewId) {
                throw new AppError("Join an interview first", 400);
            }

            const messages =
                await MessageDaoInstance.getMessagesByInterview(interviewId);

            if (messages.some(msg =>
                msg.role === "assistant" && msg.content.trim()
            )) {
                throw new AppError("Interview already started", 409);
            }
            await handleInterviewMessage("Hello, I am ready for the interview.")
        } catch (error) {
            socket.emit("interview:error", {
                message: error instanceof Error
                    ? error.message
                    : "Something went wrong"
            });
        }
    })

    // joining interview
    socket.on("interview:join", async (interviewId: string) => {
        try {
            const user = socket.data.user as AuthPayload;
            if (typeof (interviewId) !== "string" || !mongoose.isObjectIdOrHexString(interviewId)) {
                socket.emit('interview:error', {
                    message:'Invaild Interview Id'
                });
                return;
            }
            const interview = await InterviewDaoInstance.findInterviewById(interviewId, user._id);
            if (!interview) { // Checking ownership
                socket.emit("interview:error", {
                    message: "Interview not found"
                });
                return;
            }
            audioChunks = [];
            const roomId = `interview:${interviewId}`;
            await socket.join(roomId);
            socket.data.interviewId = interviewId;

            socket.emit("interview:ready", {
                interviewId
            });

        } catch (error) {
            console.error(error);

            socket.emit("interview:error", {
                message: "Failed to join interview"
            });
        }
    })

    // listening interview:message
    socket.on("interview:message", async (content: string) => {
        try {
            const user = socket.data.user as AuthPayload;
            const interviewId = socket.data.interviewId;

            if (!interviewId) {
                throw new AppError("Join an interview first", 400);
            }

            if (typeof content !== "string" || !content.trim()) {
                throw new AppError("Invalid message", 400);
            }

            if (socket.data.isGenerating) {
                throw new AppError("Generation already in progress", 409);
            }

            socket.data.isGenerating = true;

            try {
                socket.emit("interview:thinking");

                const aiResponse = generateInterviewResponse(
                    interviewId,
                    user,
                    content
                );

                for await (const chunk of aiResponse) {
                    socket.emit("interview:token", chunk);
                }

                socket.emit("interview:done");
            } finally {
                socket.data.isGenerating = false;
            }

        } catch (error) {
            socket.emit("interview:error", {
                message: error instanceof AppError
                    ? error.message
                    : "Failed to generate response"
            });
        }
    });

    socket.on("interview:audio", async (chunk:Buffer) => { 
        const interviewId = socket.data.interviewId;
        if (!interviewId) return;
        if (!Buffer.isBuffer(chunk) || chunk.length === 0) return;
        if (!isRecording) return;
        audioChunks.push(chunk);
    })

    socket.on("interview:audio:start", () => {
        if (!socket.data.interviewId) return;
        if (isRecording) return;

        audioChunks = [];
        isRecording = true;
    });
    
    socket.on("interview:audio:stop", async () => { 
        if (!isRecording) return;
        isRecording = false;
        const audio = Buffer.concat(audioChunks);
        const res = await SttInstance.transcribe(audio);
        console.log("Raw response:", res);
        console.log("Response type:", typeof res);

        // checkin the existence of transcript
        if (typeof res === "object" && res !== null) {
            console.log("Available keys:", Object.keys(res));

            if ("Audio content" in res) {
                console.log("Raw transcript:", res["Audio content"]);

                if (typeof res["Audio content"] === "string") {
                    const transcript = res["Audio content"].trim();
                    handleInterviewMessage(transcript);
                }
            }
        }
    })
    socket.on("disconnect", () => {
        audioChunks = [];
        isRecording = false;
    });
}


