import { useQueryClient } from 'react-query';

// Centralized data service for consistent data handling across the app
export class DataService {
  // Query keys for consistent caching
  static QUERY_KEYS = {
    HABITS: 'habits',
    TODAY_HABITS: 'todayHabits',
    MOODS: 'moods',
    RECENT_MOODS: 'recentMoods',
    GOALS: 'goals',
    ACTIVE_GOALS: 'activeGoals',
    DASHBOARD_ANALYTICS: 'dashboardAnalytics',
    SOCIAL_STATS: 'socialStats',
    LEADERBOARD: 'leaderboard',
    MOTIVATION: 'motivation'
  };

  // Invalidate all related queries when data changes
  static invalidateHabitQueries(queryClient) {
    queryClient.invalidateQueries(this.QUERY_KEYS.HABITS);
    queryClient.invalidateQueries(this.QUERY_KEYS.TODAY_HABITS);
    queryClient.invalidateQueries(this.QUERY_KEYS.DASHBOARD_ANALYTICS);
    queryClient.invalidateQueries(this.QUERY_KEYS.SOCIAL_STATS);
  }

  static invalidateMoodQueries(queryClient) {
    queryClient.invalidateQueries(this.QUERY_KEYS.MOODS);
    queryClient.invalidateQueries(this.QUERY_KEYS.RECENT_MOODS);
    queryClient.invalidateQueries(this.QUERY_KEYS.DASHBOARD_ANALYTICS);
  }

  static invalidateGoalQueries(queryClient) {
    queryClient.invalidateQueries(this.QUERY_KEYS.GOALS);
    queryClient.invalidateQueries(this.QUERY_KEYS.ACTIVE_GOALS);
    queryClient.invalidateQueries(this.QUERY_KEYS.DASHBOARD_ANALYTICS);
    queryClient.invalidateQueries(this.QUERY_KEYS.SOCIAL_STATS);
  }

  static invalidateAllQueries(queryClient) {
    queryClient.invalidateQueries();
  }

  // Data transformation helpers
  static transformHabitData(habits) {
    if (!habits?.data) return [];
    return habits.data.map(habit => ({
      ...habit,
      isCompletedToday: habit.isCompletedToday || false,
      currentStreak: habit.currentStreak || 0,
      progressPercentage: habit.progressPercentage || 0
    }));
  }

  static transformMoodData(moods) {
    if (!moods?.data) return [];
    return moods.data;
  }

  static transformGoalData(goals) {
    if (!goals?.data) return [];
    return goals.data.map(goal => ({
      ...goal,
      progressPercentage: goal.progressPercentage || 0,
      daysRemaining: goal.daysRemaining || null
    }));
  }

  static transformAnalyticsData(analytics) {
    if (!analytics?.data) return {};
    return analytics.data;
  }

  // Calculate consistent stats
  static calculateHabitStats(habits) {
    const totalHabits = habits.length;
    const completedToday = habits.filter(habit => habit.isCompletedToday).length;
    const completionRate = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0;
    const totalStreak = habits.reduce((sum, habit) => sum + (habit.currentStreak || 0), 0);
    const averageStreak = totalHabits > 0 ? Math.round(totalStreak / totalHabits) : 0;
    const longestStreak = Math.max(...habits.map(habit => habit.streak?.longest || 0), 0);

    return {
      totalHabits,
      completedToday,
      completionRate,
      averageStreak,
      longestStreak,
      totalStreak
    };
  }

  static calculateMoodStats(moods) {
    const totalEntries = moods.length;
    const averageMood = totalEntries > 0 ? 
      Math.round(moods.reduce((sum, mood) => sum + mood.moodScore, 0) / totalEntries * 10) / 10 : 0;
    const averageEnergy = totalEntries > 0 ? 
      Math.round(moods.reduce((sum, mood) => sum + mood.energy, 0) / totalEntries * 10) / 10 : 0;
    const averageStress = totalEntries > 0 ? 
      Math.round(moods.reduce((sum, mood) => sum + mood.stress, 0) / totalEntries * 10) / 10 : 0;

    return {
      totalEntries,
      averageMood,
      averageEnergy,
      averageStress
    };
  }

  static calculateGoalStats(goals) {
    const totalGoals = goals.length;
    const activeGoals = goals.filter(goal => goal.status === 'active').length;
    const completedGoals = goals.filter(goal => goal.status === 'completed').length;
    const averageProgress = totalGoals > 0 ? 
      Math.round(goals.reduce((sum, goal) => sum + (goal.progressPercentage || 0), 0) / totalGoals) : 0;

    return {
      totalGoals,
      activeGoals,
      completedGoals,
      averageProgress
    };
  }
}

export default DataService;
