import { getAllProducts } from '../../data/api';

export default class ProductsPagePresenter {
  constructor(view) {
    this.view = view;
  }

  async loadProducts() {
    try {
      const result = await getAllProducts();

      // backend kamu return { message, data }
      const products = result.data;

      this.view.showProducts(products);
    } catch (error) {
      console.error(error);
      this.view.showError('Gagal mengambil data produk');
    }
  }
}
