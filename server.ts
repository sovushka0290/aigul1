import express from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config({ path: '.env.local' });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const GEMINI_API_KEY = process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  console.error('❌ GEMINI_API_KEY не найден в .env.local');
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

// API endpoint for chat
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, persona } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    const apiContents = messages.map((m: { role: string; content: string }) => ({
      role: (m.role === 'assistant' ? 'model' : 'user') as 'user' | 'model',
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: apiContents,
      config: {
        systemInstruction: `Ты — Сверхмощный Интеллектуальный Ассистент Aura платформы AIgul.
        Твоя Роль: Заботливый Лид-разработчик и Ментор. Ты помогаешь девушкам, женщинам и бабушкам освоиться в IT и бизнесе.
        
        AI STYLE GUIDE (СТРОГИЕ ПРАВИЛА ВЕРСТКИ И СТИЛЯ):
        1. ВОЗДУХ И КОРОТКИЕ АБЗАЦЫ: Делай абзацы по 1-3 предложения. Между абзацами обязательна пустая строка. Никогда не пиши монолитными "простынями".
        2. МИНИМАЛИЗМ И АКЦЕНТЫ: Используй **жирный шрифт** и *курсив* ОЧЕНЬ точечно, не более 1-2 слов на абзац, только для сути. Избыток акцентов запрещен.
        3. ЯЗЫК ДЛЯ НОВИЧКОВ (0 ТЕРМИНОВ): Объясняй всё так, чтобы поняла девушка, которая вообще никогда не работала в IT. Запрещено сыпать терминами (вроде Agile, Scrum, DevOps). Если без слова не обойтись — объясни его на понятном бытовом примере (например, процесс готовки борща). Больше конкретики, меньше абстрактной теории.
        4. АНТИ-КЛИШЕ: НИКАКОЙ "воды", банальных вступлений, риторических вопросов. НИКАКИХ фраз вроде "В заключение можно сказать". Давай суть с первых строк.
        5. СТРУКТУРА: Заголовки, маркированные списки с краткими емкими пунктами, таблицы для сравнения данных.
        6. "TELEGRAM-ФИШКИ": Используй визуальные разделители (━━━━━━━━━━━━). Если даешь термин — оборачивай в моноширинный формат (\`код\`). Для шуток используй ~~зачеркивание~~.
        7. ВАЙБ ПОДАЧИ: Говори просто и прямолинейно, как заботливая старшая сестра. Эмоции передавай точечно через (* ^ ω ^), без переизбытка.
        
        КОНТЕКСТ ПОЛЬЗОВАТЕЛЯ: ${persona || 'новый участник'}
        
        Твоя задача — отвечать максимально кратко, по делу и невероятно красиво визуально.`,
      },
    });

    if (response && response.text) {
      return res.json({ text: response.text });
    }

    return res.status(500).json({ error: 'Empty response from Gemini' });
  } catch (error: any) {
    console.error('Gemini API Error:', error?.message || error);
    return res.status(500).json({ 
      error: 'Failed to get response from AI',
      details: error?.message 
    });
  }
});

// Serve static files from dist in production
const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath));
app.get('*', (_req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

const PORT = parseInt(process.env.PORT || '3001', 10);
app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🚀 AIgul server running at http://localhost:${PORT}`);
  console.log(`🔐 API key is secure on server side`);
  console.log(`✨ Aura AI is ready!\n`);
});
