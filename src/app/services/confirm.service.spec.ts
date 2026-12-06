import { ConfirmService } from './confirm.service';

describe('ConfirmService', () => {
  let service: ConfirmService;

  beforeEach(() => {
    service = new ConfirmService();
  });

  it('opens the dialog and returns true when Delete is clicked', async () => {
    const result = service.ask('Delete this sale?');
    expect(service.isOpen).toBeTrue();
    expect(service.message).toBe('Delete this sale?');
    service.answer(true);
    expect(await result).toBeTrue();
    expect(service.isOpen).toBeFalse();
  });

  it('returns false when Cancel is clicked', async () => {
    const result = service.ask('Delete this review?');
    service.answer(false);
    expect(await result).toBeFalse();
  });
});