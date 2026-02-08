import { type IPODetailStats } from '../../types';

interface IPOStatsProps {
  details: IPODetailStats;
}

const IPOStats: React.FC<IPOStatsProps> = ({ details }) => {
  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-200">
      <h2 className="text-lg font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">IPO details</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6">
        {[
          { label: 'Issue size', value: details.issueSizeRange },
          { label: 'Price range', value: details.priceRange },
          { label: 'Min amount', value: details.minAmount },
          { label: 'Lot size', value: details.lotSize },
          { label: 'Issue dates', value: details.issueDates },
          { label: 'Listed on', value: details.listedOn },
          { label: 'Listed price', value: details.listedPrice },
          { label: 'Listing gains', value: details.listingGains, isGain: true }
        ].map((item, i) => (
          <div key={i} className="flex flex-col">
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wide mb-1.5">{item.label}</p>
            <p className={`font-bold text-base ${item.isGain ? 'text-green-600' : 'text-gray-900'}`}>
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IPOStats;