"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const requirement_controller_1 = require("../controllers/requirement.controller");
const router = (0, express_1.Router)();
router.post('/requirements', requirement_controller_1.RequirementController.create);
router.get('/requirements', requirement_controller_1.RequirementController.getAll);
exports.default = router;
