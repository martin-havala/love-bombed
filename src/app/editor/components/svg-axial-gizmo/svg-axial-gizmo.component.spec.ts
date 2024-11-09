import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SvgAxialGizmoComponent } from './svg-axial-gizmo.component';

describe('SvgAxialGizmoComponent', () => {
  let component: SvgAxialGizmoComponent;
  let fixture: ComponentFixture<SvgAxialGizmoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SvgAxialGizmoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SvgAxialGizmoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
