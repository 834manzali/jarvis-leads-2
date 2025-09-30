import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Progress } from '../components/ui/progress';
import { 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  Calendar,
  Users,
  Target,
  Menu
} from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { MobileTabNavigation } from '../components/MobileTabNavigation';
import { JarvisLeadsLogo } from '../components/JarvisLeadsLogo';
import { CreateProjectModal } from '../components/CreateProjectModal';
import { MobileMenu } from '../components/MobileMenu';
import { MobileStatsCard } from '../components/MobileStatsCard';
import { MobileCreateButton } from '../components/MobileCreateButton';
import { PullToRefresh } from '../components/PullToRefresh';

interface Project {
  id: string;
  name: string;
  status: 'active' | 'paused' | 'stopped';
  createdAt: Date;
  leadsCount: number;
  leadsTarget: number;
  budget: number;
  spent: number;
}

// Mock data
const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Кловер - Бизнес Лиды',
    status: 'active',
    createdAt: new Date('2025-01-10'),
    leadsCount: 247,
    leadsTarget: 500,
    budget: 50000,
    spent: 23400
  },
  {
    id: '2', 
    name: 'IT Стартапы',
    status: 'paused',
    createdAt: new Date('2025-01-05'),
    leadsCount: 89,
    leadsTarget: 200,
    budget: 30000,
    spent: 12800
  },
  {
    id: '3',
    name: 'Ритейл Сеть',
    status: 'active',
    createdAt: new Date('2024-12-28'),
    leadsCount: 156,
    leadsTarget: 300,
    budget: 40000,
    spent: 18900
  }
];

