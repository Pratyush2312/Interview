import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  AudioLines,
  Bot,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  PhoneOff,
  Clock,
  MessageSquare,
  Send,
  User,
  LoaderCircle,
} from "lucide-react";
import { useSocket } from "../../../hooks/useSocket";
import { useMicrophone } from "../../../hooks/useMicrophone";
import { useInterview } from "../hooks/useInterview";
type Message = {
  id: string;
  role: "assistant" | "user";
  content: string;
};

type InterviewStatus =
  | "connecting"
  | "ready"
  | "thinking"
  | "responding"
  | "disconnected";

const LiveInterview = () => {
  const socket = useSocket();
  const { interviewId } = useParams();
  const navigate = useNavigate();
  const { isRecording, startRecording, stopRecording } = useMicrophone({
    onRecordingStart: () => {
      if (!socket.connected) return;
      socket.emit("interview:audio:start");
    },
    onAudioChunk: (chunk) => {
      if (!socket.connected) return;
      socket.emit("interview:audio", chunk);
    },
    onRecordingStop: () => {
      if (!socket.connected) return;
      socket.emit("interview:audio:stop");
    },
  });

  const isMuted = !isRecording;
  const {
    speak,
    stop,
    toggleSpeaker,
    isSpeakerMuted,
    isSpeaking,
    setIsSpeakerMuted,
    isSpeakerMutedRef,
    sentenceBufferRef,
  } = useInterview();
  const [status, setStatus] = useState<InterviewStatus>("connecting");
  const [isConnected, setIsConnected] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState("");

  const [elapsedTime, setElapsedTime] = useState(0);
  const [error, setError] = useState("");

  const responseRef = useRef("");
  const isGenerating = status === "thinking" || status === "responding";
  const isInterviewerActive = isGenerating || isSpeaking;

  // Socket events
  useEffect(() => {
    if (!interviewId) return;

    const joinInterview = () => {
      setIsConnected(true);
      setStatus("connecting");

      socket.emit("interview:join", interviewId);
    };

    const handleReady = () => {
      setStatus("ready");
      setError("");
      socket.emit("interview:start");
    };

    const handleThinking = () => {
      responseRef.current = "";
      sentenceBufferRef.current = "";
      setCurrentQuestion("");
      setStatus("thinking");
    };

    const handleToken = (chunk: string) => {
      setStatus("responding");
      responseRef.current += chunk;
      sentenceBufferRef.current += chunk;
      let match = sentenceBufferRef.current.match(/^[\s\S]*?[.!?](?=\s|$)/);
      while (match) {
        speak(match[0]);
        sentenceBufferRef.current = sentenceBufferRef.current.slice(
          match[0].length,
        );
        match = sentenceBufferRef.current.match(/^[\s\S]*?[.!?](?=\s|$)/);
      }
      setCurrentQuestion(responseRef.current);
    };

    const handleDone = () => {
      if (sentenceBufferRef.current.trim()) {
        speak(sentenceBufferRef.current.trim());
      }
      sentenceBufferRef.current = "";
      setStatus("ready");
    };

    const handleError = (data: { message: string }) => {
      setError(data.message);
      setStatus("ready");
    };

    const handleConnectError = (err: Error) => {
      setError(err.message);
      setIsConnected(false);
      setStatus("disconnected");
    };

    const handleDisconnect = () => {
      setIsConnected(false);
      setStatus("disconnected");
    };

    socket.on("connect", joinInterview);
    socket.on("connect_error", handleConnectError);
    socket.on("disconnect", handleDisconnect);
    socket.on("interview:ready", handleReady);
    socket.on("interview:thinking", handleThinking);
    socket.on("interview:token", handleToken);
    socket.on("interview:done", handleDone);
    socket.on("interview:error", handleError);

    if (socket.connected) joinInterview();

    return () => {
      socket.off("connect", joinInterview);
      socket.off("connect_error", handleConnectError);
      socket.off("disconnect", handleDisconnect);
      socket.off("interview:ready", handleReady);
      socket.off("interview:thinking", handleThinking);
      socket.off("interview:token", handleToken);
      socket.off("interview:done", handleDone);
      socket.off("interview:error", handleError);
    };
  }, [socket, interviewId, speak]);

  // Interview timer
  useEffect(() => {
    if (!isConnected || status === "connecting") return;

    const interval = window.setInterval(() => {
      setElapsedTime((prev) => prev + 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isConnected, status === "connecting"]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds,
    ).padStart(2, "0")}`;
  };

  const endInterview = () => {
    const confirmed = window.confirm(
      "Are you sure you want to end this interview?",
    );

    if (!confirmed) return;

    navigate("/dashboard");
  };

  const statusLabel: Record<InterviewStatus, string> = {
    connecting: "Connecting...",
    ready: "Waiting for your response",
    thinking: "Thinking...",
    responding: "Responding...",
    disconnected: "Disconnected",
  };

  return (
    <div className="flex min-h-dvh w-full flex-col bg-[#09090b] text-zinc-100">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 px-4 py-4 md:px-8">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900">
            <AudioLines size={21} />
          </div>

          <div className="flex flex-col gap-1">
            <h1 className="text-base font-semibold">Live Interview</h1>
            <p className="text-xs text-zinc-500">AI-powered mock interview</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span
              className={`size-2 rounded-full ${
                isConnected ? "bg-emerald-500" : "bg-zinc-500"
              }`}
            />

            <span className="text-xs text-zinc-400">
              {isConnected ? "Connected" : "Disconnected"}
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2">
            <Clock size={15} className="text-zinc-400" />

            <span className="font-mono text-sm tabular-nums">
              {formatTime(elapsedTime)}
            </span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex flex-1 flex-col gap-4 p-4 md:p-6">
        <div className="grid flex-1 grid-cols-1 gap-4">
          {/* Interviewer panel */}
          <section className="flex min-h-[460px] min-w-0 flex-col gap-6 rounded-2xl border border-zinc-800 bg-[#111113] p-4 md:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                AI Interviewer
              </span>

              <AudioLines size={20} className="text-zinc-500" />
            </div>

            {/* AI avatar */}
            <div className="flex flex-1 flex-col items-center justify-center gap-5 py-10">
              <div
                className={`flex size-28 items-center justify-center rounded-full border bg-zinc-900 md:size-36 ${
                  isInterviewerActive ? "border-zinc-400" : "border-zinc-700"
                }`}>
                {status === "thinking" ? (
                  <LoaderCircle
                    size={42}
                    className="animate-spin text-zinc-400"
                  />
                ) : (
                  <Bot size={52} strokeWidth={1.3} className="text-zinc-300" />
                )}
              </div>

              <div className="flex flex-col items-center gap-2">
                <h2 className="text-xl font-medium">AI Interviewer</h2>

                <p className="text-sm text-zinc-500">{statusLabel[status]}</p>
              </div>

              {/* Response activity indicator */}
              <div className="flex h-10 items-center justify-center gap-1">
                {[12, 20, 30, 18, 36, 24, 14, 28, 18, 10].map(
                  (height, index) => (
                    <span
                      key={index}
                      className={`w-1 rounded-full ${
                        isInterviewerActive
                          ? "animate-pulse bg-zinc-400"
                          : "bg-zinc-700"
                      }`}
                      style={{
                        height: isInterviewerActive ? height : 5,
                        animationDelay: `${index * 80}ms`,
                      }}
                    />
                  ),
                )}
              </div>
            </div>

            {/* Current question */}
            <div className="flex flex-col gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Current question
              </span>

              <p className="whitespace-pre-wrap text-sm leading-relaxed text-zinc-200 md:text-base">
                {currentQuestion ||
                  (status === "thinking"
                    ? "Preparing your next question..."
                    : "Your interview question will appear here.")}
              </p>
            </div>

            {error && (
              <div className="rounded-lg border border-red-900/50 bg-red-950/20 p-3 text-sm text-red-400">
                {error}
              </div>
            )}
          </section>
        </div>

        {/* Interview controls */}
        <section className="flex flex-col items-center gap-3 rounded-2xl border border-zinc-800 bg-[#111113] p-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              disabled={
                !isRecording &&
                (isSpeaking || status !== "ready" || !isConnected)
              }
              onClick={() => {
                if (isRecording) stopRecording();
                else startRecording();
              }}
              aria-label="Toggle microphone"
              aria-pressed={!isMuted}
              title="Microphone preview"
              className={`flex size-12 items-center justify-center rounded-full border transition ${
                isMuted
                  ? "border-red-900/50 bg-red-950/30 text-red-400"
                  : "border-zinc-700 bg-zinc-800 text-zinc-100"
              }`}>
              {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
            </button>

            <button
              onClick={toggleSpeaker}
              aria-label="Toggle speaker"
              aria-pressed={!isSpeakerMuted}
              title="Speaker preview"
              className="flex size-12 items-center justify-center rounded-full border border-zinc-700 bg-zinc-800 transition hover:bg-zinc-700">
              {isSpeakerMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>

            <button
              onClick={endInterview}
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-red-700 px-5 text-sm font-medium text-white transition hover:bg-red-600">
              <PhoneOff size={18} />
              End interview
            </button>
          </div>

          <p className="text-center text-xs text-zinc-500">
            Voice controls are in preview mode
          </p>
        </section>
      </main>
    </div>
  );
};

export default LiveInterview;
