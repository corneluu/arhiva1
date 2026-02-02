import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuditService {
    constructor(private prisma: PrismaService) { }

    async logAction(
        actorId: string,
        action: string,
        details: object = {},
        ipAddress: string = '0.0.0.0',
        targetId?: string,
    ) {
        try {
            await this.prisma.auditLog.create({
                data: {
                    actorId,
                    action,
                    details,
                    ipAddress,
                    targetId,
                },
            });
        } catch (error) {
            // Fallback logging if DB fails - CRITICAL for audit trail
            console.error('FAILED TO WRITE AUDIT LOG:', {
                actorId,
                action,
                details,
                ipAddress,
                error,
            });
        }
    }
}
