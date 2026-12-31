
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { CardguideComponent } from '../cardguide/cardguide.component';
import { MatDialog } from '@angular/material/dialog';

interface DocumentationCard {
  id: number;
  title: string;
  description: string;
  icon: string;
  status: string;
  content: string[];
}

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [MatIconModule, CommonModule, FormsModule, CardguideComponent],
  templateUrl: './documents.component.html',
  styleUrl: './documents.component.scss'
})
export class DocumentsComponent implements OnInit {

  cards: DocumentationCard[] = [];

  selectedCard: DocumentationCard | null = null;

  searchText: string = '';

  constructor(private router: Router, @Inject(PLATFORM_ID) private platformId: Object, private dialog: MatDialog) { }

  goBack() {
    this.router.navigate(['/help-s']);
  }

  defaultCards: DocumentationCard[] = [

    {
      id: 1,
      title: 'Getting Started',
      description: 'Learn the basics of your workspace.',
      icon: 'rocket_launch',
      status: 'Available',
      content: [
        'Open the CRM dashboard.',
        'Explore the sidebar.',
        'Open the Projects page.',
        'Create your first project.'
      ]
    },

    {
      id: 2,
      title: 'Project Management',
      description: 'Create and manage your projects.',
      icon: 'folder_open',
      status: 'Available',
      content: [
        'Open the Projects page.',
        'Click on + New Project.',
        'Enter project details.',
        'Select status and dates.',
        'Click Save Project.'
      ]
    },

    {
      id: 3,
      title: 'Dashboard Guide',
      description: 'Understand statistics and charts.',
      icon: 'bar_chart',
      status: 'Available',
      content: [
        'Open the Overview page.',
        'View total projects.',
        'Check active and inactive projects.',
        'Understand dashboard charts.'
      ]
    },

    {
      id: 4,
      title: 'Search & Filters',
      description: 'Find projects quickly and easily.',
      icon: 'tune',
      status: 'Available',
      content: [
        'Open the Projects page.',
        'Enter a project name in search.',
        'Select a status filter.',
        'View matching projects.'
      ]
    },

    {
      id: 5,
      title: 'Team Management',
      description: 'Manage members and collaboration.',
      icon: 'groups',
      status: 'Coming Soon',
      content: []
    },

    {
      id: 6,
      title: 'Account Settings',
      description: 'Manage your profile and preferences.',
      icon: 'settings',
      status: 'Coming Soon',
      content: []
    }
  ];

  ngOnInit(): void {

    if (isPlatformBrowser(this.platformId)) {
      this.loadCards();
    }
  }

  loadCards(): void {

    const data = localStorage.getItem(
      'documentationCards'
    );

    if (data) {

      this.cards = JSON.parse(data);

    } else {

      this.cards = [...this.defaultCards];

      this.saveCards();
    }
  }

  saveCards(): void {

    if (isPlatformBrowser(this.platformId)) {

      localStorage.setItem(
        'documentationCards',
        JSON.stringify(this.cards)
      );
    }
  }

  get filteredCards(): DocumentationCard[] {

    return this.cards.filter(card =>
      card.title.toLowerCase().includes(
        this.searchText.toLowerCase()
      )
    );
  }

  openGuide(card: any) {

    this.dialog.open(CardguideComponent, {

      width: '700px',

      maxWidth: '95vw',

      maxHeight: '85vh',

      data: card

    });

  }

  backToCards(): void {
    this.selectedCard = null;
  }

}



