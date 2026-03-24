export const API_BASE = "http://localhost:8001";

export const fetchApi = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_BASE}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
  if (!response.ok) {
    const errorText = await response.text();
    try {
      const json = JSON.parse(errorText);
      throw new Error(json.detail || errorText);
    } catch (e: any) {
      if (e.message) throw e;
      throw new Error(errorText || "API Error");
    }
  }
  return response.json();
};

export const fetchFormData = async (endpoint: string, formData: FormData) => {
  const url = `${API_BASE}${endpoint}`;
  const response = await fetch(url, {
    method: "POST",
    body: formData,
  });
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "API Error");
  }
  return response.json();
};
