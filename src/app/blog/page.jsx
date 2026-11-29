import BlogContent from './BlogContent';

export const metadata = {
  title: 'Varunam Blog | Insights, Education & More',
  description: 'Read the latest blog posts from Varunam covering education, motivation, personal growth, and tech insights — created by and for passionate learners.',
  keywords: ['Varunam blog', 'education articles', 'learning tips', 'student resources', 'blog by Aditya Raj'],
  openGraph: {
    title: 'Varunam Blog – Educational Articles & Stories',
    description: 'Explore a collection of thought-provoking blog posts from the Varunam platform. Learn, grow, and stay inspired.',
    siteName: 'Varunam',
    type: 'website',
  },
};

export default function BlogPage() {
  return <BlogContent />;
}