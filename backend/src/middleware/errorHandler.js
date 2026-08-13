"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = exports.notFoundHandler = void 0;
const notFoundHandler = (req, res, _next) => {
    if (req.path.startsWith("/api")) {
        res.status(404).json({
            success: false,
            message: "Route not found",
        });
        return;
    }
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
};
exports.notFoundHandler = notFoundHandler;
const errorHandler = (error, _req, res, _next) => {
    console.error("Unhandled server error:", error);
    res.status(500).json({
        success: false,
        message: "Internal server error",
    });
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=errorHandler.js.map