// Add this at the top of the file
export const dynamic = 'force-dynamic';
import AiArticleForm from './aiArticleForm';

export const metadata = {
  title: 'Post an Article powered by AI | Varunam',
  description: 'Write and publish insightful articles directly to the Varunam community blog.',
  keywords: ['Varunam article post', 'submit blog', 'write for Varunam', 'educational content'],
  openGraph: {
    title: 'Post Your Article powered by AI | Varunam',
    description: 'Share your knowledge by submitting an article to Varunam’s educational blog.',
    type: 'website',
  },
};

export default function Page() {
  return <AiArticleForm />;
}
