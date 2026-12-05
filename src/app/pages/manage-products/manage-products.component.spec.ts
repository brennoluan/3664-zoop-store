import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManageProductsComponent } from './manage-products.component';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';

import { of } from 'rxjs';
import { BannerComponent } from '../../shared/components/banner/banner.component';
import { SearchComponent } from '../../shared/components/search/search.component';
import { MatIconModule } from '@angular/material/icon';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ProductsService } from '../../shared/services/products/products.service';
import { ProductsApiService } from '../../shared/services/products/products-api.service';
import { StorageService } from '../../shared/services/storage/storage.service';
import { CreateProductComponent } from './create-product/create-product.component';
import { Product } from '../../types/product.inteface';

if (typeof (globalThis as any).IntersectionObserver === 'undefined') {
  (globalThis as any).IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

const productsMock: Product[] = [
  {
    id: 1,
    title: 'Produto A',
    category: 'eletronic',
    description: 'Product A',
    price: '50',
    image: 'image.png',
  },
  {
    id: 2,
    title: 'Produto B',
    category: `woman's clothes`,
    description: 'Product B',
    price: '80',
    image: 'image.png',
  },
];

let data: Product[] = [...productsMock];
const storageServiceMock = {
  getAll: function (): any {
    return Object.values(data);
  },
  setValue: function (key: any, value: any) {
    data[key] = value;
  },
  remove: function (key: any) {
    delete data[key];
  },
};

describe('ManageProductsComponent', () => {
  let dialog: MatDialog;
  let component: ManageProductsComponent;
  let fixture: ComponentFixture<ManageProductsComponent>;
  let productsService: ProductsService;

  beforeEach(async () => {
    data = [...productsMock];

    await TestBed.configureTestingModule({
      imports: [
        BannerComponent,
        SearchComponent,
        MatIconModule,
        BrowserAnimationsModule,
        HttpClientTestingModule,
      ],
      declarations: [ManageProductsComponent],
      providers: [
        MatDialog,
        ProductsService,
        ProductsApiService,
        { provide: StorageService, useValue: storageServiceMock },
      ],
    }).compileComponents();

    dialog = TestBed.inject(MatDialog);
    productsService = TestBed.inject(ProductsService);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ManageProductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve abrir o diálogo de criação de produto ao chamar onSubscribeProduct', () => {
    const dialogRefMock = {
      afterClosed: jest.fn().mockReturnValue(of({})),
    };
    const openSpy = jest
      .spyOn(dialog, 'open')
      .mockReturnValue(
        dialogRefMock as unknown as MatDialogRef<CreateProductComponent>,
      );

    component.onSubscribeProduct();

    expect(openSpy).toHaveBeenCalledWith(CreateProductComponent);
    expect(dialogRefMock.afterClosed).toHaveBeenCalled();
    expect(component.products()).not.toBeNull();
  });

  it('deve deletar o produto ao chamar onDelete', () => {
    jest.spyOn(window, 'confirm').mockReturnValue(true);
    const mockProduct: Product = {
      id: 1,
      title: 'Produto A',
      category: 'eletronic',
      description: 'Product A',
      price: '50',
      image: 'image.png',
    };

    component.onDelete(mockProduct);

    expect(component.products()).not.toBeNull();
    expect(component.products().length).toEqual(1);
  });

  it('deve atualizar a lista de produtos ao chamar onSearchText', () => {
    const searchText = 'A';
    component.onSearchText(searchText);

    expect(component.products()).not.toBeNull();
    expect(component.products()[0].title).toEqual('Produto A');
  });

  it('deve manter a lista de produtos quando o searchText é vazio', () => {
    const searchText = '';
    component.onSearchText(searchText);

    expect(component.products()).not.toBeNull();
    expect(component.products().length).toBeGreaterThanOrEqual(1);
  });

  it('deve abrir o diálogo de edição de produto ao chamar onEdit', () => {
    const mockProduct: Product = {
      id: 1,
      title: 'Produto Teste',
      category: 'Teste',
      description: 'Teste',
      price: '10',
      image: 'image.png',
    };
    const dialogRefMock = {
      afterClosed: jest.fn().mockReturnValue(of({})),
    };
    const openSpy = jest
      .spyOn(dialog, 'open')
      .mockReturnValue(
        dialogRefMock as unknown as MatDialogRef<CreateProductComponent>,
      );

    component.onEdit(mockProduct);

    expect(openSpy).toHaveBeenCalledWith(CreateProductComponent, {
      data: mockProduct,
    });
    expect(dialogRefMock.afterClosed).toHaveBeenCalled();
    expect(component.products()).not.toBeNull();
  });
});
