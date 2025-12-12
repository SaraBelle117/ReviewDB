# Backend

This folder contains the server-side code for ReviewDB. It provides API endpoints for the frontend, handles image uploads, and connects to a MySQL database.

This README documents the database setup and reset workflow used during development.

---

## Database (MySQL)

### Database name

The backend expects a database named:

reviewdb

The database must exist before running any SQL scripts.

---

### Resetting the database (local development)

WARNING:  
Running `schema.sql` will DROP ALL TABLES and delete all data.  
This is intended for local development only.

From the `backend/` directory, run:

```bash
mysql -u <mysql_user> -p
```

(enter your MySQL password)

```
USE reviewdb;
SOURCE schema.sql;
SOURCE seed.sql;
exit;
```