'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'framer-motion';
import { QA_DATABASE, FALLBACK_ANSWER, PROFILE } from './data';

// Pure client-side keyword matcher — no API key, no LLM needed
function getAnswer(question: string): string {
  const q = question.toLowerCase().trim();
  
  for (const qa of QA_DATABASE) {
    if (qa.keywords.some((kw) => q.includes(kw.toLowerCase()))) {
      return qa.answer;
    }
  }
  return FALLBACK_ANSWER;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const QUICK_QUESTIONS = [
  'Who is Dr. M.L. Singla?',
  'What are his research areas?',
  'Tell me about the IBM Faculty Award',
  'How many PhDs has he guided?',
  'What books has he written?',
  'How to contact him?',
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 300);
  }, [isOpen]);

  function handleSend(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate a short typing delay for a natural feel
    const delay = 400 + Math.random() * 400;
    setTimeout(() => {
      const answer = getAnswer(trimmed);
      const botMsg: Message = { id: (Date.now() + 1).toString(), role: 'assistant', text: answer };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, delay);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    handleSend(inputValue);
  }

  return (
    <>
      {/* Floating Action Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            id="chatbot-fab"
            aria-label="Open AI Assistant"
            className="fixed bottom-6 right-6 w-16 h-16 rounded-full shadow-[0_0_25px_rgba(201,168,76,0.4)] flex items-center justify-center z-[9998] transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-full overflow-hidden border border-gold group-hover:scale-110 transition-transform bg-background flex items-center justify-center relative">
              <motion.img 
                src="/images/ai-bot.png" 
                alt="AI Assistant" 
                className="w-full h-full object-cover origin-bottom"
                initial={{ y: 50, opacity: 0 }}
                animate={{ 
                  y: [50, -5, 0], 
                  opacity: [0, 1, 1]
                }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
            {/* Independent Waving Hand */}
            <motion.div
              className="absolute -right-3 -top-3 text-3xl drop-shadow-lg z-50 origin-bottom-right"
              initial={{ scale: 0, rotate: 0 }}
              animate={{ 
                scale: [0, 1.2, 1, 1, 1, 1, 0],
                rotate: [0, 0, 0, 25, -15, 25, 0]
              }}
              transition={{ duration: 3, ease: "easeInOut", times: [0, 0.2, 0.3, 0.5, 0.7, 0.9, 1] }}
            >
              👋🏽
            </motion.div>
            <span className="absolute inline-flex h-full w-full rounded-full bg-gold opacity-20 animate-ping pointer-events-none" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            id="chatbot-window"
            className="fixed bottom-6 right-4 sm:right-6 w-[calc(100vw-2rem)] max-w-[400px] h-[560px] sm:h-[620px] bg-background border border-[#C9A84C]/30 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden"
            style={{ zIndex: 9999 }}
          >
            {/* Header */}
            <div className="bg-card border-b border-border px-5 py-4 flex justify-between items-center relative overflow-hidden flex-shrink-0">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#C9A84C]/5 to-transparent pointer-events-none" />
              <div className="flex items-center gap-3 relative z-10">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-background border border-[#C9A84C]/40 flex items-center justify-center overflow-hidden relative">
                    <motion.img 
                      src="/images/ai-bot.png" 
                      alt="AI Avatar" 
                      className="w-full h-full object-cover origin-bottom"
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ 
                        y: [50, -5, 0], 
                        opacity: [0, 1, 1]
                      }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </div>
                  {/* Waving Hand for Header */}
                  <motion.div
                    className="absolute -right-2 -top-2 text-2xl drop-shadow-md z-50 origin-bottom-right pointer-events-none"
                    initial={{ scale: 0, rotate: 0 }}
                    animate={{ 
                      scale: [0, 1.2, 1, 1, 1, 1, 0],
                      rotate: [0, 0, 0, 25, -15, 25, 0]
                    }}
                    transition={{ duration: 3, ease: "easeInOut", times: [0, 0.2, 0.3, 0.5, 0.7, 0.9, 1] }}
                  >
                    👋🏽
                  </motion.div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 border-2 border-[#12203A] rounded-full" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-foreground text-sm">AI Assistant</h3>
                  <p className="text-[10px] text-muted font-sans tracking-widest uppercase">Ask about Prof. M.L. Singla</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-muted hover:text-gold hover:rotate-90 transition-all duration-300 relative z-10"
                id="chatbot-close"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
              {/* Welcome card */}
              {messages.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-5 bg-card rounded-2xl border border-border"
                >
                  <Sparkles className="w-7 h-7 text-gold/60 mb-2" />
                  <p className="font-serif text-foreground text-sm font-bold mb-1">Hello! I&apos;m the AI Assistant</p>
                  <p className="text-[11px] text-muted leading-relaxed mb-4">
                    I know everything about <span className="text-gold font-semibold">{PROFILE.name}</span> — {PROFILE.title}. Ask me anything!
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {QUICK_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        onClick={() => handleSend(q)}
                        className="text-[11px] font-sans text-muted border border-border rounded-lg px-3 py-2 hover:border-[#C9A84C]/60 hover:text-gold hover:bg-gold/5 transition-all text-left"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Message bubbles */}
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2.5 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      m.role === 'user'
                        ? 'bg-gold text-[#0A1628]'
                        : 'bg-card border border-[#C9A84C]/30 text-gold'
                    }`}
                  >
                    {m.role === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                  </div>
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-card text-foreground border border-border rounded-tr-sm'
                        : 'bg-surface text-muted border border-border rounded-tl-sm'
                    }`}
                  >
                    <ReactMarkdown
                      components={{
                        p: ({ children }) => <p className="mb-1.5 last:mb-0">{children}</p>,
                        strong: ({ children }) => <strong className="text-gold font-semibold">{children}</strong>,
                        ul: ({ children }) => <ul className="list-disc pl-4 space-y-1 mt-1 mb-1">{children}</ul>,
                        li: ({ children }) => <li className="text-muted">{children}</li>,
                        a: ({ href, children }) => (
                          <a href={href} target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-2">
                            {children}
                          </a>
                        ),
                      }}
                    >
                      {m.text}
                    </ReactMarkdown>
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-card border border-[#C9A84C]/30 flex items-center justify-center text-gold flex-shrink-0">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-surface border border-border rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area & Footer */}
            <div className="bg-card border-t border-border flex flex-col flex-shrink-0">
              <form
                onSubmit={handleSubmit}
                className="px-4 py-3 flex gap-2"
              >
                <input
                  id="chatbot-input"
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask anything about Prof. Singla..."
                  className="flex-1 bg-background border border-border rounded-full px-4 py-2.5 text-xs text-foreground placeholder:text-muted/40 focus:outline-none focus:border-[#C9A84C] transition-colors"
                  disabled={isTyping}
                />
                <button
                  id="chatbot-send"
                  type="submit"
                  disabled={isTyping || !inputValue.trim()}
                  className="w-9 h-9 bg-gold text-[#0A1628] rounded-full flex items-center justify-center hover:bg-[#F0EDE6] disabled:opacity-40 disabled:cursor-not-allowed transition-all flex-shrink-0"
                  aria-label="Send"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
              <div className="text-center pb-2.5">
                <span className="text-[10px] text-muted/70 font-sans">
                  Hi, I'm Prof. Singla's Assistant
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
