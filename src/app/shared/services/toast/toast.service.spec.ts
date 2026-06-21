import { ToastService } from './toast.service';

describe('ToastService', () => {
  it('adiciona e remove um toast', () => {
    const service = new ToastService();
    service.show('olá', 'success');
    expect(service.toasts().length).toBe(1);

    service.dismiss(service.toasts()[0].id);
    expect(service.toasts().length).toBe(0);
  });
});
