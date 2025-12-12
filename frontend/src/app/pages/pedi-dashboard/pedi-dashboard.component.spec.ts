import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PediDashboardComponent } from './pedi-dashboard.component';

describe('PediDashboardComponent', () => {
  let component: PediDashboardComponent;
  let fixture: ComponentFixture<PediDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PediDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PediDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
