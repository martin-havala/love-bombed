import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AxialNodeEditorComponent } from './axial-node-editor.component';

describe('AxialNodeEditorComponent', () => {
  let component: AxialNodeEditorComponent;
  let fixture: ComponentFixture<AxialNodeEditorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AxialNodeEditorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AxialNodeEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
