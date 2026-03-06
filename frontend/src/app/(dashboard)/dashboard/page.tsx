'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { FileUp, MessageSquare, Activity, ChevronRight, Clock, User, AlertCircle } from 'lucide-react';
import Link from 'next/link';

const actions = [
    {
        title: 'Upload Patient Report',
        description: 'Process new medical documents and index them for therapy analysis.',
        icon: FileUp,
        href: '/upload-report',
        color: 'bg-blue-500',
    },
    {
        title: 'Chat With Patient Report',
        description: 'Ask AI questions about specific patient documents and medical history.',
        icon: MessageSquare,
        href: '/chat-report',
        color: 'bg-indigo-500',
    },
    {
        title: 'Clinical Risk Analysis',
        description: 'Input symptoms and vitals to run a detailed risk assessment.',
        icon: Activity,
        href: '/analyze-patient',
        color: 'bg-cyan-500',
    },
];

export default function DashboardPage() {
    const [history, setHistory] = useState<any[]>([]);

    useEffect(() => {
        const historyJson = localStorage.getItem('patientHistory') || '[]';
        setHistory(JSON.parse(historyJson));
    }, []);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Welcome Doctor</h1>
                <p className="text-slate-500 mt-1">Ready for today's clinical decisions.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {actions.map((action) => (
                    <Card key={action.title} className="group hover:shadow-md transition-shadow">
                        <CardHeader>
                            <div className={`w-12 h-12 rounded-lg ${action.color}/10 flex items-center justify-center mb-2`}>
                                <action.icon className={`h-6 w-6 text-primary`} />
                            </div>
                            <CardTitle className="text-xl">{action.title}</CardTitle>
                            <CardDescription>{action.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Link
                                href={action.href}
                                className={cn(
                                    buttonVariants({ variant: "outline" }),
                                    "w-full group-hover:bg-primary group-hover:text-white transition-colors flex items-center justify-between"
                                )}
                            >
                                Explore <ChevronRight className="h-4 w-4" />
                            </Link>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Clock className="h-5 w-5 text-slate-400" />
                            Recent Patient Activity
                        </CardTitle>
                        <CardDescription>Real-time log of medical reports and analysis</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {history.length > 0 ? (
                            <div className="space-y-6">
                                {history.map((item) => (
                                    <div key={item.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center dark:bg-slate-800">
                                                <User className="h-5 w-5 text-slate-500" />
                                            </div>
                                            <div>
                                                <p className="font-medium">{item.fileName || item.patient}</p>
                                                <p className="text-xs text-slate-500">{item.action}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs font-semibold text-primary">{item.status}</p>
                                            <p className="text-[10px] text-slate-400">{item.date}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
                                <div className="p-3 bg-slate-50 rounded-full">
                                    <AlertCircle className="h-8 w-8 text-slate-300" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-900">No activity yet</p>
                                    <p className="text-xs text-slate-500">Upload a patient report to see activity here.</p>
                                </div>
                                <Link
                                    href="/upload-report"
                                    className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                                >
                                    Upload Now
                                </Link>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

