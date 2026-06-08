const pool = require("../db");

// Get all users
const getUsers = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM Users ORDER BY user_id"
        );

        res.status(200).json(result.rows);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error fetching users"
        });
    }
};

// Get user by ID
const getUserById = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "SELECT * FROM Users WHERE user_id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json(result.rows[0]);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error fetching user"
        });
    }
};

// Create User
const createUser = async (req, res) => {
    try {
        const {
            username,
            email,
            password_hash,
            role
        } = req.body;

        const result = await pool.query(
            `
            INSERT INTO Users
            (username, email, password_hash, role)
            VALUES ($1, $2, $3, $4)
            RETURNING *
            `,
            [
                username,
                email,
                password_hash,
                role || "user"
            ]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error creating user"
        });
    }
};

// Update User
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            username,
            email,
            password_hash,
            role
        } = req.body;

        const result = await pool.query(
            `
            UPDATE Users
            SET
                username = $1,
                email = $2,
                password_hash = $3,
                role = $4
            WHERE user_id = $5
            RETURNING *
            `,
            [
                username,
                email,
                password_hash,
                role,
                id
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User updated successfully",
            user: result.rows[0]
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error updating user"
        });
    }
};

// Delete User
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "DELETE FROM Users WHERE user_id = $1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error deleting user"
        });
    }
};

module.exports = {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};