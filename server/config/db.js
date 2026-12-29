const mongoose = require("mongoose");

let connectionPromise;

const connectDB = async () => {
    if (!process.env.MONGO_URL) {
        throw new Error("MONGO_URL environment variable is not configured");
    }

    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    if (!connectionPromise) {
        connectionPromise = mongoose.connect(process.env.MONGO_URL)
            .then(() => {
                console.log("MongoDB connected successfully");
                return mongoose.connection;
            })
            .catch((error) => {
                connectionPromise = undefined;
                throw error;
            });
    }

    return connectionPromise;
};

module.exports = connectDB;
