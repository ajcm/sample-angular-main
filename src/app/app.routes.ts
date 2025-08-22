import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Admin } from './admin/admin';

import { AlbumsHome } from './albums-home/albums-home';
import { UsersHome } from './users-home/users-home';
import { PostsHome } from './posts-home/posts-home';

import { AlbumDetails } from './album-details/album-details';

export const routes: Routes = [
    {
        path: '',
        component: Home,
    },
    {
        path: 'home',
        component: Home,
    },
    {
        path: 'admin',
        component: Admin,
    },
    //----------------------------------
    {
        path: 'users',
        component: UsersHome,
    },
    //----------------------------------
    {
        path: 'posts',
        component: PostsHome,
    },
    //----------------------------------
    {
        path: 'albums',
        component: AlbumsHome,
    },
    {
        path: 'album-details/:id',
        component: AlbumDetails
    },
];