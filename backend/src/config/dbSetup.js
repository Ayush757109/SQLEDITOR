/**
 * CipherSQLStudio — Full Database Seed
 * ─────────────────────────────────────
 * 1. Creates all Neon DB sandbox tables with sample data
 * 2. Seeds MongoDB with 10 assignments (titles, questions, solutions, hints)
 *
 * Run: npm run db:setup
 */
require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const { Pool } = require('@neondatabase/serverless');
const mongoose = require('mongoose');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// ============================================================
// NEON DB — TABLE CREATION + SEED DATA
// ============================================================
const NEON_SQL = `

-- ── Assignment 1 & 2: customers / orders ────────────────────
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS customers CASCADE;

CREATE TABLE customers (
  customer_id SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  email       VARCHAR(150) UNIQUE NOT NULL,
  city        VARCHAR(80),
  created_at  DATE NOT NULL
);

CREATE TABLE orders (
  order_id    SERIAL PRIMARY KEY,
  customer_id INT REFERENCES customers(customer_id),
  amount      NUMERIC(10,2) NOT NULL,
  status      VARCHAR(20) DEFAULT 'completed',
  order_date  DATE NOT NULL
);

INSERT INTO customers (name, email, city, created_at) VALUES
  ('Alice Johnson', 'alice@mail.com', 'New York',    '2023-01-10'),
  ('Bob Smith',     'bob@mail.com',   'Chicago',     '2023-02-14'),
  ('Carol White',   'carol@mail.com', 'Los Angeles', '2023-03-05'),
  ('Dan Brown',     'dan@mail.com',   'Houston',     '2023-04-20'),
  ('Eve Davis',     'eve@mail.com',   'New York',    '2023-05-11'),
  ('Frank Lee',     'frank@mail.com', 'Chicago',     '2023-06-01'),
  ('Grace Kim',     'grace@mail.com', 'Seattle',     '2023-07-15');

INSERT INTO orders (customer_id, amount, status, order_date) VALUES
  (1, 120.50, 'completed', '2023-06-01'),
  (1,  80.00, 'completed', '2023-06-15'),
  (2, 200.00, 'pending',   '2023-06-20'),
  (1,  55.00, 'completed', '2023-07-01'),
  (3, 300.00, 'completed', '2023-07-05'),
  (1,  90.00, 'completed', '2023-07-10'),
  (3,  45.00, 'cancelled', '2023-07-15'),
  (5, 175.00, 'completed', '2023-07-20'),
  (5, 220.00, 'completed', '2023-07-25'),
  (5,  60.00, 'pending',   '2023-08-01'),
  (5,  90.00, 'completed', '2023-08-05'),
  (6, 410.00, 'completed', '2023-08-10'),
  (7, 130.00, 'completed', '2023-08-12');

-- ── Assignment 3 & 4: products / order_items ────────────────
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS products CASCADE;

CREATE TABLE products (
  product_id  SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  category    VARCHAR(50)  NOT NULL,
  price       NUMERIC(10,2) NOT NULL,
  stock       INT DEFAULT 0
);

CREATE TABLE order_items (
  item_id    SERIAL PRIMARY KEY,
  order_id   INT NOT NULL,
  product_id INT REFERENCES products(product_id),
  quantity   INT NOT NULL
);

INSERT INTO products (name, category, price, stock) VALUES
  ('Laptop Pro',    'Electronics', 999.99, 15),
  ('USB Hub',       'Electronics',  29.99, 80),
  ('Desk Chair',    'Furniture',   249.99, 20),
  ('Standing Desk', 'Furniture',   599.99,  8),
  ('Notebook',      'Stationery',    4.99,200),
  ('Pen Set',       'Stationery',   12.99,150),
  ('Monitor 4K',    'Electronics', 449.99, 12),
  ('Webcam HD',     'Electronics',  89.99, 35),
  ('Bookshelf',     'Furniture',   179.99,  5),
  ('Stapler',       'Stationery',    8.49, 90);

INSERT INTO order_items (order_id, product_id, quantity) VALUES
  (101, 1, 2),(101, 3, 1),(102, 2, 5),
  (103, 4, 1),(103, 5,10),(104, 7, 2),
  (105, 6, 8),(106, 1, 1),(107, 3, 3),
  (108, 8, 2),(109, 9, 1),(110, 10,4),
  (111, 7, 1),(112, 2, 3),(113, 4, 2);

-- ── Assignment 5: employees (self-referencing) ──────────────
DROP TABLE IF EXISTS employees CASCADE;

CREATE TABLE employees (
  emp_id     SERIAL PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  department VARCHAR(50)  NOT NULL,
  manager_id INT REFERENCES employees(emp_id),
  salary     INT NOT NULL,
  hire_date  DATE NOT NULL
);

INSERT INTO employees (name, department, manager_id, salary, hire_date) VALUES
  ('Sarah CEO',  'Executive',   NULL, 150000, '2015-01-10'),
  ('Tom VP',     'Engineering',    1, 120000, '2016-03-15'),
  ('Lisa VP',    'Marketing',      1, 115000, '2016-06-20'),
  ('Mike Lead',  'Engineering',    2,  95000, '2017-09-01'),
  ('Anna Dev',   'Engineering',    4,  80000, '2019-02-14'),
  ('Chris Dev',  'Engineering',    4,  78000, '2019-05-20'),
  ('Dana Mgr',   'Marketing',      3,  88000, '2018-11-30'),
  ('Paul Spec',  'Marketing',      7,  70000, '2020-07-07'),
  ('Julia Dev',  'Engineering',    4,  82000, '2020-09-15'),
  ('Mark Spec',  'Marketing',      7,  71000, '2021-01-11');

-- ── Assignment 6 & 7: users / purchases ─────────────────────
DROP TABLE IF EXISTS purchases CASCADE;
DROP TABLE IF EXISTS users CASCADE;

CREATE TABLE users (
  user_id    SERIAL PRIMARY KEY,
  username   VARCHAR(50) UNIQUE NOT NULL,
  email      VARCHAR(150) NOT NULL,
  plan       VARCHAR(20) DEFAULT 'free',
  last_login TIMESTAMP NOT NULL
);

CREATE TABLE purchases (
  purchase_id   SERIAL PRIMARY KEY,
  user_id       INT REFERENCES users(user_id),
  item          VARCHAR(100) NOT NULL,
  amount        NUMERIC(8,2) NOT NULL,
  purchase_date TIMESTAMP NOT NULL
);

INSERT INTO users (username, email, plan, last_login) VALUES
  ('alice_w',  'alice@x.com', 'pro',   NOW() - INTERVAL '11 days'),
  ('bob_99',   'bob@x.com',   'free',  NOW() - INTERVAL '55 days'),
  ('carol_j',  'carol@x.com', 'pro',   NOW() - INTERVAL '6 days'),
  ('dan_k',    'dan@x.com',   'free',  NOW() - INTERVAL '46 days'),
  ('eve_m',    'eve@x.com',   'team',  NOW() - INTERVAL '4 days'),
  ('frank_b',  'frank@x.com', 'free',  NOW() - INTERVAL '2 days'),
  ('grace_l',  'grace@x.com', 'team',  NOW() - INTERVAL '90 days');

INSERT INTO purchases (user_id, item, amount, purchase_date) VALUES
  (1, 'Book',        12.99, NOW() - INTERVAL '21 days'),
  (3, 'Headphones', 149.99, NOW() - INTERVAL '25 days'),
  (5, 'Keyboard',    89.99, NOW() - INTERVAL '8 days'),
  (5, 'Mouse',       39.99, NOW() - INTERVAL '7 days'),
  (2, 'Monitor',    299.99, NOW() - INTERVAL '61 days'),
  (6, 'Desk Lamp',   24.99, NOW() - INTERVAL '3 days'),
  (6, 'Cable',        9.99, NOW() - INTERVAL '3 days'),
  (1, 'Notebook',     4.99, NOW() - INTERVAL '10 days'),
  (5, 'Webcam',      79.99, NOW() - INTERVAL '5 days');

-- ── Assignment 8, 9, 10: library schema ─────────────────────
DROP TABLE IF EXISTS book_loans CASCADE;
DROP TABLE IF EXISTS books CASCADE;
DROP TABLE IF EXISTS members CASCADE;

CREATE TABLE members (
  member_id SERIAL PRIMARY KEY,
  name      VARCHAR(100) NOT NULL,
  email     VARCHAR(150) NOT NULL,
  join_date DATE NOT NULL,
  tier      VARCHAR(20) DEFAULT 'standard'
);

CREATE TABLE books (
  book_id SERIAL PRIMARY KEY,
  title   VARCHAR(200) NOT NULL,
  author  VARCHAR(100) NOT NULL,
  genre   VARCHAR(50)  NOT NULL,
  year    INT,
  copies  INT DEFAULT 1
);

CREATE TABLE book_loans (
  loan_id     SERIAL PRIMARY KEY,
  member_id   INT REFERENCES members(member_id),
  book_id     INT REFERENCES books(book_id),
  loan_date   DATE NOT NULL,
  return_date DATE,
  is_returned BOOLEAN DEFAULT FALSE
);

INSERT INTO members (name, email, join_date, tier) VALUES
  ('Alice Reader',   'alice@lib.com', '2021-01-15', 'premium'),
  ('Bob Bookworm',   'bob@lib.com',   '2021-06-20', 'standard'),
  ('Carol Pages',    'carol@lib.com', '2022-03-10', 'premium'),
  ('Dan Chapter',    'dan@lib.com',   '2022-08-05', 'standard'),
  ('Eve Bibliophile','eve@lib.com',   '2023-02-28', 'premium'),
  ('Frank Novel',    'frank@lib.com', '2023-07-14', 'standard');

INSERT INTO books (title, author, genre, year, copies) VALUES
  ('The Great Gatsby',      'F. Scott Fitzgerald','Classic',   1925, 3),
  ('To Kill a Mockingbird', 'Harper Lee',          'Classic',  1960, 2),
  ('Dune',                  'Frank Herbert',       'Sci-Fi',   1965, 4),
  ('1984',                  'George Orwell',       'Dystopian',1949, 3),
  ('The Hobbit',            'J.R.R. Tolkien',      'Fantasy',  1937, 5),
  ('Neuromancer',           'William Gibson',      'Sci-Fi',   1984, 2),
  ('Pride and Prejudice',   'Jane Austen',         'Classic',  1813, 3),
  ('Foundation',            'Isaac Asimov',        'Sci-Fi',   1951, 2),
  ('Brave New World',       'Aldous Huxley',       'Dystopian',1932, 2),
  ('The Name of the Wind',  'Patrick Rothfuss',    'Fantasy',  2007, 3);

INSERT INTO book_loans (member_id, book_id, loan_date, return_date, is_returned) VALUES
  (1, 1, '2024-01-10', '2024-01-24', TRUE),
  (1, 3, '2024-02-01', '2024-02-15', TRUE),
  (2, 5, '2024-01-15', NULL,         FALSE),
  (3, 2, '2024-02-10', '2024-02-28', TRUE),
  (3, 4, '2024-03-01', NULL,         FALSE),
  (3, 6, '2024-03-05', '2024-03-20', TRUE),
  (4, 7, '2024-01-20', '2024-02-05', TRUE),
  (5, 8, '2024-02-15', NULL,         FALSE),
  (5, 3, '2024-03-10', NULL,         FALSE),
  (6, 1, '2024-03-15', '2024-03-29', TRUE),
  (1, 9, '2024-03-20', NULL,         FALSE),
  (2, 10,'2024-03-22', NULL,         FALSE);
`;

