import postgres from 'postgres';

async function createDb() {
  const sql = postgres('postgresql://postgres:***dB2026***@34.38.207.47:5432/postgres');
  try {
    const result = await sql`SELECT 1 FROM pg_database WHERE datname = 'sporda-bugun'`;
    if (result.length === 0) {
      await sql`CREATE DATABASE "sporda-bugun"`;
      console.log('Database "sporda-bugun" created successfully.');
    } else {
      console.log('Database "sporda-bugun" already exists.');
    }
  } catch (error) {
    console.error('Error creating database:', error);
  } finally {
    await sql.end();
  }
}

createDb();
