import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SvgGizmoComponent } from './svg-gizmo.component';

describe('SvgGizmoComponent', () => {
  let component: SvgGizmoComponent;
  let fixture: ComponentFixture<SvgGizmoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SvgGizmoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SvgGizmoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
