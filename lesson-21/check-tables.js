
import pool from "./db.js";

async function checkTables() {
    try {
        const result = await pool.query(`
            SELECT table_schema, table_name
            FROM information_schema.tables
            WHERE table_type = 'BASE TABLE'
              AND table_schema NOT IN (
                  'pg_catalog',
                  'information_schema'
              )
            ORDER BY table_schema, table_name;
        `);

        console.log("Tables in your connected database:");

        console.table(result.rows);

    } catch (error) {
        console.error(error.message);

    } finally {
        await pool.end();
    }
}

checkTables();