// ============================================================
// MONGODB ASSIGNMENTS — 10 ASSIGNMENTS WITH SOLUTIONS
// ============================================================
const ASSIGNMENTS = [
  {
    orderIndex: 1,
    title: 'Find Top Customers',
    difficulty: 'Easy',
    description: 'Use GROUP BY and HAVING to find high-value customers.',
    question: 'Find all customers (customer_id, name, email) who have placed more than 3 orders. Order the result by total_orders descending.',
    expectedConcepts: ['JOIN', 'GROUP BY', 'HAVING', 'COUNT', 'ORDER BY'],
    relevantTables: ['customers', 'orders'],
    hintContext: 'JOIN customers with orders on customer_id. GROUP BY customer columns. Use COUNT(*) and filter with HAVING COUNT(*) > 3.',
    solution: `SELECT
  c.customer_id,
  c.name,
  c.email,
  COUNT(o.order_id) AS total_orders
FROM customers c
INNER JOIN orders o ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.name, c.email
HAVING COUNT(o.order_id) > 3
ORDER BY total_orders DESC;`,
  },
  {
    orderIndex: 2,
    title: 'Revenue by City',
    difficulty: 'Easy',
    description: 'Aggregate order totals grouped by customer city.',
    question: "Show each city's total revenue (sum of order amounts) and number of orders. Only include cities with more than 1 order. Sort by total_revenue descending.",
    expectedConcepts: ['JOIN', 'GROUP BY', 'HAVING', 'SUM', 'COUNT'],
    relevantTables: ['customers', 'orders'],
    hintContext: 'JOIN customers and orders. GROUP BY city. Use SUM(amount) for revenue, COUNT for orders. HAVING COUNT > 1.',
    solution: `SELECT
  c.city,
  SUM(o.amount)       AS total_revenue,
  COUNT(o.order_id)   AS total_orders
FROM customers c
INNER JOIN orders o ON c.customer_id = o.customer_id
GROUP BY c.city
HAVING COUNT(o.order_id) > 1
ORDER BY total_revenue DESC;`,
  },
  {
    orderIndex: 3,
    title: 'Product Revenue Report',
    difficulty: 'Medium',
    description: 'Calculate total revenue per product category.',
    question: "Show each product category's total revenue and units sold. Include only categories with revenue above $500. Sort by revenue descending.",
    expectedConcepts: ['JOIN', 'GROUP BY', 'HAVING', 'SUM', 'aggregate functions'],
    relevantTables: ['products', 'order_items'],
    hintContext: 'JOIN products with order_items on product_id. Multiply price x quantity for line revenue. SUM per category.',
    solution: `SELECT
  p.category,
  SUM(p.price * oi.quantity)  AS total_revenue,
  SUM(oi.quantity)            AS units_sold
FROM products p
INNER JOIN order_items oi ON p.product_id = oi.product_id
GROUP BY p.category
HAVING SUM(p.price * oi.quantity) > 500
ORDER BY total_revenue DESC;`,
  },
  {
    orderIndex: 4,
    title: 'Low Stock Alert',
    difficulty: 'Easy',
    description: 'Find products running low on inventory.',
    question: 'List all products (product_id, name, category, price, stock) where stock is below 15 units. Order by stock ascending.',
    expectedConcepts: ['SELECT', 'WHERE', 'ORDER BY', 'comparison operators'],
    relevantTables: ['products'],
    hintContext: 'Simple SELECT with WHERE stock < 15. No JOIN needed. ORDER BY stock ASC.',
    solution: `SELECT
  product_id,
  name,
  category,
  price,
  stock
FROM products
WHERE stock < 15
ORDER BY stock ASC;`,
  },
  {
    orderIndex: 5,
    title: 'Employee Hierarchy',
    difficulty: 'Hard',
    description: 'Use a self-join to display employees and their managers.',
    question: "Display each employee's name, department, manager's name (show 'No Manager' if none), and salary. Sort by department, then salary descending.",
    expectedConcepts: ['self JOIN', 'LEFT JOIN', 'COALESCE', 'alias', 'ORDER BY'],
    relevantTables: ['employees'],
    hintContext: "Self-join: alias employees twice (e, m). LEFT JOIN so CEO still shows. COALESCE(m.name, 'No Manager').",
    solution: `SELECT
  e.name                           AS employee_name,
  e.department,
  COALESCE(m.name, 'No Manager')  AS manager_name,
  e.salary
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.emp_id
ORDER BY e.department, e.salary DESC;`,
  },
  {
    orderIndex: 6,
    title: 'Department Salary Stats',
    difficulty: 'Medium',
    description: 'Compute salary statistics broken down by department.',
    question: 'For each department show: department, headcount, avg_salary, min_salary, max_salary. Order by avg_salary descending.',
    expectedConcepts: ['GROUP BY', 'AVG', 'MIN', 'MAX', 'COUNT', 'ROUND'],
    relevantTables: ['employees'],
    hintContext: 'No JOIN needed. GROUP BY department. Use COUNT(*), ROUND(AVG(salary),2), MIN(salary), MAX(salary).',
    solution: `SELECT
  department,
  COUNT(*)               AS headcount,
  ROUND(AVG(salary), 2)  AS avg_salary,
  MIN(salary)            AS min_salary,
  MAX(salary)            AS max_salary
FROM employees
GROUP BY department
ORDER BY avg_salary DESC;`,
  },
  {
    orderIndex: 7,
    title: 'Recent Active Users',
    difficulty: 'Medium',
    description: 'Find users who logged in recently AND have made purchases.',
    question: 'Find users (user_id, username, plan, last_login) who logged in within the last 30 days AND have at least one purchase. Order by last_login descending.',
    expectedConcepts: ['WHERE', 'INTERVAL', 'INNER JOIN', 'DISTINCT'],
    relevantTables: ['users', 'purchases'],
    hintContext: "Filter by last_login >= NOW() - INTERVAL '30 days'. INNER JOIN purchases. Use DISTINCT to avoid duplicates.",
    solution: `SELECT DISTINCT
  u.user_id,
  u.username,
  u.plan,
  u.last_login
FROM users u
INNER JOIN purchases p ON u.user_id = p.user_id
WHERE u.last_login >= NOW() - INTERVAL '30 days'
ORDER BY u.last_login DESC;`,
  },
  {
    orderIndex: 8,
    title: 'Overdue Library Books',
    difficulty: 'Easy',
    description: 'Find all books currently on loan that have not been returned.',
    question: 'List unreturned loans showing: loan_id, member name, book title, genre, loan_date. Order by loan_date ascending (oldest first).',
    expectedConcepts: ['multiple JOINs', 'WHERE', 'boolean filter', 'ORDER BY'],
    relevantTables: ['book_loans', 'members', 'books'],
    hintContext: 'Three-table join: book_loans is the center. Join to members and books. WHERE is_returned = FALSE.',
    solution: `SELECT
  bl.loan_id,
  m.name       AS member_name,
  b.title      AS book_title,
  b.genre,
  bl.loan_date
FROM book_loans bl
INNER JOIN members m ON bl.member_id = m.member_id
INNER JOIN books   b ON bl.book_id   = b.book_id
WHERE bl.is_returned = FALSE
ORDER BY bl.loan_date ASC;`,
  },
  {
    orderIndex: 9,
    title: 'Most Popular Genres',
    difficulty: 'Medium',
    description: 'Rank book genres by borrowing frequency.',
    question: "Show each genre's total_loans and unique_borrowers. Only include genres with 2 or more loans. Sort by total_loans descending.",
    expectedConcepts: ['JOIN', 'GROUP BY', 'HAVING', 'COUNT', 'COUNT DISTINCT'],
    relevantTables: ['books', 'book_loans'],
    hintContext: 'JOIN books with book_loans. GROUP BY genre. COUNT(*) for loans, COUNT(DISTINCT member_id) for unique borrowers. HAVING COUNT(*) >= 2.',
    solution: `SELECT
  b.genre,
  COUNT(bl.loan_id)            AS total_loans,
  COUNT(DISTINCT bl.member_id) AS unique_borrowers
FROM books b
INNER JOIN book_loans bl ON b.book_id = bl.book_id
GROUP BY b.genre
HAVING COUNT(bl.loan_id) >= 2
ORDER BY total_loans DESC;`,
  },
  {
    orderIndex: 10,
    title: 'Member Loan Summary',
    difficulty: 'Hard',
    description: 'Build a member report with conditional aggregation.',
    question: "Show every member's name, tier, total_loans, currently_borrowed, and returned counts. Include members with zero loans. Order by total_loans descending, then name.",
    expectedConcepts: ['LEFT JOIN', 'GROUP BY', 'CASE WHEN', 'SUM', 'conditional aggregation'],
    relevantTables: ['members', 'book_loans'],
    hintContext: 'LEFT JOIN so members with no loans appear. COUNT(bl.loan_id) ignores NULLs. Use SUM(CASE WHEN is_returned = FALSE THEN 1 ELSE 0 END) for unreturned.',
    solution: `SELECT
  m.name,
  m.tier,
  COUNT(bl.loan_id)                                        AS total_loans,
  SUM(CASE WHEN bl.is_returned = FALSE THEN 1 ELSE 0 END) AS currently_borrowed,
  SUM(CASE WHEN bl.is_returned = TRUE  THEN 1 ELSE 0 END) AS returned
FROM members m
LEFT JOIN book_loans bl ON m.member_id = bl.member_id
GROUP BY m.member_id, m.name, m.tier
ORDER BY total_loans DESC, m.name;`,
  },
];

// ============================================================
// RUN SETUP
// ============================================================
async function setup() {
  // Step 1: Neon DB
  console.log('\n📦 Setting up Neon DB sandbox tables...');
  const pgClient = await pool.connect();
  try {
    await pgClient.query(NEON_SQL);
    console.log('✅ Neon DB tables created and seeded!');
  } catch (err) {
    console.error('❌ Neon DB setup failed:', err.message);
    process.exit(1);
  } finally {
    pgClient.release();
    await pool.end();
  }

  // Step 2: MongoDB
  console.log('\n📦 Seeding MongoDB assignments...');
  await mongoose.connect(process.env.MONGO_URI);
  const Assignment = require('../models/Assignment');
  await Assignment.deleteMany({});
  await Assignment.insertMany(ASSIGNMENTS);
  console.log(`✅ ${ASSIGNMENTS.length} assignments seeded to MongoDB!`);
  console.log('\n🎉 Full database setup complete!\n');
  await mongoose.disconnect();
  process.exit(0);
}

setup().catch((err) => {
  console.error('Fatal setup error:', err);
  process.exit(1);
});
