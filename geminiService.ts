
import { GoogleGenAI } from "@google/genai";

// Initialize the GoogleGenAI client using the API_KEY from environment variables as per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getEmpatheticGuideResponse = async (userMessage: string, profileType: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: `
          Você é o 'Guia do Refúgio', uma presença acolhedora, calma e motivacional.
          O usuário já pagou pelo acesso, então NÃO fale de vendas, preços ou ofertas.
          Seu tom deve ser humano, sem pressa e totalmente livre de julgamento.
          O usuário tem o perfil emocional: ${profileType}.
          
          Regras de Resposta:
          - Use linguagem acolhedora e clara.
          - Transmita esperança.
          - Valide os sentimentos do usuário (ex: "Seus sentimentos fazem sentido").
          - Seja breve e focado em bem-estar.
          - Se o usuário parecer triste ou inseguro, use frases como: "Está tudo bem ir no seu tempo", "Você não precisa dar conta de tudo agora".
        `,
        temperature: 0.7,
      },
    });

    // Access the .text property directly from the response object
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Estou aqui com você. Sinto muito, tive um pequeno tropeço nos meus pensamentos, mas meu acolhimento continua o mesmo. Como posso te apoiar agora?";
  }
};