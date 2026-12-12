const { z } = require('zod');

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
}).strict();

const ProfileUpdateSchema = z.object({
  branch: z.string().min(1).max(100),
  cgpa: z.number().min(0).max(10),
  activeBacklogs: z.number().int().min(0),
  gradYear: z.number().int().min(2000).max(2100),
}).strict();

module.exports = { LoginSchema, ProfileUpdateSchema };

const DriveListQuerySchema = z.object({
  companyId: z.string().cuid({ message: 'companyId must be a valid id' }).optional(),
  status: z.enum(['OPEN', 'CLOSED']).optional(),
}).strict();

module.exports.DriveListQuerySchema = DriveListQuerySchema;
