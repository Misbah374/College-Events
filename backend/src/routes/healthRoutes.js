"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.healthRouter = void 0;
const express_1 = require("express");
const healthController_js_1 = require("../controllers/healthController.js");
const healthRouter = (0, express_1.Router)();
exports.healthRouter = healthRouter;
healthRouter.get("/health", healthController_js_1.getHealth);
//# sourceMappingURL=healthRoutes.js.map