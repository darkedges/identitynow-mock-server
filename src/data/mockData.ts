import { AccessProfile, AttributeMapping, Entitlement, Event, Identity, IdentityProfile, Role } from '../types/identitynow';

export const mockIdentities: Identity[] = [
  {
    id: '2c9180867624cbd7017642d8c8c81f67',
    name: 'nicholas.irving',
    alias: 'nicholas.irving',
    displayName: 'Nicholas Irving',
    firstName: 'Nicholas',
    lastName: 'Irving',
    email: 'nicholas.irving@example.com',
    created: '2023-01-15T10:00:00Z',
    modified: '2024-01-15T10:00:00Z',
    phone: '+1-555-0101',
    synced: '2024-01-15T10:00:00Z',
    inactive: false,
    protected: false,
    status: 'ACTIVE',
    employeeNumber: 'EMP001',
    manager: {
      type: 'IDENTITY',
      id: '2c9180867624cbd7017642d8c8c81f68',
      name: 'manager.user'
    },
    isManager: false,
    identityProfile: {
      type: 'IDENTITY_PROFILE',
      id: '2c9180867624cbd7017642d8c8c81f70',
      name: 'Standard Employee Profile'
    },
    source: {
      type: 'SOURCE',
      id: '2c9180867624cbd7017642d8c8c81f71',
      name: 'Active Directory'
    },
    attributes: {
      department: 'Engineering',
      location: 'New York',
      costCenter: '1001'
    },
    processingState: 'OK',
    processingDetails: null,
    accounts: [
      {
        id: '2c9180867624cbd7017642d8c8c81f72',
        accountId: 'nicholas.irving',
        name: 'nicholas.irving',
        displayName: 'nicholas.irving@ad.example.com',
        nativeIdentity: 'nicholas.irving',
        sourceName: 'Active Directory',
        sourceId: '2c9180867624cbd7017642d8c8c81f71',
        type: 'ACCOUNT',
        source: {
          type: 'SOURCE',
          id: '2c9180867624cbd7017642d8c8c81f71',
          name: 'Active Directory'
        }
      }
    ],
    apps: [
      {
        type: 'APP',
        id: '2c9180867624cbd7017642d8c8c81f73',
        name: 'Active Directory'
      }
    ],
    accessProfiles: [
      {
        type: 'ACCESS_PROFILE',
        id: '2c9180867624cbd7017642d8c8c81f74',
        name: 'Standard Employee Access'
      }
    ],
    entitlements: [
      {
        type: 'ENTITLEMENT',
        id: '2c9180867624cbd7017642d8c8c81f75',
        name: 'Domain Users'
      }
    ],
    roles: [
      {
        type: 'ROLE',
        id: '2c9180867624cbd7017642d8c8c81f76',
        name: 'Employee Role'
      }
    ]
  },
  {
    id: '2c9180867624cbd7017642d8c8c81f68',
    name: 'Peter.Smith',
    alias: 'Peter.Smith',
    displayName: 'Peter Smith',
    firstName: 'Peter',
    lastName: 'Smith',
    email: 'Peter.Smith@example.com',
    created: '2023-02-20T09:00:00Z',
    modified: '2024-01-20T09:00:00Z',
    phone: '+1-555-0102',
    synced: '2024-01-20T09:00:00Z',
    inactive: false,
    protected: false,
    status: 'ACTIVE',
    employeeNumber: 'EMP002',
    manager: {
      type: 'IDENTITY',
      id: '2c9180867624cbd7017642d8c8c81f69',
      name: 'senior.manager'
    },
    isManager: true,
    identityProfile: {
      type: 'IDENTITY_PROFILE',
      id: '2c9180867624cbd7017642d8c8c81f70',
      name: 'Standard Employee Profile'
    },
    source: {
      type: 'SOURCE',
      id: '2c9180867624cbd7017642d8c8c81f71',
      name: 'Active Directory'
    },
    attributes: {
      department: 'Engineering',
      location: 'San Francisco',
      costCenter: '1001'
    },
    processingState: 'OK',
    processingDetails: null,
    accounts: [
      {
        id: '2c9180867624cbd7017642d8c8c81f77',
        accountId: 'Peter.Smith',
        name: 'Peter.Smith',
        displayName: 'Peter.Smith@ad.example.com',
        nativeIdentity: 'Peter.Smith',
        sourceName: 'Active Directory',
        sourceId: '2c9180867624cbd7017642d8c8c81f71',
        type: 'ACCOUNT',
        source: {
          type: 'SOURCE',
          id: '2c9180867624cbd7017642d8c8c81f71',
          name: 'Active Directory'
        }
      }
    ],
    apps: [
      {
        type: 'APP',
        id: '2c9180867624cbd7017642d8c8c81f73',
        name: 'Active Directory'
      }
    ],
    accessProfiles: [
      {
        type: 'ACCESS_PROFILE',
        id: '2c9180867624cbd7017642d8c8c81f74',
        name: 'Standard Employee Access'
      },
      {
        type: 'ACCESS_PROFILE',
        id: '2c9180867624cbd7017642d8c8c81f78',
        name: 'Manager Access'
      }
    ],
    entitlements: [
      {
        type: 'ENTITLEMENT',
        id: '2c9180867624cbd7017642d8c8c81f75',
        name: 'Domain Users'
      },
      {
        type: 'ENTITLEMENT',
        id: '2c9180867624cbd7017642d8c8c81f79',
        name: 'Manager Group'
      }
    ],
    roles: [
      {
        type: 'ROLE',
        id: '2c9180867624cbd7017642d8c8c81f76',
        name: 'Employee Role'
      },
      {
        type: 'ROLE',
        id: '2c9180867624cbd7017642d8c8c81f80',
        name: 'Engineering Manager'
      }
    ]
  }
];

