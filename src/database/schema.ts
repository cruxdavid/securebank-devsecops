export const schema = `
  CREATE TABLE customers (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE
  ) STRICT;
  CREATE TABLE accounts (
    id INTEGER PRIMARY KEY,
    customerId INTEGER NOT NULL REFERENCES customers(id),
    accountType TEXT NOT NULL,
    balanceCents INTEGER NOT NULL,
    currency TEXT NOT NULL
  ) STRICT;
  CREATE TABLE transactions (
    id INTEGER PRIMARY KEY,
    accountId INTEGER NOT NULL REFERENCES accounts(id),
    amountCents INTEGER NOT NULL,
    description TEXT NOT NULL,
    createdAt TEXT NOT NULL
  ) STRICT;
`;
