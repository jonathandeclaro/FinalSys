import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Minimize2, HelpCircle, Recycle } from 'lucide-react';

// Chat message interface
interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'navigation' | 'waste' | 'general';
}

// Predefined responses for waste management and navigation
const WASTE_RESPONSES = {
  'what is waste segregation': 'Waste segregation is the process of separating waste into different categories like biodegradable, non-biodegradable, recyclable, and hazardous waste. This helps in proper waste management and recycling.',
  'how to segregate waste': 'Separate your waste into: 1) Biodegradable (food waste, plants) 2) Non-biodegradable (plastics, metals) 3) Recyclable materials 4) Hazardous waste (batteries, chemicals). Use different colored bins if available.',
  'waste collection schedule': 'Waste collection varies by barangay. Check your local barangay office or the Collection Schedule page in the app for your area\'s schedule.',
  'what is illegal dumping': 'Illegal dumping refers to disposing of waste in unauthorized locations like streets, rivers, or public spaces. This is prohibited and can result in fines.',
  'how to report illegal dumping': 'You can report illegal dumping through the Illegal Dumping section in the app, or contact your local barangay office directly.',
  'what are the penalties': 'Penalties for waste violations include fines ranging from ₱200-₱1,000 depending on the severity. Repeat offenses may result in higher penalties.',
  'waste types': 'There are 4 main waste types: 1) Biodegradable (compostable) 2) Non-biodegradable (plastics, metals) 3) Recyclable 4) Special/Hazardous waste',
  'recycling tips': 'Recycle paper, plastics, metals, and glass. Clean items before recycling. Check local guidelines for accepted materials.',
  'hazardous waste': 'Hazardous waste includes batteries, chemicals, paints, and electronic waste. These should be disposed of at designated collection points.',
  'eco points': 'You can earn eco-points through proper waste segregation and participation in clean-up drives. Check your profile for current points.',
};

const NAVIGATION_RESPONSES = {
  'how to use the app': 'Welcome to TrashTalk! Use the sidebar to navigate between different sections. Each section has specific functions for waste management.',
  'where is dashboard': 'The Dashboard is the main page showing an overview of waste management statistics, collection trends, and recent activities.',
  'household information': 'The Household Info page shows your household details, waste collection history, and allows you to submit waste collection requests.',
  'waste collection': 'The Waste Collection page is for personnel to manage and track waste collection activities in their assigned barangays.',
  'assigned tasks': 'The Assigned Tasks page shows all tasks assigned to you as personnel, with options to update status and track progress.',
  'personnel information': 'The Personnel Information page displays your profile, employment details, and allows you to update your information.',
  'illegal dumping': 'The Illegal Dumping page allows you to report and track illegal waste disposal incidents in your area.',
  'violations': 'The Violations page shows waste management violations, fines, and compliance records.',
  'segregation': 'The Segregation page provides information and guidelines for proper waste segregation practices.',
  'reports': 'The Reports page (Admin only) contains detailed analytics and reports on waste management activities.',

  'announcements': 'The Announcements page (Admin only) allows posting important notices and updates for the community.',

  'manage requests': 'The Manage Requests page (Admin only) handles waste collection requests from residents.',
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      text: 'Hello! I\'m TrashTalk AI, your intelligent waste management assistant. I can help you navigate the system and answer all your waste-related questions. How can I help you today?',
      sender: 'bot',
      timestamp: new Date(),
      type: 'general'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const findResponse = (query: string): { response: string; type: 'navigation' | 'waste' | 'general' } => {
    const lowerQuery = query.toLowerCase();

    // Check navigation responses
    for (const [key, response] of Object.entries(NAVIGATION_RESPONSES)) {
      if (lowerQuery.includes(key.toLowerCase()) || key.toLowerCase().includes(lowerQuery)) {
        return { response, type: 'navigation' };
      }
    }

    // Check waste responses
    for (const [key, response] of Object.entries(WASTE_RESPONSES)) {
      if (lowerQuery.includes(key.toLowerCase()) || key.toLowerCase().includes(lowerQuery)) {
        return { response, type: 'waste' };
      }
    }

    // Default responses based on keywords
    if (lowerQuery.includes('waste') || lowerQuery.includes('garbage') || lowerQuery.includes('trash') ||
        lowerQuery.includes('recycle') || lowerQuery.includes('segregat') || lowerQuery.includes('dump')) {
      return {
        response: 'I can help with waste management questions! Try asking about waste segregation, collection schedules, recycling, or illegal dumping.',
        type: 'waste'
      };
    }

    if (lowerQuery.includes('navigation') || lowerQuery.includes('menu') || lowerQuery.includes('page') ||
        lowerQuery.includes('section') || lowerQuery.includes('dashboard') || lowerQuery.includes('help')) {
      return {
        response: 'I can guide you through the app! Ask about specific pages like Dashboard, Household Info, Waste Collection, or any other section.',
        type: 'navigation'
      };
    }

    return {
      response: 'I\'m TrashTalk AI, here to help with waste management and navigation questions. You can ask me about:\n\n• Waste segregation and types\n• Collection schedules\n• Recycling tips\n• Reporting violations\n• App navigation\n• Any waste-related topics\n\nWhat would you like to know?',
      type: 'general'
    };
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Simulate typing delay
    setTimeout(() => {
      const { response, type } = findResponse(inputValue);
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'bot',
        timestamp: new Date(),
        type,
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const getMessageIcon = (type?: string) => {
    switch (type) {
      case 'navigation': return <HelpCircle className="w-4 h-4" />;
      case 'waste': return <Recycle className="w-4 h-4" />;
      default: return <MessageCircle className="w-4 h-4" />;
    }
  };

  const quickQuestions = [
    'How to segregate waste?',
    'What are waste types?',
    'Collection schedule',
    'Report illegal dumping',
  ];

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setIsMinimized(false)}
          className="bg-green-600 hover:bg-green-700 text-white p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-105"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-lg transition-all duration-200 hover:scale-105 animate-pulse"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl border border-gray-200 dark:border-gray-700 w-80 h-96 flex flex-col">
          {/* Header */}
          <div className="bg-green-600 text-white p-4 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Recycle className="w-5 h-5" />
              <span className="font-semibold">TrashTalk AI</span>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsMinimized(true)}
                className="hover:bg-green-700 p-1 rounded transition-colors"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-green-700 p-1 rounded transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100'
                  }`}
                >
                  {message.type && message.sender === 'bot' && (
                    <div className="flex items-center gap-1 mb-1 text-xs opacity-75">
                      {getMessageIcon(message.type)}
                      <span className="capitalize">{message.type}</span>
                    </div>
                  )}
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                  <span className={`text-xs mt-1 block ${
                    message.sender === 'user' ? 'text-green-200' : 'text-gray-500 dark:text-gray-400'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="px-4 pb-2">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Quick questions:</p>
              <div className="flex flex-wrap gap-1">
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => setInputValue(question)}
                    className="text-xs bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 px-2 py-1 rounded transition-colors"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask TrashTalk AI about waste management..."
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white p-2 rounded-md transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}