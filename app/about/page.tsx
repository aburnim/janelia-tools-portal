import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About | Janelia Research Tools Portal',
  description:
    'Learn about the Janelia Research Campus tools and innovations portal. Discover how we share cutting-edge research tools with the scientific community.',
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-janelia-gradient text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">About This Portal</h1>
          <p className="text-xl text-white/90">
            Sharing scientific innovations to accelerate discovery worldwide
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">
          <div className="bg-janelia-teal/5 border-l-4 border-janelia-teal p-6 mb-8">
            <p className="text-xl italic text-gray-700 mb-0">
              &ldquo;As tool builders, we can only have impact if other people use our
              tools.&rdquo;
            </p>
            <p className="text-sm text-gray-600 mt-2">
              — Gerry Rubin, Executive Director, Janelia Research Campus
            </p>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-gray-600 mb-6">
            The Janelia Research Campus is committed to open science and making our
            research tools and innovations accessible to scientists worldwide. This
            portal serves as a comprehensive directory of the scientific tools,
            datasets, and resources we&apos;ve developed to advance life sciences
            research.
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">
            What You&apos;ll Find Here
          </h2>
          <p className="text-gray-600 mb-6">
            Our portal organizes resources into six primary categories:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-janelia-teal mb-3">
                Imaging Instrumentation
              </h3>
              <p className="text-gray-600 text-sm">
                Advanced microscopy and imaging equipment designed for cutting-edge
                biological research.
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-janelia-teal mb-3">
                Laboratory Tools
              </h3>
              <p className="text-gray-600 text-sm">
                Specialized research equipment and instruments developed for precision
                experimental work.
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-janelia-teal mb-3">
                Reagents
              </h3>
              <p className="text-gray-600 text-sm">
                Chemical and biological materials essential for life sciences research.
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-janelia-teal mb-3">
                Open Source Software
              </h3>
              <p className="text-gray-600 text-sm">
                Community-accessible computational tools for data analysis and
                visualization.
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-janelia-teal mb-3">
                Model Organisms
              </h3>
              <p className="text-gray-600 text-sm">
                Biological specimens and strains developed for experimental research.
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-janelia-teal mb-3">Data</h3>
              <p className="text-gray-600 text-sm">
                Research datasets and databases shared openly with the scientific
                community.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Accessing Our Tools
          </h2>
          <p className="text-gray-600 mb-6">
            Many of our tools are available through various licensing arrangements,
            from open-source software to commercial partnerships. Each tool page
            provides specific information about availability, licensing, and how to
            access or purchase the technology.
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">Contact Us</h2>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
            <p className="text-gray-600 mb-4">
              For questions about licensing, partnerships, or accessing our tools and
              innovations, please contact:
            </p>
            <div className="text-gray-700">
              <p className="font-semibold">Michael Perham</p>
              <p>Director, Innovations & External Relations</p>
              <p className="mt-2">
                <a
                  href="mailto:innovation@janelia.hhmi.org"
                  className="text-janelia-teal hover:underline"
                >
                  innovation@janelia.hhmi.org
                </a>
              </p>
              <p>571-209-4362</p>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              About Janelia Research Campus
            </h2>
            <p className="text-gray-600">
              The Janelia Research Campus is a scientific research facility operated by
              the Howard Hughes Medical Institute (HHMI). We bring together researchers
              from diverse disciplines to tackle some of the most challenging problems
              in the life sciences, with a focus on developing new tools and techniques
              that can be shared with the broader scientific community.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
