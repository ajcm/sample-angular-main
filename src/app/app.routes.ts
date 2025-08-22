import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Admin } from './admin/admin';
import { Albums } from './albums-home/albums-home';
import { UsersHome } from './users-home/users-home';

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

    {
        path: 'users',
        component: UsersHome,
    },
    //----------------------------------
    {
        path: 'albums',
        component: Albums,
    },
    {
        path: 'album-details/:id',
        component: AlbumDetails
    },
];