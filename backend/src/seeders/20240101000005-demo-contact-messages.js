module.exports = {
  up: async (queryInterface) => {
    const now = new Date();
    await queryInterface.bulkInsert('contact_messages', [
      {
        name: 'Michael Turner',
        email: 'michael.turner@example.com',
        subject: 'Bulk order for book club',
        message: 'Hello, our reading club would like to order 15 copies of Sapiens. Do you offer a discount for bulk orders?',
        is_read: false,
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Aisha Rahman',
        email: 'aisha.rahman@example.com',
        subject: 'Shipping to Canada',
        message: 'Do you currently ship to Canada, and what are the estimated delivery times?',
        is_read: true,
        created_at: now,
        updated_at: now,
      },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('contact_messages', null, {});
  },
};
