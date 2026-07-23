import { prisma } from "@/lib/prisma";

export async function recordAuditLog(input: {
  userId: string;
  entityType: string;
  entityId?: string;
  action: "CREATE" | "UPDATE" | "DELETE" | "SYNC" | "EXPORT" | "ALERT_GENERATED";
  before?: unknown;
  after?: unknown;
}) {
  try {
    await prisma.auditLog.create({
      data: {
        userId: input.userId,
        entityType: input.entityType,
        entityId: input.entityId,
        action: input.action,
        before: input.before,
        after: input.after
      }
    });
  } catch {
    return null;
  }

  return true;
}