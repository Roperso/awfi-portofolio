export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  image: string;
  certificateId?: string;
  verificationUrl?: string;
  documentUrl?: string;
  description?: string;
}

export const certificates: Certificate[] = [
  {
    id: 'it-specialist-data-analytics',
    title: 'IT Specialist — Data Analytics',
    issuer: 'Certiport / Pearson VUE',
    year: '2024',
    category: 'Certification',
    image: '/images/cert-data-analytics.jpg',
    certificateId: 'MQ2C-s4bx',
    verificationUrl: 'https://verify.certiport.com',
    description: 'Comprehensive validation in data manipulation, exploratory data analysis, visualization, and foundational predictive analytics.',
  },
  {
    id: 'mos-excel-2019',
    title: 'Microsoft Office Specialist: Excel 2019 Associate',
    issuer: 'Microsoft / Certiport',
    year: '2024',
    category: 'Certification',
    image: '/images/cert-mos.jpg',
    certificateId: 'MRRC-sFpA',
    verificationUrl: 'https://verify.certiport.com',
    description: 'Demonstrated proficiency in Microsoft Excel spreadsheet management, formulas, data formatting, and charts.',
  },
  {
    id: 'cisco-hardware-basics',
    title: 'Cisco Networking Academy — Computer Hardware Basics',
    issuer: 'Cisco Networking Academy',
    year: '2024',
    category: 'Course / Certification',
    image: '/images/cert-cisco-hardware.jpg',
    certificateId: '9fb446f0-71a6-4bb8-9180-64d300d93e86',
    description: 'Foundational skills in computer hardware components, system architecture, assembly, and diagnostics.',
  },
  {
    id: 'cisco-os-basics',
    title: 'Cisco Networking Academy — Operating Systems Basics',
    issuer: 'Cisco Networking Academy',
    year: '2024',
    category: 'Course / Certification',
    image: '/images/cert-cisco-os.jpg',
    certificateId: 'c4ad7996-c63f-4543-872d-45b5eb532c5d',
    description: 'Understanding operating system architecture, file management, terminal commands, and system security.',
  },
  {
    id: 'aguna-vm-fundamental',
    title: 'Virtual Machine Fundamental',
    issuer: 'Aguna Course',
    year: '2026',
    category: 'Course / Certification',
    image: '/images/cert-aguna-vm.jpg',
    certificateId: 'AC-493-27707022-12',
    verificationUrl: 'https://agunacourse.com/cek-sertifikat',
    description: 'Completed foundational training on virtual machine concepts, virtualization architecture, guest OS provisioning, and system management.',
  },
  {
    id: 'cisco-ethical-hacker',
    title: 'Cisco Networking Academy — Ethical Hacker',
    issuer: 'Cisco Networking Academy',
    year: '2026',
    category: 'Course / Certification',
    image: '/images/cert-cisco-ethical-hacker.jpg',
    certificateId: 'c2f2dd46-1199-402f-9a74-a15ef48bc20e',
    description: 'Completed training in ethical hacking fundamentals, penetration testing methodologies, vulnerability assessment, and defensive cybersecurity practices.',
  },
];
