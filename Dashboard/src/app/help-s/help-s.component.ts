import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';

@Component({
  selector: 'app-help-s',
  standalone: true,
  imports: [MatIconModule, CommonModule, FormsModule],
  templateUrl: './help-s.component.html',
  styleUrl: './help-s.component.scss'
})
export class HelpSComponent implements OnInit {

  constructor(private router: Router, @Inject(PLATFORM_ID) private platformId: Object) { }

  ngOnInit(): void {

    if (isPlatformBrowser(this.platformId)) {

      this.recentSearches = JSON.parse(
        localStorage.getItem('recentSearches') || '[]'
      );

    }

  }
  saveSearch() {

    if (isPlatformBrowser(this.platformId)) {

      const value = this.searchText.trim();

      if (value !== '' &&
        !this.recentSearches.includes(value)) {

        this.recentSearches.unshift(value);

        // Sirf latest 5 searches rakho
        this.recentSearches =
          this.recentSearches.slice(0, 5);

        localStorage.setItem(
          'recentSearches',
          JSON.stringify(this.recentSearches)
        );

      }

    }

  }
  selectSearch(value: string) {

    this.searchText = value;

  }
  clearSearches() {

    if (isPlatformBrowser(this.platformId)) {

      this.recentSearches = [];

      localStorage.removeItem('recentSearches');

    }

  }

  searchText: string = '';
  recentSearches: string[] = [];
  cards = [
    {
      title: 'Documentation',
      description: 'Explore guides and docs',
      icon: 'menu_book',
      route: '/documents'
    },
    {
      title: 'Video Tutorials',
      description: 'Learn with step-by-step videos',
      icon: 'play_arrow',
      route: '/tutorial'
    },
    {
      title: 'Contact Support',
      description: 'Get in touch with us',
      icon: 'question_answer',
      route: '/support'
    }
  ];

  openPage(item: any) {
    this.router.navigate([item.route]);
  }

  get filteredCards() {

    return this.cards.filter(item =>
      (item.title + ' ' + item.description)
        .toLowerCase()
        .includes(this.searchText.toLowerCase())
    );

  }

  activeIndex: number = -1;

  faqs = [

    {
      question: 'How do I create a new project?',
      answer: 'Go to the Projects page, click on New Project, fill in all project details and click Save Project.'
    },

    {
      question: 'Can I invite team members?',
      answer: 'Team invitation is an upcoming feature.'
    },

    {
      question: 'Where can I view my usage?',
      answer: 'You can view your project statistics and analytics on the dashboard.'
    },

    {
      question: 'How can I edit a project?',
      answer: 'Open the project details and click on the Edit button.'
    },

    {
      question: 'How can I delete a project?',
      answer: 'Open the project details and click on the Delete button.'
    }

  ];

  toggleFaq(index: number) {

    if (this.activeIndex === index) {

      this.activeIndex = -1;

    } else {

      this.activeIndex = index;

    }

  }
}
