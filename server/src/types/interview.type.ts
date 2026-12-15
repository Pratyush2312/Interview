import { interviewMessageSchema } from '../models/interviewMessage.model.js';
import { interviewSchema } from './../models/interview.model.js';
import type {
    InferSchemaType,
    HydratedDocument
} from "mongoose";

export type Interview = InferSchemaType<typeof interviewSchema>;
export type InterviewDocument = HydratedDocument<Interview>
export type CreateInterview = Omit<
    Interview,
    "createdAt" | "updatedAt"
>;
export type InterviewMessage = InferSchemaType<typeof interviewMessageSchema>;
export type InterviewMessageDocument = HydratedDocument<InterviewMessage>;
export type CreateInterviewMessage = Omit<
    InterviewMessage,
    "createdAt" | "updatedAt"
    >;

