import { Test, TestingModule } from '@nestjs/testing';
import { IcecreamService } from './icecream.service.js';

describe('IcecreamService', () => {
  let service: IcecreamService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IcecreamService],
    }).compile();

    service = module.get<IcecreamService>(IcecreamService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
