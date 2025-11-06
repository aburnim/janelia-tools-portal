'use client';

interface TagCloudProps {
  tags: string[];
}

export default function TagCloud({ tags }: TagCloudProps) {
  if (tags.length === 0) {
    return null;
  }

  return (
    <div className="sticky top-20">
      <h3 className="text-sm font-semibold text-gray-900 mb-3">Tags</h3>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-janelia-teal/10 text-janelia-teal hover:bg-janelia-teal/20 transition-colors cursor-default"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
