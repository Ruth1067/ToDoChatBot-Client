import axios from "axios";
import { Message } from "../types/message";

export const sendQuery = async (query: string): Promise<string> => {
  try {
    const response = await axios.post("http://127.0.0.1:8000/api/chat", { message: query });
    return response.data.response; // ניגשת רק לשדה 'response'
  } catch (error) {
    console.error(error);
    return "❌ ישנה בעיה בשרת";
  }
};
