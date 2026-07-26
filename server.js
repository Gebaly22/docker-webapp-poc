const express = require("express");
const { Client } = require("pg");

const app = express();
const PORT = 3000;

const client = new Client({
    host: process.env.DB_HOST || "postgres",
    port: Number(process.env.DB_PORT || 5432),
    user: process.env.DB_USER || "admin",
    password: process.env.DB_PASSWORD || "password",
    database: process.env.DB_NAME || "employeesdb",
});

async function connectWithRetry() {
    for (let attempt = 1; attempt <= 10; attempt++) {
        try {
            await client.connect();
            console.log("Connected to PostgreSQL");
            return;
        } catch (err) {
            console.error(`Database connection attempt ${attempt}/10 failed:`, err.message);
            if (attempt === 10) {
                throw err;
            }
            await new Promise(resolve => setTimeout(resolve, 3000));
        }
    }
}

connectWithRetry().catch(err => {
    console.error("Database connection error after retries:", err);
    process.exit(1);
});

app.get("/", async (req, res) => {
    try {
        const result = await client.query("SELECT * FROM Employees");

        let html = "<h1>Employees</h1><ul>";

        result.rows.forEach(employee => {
            html += `<li>${employee.name}</li>`;
        });

        html += "</ul>";

        res.send(html);

    } catch (err) {
        console.error(err);
        res.status(500).send("Database Error");
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});