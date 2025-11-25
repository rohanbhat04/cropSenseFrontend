const API_URL = 'http://localhost:8000/api';

// Generic fetch helper
async function apiCall(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, options);
  if (!response.ok) throw new Error('API call failed');
  return response.json();
}

// Chat APIs
export async function sendChatMessage(message, image = null) {
  const formData = new FormData();
  formData.append('message', message);
  if (image) formData.append('image', image);
  
  return apiCall('/chat', {
    method: 'POST',
    body: formData,
  });
}

export async function sendVoiceNote(audioBlob) {
  const formData = new FormData();
  formData.append('audio', audioBlob, 'voice.wav');
  
  return apiCall('/voice', {
    method: 'POST',
    body: formData,
  });
}

// Soil Analysis APIs
export async function analyzePDF(file) {
  const formData = new FormData();
  formData.append('file', file);
  
  return apiCall('/soil/analyze-pdf', {
    method: 'POST',
    body: formData,
  });
}

export async function analyzeManualData(soilData) {
  return apiCall('/soil/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(soilData),
  });
}

export async function getRecommendations(analysisId) {
  return apiCall(`/soil/recommendations/${analysisId}`);
}