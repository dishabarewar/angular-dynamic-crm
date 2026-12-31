import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardguideComponent } from './cardguide.component';

describe('CardguideComponent', () => {
  let component: CardguideComponent;
  let fixture: ComponentFixture<CardguideComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardguideComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardguideComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
