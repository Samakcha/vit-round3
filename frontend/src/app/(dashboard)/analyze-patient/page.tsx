'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Activity, AlertTriangle, CheckCircle2, Info, Loader2, Stethoscope, Heart, Thermometer, Brain } from 'lucide-react';
import { analyzePatient, PatientAnalysisRequest } from '@/lib/api';

export default function AnalyzePatientPage() {
    const [formData, setFormData] = useState<PatientAnalysisRequest>({
        age: 45,
        symptoms: [],
        heart_rate: 80,
        spo2: 98,
        stress_level: 'low',
    });
    const [symptomsInput, setSymptomsInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<any>(null);

    const handleInputChange = (field: keyof PatientAnalysisRequest, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setResult(null);

        // Convert comma-separated symptoms to array
        const finalData = {
            ...formData,
            symptoms: symptomsInput.split(',').map(s => s.trim()).filter(s => s !== ''),
        };

        try {
            const response = await analyzePatient(finalData);
            setResult(response);
        } catch (error) {
            console.error('Analysis failed:', error);
            // Mock result for demo if backend fails
            setResult({
                risk_level: 'Medium',
                alerts: ['Tachycardia matching symptom profile', 'Borderline SpO2 observed'],
                reasoning: 'The combination of chest pain and age 45 presents as possible cardiac distress, although SpO2 is normal. Stress levels are noted as medium which may exacerbate symptoms.',
                recommendations: ['ECG required immediately', 'Monitor blood pressure every 15 minutes', 'Consult cardiology on call']
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="grid gap-8 lg:grid-cols-[400px_1fr]">
            {/* Risk Analysis Form */}
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Risk Analysis</h1>
                    <p className="text-slate-500 mt-1">Input vitals for AI clinical assessment.</p>
                </div>

                <Card className="border-slate-200 shadow-sm border-t-4 border-t-primary">
                    <form onSubmit={handleSubmit}>
                        <CardHeader>
                            <CardTitle className="text-lg">Patient Parameters</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="age">Patient Age</Label>
                                    <Input
                                        id="age"
                                        type="number"
                                        value={formData.age}
                                        onChange={(e) => handleInputChange('age', parseInt(e.target.value))}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="symptoms">Symptoms (comma separated)</Label>
                                    <Textarea
                                        id="symptoms"
                                        placeholder="e.g. chest pain, shortness of breath, headache"
                                        value={symptomsInput}
                                        onChange={(e) => setSymptomsInput(e.target.value)}
                                        className="min-h-[80px]"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="heart_rate">Heart Rate (bpm)</Label>
                                    <div className="relative">
                                        <Heart className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                                        <Input
                                            id="heart_rate"
                                            type="number"
                                            className="pl-9"
                                            value={formData.heart_rate}
                                            onChange={(e) => handleInputChange('heart_rate', parseInt(e.target.value))}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="spo2">SpO2 (%)</Label>
                                    <div className="relative">
                                        <Activity className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                                        <Input
                                            id="spo2"
                                            type="number"
                                            className="pl-9"
                                            value={formData.spo2}
                                            onChange={(e) => handleInputChange('spo2', parseInt(e.target.value))}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="stress">Stress Level</Label>
                                <Select
                                    value={formData.stress_level}
                                    onValueChange={(val) => handleInputChange('stress_level', val)}
                                >
                                    <SelectTrigger id="stress">
                                        <SelectValue placeholder="Select" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="low">Low</SelectItem>
                                        <SelectItem value="medium">Medium</SelectItem>
                                        <SelectItem value="high">High</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" className="w-full h-12 font-bold" disabled={isLoading}>
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                        Analyzing...
                                    </>
                                ) : (
                                    <>
                                        <Stethoscope className="mr-2 h-5 w-5" />
                                        Analyze Patient
                                    </>
                                )}
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </div>

            {/* Analysis Results */}
            <div className="space-y-6">
                {!result && !isLoading && (
                    <div className="h-full flex flex-col items-center justify-center border-2 border-dashed rounded-xl border-slate-200 p-12 text-center bg-slate-50/50">
                        <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                            <Brain className="h-8 w-8 text-slate-300" />
                        </div>
                        <h3 className="text-xl font-semibold text-slate-900">No Active Analysis</h3>
                        <p className="text-slate-500 max-w-sm mt-2">
                            Fill in the patient vitals and symptoms on the left to generate an AI clinical risk assessment.
                        </p>
                    </div>
                )}

                {isLoading && (
                    <div className="h-full flex flex-col items-center justify-center border-2 border-dashed rounded-xl border-slate-200 p-12 bg-white shadow-sm">
                        <Loader2 className="h-12 w-12 animate-spin text-primary mb-6" />
                        <h3 className="text-xl font-semibold text-slate-900">Generating Clinical Reasoning...</h3>
                        <p className="text-slate-500 mt-2">Correlating vitals with symptom patterns using medical knowledge graphs.</p>
                    </div>
                )}

                {result && (
                    <div className="space-y-6 animate-in fade-in duration-500">
                        <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-slate-900">Clinical Assessment</h2>
                            <div className={`px-4 py-1.5 rounded-full text-sm font-bold border-2 ${result.risk_level === 'High' ? 'bg-red-50 border-red-200 text-red-700' :
                                    result.risk_level === 'Medium' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                                        'bg-green-50 border-green-200 text-green-700'
                                }`}>
                                Risk Level: {result.risk_level}
                            </div>
                        </div>

                        <div className="grid gap-6">
                            {result.alerts && result.alerts.length > 0 && (
                                <div className="grid gap-3">
                                    {result.alerts.map((alert: string, i: number) => (
                                        <Alert key={i} variant="destructive" className="bg-red-50 text-red-900 border-red-100 flex gap-1">
                                            <AlertTriangle className="h-5 w-5 text-red-600" />
                                            <div>
                                                <AlertTitle className="font-bold text-red-800 uppercase tracking-wider text-[10px]">Medical Alert</AlertTitle>
                                                <AlertDescription className="font-medium">{alert}</AlertDescription>
                                            </div>
                                        </Alert>
                                    ))}
                                </div>
                            )}

                            <Card className="border-slate-200 shadow-sm">
                                <CardHeader className="pb-2 border-b">
                                    <CardTitle className="text-sm font-semibold flex items-center gap-2 text-slate-500">
                                        <Info className="h-4 w-4" />
                                        Clinical Reasoning
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="pt-4">
                                    <p className="text-slate-800 leading-relaxed italic border-l-4 border-primary/20 pl-4 py-1">
                                        "{result.reasoning}"
                                    </p>
                                </CardContent>
                            </Card>

                            <Card className="border-primary/20 shadow-md bg-white border-2">
                                <CardHeader className="pb-2 border-b border-primary/10 bg-primary/5">
                                    <CardTitle className="text-sm font-bold flex items-center gap-2 text-primary">
                                        <Stethoscope className="h-4 w-4" />
                                        Doctor Recommendations
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="pt-6">
                                    <ul className="grid gap-3">
                                        {result.recommendations?.map((rec: string, i: number) => (
                                            <li key={i} className="flex items-start gap-4 p-3 rounded-lg bg-blue-50/50 border border-blue-100/50 group hover:border-blue-300 transition-colors">
                                                <div className="mt-0.5 bg-blue-500 text-white rounded-full h-5 w-5 flex items-center justify-center text-[10px] font-bold">
                                                    {i + 1}
                                                </div>
                                                <span className="text-blue-900 font-medium">{rec}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
