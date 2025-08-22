import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterLink, RouterOutlet } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { Album, User, Photo } from '../services/interface';
import { SampleService } from '../services/sample-service'

@Component({
  selector: 'app-album-details',
  imports: [RouterLink, MatCardModule],
  templateUrl: './album-details.html',
  styleUrl: './album-details.scss'
})
export class AlbumDetails {

  sampleService: SampleService = inject(SampleService);
  route: ActivatedRoute = inject(ActivatedRoute);

  albumId: string | null;
  album: Album | null = null

  photos: Photo[] = [];
  photo: Photo | null = null


  constructor() {
    this.albumId = this.route.snapshot.params['id'];

    if (this.albumId != null) {
      this.album = this.sampleService.albumsMap.get(this.albumId) ?? null;

      this.sampleService
        .getPhotos(this.albumId)
        .then((photos: Photo[]) => {
          this.photos = photos;

        });

    }// albumId
  }


  selectPhoto(selected: Photo | null): void {
  this.photo = selected;
}

}
