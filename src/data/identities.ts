import { Identity } from '../types/identitynow';

export const mockIdentities: Identity[] = [
  {
    id: '2c9180847686feb6017691306e214646',
    name: '1000140',
    alias: 'nicholasirving1',
    email: 'nicholasirving1@darkedges.au',
    displayName: 'Nicholas Irving',
    firstName: 'Nicholas',
    lastName: 'Irving',
    created: '2021-11-18T23:35:21.058Z',
    modified: '2025-04-03T10:11:00.154362Z',
    phone: '+61 2 9999 1234',
    inactive: false,
    protected: false,
    status: 'ACTIVE',
    employeeNumber: '1000140',
    manager: {
      id: '2c9180847686feb6017691306e214999',
      name: 'Peter.Smith',
      displayName: 'Peter Smith'
    },
    isManager: false,
    identityProfile: {
      id: '2c9180857d24bb38017d25cb81be1111',
      name: 'Employee Profile'
    },
    source: {
      id: '2c91808a7687647e01768857b7d000e5',
      name: 'darkedges.local',
      type: 'SOURCE'
    },
    attributes: {
      department: 'Identity Management',
      title: 'Security Analyst',
      location: 'Sydney',
      costCenter: '1234'
    },
    processingState: 'OK',
    accountCount: 3,
    appCount: 12,
    accessCount: 8,
    entitlementCount: 25,
    roleCount: 2
  },
  {
    id: '2c9180847686feb6017691306e214999',
    name: 'Peter.Smith',
    alias: 'Peter.Smith',
    email: 'Peter.Smith@darkedges.au',
    displayName: 'Peter Smith',
    firstName: 'Peter',
    lastName: 'Smith',
    created: '2020-03-15T08:20:15.123Z',
    modified: '2025-04-01T14:22:33.987654Z',
    phone: '+61 2 9999 5678',
    inactive: false,
    protected: false,
    status: 'ACTIVE',
    employeeNumber: 'DEV001',
    isManager: true,
    identityProfile: {
      id: '2c9180857d24bb38017d25cb81be1111',
      name: 'Employee Profile'
    },
    source: {
      id: '2c91808a7687647e01768857b7d000e5',
      name: 'darkedges.local',
      type: 'SOURCE'
    },
    attributes: {
      department: 'Identity Management',
      title: 'Senior Identity Manager',
      location: 'Melbourne',
      costCenter: '1234'
    },
    processingState: 'OK',
    accountCount: 5,
    appCount: 18,
    accessCount: 15,
    entitlementCount: 45,
    roleCount: 4
  },
  {
    id: '2c9180847686feb6017691306e214333',
    name: '1000141',
    alias: 'nicholasirving2',
    email: 'nicholasirving2@darkedges.au',
    displayName: 'Nicholas Irving',
    firstName: 'Nicholas',
    lastName: 'Irving',
    created: '2022-01-10T10:15:30.456Z',
    modified: '2025-04-02T16:45:12.789123Z',
    phone: '+61 2 9999 9876',
    inactive: false,
    protected: false,
    status: 'ACTIVE',
    employeeNumber: '1000141',
    manager: {
      id: '2c9180847686feb6017691306e214999',
      name: 'Peter.Smith',
      displayName: 'Peter Smith'
    },
    isManager: false,
    identityProfile: {
      id: '2c9180857d24bb38017d25cb81be1111',
      name: 'Employee Profile'
    },
    source: {
      id: '2c91808a7687647e01768857b7d000e5',
      name: 'darkedges.local',
      type: 'SOURCE'
    },
    attributes: {
      department: 'Identity Management',
      title: 'Identity Analyst',
      location: 'Brisbane',
      costCenter: '1234'
    },
    processingState: 'OK',
    accountCount: 2,
    appCount: 10,
    accessCount: 6,
    entitlementCount: 18,
    roleCount: 1
  }
];