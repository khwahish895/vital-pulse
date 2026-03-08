
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Modality, LiveServerMessage, Blob } from '@google/genai';
import { Mic, MicOff, Volume2, Waveform as Wave, Zap, Info } from 'lucide-react';

export const LiveAssistant: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [transcription, setTranscription] = useState<string[]>([]);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const streamRef = useRef<MediaStream | null>(null);
  const sessionRef = useRef<any>(null);

  const toggleConnection = async () => {
    if (isActive) {
      stopSession();
    } else {
      startSession();
    }
  };

  const startSession = async () => {
    setIsConnecting(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = outputCtx;

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            setIsActive(true);
            setIsConnecting(false);
            
            // Audio streaming setup
            const source = inputCtx.createMediaStreamSource(stream);
            const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
            
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = createPcmBlob(inputData);
              sessionPromise.then(session => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };
            
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputCtx.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            // Handle Transcription
            if (message.serverContent?.outputTranscription) {
              setTranscription(prev => [...prev.slice(-4), `AI: ${message.serverContent?.outputTranscription?.text}`]);
            }
            if (message.serverContent?.inputTranscription) {
               setTranscription(prev => [...prev.slice(-4), `You: ${message.serverContent?.inputTranscription?.text}`]);
            }

            // Handle Audio Output
            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio && outputCtx) {
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputCtx.currentTime);
              const audioData = decodeBase64(base64Audio);
              const audioBuffer = await decodePcmData(audioData, outputCtx, 24000, 1);
              
              const sourceNode = outputCtx.createBufferSource();
              sourceNode.buffer = audioBuffer;
              sourceNode.connect(outputCtx.destination);
              sourceNode.start(nextStartTimeRef.current);
              
              nextStartTimeRef.current += audioBuffer.duration;
              sourcesRef.current.add(sourceNode);
              sourceNode.onended = () => sourcesRef.current.delete(sourceNode);
            }

            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onerror: (e) => console.error('Live error:', e),
          onclose: () => stopSession(),
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
          },
          systemInstruction: "You are a friendly, empathetic real-time health companion. Listen actively and respond with warmth. Keep responses relatively brief to maintain natural flow.",
          inputAudioTranscription: {},
          outputAudioTranscription: {},
        }
      });

      sessionRef.current = sessionPromise;

    } catch (error) {
      console.error('Failed to start session:', error);
      setIsConnecting(false);
    }
  };

  const stopSession = () => {
    setIsActive(false);
    setIsConnecting(false);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
    }
    sourcesRef.current.forEach(s => s.stop());
    sourcesRef.current.clear();
    setTranscription([]);
  };

  // Helper functions for audio processing
  const createPcmBlob = (data: Float32Array): Blob => {
    const int16 = new Int16Array(data.length);
    for (let i = 0; i < data.length; i++) {
      int16[i] = data[i] * 32768;
    }
    const bytes = new Uint8Array(int16.buffer);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return {
      data: btoa(binary),
      mimeType: 'audio/pcm;rate=16000',
    };
  };

  const decodeBase64 = (base64: string) => {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  };

  const decodePcmData = async (data: Uint8Array, ctx: AudioContext, rate: number, channels: number) => {
    const int16 = new Int16Array(data.buffer);
    const frameCount = int16.length / channels;
    const buffer = ctx.createBuffer(channels, frameCount, rate);
    for (let c = 0; c < channels; c++) {
      const channelData = buffer.getChannelData(c);
      for (let i = 0; i < frameCount; i++) {
        channelData[i] = int16[i * channels + c] / 32768.0;
      }
    }
    return buffer;
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-160px)] flex flex-col justify-center items-center">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black text-slate-800 tracking-tight">Spirit Voice</h2>
        <p className="text-slate-500 mt-2 text-lg">Real-time conversational health companion</p>
      </div>

      <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
        {/* Animated Rings */}
        <div className={`absolute inset-0 rounded-full border-2 border-blue-100 transition-all duration-1000 ${isActive ? 'scale-110 opacity-0 animate-ping' : 'scale-100 opacity-20'}`}></div>
        <div className={`absolute inset-4 rounded-full border-2 border-blue-200 transition-all duration-1000 ${isActive ? 'scale-125 opacity-0 animate-[ping_1.5s_infinite]' : 'scale-100 opacity-30'}`}></div>
        
        {/* Core Button */}
        <button
          onClick={toggleConnection}
          disabled={isConnecting}
          className={`relative z-10 w-64 h-64 rounded-full flex flex-col items-center justify-center transition-all duration-500 shadow-2xl ${
            isActive 
            ? 'bg-rose-500 text-white scale-105 shadow-rose-200' 
            : 'bg-white text-blue-600 border-4 border-blue-50 hover:bg-blue-50 hover:scale-105'
          }`}
        >
          {isConnecting ? (
            <Zap className="w-16 h-16 animate-pulse text-blue-400" />
          ) : isActive ? (
            <>
              <MicOff className="w-16 h-16 mb-2" />
              <span className="font-bold text-lg">Stop Session</span>
            </>
          ) : (
            <>
              <Mic className="w-16 h-16 mb-2" />
              <span className="font-bold text-lg">Start Talking</span>
            </>
          )}
        </button>

        {/* Status Indicators */}
        <div className="absolute top-0 right-0 p-4">
           {isActive && (
             <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full text-sm font-bold border border-emerald-100">
               <Volume2 className="w-4 h-4" />
               LIVE
             </div>
           )}
        </div>
      </div>

      {/* Real-time Transcription Display */}
      <div className="mt-12 w-full max-w-2xl bg-white/50 backdrop-blur-sm rounded-3xl p-6 border border-slate-100 min-h-[160px] flex flex-col justify-center">
        {!isActive && !isConnecting ? (
          <div className="flex flex-col items-center gap-3 text-slate-400 italic">
            <Wave className="w-8 h-8 opacity-20" />
            <p>Voice data is processed locally and in real-time. No recordings are saved.</p>
          </div>
        ) : (
          <div className="space-y-3">
             {transcription.map((t, i) => (
               <p key={i} className={`text-sm ${t.startsWith('AI') ? 'text-blue-700 font-medium' : 'text-slate-600'}`}>
                 {t}
               </p>
             ))}
             {isActive && transcription.length === 0 && (
               <p className="text-center text-blue-400 animate-pulse font-medium">Listening for your voice...</p>
             )}
          </div>
        )}
      </div>

      <div className="mt-8 flex items-center gap-2 text-slate-400 text-sm">
        <Info className="w-4 h-4" />
        Use headphones for the best conversational experience
      </div>
    </div>
  );
};
