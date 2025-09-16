import React from "react";
import { Calendar, MessageSquare, Star, GitBranch } from "lucide-react";
import CardInfo from "./CardInfo";
import CardStat from "./CardStat";

const OverviewTab = ({ isLoading = false }) => {
  const statsData = [
    {
      icon: <Calendar className="w-6 h-6 text-blue-500" />,
      bg: "bg-blue-100",
      value: "24",
      label: "Tổng đơn hàng",
      sub: "Hoàn thành",
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-green-500" />,
      bg: "bg-green-100",
      value: "45,680,000đ",
      label: "Tổng chi tiêu",
      sub: "Tiết lợi",
    },
    {
      icon: <Star className="w-6 h-6 text-purple-500" />,
      bg: "bg-purple-100",
      value: "2856",
      label: "Điểm thưởng",
      sub: "Có thể dùng",
    },
    {
      icon: <GitBranch className="w-6 h-6 text-orange-500" />,
      bg: "bg-orange-100",
      value: "2",
      label: "Đang giao",
      sub: "Đơn hàng",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mr-5">
        {statsData.map((stat, index) => (
          <CardStat
            key={index}
            icon={stat.icon}
            bg={stat.bg}
            value={stat.value}
            label={stat.label}
            sub={stat.sub}
            isLoading={isLoading}
          />
        ))}
      </div>

      <div className="mr-5">
        <CardInfo isLoading={isLoading} />
      </div>
    </div>
  );
};

export default OverviewTab;
