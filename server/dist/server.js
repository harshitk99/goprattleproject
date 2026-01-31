"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const logger_1 = __importDefault(require("./config/logger"));
const connection_1 = require("./database/connection");
const api_1 = __importDefault(require("./routes/api"));
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
// Middleware
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Database
(0, connection_1.connectDB)();
// Routes
app.use('/api', api_1.default);
// Root route
app.get('/', (req, res) => {
    res.send('API is running...');
});
app.listen(PORT, () => {
    logger_1.default.info(`Server running on port ${PORT}`);
});
