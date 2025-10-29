import cartReducer, { addToCart, removeFromCart, clearCart, selectOrderedProducts, selectOrderCount, selectTotalAmount, selectCartItems } from './cartSlice';

describe('cartSlice', () => {
  const initialState = {
    orderedProducts: {},
  };

  it('should return the initial state', () => {
    expect(cartReducer(undefined, { type: undefined })).toEqual(initialState);
  });

  it('should handle addToCart', () => {
    const actual = cartReducer(initialState, addToCart('product1'));
    expect(actual.orderedProducts).toEqual({ product1: 1 });
  });

  it('should handle addToCart for existing product', () => {
    const state = { orderedProducts: { product1: 1 } };
    const actual = cartReducer(state, addToCart('product1'));
    expect(actual.orderedProducts).toEqual({ product1: 2 });
  });

  it('should handle removeFromCart', () => {
    const state = { orderedProducts: { product1: 2 } };
    const actual = cartReducer(state, removeFromCart('product1'));
    expect(actual.orderedProducts).toEqual({ product1: 1 });
  });

  it('should handle removeFromCart when count is 1', () => {
    const state = { orderedProducts: { product1: 1 } };
    const actual = cartReducer(state, removeFromCart('product1'));
    expect(actual.orderedProducts).toEqual({});
  });

  it('should handle clearCart', () => {
    const state = { orderedProducts: { product1: 1, product2: 2 } };
    const actual = cartReducer(state, clearCart());
    expect(actual.orderedProducts).toEqual({});
  });

  it('should select orderedProducts', () => {
    const state = { cart: { orderedProducts: { product1: 1 } } };
    expect(selectOrderedProducts(state)).toEqual({ product1: 1 });
  });

  it('should select orderCount', () => {
    const state = { cart: { orderedProducts: { product1: 2 } } };
    expect(selectOrderCount('product1')(state)).toBe(2);
    expect(selectOrderCount('product2')(state)).toBe(0);
  });

  it('should select totalAmount', () => {
    const products = [
      { _id: 'product1', price: 10 },
      { _id: 'product2', price: 20 },
    ];
    const state = { cart: { orderedProducts: { product1: 2, product2: 1 } } };
    expect(selectTotalAmount(products)(state)).toBe(40); // 2*10 + 1*20
  });

  it('should select cartItems', () => {
    const products = [
      { _id: 'product1', name: 'Product 1' },
      { _id: 'product2', name: 'Product 2' },
      { _id: 'product3', name: 'Product 3' },
    ];
    const state = { cart: { orderedProducts: { product1: 1, product3: 2 } } };
    const cartItems = selectCartItems(products)(state);
    expect(cartItems).toEqual([
      { _id: 'product1', name: 'Product 1' },
      { _id: 'product3', name: 'Product 3' },
    ]);
  });
});
