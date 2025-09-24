export type Client = {
  id: string;
  name: string;
  email: string;
  company: string;
  avatar: string;
};

export type Service = {
  id: string;
  name: string;
  description: string;
};

export type ProjectStatus = "Pending" | "In Progress" | "Completed" | "On Hold" | "Cancelled";

export type ProjectUpdate = {
  id: string;
  timestamp: string;
  update: string;
  status: ProjectStatus;
};

export type Project = {
  id: string;
  name: string;
  clientId: string;
  serviceId: string;
  status: ProjectStatus;
  budget: number;
  startDate: string;
  endDate: string;
  updates: ProjectUpdate[];
};

export type InvoiceStatus = "Paid" | "Pending" | "Overdue";

export type InvoiceItem = {
  description: string;
  quantity: number;
  price: number;
};

export type Invoice = {
  id: string;
  projectId: string;
  clientId: string;
  issueDate: string;
  dueDate: string;
  status: InvoiceStatus;
  items: InvoiceItem[];
  total: number;
};


export const clients: Client[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@corp.com', company: 'Innovate Corp', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
  { id: '2', name: 'Bob Williams', email: 'bob@tech.io', company: 'Future Tech', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026705d' },
];

export const services: Service[] = [
  { id: '1', name: 'Web Development', description: 'Full-stack web application development.' },
  { id: '2', name: 'Lead Generation', description: 'Digital marketing and lead generation campaigns.' },
  { id: '3', name: 'AI Solutions', description: 'Custom AI model integration and development.' },
];

export const projects: Project[] = [
  {
    id: 'proj-001',
    name: 'E-commerce Platform',
    clientId: '1',
    serviceId: '1',
    status: 'In Progress',
    budget: 25000,
    startDate: '2023-01-15',
    endDate: '2023-06-30',
    updates: [
      { id: 'upd-1', timestamp: '2023-03-20', update: 'Backend development completed.', status: 'In Progress' },
      { id: 'upd-2', timestamp: '2023-02-10', update: 'UI/UX designs approved.', status: 'In Progress' },
      { id: 'upd-3', timestamp: '2023-01-15', update: 'Project kicked off.', status: 'Pending' },
    ],
  },
  {
    id: 'proj-002',
    name: 'Marketing Campaign',
    clientId: '2',
    serviceId: '2',
    status: 'Completed',
    budget: 10000,
    startDate: '2023-02-01',
    endDate: '2023-04-01',
    updates: [
      { id: 'upd-1', timestamp: '2023-04-01', update: 'Campaign concluded. Reports sent.', status: 'Completed' },
      { id: 'upd-2', timestamp: '2023-02-01', update: 'Campaign launched.', status: 'In Progress' },
    ],
  },
];

export const invoices: Invoice[] = [
  {
    id: 'inv-001',
    projectId: 'proj-001',
    clientId: '1',
    issueDate: '2023-03-01',
    dueDate: '2023-03-31',
    status: 'Paid',
    items: [
      { description: 'Milestone 1: UI/UX Design', quantity: 1, price: 5000 },
      { description: 'Milestone 2: Backend Setup', quantity: 1, price: 7500 },
    ],
    total: 12500,
  },
  {
    id: 'inv-002',
    projectId: 'proj-002',
    clientId: '2',
    issueDate: '2023-04-05',
    dueDate: '2023-05-05',
    status: 'Pending',
    items: [
      { description: 'Lead Generation Campaign', quantity: 1, price: 10000 },
    ],
    total: 10000,
  },
];

export const serviceRequests = [
    { id: 'req-001', clientName: 'New Ventures LLC', service: 'AI Solutions', budget: 50000, details: 'Need an AI-powered chatbot for customer service.', status: 'Pending' },
    { id: 'req-002', clientName: 'Growth Co.', service: 'Web Development', budget: 35000, details: 'Requesting a refresh of our corporate website with a new CMS.', status: 'Pending' },
];
