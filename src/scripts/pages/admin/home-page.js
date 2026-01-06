import HomePagePresenter from './home-page-presenter';

export default class HomePage {
  async render() {
    return `
      <section class="container">
        <h3>Data Pembelian Customer</h3>

        <div class="form-wrapper">
          <h4>Tambah Pembelian</h4>
          <div class="form-group">
            <input type="number" id="productId" placeholder="ID Produk" min="1"/>
            <input type="number" id="jumlah" placeholder="Jumlah" min="1"/>
            <button class="btn-submit" id="btnSubmit">
              Tambah
            </button>
          </div>
        </div>

        <table border="1" cellpadding="10" cellspacing="0" width="100%">
          <thead>
            <tr>
              <th>ID</th>
              <th>Produk</th>
              <th>Jumlah</th>
              <th>Total Harga</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody id="purchaseBody">
            <tr>
              <td colspan="6">Loading...</td>
            </tr>
          </tbody>
        </table>
      </section>
    `;
  }

  async afterRender() {
    this.presenter = new HomePagePresenter(this);
    await this.presenter.loadPurchases();
    this._bindSubmitForm();
  }

  _bindSubmitForm() {
    const btn = document.getElementById('btnSubmit');

    btn.addEventListener('click', () => {
      const productId = document.getElementById('productId').value;
      const jumlah = document.getElementById('jumlah').value;

      if (!productId || !jumlah) {
        alert('ID Produk dan jumlah wajib diisi');
        return;
      }

      this.presenter.addPurchase({
        idproductsxionco: Number(productId),
        jumlah: Number(jumlah),
      });
    });
  }

  showPurchases(purchases) {
    const tbody = document.getElementById('purchaseBody');
    tbody.innerHTML = '';

    if (!purchases || purchases.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center;">
            Data pembelian kosong
          </td>
        </tr>
      `;
      return;
    }

    purchases.forEach((item) => {
      const row = document.createElement('tr');

      row.innerHTML = `
        <td>${item.idpurchasesxionco}</td>
        <td>${item.nama_produk}</td>
        <td>${item.jumlah}</td>
        <td>Rp ${Number(item.total_harga).toLocaleString('id-ID')}</td>
        <td>${item.status}</td>
        <td>
          ${
            item.status === 'SUCCESS'
              ? `<button
                    class="btn-cancel"
                    data-id="${item.idpurchasesxionco}">
                    Cancel
                 </button>`
              : '-'
          }
        </td>
      `;

      tbody.appendChild(row);
    });

    this._bindCancelButtons();
  }

  _bindCancelButtons() {
    document.querySelectorAll('.btn-cancel').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;

        if (confirm('Yakin mau cancel pembelian ini?')) {
          this.presenter.cancelPurchase(id);
        }
      });
    });
  }

  showMessage(message) {
    alert(message);
  }

  showError(message) {
    alert(message);
  }
}
