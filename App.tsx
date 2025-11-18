
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Opportunity, RedditPost } from './types';
import { TARGET_SUBREDDITS, REFRESH_INTERVAL_MS, MAX_OPPORTUNITIES } from './constants';
import { fetchPosts } from './services/redditService';
import { analyzePost } from './services/geminiService';
import Header from './components/Header';
import OpportunityCard from './components/OpportunityCard';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const seenIds = useRef<Set<string>>(new Set());

  const huntForOpportunities = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    console.log("--- Starting Scour Cycle ---");

    try {
      const posts = await fetchPosts(TARGET_SUBREDDITS);
      const newPosts = posts.filter(post => !seenIds.current.has(post.data.id));

      if (newPosts.length === 0) {
        console.log("No new posts found.");
        setIsLoading(false);
        setLastUpdated(new Date());
        return;
      }

      const analysisPromises = newPosts.map(async (post: RedditPost) => {
        seenIds.current.add(post.data.id);
        console.log(`Analyzing: ${post.data.title.substring(0, 40)}...`);
        const summary = await analyzePost(post.data.title, post.data.selftext, post.data.subreddit);
        
        if (summary && !summary.includes("SKIP") && summary.length > 5) {
          console.log(` -> HIT! ${summary}`);
          return {
            id: post.data.id,
            source: post.data.subreddit,
            title: post.data.title,
            link: post.data.url,
            summary: summary,
            time: new Date(post.data.created_utc * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            date: new Date(post.data.created_utc * 1000),
          };
        }
        console.log(" -> Skipped (Low value/Spam)");
        return null;
      });

      const newOpportunities = (await Promise.all(analysisPromises))
          .filter((opp): opp is Opportunity => opp !== null)
          .sort((a, b) => b.date.getTime() - a.date.getTime());

      if (newOpportunities.length > 0) {
        setOpportunities(prev => {
            const combined = [...newOpportunities, ...prev];
            const unique = Array.from(new Map(combined.map(item => [item.id, item])).values());
            return unique.slice(0, MAX_OPPORTUNITIES);
        });
      }
    } catch (err) {
      console.error("Error during hunt:", err);
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
      setLastUpdated(new Date());
    }
  }, []);

  useEffect(() => {
    huntForOpportunities(); // Initial run
    const intervalId = setInterval(huntForOpportunities, REFRESH_INTERVAL_MS);
    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="text-gray-100 p-4 sm:p-6 font-mono min-h-screen">
      <div className="max-w-4xl mx-auto">
        <Header lastUpdated={lastUpdated} isLoading={isLoading} />

        {error && (
          <div className="bg-red-900 border border-red-700 text-red-200 p-4 rounded-lg my-4">
            <h3 className="font-bold">Error</h3>
            <p>{error}</p>
          </div>
        )}

        {opportunities.length === 0 && !isLoading && !error && (
            <div className="text-center py-16 text-gray-500">
                <p>No opportunities found yet.</p>
                <p>The AI is currently scanning sources...</p>
            </div>
        )}

        <div className="space-y-4">
          {opportunities.map(opp => (
            <OpportunityCard key={opp.id} opportunity={opp} />
          ))}
        </div>
        
        {isLoading && opportunities.length === 0 && (
          <div className="flex justify-center items-center py-20">
            <LoadingSpinner />
          </div>
        )}

      </div>
    </div>
  );
};

export default App;
