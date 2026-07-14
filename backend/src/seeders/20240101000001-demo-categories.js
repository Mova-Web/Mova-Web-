module.exports = {
  up: async (queryInterface) => {
    const now = new Date();
    await queryInterface.bulkInsert('categories', [
      { name: 'Fiction', slug: 'fiction', description: 'Novels and narrative literary works', created_at: now, updated_at: now },
      { name: 'Non-Fiction', slug: 'non-fiction', description: 'Fact-based and informative works', created_at: now, updated_at: now },
      { name: 'Science Fiction', slug: 'science-fiction', description: 'Speculative and futuristic stories', created_at: now, updated_at: now },
      { name: 'Biography', slug: 'biography', description: 'Life stories of notable people', created_at: now, updated_at: now },
      { name: 'Business', slug: 'business', description: 'Business, economics, and entrepreneurship', created_at: now, updated_at: now },
      { name: 'History', slug: 'history', description: 'Historical accounts and analysis', created_at: now, updated_at: now },
      { name: 'Poetry', slug: 'poetry', description: 'Poetry collections and verse', created_at: now, updated_at: now },
      { name: 'Philosophy', slug: 'philosophy', description: 'Philosophical works and essays', created_at: now, updated_at: now },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('categories', null, {});
  },
};
