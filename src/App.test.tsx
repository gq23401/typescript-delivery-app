import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('Delivery Fee Calculator App', () => {
  test('renders the app title', () => {
    render(<App />);
    expect(screen.getByText('Delivery Fee Calculator')).toBeInTheDocument();
  });

  test('calculates delivery fee for normal conditions', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Cart Value:'), {
      target: { value: '20' },
    });
    fireEvent.change(screen.getByLabelText('Delivery Distance:'), {
      target: { value: '500' },
    });
    fireEvent.change(screen.getByLabelText('Cart items:'), {
      target: { value: '3' },
    });
    fireEvent.change(screen.getByLabelText('Day of Week (0-6, 0=Sunday):'), {
      target: { value: '1' },
    });
    fireEvent.change(screen.getByLabelText('Hour (0-23):'), {
      target: { value: '12' },
    });

    fireEvent.click(screen.getByText('Calculate Delivery price'));

    expect(
      screen.getByText('Total Delivery fee is € 2.00'),
    ).toBeInTheDocument();
  });

  test('calculates delivery fee for Friday rush hour', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Cart Value:'), { target: { value: '20' } });
    fireEvent.change(screen.getByLabelText('Delivery Distance:'), { target: { value: '500' } });
    fireEvent.change(screen.getByLabelText('Cart items:'), { target: { value: '3' } });
    fireEvent.change(screen.getByLabelText('Day of Week (0-6, 0=Sunday):'), { target: { value: '5' } });
    fireEvent.change(screen.getByLabelText('Hour (0-23):'), { target: { value: '15' } });

    fireEvent.click(screen.getByText('Calculate Delivery price'));

    expect(screen.getByText('Total Delivery fee is € 2.40')).toBeInTheDocument(); // 2 * 1.2
  });

  test('shows 0 for cart value >= 100', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Cart Value:'), {
      target: { value: '100' },
    });
    fireEvent.change(screen.getByLabelText('Delivery Distance:'), {
      target: { value: '500' },
    });
    fireEvent.change(screen.getByLabelText('Cart items:'), {
      target: { value: '3' },
    });
    fireEvent.change(screen.getByLabelText('Day of Week (0-6, 0=Sunday):'), {
      target: { value: '1' },
    });
    fireEvent.change(screen.getByLabelText('Hour (0-23):'), {
      target: { value: '12' },
    });

    fireEvent.click(screen.getByText('Calculate Delivery price'));

    expect(
      screen.getByText('Total Delivery fee is € 0.00'),
    ).toBeInTheDocument();
  });

  test('handles invalid inputs', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Cart Value:'), {
      target: { value: '' },
    });
    fireEvent.change(screen.getByLabelText('Delivery Distance:'), {
      target: { value: '' },
    });
    fireEvent.change(screen.getByLabelText('Cart items:'), {
      target: { value: '' },
    });

    fireEvent.click(screen.getByText('Calculate Delivery price'));

    expect(screen.getByText('Total Delivery fee is € —')).toBeInTheDocument();
  });
});
