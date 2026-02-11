import type { PlatformRole } from '@/lib/types/rbac';

const rolePermissions: Record<PlatformRole, string[]> = {
  admin: ['*'],
  learner: ['course:view', 'assignment:submit'],
  instructor: ['course:edit', 'assignment:grade'],
  curator: ['cohort:view', 'chat:moderate'],
  hr_manager: ['org:manage_users', 'report:view'],
  content_author: ['content:create', 'content:version'],
  community_moderator: ['chat:moderate', 'complaint:review'],
  assessor: ['capstone:grade'],
  support_operator: ['ticket:manage'],
  billing_admin: ['billing:manage'],
  security_officer: ['audit:view', 'security:investigate']
};

export function getPermissions(role: PlatformRole) {
  return rolePermissions[role];
}