// Mock Access Profiles
export const mockAccessProfiles: AccessProfile[] = [
  {
    id: '2c9180867624cbd7017642d8c8c81f74',
    name: 'Standard Employee Access',
    description: 'Basic access for all employees',
    created: '2023-01-01T00:00:00Z',
    modified: '2024-01-01T00:00:00Z',
    enabled: true,
    owner: {
      type: 'IDENTITY',
      id: '2c9180867624cbd7017642d8c8c81f69',
      name: 'admin.user'
    },
    source: {
      type: 'SOURCE',
      id: '2c9180867624cbd7017642d8c8c81f71',
      name: 'Active Directory'
    },
    entitlements: [
      {
        type: 'ENTITLEMENT',
        id: '2c9180867624cbd7017642d8c8c81f75',
        name: 'Domain Users'
      }
    ],
    requestable: true,
    accessRequestConfig: {
      commentsRequired: false,
      denialCommentsRequired: false,
      approvalSchemes: []
    },
    revocationRequestConfig: {
      commentsRequired: false,
      denialCommentsRequired: false,
      approvalSchemes: []
    },
    segments: [],
    provisioningCriteria: null
  },
  {
    id: '2c9180867624cbd7017642d8c8c81f78',
    name: 'Manager Access',
    description: 'Additional access for managers',
    created: '2023-01-01T00:00:00Z',
    modified: '2024-01-01T00:00:00Z',
    enabled: true,
    owner: {
      type: 'IDENTITY',
      id: '2c9180867624cbd7017642d8c8c81f69',
      name: 'admin.user'
    },
    source: {
      type: 'SOURCE',
      id: '2c9180867624cbd7017642d8c8c81f71',
      name: 'Active Directory'
    },
    entitlements: [
      {
        type: 'ENTITLEMENT',
        id: '2c9180867624cbd7017642d8c8c81f79',
        name: 'Manager Group'
      }
    ],
    requestable: true,
    accessRequestConfig: {
      commentsRequired: true,
      denialCommentsRequired: true,
      approvalSchemes: [
        {
          approverType: 'MANAGER',
          approverId: null
        }
      ]
    },
    revocationRequestConfig: {
      commentsRequired: true,
      denialCommentsRequired: true,
      approvalSchemes: [
        {
          approverType: 'MANAGER',
          approverId: null
        }
      ]
    },
    segments: [],
    provisioningCriteria: null
  }
];

