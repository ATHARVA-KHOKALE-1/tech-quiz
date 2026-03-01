export function getStats(quizHistory) {
  if (!quizHistory || quizHistory.length === 0) {
    return {
      totalAttempts: 0,
      avgAccuracy: 0,
      avgTime: 0,
      topicAccuracy: {},
      recentTrend: [],
      strongTopics: [],
      weakTopics: []
    };
  }

  const totalAttempts = quizHistory.length;
  
  // Calculate average accuracy
  const avgAccuracy = Math.round(
    quizHistory.reduce((sum, quiz) => sum + quiz.percentage, 0) / totalAttempts
  );

  // Calculate average time per question
  const totalQuestions = quizHistory.reduce((sum, quiz) => sum + quiz.total, 0);
  const totalTime = quizHistory.reduce((sum, quiz) => sum + quiz.timeSpent, 0);
  const avgTime = totalQuestions > 0 ? Math.round(totalTime / totalQuestions) : 0;

  // Calculate topic-wise accuracy
  const topicStats = {};
  quizHistory.forEach(quiz => {
    if (!topicStats[quiz.topic]) {
      topicStats[quiz.topic] = { total: 0, correct: 0, attempts: 0 };
    }
    topicStats[quiz.topic].total += quiz.total;
    topicStats[quiz.topic].correct += quiz.score;
    topicStats[quiz.topic].attempts += 1;
  });

  const topicAccuracy = {};
  Object.keys(topicStats).forEach(topic => {
    topicAccuracy[topic] = Math.round(
      (topicStats[topic].correct / topicStats[topic].total) * 100
    );
  });

  // Get recent trend (last 7 quizzes)
  const recentTrend = quizHistory.slice(0, 7).reverse().map((quiz, index) => ({
    day: index + 1,
    accuracy: quiz.percentage,
    topic: quiz.topic
  }));

  // Identify strong and weak topics
  const sortedTopics = Object.entries(topicAccuracy)
    .sort(([, a], [, b]) => b - a);
  
  const strongTopics = sortedTopics.filter(([, acc]) => acc >= 70).map(([topic]) => topic);
  const weakTopics = sortedTopics.filter(([, acc]) => acc < 70).map(([topic]) => topic);

  return {
    totalAttempts,
    avgAccuracy,
    avgTime,
    topicAccuracy,
    recentTrend,
    strongTopics,
    weakTopics
  };
}

export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
}

export function getTopicName(topicId) {
  const topicNames = {
    'dsa': 'DSA & Algorithms',
    'javascript': 'JavaScript',
    'react': 'React',
    'dbms': 'DBMS & SQL',
    'html-css': 'HTML & CSS',
    'mixed': 'Mixed Topics'
  };
  return topicNames[topicId] || topicId;
}
