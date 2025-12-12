import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnidadesAcadDashboardComponent } from './unidades-acad-dashboard.component';

describe('UnidadesAcadDashboardComponent', () => {
  let component: UnidadesAcadDashboardComponent;
  let fixture: ComponentFixture<UnidadesAcadDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnidadesAcadDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnidadesAcadDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