// Mock Roles
export const mockRoles: Role[] = [
  {
    id: '2c9180867624cbd7017642d8c8c81f76',
    name: 'Employee Role',
    displayName: 'Standard Employee',
    description: 'Default role for all employees',
    created: '2023-01-01T00:00:00Z',
    modified: '2024-01-01T00:00:00Z',
    enabled: true,
    requestable: false,
    accessProfiles: [
      {
        type: 'ACCESS_PROFILE',
        id: '2c9180867624cbd7017642d8c8c81f74',
        name: 'Standard Employee Access'
      }
    ],
    entitlements: [],
    membership: {
      type: 'STANDARD',
      criteria: {
        operation: 'EQUALS',
        key: 'department',
        stringValue: 'Engineering'
      },
      identities: []
    },
    legacyMembershipInfo: {},
    enabled2: true,
    revocable: false,
    owner: {
      type: 'IDENTITY',
      id: '2c9180867624cbd7017642d8c8c81f69',
      name: 'admin.user'
    },
    segments: [],
    dimensional: false,
    dimensionRefs: undefined
  },
  {
    id: '2c9180867624cbd7017642d8c8c81f80',
    name: 'Engineering Manager',
    displayName: 'Engineering Manager Role',
    description: 'Role for engineering managers',
    created: '2023-01-01T00:00:00Z',
    modified: '2024-01-01T00:00:00Z',
    enabled: true,
    requestable: true,
    accessProfiles: [
      {
        type: 'ACCESS_PROFILE',
        id: '2c9180867624cbd7017642d8c8c81f74',
        name: 'Standard Employee Access'
      },
      {
        type: 'ACCESS_PROFILE',
        id: '2c9180867624cbd7017642d8c8c81f78',
        name: 'Manager Access'
      }
    ],
    entitlements: [],
    membership: {
      type: 'STANDARD',
      criteria: {
        operation: 'AND',
        children: [
          {
            operation: 'EQUALS',
            key: 'department',
            stringValue: 'Engineering'
          },
          {
            operation: 'EQUALS',
            key: 'isManager',
            stringValue: 'true'
          }
        ]
      },
      identities: []
    },
    legacyMembershipInfo: {},
    enabled2: true,
    revocable: true,
    owner: {
      type: 'IDENTITY',
      id: '2c9180867624cbd7017642d8c8c81f69',
      name: 'admin.user'
    },
    segments: [],
    dimensional: false,
    dimensionRefs: undefined
  }
];

// Mock Entitlements
export const mockEntitlements: Entitlement[] = [
  {
    id: '2c9180867624cbd7017642d8c8c81f75',
    name: 'Domain Users',
    displayName: 'Domain Users Group',
    description: 'Basic domain access for all users',
    created: '2023-01-01T00:00:00Z',
    modified: '2024-01-01T00:00:00Z',
    attribute: 'memberOf',
    value: 'CN=Domain Users,CN=Users,DC=example,DC=com',
    source: {
      type: 'SOURCE',
      id: '2c9180867624cbd7017642d8c8c81f71',
      name: 'Active Directory'
    },
    privileged: false,
    cloudGoverned: true,
    requestable: false,
    attributes: {
      distinguishedName: 'CN=Domain Users,CN=Users,DC=example,DC=com',
      groupType: 'Security'
    },
    segments: []
  },
  {
    id: '2c9180867624cbd7017642d8c8c81f79',
    name: 'Manager Group',
    displayName: 'Managers Security Group',
    description: 'Security group for managers',
    created: '2023-01-01T00:00:00Z',
    modified: '2024-01-01T00:00:00Z',
    attribute: 'memberOf',
    value: 'CN=Managers,CN=Users,DC=example,DC=com',
    source: {
      type: 'SOURCE',
      id: '2c9180867624cbd7017642d8c8c81f71',
      name: 'Active Directory'
    },
    privileged: true,
    cloudGoverned: true,
    requestable: true,
    attributes: {
      distinguishedName: 'CN=Managers,CN=Users,DC=example,DC=com',
      groupType: 'Security'
    },
    segments: []
  }
];

