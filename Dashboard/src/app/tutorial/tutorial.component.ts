import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tutorial',
  standalone: true,
  imports: [MatIconModule, CommonModule, FormsModule],
  templateUrl: './tutorial.component.html',
  styleUrl: './tutorial.component.scss'
})
export class TutorialComponent {

  constructor(private router: Router) { }

  goback() {
    this.router.navigate(['/help-s'])
  }

  selectedTutorial: any = null;

  openVideo(tutorial: any) {
    this.selectedTutorial = tutorial;
  }

  closeVideo() {
    this.selectedTutorial = null;
  }

  tutorials = [
    {
      id: 1,
      title: 'Getting Started',
      description: 'Introduction to Dashboard',
      duration: '2 min',
      icon: 'dashboard',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
    },
    {
      id: 2,
      title: 'Create New Project',
      description: 'Learn to add a project',
      duration: '3 min',
      icon: 'add_circle',
      videoUrl: 'assets/videos/create-project.mp4'
    },
    {
      id: 3,
      title: 'Manage Project Status',
      description: 'Update your project status',
      duration: '2 min',
      icon: 'update',
      videoUrl: 'assets/videos/status.mp4'
    },
    {
      id: 4,
      title: 'Search & Filter',
      description: 'Find projects easily',
      duration: '2 min',
      icon: 'filter_alt',
    }
  ];

}
