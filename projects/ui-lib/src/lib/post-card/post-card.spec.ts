import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiPostCard } from './post-card';
describe('UiPostCard', () => {
  let component: UiPostCard;
  let fixture: ComponentFixture<UiPostCard>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiPostCard],
    }).compileComponents();
    fixture = TestBed.createComponent(UiPostCard);
    fixture.componentRef.setInput('post', {
      id: 1,
      title: 'Ejemplo',
      category: 'Categoría',
      excerpt: 'Detalle',
      date: 'Hoy',
      status: 'alive',
      statusText: 'Vivo - Humano',
      variant: 'horizontal',
      details: [{ label: 'Campo', value: 'Valor' }],
    });
    component = fixture.componentInstance;
    await fixture.whenStable();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});