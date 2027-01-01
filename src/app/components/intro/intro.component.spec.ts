import { TestBed } from '@angular/core/testing';

import { StorageService } from '../../services/storage.service';
import { IntroComponent } from './intro.component';

describe('IntroComponent', () => {
  beforeEach(() => localStorage.removeItem('love-bombed'));
  afterEach(() => localStorage.removeItem('love-bombed'));

  it('should offer to continue only when something is saved', () => {
    const fixture = TestBed.createComponent(IntroComponent);
    const button = () => fixture.nativeElement.querySelector('.continue');
    fixture.detectChanges();
    expect(button()).toBeNull();

    TestBed.inject(StorageService).setChecked('moneyRequest', true);
    fixture.detectChanges();
    expect(button()).not.toBeNull();
  });
});
