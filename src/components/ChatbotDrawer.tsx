import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, 
  Send, 
  X, 
  Cpu, 
  ChevronRight, 
  AlertTriangle, 
  Bot, 
  User,
  Heart,
  PlusCircle,
  Clock
} from 'lucide-react';
import { ChatMessage } from '../types';
import { LanguageCode, translations } from '../translations';

interface ChatbotDrawerProps {
  chatHistory: ChatMessage[];
  onAddChatMessage: (msg: ChatMessage) => void;
  isOpen: boolean;
  onToggle: () => void;
  language?: LanguageCode;
}

export default function ChatbotDrawer({
  chatHistory,
  onAddChatMessage,
  isOpen,
  onToggle,
  language = 'en'
}: ChatbotDrawerProps) {
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const suggestedQuestionsMap: Record<LanguageCode, string[]> = {
    en: [
      "What are early signs of minor heatstroke?",
      "Does asthma risk increase during pollen surges?",
      "General remedies for a mild dry throat cough",
      "Should I avoid NSAIDs with high BP history?"
    ],
    ta: [
      "இளஞ்சூடு பக்கவாதத்தின் ஆரம்ப அறிகுறிகள் யாவை?",
      "மகரந்த அலைகளின் போது ஆஸ்துமா ஆபத்து அதிகரிக்குமா?",
      "லேசான வறண்ட தொண்டை இருமலுக்கான பொதுவான தீர்வுகள்",
      "உயர் இரத்த அழுத்த வரலாற்றுடன் நான் NSAID-களை தவிர்க்க வேண்டுமா?"
    ],
    hi: [
      "हल्के लू के शुरुआती लक्षण क्या हैं?",
      "क्या पराग बढ़ने के दौरान अस्थमा का खतरा बढ़ जाता है?",
      "गले की हल्की सूखी खांसी के सामान्य घरेलू उपचार",
      "क्या मुझे उच्च रक्तचाप इतिहास के साथ दर्द निवारक दवाएं लेने से बचना चाहिए?"
    ],
    te: [
      "తేలికపాటి వడదెబ్బ యొక్క ప్రారంభ సంకేతాలు ఏమిటి?",
      "పరాగ సంపర్క తీవ్రత సమయాలలో ఉబ్బసం ప్రమాదం పెరుగుతుందా?",
      "తేలికపాటి పొడి గొంతు దగ్గుకు సాధారణ నివారణలు",
      "అధిక రక్తపోటు చరిత్ర ఉన్నవారు NSAID మందులను నివారించాలా?"
    ],
    kn: [
      "ಸಣ್ಣ ಶಾಖಾಘಾತದ ಆರಂಭಿಕ ಲಕ್ಷಣಗಳು ಯಾವುವು?",
      "ಪರಾಗದ ಹೆಚ್ಚಳದ ಸಮಯದಲ್ಲಿ ಉಬ್ಬಸದ ಅಪಾಯ ಹೆಚ್ಚುತ್ತದೆಯೇ?",
      "ಸೌಮ್ಯವಾದ ಒಣ ಗಂಟಲು ಕೆಮ್ಮಿಗೆ ಸಾಮಾನ್ಯ ಪರಿಹಾರಗಳು",
      "ಅಧಿಕ ರಕ್ತದೊತ್ತಡದ ಇತಿಹಾಸವಿದ್ದಾಗ ನಾನು ನೋವುನಿವಾರಕಗಳನ್ನು ತಪ್ಪಿಸಬೇಕೇ?"
    ],
    ml: [
      "ചെറിയ ചൂടുപിടുത്തത്തിന്റെ പ്രാരംഭ ലക്ഷണങ്ങൾ എന്തൊക്കെയാണ്?",
      "പരാഗരേണുക്കളുടെ സമയത്ത് ആസ്ത്മ സാധ്യത വർദ്ധിക്കുമോ?",
      "തൊണ്ടയിലെ നേരിയ വരണ്ട ചുമയ്ക്കുള്ള പൊതുവായ പ്രതിവിധികൾ",
      "ഉയർന്ന രക്തസമ്മർദ്ദമുള്ളപ്പോൾ ഞാൻ വേദനാസംഹാരികൾ ഒഴിവാക്കണമോ?"
    ]
  };

  const suggestedQuestions = suggestedQuestionsMap[language];

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, chatHistory, isTyping]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    // 1. Add User Message
    const userMsg: ChatMessage = {
      id: `chat-${Date.now()}`,
      role: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
    };
    onAddChatMessage(userMsg);
    setInputText('');
    setIsTyping(true);

    try {
      // 2. Query server endpoint
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          history: chatHistory.map((m) => ({ role: m.role, text: m.text })),
          language
        })
      });

      if (!response.ok) {
        throw new Error('Healthbot is temporarily busy.');
      }

      const result = await response.json();

      // 3. Add Model response
      const modelMsg: ChatMessage = {
        id: `chat-${Date.now() + 1}`,
        role: 'model',
        text: result.text,
        timestamp: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
      };
      onAddChatMessage(modelMsg);
    } catch (error) {
      console.error(error);
      const fallbackMsg: ChatMessage = {
        id: `chat-${Date.now() + 1}`,
        role: 'model',
        text: "I am having trouble reaching the main clinical database at the moment. As a general outline, please make sure you monitor your temperature and stay well hydrated. Feel free to re-submit your question once connection stabilizes, or visit the Emergency SOS panel if experiencing chest discomfort or breathing distress.",
        timestamp: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
      };
      onAddChatMessage(fallbackMsg);
    } finally {
      setIsTyping(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        id="btn-open-chat"
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-tr from-sky-500 to-cyan-400 hover:from-sky-600 hover:to-cyan-500 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-sky-500/20 z-40 transition-all scale-100 hover:scale-105 active:scale-95 duration-200"
        title="Open AI Health Assistant"
        aria-label="Open AI Health Assistant"
      >
        <MessageSquare className="w-6 h-6 animate-pulse" />
      </button>
    );
  }

  return (
    <div className="fixed inset-y-0 right-0 w-80 md:w-96 bg-white dark:bg-slate-900 border-l border-slate-150 dark:border-slate-800 shadow-2xl z-50 flex flex-col justify-between overflow-hidden">
      
      {/* Drawer Header */}
      <div className="p-4 bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-850 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="p-2 bg-sky-500/10 text-sky-500 rounded-xl">
            <Bot className="w-5 h-5 animate-pulse" />
          </span>
          <div>
            <h3 className="text-xs font-bold text-slate-800 dark:text-slate-100 font-display">MediSense Digital Assistant</h3>
            <span className="text-[10px] text-emerald-500 font-mono font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Online & Ready
            </span>
          </div>
        </div>

        <button
          onClick={onToggle}
          className="p-1.5 text-slate-400 hover:bg-slate-150 dark:hover:bg-slate-800 rounded-lg transition-colors"
          aria-label="Close Chat"
        >
          <X className="w-4.5 h-4.5" />
        </button>
      </div>

      {/* Message History Scroller */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatHistory.map((msg) => {
          const isModel = msg.role === 'model';
          return (
            <div key={msg.id} className={`flex items-start gap-2.5 ${isModel ? '' : 'flex-row-reverse'}`}>
              <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                isModel ? 'bg-sky-50 text-sky-600 dark:bg-sky-950/40 dark:text-sky-400' : 'bg-indigo-500 text-white'
              }`}>
                {isModel ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </span>

              <div className="max-w-[75%] space-y-1">
                <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                  isModel 
                    ? 'bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 text-slate-700 dark:text-slate-300' 
                    : 'bg-sky-500 text-white'
                }`}>
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>
                
                <span className={`block text-[9px] text-slate-400 font-mono ${isModel ? '' : 'text-right'}`}>
                  {msg.timestamp}
                </span>

                {/* Individual message disclaimer */}
                {isModel && (
                  <span className="block text-[8px] text-slate-400/80 italic font-medium leading-tight">
                    *MediSense AI advice only. Not a medical prescription.*
                  </span>
                )}
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex items-start gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-sky-50 text-sky-600 dark:bg-sky-950/40 dark:text-sky-400 flex items-center justify-center text-xs">
              <Bot className="w-4 h-4" />
            </span>
            <div className="bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 p-3.5 rounded-2xl flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
              <span className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              <span className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggested Questions & Typing Form */}
      <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-850 space-y-3.5">
        
        {/* Suggested question drawer */}
        {chatHistory.length < 3 && (
          <div className="space-y-1.5">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider font-mono">Suggested Questions</span>
            <div className="flex flex-col gap-1">
              {suggestedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  className="w-full text-left p-2 rounded-xl text-[10px] text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-sky-50/50 dark:hover:bg-slate-850 transition-colors truncate border border-transparent hover:border-sky-100"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Typing Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(inputText);
          }}
          className="flex items-center gap-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-1.5"
        >
          <input
            type="text"
            required
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask a health or vital question..."
            className="flex-1 bg-transparent border-0 outline-none px-2 text-xs focus:ring-0 placeholder-slate-400 text-slate-700 dark:text-slate-300"
          />
          <button
            type="submit"
            id="btn-send-chat"
            className="w-8 h-8 rounded-lg bg-sky-500 text-white flex items-center justify-center hover:opacity-90 active:scale-95 transition-all flex-shrink-0"
            aria-label="Send Message"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
