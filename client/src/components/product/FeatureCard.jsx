const FeatureCard = ({ feature }) => (
  <div
    className={`flex items-center space-x-3 p-4 rounded-xl border-2 ${feature.border} shadow-sm`}
  >
    <feature.icon className={`w-6 h-6 ${feature.color}`} />
    <span className={`font-medium ${feature.color}`}>{feature.text}</span>
  </div>
);

export default FeatureCard;
