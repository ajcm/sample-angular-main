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
export class Albums {
  sampleService: SampleService = inject(SampleService);

  albums: Album[] = [];
  userMap: Map<string, User> = new Map();

  constructor() {
    this.sampleService
      .getAlbums()
      .then((albums: Album[]) => {
        this.albums = albums;

      });

    this.userMap = this.sampleService.userMap;
  }


  getUserName(userId: string): string {
    return this.userMap.get(userId)?.name ?? 'Unknown';
  }


}
