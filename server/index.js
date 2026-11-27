import express from 'express';
import cors from 'cors';
import { productModel, usernameModel, myDB, paymentModel } from './SchemaModel.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

const myApp = express();
const PORT = 3003;

myApp.use(express.json());
myApp.use(cors());

// Fetch all products
myApp.get("/", async (req, res) => {
    try {
        const products = await productModel.find();
        res.json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});

myApp.get("/products", async (req, res) => {
    try {
        const products = await productModel.find();
        res.json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});

// Fetch a single product by pcode
myApp.get("/products/:pcode", async (req, res) => {
    try {
        const { pcode } = req.params;
        const product = await productModel.findOne({ pcode: Number(pcode) });

        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: "Product not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});

// Add a new product
myApp.post("/products/add", async (req, res) => {
    try {
        const { pcode, category, pname, price, imgUrl } = req.body;

        if (!pcode || !category || !pname || !imgUrl) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        const newProduct = await productModel.create({
            pcode: Number(pcode),
            category,
            pname,
            price: price || 400,
            imgUrl
        });

        console.log(`New product added: ${newProduct}`);
        res.status(201).json(newProduct);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});

// Delete a product by pcode
myApp.delete("/product/:pcode", async (req, res) => {
    try {
        const { pcode } = req.params;
        const deletedProduct = await productModel.findOneAndDelete({ pcode: Number(pcode) });

        if (deletedProduct) {
            console.log(`Product deleted: ${deletedProduct}`);
            res.status(200).json({ message: "Product deleted successfully", deletedProduct });
        } else {
            res.status(404).json({ message: "Product not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});

// Delete products by category
myApp.delete("/products/category/:category", async (req, res) => {
    try {
        const { category } = req.params;
        const deletedProducts = await productModel.deleteMany({ category });

        if (deletedProducts.deletedCount > 0) {
            console.log(`Deleted ${deletedProducts.deletedCount} product(s) in category: ${category}`);
            res.status(200).json({
                message: `${deletedProducts.deletedCount} product(s) deleted successfully`,
                deletedCount: deletedProducts.deletedCount,
            });
        } else {
            res.status(404).json({ message: "No products found in the specified category" });
        }
    } catch (error) {
        console.error("Error deleting products by category:", error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});

// Update a product by pcode
myApp.put("/product/update/:pcode", async (req, res) => {
    try {
        const { pcode } = req.params;
        const updateData = req.body;

        if (!updateData || Object.keys(updateData).length === 0) {
            return res.status(400).json({ message: "No data provided to update" });
        }

        const updatedProduct = await productModel.findOneAndUpdate(
            { pcode: Number(pcode) },
            updateData,
            { new: true }
        );

        if (updatedProduct) {
            console.log(`Product updated: ${JSON.stringify(updatedProduct)}`);
            res.status(200).json({ message: "Product updated successfully", updatedProduct });
        } else {
            res.status(404).json({ message: "Product not found" });
        }
    } catch (error) {
        console.error("Error updating product:", error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});

// User registration
myApp.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        const existingUser = await usernameModel.findOne({ username });
        if (existingUser) {
            return res.status(409).json({ error: "User already exists with this username" });
        }

        const newUser = new usernameModel({ username, email, password });
        await newUser.save();

        res.status(201).json({ message: 'User registered successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error registering user' });
    }
});

// User login
myApp.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        console.log('Login request received:', { username });

        if (!username || !password) {
            return res.status(400).json({ error: 'Username and password are required' });
        }

        const user = await usernameModel.findOne({ username });
        if (!user) {
            console.log('User not found:', username);
            return res.status(404).json({ error: 'Username not found' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log('Password mismatch for user:', username);
            return res.status(400).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: user._id, username: user.username },
            process.env.JWT_SECRET || 'default_secret',
            { expiresIn: '1h' }
        );

        console.log('Login successful for user:', username);
        res.json({
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            },
        });
    } catch (err) {
        console.error('Error during login:', err);
        res.status(500).json({ error: 'Login failed' });
    }
});

// Get all users
myApp.get("/users", async (req, res) => {
    try {
        const users = await usernameModel.find();
        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});

// Get a specific user
myApp.get("/users/:username", async (req, res) => {
    try {
        const { username } = req.params;
        const user = await usernameModel.findOne({ username });

        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ message: "User not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});

myApp.post("/users/payment", async (req, res) => {
    try {
        const { username, FullName, CardNumber, ExpirationDate, CVV, PhoneNumber } = req.body;

        // Validate input
        if (!username || !FullName || !CardNumber || !ExpirationDate || !CVV || !PhoneNumber) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        // Check if payment already exists for the user
        const existingPayment = await paymentModel.findOne({ where: { username } });

        if (existingPayment) {
            // Update the existing payment record
            existingPayment.FullName = FullName;
            existingPayment.CardNumber = CardNumber;
            existingPayment.ExpirationDate = ExpirationDate;
            existingPayment.CVV = CVV;
            existingPayment.PhoneNumber = PhoneNumber;

            await existingPayment.save();

            console.log(`Payment updated for user: ${username}`);
            return res.status(200).json({ message: "Payment updated successfully", payment: existingPayment });
        } else {
            // Create a new payment record
            const newPayment = await paymentModel.create({
                username,
                FullName,
                CardNumber,
                ExpirationDate,
                CVV,
                PhoneNumber
            });

            console.log(`New payment added: ${newPayment}`);
            return res.status(201).json({ message: "Payment added successfully", payment: newPayment });
        }
    } catch (error) {
        console.error("Error handling payment:", error);
        res.status(500).json({ message: "Server error, please try again later" });
    }
});



myApp.post('/users/Forgot-password', async (req, res) => {
    try {
        const { username, email } = req.body;
        console.log('Forgot password request received:', { username, email });

        // Validate input
        if (!username || !email) {
            return res.status(400).json({ error: 'Username and email are required' });
        }

        // Find user in database
        const user = await usernameModel.findOne({ username });
        if (!user) {
            console.log('User not found:', username);
            return res.status(404).json({ error: 'Username not found' });
        }

        // Validate email
        if (user.email !== email) {
            console.log('Email does not match for user:', username);
            return res.status(400).json({ error: 'Email does not match' });
        }

        // Generate a reset token
        const resetToken = jwt.sign(
            { id: user._id, username: user.username },
            process.env.JWT_SECRET || 'defaultsecret',
            { expiresIn: '1h' }
        );

        console.log('Reset token generated for user:', username);

        // Respond with success
        res.json({
            message: 'Reset token generated successfully.',
            token: resetToken,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            },
        });

    } catch (err) {
        console.error('Error during password reset request:', err);
        res.status(500).json({ error: 'Request failed. Please try again later.' });
    }
});

myApp.put("/users/change-password", async (req, res) => {
    try {
        const { username, newPassword } = req.body;

        if (!username || !newPassword) {
            return res.status(400).json({ message: "Username and new password are required." });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        const updatedUser = await usernameModel.findOneAndUpdate(
            { username },
            { password: hashedPassword },
            { new: true }
        );

        if (updatedUser) {
            res.status(200).json({ message: "Password updated successfully" });
        } else {
            res.status(404).json({ message: "Username not found" });
        }
    } catch (error) {
        console.error("Error updating password:", error);
        res.status(500).json({ message: "Server error. Please try again later." });
    }
});




// Start the server
myApp.listen(PORT, () => {
    console.log('You Are Connected');
    console.log(`You Server running on http://localhost:${PORT}`);
    console.log(`You are connected to ${myDB} database`);
})
