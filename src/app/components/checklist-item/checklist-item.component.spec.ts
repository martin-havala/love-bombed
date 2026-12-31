import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChecklistItemComponent } from './checklist-item.component';

describe('ChecklistItemComponent', () => {
  let fixture: ComponentFixture<ChecklistItemComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    localStorage.removeItem('love-bombed');
    await TestBed.configureTestingModule({
      imports: [ChecklistItemComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChecklistItemComponent);
    fixture.componentRef.setInput('item', {
      id: 'test',
      title: 'Test',
      weight: 1,
      points: 1,
      checked: false,
    });
    fixture.componentRef.setInput('showDiary', true);
    fixture.detectChanges();
    element = fixture.nativeElement;
  });

  afterEach(() => localStorage.removeItem('love-bombed'));

  function submit(date: string, note: string) {
    element.querySelector<HTMLInputElement>('.date')!.value = date;
    element.querySelector<HTMLTextAreaElement>('.entry')!.value = note;
    element.querySelector<HTMLButtonElement>('.diary button')!.click();
    fixture.detectChanges();
  }

  it('should add a diary entry and clear the form', () => {
    submit('2024-12-28', ' said he is a prince ');
    expect(element.querySelector('app-diary-item')?.textContent).toContain(
      '28 Dec 2024'
    );
    expect(element.querySelector('.note')?.textContent).toBe(
      'said he is a prince'
    );
    expect(element.querySelector<HTMLTextAreaElement>('.entry')!.value).toBe('');
  });

  it('should reject an entry without a date or a note', () => {
    submit('', 'note');
    submit('2024-12-28', '   ');
    expect(element.querySelector('app-diary-item')).toBeNull();
  });
});
