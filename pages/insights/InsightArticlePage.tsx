import React from 'react';
import { useParams } from 'react-router-dom';
import InsightsLayout from '../../components/insights/InsightsLayout';
import NotFound from '../NotFound';
import { getInsightBySlug } from '../../data/insights';

const InsightArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getInsightBySlug(slug) : undefined;

  if (!article) {
    return <NotFound />;
  }

  return <InsightsLayout article={article} />;
};

export default InsightArticlePage;
