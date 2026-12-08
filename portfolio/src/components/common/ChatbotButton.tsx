import { useLocation } from 'react-router-dom';
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Loader2, Bot, User, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { sendChatMessageStream, checkConnection, ChatMessage, SourceInfo } from '@/services/chatApi';

type ChatbotStatus = 'online' | 'connecting' | 'offline';

const statusConfig = {
  online: {
    color: 'bg-green-500',
    pulseColor: 'bg-green-400',
    message: "Hi, I'm Sree AI, Sai Sreenath's portfolio assistant. Ask me about his projects, experience, skills, or which roles he fits.",
  },
  connecting: {
    color: 'bg-yellow-500',
    pulseColor: 'bg-yellow-400',
    message: "Connecting to AI assistant...",
  },
  offline: {
    color: 'bg-red-500',
    pulseColor: 'bg-red-400',
    message: "Assistant is offline. Please try again later.",
  },
};

const CHAT_ERROR_MESSAGE = "I'm sorry, I encountered an error. Please try again.";


function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center ${
        isUser ? 'bg-primary text-primary-foreground' : 'bg-muted'
      }`}>
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>
      <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${
        isUser 
          ? 'bg-primary text-primary-foreground rounded-br-sm' 
          : 'bg-muted rounded-bl-sm'
      }`}>
        <p className="whitespace-pre-wrap break-words">{message.content}</p>
      </div>
    </motion.div>
  );
}

