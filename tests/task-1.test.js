import { beforeEach, describe, expect, it } from 'vitest';
import { customer } from '../js/task-1.js';

describe('customer', () => {
  beforeEach(() => {
    customer.balance = 24000;
    customer.discount = 0.1;
    customer.orders = ['Burger', 'Pizza', 'Salad'];
  });

  it('returns current discount', () => {
    expect(customer.getDiscount()).toBe(0.1);
  });

  it('updates discount', () => {
    customer.setDiscount(0.15);

    expect(customer.getDiscount()).toBe(0.15);
  });

  it('returns current balance', () => {
    expect(customer.getBalance()).toBe(24000);
  });

  it('returns current orders', () => {
    expect(customer.getOrders()).toEqual(['Burger', 'Pizza', 'Salad']);
  });

  it('adds order and updates balance with current discount', () => {
    customer.setDiscount(0.15);
    customer.addOrder(5000, 'Steak');

    expect(customer.getBalance()).toBe(19750);
    expect(customer.getOrders()).toEqual(['Burger', 'Pizza', 'Salad', 'Steak']);
  });
});
