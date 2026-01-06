import {
  getAllPurchases,
  cancelPurchaseById,
  addPurchase,
} from '../../data/api';

export default class HomePagePresenter {
  constructor(view) {
    this.view = view;
  }

  async addPurchase(payload) {
  try {
    const result = await addPurchase(payload);
    this.view.showMessage(
      result.message || 'Pembelian berhasil ditambahkan'
    );
    await this.loadPurchases();
  } catch (error) {
    console.error(error);
    this.view.showError('Gagal menambahkan pembelian');
  }
}


  async loadPurchases() {
    try {
      const result = await getAllPurchases();
      const purchases = Array.isArray(result) ? result : result.data;
      this.view.showPurchases(purchases);
    } catch (error) {
      console.error(error);
      this.view.showError('Gagal mengambil data pembelian');
    }
  }

  async cancelPurchase(id) {
    try {
      const result = await cancelPurchaseById(id);
      this.view.showMessage(
        result.message || 'Pembelian berhasil dibatalkan'
      );
      await this.loadPurchases();
    } catch (error) {
      console.error(error);
      this.view.showError('Gagal membatalkan pembelian');
    }
  }
}
