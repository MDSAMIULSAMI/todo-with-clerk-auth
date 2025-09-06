import { 
  CheckCircleIcon, 
  ClockIcon, 
  FireIcon, 
  TrophyIcon 
} from '@heroicons/react/24/outline';

const TodoStats = ({ todos }) => {
  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.completed).length;
  const activeTodos = totalTodos - completedTodos;
  const completionRate = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;
  
  // Calculate today's completed todos
  const today = new Date().toDateString();
  const todayCompleted = todos.filter(todo => 
    todo.completed && new Date(todo.createdAt).toDateString() === today
  ).length;

  const stats = [
    {
      name: 'Total Tasks',
      value: totalTodos,
      icon: ClockIcon,
      color: 'text-blue-600 bg-blue-100',
      change: `${activeTodos} active`
    },
    {
      name: 'Completed',
      value: completedTodos,
      icon: CheckCircleIcon,
      color: 'text-green-600 bg-green-100',
      change: `${completionRate}% completion rate`
    },
    {
      name: 'Today\'s Progress',
      value: todayCompleted,
      icon: FireIcon,
      color: 'text-orange-600 bg-orange-100',
      change: 'tasks completed today'
    },
    {
      name: 'Productivity',
      value: completionRate + '%',
      icon: TrophyIcon,
      color: 'text-purple-600 bg-purple-100',
      change: 'overall completion'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.name} className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <p className="text-sm text-gray-500 mt-1">{stat.change}</p>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TodoStats;