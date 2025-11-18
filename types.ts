
export interface Opportunity {
  id: string;
  source: string;
  title: string;
  link: string;
  summary: string;
  time: string;
  date: Date;
}

export interface RedditPost {
  kind: string;
  data: {
    id: string;
    subreddit: string;
    title: string;
    selftext: string;
    url: string;
    created_utc: number;
  };
}
