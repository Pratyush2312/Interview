import { useParams } from "react-router";
import { useSocket } from "../../../hooks/useSocket";
import { useEffect } from "react";

const LiveInterview = () => {
  const socket = useSocket();
  const { interviewId } = useParams();
  useEffect(() => {
    if (!interviewId) return;
    const joinInterview = () => {
      socket.emit("interview:join", interviewId);
    };
    const handleReady = (data: unknown) => {
      console.log("Interview ready:", data);
      socket.emit("interview:message", "Hello, I am ready.");
    };
    const handleError = (error: unknown) => {
      console.log("Interview Error:", error);
    };
    const handleThinking = () => {
      console.log("Inteviewer Thinking");
    };
    const handleResponse = async (chunk: string) => {
      console.log(chunk);
    };
    const handleDone = () => {
      console.log("Generation completed");
    };
    socket.on("connect", joinInterview);
    socket.on("interview:ready", handleReady);
    socket.on("interview:thinking", handleThinking);
    socket.on("interview:token", handleResponse);
    socket.on("interview:done", handleDone);
    socket.on("interview:error", handleError);
    if (socket.connected) joinInterview();
    return () => {
      socket.off("connect", joinInterview);
      socket.off("interview:ready", handleReady);
      socket.off("interview:error", handleError);
    };
  }, [socket, interviewId]);
  return <div>Live Interview</div>;
};

export default LiveInterview;
