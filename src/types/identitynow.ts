export interface Identity {
  id: string;
  name: string;
  alias: string;
  email: string;
  displayName?: string;
  firstName?: string;
  lastName?: string;
  created?: string;
  modified?: string;
  phone?: string;
  synced?: string;
  inactive?: boolean;
  protected?: boolean;
  status?: string;
  employeeNumber?: string;
  manager?: {
    type?: string;
    id: string;
    name: string;
    displayName?: string;
  };
  isManager?: boolean;
  identityProfile?: {
    type?: string;
    id: string;
    name: string;
  };
  source?: {
    type?: string;
    id: string;
    name: string;
  };
  attributes?: Record<string, any>;
  processingState?: string;
  processingDetails?: any;
  accounts?: Account[];
  accountCount?: number;
  apps?: App[];
  appCount?: number;
  access?: AccessSummary[];
  accessCount?: number;
  accessProfiles?: {
    type?: string;
    id: string;
    name: string;
  }[];
  entitlements?: {
    type?: string;
    id: string;
    name: string;
  }[];
  roles?: {
    type?: string;
    id: string;
    name: string;
  }[];
  entitlementCount?: number;
  roleCount?: number;
}

export interface Account {
  id: string;
  name: string;
  accountId: string;
  description?: string;
  displayName?: string;
  nativeIdentity: string;
  sourceName: string;
  sourceId: string;
  manuallyCorrelated?: boolean;
  hasEntitlements?: boolean;
  identity?: {
    id: string;
    name: string;
    displayName?: string;
  };
  attributes?: Record<string, any>;
  authoritative?: boolean;
  systemAccount?: boolean;
  uncorrelated?: boolean;
  uuid?: string;
  disabled?: boolean;
  locked?: boolean;
  type?: string;
  created?: string;
  modified?: string;
  source?: {
    type?: string;
    id: string;
    name: string;
  };
}

export interface AccessProfile {
  id: string;
  name: string;
  description?: string;
  created?: string;
  modified?: string;
  enabled?: boolean;
  owner?: {
    type: string;
    id: string;
    name: string;
  };
  source?: {
    id: string;
    type: string;
    name: string;
  };
  entitlements?: {
    type?: string;
    id: string;
    name: string;
  }[];
  requestable?: boolean;
  accessRequestConfig?: {
    commentsRequired?: boolean;
    denialCommentsRequired?: boolean;
    approvalSchemes?: any[];
  };
  revocationRequestConfig?: {
    commentsRequired?: boolean;
    denialCommentsRequired?: boolean;
    approvalSchemes?: any[];
  };
  segments?: any[];
  provisioningCriteria?: any;
}

export interface Role {
  id: string;
  name: string;
  displayName?: string;
  description?: string;
  created?: string;
  modified?: string;
  enabled?: boolean;
  enabled2?: boolean;
  requestable?: boolean;
  revocable?: boolean;
  owner?: {
    type: string;
    id: string;
    name: string;
  };
  accessProfiles?: {
    type?: string;
    id: string;
    name: string;
  }[];
  entitlements?: Entitlement[];
  membership?: {
    type: string;
    criteria?: any;
    identities?: Identity[];
  };
  legacyMembershipInfo?: Record<string, any>;
  accessRequestConfig?: {
    commentsRequired?: boolean;
    denialCommentsRequired?: boolean;
    approvalSchemes?: any[];
  };
  revocationRequestConfig?: {
    approvalSchemes?: any[];
  };
  segments?: any[];
  dimensional?: boolean;
  dimensionRefs?: string;
}

export interface Entitlement {
  id: string;
  name: string;
  description?: string;
  attribute: string;
  value: string;
  sourceSchemaObjectType?: string;
  privileged?: boolean;
  cloudGoverned?: boolean;
  created?: string;
  modified?: string;
  synced?: string;
  displayName?: string;
  source?: {
    id: string;
    name: string;
    type: string;
  };
  attributes?: Record<string, any>;
  segments?: any[];
  directPermissions?: any[];
  requestable?: boolean;
}

export interface IdentityProfile {
  id: string;
  name: string;
  description?: string;
  created?: string;
  modified?: string;
  owner?: {
    type: string;
    id: string;
    name: string;
  };
  priority?: number;
  authoritativeSource?: {
    type: string;
    id: string;
    name: string;
  };
  identityRefreshRequired?: boolean;
  identityCount?: number;
  identityAttributeConfig?: {
    enabled?: boolean;
    attributeTransforms?: {
      identityAttribute: string;
      transformDefinition: {
        type: string;
        attributes?: Record<string, any>;
      };
    }[];
  };
  identityExceptionReportReference?: any;
  hasTimeBasedAttr?: boolean;
}

export interface AttributeTransform {
  identityAttribute: string;
  transform: {
    type: string;
    attributes?: Record<string, any>;
  };
  isRequired?: boolean;
}

export interface AuditEvent {
  id: string;
  name: string;
  type: string;
  created: string;
  actor?: {
    type: string;
    id: string;
    name: string;
  };
  target?: {
    type: string;
    id: string;
    name: string;
  };
  stack?: string;
  trackingNumber?: string;
  ipAddress?: string;
  details?: Record<string, any>;
  attributes?: Record<string, any>;
  objects?: any[];
  operation?: string;
  status?: string;
  technicalName?: string;
  synced?: string;
}

export interface App {
  id: string;
  name: string;
  displayName?: string;
  description?: string;
  type?: string;
  owner?: {
    type: string;
    id: string;
    name: string;
  };
}

export interface AccessSummary {
  access: {
    type: string;
    id: string;
    name: string;
  };
  entitlements?: Entitlement[];
}

export interface SearchResult<T> {
  data: T[];
  count: number;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
}

export interface Event {
  id: string;
  name: string;
  type: string;
  created: string;
  synced?: string;
  action?: string;
  type2?: string;
  actor?: {
    type: string;
    id: string;
    name: string;
  };
  target?: {
    type: string;
    id: string;
    name: string;
  };
  stack?: string;
  trackingNumber?: string;
  ipAddress?: string;
  details?: Record<string, any>;
  attributes?: Record<string, any>;
  objects?: any[];
  operation?: string;
  status?: string;
  technicalName?: string;
  helpdesk?: any;
  pod?: string;
  org?: string;
  sourceName?: string;
}

export interface AttributeMapping {
  identityAttribute: string;
  transformType: string;
  sourceAttribute: string;
  sourceName: string;
  description: string;
  required: boolean;
  multiValued: boolean;
}