'use client';

export default function ContactInfo() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="text-sm font-semibold text-gray-900 mb-3">Contact</h3>
      <p className="text-sm text-gray-600 mb-3">
        For inquiries about licensing, technical details, or commercial availability:
      </p>
      <p className="text-sm text-gray-600">
        Michael Perham
        <br />
        Director, Innovations & External Relations
        <br />
        Janelia Research Campus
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
  );
}
