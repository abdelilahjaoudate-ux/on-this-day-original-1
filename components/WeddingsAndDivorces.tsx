import React from 'react';
import { SmartEventRowWithReadMore } from '../services/textFit';

interface WeddingsAndDivorcesProps {
  weddings: any[];
  divorces: any[];
}

const RelationshipItem: React.FC<{
  item: any;
}> = ({ item }) => {
  const textValue = item.text || item.description || '';

  return (
    <div className="w-full max-w-none pb-3.5 last:pb-0 border-b border-gray-100 dark:border-gray-800 last:border-0">
      <SmartEventRowWithReadMore
        year={item.year}
        text={textValue}
      />
    </div>
  );
};

const WeddingsAndDivorces: React.FC<WeddingsAndDivorcesProps> = ({ weddings, divorces }) => {
  const titleClass = "text-[20px] md:text-[26px] font-black text-[#333] dark:text-gray-100 uppercase tracking-tighter leading-none";
  
  const displayWeddings = weddings || [];
  const displayDivorces = divorces || [];

  return (
    <div className="mb-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        
        {/* Famous Weddings Column */}
        <div className="bg-white dark:bg-[#161b22] border border-[#eee] dark:border-gray-800 shadow-sm rounded-sm overflow-hidden">
          <div className="bg-[#f8f9fa] dark:bg-[#0d1117] border-b border-[#eee] dark:border-gray-800 px-2.5 md:px-5 py-4">
            <h3 className={titleClass}>Famous Weddings</h3>
          </div>
          <div className="px-2 py-3.5 md:p-5 flex flex-col gap-3.5 w-full">
            {displayWeddings.map((item, index) => (
              <RelationshipItem
                key={`wedding-${index}`}
                item={item}
              />
            ))}
          </div>
        </div>

        {/* Famous Divorces Column */}
        <div className="bg-white dark:bg-[#161b22] border border-[#eee] dark:border-gray-800 shadow-sm rounded-sm overflow-hidden">
          <div className="bg-[#f8f9fa] dark:bg-[#0d1117] border-b border-[#eee] dark:border-gray-800 px-2.5 md:px-5 py-4">
            <h3 className={titleClass}>Famous Divorces</h3>
          </div>
          <div className="px-2 py-3.5 md:p-5 flex flex-col gap-3.5 w-full">
            {displayDivorces.map((item, index) => (
              <RelationshipItem
                key={`divorce-${index}`}
                item={item}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default WeddingsAndDivorces;

