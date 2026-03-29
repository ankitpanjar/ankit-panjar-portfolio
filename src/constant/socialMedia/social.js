import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { MdEmail, MdPhone, MdLocationOn,MdHome } from 'react-icons/md';
import { SiLeetcode, SiCodechef } from 'react-icons/si';

export const RESUME_URL = import.meta.env.VITE_RESUME_URL || '/resume/Ankit_Kumar.pdf';

const INFO = {
  email:    import.meta.env.VITE_EMAIL    || 'EMAIL_ADDRESS',
  phone:    import.meta.env.VITE_PHONE    || 'PHONE_NUMBER',
  location: import.meta.env.VITE_LOCATION || 'LOCATION',
  currentAddress:   import.meta.env.VITE_CURRENT_ADDRESS   || 'CURRENT_ADDRESS',
  permanentAddress: import.meta.env.VITE_PERMANENT_ADDRESS || 'PARMANENT_ADDRESS',
  github:   import.meta.env.VITE_GITHUB_URL   || 'GITHUB_URL',
  linkedin: import.meta.env.VITE_LINKEDIN_URL || 'LINKEDIN_URL',
  leetcode: import.meta.env.VITE_LEETCODE_URL || 'LEETCODE_URL',
  codechef: import.meta.env.VITE_CODECHEF_URL || 'CODECHEF_URL',
};

// ─── Social links (Hero section) ──────────────────────────
export const socialLinks = [
  { icon: FaGithub,   href: INFO.github,              label: 'GitHub',   showInContact: true  },
  { icon: FaLinkedin, href: INFO.linkedin,             label: 'LinkedIn', showInContact: true  },
  { icon: MdEmail,    href: `mailto:${INFO.email}`,   label: 'Email',    showInContact: true  },
  { icon: SiLeetcode, href: INFO.leetcode,             label: 'LeetCode', showInContact: false },
  { icon: SiCodechef, href: INFO.codechef,             label: 'CodeChef', showInContact: false },
];

export const contactSocials = socialLinks.filter((s) => s.showInContact);

// ─── Contact info panel ───────────────────────────────────
export const contactInfo = [
  { icon: MdEmail,      label: 'Email',    value: INFO.email,    href: `mailto:${INFO.email}` },
  { icon: MdPhone,      label: 'Phone',    value: INFO.phone,    href: `tel:${INFO.phone.replace(/\s/g, '')}` },
  { icon: MdLocationOn, label: 'Current Address',   value: INFO.currentAddress,   href: null },
  { icon: MdHome,       label: 'Permanent Address', value: INFO.permanentAddress, href: null },
];

