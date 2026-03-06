'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FileUp, CheckCircle2, AlertCircle, Loader2, FileType, Activity } from 'lucide-react';
import { uploadPatientPDF } from '@/lib/api';

export default function UploadReportPage() {
    const [file, setFile] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setUploadStatus('idle');
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setIsUploading(true);
        setUploadStatus('idle');

        try {
            await uploadPatientPDF(file);
            setUploadStatus('success');

            // Save to history
            const historyJson = localStorage.getItem('patientHistory') || '[]';
            const history = JSON.parse(historyJson);
            const newEntry = {
                id: Date.now(),
                patient: 'Dynamic Patient', // Mocking a name since we don't have user input for it yet
                fileName: file.name,
                action: 'Uploaded Report',
                date: 'Just now',
                status: 'Processed'
            };
            localStorage.setItem('patientHistory', JSON.stringify([newEntry, ...history].slice(0, 10)));
        } catch (error: any) {

            console.error('Upload failed:', error);
            setUploadStatus('error');
            setErrorMessage(error.response?.data?.detail || 'Failed to upload PDF report.');
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Upload Patient Report</h1>
                <p className="text-slate-500 mt-1">Securely upload and index patient medical documents for AI analysis.</p>
            </div>

            <Card className="border-2 border-dashed border-slate-200">
                <CardHeader className="text-center pb-2">
                    <div className="flex justify-center mb-4">
                        <div className={`rounded-full ${uploadStatus === 'success' ? 'bg-green-100' : 'bg-primary/10'} p-6`}>
                            {uploadStatus === 'success' ? (
                                <CheckCircle2 className="h-12 w-12 text-green-600" />
                            ) : (
                                <FileUp className="h-12 w-12 text-primary" />
                            )}
                        </div>
                    </div>
                    <CardTitle>{uploadStatus === 'success' ? 'PDF Processed Successfully' : 'Select Patient Record'}</CardTitle>
                    <CardDescription>
                        {uploadStatus === 'success'
                            ? 'The report has been indexed and is ready for clinical chat.'
                            : 'Support for PDF medical reports only. Max size 10MB.'}
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {uploadStatus !== 'success' && (
                        <div className="grid w-full items-center gap-4">
                            <div className="flex flex-col space-y-2">
                                <Label htmlFor="pdf" className="text-sm font-semibold">Medical Report (PDF)</Label>
                                <div className="flex gap-2">
                                    <Input
                                        id="pdf"
                                        type="file"
                                        accept=".pdf"
                                        onChange={handleFileChange}
                                        className="cursor-pointer"
                                    />
                                </div>
                                {file && (
                                    <div className="flex items-center gap-2 mt-2 p-2 bg-slate-50 rounded border text-sm text-slate-600">
                                        <FileType className="h-4 w-4 text-blue-500" />
                                        <span className="font-medium truncate">{file.name}</span>
                                        <span className="text-[10px] text-slate-400">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {uploadStatus === 'success' && (
                        <div className="p-4 bg-green-50 border border-green-100 rounded-lg space-y-3">
                            <p className="text-sm text-green-800 font-medium">
                                Patient report indexed successfully. You can now chat with the report to extract insights.
                            </p>
                            <div className="flex gap-3">
                                <Button variant="outline" className="flex-1 bg-white border-green-200 text-green-700 hover:bg-green-50" onClick={() => {
                                    setUploadStatus('idle');
                                    setFile(null);
                                }}>
                                    Upload Another
                                </Button>
                                <Link
                                    href="/chat-report"
                                    className={cn(buttonVariants(), "flex-1 bg-green-600 hover:bg-green-700 text-white")}
                                >
                                    Go to Chat
                                </Link>

                            </div>
                        </div>
                    )}

                    {uploadStatus === 'error' && (
                        <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex items-start gap-3">
                            <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                            <div className="space-y-1">
                                <p className="text-sm font-semibold text-destructive">Upload Failed</p>
                                <p className="text-xs text-destructive/80">{errorMessage}</p>
                            </div>
                        </div>
                    )}
                </CardContent>
                {uploadStatus === 'idle' && (
                    <CardFooter>
                        <Button
                            className="w-full h-12 text-lg font-semibold"
                            onClick={handleUpload}
                            disabled={!file || isUploading}
                        >
                            {isUploading ? (
                                <>
                                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                    Processing PDF...
                                </>
                            ) : (
                                'Submit for Analysis'
                            )}
                        </Button>
                    </CardFooter>
                )}
            </Card>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-4 items-center">
                <div className="bg-white rounded-full p-2 border border-blue-100 shadow-sm">
                    <Activity className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                    <p className="text-sm font-semibold text-blue-900">Why upload reports?</p>
                    <p className="text-xs text-blue-800/70">Our SolaceAI indexing engine extracts medication, laboratory results, and clinical findings to help you make faster, more accurate decisions.</p>
                </div>
            </div>
        </div>
    );
}
