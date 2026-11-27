import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

dotenv.config();

const myDB = '1phoneDB';

// Connect to MongoDB
mongoose.connect(`mongodb+srv://admin:admin123@cluster0./\//\.mongodb.net/${myDB}`)
    .then(() => {
        console.log('MongoDB connection successful');
    })
    .catch((err) => {
        console.error('MongoDB connection error:', err);
    });

// Define Schema for products
const productSchema = mongoose.Schema(
    {
        pcode: { type: Number, required: true },
        category: { type: String, required: true },
        pname: { type: String, required: true },
        price: { type: Number, required: true, default: 400 },
        imgUrl: { type: String, required: true },
    },
    { versionKey: false }
);

// Define Schema for users
const userSchema = mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
});

// Hash the password before saving
userSchema.pre('save', async function (next) {
    if (this.isModified('password')) {
        console.log('Hashing password for user:', this.username);
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();
});

// Define Schema for payments
const paymentSchema = mongoose.Schema(
    {
        username: { type: String, required: true },
        FullName: { type: String, required: true },
        CardNumber: { type: Number, required: true },
        ExpirationDate: { type: String, required: true },
        CVV: { type: Number, required: true },
        PhoneNumber: { type: Number, required: true }
    },
    { versionKey: false }
);

// Define Models
const productModel = mongoose.model('productcollections', productSchema);
const usernameModel = mongoose.model('usercollections', userSchema);
const paymentModel = mongoose.model('paymentcollections', paymentSchema);

export { paymentModel, productModel, usernameModel, myDB };