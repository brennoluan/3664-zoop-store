import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { environment } from '../../../../environments/environment';
import { Product } from '../../../types/product.inteface';
import { ProductsApiService } from './products-api.service';

describe('ProductsApiService', () => {
  let service: ProductsApiService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductsApiService],
    });
    service = TestBed.inject(ProductsApiService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('deve buscar todos os produtos com o limite informado', () => {
    const mockProducts: Product[] = [
      {
        id: 1,
        title: 'Produto A',
        category: 'eletronic',
        description: 'Product A',
        price: '50',
        image: 'image.png',
      },
    ];

    service.getAllProducts(10).subscribe((products) => {
      expect(products).toEqual(mockProducts);
    });

    const req = httpTestingController.expectOne(
      `${environment.apiUrl}/products?limit=10`,
    );
    expect(req.request.method).toBe('GET');
    req.flush(mockProducts);
  });
});
