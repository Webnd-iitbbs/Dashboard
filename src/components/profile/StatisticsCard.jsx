import StatCard from "@/components/ui/StatCard";

export default function ProfileStatCard({ title, value, subtitle }) {
  return <StatCard label={title} value={value} context={subtitle} accent />;
}