export function ChatbotButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(true);
  const [status, setStatus] = useState<ChatbotStatus>('connecting');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Clear chat for this session only
  const clearChat = useCallback(() => {
    setMessages([]);
    setStreamingContent('');
    setIsStreaming(false);
    setIsLoading(false);
  }, []);

  // Check connection status on mount and periodically
  useEffect(() => {
    let isFirst = true;
    const checkStatus = async () => {
      if (isFirst) {
        setStatus('connecting');
        isFirst = false;
      }
      const connectionStatus = await checkConnection();
      setStatus(connectionStatus);
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000); // Check every 60 seconds

    return () => clearInterval(interval);
  }, []);

  // Hide the teaser label while the footer or the hero proof strip is on screen,
  // so it never covers their text. Elements opt in with data-hide-chat-teaser.
  const [footerVisible, setFooterVisible] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    const check = () => {
      const vh = window.innerHeight;
      const covered = Array.from(document.querySelectorAll('[data-hide-chat-teaser]')).some(el => {
        const r = el.getBoundingClientRect();
        return r.top < vh && r.bottom > 0;
      });
      setFooterVisible(covered);
    };
    check();
    const t = setTimeout(check, 500); // after lazy route content mounts
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      clearTimeout(t);
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [pathname]);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && status === 'online') {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, status]);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setShowBubble(true);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const [streamingContent, setStreamingContent] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);

  const handleSendMessage = useCallback(async () => {
    if (!inputValue.trim() || isLoading || status !== 'online') return;

    const userMessage: ChatMessage = {
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date(),
    };

    const history = messages.filter(m => m.content !== CHAT_ERROR_MESSAGE);
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
    setIsStreaming(true);
    setStreamingContent('');

    let fullContent = '';
    let sources: SourceInfo[] = [];

    await sendChatMessageStream(userMessage.content, {
      onContent: (content) => {
        fullContent += content;
        setStreamingContent(fullContent);
      },
      onSources: (receivedSources) => {
        sources = receivedSources;
      },
      onDone: () => {
        const assistantMessage: ChatMessage = {
          role: 'assistant',
          content: fullContent,
          sources: sources,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, assistantMessage]);
        setStreamingContent('');
        setIsStreaming(false);
        setIsLoading(false);
      },
      onError: async (error) => {
        console.error('Chat error:', error);
        const errorMessage: ChatMessage = {
          role: 'assistant',
          content: CHAT_ERROR_MESSAGE,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, errorMessage]);
        setStreamingContent('');
        setIsStreaming(false);
        setIsLoading(false);
        
        // Check if we went offline
        const connectionStatus = await checkConnection();
        setStatus(connectionStatus);
      }
    }, history);
  }, [inputValue, isLoading, status, messages]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const config = statusConfig[status];

  return (
    <div ref={containerRef} className="fixed bottom-20 right-4 z-50 sm:bottom-24 sm:right-6">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-16 right-0 w-[calc(100vw-3rem)] max-w-sm sm:w-96"
          >
            <Card role="dialog" aria-label="Sree AI chat" className="shadow-xl flex flex-col max-h-[70vh]">
              {/* Header */}
              <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between border-b flex-shrink-0">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <span className={`w-3 h-3 rounded-full ${config.color} block`} />
                    <span className={`absolute inset-0 w-3 h-3 rounded-full ${config.pulseColor} animate-ping opacity-75`} />
                  </div>
                  <div>
                    <span className="font-semibold text-sm block">Sree AI</span>
                    <span className="text-xs text-muted-foreground">
                      {status === 'online' ? 'Online' : status === 'connecting' ? 'Connecting...' : 'Offline'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {messages.length > 0 && (
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={clearChat} title="Clear chat" aria-label="Clear chat">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { setIsOpen(false); setShowBubble(true); }} aria-label="Close chat">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>

              {/* Messages */}
              <CardContent className="p-4 flex-1 overflow-y-auto min-h-[200px] max-h-[400px]" aria-live="polite">
                {messages.length === 0 && !isStreaming ? (
                  <div className="bg-muted rounded-lg p-3 mb-3">
                    <p className="text-sm text-muted-foreground">
                      {config.message}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {messages.map((msg, idx) => (
                      <MessageBubble key={idx} message={msg} />
                    ))}
                    {/* Streaming message */}
                    {isStreaming && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex gap-2"
                      >
                        <div className="flex-shrink-0 w-7 h-7 rounded-full bg-muted flex items-center justify-center">
                          <Bot className="h-4 w-4" />
                        </div>
                        <div className="max-w-[80%] rounded-2xl rounded-bl-sm px-3 py-2 text-sm bg-muted">
                          {streamingContent ? (
                            <p className="whitespace-pre-wrap break-words">{streamingContent}<span className="animate-pulse">|</span></p>
                          ) : (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          )}
                        </div>
                      </motion.div>
                    )}
                  </div>
                )}
                <div ref={messagesEndRef} />
              </CardContent>

              {/* Input */}
              {status === 'online' && (
                <div className="p-4 pt-2 border-t flex-shrink-0">
                  <div className="flex gap-2">
                    <input
                      ref={inputRef}
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={handleKeyPress}
                      aria-label="Message Sree AI"
                      placeholder="Ask about Sai's projects, skills..."
                      className="flex-1 px-3 py-2 text-sm rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      disabled={isLoading}
                    />
                    <Button
                      size="icon"
                      onClick={handleSendMessage}
                      disabled={!inputValue.trim() || isLoading}
                      aria-label="Send message"
                      className="flex-shrink-0"
                    >
                      {isLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating bubble and button */}
      <div className="flex items-center gap-2">
        <AnimatePresence>
          {showBubble && !isOpen && !footerVisible && (
            <motion.button
              type="button"
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              onClick={() => { setIsOpen(true); setShowBubble(false); }}
              className="hidden rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-md hover:bg-accent sm:block"
            >
              Ask my AI assistant
            </motion.button>
          )}
        </AnimatePresence>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            onClick={() => {
              if (isOpen) {
                setIsOpen(false);
                setShowBubble(true);
              } else {
                setIsOpen(true);
                setShowBubble(false);
              }
            }}
            size="icon"
            aria-label={isOpen ? 'Close AI assistant' : 'Open AI assistant (Sree AI)'}
            aria-expanded={isOpen}
            className="rounded-full h-12 w-12 sm:h-14 sm:w-14 shadow-lg relative"
          >
            <MessageCircle className="h-6 w-6" />
            <span className={`absolute top-1 right-1 w-3 h-3 rounded-full ${config.color} border-2 border-background`} />
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
