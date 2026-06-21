import { ModalService } from './modal.service';

describe('ModalService', () => {
  it('começa fechado e fecha sem erro', () => {
    const service = new ModalService();
    expect(service.current()).toBeNull();

    service.close();
    expect(service.current()).toBeNull();
  });
});
