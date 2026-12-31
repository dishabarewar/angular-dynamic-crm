import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID, TemplateRef, ViewChild, } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';

interface Ticket {
  id: number;
  subject: string;
  category: string;
  priority: string;
  status: string;
  description: string;
  createdDate: string;
  createdAt: string;
}

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [MatIconModule, MatDialogModule, FormsModule, CommonModule],
  templateUrl: './support.component.html',
  styleUrl: './support.component.scss'
})
export class SupportComponent implements OnInit {

  tickets: Ticket[] = [];
  selectedTicket: any;

  @ViewChild('emailDialog')
  emailDialog!: TemplateRef<any>;

  @ViewChild('ticketDialog')
  ticketDialog!: TemplateRef<any>;

  @ViewChild('viewDialog')
  viewDialog!: TemplateRef<any>;

  constructor(
    private router: Router,
    private dialog: MatDialog,
    @Inject(PLATFORM_ID)
    private isplatformId: Object
  ) { }

  // Page open hote hi tickets load honge
  ngOnInit(): void {

    if (isPlatformBrowser(this.isplatformId)) {
      this.loadTickets();
    }

  }


  viewTicket(ticket: any) {
    this.selectedTicket = ticket;

    this.dialog.open(this.viewDialog, {
      width: '650px',
      maxWidth: '95vw'
    });
  }

  // LocalStorage se tickets read karna
  loadTickets() {

    if (isPlatformBrowser(this.isplatformId)) {

      const data = localStorage.getItem('supportTickets');

      if (data) {
        this.tickets = JSON.parse(data);
      }

    }

  }

  // Ticket form submit
  submitTicket(form: NgForm) {

    // Validation
    if (form.invalid) {
      alert('Please fill all required fields');
      return;
    }

    // Form se real data lena
    const newticket: Ticket = {

      id: Date.now(),

      subject: form.value.subject,

      category: form.value.category,

      priority: form.value.priority,

      description: form.value.description,

      status: 'Pending',

      createdDate: new Date().toLocaleDateString('en-IN'),
      createdAt: new Date().toISOString()

    };

    // Array me new ticket add karna
    this.tickets.push(newticket);

    // LocalStorage me save karna
    if (isPlatformBrowser(this.isplatformId)) {

      localStorage.setItem(
        'supportTickets',
        JSON.stringify(this.tickets)
      );

    }

    // Success message
    alert('Ticket created successfully!');

    // Form reset
    form.resetForm();

    // Dialog close
    this.closeDialog();

  }

  // Back button
  goback() {
    this.router.navigate(['/help-s']);
  }

  // Email dialog open
  openEmail() {

    this.dialog.open(this.emailDialog, {
      width: '550px'
    });

  }

  // Ticket dialog open
  openTicket() {

    this.dialog.open(this.ticketDialog, {
      width: '600px'
    });

  }

  // Help page
  openHelp() {
    this.router.navigate(['/help-s']);
  }

  // Dialog close
  closeDialog() {
    this.dialog.closeAll();
  }

  // Generic localStorage save
  saveData(key: string, data: any) {

    if (isPlatformBrowser(this.isplatformId)) {

      let oldData = JSON.parse(
        localStorage.getItem(key) || '[]'
      );

      oldData.push(data);

      localStorage.setItem(
        key,
        JSON.stringify(oldData)
      );

    }

  }

  // Email request submit
  sendEmail(form: NgForm) {

    if (form.invalid) {

      alert('Please fill all required fields');

      return;

    }

    let data = {

      ...form.value,

      createdAt: new Date()

    };

    this.saveData('contactRequests', data);

    alert('Your message has been submitted successfully');

    form.resetForm();

    this.closeDialog();

  }
}



