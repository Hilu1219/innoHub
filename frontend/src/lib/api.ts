/**
 * InnoHub — Django Backend REST API Client
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

export async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `API error (${response.status}): ${response.statusText}`);
  }

  return response.json();
}

/* Django Endpoints Helper Methods */

// Fetch all challenges from Django API
export async function getDjangoChallenges() {
  return apiRequest('/challenges/');
}

// Post a new challenge to Django API
export async function createDjangoChallenge(data: {
  title: string;
  category: string;
  description: string;
  reward?: string;
  deadline: string;
}) {
  return apiRequest('/challenges/', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// Submit a solution to Django API
export async function submitDjangoSolution(data: {
  challenge_id: string;
  title: string;
  description: string;
}) {
  return apiRequest('/solutions/', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// User Login to Django Auth API
export async function loginDjangoUser(credentials: { username: string; password?: string }) {
  return apiRequest('/auth/login/', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}
