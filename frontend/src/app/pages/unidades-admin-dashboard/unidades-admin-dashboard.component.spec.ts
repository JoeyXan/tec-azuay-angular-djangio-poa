import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnidadesAdminDashboardComponent } from './unidades-admin-dashboard.component';

describe('UnidadesAdminDashboardComponent', () => {
  let component: UnidadesAdminDashboardComponent;
  let fixture: ComponentFixture<UnidadesAdminDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnidadesAdminDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnidadesAdminDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
