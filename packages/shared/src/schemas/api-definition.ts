import { z } from "zod";

export const apiDefinitionSchema = z.object({
  name: z.string().min(1),
  method: z.enum(["GET", "POST", "PUT", "PATCH", "DELETE"]),
  path: z.string().startsWith("/"),
  statusCode: z.number().int().min(100).max(599),
  responseBody: z.unknown(),
});

export type ApiDefinition = z.infer<typeof apiDefinitionSchema>;
