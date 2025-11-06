// Client-safe utility functions for tools
// For server-side tool loading, use lib/tools-server.ts instead

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    'software': 'Software',
    'data': 'Data',
    'reagents': 'Reagents',
    'lab-tools': 'Laboratory Tools',
    'organisms': 'Model Organisms',
    'open-source-software': 'Open Source Software',
    'all': 'All Categories',
  };
  return labels[category] || category;
}
