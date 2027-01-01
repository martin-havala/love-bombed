import { TestBed } from '@angular/core/testing';

import { StorageService } from '../../services/storage.service';
import { DiaryItemComponent } from './diary-item.component';

describe('DiaryItemComponent', () => {
  it('should delete the entry only after confirmation', () => {
    const fixture = TestBed.createComponent(DiaryItemComponent);
    const remove = spyOn(TestBed.inject(StorageService), 'removeDiaryItem');
    const item = {
      itemId: 'test',
      note: 'note',
      messageDate: '2024-12-28',
      creationDate: '2024-12-29T08:00:00.000Z',
    };
    fixture.componentRef.setInput('item', item);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('28 Dec 2024');

    const click = (selector: string) => {
      fixture.nativeElement.querySelector(selector).click();
      fixture.detectChanges();
    };
    const toggle = '.actions button:last-child';
    click(toggle);
    expect(fixture.nativeElement.textContent).toContain('Sure?');
    click(toggle);
    expect(fixture.nativeElement.querySelector('.confirm')).toBeNull();
    expect(remove).not.toHaveBeenCalled();

    click(toggle);
    click('.confirm');
    expect(remove).toHaveBeenCalledOnceWith(item);
  });
});
