export type CoreRole = 'admin' | 'learner' | 'instructor' | 'curator';

export type ExtendedRole =
  | 'hr_manager'
  | 'content_author'
  | 'community_moderator'
  | 'assessor'
  | 'support_operator'
  | 'billing_admin'
  | 'security_officer';

export type PlatformRole = CoreRole | ExtendedRole;
