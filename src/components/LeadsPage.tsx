import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Search, 
  Download, 
  Filter, 
  Users, 
  Phone, 
  Mail, 
  MapPin,
  Calendar,
  Star,
  Eye
} from 'lucide-react';

interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  location: string;
  source: string;
  project: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted';
  rating: number;
  createdAt: Date;
}

// Mock data
const mockLeads: Lead[] = [
  {
    id: '1',
    name: 'Александр Иванов',
    phone: '+7 (999) 123-45-67',
    email: 'alex.ivanov@email.com',
    location: 'Москва',
    source: 'Instagram',
    project: 'Кловер',
    status: 'new',
    rating: 4,
    createdAt: new Date('2025-01-15')
  },
  {
    id: '2',
    name: 'Мария Петрова',
    phone: '+7 (999) 987-65-43',
    email: 'maria.petrova@email.com',
    location: 'Санкт-Петербург',
    source: 'VK',
    project: 'Кловер',
    status: 'contacted',
    rating: 5,
    createdAt: new Date('2025-01-14')
  },
  {
    id: '3',
    name: 'Дмитрий Сидоров',
    phone: '+7 (999) 555-44-33',
    email: 'dmitry.sidorov@email.com',
    location: 'Екатеринбург',
    source: 'Telegram',
    project: 'Кловер',
    status: 'qualified',
    rating: 3,
    createdAt: new Date('2025-01-13')
  }
];

export function LeadsPage() {
  const [leads] = useState<Lead[]>(mockLeads);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [projectFilter, setProjectFilter] = useState('all');

  const getStatusColor = (status: Lead['status']) => {
    switch (status) {
      case 'new':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400';
      case 'contacted':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'qualified':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400';
      case 'converted':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getStatusText = (status: Lead['status']) => {
    switch (status) {
      case 'new':
        return 'Новый';
      case 'contacted':
        return 'Связались';
      case 'qualified':
        return 'Квалифицирован';
      case 'converted':
        return 'Конвертирован';
      default:
        return status;
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={`w-3 h-3 ${
          index < rating 
            ? 'text-yellow-500 fill-yellow-500' 
            : 'text-gray-300 dark:text-gray-600'
        }`}
      />
    ));
  };

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.phone.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
    const matchesProject = projectFilter === 'all' || lead.project === projectFilter;
    
    return matchesSearch && matchesStatus && matchesProject;
  });

  return (
    <div className="space-y-6">
      {/* Header with stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-900/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 dark:text-blue-400">Всего лидов</p>
                <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">1,247</p>
              </div>
              <Users className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-950/20 dark:to-green-900/20 border-green-200 dark:border-green-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 dark:text-green-400">Квалифицированных</p>
                <p className="text-2xl font-bold text-green-700 dark:text-green-300">324</p>
              </div>
              <Star className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-950/20 dark:to-purple-900/20 border-purple-200 dark:border-purple-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 dark:text-purple-400">Конверсия</p>
                <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">26%</p>
              </div>
              <Badge className="bg-purple-600 text-white">+5%</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-950/20 dark:to-orange-900/20 border-orange-200 dark:border-orange-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-600 dark:text-orange-400">За сегодня</p>
                <p className="text-2xl font-bold text-orange-700 dark:text-orange-300">47</p>
              </div>
              <Calendar className="w-8 h-8 text-orange-600 dark:text-orange-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and search */}
      <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm border-border/20">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <CardTitle className="text-lg">База лидов</CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="w-4 h-4" />
                Экспорт
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="w-4 h-4" />
                Фильтры
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Search and filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Поиск по имени, email или телефону..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Статус" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все статусы</SelectItem>
                <SelectItem value="new">Новые</SelectItem>
                <SelectItem value="contacted">Связались</SelectItem>
                <SelectItem value="qualified">Квалифицированные</SelectItem>
                <SelectItem value="converted">Конвертированные</SelectItem>
              </SelectContent>
            </Select>

            <Select value={projectFilter} onValueChange={setProjectFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Проект" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все проекты</SelectItem>
                <SelectItem value="Кловер">Кловер</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Leads table */}
          <div className="space-y-3">
            {filteredLeads.length === 0 ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-muted-foreground">Лиды не найдены</p>
              </div>
            ) : (
              <>
                {/* Table header */}
                <div className="hidden md:grid md:grid-cols-8 gap-4 px-4 py-2 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-sm font-medium text-muted-foreground">
                  <div>Имя</div>
                  <div>Контакты</div>
                  <div>Локация</div>
                  <div>Источник</div>
                  <div>Проект</div>
                  <div>Статус</div>
                  <div>Рейтинг</div>
                  <div>Действия</div>
                </div>

                {/* Table rows */}
                {filteredLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="bg-white dark:bg-gray-800/50 rounded-lg border border-border/20 hover:border-border/40 transition-colors"
                  >
                    {/* Desktop view */}
                    <div className="hidden md:grid md:grid-cols-8 gap-4 px-4 py-3 items-center">
                      <div>
                        <p className="font-medium text-foreground">{lead.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {lead.createdAt.toLocaleDateString('ru-RU')}
                        </p>
                      </div>
                      
                      <div className="space-y-1">
                        <div className="flex items-center gap-1 text-xs">
                          <Phone className="w-3 h-3 text-muted-foreground" />
                          <span>{lead.phone}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs">
                          <Mail className="w-3 h-3 text-muted-foreground" />
                          <span className="truncate">{lead.email}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-muted-foreground" />
                        <span className="text-sm">{lead.location}</span>
                      </div>
                      
                      <div>
                        <Badge variant="outline" className="text-xs">
                          {lead.source}
                        </Badge>
                      </div>
                      
                      <div>
                        <span className="text-sm text-muted-foreground">{lead.project}</span>
                      </div>
                      
                      <div>
                        <Badge className={`text-xs ${getStatusColor(lead.status)}`}>
                          {getStatusText(lead.status)}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        {renderStars(lead.rating)}
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                          <Eye className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>

                    {/* Mobile view */}
                    <div className="md:hidden p-4 space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium text-foreground">{lead.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {lead.createdAt.toLocaleDateString('ru-RU')}
                          </p>
                        </div>
                        <Badge className={`text-xs ${getStatusColor(lead.status)}`}>
                          {getStatusText(lead.status)}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Phone className="w-3 h-3 text-muted-foreground" />
                          <span>{lead.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Mail className="w-3 h-3 text-muted-foreground" />
                          <span className="truncate">{lead.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="w-3 h-3 text-muted-foreground" />
                          <span>{lead.location}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {lead.source}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{lead.project}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            {renderStars(lead.rating)}
                          </div>
                          <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                            <Eye className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}