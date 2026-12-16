
import pool from "./db.js";

async function getElectronics() {
    try {
        const category = "Electronics";

        const result = await pool.query(
            "SELECT * FROM products WHERE category = $1",
            [category]
        );

        console.log("Electronics products:");

        console.table(result.rows);

    } catch (error) {
        console.error(error.message);

    } finally {
        await pool.end();
    }
}

getElectronics();
