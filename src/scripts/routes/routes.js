import HomePage from '../pages/admin/home-page';
import productsPage from '../pages/admin/products-page';

const routes = {
  '/': new HomePage(),
  '/products': new productsPage(),
};

export default routes;
