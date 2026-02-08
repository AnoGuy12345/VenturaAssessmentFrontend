import { CheckCircle2, Circle } from 'lucide-react';
import { type TimelineStep } from '../../types';

interface TimelineProps {
  steps: TimelineStep[];
}

const Timeline: React.FC<TimelineProps> = ({ steps }) => {
  const completedSteps = steps.filter(s => s.status === 'completed').length;
  const totalSteps = steps.length;
  
  if (!steps || steps.length === 0) {
    return null;
  }
  
  return (
    <div className="w-full py-2">
      <h3 className="text-lg font-bold text-gray-900 mb-6">IPO timeline</h3>
      
      <div className="hidden lg:block">
        <div className="relative px-4">
          <div 
            className="absolute top-4 left-0 right-0 h-0.5 bg-gray-200" 
            style={{ 
              marginLeft: `calc(50% / ${totalSteps})`, 
              marginRight: `calc(50% / ${totalSteps})` 
            }} 
          />
          
          {completedSteps > 0 && (
            <div 
              className="absolute top-4 left-0 h-0.5 bg-green-500 transition-all duration-500"
              style={{ 
                marginLeft: `calc(50% / ${totalSteps})`,
                width: completedSteps === totalSteps 
                  ? `calc(100% - ${100 / totalSteps}%)` 
                  : `calc(${((completedSteps - 1) / (totalSteps - 1)) * 100}% - ${50 / totalSteps}%)`
              }}
            />
          )}
          
          <div className="flex justify-between items-start relative">
            {steps.map((step, index) => {
              const isCompleted = step.status === 'completed';
              const isCurrent = step.status === 'current';
              
              return (
                <div key={index} className="flex flex-col items-center relative flex-1">
                  <div 
                    className={`w-8 h-8 rounded-full flex items-center justify-center border-2 mb-3 z-10 transition-all duration-300
                      ${isCompleted 
                        ? 'bg-green-500 border-green-500 text-white shadow-md shadow-green-100' 
                        : isCurrent 
                          ? 'bg-white border-green-500 text-green-600 shadow-md shadow-green-100' 
                          : 'bg-white border-gray-200 text-gray-400'
                      }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : isCurrent ? (
                      <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </div>
                
                  <div className="text-center px-1">
                    <p className={`text-xs font-bold mb-1 ${
                      isCompleted || isCurrent ? 'text-gray-900' : 'text-gray-500'
                    }`}>
                      {step.label}
                    </p>
                    <p className={`text-[10px] uppercase tracking-wide ${
                      isCompleted || isCurrent ? 'text-gray-600' : 'text-gray-400'
                    }`}>
                      {step.date}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="lg:hidden flex flex-col relative px-2">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          const isCompleted = step.status === 'completed';
          const isCurrent = step.status === 'current';
          
          return (
            <div key={index} className="flex gap-4 pb-8 last:pb-0 relative">

              {!isLast && (
                <div 
                  className={`absolute left-4 top-8 w-0.5 transition-colors duration-300
                    ${isCompleted ? 'bg-green-500' : 'bg-gray-200'}`} 
                  style={{ height: 'calc(100% - 32px)' }} 
                />
              )}
              
              <div 
                className={`relative z-10 w-8 h-8 rounded-full flex shrink-0 items-center justify-center border-2 transition-all duration-300
                  ${isCompleted 
                    ? 'bg-green-500 border-green-500 text-white shadow-md shadow-green-100' 
                    : isCurrent 
                      ? 'bg-white border-green-500 text-green-600 shadow-md shadow-green-100' 
                      : 'bg-white border-gray-200 text-gray-400'
                  }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : isCurrent ? (
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                ) : (
                  <Circle className="w-5 h-5" />
                )}
              </div>
              
              <div className="pt-1">
                <p className={`text-sm font-bold ${
                  isCompleted || isCurrent ? 'text-gray-900' : 'text-gray-600'
                }`}>
                  {step.label}
                </p>
                <p className={`text-xs mt-1 ${
                  isCompleted || isCurrent ? 'text-gray-600' : 'text-gray-400'
                }`}>
                  {step.date}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;