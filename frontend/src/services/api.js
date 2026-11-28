import { validateRetinalFundusImage } from '../utils/validateFundus';

const API_BASE_URL = import.meta.env.VITE_API_URL || '';

export async function analyzeFundusImage(file) {
  const validation = await validateRetinalFundusImage(file);
  if (!validation.valid) {
    throw new Error(validation.reason);
  }

  if (!API_BASE_URL) {
    await new Promise((resolve) => setTimeout(resolve, 1800));

    const seed = file.size % 5;
    const mockTemplates = [
      {
        predicted_grade: 0,
        predicted_label: 'No DR',
        probabilities: {
          'No DR': 0.86,
          Mild: 0.08,
          Moderate: 0.04,
          Severe: 0.01,
          'Proliferative DR': 0.01,
        },
      },
      {
        predicted_grade: 2,
        predicted_label: 'Moderate',
        probabilities: {
          'No DR': 0.03,
          Mild: 0.08,
          Moderate: 0.72,
          Severe: 0.12,
          'Proliferative DR': 0.05,
        },
      },
      {
        predicted_grade: 1,
        predicted_label: 'Mild',
        probabilities: {
          'No DR': 0.14,
          Mild: 0.68,
          Moderate: 0.13,
          Severe: 0.03,
          'Proliferative DR': 0.02,
        },
      },
      {
        predicted_grade: 3,
        predicted_label: 'Severe',
        probabilities: {
          'No DR': 0.02,
          Mild: 0.05,
          Moderate: 0.16,
          Severe: 0.64,
          'Proliferative DR': 0.13,
        },
      },
      {
        predicted_grade: 4,
        predicted_label: 'Proliferative DR',
        probabilities: {
          'No DR': 0.01,
          Mild: 0.02,
          Moderate: 0.06,
          Severe: 0.15,
          'Proliferative DR': 0.76,
        },
      },
    ];

    return {
      ...mockTemplates[seed],
      model_version: 'roboflow-dr-v1 (demo-mode)',
    };
  }

  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE_URL}/predict`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.detail || 'Gagal memproses gambar fundus pada server.');
  }

  return response.json();
}