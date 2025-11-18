
import { RedditPost } from '../types';

export const fetchPosts = async (subreddits: string[]): Promise<RedditPost[]> => {
  const combinedSubreddits = subreddits.join('+');
  const url = `https://www.reddit.com/r/${combinedSubreddits}/new.json?limit=20`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch from Reddit: ${response.statusText}`);
    }
    const data = await response.json();
    return data.data.children as RedditPost[];
  } catch (error) {
    console.error("Error fetching Reddit posts:", error);
    throw error;
  }
};
