import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <div className="h-8 w-8 bg-janelia-gradient rounded-md mr-3" />
              <span className="text-xl font-bold text-gray-900">
                Janelia Research Tools
              </span>
            </Link>
          </div>
          <div className="flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-janelia-teal font-medium transition-colors"
            >
              Tools
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-janelia-teal font-medium transition-colors"
            >
              About
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
