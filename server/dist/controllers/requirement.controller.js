"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequirementController = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const CreateRequirement_dto_1 = require("../dtos/CreateRequirement.dto");
const Requirement_1 = __importDefault(require("../models/Requirement"));
const logger_1 = __importDefault(require("../config/logger"));
class RequirementController {
    static create(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const dto = (0, class_transformer_1.plainToInstance)(CreateRequirement_dto_1.CreateRequirementDto, req.body);
                const errors = yield (0, class_validator_1.validate)(dto);
                if (errors.length > 0) {
                    res.status(400).json({ errors });
                    return;
                }
                const requirement = new Requirement_1.default(Object.assign(Object.assign({}, dto), { eventDate: new Date(dto.eventDate) // Ensure date object
                 }));
                yield requirement.save();
                logger_1.default.info(`New requirement created: ${requirement._id}`);
                res.status(201).json(requirement);
            }
            catch (error) {
                logger_1.default.error('Error in create requirement', error);
                res.status(500).json({ message: 'Internal Server Error' });
            }
        });
    }
    static getAll(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const requirements = yield Requirement_1.default.find().sort({ createdAt: -1 });
                res.status(200).json(requirements);
            }
            catch (error) {
                logger_1.default.error('Error in get requirements', error);
                res.status(500).json({ message: 'Internal Server Error' });
            }
        });
    }
}
exports.RequirementController = RequirementController;
