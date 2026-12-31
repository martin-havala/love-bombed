import { TestBed } from '@angular/core/testing';

import { StorageService } from '../../services/storage.service';
import { DiaryItemComponent } from './diary-item.component';

describe('DiaryItemComponent', () => {
  it('should delete the entry only after confirmation', () => {
    const fixture = TestBed.createComponent(DiaryItemComponent);
    const remove = spyOn(TestBed.inject(StorageService), 'removeDiaryItem');
    const confirm = spyOn(window, 'confirm').and.returnValue(false);
    const item = {
      itemId: 'test',
      note: 'note',
      messageDate: '2024-12-28T10:30',
      creationDate: '2024-12-29T08:00:00.000Z',
    };
    fixture.componentRef.setInput('item', item);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('28 Dec 2024, 10:30');

    const button = fixture.nativeElement.querySelector('button');
    button.click();
    expect(remove).not.toHaveBeenCalled();

    confirm.and.returnValue(true);
    button.click();
    expect(remove).toHaveBeenCalledOnceWith(item);
  });
});
