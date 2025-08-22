export interface Album {
  id: string;
  userId: string;
  title: string;
}

export interface User {
  id: string;
  name: string;
  username: string;
  email: string;

}

export interface Photo {
  id: string;
  title: string;
  url: string;
  thumbnailUrl: string;
  albumId: string;
}

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string | null;
}