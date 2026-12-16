
import pool from "./db.js";

async function getProducts() {
    try {
        const result = await pool.query(
            "SELECT * FROM products"
        );

        console.log("Products retrieved successfully!");

        console.log(result.rows);

    } catch (error) {
        console.error("Error retrieving products:");
        console.error(error.message);

    } finally {
        await pool.end();
    }
}

getProducts();
