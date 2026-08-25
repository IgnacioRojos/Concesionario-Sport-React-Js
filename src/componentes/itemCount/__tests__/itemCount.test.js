// src/componentes/itemCount/__tests__/itemCount.test.js
import { render, screen, fireEvent } from '@testing-library/react';
import ItemContador from '../itemCount';

describe('ItemContador', () => {
  test('arranca mostrando el valor inicial', () => {
    render(<ItemContador stock={5} inicial={1} onAdd={() => {}} />);
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  test('incrementa el valor hasta el límite de stock, sin pasarse', () => {
    render(<ItemContador stock={2} inicial={1} onAdd={() => {}} />);

    fireEvent.click(screen.getByText('+'));
    expect(screen.getByText('2')).toBeInTheDocument();

    // ya llegó al stock máximo, no debería seguir incrementando
    fireEvent.click(screen.getByText('+'));
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  test('decrementa el valor sin bajar de 1', () => {
    render(<ItemContador stock={5} inicial={1} onAdd={() => {}} />);

    fireEvent.click(screen.getByText('-'));
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  test('el botón "Agregar Al Carrito" llama a onAdd con el valor actual', () => {
    const onAdd = jest.fn();
    render(<ItemContador stock={5} inicial={1} onAdd={onAdd} />);

    fireEvent.click(screen.getByText('+'));
    fireEvent.click(screen.getByText(/agregar al carrito/i));

    expect(onAdd).toHaveBeenCalledWith(2);
  });

  test('el botón "Agregar Al Carrito" está deshabilitado si no hay stock', () => {
    render(<ItemContador stock={0} inicial={1} onAdd={() => {}} />);
    expect(screen.getByText(/agregar al carrito/i)).toBeDisabled();
  });
});
