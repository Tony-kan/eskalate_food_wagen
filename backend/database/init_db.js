import { poolClient } from "./connect_db.js";

export default async function init() {
  const sql = `
    CREATE TABLE IF NOT EXISTS foods (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        image_url TEXT,
        rating NUMERIC(2, 1) NOT NULL,
        restaurant_name TEXT NOT NULL,
        restaurant_logo_url TEXT,
        restaurant_status TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
  );`;

  const client = await poolClient.connect();
  try {
    await client.query(sql);
    console.log("Foods DB initialized");
  } finally {
    client.release();
  }
}
