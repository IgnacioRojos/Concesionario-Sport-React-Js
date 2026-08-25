// src/componentes/context/__tests__/cartContext.test.js
import { renderHook, act } from '@testing-library/react';
import { useContext } from 'react';
import { cartContext, CartProvider } from '../cartContext';

const wrapper = ({ children }) => <CartProvider>{children}</CartProvider>;

const auto1 = { id: '1', precio: 100 };
const auto2 = { id: '2', precio: 250 };

describe('CartProvider / cartContext', () => {
  test('arranca con el carrito vacío', () => {
    const { result } = renderHook(() => useContext(cartContext), { wrapper });
    expect(result.current.cart).toEqual([]);
    expect(result.current.cantidad()).toBe(0);
    expect(result.current.getTotal()).toBe(0);
  });

  test('addAuto agrega un auto con la cantidad indicada', () => {
    const { result } = renderHook(() => useContext(cartContext), { wrapper });

    act(() => {
      result.current.addAuto(auto1, 2);
    });

    expect(result.current.cart).toHaveLength(1);
    expect(result.current.cart[0]).toMatchObject({ id: '1', cantidadAgregada: 2 });
    expect(result.current.isInCart('1')).toBe(true);
  });

  test('addAuto no agrega el mismo auto dos veces', () => {
    const { result } = renderHook(() => useContext(cartContext), { wrapper });

    act(() => {
      result.current.addAuto(auto1, 1);
    });
    act(() => {
      result.current.addAuto(auto1, 3);
    });

    expect(result.current.cart).toHaveLength(1);
  });

  test('getTotal suma precio * cantidadAgregada de todos los autos', () => {
    const { result } = renderHook(() => useContext(cartContext), { wrapper });

    act(() => {
      result.current.addAuto(auto1, 2); // 100*2 = 200
    });
    act(() => {
      result.current.addAuto(auto2, 1); // 250*1 = 250
    });

    expect(result.current.getTotal()).toBe(450);
  });

  test('cantidad suma las unidades de todos los autos del carrito', () => {
    const { result } = renderHook(() => useContext(cartContext), { wrapper });

    act(() => {
      result.current.addAuto(auto1, 2);
    });
    act(() => {
      result.current.addAuto(auto2, 3);
    });

    expect(result.current.cantidad()).toBe(5);
  });

  test('removeAuto saca el auto correspondiente del carrito', () => {
    const { result } = renderHook(() => useContext(cartContext), { wrapper });

    act(() => {
      result.current.addAuto(auto1, 1);
    });
    act(() => {
      result.current.addAuto(auto2, 1);
    });
    act(() => {
      result.current.removeAuto('1');
    });

    expect(result.current.cart).toHaveLength(1);
    expect(result.current.isInCart('1')).toBe(false);
    expect(result.current.isInCart('2')).toBe(true);
  });

  test('clearCart vacía el carrito por completo', () => {
    const { result } = renderHook(() => useContext(cartContext), { wrapper });

    act(() => {
      result.current.addAuto(auto1, 1);
      result.current.addAuto(auto2, 1);
    });
    act(() => {
      result.current.clearCart();
    });

    expect(result.current.cart).toEqual([]);
  });
});
