import StatCard from "@/components/ui/StatCard";

const DashboardCard = ({ title, value, subtitle, icon }) => {
  return (
    <StatCard
      label={title}
      value={value}
      context={subtitle}
      icon={icon}
      accent
    />
  );
};

export default DashboardCard;
