import { poolClient } from "./connect_db.js";

export default async function init() {
  const sql = ``;

  const client = await poolClient.connect();
  try {
    await client.query(sql);
    console.log("Auth DB initialized");
  } finally {
    client.release();
  }
}
