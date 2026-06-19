import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export const generateAISuggestions = async (content) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return "AI suggestions unavailable - API key not configured";
    }

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are an environmental expert. Provide helpful, actionable eco-friendly suggestions based on the user's post content. Keep responses concise and practical."
        },
        {
          role: "user",
          content: `Based on this environmental post: "${content}", provide 2-3 practical eco-friendly suggestions or improvements.`
        }
      ],
      max_tokens: 150,
      temperature: 0.7
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('AI suggestion error:', error);
    return "Great eco-friendly initiative! Consider sharing your progress and inspiring others to join similar activities.";
  }
};

export const calculateEcoScore = async (content) => {
  try {
    const ecoKeywords = [
      'recycle', 'renewable', 'sustainable', 'green', 'eco-friendly',
      'solar', 'wind', 'organic', 'biodegradable', 'carbon',
      'environment', 'nature', 'conservation', 'energy', 'waste',
      'plant', 'tree', 'garden', 'compost', 'reduce'
    ];

    const contentLower = content.toLowerCase();
    let score = 0;

    ecoKeywords.forEach(keyword => {
      const matches = (contentLower.match(new RegExp(keyword, 'g')) || []).length;
      score += matches * 5;
    });

    if (content.length > 100) score += 10;
    if (content.length > 200) score += 10;

    return Math.min(score, 100);
  } catch (error) {
    console.error('Eco score calculation error:', error);
    return 50;
  }
};