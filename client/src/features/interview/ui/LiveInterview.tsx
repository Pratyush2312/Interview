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

  const [status, setStatus] = useState<InterviewStatus>("connecting");
  const [isConnected, setIsConnected] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [input, setInput] = useState("");
  const [showTranscript, setShowTranscript] = useState(true);
  const [isSpeakerMuted, setIsSpeakerMuted] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [error, setError] = useState("");

  const transcriptRef = useRef<HTMLDivElement>(null);
  const responseRef = useRef("");
  const hasStarted = useRef(false);

  const isGenerating = status === "thinking" || status === "responding";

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
    };

    const handleThinking = () => {
      responseRef.current = "";
      setCurrentQuestion("");
      setStatus("thinking");
    };

    const handleToken = (chunk: string) => {
      setStatus("responding");
      responseRef.current += chunk;
      setCurrentQuestion(responseRef.current);
    };

    const handleDone = () => {
      const response = responseRef.current;

      if (response.trim()) {
        setMessages((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            role: "assistant",
            content: response,
          },
        ]);
      }

      responseRef.current = "";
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
  }, [socket, interviewId]);

  // Interview timer
  useEffect(() => {
    if (!isConnected || status === "connecting") return;

    const interval = window.setInterval(() => {
      setElapsedTime((prev) => prev + 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isConnected, status === "connecting"]);

  // Automatically scroll the transcript
  useEffect(() => {
    const container = transcriptRef.current;

    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, currentQuestion]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds,
    ).padStart(2, "0")}`;
  };

  const sendMessage = (content: string) => {
    const message = content.trim();

    if (!message || !socket.connected || status !== "ready") {
      return;
    }

    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        role: "user",
        content: message,
      },
    ]);

    setInput("");
    setError("");
    setStatus("thinking");

    socket.emit("interview:message", message);
  };

  const startInterview = () => {
    if (hasStarted.current || status !== "ready") return;

    hasStarted.current = true;
    sendMessage("Hello, I am ready for the interview.");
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
        <div
          className={`grid flex-1 grid-cols-1 gap-4 ${
            showTranscript ? "lg:grid-cols-[minmax(0,1fr)_340px]" : ""
          }`}>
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
                  isGenerating ? "border-zinc-400" : "border-zinc-700"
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
                        isGenerating
                          ? "animate-pulse bg-zinc-400"
                          : "bg-zinc-700"
                      }`}
                      style={{
                        height: isGenerating ? height : 5,
                        animationDelay: `${index * 80}ms`,
                      }}
                    />
                  ),
                )}
              </div>

              {!hasStarted.current && messages.length === 0 && (
                <button
                  onClick={startInterview}
                  disabled={status !== "ready"}
                  className="rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-300 disabled:cursor-not-allowed disabled:opacity-40">
                  Start interview
                </button>
              )}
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

          {/* Transcript panel */}
          {showTranscript && (
            <aside className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#111113]">
              <div className="flex items-center justify-between gap-3 border-b border-zinc-800 p-4">
                <div className="flex items-center gap-2">
                  <MessageSquare size={17} className="text-zinc-400" />

                  <h2 className="text-sm font-medium">Transcript</h2>
                </div>

                <span className="text-xs text-zinc-500">
                  {messages.length} messages
                </span>
              </div>

              <div
                ref={transcriptRef}
                className="flex h-[360px] flex-col gap-5 overflow-y-auto p-4 lg:h-[440px] lg:flex-1">
                {messages.length === 0 && !currentQuestion && (
                  <div className="flex flex-1 flex-col items-center justify-center gap-3 py-8 text-center">
                    <MessageSquare size={26} className="text-zinc-700" />

                    <p className="text-sm text-zinc-500">
                      Your conversation will appear here.
                    </p>
                  </div>
                )}

                {messages.map((message) => (
                  <div key={message.id} className="flex items-start gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900">
                      {message.role === "assistant" ? (
                        <Bot size={17} />
                      ) : (
                        <User size={17} />
                      )}
                    </div>

                    <div className="flex min-w-0 flex-col gap-1.5">
                      <span className="text-xs font-medium text-zinc-400">
                        {message.role === "assistant"
                          ? "AI Interviewer"
                          : "You"}
                      </span>

                      <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-zinc-300">
                        {message.content}
                      </p>
                    </div>
                  </div>
                ))}

                {status === "responding" && currentQuestion && (
                  <div className="flex items-start gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900">
                      <Bot size={17} />
                    </div>

                    <div className="flex min-w-0 flex-col gap-1.5">
                      <span className="text-xs font-medium text-zinc-400">
                        AI Interviewer
                      </span>

                      <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-zinc-300">
                        {currentQuestion}
                        <span className="inline-block h-3 w-1 animate-pulse bg-zinc-400" />
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Temporary text input */}
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  sendMessage(input);
                }}
                className="flex flex-col gap-2 border-t border-zinc-800 p-3">
                <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 p-2">
                  <input
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    placeholder="Type your answer..."
                    disabled={status !== "ready"}
                    className="min-w-0 flex-1 bg-transparent px-2 py-1 text-sm outline-none placeholder:text-zinc-600 disabled:opacity-50"
                  />

                  <button
                    type="submit"
                    disabled={!input.trim() || status !== "ready"}
                    aria-label="Send answer"
                    className="flex size-8 shrink-0 items-center justify-center rounded-md bg-zinc-100 text-zinc-900 transition hover:bg-zinc-300 disabled:opacity-30">
                    <Send size={15} />
                  </button>
                </div>

                <span className="px-1 text-[11px] text-zinc-600">
                  Text input · Voice integration pending
                </span>
              </form>
            </aside>
          )}
        </div>

        {/* Interview controls */}
        <section className="flex flex-col items-center gap-3 rounded-2xl border border-zinc-800 bg-[#111113] p-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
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
              onClick={() => setIsSpeakerMuted((prev) => !prev)}
              aria-label="Toggle speaker"
              aria-pressed={!isSpeakerMuted}
              title="Speaker preview"
              className="flex size-12 items-center justify-center rounded-full border border-zinc-700 bg-zinc-800 transition hover:bg-zinc-700">
              {isSpeakerMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>

            <button
              onClick={() => setShowTranscript((prev) => !prev)}
              aria-label="Toggle transcript"
              aria-pressed={showTranscript}
              title="Toggle transcript"
              className={`flex size-12 items-center justify-center rounded-full border transition ${
                showTranscript
                  ? "border-zinc-600 bg-zinc-700"
                  : "border-zinc-800 bg-zinc-900 text-zinc-500"
              }`}>
              <MessageSquare size={19} />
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
