import React from 'react';
import usePWAInstall from '../hooks/usePWAInstall';

const PWAInstallButton: React.FC = () => {
  const { isInstallable, isAppInstalled, installPWA } = usePWAInstall();
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    // Show the button after a delay to prevent immediate popup
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleInstallClick = async () => {
    const installed = await installPWA();
    if (installed) {
      // Hide the button after successful installation
      setIsVisible(false);
    }
  };

  // Don't show the button if the app is already installed or not installable
  if (isAppInstalled || !isInstallable || !isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="bg-white shadow-lg rounded-lg p-4 max-w-xs">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <img src="/logo192.png" alt="App Logo" className="h-12 w-12 rounded-full" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-gray-900">Install App</h3>
            <p className="text-xs text-gray-500">Add to your home screen for quick access</p>
          </div>
          <div className="ml-4 flex-shrink-0">
            <button
              onClick={handleInstallClick}
              className="bg-blue-600 text-white px-3 py-1.5 rounded-md text-sm font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Install
            </button>
          </div>
          <div className="ml-2">
            <button
              onClick={() => setIsVisible(false)}
              className="text-gray-400 hover:text-gray-500 focus:outline-none"
              aria-label="Dismiss"
            >
              <span className="sr-only">Dismiss</span>
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PWAInstallButton;
