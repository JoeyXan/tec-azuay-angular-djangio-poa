import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoaDashboardComponent } from './poa-dashboard.component';

describe('PoaDashboardComponent', () => {
  let component: PoaDashboardComponent;
  let fixture: ComponentFixture<PoaDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PoaDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PoaDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
