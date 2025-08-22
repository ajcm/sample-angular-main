import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { RouterLink, RouterOutlet } from '@angular/router';

import { Album, User } from '../services/interface'
import { SampleService } from '../services/sample-service'

@Component({
  selector: 'app-albums',
  imports: [MatCardModule, RouterLink, RouterOutlet],
  templateUrl: './albums-home.html',
  styleUrl: './albums-home.scss'
})
export class AlbumsHome {
  sampleService: SampleService = inject(SampleService);

  albums: Album[] = [];


  constructor() {
    this.sampleService
      .getAlbums()
      .then((albums: Album[]) => {
        this.albums = albums;

      });
  }


  getUserName(userId: string): string {

    console.log(this.sampleService.userMap);

    return this.sampleService.userMap.get(userId)?.name ?? 'Unknown';
  }


}
