import { sql } from "./db";

async function testConnection() {
    if (!sql) {
        console.log("DATABASE_URL not configured — skipping DB connection test.");
        return;
    }
    console.log("Testing Neon DB connection...");
    try {
        const result = await sql`SELECT NOW()`;
        console.log("✅ Success! Time from DB:", result[0].now);
    } catch (error) {
        console.error("❌ Connection failed:", error);
    }
}

testConnection();
