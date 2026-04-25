import { getDashboardData } from '../services/apiService';

const API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const DISABLE_AI = import.meta.env.VITE_DISABLE_AI === 'true';
const GROQ_MODEL = 'groq-1';
const GROQ_URL = `https://api.groq.com/v1/models/${GROQ_MODEL}/outputs`;

function extractGroqText(responseBody: any): string {
  if (!responseBody) return '';

  if (typeof responseBody.output === 'string') {
    return responseBody.output;
  }

  if (typeof responseBody.output_text === 'string') {
    return responseBody.output_text;
  }

  if (Array.isArray(responseBody.output)) {
    const first = responseBody.output[0];
    if (typeof first === 'string') {
      return first;
    }
    if (Array.isArray(first) && typeof first[0] === 'string') {
      return first.join('');
    }
    if (first?.content) {
      const content = Array.isArray(first.content) ? first.content : [first.content];
      return content.map((item: any) => item?.text ?? '').join('');
    }
  }

  if (Array.isArray(responseBody.results)) {
    const output = responseBody.results[0]?.output;
    if (typeof output === 'string') {
      return output;
    }
    if (Array.isArray(output)) {
      const first = output[0];
      if (typeof first === 'string') {
        return first;
      }
      if (first?.content) {
        const content = Array.isArray(first.content) ? first.content : [first.content];
        return content.map((item: any) => item?.text ?? '').join('');
      }
    }
  }

  if (Array.isArray(responseBody.choices)) {
    return responseBody.choices[0]?.message?.content?.[0]?.text ?? '';
  }

  return JSON.stringify(responseBody);
}

export async function getAIHRInsights() {
  if (DISABLE_AI) {
    return {
      summary: 'Las capacidades de IA están temporalmente deshabilitadas.',
      mainProblem: 'IA desactivada',
      riskLevel: 'Bajo',
      insights: [
        {
          title: 'Modo de ahorro de tokens activo',
          description: 'No se están realizando llamadas a la API de IA para conservar el uso de tokens.',
        },
      ],
      recommendations: [
        { action: 'Revisa el modo IA si deseas reanudar los análisis en cualquier momento.', priority: 'Low' },
      ],
    };
  }

  if (!API_KEY) {
    throw new Error('VITE_GROQ_API_KEY is not configured.');
  }

  const { dashboardKPIs, climateMetrics, employees, absences } = await getDashboardData();
  const avgPerformance = employees.reduce((acc: any, curr: any) => acc + curr.performance, 0) / Math.max(employees.length, 1);
  const performanceAlerts = employees.filter((e: any) => e.performance < 80).map((e: any) => `${e.name} (${e.performance}%)`).join(', ');

  const systemInstruction = `
    Eres un consultor experto en Recursos Humanos y Análisis de Datos (People Analytics).
    Tu tarea es generar un informe dinámico, conciso y profesional en formato JSON basado en los datos proporcionados.
    Evita redundancias y no generes respuestas extremadamente largas.
  `;

  const prompt = `DATOS ORGANIZACIONALES:\n- KPIs: ${JSON.stringify(dashboardKPIs)}\n- Clima: ${JSON.stringify(climateMetrics)}\n- Desempeño Promedio: ${avgPerformance.toFixed(1)}%\n- Alertas Desempeño: ${performanceAlerts || 'Ninguna'}\n- Ausentismo: ${absences.length} solicitudes.\n\nTAREA:\n1. Detectar patrones.\n2. Identificar el Problema Principal.\n3. Analizar Nivel de Riesgo (Bajo, Medio, Alto).\n4. Sugerir 3 acciones concretas.\n`;

  try {
    const response = await fetch(GROQ_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({ input: prompt }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Groq API request failed (${response.status}): ${errorText}`);
    }

    const responseBody = await response.json();
    const text = extractGroqText(responseBody).trim() || '{}';
    const cleanJson = text.replace(/^```json/, '').replace(/```$/, '').trim();

    try {
      return JSON.parse(cleanJson);
    } catch (parseError) {
      const firstBrace = cleanJson.indexOf('{');
      const lastBrace = cleanJson.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace !== -1) {
        return JSON.parse(cleanJson.substring(firstBrace, lastBrace + 1));
      }
      throw parseError;
    }
  } catch (error: any) {
    console.error('Error generating Groq insights:', error);
    const isUnavailable = error?.message?.includes('503') || error?.message?.includes('UNAVAILABLE') || error?.message?.includes('429');
    return {
      summary: isUnavailable
        ? 'El modelo de IA está experimentando alta demanda. Intente de nuevo más tarde.'
        : 'No se pudieron generar insights en este momento debido a un error técnico.',
      mainProblem: 'Error en la comunicación con la IA',
      riskLevel: 'Bajo',
      insights: [
        {
          title: isUnavailable ? 'Servicio no disponible' : 'Error de Análisis',
          description: isUnavailable
            ? 'El modelo está en alta demanda y temporalmente no puede responder.'
            : 'El motor de IA no pudo procesar la solicitud correctamente.',
        },
      ],
      recommendations: [
        { action: 'Intente actualizar la página en unos momentos.', priority: 'Medium' },
      ],
    };
  }
}
