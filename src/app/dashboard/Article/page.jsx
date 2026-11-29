// Add this at the top of the file
export const dynamic = 'force-dynamic';
import ArticleForm from './ArticleForm';

export const metadata = {
  title: 'Post an Article | Varunam',
  description: 'Write and publish insightful articles directly to the Varunam community blog.',
  keywords: ['Varunam article post', 'submit blog', 'write for Varunam', 'educational content'],
  openGraph: {
    title: 'Post Your Article | Varunam',
    description: 'Share your knowledge by submitting an article to Varunam’s educational blog.',
    type: 'website',
  },
};

export default function Page() {
  return <ArticleForm />;
}
