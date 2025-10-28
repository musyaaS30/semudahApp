import homeData from './homeData.json';
import * as Icons from '../components/Icons';

// Function untuk mapping string icon name ke component
export const getIconComponent = (iconName) => {
  const iconMap = {
    TrendingUpIcon: Icons.TrendingUpIcon,
    UsersIcon: Icons.UsersIcon,
    ShieldCheckIcon: Icons.ShieldCheckIcon,
    CheckCircleIcon: Icons.CheckCircleIcon,
    ArrowRightIcon: Icons.ArrowRightIcon,
    StarIcon: Icons.StarIcon,
    PhoneIcon: Icons.PhoneIcon,
    MailIcon: Icons.MailIcon
  };
  
  return iconMap[iconName] || Icons.CheckCircleIcon;
};

// Process data dengan icon components
export const homeDataWithIcons = {
  ...homeData,
  services: homeData.services.map(service => ({
    ...service,
    icon: getIconComponent(service.icon)
  }))
};

export default homeData;