// Mock Events
export const mockEvents: Event[] = [
  {
    id: '2c9180867624cbd7017642d8c8c81f81',
    name: 'Identity Created',
    type: 'IDENTITY_CREATED',
    created: '2024-01-15T10:00:00Z',
    synced: '2024-01-15T10:00:05Z',
    action: 'CREATE',
    type2: 'IDENTITY',
    actor: {
      type: 'IDENTITY',
      id: '2c9180867624cbd7017642d8c8c81f69',
      name: 'admin.user'
    },
    target: {
      type: 'IDENTITY',
      id: '2c9180867624cbd7017642d8c8c81f67',
      name: 'Nicholas Irving'
    },
    stack: 'tpe',
    trackingNumber: 'abc123def456',
    ipAddress: '192.168.1.100',
    details: {
      identityId: '2c9180867624cbd7017642d8c8c81f67',
      identityName: 'Nicholas Irving',
      source: 'Active Directory'
    },
    attributes: {
      sourceName: 'Active Directory',
      identityProfile: 'Standard Employee Profile'
    },
    objects: [
      {
        type: 'IDENTITY',
        id: '2c9180867624cbd7017642d8c8c81f67',
        name: 'Nicholas Irving'
      }
    ],
    operation: 'CREATE',
    status: 'PASSED',
    technicalName: 'IDENTITY_CREATED',
    helpdesk: null,
    pod: 'stg01-useast1',
    org: 'example-org',
    sourceName: 'Active Directory'
  },
  {
    id: '2c9180867624cbd7017642d8c8c81f82',
    name: 'Access Profile Assigned',
    type: 'ACCESS_PROFILE_ASSIGNED',
    created: '2024-01-15T10:05:00Z',
    synced: '2024-01-15T10:05:05Z',
    action: 'ADD',
    type2: 'ACCESS_PROFILE',
    actor: {
      type: 'IDENTITY',
      id: '2c9180867624cbd7017642d8c8c81f69',
      name: 'admin.user'
    },
    target: {
      type: 'IDENTITY',
      id: '2c9180867624cbd7017642d8c8c81f67',
      name: 'Nicholas Irving'
    },
    stack: 'tpe',
    trackingNumber: 'abc123def457',
    ipAddress: '192.168.1.100',
    details: {
      identityId: '2c9180867624cbd7017642d8c8c81f67',
      identityName: 'Nicholas Irving',
      accessProfileId: '2c9180867624cbd7017642d8c8c81f74',
      accessProfileName: 'Standard Employee Access'
    },
    attributes: {
      accessProfileName: 'Standard Employee Access',
      requestId: 'req123456'
    },
    objects: [
      {
        type: 'IDENTITY',
        id: '2c9180867624cbd7017642d8c8c81f67',
        name: 'Nicholas Irving'
      },
      {
        type: 'ACCESS_PROFILE',
        id: '2c9180867624cbd7017642d8c8c81f74',
        name: 'Standard Employee Access'
      }
    ],
    operation: 'ADD',
    status: 'PASSED',
    technicalName: 'ACCESS_PROFILE_ASSIGNED',
    helpdesk: null,
    pod: 'stg01-useast1',
    org: 'example-org',
    sourceName: undefined
  },
  {
    id: '2c9180867624cbd7017642d8c8c81f83',
    name: 'Entitlement Granted',
    type: 'ENTITLEMENT_GRANTED',
    created: '2024-01-15T10:10:00Z',
    synced: '2024-01-15T10:10:05Z',
    action: 'ADD',
    type2: 'ENTITLEMENT',
    actor: {
      type: 'SYSTEM',
      id: 'system',
      name: 'System'
    },
    target: {
      type: 'IDENTITY',
      id: '2c9180867624cbd7017642d8c8c81f67',
      name: 'Nicholas Irving'
    },
    stack: 'tpe',
    trackingNumber: 'abc123def458',
    ipAddress: undefined,
    details: {
      identityId: '2c9180867624cbd7017642d8c8c81f67',
      identityName: 'Nicholas Irving',
      entitlementId: '2c9180867624cbd7017642d8c8c81f75',
      entitlementName: 'Domain Users',
      source: 'Active Directory'
    },
    attributes: {
      entitlementName: 'Domain Users',
      sourceName: 'Active Directory',
      accountName: 'nicholas.irving'
    },
    objects: [
      {
        type: 'IDENTITY',
        id: '2c9180867624cbd7017642d8c8c81f67',
        name: 'Nicholas Irving'
      },
      {
        type: 'ENTITLEMENT',
        id: '2c9180867624cbd7017642d8c8c81f75',
        name: 'Domain Users'
      }
    ],
    operation: 'ADD',
    status: 'PASSED',
    technicalName: 'ENTITLEMENT_GRANTED',
    helpdesk: null,
    pod: 'stg01-useast1',
    org: 'example-org',
    sourceName: 'Active Directory'
  }
];

