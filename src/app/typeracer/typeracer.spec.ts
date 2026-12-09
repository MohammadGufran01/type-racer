import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Typeracer } from './typeracer';

describe('Typeracer', () => {
  let component: Typeracer;
  let fixture: ComponentFixture<Typeracer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Typeracer],
    }).compileComponents();

    fixture = TestBed.createComponent(Typeracer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
