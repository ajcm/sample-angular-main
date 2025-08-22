import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

import { User } from '../services/interface'
import { SampleService } from '../services/sample-service'

@Component({
  selector: 'app-users-home',
  imports: [MatCardModule],
  templateUrl: './users-home.html',
  styleUrl: './users-home.scss'
})
export class UsersHome {
  sampleService: SampleService = inject(SampleService);

  users: User[] = [];

  constructor() {
    this.sampleService
      .getUsers()
      .then((users: User[]) => {
        this.users = users;

      });
  }


}
