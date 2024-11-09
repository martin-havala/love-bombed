import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SvgRadialGizmoComponent } from './svg-radial-gizmo.component';

describe('SvgRadialGizmoComponent', () => {
  let component: SvgRadialGizmoComponent;
  let fixture: ComponentFixture<SvgRadialGizmoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SvgRadialGizmoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SvgRadialGizmoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
