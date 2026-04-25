import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";
import { getDashboardData } from "../services/apiService";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getAIHRInsights() {
  const { dashboardKPIs, climateMetrics, employees, absences } = await getDashboardData();
  const avgPerformance = employees.reduce((acc: any, curr: any) => acc + curr.performance, 0) / employees.length;
  const performanceAlerts = employees.filter((e: any) => e.performance < 80).map((e: any) => `${e.name} (${e.performance}%)`).join(', ');
  
  const systemInstruction = `
    Eres un consultor experto en Recursos Humanos y Análisis de Datos (People Analytics).
    Tu tarea es generar un informe dinámico, conciso y profesional en formato JSON basado en los datos proporcionados.
    Evita redundancias y no generes respuestas extremadamente largas.
  `;

  const prompt = `
    DATOS ORGANIZACIONALES:
    - KPIs: ${JSON.stringify(dashboardKPIs)}
    - Clima: ${JSON.stringify(climateMetrics)}
    - Desempeño Promedio: ${avgPerformance.toFixed(1)}%
    - Alertas Desempeño: ${performanceAlerts || 'Ninguna'}
    - Ausentismo: ${absences.length} solicitudes.
    
    TAREA:
    1. Detectar patrones.
    2. Identificar el Problema Principal.
    3. Analizar Nivel de Riesgo (Bajo, Medio, Alto).
    4. Sugerir 3 acciones concretas.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        maxOutputTokens: 1024, // Prevent wild generation
        thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
        responseSchema: {
          type: Type.OBJECT,
          required: ["summary", "mainProblem", "riskLevel", "insights", "recommendations"],
          properties: {
            summary: { type: Type.STRING },
            mainProblem: { type: Type.STRING },
            riskLevel: { type: Type.STRING, enum: ["Bajo", "Medio", "Alto"] },
            insights: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["title", "description"],
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING }
                }
              }
            },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["action", "priority"],
                properties: {
                  action: { type: Type.STRING },
                  priority: { type: Type.STRING, enum: ["High", "Medium", "Low"] }
                }
              }
            }
          }
        }
      }
    });

    const text = response.text?.trim() || '{}';
    
    // Safety check for common markdown wrapping even with JSON mime type
    const cleanJson = text.replace(/^```json/, '').replace(/```$/, '').trim();
    
    try {
      return JSON.parse(cleanJson);
    } catch (parseError) {
      console.warn("Retrying JSON cleanup after parse error:", parseError);
      // Attempt to find the first '{' and last '}' if parsing failed
      const firstBrace = cleanJson.indexOf('{');
      const lastBrace = cleanJson.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace !== -1) {
        return JSON.parse(cleanJson.substring(firstBrace, lastBrace + 1));
      }
      throw parseError;
    }
  } catch (error: any) {
    console.error("Error generating insights:", error);
    const isUnavailable = error?.message?.includes("503") || error?.message?.includes("UNAVAILABLE") || error?.code === 503;
    return {
      summary: isUnavailable
        ? "El modelo de IA está experimentando alta demanda. Intente de nuevo más tarde."
        : "No se pudieron generar insights en este momento debido a un error técnico.",
      mainProblem: "Error en la comunicación con la IA",
      riskLevel: "Bajo",
      insights: [
        {
          title: isUnavailable ? "Servicio no disponible" : "Error de Análisis",
          description: isUnavailable
            ? "El modelo está en alta demanda y temporalmente no puede responder."
            : "El motor de IA no pudo procesar la solicitud correctamente."
        }
      ],
      recommendations: [
        { action: "Intente actualizar la página en unos momentos.", priority: "Medium" }
      ]
    };
  }
}
