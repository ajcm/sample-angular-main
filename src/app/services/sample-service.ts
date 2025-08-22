import { Injectable } from '@angular/core';
import { Album, User, Photo } from './interface';

@Injectable({
    providedIn: 'root'
})
export class SampleService {
    readonly albumsUrl = 'https://jsonplaceholder.typicode.com/albums';
    readonly usersUrl = 'https://jsonplaceholder.typicode.com/users';

    readonly userMap: Map<string, User> = new Map();
    readonly albumsMap: Map<string, Album> = new Map();


    constructor() {

        this.getAlbums().then((albums: Album[]) => {
            albums.forEach(x => {
                this.albumsMap.set(x.id+'', x);
            });
        });

        this.getUsers().then((users: User[]) => {
            users.forEach(x => {
                this.userMap.set(x.id+'' , x);
            });
        });

    }

    async getAlbums(): Promise<Album[]> {
        const data = await fetch(this.albumsUrl);
        return (await data.json()) ?? [];
    }

    async getUsers(): Promise<User[]> {
        const data = await fetch(this.usersUrl);
        return (await data.json()) ?? [];
    }


    async getPhotos(albumId: string): Promise<Photo[]> {
        const data = await fetch(`${this.albumsUrl}/${albumId}/photos`);
        return (await data.json()) ?? [];
    }




}
