import { TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';

describe('DashboardComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
    }).compileComponents();
  });

  it('should create the dashboard', () => {
    const fixture = TestBed.createComponent(DashboardComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display four indicator cards and the regional rates table', () => {
    const fixture = TestBed.createComponent(DashboardComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain('Tableau de bord');
    expect(compiled.querySelectorAll('.kpi-card').length).toBe(4);
    expect(compiled.querySelectorAll('tbody tr').length).toBe(20);
    expect(compiled.textContent).toContain('Sikasso');
    expect(compiled.textContent).toContain('Faible');
  });
});
