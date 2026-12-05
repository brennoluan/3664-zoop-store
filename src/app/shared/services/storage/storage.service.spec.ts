import { TestBed } from '@angular/core/testing';

import { StorageService } from './storage.service';

describe('StorageService', () => {
  let service: StorageService;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(StorageService);
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('deve salvar e recuperar um item no sessionStorage', () => {
    const payload = { key: '1', value: { id: 1, title: 'Produto' } };

    service.save('1', payload);

    expect(service.get('1')).toEqual({ id: 1, title: 'Produto' } as any);
  });

  it('deve retornar null quando o item não existir no sessionStorage', () => {
    expect(service.get('inexistente')).toBeNull();
  });

  it('deve retornar todos os itens salvos no sessionStorage', () => {
    service.save('1', { key: '1', value: { id: 1 } });
    service.save('2', { key: '2', value: { id: 2 } });

    const all = service.getAll<{ id: number }>();

    expect(all.length).toBe(2);
    expect(all).toContainEqual({ id: 1 });
    expect(all).toContainEqual({ id: 2 });
  });

  it('deve retornar null em getLastItem quando o sessionStorage estiver vazio', () => {
    expect(service.getLastItem()).toBeNull();
  });

  it('deve retornar o último item salvo em getLastItem', () => {
    service.save('1', { key: '1', value: { id: 1 } });

    const lastItem = service.getLastItem<{ id: number }>();

    expect(lastItem).toEqual({ key: '1', value: { id: 1 } });
  });

  it('deve retornar null em getLastItem quando a chave existir mas o valor for nulo', () => {
    jest.spyOn(Storage.prototype, 'key').mockReturnValue('1');
    jest.spyOn(Storage.prototype, 'getItem').mockReturnValue(null);

    expect(service.getLastItem()).toBeNull();
  });

  it('deve remover um item do sessionStorage', () => {
    service.save('1', { key: '1', value: { id: 1 } });

    service.remove('1');

    expect(service.get('1')).toBeNull();
  });
});
