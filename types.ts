export interface Anime {
  id: string;
  title: string;
  synopsis: string;
  thumbnailUrl: string; // Portrait image for cards
  coverUrl: string; // Landscape image for hero/banner
  genres: string[];
  rating: number; // 0-10
  year: number;
  episodes: number;
  status: 'Airing' | 'Completed';
  cast?: string[];
  studio?: string;
}

export interface Episode {
  id: string;
  number: number;
  title: string;
  thumbnailUrl: string;
  embedUrl: string; // URL para iframe
}

export enum StreamServer {
  LEVE1_VIP = "Leve1 Player (VIP)",
  ANIMES_ONLINE = "AnimesOnlineCC",
  ANIMES_ROLL = "AnimesRoll",
  ANIMES_DIGITAL = "AnimesDigital",
  BACKUP_PLAYER = "Player Backup"
}

export interface AnimeDetails extends Anime {
  episodeList: Episode[];
  relatedAnimes: Anime[];
}