export function ProjectsScreen() {
  const { setCurrentScreen } = useAppStore();
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400';
      case 'paused':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'stopped':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getStatusText = (status: Project['status']) => {
    switch (status) {
      case 'active':
        return 'Активен';
      case 'paused':
        return 'Приостановлен';
      case 'stopped':
        return 'Остановлен';
      default:
        return status;
    }
  };

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('ru-RU');
  };

  const handleCreateProject = async (projectData: any) => {
    // Mock project creation
    const newProject: Project = {
      id: Date.now().toString(),
      name: projectData.name,
      status: 'active',
      createdAt: new Date(),
      leadsCount: 0,
      leadsTarget: parseInt(projectData.leadsTarget) || 100,
      budget: parseInt(projectData.budget) || 10000,
      spent: 0
    };
    
    setProjects(prev => [newProject, ...prev]);
  };

  const handleDeleteProject = (projectId: string) => {
    setProjects(prev => prev.filter(p => p.id !== projectId));
  };

  const handleRefresh = async () => {
    // Mock data refresh - in real app this would fetch from API
    await new Promise(resolve => setTimeout(resolve, 1000));
    // Could refresh project data here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      {/* Header */}
      <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-border/20 sticky top-0 z-50 pt-safe-top">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Logo */}
            <JarvisLeadsLogo size="sm" className="flex-shrink-0" />

            {/* Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <button 
                onClick={() => setCurrentScreen('projects')}
                className="text-[#ff6b35] font-medium border-b-2 border-[#ff6b35] pb-1 transition-colors"
              >
                Проекты
              </button>
              <button 
                onClick={() => setCurrentScreen('wallet')}
                className="text-muted-foreground hover:text-[#ff6b35] transition-colors"
              >
                Кошелек
              </button>
              <button 
                onClick={() => setCurrentScreen('partners')}
                className="text-muted-foreground hover:text-[#ff6b35] transition-colors"
              >
                Партнеры
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <MobileMenu />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <PullToRefresh onRefresh={handleRefresh}>
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 pb-24 md:pb-8">
        {/* Page Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-1 sm:mb-2">Мои проекты</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Управляйте вашими проектами лидогенерации</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 mb-6 sm:mb-8">
          <MobileStatsCard
            title="Всего проектов"
            value={projects.length}
            icon={Target}
            iconColor="text-[#ff6b35]"
          />
          
          <MobileStatsCard
            title="Активных"
            value={projects.filter(p => p.status === 'active').length}
            icon={Users}
            iconColor="text-green-600"
            valueColor="text-green-600"
          />
          
          <MobileStatsCard
            title="Общий прогресс"
            value={`${Math.round((projects.reduce((sum, p) => sum + p.leadsCount, 0) / projects.reduce((sum, p) => sum + p.leadsTarget, 1)) * 100)}%`}
            icon={Calendar}
            iconColor="text-blue-600"
            valueColor="text-blue-600"
          />
        </div>

        {/* Filter Bar */}
        <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-border/20 mb-6">
          <CardHeader className="pb-3 sm:pb-4">
            <div className="flex flex-col gap-3 sm:gap-4">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 flex-1">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Поиск по названию..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-10"
                  />
                </div>

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-40 h-10">
                    <SelectValue placeholder="Статус" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все</SelectItem>
                    <SelectItem value="active">Активные</SelectItem>
                    <SelectItem value="paused">Приостановленные</SelectItem>
                    <SelectItem value="stopped">Остановленные</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <MobileCreateButton
                onClick={() => setIsCreateModalOpen(true)}
                text="Создать проект"
              />
            </div>
          </CardHeader>
        </Card>

        {/* Projects List */}
        <div className="space-y-4">
          {filteredProjects.length === 0 ? (
            <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-border/20">
              <CardContent className="py-12 text-center">
                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-muted-foreground">Проекты не найдены</p>
              </CardContent>
            </Card>
          ) : (
            <>
              {/* Desktop Table Header */}
              <Card className="hidden lg:block bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-border/20">
                <CardContent className="p-4">
                  <div className="grid grid-cols-6 gap-4 text-sm font-medium text-muted-foreground">
                    <div>Название проекта</div>
                    <div>Статус</div>
                    <div>Дата создания</div>
                    <div>Лиды (прогресс)</div>
                    <div>Бюджет</div>
                    <div>Действия</div>
                  </div>
                </CardContent>
              </Card>

              {/* Project Items */}
              {filteredProjects.map((project) => (
                <Card 
                  key={project.id} 
                  className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-border/20 hover:border-border/40 transition-colors"
                >
                  <CardContent className="p-4">
                    {/* Desktop View */}
                    <div className="hidden lg:grid lg:grid-cols-6 gap-4 items-center">
                      <div>
                        <p className="font-medium text-foreground">{project.name}</p>
                      </div>
                      
                      <div>
                        <Badge className={`text-xs ${getStatusColor(project.status)}`}>
                          {getStatusText(project.status)}
                        </Badge>
                      </div>
                      
                      <div>
                        <p className="text-sm text-muted-foreground">{formatDate(project.createdAt)}</p>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>{project.leadsCount}/{project.leadsTarget}</span>
                          <span className="text-muted-foreground">
                            {Math.round((project.leadsCount / project.leadsTarget) * 100)}%
                          </span>
                        </div>
                        <Progress 
                          value={(project.leadsCount / project.leadsTarget) * 100} 
                          className="h-2"
                        />
                      </div>
                      
                      <div>
                        <p className="text-sm font-medium">{project.spent.toLocaleString('ru-RU')} ₽</p>
                        <p className="text-xs text-muted-foreground">
                          из {project.budget.toLocaleString('ru-RU')} ₽
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                          <Eye className="w-3 h-3" />
                        </Button>
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                          <Edit className="w-3 h-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                          onClick={() => handleDeleteProject(project.id)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>

                    {/* Mobile View */}
                    <div className="lg:hidden space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-foreground text-sm truncate">{project.name}</p>
                          <p className="text-xs text-muted-foreground">{formatDate(project.createdAt)}</p>
                        </div>
                        <Badge className={`text-xs whitespace-nowrap ${getStatusColor(project.status)}`}>
                          {getStatusText(project.status)}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span>Лиды: {project.leadsCount}/{project.leadsTarget}</span>
                          <span className="text-muted-foreground font-medium">
                            {Math.round((project.leadsCount / project.leadsTarget) * 100)}%
                          </span>
                        </div>
                        <Progress 
                          value={(project.leadsCount / project.leadsTarget) * 100} 
                          className="h-1.5"
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">{project.spent.toLocaleString('ru-RU')} ₽</p>
                          <p className="text-xs text-muted-foreground">
                            из {project.budget.toLocaleString('ru-RU')} ₽
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                            <Eye className="w-3 h-3" />
                          </Button>
                          <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                            onClick={() => handleDeleteProject(project.id)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </>
          )}
        </div>
        </div>
      </PullToRefresh>
      
      <MobileTabNavigation />
      
      <CreateProjectModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateProject}
      />
    </div>
  );
}