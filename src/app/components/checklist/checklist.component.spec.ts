import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StorageService } from '../../services/storage.service';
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

  it('should keep the title and warning level visible while scrolling', () => {
    const header: HTMLElement = fixture.nativeElement.querySelector('header');
    expect(header.querySelector('.name')?.textContent).toBe('love-bombed');
    expect(header.querySelector('.meter')).not.toBeNull();
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });
    expect(window.scrollY).toBeGreaterThan(0);
    expect(header.getBoundingClientRect().top).toBeCloseTo(0, 0);
    window.scrollTo({ top: 0, behavior: 'instant' });
  });

  it('should weigh ticked items', () => {
    expect(component.score()).toBe(0);
    tick('genericTaste');
    expect(component.score()).toBe(1);
    expect(component.verdict()).toContain('Could be nothing');
    tick('ignoredQuestions');
    expect(component.verdict()).toContain('Several warning signs');
    tick('genericTaste');
    expect(component.score()).toBe(3);
  });

  it('should raise the score with each diary entry of a ticked item', () => {
    TestBed.inject(StorageService).addDiaryItem({
      itemId: 'genericTaste',
      note: 'note',
      messageDate: '2024-12-28',
      creationDate: '2024-12-29T08:00:00.000Z',
    });
    expect(component.score()).toBe(2);
    fixture.detectChanges();
    tick('genericTaste');
    fixture.detectChanges();
    expect(component.score()).toBe(2);
    expect(
      fixture.nativeElement.querySelector('#genericTaste').checked
    ).toBeTrue();
  });

  it('should lower the bar when an entry is removed at a high score', () => {
    const storage = TestBed.inject(StorageService);
    const bar: HTMLElement = fixture.nativeElement.querySelector('.bar');
    for (let day = 10; day < 20; day++) {
      storage.addDiaryItem({
        itemId: 'moneyRequest',
        note: 'note',
        messageDate: `2024-12-${day}`,
        creationDate: '2024-12-29T08:00:00.000Z',
      });
    }
    fixture.detectChanges();
    const before = bar.offsetWidth;
    expect(before).toBeGreaterThan(0);
    storage.removeDiaryItem(storage.diaryItems()[0]);
    fixture.detectChanges();
    expect(bar.offsetWidth).toBeLessThan(before);
    expect(fixture.nativeElement.querySelector('.score').textContent).toBe(
      'Score: 19'
    );
  });

  it('should show the total and its split into signs and entries by category', () => {
    for (const itemId of ['storyChanges', 'storyChanges', 'switchApp']) {
      TestBed.inject(StorageService).addDiaryItem({
        itemId,
        note: 'note',
        messageDate: '2024-12-28',
        creationDate: '2024-12-29T08:00:00.000Z',
      });
    }
    fixture.detectChanges();
    const shown = [
      ...fixture.nativeElement.querySelectorAll('.categories li'),
    ].map((li) => li.textContent.replace(/\s+/g, ' ').trim());
    expect(shown).toEqual([
      'Genuine interest: 0',
      'Authenticity: 0',
      'Honesty: 6 (4 + 2)',
      'Respect: 3 (2 + 1)',
    ]);
    expect(component.score()).toBe(9);
  });

  it('should give the strongest warning for a money request alone', () => {
    tick('moneyRequest');
    expect(component.verdict()).toContain('Stop');
  });

  it('should give the strongest warning when their identity is never shown', () => {
    tick('avoidsVideoCalls');
    expect(component.verdict()).toContain('Several warning signs');
    tick('neverAnActualPicture');
    expect(component.verdict()).toContain('Stop');
  });

  it('should not raise an alarm for someone who is merely dull', () => {
    ['genericMessages', 'genericTaste'].forEach(tick);
    expect(component.verdict()).toContain('Could be nothing');
  });

  it('should count every entry, however many there are', () => {
    const storage = TestBed.inject(StorageService);
    for (let i = 0; i < 20; i++) {
      storage.addDiaryItem({
        itemId: 'deepestLove',
        note: 'note',
        messageDate: '2024-12-28',
        creationDate: '2024-12-29T08:00:00.000Z',
      });
    }
    expect(component.score()).toBe(23);
  });

  it('should list the strongest signs first', () => {
    const weights = component.items().map((item) => item.weight);
    expect(weights).toEqual([...weights].sort((a, b) => b - a));
  });

  const shown = (): string[] =>
    [...fixture.nativeElement.querySelectorAll('input[type=checkbox]')].map(
      (input) => input.id
    );

  it('should show ticked signs first on request, but not move them while ticking', () => {
    const [, category, first] =
      fixture.nativeElement.querySelectorAll('.sort button');
    tick('switchApp');
    tick('genericTaste');
    first.click();
    fixture.detectChanges();
    expect(shown().slice(0, 3)).toEqual([
      'switchApp',
      'genericTaste',
      'moneyRequest',
    ]);

    const before = shown();
    tick('deepestLove');
    fixture.detectChanges();
    expect(shown()).toEqual(before);

    category.click();
    fixture.detectChanges();
    expect(shown().slice(0, 4)).toEqual([
      'deepestLove',
      'genericTaste',
      'switchApp',
      'moneyRequest',
    ]);

    first.click();
    fixture.detectChanges();
    expect(shown()[0]).toBe('moneyRequest');
  });

  it('should group the signs by category on request, strongest first', () => {
    const byRisk = shown();
    const [risk, category] =
      fixture.nativeElement.querySelectorAll('.sort button');

    category.click();
    fixture.detectChanges();
    expect(shown().slice(0, 4)).toEqual([
      'moneyRequest',
      'deepestLove',
      'genericMessages',
      'avoidsVideoCalls',
    ]);
    expect([...shown()].sort()).toEqual([...byRisk].sort());

    risk.click();
    fixture.detectChanges();
    expect(shown()).toEqual(byRisk);
  });

  it('should show and hide all examples at once', () => {
    const examples = () =>
      fixture.nativeElement.querySelectorAll('blockquote').length;
    const toggle = fixture.nativeElement.querySelector('.controls > button');
    expect(examples()).toBe(0);
    toggle.click();
    fixture.detectChanges();
    expect(examples()).toBeGreaterThanOrEqual(component.items().length);
    toggle.click();
    fixture.detectChanges();
    expect(examples()).toBe(0);
  });

  it('should remember the order and shown examples', () => {
    const buttons = fixture.nativeElement.querySelectorAll('.controls button');
    tick('switchApp');
    for (const button of buttons) button.click(); // risk, category, ticked first, examples

    TestBed.resetTestingModule();
    fixture = TestBed.createComponent(ChecklistComponent);
    fixture.detectChanges();
    expect(shown().slice(0, 3)).toEqual([
      'switchApp',
      'moneyRequest',
      'deepestLove',
    ]);
    expect(fixture.nativeElement.querySelector('blockquote')).not.toBeNull();
    expect(
      fixture.nativeElement.querySelectorAll('[aria-pressed=true]').length
    ).toBe(3);
  });

  it('should split the score by category', () => {
    tick('avoidsVideoCalls');
    tick('storyChanges');
    const scores = component
      .categories()
      .map((category) => [category.id, category.total]);
    expect(Object.fromEntries(scores)).toEqual({
      interest: 0,
      authenticity: 5,
      honesty: 4,
      respect: 0,
    });
    expect(component.score()).toBe(9);
  });
});
