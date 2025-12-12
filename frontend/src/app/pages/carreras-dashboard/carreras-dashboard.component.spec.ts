import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarrerasDashboardComponent } from './carreras-dashboard.component';

describe('CarrerasDashboardComponent', () => {
  let component: CarrerasDashboardComponent;
  let fixture: ComponentFixture<CarrerasDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarrerasDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarrerasDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