// Mock Identity Profiles
export const mockIdentityProfiles: IdentityProfile[] = [
  {
    id: '2c9180867624cbd7017642d8c8c81f70',
    name: 'Standard Employee Profile',
    description: 'Default identity profile for employees',
    created: '2023-01-01T00:00:00Z',
    modified: '2024-01-01T00:00:00Z',
    owner: {
      type: 'IDENTITY',
      id: '2c9180867624cbd7017642d8c8c81f69',
      name: 'admin.user'
    },
    priority: 10,
    authoritativeSource: {
      type: 'SOURCE',
      id: '2c9180867624cbd7017642d8c8c81f71',
      name: 'Active Directory'
    },
    identityRefreshRequired: false,
    identityCount: 2,
    identityAttributeConfig: {
      enabled: true,
      attributeTransforms: [
        {
          identityAttribute: 'email',
          transformDefinition: {
            type: 'accountAttribute',
            attributes: {
              sourceName: 'Active Directory',
              attributeName: 'mail'
            }
          }
        },
        {
          identityAttribute: 'firstName',
          transformDefinition: {
            type: 'accountAttribute',
            attributes: {
              sourceName: 'Active Directory',
              attributeName: 'givenName'
            }
          }
        },
        {
          identityAttribute: 'lastName',
          transformDefinition: {
            type: 'accountAttribute',
            attributes: {
              sourceName: 'Active Directory',
              attributeName: 'sn'
            }
          }
        },
        {
          identityAttribute: 'displayName',
          transformDefinition: {
            type: 'concatenation',
            attributes: {
              values: [
                {
                  type: 'identityAttribute',
                  attributes: {
                    name: 'firstName'
                  }
                },
                ' ',
                {
                  type: 'identityAttribute',
                  attributes: {
                    name: 'lastName'
                  }
                }
              ]
            }
          }
        },
        {
          identityAttribute: 'department',
          transformDefinition: {
            type: 'accountAttribute',
            attributes: {
              sourceName: 'Active Directory',
              attributeName: 'department'
            }
          }
        },
        {
          identityAttribute: 'manager',
          transformDefinition: {
            type: 'identityAttribute',
            attributes: {
              name: 'manager'
            }
          }
        }
      ]
    },
    identityExceptionReportReference: null,
    hasTimeBasedAttr: false
  }
];

// Mock Attribute Mappings (for extract_profile_attribute_mappings)
export const mockAttributeMappings: AttributeMapping[] = [
  {
    identityAttribute: 'email',
    transformType: 'accountAttribute',
    sourceAttribute: 'mail',
    sourceName: 'Active Directory',
    description: 'Maps email address from AD mail attribute',
    required: true,
    multiValued: false
  },
  {
    identityAttribute: 'firstName',
    transformType: 'accountAttribute',
    sourceAttribute: 'givenName',
    sourceName: 'Active Directory',
    description: 'Maps first name from AD givenName attribute',
    required: true,
    multiValued: false
  },
  {
    identityAttribute: 'lastName',
    transformType: 'accountAttribute',
    sourceAttribute: 'sn',
    sourceName: 'Active Directory',
    description: 'Maps last name from AD sn attribute',
    required: true,
    multiValued: false
  },
  {
    identityAttribute: 'displayName',
    transformType: 'concatenation',
    sourceAttribute: 'firstName + lastName',
    sourceName: 'Computed',
    description: 'Concatenates first and last name with space',
    required: true,
    multiValued: false
  },
  {
    identityAttribute: 'department',
    transformType: 'accountAttribute',
    sourceAttribute: 'department',
    sourceName: 'Active Directory',
    description: 'Maps department from AD department attribute',
    required: false,
    multiValued: false
  },
  {
    identityAttribute: 'manager',
    transformType: 'identityAttribute',
    sourceAttribute: 'manager',
    sourceName: 'Identity',
    description: 'References manager identity',
    required: false,
    multiValued: false
  }
];