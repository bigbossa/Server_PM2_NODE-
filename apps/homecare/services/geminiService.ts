import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getMaintenanceAdvice = async (applianceName: string, taskName: string): Promise<string> => {
  if (!apiKey) {
    return "ไม่พบ API Key กรุณาตรวจสอบการตั้งค่า";
  }

  try {
    const prompt = `
      คุณคือผู้เชี่ยวชาญด้านการดูแลรักษาบ้าน
      ฉันต้องการคำแนะนำสั้นๆ กระชับ และปลอดภัย (ประมาณ 3-4 ข้อ) 
      สำหรับงาน: "${taskName}" 
      ของอุปกรณ์: "${applianceName}"
      
      ตอบเป็นภาษาไทย ในรูปแบบ Bullet point ที่เข้าใจง่าย
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "ขออภัย ไม่สามารถดึงข้อมูลคำแนะนำได้ในขณะนี้";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "เกิดข้อผิดพลาดในการเชื่อมต่อกับ AI";
  }
};
