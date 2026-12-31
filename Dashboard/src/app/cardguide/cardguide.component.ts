import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-cardguide',
  standalone: true,
  imports: [CommonModule,MatDialogModule],
  templateUrl: './cardguide.component.html',
  styleUrl: './cardguide.component.scss'
})
export class CardguideComponent {

  constructor(@Inject(MAT_DIALOG_DATA) public guide:any){}

}
