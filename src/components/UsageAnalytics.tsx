import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Clock, 
  MessageSquare, 
  Zap, 
  TrendingUp, 
  Download, 
  Upload, 
  RotateCcw,
  Calendar,
  Globe,
  Mic
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { analyticsService } from '../services/analyticsService';
import { notificationService } from '../services/notificationService';

interface UsageAnalyticsProps {
  className?: string;
}

export function UsageAnalytics({ className }: UsageAnalyticsProps) {
  const [stats, setStats] = useState(analyticsService.getStats());
  const [summary, setSummary] = useState(analyticsService.getSummary());

  useEffect(() => {
    // Обновляем данные при загрузке компонента
    refreshStats();
  }, []);

  const refreshStats = () => {
    setStats(analyticsService.getStats());
    setSummary(analyticsService.getSummary());
  };

  const formatTime = (milliseconds: number) => {
    const hours = Math.floor(milliseconds / (1000 * 60 * 60));
    const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
      return `${hours}ч ${minutes}м`;
    }
    return `${minutes}м`;
  };

  const formatDate = (date: Date | string) => {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short'
    });
  };

  const handleExport = () => {
    try {
      const dataStr = analyticsService.exportStats();
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `jarvis-stats-${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      
      URL.revokeObjectURL(url);
      
      notificationService.success(
        'Экспорт завершен', 
        'Статистика успешно экспортирована'
      );
    } catch (error) {
      notificationService.error(
        'Ошибка экспорта', 
        'Не удалось экспортировать статистику'
      );
    }
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const content = e.target?.result as string;
            const success = analyticsService.importStats(content);
            
            if (success) {
              refreshStats();
              notificationService.success(
                'Импорт завершен', 
                'Статистика успешно импортирована'
              );
            } else {
              notificationService.error(
                'Ошибка импорта', 
                'Неверный формат файла статистики'
              );
            }
          } catch (error) {
            notificationService.error(
              'Ошибка импорта', 
              'Не удалось прочитать файл статистики'
            );
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleReset = () => {
    if (confirm('Вы уверены, что хотите сбросить всю статистику? Это действие нельзя отменить.')) {
      analyticsService.resetStats();
      refreshStats();
      notificationService.warning(
        'Статистика сброшена', 
        'Вся статистика использования была очищена'
      );
    }
  };

  // Подготовка данных для графиков
  const dailyChartData = stats.dailyStats.slice(-7).map(stat => ({
    date: formatDate(stat.date),
    sessions: stat.sessions,
    messages: stat.messages,
    timeSpent: Math.round(stat.timeSpent / (1000 * 60)) // в минутах
  }));

  const modeUsageData = Object.entries(stats.modes).map(([mode, data]) => ({
    mode: mode === 'ai-browser' ? 'AI Browser' : mode === 'google' ? 'Google' : 'Ask',
    usage: data.usage,
    timeSpent: Math.round(data.timeSpent / (1000 * 60))
  }));

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Заголовок и действия */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Аналитика использования</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Статистика вашего взаимодействия с Jarvis
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleImport}>
            <Upload className="h-4 w-4 mr-2" />
            Импорт
          </Button>
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Экспорт
          </Button>
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Сброс
          </Button>
        </div>
      </div>

      {/* Основные метрики */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Calendar className="h-4 w-4 text-blue-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Всего сессий</p>
                <p className="text-xl font-medium">{stats.totalSessions}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <Clock className="h-4 w-4 text-green-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Общее время</p>
                <p className="text-xl font-medium">{formatTime(stats.totalTimeSpent)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/10 rounded-lg">
                <MessageSquare className="h-4 w-4 text-purple-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Всего сообщений</p>
                <p className="text-xl font-medium">{stats.chats.totalMessages}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-500/10 rounded-lg">
                <Zap className="h-4 w-4 text-orange-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Quick Actions</p>
                <p className="text-xl font-medium">{stats.quickActions.totalUsage}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Детальная аналитика */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Обзор</TabsTrigger>
          <TabsTrigger value="activity">Активность</TabsTrigger>
          <TabsTrigger value="modes">Режимы</TabsTrigger>
          <TabsTrigger value="details">Детали</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Активность за неделю</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={dailyChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip 
                      labelFormatter={(label) => `Дата: ${label}`}
                      formatter={(value, name) => [
                        value,
                        name === 'sessions' ? 'Сессии' : 
                        name === 'messages' ? 'Сообщения' : 'Время (мин)'
                      ]}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="sessions" 
                      stroke="#8884d8" 
                      strokeWidth={2}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="messages" 
                      stroke="#82ca9d" 
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Использование режимов</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={modeUsageData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="mode" />
                    <YAxis />
                    <Tooltip 
                      formatter={(value, name) => [
                        value,
                        name === 'usage' ? 'Использований' : 'Время (мин)'
                      ]}
                    />
                    <Bar dataKey="usage" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Средние показатели
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Сессий в день</span>
                  <span className="text-sm font-medium">
                    {summary.avgSessionsPerDay.toFixed(1)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Время в день</span>
                  <span className="text-sm font-medium">
                    {formatTime(summary.avgTimePerDay)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Время за сессию</span>
                  <span className="text-sm font-medium">
                    {formatTime(summary.avgTimePerSession)}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Mic className="h-4 w-4" />
                  Голосовые сообщения
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-center">
                  <div className="text-2xl font-medium">
                    {summary.voiceUsagePercent.toFixed(0)}%
                  </div>
                  <div className="text-sm text-muted-foreground">
                    от всех сообщений
                  </div>
                </div>
                <Progress value={summary.voiceUsagePercent} className="mt-2" />
                <div className="text-xs text-muted-foreground text-center">
                  {stats.chats.voiceMessages} из {stats.chats.totalMessages} сообщений
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Браузер
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Вкладок создано</span>
                  <span className="text-sm font-medium">{stats.browser.totalTabs}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Навигаций</span>
                  <span className="text-sm font-medium">{stats.browser.totalNavigations}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Закладок</span>
                  <span className="text-sm font-medium">{stats.browser.favoritesSaved}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Ежедневная активность</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dailyChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value, name) => [
                      value,
                      name === 'sessions' ? 'Сессии' : 
                      name === 'messages' ? 'Сообщения' : 'Время (мин)'
                    ]}
                  />
                  <Bar dataKey="sessions" fill="#8884d8" name="Сессии" />
                  <Bar dataKey="messages" fill="#82ca9d" name="Сообщения" />
                  <Bar dataKey="timeSpent" fill="#ffc658" name="Время (мин)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="modes" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {Object.entries(stats.modes).map(([mode, data]) => (
              <Card key={mode}>
                <CardHeader>
                  <CardTitle className="text-base capitalize">
                    {mode === 'ai-browser' ? 'AI Browser' : mode === 'google' ? 'Google' : 'Ask'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Использований</span>
                    <span className="text-sm font-medium">{data.usage}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Общее время</span>
                    <span className="text-sm font-medium">{formatTime(data.timeSpent)}</span>
                  </div>
                  {data.usage > 0 && (
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Среднее время</span>
                      <span className="text-sm font-medium">
                        {formatTime(data.timeSpent / data.usage)}
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="details" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Статистика чатов</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Всего чатов</span>
                  <span className="text-sm font-medium">{stats.chats.totalChats}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Всего сообщений</span>
                  <span className="text-sm font-medium">{stats.chats.totalMessages}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Голосовых сообщений</span>
                  <span className="text-sm font-medium">{stats.chats.voiceMessages}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Текстовых сообщений</span>
                  <span className="text-sm font-medium">{stats.chats.textMessages}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Средняя длина</span>
                  <span className="text-sm font-medium">
                    {Math.round(stats.chats.averageMessageLength)} символов
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Всего использований</span>
                  <span className="text-sm font-medium">{stats.quickActions.totalUsage}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Создано действий</span>
                  <span className="text-sm font-medium">{stats.quickActions.customActionsCreated}</span>
                </div>
                {stats.quickActions.mostUsedAction && (
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Популярное действие</span>
                    <Badge variant="outline" className="text-xs">
                      {stats.quickActions.mostUsedAction}
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Период использования</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Первый запуск</span>
                <span className="text-sm font-medium">
                  {stats.firstLaunch.toLocaleDateString('ru-RU')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Последний запуск</span>
                <span className="text-sm font-medium">
                  {stats.lastLaunch.toLocaleDateString('ru-RU')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Дней использования</span>
                <span className="text-sm font-medium">{summary.totalDays}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Самый активный день</span>
                <span className="text-sm font-medium">{summary.mostActiveDay}</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}