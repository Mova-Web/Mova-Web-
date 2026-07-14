module.exports = {
  up: async (queryInterface) => {
    const now = new Date();
    await queryInterface.bulkInsert('orders', [
      {
        order_number: 'ORD-20240601-0001',
        user_id: 1,
        total_amount: 41.48,
        status: 'delivered',
        shipping_full_name: 'Jane Doe',
        shipping_phone: '+1 555 010 2020',
        shipping_address: '221B Baker Street',
        shipping_city: 'London',
        shipping_country: 'United Kingdom',
        shipping_postal_code: 'NW1 6XE',
        notes: null,
        created_at: now,
        updated_at: now,
      },
    ]);

    await queryInterface.bulkInsert('order_items', [
      {
        order_id: 1,
        book_id: 1,
        book_title: 'Pride and Prejudice',
        unit_price: 12.99,
        quantity: 1,
        subtotal: 12.99,
        created_at: now,
        updated_at: now,
      },
      {
        order_id: 1,
        book_id: 7,
        book_title: 'Dune',
        unit_price: 19.99,
        quantity: 1,
        subtotal: 19.99,
        created_at: now,
        updated_at: now,
      },
      {
        order_id: 1,
        book_id: 23,
        book_title: 'Beyond Good and Evil',
        unit_price: 9.99,
        quantity: 1,
        subtotal: 9.99,
        created_at: now,
        updated_at: now,
      },
    ]);

    await queryInterface.bulkInsert('payments', [
      {
        order_id: 1,
        provider: 'stripe',
        provider_payment_id: 'pi_demo_seed_1',
        client_secret: null,
        amount: 41.48,
        currency: 'usd',
        status: 'succeeded',
        raw_response: JSON.stringify({ note: 'Seed data - simulated successful payment' }),
        paid_at: now,
        created_at: now,
        updated_at: now,
      },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('payments', null, {});
    await queryInterface.bulkDelete('order_items', null, {});
    await queryInterface.bulkDelete('orders', null, {});
  },
};
