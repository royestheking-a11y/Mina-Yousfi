"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send } from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export function MIAAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi! I'm MIA, Mina's Intelligent Assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const generateResponse = (text: string): string => {
    const lowerInput = text.toLowerCase();
    
    if (lowerInput.match(/\b(hi|hello|hey|greetings|morning|afternoon|evening)\b/)) {
      return "Hello there! I'm MIA. I can tell you all about Mina's services, her experience with top brands, or how to get in touch with her.";
    }
    if (lowerInput.match(/\b(service|services|expertise|do|skills|help)\b/)) {
      return "Mina specializes in Digital Strategy, Luxury Branding, Influencer Marketing, and Content Creation. She turns brand potential into digital performance.";
    }
    if (lowerInput.match(/\b(who|mina|background|bio|about)\b/)) {
      return "Mina Yousfi is a Digital Project Manager and Marketing Strategist based in Morocco. She has a strong focus on luxury, beauty, and automotive industries.";
    }
    if (lowerInput.match(/\b(ferrari|automotive|car|cars)\b/)) {
      return "At Ferrari Morocco, Mina drove the digital score from 30% to 87%, making it a Top 5 market in Western Europe! She managed the launch of the Roma Spider and 12Cilindri.";
    }
    if (lowerInput.match(/\b(honda)\b/)) {
      return "At Honda Morocco, she increased qualified leads by 40% and executed successful national roadshows including the Honda Adventure Fest.";
    }
    if (lowerInput.match(/\b(beauty|success|epiltech|cosmetics)\b/)) {
      return "In the beauty sector (Beauty Success & Epiltech), she reached over 7.3M accounts and generated 66K+ new followers through massive influencer activations and CRM growth.";
    }
    if (lowerInput.match(/\b(experience|work|portfolio|projects|resume|cv)\b/)) {
      return "Mina has worked with top-tier brands like Ferrari, Honda, and Beauty Success. Her experience spans digital strategy, VIP event launches, and multi-channel campaigns.";
    }
    if (lowerInput.match(/\b(contact|hire|email|phone|reach|message)\b/)) {
      return "You can easily reach Mina via the contact form on this website, connect with her on LinkedIn, or email her directly. She is always open to discussing new opportunities!";
    }
    
    return "That's an interesting question! While I'm still learning, I can definitely tell you about Mina's work with premium brands like Ferrari, her core services, or how to contact her. What would you like to know?";
  };

  const handleSend = (text: string = input) => {
    if (!text.trim() || isTyping) return;
    
    const userMsg = text.trim();
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setInput("");
    setIsTyping(true);

    // Simulate AI thinking and typing delay
    setTimeout(() => {
      const response = generateResponse(userMsg);
      setMessages((prev) => [...prev, { role: "assistant", content: response }]);
      setIsTyping(false);
    }, 2000); // 2s delay
  };

  const quickReplies = ["Who is Mina?", "View Experience", "Services", "Contact Mina"];

  return (
    <>
      {/* Floating Orb */}
      <motion.button
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-linear-to-br from-gold to-[#8C7047] flex items-center justify-center shadow-[0_0_30px_rgba(212,180,131,0.5)] z-50 cursor-pointer border border-ivory/30"
        whileHover={{ scale: 1.1, boxShadow: "0 0 50px rgba(212,180,131,0.8)" }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
      >
        <Sparkles className="text-[#111111] w-6 h-6 animate-pulse" />
      </motion.button>

      {/* Chat Interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-28 right-8 w-80 sm:w-96 glass-card rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden border border-gold/30 h-[500px] max-h-[80vh]"
          >
            {/* Header */}
            <div className="p-4 border-b border-gold/20 flex justify-between items-center bg-[#111111]/80 backdrop-blur-md shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-linear-to-br from-gold to-[#8C7047] flex items-center justify-center shadow-[0_0_10px_rgba(212,180,131,0.4)]">
                  <Sparkles className="text-[#111111] w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-gold font-bold leading-tight">MIA</h3>
                  <p className="text-[10px] text-gold/60 uppercase tracking-widest">Intelligent Assistant</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-[#F8F6F2]/60 hover:text-gold transition-colors p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="p-4 flex-1 overflow-y-auto flex flex-col gap-4 bg-[#111111]/90">
              {messages.map((msg, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={idx} 
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 text-sm leading-relaxed shadow-md ${
                      msg.role === "user"
                        ? "bg-linear-to-br from-gold to-[#8C7047] text-[#111111] rounded-2xl rounded-br-sm font-medium"
                        : "bg-[#1a1a1a] text-[#F8F6F2] border border-gold/20 rounded-2xl rounded-bl-sm"
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              
              {/* Typing Indicator */}
              {isTyping && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="max-w-[85%] p-4 bg-[#1a1a1a] border border-gold/20 rounded-2xl rounded-bl-sm flex items-center gap-1.5 shadow-md">
                    <motion.span 
                      animate={{ y: [0, -5, 0] }} 
                      transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                      className="w-1.5 h-1.5 bg-gold/70 rounded-full" 
                    />
                    <motion.span 
                      animate={{ y: [0, -5, 0] }} 
                      transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                      className="w-1.5 h-1.5 bg-gold/70 rounded-full" 
                    />
                    <motion.span 
                      animate={{ y: [0, -5, 0] }} 
                      transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                      className="w-1.5 h-1.5 bg-gold/70 rounded-full" 
                    />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies & Input */}
            <div className="p-4 border-t border-gold/20 bg-[#111111]/95 shrink-0 flex flex-col gap-3">
              {/* Quick Replies (only show if not typing and few messages) */}
              {messages.length <= 3 && !isTyping && (
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none custom-scrollbar-hide">
                  {quickReplies.map((reply, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(reply)}
                      className="whitespace-nowrap px-3 py-1.5 rounded-full border border-gold/30 text-gold text-xs hover:bg-gold/10 transition-colors"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              )}

              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask MIA something..."
                  disabled={isTyping}
                  className="w-full bg-[#1a1a1a] border border-gold/30 rounded-full pl-4 pr-12 py-3 text-sm text-[#F8F6F2] placeholder-[#F8F6F2]/40 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-all disabled:opacity-50"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={isTyping || !input.trim()}
                  className="absolute right-2 w-8 h-8 flex items-center justify-center rounded-full bg-gold/10 text-gold hover:bg-gold hover:text-[#111111] transition-colors disabled:opacity-50 disabled:hover:bg-gold/10 disabled:hover:text-gold"
                >
                  <Send className="w-4 h-4 ml-0.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
