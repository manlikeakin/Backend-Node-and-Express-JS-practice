
import pool from "./db.js";

async function getExpensiveProducts() {
    try {
        const minimumPrice = 100000;

        const result = await pool.query(
            "SELECT * FROM products WHERE price > $1",
            [minimumPrice]
        );

        console.log("Products above ₦100,000:");

        console.table(result.rows);

    } catch (error) {
        console.error(error.message);

    } finally {
        await pool.end();
    }
}

getExpensiveProducts();
