const schemes = [
  { name: 'PM-KISAN', desc: '₹6,000/year income support', link: '#' },
  { name: 'PMFBY', desc: 'Crop insurance coverage', link: '#' },
  { name: 'PMKSY', desc: 'Drip irrigation subsidy', link: '#' },
  { name: 'PKVY', desc: 'Organic farming support', link: '#' },
  { name: 'RKVY', desc: 'Infrastructure projects', link: '#' }
];

export default function SchemesSidebar() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6 h-fit border border-green-100">
      <h3 className="text-xl font-bold text-gray-800 mb-6 border-b border-gray-200 pb-4">
        📋 Government Schemes
      </h3>
      <div className="space-y-4">
        {schemes.map((scheme, i) => (
          <div key={i} className="group">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-semibold text-lg text-green-800">{scheme.name}</h4>
              <a href={scheme.link} className="text-green-500 hover:text-green-600 font-medium text-sm">
                Apply →
              </a>
            </div>
            <p className="text-gray-600 text-sm">{scheme.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
