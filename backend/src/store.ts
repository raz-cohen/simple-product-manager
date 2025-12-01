import { faker } from '@faker-js/faker';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  discountPercent: number;
}

export type CreateProductData = Omit<Product, 'id' | 'discountPercent'> & {
  discountPercent?: number;
};

interface GetProductsOptions {
  page: number;
  limit: number;
  search?: string;
}

class Store {
  private products: Product[] = [];

  seed(count: number) {
    if (this.products.length > 0) return;
    
    for (let i = 0; i < count; i++) {
      this.products.push({
        id: faker.string.uuid(),
        name: faker.commerce.productName(),
        price: parseFloat(faker.commerce.price()),
        category: faker.commerce.department(),
        description: faker.commerce.productDescription(),
        discountPercent: 0,
      });
    }
    console.log(`Seeded ${count} products.`);
  }

  getProducts({ page, limit, search }: GetProductsOptions) {
    let filtered = this.products;
    
    if (search) {
      const lowerSearch = search.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(lowerSearch)
      );
    }

    const total = filtered.length;
    const start = (page - 1) * limit;
    const end = start + limit;
    const data = filtered.slice(start, end);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    };
  }

  getProduct(id: string) {
    return this.products.find(p => p.id === id);
  }

  addProduct(data: CreateProductData) {
    const newProduct: Product = {
      id: faker.string.uuid(),
      ...data,
      discountPercent: data.discountPercent ?? 0,
    };
    this.products.push(newProduct);
    return newProduct;
  }

  updateProduct(id: string, data: CreateProductData): Product | null {
    const product = this.products.find(p => p.id === id);
    if (!product) return null;
    
    Object.assign(product, data);
    return product;
  }

  deleteProduct(id: string) {
    const index = this.products.findIndex(p => p.id === id);
    if (index === -1) return false;
    
    this.products.splice(index, 1);
    return true;
  }

  bulkUpdatePrice(ids: string[], discountPercent: number) {
    this.products = this.products.map(p => {
      if (ids.includes(p.id)) {
        return { ...p, discountPercent };
      }
      return p;
    });
  }
}

export const store = new Store();

