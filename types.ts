
export type GroupId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface User {
  id: string;
  email: string;
  username: string;
  profilePic?: string;
  interests: {
    hobbies: string[];
    talents: string[];
    skills: string[];
    favoriteGames: string[];
    favoriteMovies: string[];
    genres: string[];
  };
  joinedAt: number;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  groupId: GroupId;
  content: string;
  imageUrl?: string;
  timestamp: number;
  comments: Comment[];
}

export interface Comment {
  id: string;
  userId: string;
  username: string;
  content: string;
  timestamp: number;
}

export interface Group {
  id: GroupId;
  name: string;
  description: string;
  color: string;
}

export const GROUPS: Group[] = [
  { id: 1, name: "Autistic Struggles", description: "Sharing personal journeys and challenges.", color: "bg-blue-500" },
  { id: 2, name: "Gaming Hub", description: "Favorite games and server recommendations.", color: "bg-purple-500" },
  { id: 3, name: "School Venting", description: "Discussing academic pressures and school life.", color: "bg-green-500" },
  { id: 4, name: "Work Venting", description: "Navigating the workplace and career advice.", color: "bg-orange-500" },
  { id: 5, name: "Movies & TV", description: "What we're watching and loving right now.", color: "bg-red-500" },
  { id: 6, name: "Hobbies & Talents", description: "Showcasing skills and niche interests.", color: "bg-yellow-500" },
  { id: 7, name: "Daily Life", description: "General chat about the everyday experience.", color: "bg-teal-500" },
];
