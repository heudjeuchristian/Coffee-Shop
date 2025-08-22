import { GoogleGenAI, Type } from "@google/genai";
import type { MenuItem, QuizAnswers, BrewRecommendation } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const menuSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      name: {
        type: Type.STRING,
        description: "The creative name of the coffee drink."
      },
      description: {
        type: Type.STRING,
        description: "A brief, enticing description of the drink."
      },
      price: {
        type: Type.STRING,
        description: "The price of the drink, formatted as a string (e.g., '$4.50')."
      }
    },
    required: ["name", "description", "price"]
  }
};

export const generateMenuItems = async (): Promise<MenuItem[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate a list of 8 creative and delicious-sounding coffee shop menu items. Include a mix of classic and unique drinks.",
      config: {
        responseMimeType: "application/json",
        responseSchema: menuSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedItems = JSON.parse(jsonText);
    
    // Basic validation to ensure we have an array
    if (!Array.isArray(parsedItems)) {
        console.error("Gemini API did not return an array.", parsedItems);
        throw new Error("Received invalid data format from the server.");
    }

    // Add placeholder images since the API doesn't provide them
    const menuItems: MenuItem[] = parsedItems.map((item: any, index: number) => ({
      name: item.name || 'Unnamed Drink',
      description: item.description || 'A delicious beverage.',
      price: item.price || '$?.??',
      image: `https://picsum.photos/id/${100 + index * 5}/200/200`
    }));

    return menuItems;

  } catch (error) {
    console.error("Error generating menu items:", error);
    // In case of an API error, return a fallback static menu
    return [
      { name: 'Classic Drip', description: 'Our signature house blend, smooth and balanced.', price: '$3.00', image: 'https://picsum.photos/id/225/200/200' },
      { name: 'Velvet Latte', description: 'Espresso with perfectly steamed milk and a delicate foam.', price: '$4.50', image: 'https://picsum.photos/id/305/200/200' },
      { name: 'Spiced Mocha', description: 'Rich chocolate, espresso, and a hint of cinnamon and nutmeg.', price: '$5.00', image: 'https://picsum.photos/id/431/200/200' },
      { name: 'Honey Lavender Haze', description: 'A dreamy latte with floral lavender and sweet honey.', price: '$5.50', image: 'https://picsum.photos/id/175/200/200' },
      { name: 'Cold Brew', description: 'Slow-steeped for 18 hours for a bold, low-acidity coffee.', price: '$4.75', image: 'https://picsum.photos/id/326/200/200' },
      { name: 'Espresso Tonic', description: 'A refreshing mix of chilled espresso and sparkling tonic water.', price: '$5.25', image: 'https://picsum.photos/id/1060/200/200' },
      { name: 'Matcha Green Tea Latte', description: 'Ceremonial grade matcha with steamed milk.', price: '$5.00', image: 'https://picsum.photos/id/101/200/200' },
      { name: 'Caramel Macchiato', description: 'Steamed milk marked with espresso and vanilla, topped with caramel.', price: '$4.75', image: 'https://picsum.photos/id/312/200/200' },
    ];
  }
};

const recommendationSchema = {
    type: Type.OBJECT,
    properties: {
        name: {
            type: Type.STRING,
            description: "The exact name of the recommended coffee drink from the provided menu list."
        },
        reason: {
            type: Type.STRING,
            description: "A short, friendly, and personalized reason why this specific drink is a good match for the user's preferences."
        }
    },
    required: ["name", "reason"]
};


export const getBrewRecommendation = async (answers: QuizAnswers, menu: MenuItem[]): Promise<BrewRecommendation> => {
    const prompt = `
      A customer is looking for a coffee recommendation. Here are their preferences:
      - Temperature: ${answers.temperature}
      - Flavor Profile: ${answers.flavor}
      - Style: ${answers.style}

      Here is the current menu:
      ${JSON.stringify(menu, null, 2)}

      Based on their preferences and the available menu, please recommend exactly one drink.
      The name of the drink you recommend MUST be one of the names from the menu provided.
      Provide a short, friendly reason for your choice.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: recommendationSchema,
            },
        });

        const jsonText = response.text.trim();
        const recommendation = JSON.parse(jsonText);
        
        if (!menu.some(item => item.name === recommendation.name)) {
            console.error("Gemini recommended a drink that is not on the menu:", recommendation.name);
            throw new Error("Invalid recommendation received.");
        }

        return recommendation;

    } catch (error) {
        console.error("Error generating brew recommendation:", error);
        return {
            name: menu.length > 1 ? menu[1].name : 'Velvet Latte',
            reason: "Our system is having a moment, but you can never go wrong with this timeless classic. It's a delightful and smooth choice for any coffee lover!"
        };
    }
};
