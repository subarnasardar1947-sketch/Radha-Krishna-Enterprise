
import React from 'react';
import { 
  Settings, 
  Zap, 
  ShieldCheck, 
  Building2, 
  Calendar, 
  BadgeCheck, 
  Cpu, 
  Layout, 
  Bolt, 
  BarChart3, 
  Wrench, 
  Factory, 
  Lightbulb, 
  LifeBuoy,
  Hammer,
  Search,
  Maximize,
  Flame,
  Video
} from 'lucide-react';
import { Service, InfrastructureCategory, ClientRecord } from './types';

export const COLORS = {
  primary: '#003366',
  accent: '#28A745',
  bg: '#F4F4F4',
};

export const SERVICES: Service[] = [
  {
    id: 'pcc-mcc',
    title: 'PCC, MCC & LT Panel Execution',
    description: 'Supply, erection, and commissioning for industrial applications with high-grade safety standards.',
    icon: 'Cpu',
  },
  {
    id: 'panel-design',
    title: 'Panel Design & Manufacturing',
    description: 'Custom PCC/MCC/APFC panels built to technical specifications and industry compliance.',
    icon: 'Layout',
  },
  {
    id: 'apfc-panels',
    title: 'APFC Panels (LT & MV)',
    description: 'Advanced design and commissioning for precise power factor correction to optimize energy usage.',
    icon: 'Bolt',
  },
  {
    id: 'fire-protection',
    title: 'Fire Protection & Detection Systems',
    description: 'Design and installation of advanced industrial fire alarm and suppression systems for site safety.',
    icon: 'Flame',
  },
  {
    id: 'cctv-system',
    title: 'CCTV System installation & integration',
    description: 'Modern surveillance solutions and integrated security monitoring for plants and offices.',
    icon: 'Video',
  },
  {
    id: 'pf-consultancy',
    title: 'Power Factor Improvement Consultancy',
    description: 'Expert consultancy services to reduce energy costs and avoid penalties from utilities.',
    icon: 'BarChart3',
  },
  {
    id: 'amc-apfc',
    title: 'AMC of APFC Panels',
    description: 'Annual maintenance services to keep your Power Factor consistently above 0.99.',
    icon: 'ShieldCheck',
  },
  {
    id: 'retrofitting',
    title: 'Panel Retrofitting Services',
    description: 'Upgrading existing panels for improved safety, efficiency, and modern monitoring.',
    icon: 'Wrench',
  },
  {
    id: 'industrial-works',
    title: 'Industrial & Commercial Electrical Works',
    description: 'Complete electrical wiring and installation for malls, warehouses, and industrial plants.',
    icon: 'Factory',
  },
  {
    id: 'lighting-design',
    title: 'Interior & Office Lighting',
    description: 'Energy-efficient LED lighting design and professional execution for better workspace aesthetics.',
    icon: 'Lightbulb',
  },
  {
    id: 'maintenance',
    title: 'Electrical Maintenance & Modification',
    description: 'Reliable system modifications and preventive maintenance for active running plants.',
    icon: 'LifeBuoy',
  },
];

export const INFRASTRUCTURE: InfrastructureCategory[] = [
  {
    title: 'Welding & Cutting',
    items: [
      { name: 'Welding Sets', icon: 'Settings' },
      { name: 'Power Saws', icon: 'Maximize' },
      { name: 'Angle Grinders', icon: 'Zap' },
    ],
  },
  {
    title: 'Drilling',
    items: [
      { name: 'Hammer Drills', icon: 'Hammer' },
      { name: 'Machinery Drills', icon: 'Settings' },
    ],
  },
  {
    title: 'Testing Equipment',
    items: [
      { name: 'Megger (1000V & 2500V)', icon: 'Search' },
      { name: 'Earth Resistance Tester', icon: 'Zap' },
      { name: 'Clamp & Capacitance Meters', icon: 'BarChart3' },
      { name: 'Temperature Gun & Airflow Meter', icon: 'BarChart3' },
    ],
  },
  {
    title: 'Crimping Tools',
    items: [
      { name: 'Manual/Hydraulic Crimpers (up to 400 sq mm)', icon: 'Wrench' },
    ],
  },
];

export const CLIENT_PORTFOLIO: ClientRecord[] = [
  { name: 'CESC Ltd (Sub-vendor)', value: '₹75 Crore' },
  { name: 'Metro Dairy Ltd', value: '₹90 Lac' },
  { name: 'Baidyabati Municipality', value: '₹70 Lac' },
  { name: 'TCS Ltd', value: '₹42 Lac' },
  { name: 'Bengal Beverage (Coca-Cola)', value: '₹35 Lac' },
  { name: 'Keventer Agro Ltd', value: '₹28 Lac' },
  { name: 'Nicco Park & Resorts', value: '₹15 Lac' },
  { name: 'Ambuja Neotia Group', value: '₹22 Lac' },
  { name: 'ITC Ltd', value: '₹18 Lac' },
];

export const IconMap: Record<string, React.ReactNode> = {
  Cpu: <Cpu className="w-8 h-8" />,
  Layout: <Layout className="w-8 h-8" />,
  Bolt: <Bolt className="w-8 h-8" />,
  BarChart3: <BarChart3 className="w-8 h-8" />,
  ShieldCheck: <ShieldCheck className="w-8 h-8" />,
  Wrench: <Wrench className="w-8 h-8" />,
  Factory: <Factory className="w-8 h-8" />,
  Lightbulb: <Lightbulb className="w-8 h-8" />,
  LifeBuoy: <LifeBuoy className="w-8 h-8" />,
  Settings: <Settings className="w-8 h-8" />,
  Maximize: <Maximize className="w-8 h-8" />,
  Zap: <Zap className="w-8 h-8" />,
  Hammer: <Hammer className="w-8 h-8" />,
  Search: <Search className="w-8 h-8" />,
  Calendar: <Calendar className="w-8 h-8" />,
  BadgeCheck: <BadgeCheck className="w-8 h-8" />,
  Building2: <Building2 className="w-8 h-8" />,
  Flame: <Flame className="w-8 h-8" />,
  Video: <Video className="w-8 h-8" />,
};
