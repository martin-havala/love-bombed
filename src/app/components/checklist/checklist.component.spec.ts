import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChecklistComponent } from './checklist.component';

describe('ChecklistComponent', () => {
  let component: ChecklistComponent;
  let fixture: ComponentFixture<ChecklistComponent>;

  beforeEach(async () => {
    localStorage.removeItem('love-bombed');
    await TestBed.configureTestingModule({
      imports: [ChecklistComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChecklistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => localStorage.removeItem('love-bombed'));

  const tick = (id: string) =>
    fixture.nativeElement.querySelector(`#${id}`).click();

  it('should render every item with a unique id', () => {
    const ids = component.items().map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(
      fixture.nativeElement.querySelectorAll('input[type=checkbox]').length
    ).toBe(ids.length);
  });

  it('should weigh ticked items', () => {
    expect(component.score()).toBe(0);
    tick('musicTaste');
    expect(component.score()).toBe(1);
    expect(component.verdict()).toContain('Could be nothing');
    tick('ignoredQuestions');
    expect(component.verdict()).toContain('Several warning signs');
    tick('musicTaste');
    expect(component.score()).toBe(3);
  });

  it('should give the strongest warning for a money request alone', () => {
    tick('moneyRequest');
    expect(component.verdict()).toContain('Stop');
  });
});
