'use client';

import { useState } from 'react';
import { Sparkles, Clock, Film, MessageSquare, Send, Loader2 } from 'lucide-react';

type Duration = 8 | 60 | 180 | 300 | 600;
type AspectRatio = '16:9' | '9:16';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [duration, setDuration] = useState<Duration>(8);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);

  const durationOptions: { value: Duration; label: string }[] = [
    { value: 8, label: '8 seconds' },
    { value: 60, label: '60 seconds (1 min)' },
    { value: 180, label: '3 minutes' },
    { value: 300, label: '5 minutes' },
    { value: 600, label: '10 minutes' },
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setGeneratedVideo(null);

    try {
      const response = await fetch('/api/generate-video', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          duration,
          aspectRatio,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setGeneratedVideo(data.videoUrl);
      } else {
        alert('Failed to generate video: ' + data.error);
      }
    } catch (error) {
      alert('Error generating video: ' + error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleChatSend = async () => {
    if (!chatInput.trim()) return;

    const userMessage: ChatMessage = {
      role: 'user',
      content: chatInput,
    };

    setChatMessages((prev) => [...prev, userMessage]);
    setChatInput('');
    setIsChatLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: chatInput,
          history: chatMessages,
        }),
      });

      const data = await response.json();

      if (data.success) {
        const assistantMessage: ChatMessage = {
          role: 'assistant',
          content: data.response,
        };
        setChatMessages((prev) => [...prev, assistantMessage]);
      }
    } catch (error) {
      console.error('Chat error:', error);
    } finally {
      setIsChatLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-10 h-10 text-yellow-400" />
            <h1 className="text-5xl font-bold text-white">Veo3 AI Video Generator</h1>
          </div>
          <p className="text-xl text-gray-300">Transform your text into stunning AI-generated videos</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Video Generation Panel */}
          <div className="lg:col-span-2 bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl">
            <div className="flex items-center gap-2 mb-6">
              <Film className="w-6 h-6 text-blue-400" />
              <h2 className="text-2xl font-semibold text-white">Create Video</h2>
            </div>

            <div className="space-y-6">
              {/* Prompt Input */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Video Description
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe your video... e.g., 'A golden retriever playing in a sunny park'"
                  className="w-full h-32 px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              {/* Duration Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <Clock className="inline w-4 h-4 mr-1" />
                  Duration
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {durationOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setDuration(option.value)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        duration === option.value
                          ? 'bg-blue-500 text-white shadow-lg scale-105'
                          : 'bg-white/20 text-gray-300 hover:bg-white/30'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Aspect Ratio Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Aspect Ratio
                </label>
                <div className="flex gap-4">
                  <button
                    onClick={() => setAspectRatio('16:9')}
                    className={`flex-1 px-6 py-4 rounded-lg font-medium transition-all ${
                      aspectRatio === '16:9'
                        ? 'bg-purple-500 text-white shadow-lg scale-105'
                        : 'bg-white/20 text-gray-300 hover:bg-white/30'
                    }`}
                  >
                    <div className="text-lg">16:9</div>
                    <div className="text-xs opacity-75">Landscape</div>
                  </button>
                  <button
                    onClick={() => setAspectRatio('9:16')}
                    className={`flex-1 px-6 py-4 rounded-lg font-medium transition-all ${
                      aspectRatio === '9:16'
                        ? 'bg-purple-500 text-white shadow-lg scale-105'
                        : 'bg-white/20 text-gray-300 hover:bg-white/30'
                    }`}
                  >
                    <div className="text-lg">9:16</div>
                    <div className="text-xs opacity-75">Portrait</div>
                  </button>
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className="w-full px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold text-lg rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isGenerating ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating Video...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    Generate Video
                  </span>
                )}
              </button>

              {/* Generated Video Preview */}
              {generatedVideo && (
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Generated Video</h3>
                  <div
                    className={`relative rounded-lg overflow-hidden bg-black ${
                      aspectRatio === '16:9' ? 'aspect-video' : 'aspect-[9/16] max-w-md mx-auto'
                    }`}
                  >
                    <video
                      src={generatedVideo}
                      controls
                      className="w-full h-full"
                    >
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* AI Chat Panel */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl flex flex-col h-[600px]">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-6 h-6 text-green-400" />
              <h2 className="text-2xl font-semibold text-white">AI Assistant</h2>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto mb-4 space-y-3">
              {chatMessages.length === 0 && (
                <div className="text-center text-gray-400 mt-8">
                  <p>Ask me anything about video generation!</p>
                </div>
              )}
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-lg ${
                    msg.role === 'user'
                      ? 'bg-blue-500/30 ml-8 text-white'
                      : 'bg-white/20 mr-8 text-gray-200'
                  }`}
                >
                  <div className="text-xs font-semibold mb-1 opacity-75">
                    {msg.role === 'user' ? 'You' : 'AI Assistant'}
                  </div>
                  <div className="text-sm">{msg.content}</div>
                </div>
              ))}
              {isChatLoading && (
                <div className="p-3 rounded-lg bg-white/20 mr-8 text-gray-200">
                  <Loader2 className="w-4 h-4 animate-spin" />
                </div>
              )}
            </div>

            {/* Chat Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleChatSend()}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button
                onClick={handleChatSend}
                disabled={isChatLoading || !chatInput.trim()}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
