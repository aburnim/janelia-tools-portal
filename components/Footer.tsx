export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">
              Janelia Research Campus
            </h3>
            <p className="text-sm text-gray-600">
              HHMI Janelia Research Campus is a leading scientific research facility
              dedicated to discovery and innovation in the life sciences.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Contact</h3>
            <p className="text-sm text-gray-600">
              Michael Perham
              <br />
              Director, Innovations & External Relations
              <br />
              <a
                href="mailto:innovation@janelia.hhmi.org"
                className="text-janelia-teal hover:underline"
              >
                innovation@janelia.hhmi.org
              </a>
              <br />
              571-209-4362
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Resources</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>
                <a
                  href="https://www.janelia.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-janelia-teal transition-colors"
                >
                  Janelia Home
                </a>
              </li>
              <li>
                <a
                  href="https://www.janelia.org/open-science/overview"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-janelia-teal transition-colors"
                >
                  Open Science
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Howard Hughes Medical Institute. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
