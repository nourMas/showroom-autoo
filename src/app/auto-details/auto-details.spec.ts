import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AutoDetailsComponent } from './auto-details';

describe('AutoDetails', () => {
  let component: AutoDetailsComponent;
  let fixture: ComponentFixture<AutoDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AutoDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AutoDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
