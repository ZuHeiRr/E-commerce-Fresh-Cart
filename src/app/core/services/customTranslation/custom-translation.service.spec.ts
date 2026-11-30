import { CustomTranslationService } from './custom-translation.service';
import { TestBed } from '@angular/core/testing';


describe('CustomTranslationService', () => {
  let service: CustomTranslationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CustomTranslationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
