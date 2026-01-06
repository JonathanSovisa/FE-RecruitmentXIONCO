import ProductsPagePresenter from './products-page-presenter';

export default class ProductsPage {
  async render() {
    return `
      <section class="container">
        <h3>Daftar Produk</h3>

        <table border="1" cellpadding="10" cellspacing="0" width="100%">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nama Produk</th>
              <th>Harga</th>
              <th>Stok</th>
            </tr>
          </thead>
          <tbody id="productsBody">
            <tr>
              <td colspan="4">Loading...</td>
            </tr>
          </tbody>
        </table>
      </section>
    `;
  }

  async afterRender() {
    this.presenter = new ProductsPagePresenter(this);
    await this.presenter.loadProducts();
  }

  showProducts(products) {
    const tbody = document.getElementById('productsBody');
    tbody.innerHTML = '';

    if (!products || products.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="4" style="text-align:center;">
            Data produk kosong
          </td>
        </tr>
      `;
      return;
    }

    products.forEach((product) => {
      const row = document.createElement('tr');

      row.innerHTML = `
        <td>${product.idproductsxionco}</td>
        <td>${product.nama_produk}</td>
        <td>Rp ${Number(product.harga).toLocaleString('id-ID')}</td>
        <td>${product.stok}</td>
      `;

      tbody.appendChild(row);
    });
  }

  showError(message) {
    alert(message);
  }
}
