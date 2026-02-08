import { useNavigate } from 'react-router-dom';
import { IPO_DATA } from '../data/mockData';

const IPOListPage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-50 min-h-screen pb-10 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">IPO List</h1>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Desktop Header */}
          <div className="hidden md:grid grid-cols-4 gap-4 p-5 bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-400 tracking-wider">
            <div className="col-span-1">Company / Issue date</div>
            <div className="col-span-1 text-center">Issue size</div>
            <div className="col-span-1 text-center">Price range</div>
            <div className="col-span-1 text-center">Min invest/qty</div>
          </div>

          <div className="divide-y divide-gray-100">
            {IPO_DATA.map((ipo) => (
              <div 
                key={ipo.id} 
                onClick={() => navigate(`/ipo/${ipo.id}`)}
                className="group cursor-pointer hover:bg-gray-50 transition-all duration-200 relative"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-5 items-center">
                  
                  {/* Company Info */}
                  <div className="col-span-1 flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-full ${ipo.logoBg} flex items-center justify-center shrink-0 border border-gray-100 group-hover:scale-105 transition-transform`}>
                      {ipo.logo}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg md:text-base group-hover:text-indigo-900">{ipo.company}</h3>
                      <p className="text-sm text-gray-500 mt-1">{ipo.issueDate}</p>
                    </div>
                  </div>

                  {/* Mobile Data view */}
                  <div className="md:hidden grid grid-cols-2 gap-y-4 gap-x-8 mt-2 pl-16">
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wide">Issue Size</p>
                      <p className="font-bold text-gray-900">{ipo.issueSize}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wide">Price Range</p>
                      <p className="font-bold text-gray-900">{ipo.priceRange}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wide">Min Invest</p>
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-900">{ipo.minInvestAmt}</span>
                        <span className="text-xs text-gray-500">{ipo.minInvestQty}</span>
                      </div>
                    </div>
                  </div>

                  {/* Desktop Columns */}
                  <div className="hidden md:block col-span-1 text-center">
                    <p className="font-bold text-gray-900">{ipo.issueSize}</p>
                  </div>
                  <div className="hidden md:block col-span-1 text-center">
                    <p className="font-bold text-gray-900">{ipo.priceRange}</p>
                  </div>
                  <div className="hidden md:block col-span-1 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-gray-900 text-lg">{ipo.minInvestAmt}</span>
                      <span className="text-sm text-gray-500">{ipo.minInvestQty}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IPOListPage;