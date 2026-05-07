import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Paperclip, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    { id: 1, role: 'ai', content: 'Hello! I am your MediFlow AI Assistant. I can help you log interactions, find doctor recommendations, schedule appointments, or suggest brochures. How can I assist you today?' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { id: Date.now(), role: 'user', content: input }]);
    setInput('');
    
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        role: 'ai', 
        content: 'I am processing your request through the LangGraph agent network. This is a simulated response. In production, this will trigger the appropriate tools for your query.' 
      }]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-slate-800">AI Assistant</h1>
        <p className="text-slate-500 text-sm mt-1">Powered by LangGraph. Specialized in healthcare CRM workflows.</p>
      </div>

      <div className="flex-1 glass-card flex flex-col overflow-hidden relative">
        {/* Safety Disclaimer */}
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 flex items-center gap-2 text-xs text-amber-800 z-10">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <p><strong>Healthcare Disclaimer:</strong> This AI provides educational and CRM workflow assistance only. It does not provide medical diagnosis, treatment advice, or replace professional consultation.</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {messages.map((msg) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={msg.id} 
              className={`flex gap-4 max-w-[80%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${
                msg.role === 'user' ? 'bg-primary-600 text-white' : 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white'
              }`}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`p-4 rounded-2xl text-sm ${
                msg.role === 'user' 
                  ? 'bg-primary-600 text-white rounded-tr-sm' 
                  : 'bg-white border border-slate-100 text-slate-700 shadow-sm rounded-tl-sm'
              }`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-white/80 backdrop-blur-md border-t border-slate-100">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-full p-1 pl-4 focus-within:ring-2 focus-within:ring-primary-500/20 focus-within:border-primary-500 transition-all shadow-sm">
            <button className="p-2 text-slate-400 hover:text-primary-600 transition-colors">
              <Paperclip className="w-5 h-5" />
            </button>
            <input 
              type="text" 
              className="flex-1 bg-transparent border-none focus:outline-none text-sm py-2 placeholder:text-slate-400"
              placeholder="Ask me to log an interaction, find a doctor, or suggest brochures..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              className="p-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-full transition-colors shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
