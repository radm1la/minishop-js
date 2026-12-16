import { API_BASE_URL } from '../config/constants.js';

const json = (method, body) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

async function request(path, options) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);

  if (!response.ok) {
    throw new Error(`request failed: ${response.status}`);
  }

  return response.json();
}

//products
export const getProducts = () => request('/products');
export const getProductById = (id) => request(`/products/${id}`);
// export const addNewProduct = (pr) => request('/products', json('POST',pr))
// export const updateProductById = (id, pr) => request(`/products/${id}`, json('PUT',pr))
// export const deleteProduct = (id) => request(`/products/${id}`, {
//     method: 'DELETE'
// })

//categories
export const getCategories = () => request('/products/categories');
export const getProductsByCategory = (cat) =>
  request(`/products/category/${cat}`);

//carts
export const getAllCarts = () => request('/carts');
export const addNewCart = (cart) => request('/carts', json('POST', cart));
export const getCartById = (id) => request(`/carts/${id}`);
export const updateCartById = (id, cart) =>
  request(`/carts/${id}`, json('PUT', cart));
export const deleteCartById = (id) =>
  request(`/carts/${id}`, {
    method: 'DELETE',
  });

//users
export const getAllUsers = () => request('/users');
export const getUserById = (id) => request(`/users/${id}`);
export const addNewUser = (user) => request('/users', json('POST', user));
export const updateUserById = (id, user) =>
  request(`/users/${id}`, json('PUT', user));
export const deleteUser = (id) =>
  request(`/users/${id}`, {
    method: 'DELETE',
  });

//auth
export const loginUser = (credentials) =>
  request('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
