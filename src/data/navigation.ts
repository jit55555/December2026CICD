import { MenuItem } from '../components/SidebarMenu';

/** Sidebar item -> header title and URL fragment it should land on. */
export const menuDestinations: ReadonlyArray<{ item: MenuItem; title: string; url: RegExp }> = [
  { item: 'Admin', title: 'Admin', url: /\/admin\/viewSystemUsers/ },
  { item: 'PIM', title: 'PIM', url: /\/pim\/viewEmployeeList/ },
  { item: 'Leave', title: 'Leave', url: /\/leave\// },
  { item: 'Time', title: 'Time', url: /\/time\// },
  { item: 'Recruitment', title: 'Recruitment', url: /\/recruitment\/viewCandidates/ },
  { item: 'My Info', title: 'PIM', url: /\/pim\/viewPersonalDetails/ },
  { item: 'Performance', title: 'Performance', url: /\/performance\// },
  { item: 'Dashboard', title: 'Dashboard', url: /\/dashboard\/index/ },
  { item: 'Directory', title: 'Directory', url: /\/directory\/viewDirectory/ },
  { item: 'Claim', title: 'Claim', url: /\/claim\// },
  { item: 'Buzz', title: 'Buzz', url: /\/buzz\/viewBuzz/ },
];

export const ALL_MENU_ITEMS: MenuItem[] = [
  'Admin', 'PIM', 'Leave', 'Time', 'Recruitment', 'My Info', 'Performance',
  'Dashboard', 'Directory', 'Maintenance', 'Claim', 'Buzz',
];
