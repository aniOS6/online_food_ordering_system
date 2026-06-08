const pool = require("../db");

// GET ORDERS
const getOrders = async (req, res) => {
    try {
        const result = await pool.query(
            `
            SELECT
                o.order_id,
                u.username,
                o.order_date,
                o.total_amount,
                o.status
            FROM Orders o
            JOIN Users u
            ON o.user_id = u.user_id
            ORDER BY o.order_id
            `
        );

        res.json(result.rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error fetching orders"
        });
    }
};

// CREATE ORDER
const createOrder = async (req, res) => {
    try {
        const {
            user_id,
            total_amount,
            status
        } = req.body;

        const result = await pool.query(
            `
            INSERT INTO Orders
            (user_id,total_amount,status)
            VALUES ($1,$2,$3)
            RETURNING *
            `,
            [
                user_id,
                total_amount,
                status
            ]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error creating order"
        });
    }
};

const updateOrder = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            user_id,
            total_amount,
            status
        } = req.body;

        const result = await pool.query(
            `
            UPDATE Orders
            SET
                user_id = $1,
                total_amount = $2,
                status = $3
            WHERE order_id = $4
            RETURNING *
            `,
            [
                user_id,
                total_amount,
                status,
                id
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.status(200).json({
            message: "Order updated successfully",
            order: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error updating order"
        });
    }
};
const deleteOrder = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `
            DELETE FROM Orders
            WHERE order_id = $1
            RETURNING *
            `,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.status(200).json({
            message: "Order deleted successfully",
            order: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error deleting order"
        });
    }
};
// EXPORTS
module.exports = {
    getOrders,
    createOrder,
    updateOrder,
    deleteOrder
};