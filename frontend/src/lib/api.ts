import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const uploadPatientPDF = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/upload_pdf', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

export const chatWithPatientPDF = async (question: string) => {
    const response = await api.post('/chat_with_patient_pdf', { question });
    return response.data;
};

export interface PatientAnalysisRequest {
    age: number;
    symptoms: string[];
    heart_rate: number;
    spo2: number;
    stress_level: string;
}

export const analyzePatient = async (data: PatientAnalysisRequest) => {
    const response = await api.post('/analyze_patient', data);
    return response.data;
};

export default api;
