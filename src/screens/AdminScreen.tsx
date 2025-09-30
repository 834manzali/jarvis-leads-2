import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Users, Mail, Phone, Calendar, Eye, Download, ChevronLeft, Shield } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useAppStore } from '../store/appStore';

interface RegisteredUser {
  email: string;
  phone: string;
  registeredAt: string;
}

export function AdminScreen() {
  const [registeredUsers, setRegisteredUsers] = useState<RegisteredUser[]>([]);
  const [showDetails, setShowDetails] = useState<string | null>(null);
  const { navigateToScreen } = useAppStore();

  useEffect(() => {
    // Load registered users from localStorage
    const users = JSON.parse(localStorage.getItem('registered-users') || '[]');
    setRegisteredUsers(users);
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('ru-RU', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const exportData = () => {
    const csv = [
      'Email,Телефон,Дата регистрации',
      ...registeredUsers.map(user => 
        `${user.email},${user.phone},${formatDate(user.registeredAt)}`
      )
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `registrations_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Header */}
      <div className="border-b border-white/10 backdrop-blur-sm bg-black/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigateToScreen('landing')}
                className="text-white hover:bg-white/10"
              >
                <ChevronLeft size={16} className="mr-2" />
                Назад
              </Button>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                  <Shield size={16} className="text-white" />
                </div>
                <h1 className="text-xl font-bold">Админ панель</h1>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Badge className="bg-orange-500/20 text-orange-300">
                {registeredUsers.length} регистраций
              </Badge>
              <Button
                onClick={exportData}
                size="sm"
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
                disabled={registeredUsers.length === 0}
              >
                <Download size={16} className="mr-2" />
                Экспорт
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="bg-gray-800/50 border-white/10 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                    <Users size={24} className="text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{registeredUsers.length}</p>
                    <p className="text-gray-300">Всего регистраций</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-gray-800/50 border-white/10 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
                    <Calendar size={24} className="text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">
                      {registeredUsers.filter(user => {
                        const registrationDate = new Date(user.registeredAt);
                        const today = new Date();
                        return registrationDate.toDateString() === today.toDateString();
                      }).length}
                    </p>
                    <p className="text-gray-300">Сегодня</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-gray-800/50 border-white/10 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                    <Calendar size={24} className="text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">
                      {registeredUsers.filter(user => {
                        const registrationDate = new Date(user.registeredAt);
                        const weekAgo = new Date();
                        weekAgo.setDate(weekAgo.getDate() - 7);
                        return registrationDate >= weekAgo;
                      }).length}
                    </p>
                    <p className="text-gray-300">За неделю</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Registrations List */}
        <Card className="bg-gray-800/50 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white">Список регистраций</CardTitle>
            <CardDescription className="text-gray-300">
              Все пользователи, зарегистрированные через лендинг
            </CardDescription>
          </CardHeader>
          <CardContent>
            {registeredUsers.length === 0 ? (
              <div className="text-center py-12">
                <Users size={48} className="text-gray-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-300 mb-2">Нет регистраций</h3>
                <p className="text-gray-400">Пока никто не зарегистрировался через лендинг</p>
              </div>
            ) : (
              <div className="space-y-4">
                {registeredUsers.map((user, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gray-700/50 rounded-lg p-4 border border-white/5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                          <Users size={20} className="text-white" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <Mail size={16} className="text-gray-400" />
                            <span className="text-white font-medium">{user.email}</span>
                          </div>
                          <div className="flex items-center space-x-2 mt-1">
                            <Phone size={16} className="text-gray-400" />
                            <span className="text-gray-300">{user.phone}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <div className="text-right">
                          <p className="text-sm text-gray-300">{formatDate(user.registeredAt)}</p>
                          <Badge className="bg-green-500/20 text-green-300 text-xs">
                            Зарегистрирован
                          </Badge>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowDetails(showDetails === user.email ? null : user.email)}
                          className="text-gray-300 hover:text-white hover:bg-white/10"
                        >
                          <Eye size={16} />
                        </Button>
                      </div>
                    </div>

                    {showDetails === user.email && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 pt-4 border-t border-white/10"
                      >
                        <div className="grid md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-gray-400">Email:</p>
                            <p className="text-white">{user.email}</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Телефон:</p>
                            <p className="text-white">{user.phone}</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Дата регистрации:</p>
                            <p className="text-white">{formatDate(user.registeredAt)}</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Статус:</p>
                            <Badge className="bg-green-500/20 text-green-300">
                              Активен
                            </Badge>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}