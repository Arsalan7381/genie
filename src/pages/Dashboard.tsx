import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Upload, 
  Brain, 
  HelpCircle, 
  MessageSquare,
  BookOpen,
  Target,
  Calendar,
  TrendingUp,
  FileText,
  Clock,
  Star
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';

const Dashboard: React.FC = () => {
  const recentUploads = [
    { id: '1', title: 'Calculus Notes - Chapter 5', type: 'pdf', date: '2 hours ago', progress: 85 },
    { id: '2', title: 'Biology Textbook', type: 'document', date: '1 day ago', progress: 60 },
    { id: '3', title: 'History Essay Draft', type: 'document', date: '3 days ago', progress: 100 },
  ];

  const quickActions = [
    { title: 'Upload Document', icon: Upload, route: '/upload', color: 'bg-teal-500', description: 'Add new study material' },
    { title: 'Start Quiz', icon: HelpCircle, route: '/quiz', color: 'bg-indigo-500', description: 'Test your knowledge' },
    { title: 'Study Flashcards', icon: Brain, route: '/flashcards', color: 'bg-purple-500', description: 'Review with spaced repetition' },
    { title: 'Ask Tutor', icon: MessageSquare, route: '/tutor', color: 'bg-green-500', description: 'Get AI-powered help' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome back, Alex!</h1>
          <p className="text-gray-600 text-lg">Ready to continue your learning journey?</p>
        </div>

        {/* Hero Card */}
        <Card className="p-8 mb-8 bg-gradient-to-r from-teal-500 to-indigo-600">
          <div className="flex flex-col lg:flex-row items-center justify-between text-white">
            <div className="mb-6 lg:mb-0">
              <h2 className="text-2xl font-bold mb-2">Continue Studying</h2>
              <p className="text-teal-100 mb-4">Pick up where you left off with Calculus Notes</p>
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-teal-600"
              >
                <BookOpen className="w-4 h-4 mr-2" />
                Resume Study
              </Button>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mb-4">
                <BookOpen className="w-10 h-10" />
              </div>
              <div className="text-sm text-teal-100">Last studied 2h ago</div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Progress Section */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Your Progress</h3>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <Target className="w-6 h-6 text-teal-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">7</div>
                  <div className="text-sm text-gray-500">Day Streak</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <Star className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">89%</div>
                  <div className="text-sm text-gray-500">Mastery Score</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">24</div>
                  <div className="text-sm text-gray-500">Topics Mastered</div>
                </div>
              </div>

              {/* Subject Progress */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Mathematics</span>
                    <span className="text-sm text-gray-500">85%</span>
                  </div>
                  <ProgressBar progress={85} showLabel={false} />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Biology</span>
                    <span className="text-sm text-gray-500">72%</span>
                  </div>
                  <ProgressBar progress={72} showLabel={false} color="indigo" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">History</span>
                    <span className="text-sm text-gray-500">91%</span>
                  </div>
                  <ProgressBar progress={91} showLabel={false} color="green" />
                </div>
              </div>
            </Card>
          </div>

          {/* Recent Activity */}
          <div>
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Uploads</h3>
              <div className="space-y-4">
                {recentUploads.map((upload) => (
                  <div key={upload.id} className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-gray-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {upload.title}
                      </p>
                      <p className="text-xs text-gray-500 flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {upload.date}
                      </p>
                      <div className="mt-2">
                        <ProgressBar 
                          progress={upload.progress} 
                          showLabel={false}
                          className="h-1"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="ghost" className="w-full mt-4 text-teal-600">
                View All Uploads
              </Button>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link key={index} to={action.route}>
                  <Card className="p-6 text-center group">
                    <div className={`w-16 h-16 ${action.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{action.title}</h4>
                    <p className="text-sm text-gray-500">{action.description}</p>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;