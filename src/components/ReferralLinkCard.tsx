import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Users, Copy, Check, Share2 } from 'lucide-react';
import { showToast } from './SimpleToaster';

interface ReferralLinkCardProps {
  referralLink: string;
}

export function ReferralLinkCard({ referralLink }: ReferralLinkCardProps) {
  const [copySuccess, setCopySuccess] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopySuccess(true);
      showToast('Ссылка скопирована в буфер обмена', 'success');
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (error) {
      console.error('Ошибка копирования:', error);
      showToast('Не удалось скопировать ссылку', 'error');
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Jarvis Leads - Получите лиды эффективно',
          text: 'Присоединяйтесь к лучшей платформе лидогенерации',
          url: referralLink,
        });
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          handleCopyLink(); // Fallback to copy
        }
      }
    } else {
      handleCopyLink(); // Fallback to copy
    }
  };

  return (
    <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-border/20 mb-6 sm:mb-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="w-5 h-5 text-[#ff6b35]" />
          Ваша реферальная ссылка
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3">
          <div className="flex-1">
            <Input
              value={referralLink}
              readOnly
              className="bg-gray-50 dark:bg-gray-800 text-sm pr-3"
            />
          </div>
          
          <div className="flex gap-2">
            <Button 
              onClick={handleCopyLink}
              className={`gap-2 transition-colors flex-1 sm:flex-none ${
                copySuccess 
                  ? 'bg-green-600 hover:bg-green-700' 
                  : 'bg-[#ff6b35] hover:bg-[#ff5722]'
              } text-white`}
            >
              {copySuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  Скопировано
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Копировать
                </>
              )}
            </Button>
            
            <Button 
              onClick={handleShare}
              variant="outline"
              className="gap-2 flex-1 sm:flex-none hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              <Share2 className="w-4 h-4" />
              Поделиться
            </Button>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg border border-orange-200 dark:border-orange-800">
          <p className="text-sm text-orange-700 dark:text-orange-300">
            💰 <strong>Получайте 15% комиссии</strong> с каждого пополнения ваших рефералов
          </p>
        </div>
      </CardContent>
    </Card>
  );
}