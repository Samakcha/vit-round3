'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Send, Bot, User, Loader2, Info, History } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { chatWithPatientPDF } from '@/lib/api';

interface Message {
    role: 'user' | 'ai';
    content: string;
}

const historyItems = [
    { id: 1, title: 'Patient Medications', date: '10:30 AM' },
    { id: 2, title: 'Chest Pain Symptoms', date: 'Yesterday' },
    { id: 3, title: 'Lab Results Summary', date: 'Oct 12' },
];

export default function ChatReportPage() {
    const [messages, setMessages] = useState<Message[]>([
        { role: 'ai', content: 'Hello Doctor. I have indexed the patient report. How can I assist you with clinical insights today?' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        setInput('');
        setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
        setIsLoading(true);

        try {
            const response = await chatWithPatientPDF(userMessage);
            setMessages(prev => [...prev, { role: 'ai', content: response.response || response.answer || 'I processed your request.' }]);
        } catch (error) {
            console.error('Chat failed:', error);
            setMessages(prev => [...prev, { role: 'ai', content: 'I encountered an error while processing the report. Please ensure the PDF was uploaded correctly.' }]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        const scrollContainer = document.querySelector('[data-radix-scroll-area-viewport]');
        if (scrollContainer) {
            scrollContainer.scrollTop = scrollContainer.scrollHeight;
        }
    }, [messages]);

    return (
        <div className="flex h-[calc(100vh-10rem)] gap-6">
            {/* Left Sidebar: Conversation History */}
            <Card className="w-80 flex-shrink-0 hidden lg:flex flex-col border-slate-200">
                <CardHeader className="border-b bg-slate-50/50 py-4 px-6">
                    <CardTitle className="text-sm font-semibold flex items-center gap-2">
                        <History className="h-4 w-4 text-slate-500" />
                        Previous Inquiries
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0 flex-1">
                    <ScrollArea className="h-full">
                        <div className="p-4 space-y-2">
                            {historyItems.map((item) => (
                                <button
                                    key={item.id}
                                    className="w-full text-left p-3 rounded-lg hover:bg-slate-100 transition-colors group"
                                >
                                    <p className="text-sm font-medium text-slate-700 truncate">{item.title}</p>
                                    <p className="text-[10px] text-slate-400 mt-1">{item.date}</p>
                                </button>
                            ))}
                        </div>
                    </ScrollArea>
                </CardContent>
                <CardFooter className="p-4 border-t bg-slate-50/30">
                    <Button variant="outline" className="w-full text-xs h-8 border-dashed">
                        View All History
                    </Button>
                </CardFooter>
            </Card>

            {/* Right Side: Chat Window */}
            <Card className="flex-1 flex flex-col border-slate-200 overflow-hidden shadow-sm">
                <CardHeader className="border-b px-6 py-4 flex flex-row items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <Bot className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <CardTitle className="text-lg">AI Clinical Assistant</CardTitle>
                            <div className="flex items-center gap-1.5 text-xs text-green-600 font-medium">
                                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                                Live: Patient Report Indexed
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="text-slate-400">
                            <Info className="h-5 w-5" />
                        </Button>
                    </div>
                </CardHeader>

                <CardContent className="flex-1 p-0 overflow-hidden relative">
                    <ScrollArea className="h-full px-6 py-4">
                        <div className="space-y-6 max-w-4xl mx-auto">
                            {messages.map((message, index) => (
                                <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`flex gap-3 max-w-[85%] ${message.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                        <Avatar className={`h-8 w-8 ${message.role === 'ai' ? 'bg-primary/10' : 'bg-slate-100'}`}>
                                            <AvatarFallback className={message.role === 'ai' ? 'text-primary' : 'text-slate-600'}>
                                                {message.role === 'ai' ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className={`rounded-2xl px-4 py-3 text-sm shadow-sm ${message.role === 'user'
                                            ? 'bg-primary text-white rounded-tr-none'
                                            : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200'
                                            }`}>
                                            <div className="prose prose-sm dark:prose-invert max-w-none prose-p:leading-relaxed">
                                                <ReactMarkdown>{message.content}</ReactMarkdown>
                                            </div>
                                            {message.role === 'ai' && message.content.toLowerCase().includes('medication') && (
                                                <div className="mt-3 pt-3 border-t border-slate-200 border-dashed text-[10px] text-slate-400 italic">
                                                    Disclaimer: AI clinical insights are for decision support only. Consult formal medical records.
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className="flex gap-3 max-w-[85%]">
                                        <Avatar className="h-8 w-8 bg-primary/10">
                                            <AvatarFallback className="text-primary">
                                                <Bot className="h-4 w-4" />
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="bg-slate-100 text-slate-800 rounded-2xl rounded-tl-none px-4 py-3 text-sm border border-slate-200 flex items-center gap-2">
                                            <Loader2 className="h-4 w-4 animate-spin text-primary" />
                                            <span className="text-slate-500 italic">AI is analyzing the report...</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                </CardContent>

                <CardFooter className="border-t p-6 bg-slate-50/50">
                    <form
                        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                        className="flex w-full items-center gap-3 max-w-4xl mx-auto"
                    >
                        <Input
                            placeholder="Ask about medications, symptoms, or findings..."
                            className="flex-1 bg-white h-12 shadow-sm border-slate-200 px-4"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            disabled={isLoading}
                        />
                        <Button type="submit" size="icon" className="h-12 w-12 shadow-md" disabled={isLoading}>
                            <Send className="h-5 w-5" />
                        </Button>
                    </form>
                </CardFooter>
            </Card>
        </div>
    );
}
