import { GoogleGenAI, Type } from "@google/genai";
import { Anime, AnimeDetails, Episode, StreamServer } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelName = "gemini-2.5-flash";

// Helper to clean JSON string if needed
const parseResponse = (text: string) => {
  try {
    return JSON.parse(text);
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return [];
  }
};

// --- API SIMULATION FOR ANIMESONLINE, ANIMESROLL, ANIMESDIGITAL ---

export const fetchFeaturedAnime = async (): Promise<Anime[]> => {
  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: "List 5 trending popular anime (mix of Shonen, Seinen, Isekai) currently popular on sites like AnimesOnline and AnimesRoll. Return strictly JSON.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              synopsis: { type: Type.STRING },
              genres: { type: Type.ARRAY, items: { type: Type.STRING } },
              rating: { type: Type.NUMBER },
              year: { type: Type.NUMBER },
              episodes: { type: Type.NUMBER },
              status: { type: Type.STRING, enum: ["Airing", "Completed"] },
            },
          },
        },
      },
    });
    
    const data = parseResponse(response.text);
    return data.map((anime: any, index: number) => ({
      ...anime,
      thumbnailUrl: `https://picsum.photos/300/450?random=${index + 10}`,
      coverUrl: `https://picsum.photos/1200/600?random=${index + 20}`
    }));

  } catch (error) {
    console.error("Gemini API Error:", error);
    return [];
  }
};

export const fetchAnimeByCategory = async (category: string): Promise<Anime[]> => {
  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: `List 12 popular anime in the genre: ${category}. Return strictly JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              synopsis: { type: Type.STRING },
              genres: { type: Type.ARRAY, items: { type: Type.STRING } },
              rating: { type: Type.NUMBER },
              year: { type: Type.NUMBER },
            },
          },
        },
      },
    });

    const data = parseResponse(response.text);
    return data.map((anime: any, index: number) => ({
      ...anime,
      thumbnailUrl: `https://picsum.photos/300/450?random=${index + 100}`,
      coverUrl: `https://picsum.photos/1200/600?random=${index + 200}`,
      episodes: 12 + index, // Mock
      status: 'Completed'
    }));
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const searchAnimeByQuery = async (query: string): Promise<Anime[]> => {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: `Search for anime matching query: "${query}". List 8 results. Return strictly JSON.`,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  synopsis: { type: Type.STRING },
                  genres: { type: Type.ARRAY, items: { type: Type.STRING } },
                  rating: { type: Type.NUMBER },
                  year: { type: Type.NUMBER },
                },
              },
            },
          },
      });
  
      const data = parseResponse(response.text);
      return data.map((anime: any, index: number) => ({
        ...anime,
        thumbnailUrl: `https://picsum.photos/300/450?random=${index + 500}`,
        coverUrl: `https://picsum.photos/1200/600?random=${index + 600}`,
        episodes: 24,
        status: 'Airing'
      }));
    } catch (error) {
      console.error(error);
      return [];
    }
  };

// NEW: Fetch Full Details simulating a scrape from external sites
export const fetchAnimeDetails = async (id: string): Promise<AnimeDetails | null> => {
    try {
        const response = await ai.models.generateContent({
            model: modelName,
            contents: `Generate detailed metadata for anime ID "${id}" (or a similar real anime if ID is generic). 
            Include a synopsis, studio, cast, and a list of 12 episodes with titles. Return strictly JSON.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        id: { type: Type.STRING },
                        title: { type: Type.STRING },
                        synopsis: { type: Type.STRING },
                        genres: { type: Type.ARRAY, items: { type: Type.STRING } },
                        rating: { type: Type.NUMBER },
                        year: { type: Type.NUMBER },
                        status: { type: Type.STRING },
                        studio: { type: Type.STRING },
                        episodesData: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    number: { type: Type.NUMBER },
                                    title: { type: Type.STRING }
                                }
                            }
                        }
                    }
                }
            }
        });

        const data = JSON.parse(response.text);
        
        // Generate mock episode objects
        const episodeList: Episode[] = data.episodesData.map((ep: any, i: number) => ({
            id: `${id}-ep-${ep.number}`,
            number: ep.number,
            title: ep.title,
            thumbnailUrl: `https://picsum.photos/300/170?random=${i + 1000}`,
            embedUrl: "" // Will be generated dynamically based on server selection
        }));

        return {
            id: data.id || id,
            title: data.title || "Anime Title",
            synopsis: data.synopsis,
            thumbnailUrl: `https://picsum.photos/300/450?random=${id}`,
            coverUrl: `https://picsum.photos/1200/600?random=${id}`,
            genres: data.genres || ["Action", "RPG"],
            rating: data.rating || 9.0,
            year: data.year || 2024,
            episodes: episodeList.length,
            status: 'Airing',
            studio: data.studio || "Studio Unknown",
            cast: ["Voice Actor A", "Voice Actor B"],
            episodeList: episodeList,
            relatedAnimes: []
        };
    } catch (error) {
        console.error("Error fetching details:", error);
        return null;
    }
};

// NEW: Async function to fetch from our API or Fallback
export const getStreamUrl = async (title: string, episode: number, server: StreamServer): Promise<string> => {
    
    // Attempt to use the real scraping API first (Only works if deployed on Vercel)
    if (server === StreamServer.ANIMES_ONLINE || server === StreamServer.LEVE1_VIP) {
        try {
            console.log("Tentando buscar na API de Scraping...");
            // Encode title securely
            const encodedTitle = encodeURIComponent(title);
            const apiUrl = `/api/stream?title=${encodedTitle}&ep=${episode}`;
            
            const response = await fetch(apiUrl);
            
            if (response.ok) {
                const data = await response.json();
                if (data.player) {
                    return data.player;
                }
            } else {
                 console.warn(`API retornou erro ${response.status}. Usando fallback.`);
            }
        } catch (e) {
            console.warn("API indisponível (ambiente local). Usando fallback de simulação.");
        }
    }

    // FALLBACK SIMULATION (For Preview Mode)
    // In a real scenario, this switch would handle different API endpoints per provider
    switch (server) {
        case StreamServer.ANIMES_ROLL:
            // Simulates an embed from AnimesRoll (often uses internal players)
            return `https://www.youtube.com/embed/QZw-D-R5F08?autoplay=1&controls=1&rel=0&modestbranding=1`; 
        
        case StreamServer.ANIMES_DIGITAL:
            // Simulates AnimesDigital (often uses Blogger or distinct players)
            return `https://www.youtube.com/embed/M26yq5P5rEA?autoplay=1&controls=1&rel=0&modestbranding=1`;
        
        case StreamServer.ANIMES_ONLINE:
             // Fallback for AnimesOnlineCC if API fails
             return `https://www.youtube.com/embed/jM-j15f-i20?autoplay=1&controls=1&rel=0&modestbranding=1`;
        
        case StreamServer.BACKUP_PLAYER:
             return `https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&controls=1`;

        case StreamServer.LEVE1_VIP:
        default:
            // High speed direct stream (Simulated VIP server)
            return `https://www.youtube.com/embed/b7k3P327sD4?autoplay=1&controls=1&rel=0&modestbranding=1`; 
    }
};