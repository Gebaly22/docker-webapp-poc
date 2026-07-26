const express = require("express");
const { Client } = require("pg");

const app = express();
const PORT = 3000;

const client = new Client({
    host: "postgres-db",
    port: 5432,
    user: "admin",
    password: "password",
    database: "employeesdb",
});

client.connect()
    .then(() => console.log("Connected to PostgreSQL"))
    .catch(err => console.error("Database connection error:", err));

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