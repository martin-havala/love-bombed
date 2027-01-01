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

    reloaded.setChecked('moneyRequest', false);
    reloaded.removeDiaryItem(reloaded.diaryItems()[0]);
    const again = new StorageService();
    expect(isChecked(again)).toBeFalse();
    expect(again.diaryItems().length).toBe(1);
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

  it('should at most double the points of a sign', () => {
    const service = new StorageService();
    for (let i = 0; i < 9; i++) {
      service.addDiaryItem({ ...entry('2024-12-27'), itemId: 'deepestLove' });
    }
    const love = service.checklistItems().find((i) => i.id === 'deepestLove')!;
    expect(love.points).toBe(2 * love.weight);
  });

  it('should sort entries of one day by part of day', () => {
    const service = new StorageService();
    service.addDiaryItem({ ...entry('2024-12-28'), partOfDay: 'night' });
    service.addDiaryItem({ ...entry('2024-12-28'), partOfDay: 'morning' });
    service.addDiaryItem({ ...entry('2024-12-27'), partOfDay: 'evening' });
    expect(service.diaryItems().map((item) => item.partOfDay)).toEqual([
      'evening',
      'morning',
      'night',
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
