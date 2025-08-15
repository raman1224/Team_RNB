import * as React from 'react';
import { useState, useRef, useEffect } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import './AIAssistant.css'; // We'll move styles to a CSS file

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your AI learning assistant. How can I help you today?", sender: 'ai' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  // Initialize Gemini API with proper error handling
  const getModel = () => {
    try {
      const genAI = new GoogleGenerativeAI('AIzaSyAzTzJLHxmThcLoH0DVZgWOWhAUFcv1m7U');
      return genAI.getGenerativeModel({ model: 'gemini-pro' });
    } catch (error) {
      console.error('API initialization error:', error);
      return null;
    }
  };

  const handleSend = async () => {
    if (inputValue.trim() === '' || isLoading) return;
    
    // Add user message
    const userMessage = { id: Date.now(), text: inputValue, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    const model = getModel();
    if (!model) {
      setMessages(prev => [
        ...prev,
        { 
          id: Date.now() + 1, 
          text: "API connection failed. Please check your network or API key.", 
          sender: 'ai' 
        }
      ]);
      setIsLoading(false);
      return;
    }

    try {
      // Get AI response
      const result = await model.generateContent(inputValue);
      const response = await result.response;
      const aiText = response.text();
      
      // Add AI response
      setMessages(prev => [
        ...prev,
        { id: Date.now() + 1, text: aiText, sender: 'ai' }
      ]);
    } catch (err) {
      console.error('API Error:', err);
      setMessages(prev => [
        ...prev,
        { 
          id: Date.now() + 1, 
          text: "I'm having trouble answering that. Could you try rephrasing or asking something else?", 
          sender: 'ai' 
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = (action: string) => {
    const actionPrompts: Record<string, string> = {
      'Explain concept': 'Explain this concept in simple terms: ',
      'Quiz me': 'Generate 3 multiple-choice questions about: ',
      'Study plan': 'Create a 3-day study plan for: ',
      'Resources': 'Suggest learning resources for: '
    };
    
    const prompt = actionPrompts[action] || action;
    setInputValue(prompt);
    
    // Focus input without navbar conflict
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
        inputRef.current.setSelectionRange(prompt.length, prompt.length);
      }
    }, 10);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="ai-assistant-container min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 dark:from-gray-900 dark:to-indigo-950 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Animated Header */}
        <div className="text-center mb-8 animate-fade-in-down">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-indigo-400">
            AI Learning Assistant
          </h1>
          <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Ask questions, get learning suggestions, and receive personalized guidance from your AI assistant
          </p>
        </div>

        {/* Enhanced 3D Chat Container */}
        <div 
          className="ai-chat-container bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-500 hover:shadow-3xl dark:shadow-purple-900/20"
        >
          <div className="p-1 bg-gradient-to-r from-purple-500 to-indigo-500"></div>
          
          {/* Messages Container */}
          <div 
            className="h-[50vh] overflow-y-auto p-4 md:p-6 space-y-4 bg-gradient-to-b from-white/90 to-indigo-50/50 dark:from-gray-800/90 dark:to-indigo-950/50"
          >
            {messages.map((message) => (
              <div 
                key={message.id}
                className={`max-w-[85%] p-4 rounded-2xl animate-message-in ${
                  message.sender === 'user' 
                    ? 'ml-auto bg-indigo-500 text-white rounded-br-none' 
                    : 'bg-gray-100 dark:bg-gray-700 rounded-bl-none'
                }`}
              >
                {message.text.split('\n').map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    <br />
                  </React.Fragment>
                ))}
              </div>
            ))}
            
            {isLoading && (
              <div className="max-w-[85%] p-4 rounded-2xl bg-gray-100 dark:bg-gray-700 rounded-bl-none animate-pulse">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"></div>
                  <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
          
          {/* Input Area - Fixed navbar conflict */}
          <div 
            className="p-4 md:p-6 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
          >
            <div className="flex gap-3">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about your coursework, concepts, or study tips..."
                className="flex-1 px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-750 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-purple-500 shadow-sm transition-all duration-300 hover:shadow-md"
                disabled={isLoading}
              />
              <button
                onClick={handleSend}
                disabled={isLoading}
                className="px-5 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-medium rounded-xl shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Sending...' : 'Send'}
              </button>
            </div>
            
            {/* AI Tools Suggestions */}
            <div className="mt-4 flex flex-wrap gap-2">
              {['Explain concept', 'Quiz me', 'Study plan', 'Resources'].map((tool) => (
                <button
                  key={tool}
                  onClick={() => handleQuickAction(tool)}
                  className="px-3 py-2 text-sm bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 rounded-lg hover:bg-indigo-200 dark:hover:bg-indigo-800 transition-all duration-300 transform hover:-translate-y-0.5 shadow hover:shadow-md disabled:opacity-50"
                  disabled={isLoading}
                >
                  {tool}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        {/* Features Grid with 3D cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Smart Tutor', desc: '24/7 personalized explanations', color: 'from-purple-500 to-indigo-500' },
            { title: 'Study Planner', desc: 'Creates optimized learning schedules', color: 'from-pink-500 to-rose-500' },
            { title: 'Knowledge Graph', desc: 'Visualize connections between concepts', color: 'from-teal-500 to-emerald-500' },
          ].map((feature, index) => (
            <div 
              key={index}
              className={`bg-gradient-to-br ${feature.color} p-1 rounded-2xl shadow-lg transform transition-all duration-500 hover:-translate-y-1 hover:shadow-xl feature-card`}
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl p-5 h-full">
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;