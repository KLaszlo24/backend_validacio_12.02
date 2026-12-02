import { Test, TestingModule } from '@nestjs/testing';
import { IcecreamController } from './icecream.controller.js';
import { IcecreamService } from './icecream.service.js';

describe('IcecreamController', () => {
  let controller: IcecreamController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IcecreamController],
      providers: [IcecreamService],
    }).compile();

    controller = module.get<IcecreamController>(IcecreamController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
