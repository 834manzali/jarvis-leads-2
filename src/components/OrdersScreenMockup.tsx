import { motion } from 'motion/react';
import { Download, Upload, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

interface OrderItem {
  id: string;
  date: string;
  status: 'processing' | 'completed' | 'pending';
  progress: number;
  leadsCount: number;
  domain: string;
  sphere: string;
}

export function OrdersScreenMockup() {
  const orders: OrderItem[] = [
    {
      id: '1',
      date: '25.09.2024',
      status: 'completed',
      progress: 100,
      leadsCount: 150,
      domain: 'competitor.com',
      sphere: 'IT услуги'
    },
    {
      id: '2',
      date: '24.09.2024',
      status: 'processing',
      progress: 75,
      leadsCount: 200,
      domain: 'example.ru',
      sphere: 'Маркетинг'
    },
    {
      id: '3',
      date: '23.09.2024',
      status: 'pending',
      progress: 0,
      leadsCount: 100,
      domain: 'target-site.com',
      sphere: 'Финансы'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="text-green-500" size={16} />;
      case 'processing':
        return <Clock className="text-orange-500" size={16} />;
      case 'pending':
        return <AlertCircle className="text-gray-500" size={16} />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-500 border-green-500/30';
      case 'processing':
        return 'bg-orange-500/20 text-orange-500 border-orange-500/30';
      case 'pending':
        return 'bg-gray-500/20 text-gray-500 border-gray-500/30';
      default:
        return '';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Завершён';
      case 'processing':
        return 'Обработка';
      case 'pending':
        return 'Ожидание';
      default:
        return '';
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Мои заказы</h1>
        <Badge variant="outline" className="text-muted-foreground">
          {orders.length} заказов
        </Badge>
      </div>

      <div className="space-y-4">
        {orders.map((order, index) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <CardTitle className="text-lg">
                      Заказ #{order.id}
                    </CardTitle>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(order.status)}
                      <Badge 
                        variant="outline" 
                        className={getStatusColor(order.status)}
                      >
                        {getStatusText(order.status)}
                      </Badge>
                    </div>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {order.date}
                  </span>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Домен:</span>
                    <p className="font-medium text-foreground">{order.domain}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Сфера:</span>
                    <p className="font-medium text-foreground">{order.sphere}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Лидов:</span>
                    <p className="font-medium text-foreground">{order.leadsCount}</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Прогресс</span>
                    <span className="text-muted-foreground">{order.progress}%</span>
                  </div>
                  <Progress value={order.progress} className="h-2" />
                </div>

                {/* Actions */}
                <div className="flex space-x-3 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={order.status !== 'completed'}
                    className="flex items-center space-x-2"
                  >
                    <Download size={16} />
                    <span>Скачать</span>
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={order.status !== 'completed'}
                    className="flex items-center space-x-2"
                  >
                    <Upload size={16} />
                    <span>Импорт в CRM</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Empty State for Demo */}
      {orders.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="text-muted-foreground mb-4">
            <Clock size={48} className="mx-auto mb-4 opacity-50" />
            <p>У вас пока нет заказов</p>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white">
            Создать первый заказ
          </Button>
        </motion.div>
      )}
    </div>
  );
}