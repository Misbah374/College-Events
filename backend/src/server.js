"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const errorHandler_js_1 = require("./middleware/errorHandler.js");
const healthRoutes_js_1 = require("./routes/healthRoutes.js");
const app = (0, express_1.default)();
const port = Number(process.env.PORT) || 5000;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use("/api", healthRoutes_js_1.healthRouter);
app.use(errorHandler_js_1.notFoundHandler);
app.use(errorHandler_js_1.errorHandler);
app.listen(port, () => {
    console.log(`Campus Event Portal API listening on port ${port}`);
});
//# sourceMappingURL=server.js.map