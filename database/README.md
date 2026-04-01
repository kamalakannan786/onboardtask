# Database Setup — PostgreSQL

## Prerequisites

- **PostgreSQL 14+** installed and running on your local machine.

## 1. Install PostgreSQL

### macOS (Homebrew)
```bash
brew install postgresql
# Start the service
brew services start postgresql
```

### Ubuntu / Debian
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

## 2. Create the Database and Apply Schema

To set up the database, use the `psql` commandline interface.

1. Create the `tannmann` database:
```bash
psql postgres -c "CREATE DATABASE tannmann;"
```

2. Securely run the schema script:
*(Make sure your terminal is currently inside the root folder of the project)*
```bash
psql tannmann < database/schema.sql
```

This creates the `users` and `campaigns` tables and inserts the morning goal.

## 3. Verify Local Tables

You can dive into the shell and investigate the tables with:

```bash
psql tannmann -c "\dt"
```

Expected output:
```text
           List of relations
 Schema |   Name    | Type  |     Owner      
--------+-----------+-------+----------------
 public | campaigns | table | <your_user>
 public | users     | table | <your_user>
(2 rows)
```

## 4. Connect with Backend

Set the `DATABASE_URL` environment variable locally if you aren't relying on the Python default configurations inside `/backend/app/core/config.py`:

```env
DATABASE_URL=postgresql+psycopg2://localhost/tannmann
```

The FastAPI backend automatically negotiates these permissions securely using `psycopg2-binary`.
