// ... inside Dashboard component
const [activeTab, setActiveTab] = useState('dashboard');
const [profileView, setProfileView] = useState('list'); // 'list' or 'details'

const renderContent = () => {
  if (activeTab === 'dashboard') {
    return (
      <div className="p-8 h-full relative">
        <h2 className="text-xl font-bold text-gray-800 mb-8">Dashboard</h2>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h3 className="text-2xl font-semibold text-gray-800 mb-2">Welcome to NSDL</h3>
          <p className="text-gray-500 text-sm">Banking made easy - JUST IN A JIFFY ·</p>
        </div>
      </div>
    );
  }

  if (activeTab === 'userRequest') {
    return profileView === 'list' ? (
      <UserRequest onViewDetails={() => setProfileView('details')} />
    ) : (
      <ProfileDetails onBack={() => setProfileView('list')} />
    );
  }
};