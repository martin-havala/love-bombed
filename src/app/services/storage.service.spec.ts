import { DiaryItem } from '../models/model';
import { StorageService } from './storage.service';

describe('StorageService', () => {
  const entry = (messageDate: string): DiaryItem => ({
    itemId: 'moneyRequest',
    note: messageDate,
    messageDate,
    creationDate: '2024-12-29T08:00:00.000Z',
  });
  const isChecked = (service: StorageService) =>
    service.checklistItems().find((item) => item.id === 'moneyRequest')?.checked;

  beforeEach(() => localStorage.removeItem('love-bombed'));
  afterEach(() => localStorage.removeItem('love-bombed'));

  it('should keep ticks and sorted diary entries after a reload', () => {
    const service = new StorageService();
    service.setChecked('moneyRequest', true);
    service.addDiaryItem(entry('2024-12-28'));
    service.addDiaryItem(entry('2024-12-27'));

    const reloaded = new StorageService();
    expect(isChecked(reloaded)).toBeTrue();
    expect(reloaded.diaryItems().map((item) => item.note)).toEqual([
      '2024-12-27',
      '2024-12-28',
    ]);

    reloaded.removeDiaryItem(reloaded.diaryItems()[0]);
    expect(new StorageService().diaryItems().length).toBe(1);
  });

  it('should keep a sign ticked while it has entries', () => {
    const service = new StorageService();
    service.addDiaryItem(entry('2024-12-28'));
    service.setChecked('moneyRequest', false);
    expect(isChecked(service)).toBeTrue();
    expect(isChecked(new StorageService())).toBeTrue();

    service.removeDiaryItem(service.diaryItems()[0]);
    expect(isChecked(service)).toBeFalse();
  });

  it('should tick a sign and add a point for each diary entry', () => {
    const service = new StorageService();
    const money = () =>
      service.checklistItems().find((item) => item.id === 'moneyRequest')!;
    const weight = money().weight;
    service.addDiaryItem(entry('2024-12-27'));
    service.addDiaryItem(entry('2024-12-28'));
    expect(money().checked).toBeTrue();
    expect(money().points).toBe(weight + 2);

    service.removeDiaryItem(service.diaryItems()[0]);
    expect(money().points).toBe(weight + 1);
  });

  it('should sort entries of one day by time', () => {
    const service = new StorageService();
    service.addDiaryItem({ ...entry('2024-12-28'), time: '22:05' });
    service.addDiaryItem({ ...entry('2024-12-28'), time: '09:30' });
    service.addDiaryItem({ ...entry('2024-12-27'), time: '18:00' });
    service.addDiaryItem(entry('2024-12-28'));
    expect(service.diaryItems().map((item) => item.time)).toEqual([
      '18:00',
      undefined,
      '09:30',
      '22:05',
    ]);
  });

  it('should pick up changes from another tab', () => {
    const service = new StorageService();
    new StorageService().addDiaryItem(entry('2024-12-27'));
    window.dispatchEvent(new StorageEvent('storage'));
    service.addDiaryItem(entry('2024-12-28'));
    expect(new StorageService().diaryItems().length).toBe(2);
  });

  it('should report a failed save', () => {
    const service = new StorageService();
    spyOn(Storage.prototype, 'setItem').and.throwError('quota');
    service.addDiaryItem(entry('2024-12-27'));
    expect(service.saveFailed()).toBeTrue();
    expect(service.diaryItems().length).toBe(1);
  });
});
