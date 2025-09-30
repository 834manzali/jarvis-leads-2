import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Target,
  Calendar,
  DollarSign,
  Activity
} from 'lucide-react';

export function AnalyticsPage() {
  const stats = {
    totalLeads: 1247,
    leadsGrowth: 12.5,
    conversion: 26.8,
    conversionGrowth: 3.2,
    avgCost: 18.4,
    costChange: -5.1,
    revenue: 245600,
    revenueGrowth: 18.7
  };

  const projects = [
    { name: 'Кловер', leads: 1247, conversion: 26.8, cost: 18.4, revenue: 245600 }
  ];

  const sources = [
    { name: 'Instagram', leads: 485, percentage: 38.9, color: 'bg-pink-500' },
    { name: 'VK', leads: 374, percentage: 30.0, color: 'bg-blue-500' },
    { name: 'Telegram', leads: 249, percentage: 20.0, color: 'bg-cyan-500' },
    { name: 'Facebook', leads: 139, percentage: 11.1, color: 'bg-blue-600' }
  ];

  const weeklyData = [
    { day: 'Пн', leads: 45, cost: 830 },
    { day: 'Вт', leads: 52, cost: 960 },
    { day: 'Ср', leads: 38, cost: 700 },
    { day: 'Чт', leads: 61, cost: 1125 },
    { day: 'Пт', leads: 47, cost: 865 },
    { day: 'Сб', leads: 33, cost: 610 },
    { day: 'Вс', leads: 29, cost: 535 }
  ];

  const maxLeads = Math.max(...weeklyData.map(d => d.leads));

  return (
    <div className="space-y-6">
      {/* Key metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-900/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span className="text-sm text-blue-600 dark:text-blue-400">Всего лидов</span>
              </div>
              <Badge className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                +{stats.leadsGrowth}%
              </Badge>
            </div>
            <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
              {stats.totalLeads.toLocaleString('ru-RU')}
            </p>
            <p className="text-xs text-blue-600/70 dark:text-blue-400/70">За последние 30 дней</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-950/20 dark:to-green-900/20 border-green-200 dark:border-green-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-green-600 dark:text-green-400" />
                <span className="text-sm text-green-600 dark:text-green-400">Конверсия</span>
              </div>
              <Badge className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                +{stats.conversionGrowth}%
              </Badge>
            </div>
            <p className="text-2xl font-bold text-green-700 dark:text-green-300">
              {stats.conversion}%
            </p>
            <p className="text-xs text-green-600/70 dark:text-green-400/70">Средняя за месяц</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-950/20 dark:to-orange-900/20 border-orange-200 dark:border-orange-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                <span className="text-sm text-orange-600 dark:text-orange-400">Стоимость лида</span>
              </div>
              <Badge className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                {stats.costChange}%
              </Badge>
            </div>
            <p className="text-2xl font-bold text-orange-700 dark:text-orange-300">
              {stats.avgCost} ₽
            </p>
            <p className="text-xs text-orange-600/70 dark:text-orange-400/70">Средняя цена</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-950/20 dark:to-purple-900/20 border-purple-200 dark:border-purple-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                <span className="text-sm text-purple-600 dark:text-purple-400">Выручка</span>
              </div>
              <Badge className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                +{stats.revenueGrowth}%
              </Badge>
            </div>
            <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">
              {stats.revenue.toLocaleString('ru-RU')} ₽
            </p>
            <p className="text-xs text-purple-600/70 dark:text-purple-400/70">За месяц</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly performance chart */}
        <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm border-border/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Динамика за неделю
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {weeklyData.map((day, index) => (
                <div key={day.day} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{day.day}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-muted-foreground">{day.leads} лидов</span>
                      <span className="text-muted-foreground">{day.cost} ₽</span>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(day.leads / maxLeads) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Traffic sources */}
        <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm border-border/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              Источники трафика
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sources.map((source) => (
                <div key={source.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${source.color}`} />
                      <span className="font-medium">{source.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{source.leads}</div>
                      <div className="text-sm text-muted-foreground">{source.percentage}%</div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${source.color}`}
                      style={{ width: `${source.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Project performance */}
      <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm border-border/20">
        <CardHeader>
          <CardTitle>Производительность проектов</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {projects.map((project) => (
              <div
                key={project.name}
                className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-border/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-lg">{project.name}</h3>
                  <Badge className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                    Активен
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      {project.leads.toLocaleString('ru-RU')}
                    </p>
                    <p className="text-sm text-muted-foreground">Лидов</p>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {project.conversion}%
                    </p>
                    <p className="text-sm text-muted-foreground">Конверсия</p>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                      {project.cost} ₽
                    </p>
                    <p className="text-sm text-muted-foreground">За лид</p>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                      {project.revenue.toLocaleString('ru-RU')} ₽
                    </p>
                    <p className="text-sm text-muted-foreground">Выручка</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Trends and insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200 dark:border-green-800">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="font-semibold text-green-700 dark:text-green-300 mb-2">
                  Положительный тренд
                </h3>
                <p className="text-sm text-green-600 dark:text-green-400 mb-3">
                  Конверсия выросла на 3.2% за последнюю неделю. Instagram показывает лучшие результаты.
                </p>
                <div className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                  <TrendingUp className="w-3 h-3" />
                  <span>+12.5% к прошлому периоду</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                <Activity className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
                  Рекомендация
                </h3>
                <p className="text-sm text-blue-600 dark:text-blue-400 mb-3">
                  Увеличьте бюджет на Instagram и VK - они показывают лучшую конверсию.
                </p>
                <div className="flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400">
                  <Target className="w-3 h-3" />
                  <span>Потенциал роста: +25%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}