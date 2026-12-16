
import pool from "./db.js";

async function getLowStockProducts() {
    try {
        const stockLimit = 20;

        const result = await pool.query(
            "SELECT * FROM products WHERE stock < $1",
            [stockLimit]
        );

        console.log("Products with stock below 20:");

        console.table(result.rows);

    } catch (error) {
        console.error(error.message);

    } finally {
        await pool.end();
    }
}

getLowStockProducts();
