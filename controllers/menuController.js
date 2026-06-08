const pool = require("../db");

const getMenu = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM MenuItems ORDER BY item_id"
        );

        res.json(result.rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error loading menu"
        });
    }
};

const createMenuItem = async (req, res) => {
    try {

        const {
            item_name,
            description,
            price,
            category
        } = req.body;

        const result = await pool.query(
            `INSERT INTO MenuItems
            (item_name,description,price,category)
            VALUES ($1,$2,$3,$4)
            RETURNING *`,
            [
                item_name,
                description,
                price,
                category
            ]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error adding menu item"
        });
    }
};

const updateMenuItem = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            item_name,
            description,
            price,
            category,
            is_available
        } = req.body;

        const result = await pool.query(
            `
            UPDATE MenuItems
            SET
                item_name = $1,
                description = $2,
                price = $3,
                category = $4,
                is_available = $5
            WHERE item_id = $6
            RETURNING *
            `,
            [
                item_name,
                description,
                price,
                category,
                is_available,
                id
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Menu item not found"
            });
        }

        res.status(200).json({
            message: "Menu item updated successfully",
            menuItem: result.rows[0]
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Error updating menu item"
        });
    }
};const deleteMenuItem = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `DELETE FROM MenuItems
             WHERE item_id = $1
             RETURNING *`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Menu item not found"
            });
        }

        res.status(200).json({
            message: "Menu item deleted successfully",
            menuItem: result.rows[0]
        });

    } catch (error) {
        console.error("FULL ERROR:", error);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
};
module.exports = {
    getMenu,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem
};
