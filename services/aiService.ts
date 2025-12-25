
import { GoogleGenAI, Type } from "@google/genai";
import { Product, Order } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getInventoryInsights = async (products: Product[], orders: Order[]) => {
  try {
    const prompt = `
      Analyze the following inventory and order data for a warehouse. 
      Products: ${JSON.stringify(products.map(p => ({ name: p.name, stock: p.stock, reorder: p.reorderLevel })))}
      Recent Orders: ${JSON.stringify(orders.slice(0, 5).map(o => ({ amount: o.totalAmount, items: o.items.length })))}
      
      Provide a brief business summary including:
      1. Overall stock health.
      2. Priority items to reorder.
      3. Potential sales trends.
      Keep it professional and concise (max 3 bullet points).
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Unable to generate insights at this time.";
  } catch (error) {
    console.error("AI Insight Error:", error);
    return "Inventory analysis currently unavailable.";
  }
};
