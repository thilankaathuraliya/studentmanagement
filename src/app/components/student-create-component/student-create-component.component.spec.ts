import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentCreateComponentComponent } from './student-create-component.component';

describe('StudentCreateComponentComponent', () => {
  let component: StudentCreateComponentComponent;
  let fixture: ComponentFixture<StudentCreateComponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StudentCreateComponentComponent]
    });
    fixture = TestBed.createComponent(StudentCreateComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
