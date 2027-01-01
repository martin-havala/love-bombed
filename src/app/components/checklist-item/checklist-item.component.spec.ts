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
      category: 'honesty',
      title: 'Test',
      example: ['Hi', 'Who are you?', 'A prince'],
      weight: 1,
      points: 1,
      checked: false,
    });
    fixture.componentRef.setInput('showDiary', true);
    fixture.detectChanges();
    element = fixture.nativeElement;
  });

  afterEach(() => localStorage.removeItem('love-bombed'));

  function submit(note: string) {
    element.querySelector<HTMLTextAreaElement>('.entry')!.value = note;
    element.querySelector<HTMLButtonElement>('.diary > button')!.click();
    fixture.detectChanges();
  }

  it('should add an entry for the picked date and clear the form', () => {
    const date = element.querySelector<HTMLInputElement>('input[type=date]')!;
    date.value = '2024-12-28';
    date.dispatchEvent(new Event('input'));
    submit(' said he is a prince ');
    expect(element.querySelector('app-diary-item time')?.textContent).toBe(
      '28 Dec 2024'
    );
    expect(element.querySelector('.note')?.textContent).toBe(
      'said he is a prince'
    );
    expect(element.querySelector<HTMLTextAreaElement>('.entry')!.value).toBe('');
  });

  it('should save the day tapped in the week strip', () => {
    const days = element.querySelectorAll<HTMLInputElement>('[type=radio]');
    expect(days.length).toBe(7);
    days[5].click();
    fixture.detectChanges();
    expect(days[5].checked).toBeTrue();
    submit('note');
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const saved = fixture.componentInstance.diaryItems[0].messageDate;
    expect(new Date(`${saved}T00:00`).toDateString()).toBe(
      yesterday.toDateString()
    );
    expect(days[6].checked).toBeTrue();
  });

  it('should use today unless another date is picked', () => {
    submit('note');
    const saved = fixture.componentInstance.diaryItems[0].messageDate;
    expect(new Date(`${saved}T00:00`).toDateString()).toBe(
      new Date().toDateString()
    );
  });

  it('should save the time only when an hour is selected', () => {
    const hours = element.querySelectorAll<HTMLButtonElement>('.hours button');
    expect(hours.length).toBe(24);
    expect(element.querySelector('.minutes')).toBeNull();
    hours[9].click();
    fixture.detectChanges();
    const minutes =
      element.querySelectorAll<HTMLButtonElement>('.minutes button');
    expect(minutes.length).toBe(12);
    minutes[1].click();
    submit('with minutes');
    hours[0].click();
    submit('hour only');
    expect(element.querySelector('app-diary-item time')?.textContent).toContain(
      '· 00:00'
    );
    hours[22].click();
    hours[22].click();
    submit('without');
    const entries = fixture.componentInstance.diaryItems;
    expect(entries.map((entry) => entry.time)).toEqual([
      undefined,
      '00:00',
      '09:05',
    ]);
  });

  it('should show every second example message as your reply', () => {
    const replies = [...element.querySelectorAll('.reply')];
    expect(element.querySelectorAll('blockquote').length).toBe(3);
    expect(replies.length).toBe(1);
    expect(replies[0].textContent).toContain('Who are you?');
  });

  it('should reject an entry without a note', () => {
    submit('   ');
    expect(element.querySelector('app-diary-item')).toBeNull();
  });
});
