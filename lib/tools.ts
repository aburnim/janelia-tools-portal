import { Tool } from './types';
import toolsData from '@/data/tools.json';

export function getAllTools(): Tool[] {
  return toolsData as Tool[];
}

export function getToolById(id: string): Tool | undefined {
  return getAllTools().find((tool) => tool.id === id);
}

export function getRelatedTools(currentTool: Tool, limit: number = 3): Tool[] {
  const allTools = getAllTools();

  // Filter out current tool and calculate similarity score based on shared tags
  const scoredTools = allTools
    .filter((tool) => tool.id !== currentTool.id)
    .map((tool) => {
      const sharedTags = tool.tags.filter((tag) =>
        currentTool.tags.includes(tag)
      );
      const categoryMatch = tool.category === currentTool.category ? 1 : 0;
      return {
        tool,
        score: sharedTags.length + categoryMatch,
      };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scoredTools.slice(0, limit).map((item) => item.tool);
}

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
