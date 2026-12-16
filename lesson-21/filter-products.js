
import pool from "./db.js";

async function filterProducts() {
    try {
        const maximumPrice = 100000;

        const result = await pool.query(
            "SELECT * FROM products WHERE price < $1",
            [maximumPrice]
        );

        console.log("Products below ₦100,000:");

        console.table(result.rows);

    } catch (error) {
        console.error("Error filtering products:");
        console.error(error.message);

    } finally {
        await pool.end();
    }
}

filterProducts();
