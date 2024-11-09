import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RadialNodeEditorComponent } from './radial-node-editor.component';

describe('RadialNodeEditorComponent', () => {
  let component: RadialNodeEditorComponent;
  let fixture: ComponentFixture<RadialNodeEditorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RadialNodeEditorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RadialNodeEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
