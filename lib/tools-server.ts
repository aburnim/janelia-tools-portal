import { Tool } from './types';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { cache } from 'react';

// Server-only functions for reading markdown files
// Cache the getAllTools function to avoid re-reading files on every request
export const getAllTools = cache((): Tool[] => {
  const toolsDirectory = path.join(process.cwd(), 'content/tools');

  // Check if directory exists, if not return empty array
  if (!fs.existsSync(toolsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(toolsDirectory);
  const tools: Tool[] = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const id = fileName.replace(/\.md$/, '');
      const fullPath = path.join(toolsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      return {
        id,
        title: data.title,
        shortDescription: data.shortDescription,
        fullDescription: content.trim(),
        category: data.category,
        image: data.image,
        authors: data.authors || [],
        license: data.license,
        datePublished: data.datePublished,
        dateUpdated: data.dateUpdated,
        links: data.links || {},
        tags: data.tags || [],
        specifications: data.specifications || [],
        patentStatus: data.patentStatus,
        contactReference: data.contactReference,
        commercial: data.commercial,
      } as Tool;
    });

  return tools;
});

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
