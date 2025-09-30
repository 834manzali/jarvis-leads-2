// API endpoint для отправки заявок в Telegram
export async function POST(request: Request) {


  try {
    const data = await request.json();
    console.log('🔄 Получены данные:', data);
    
    // Ваши данные бота
    const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '8206506544:AAFjOMF5xTrPEavJfyzjfC-jLZDSHewgqac';
    const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '8471089541';
    
    console.log('🤖 Используем BOT TOKEN:', TELEGRAM_BOT_TOKEN ? 'Установлен' : 'Не установлен');
    console.log('💬 Используем CHAT ID:', TELEGRAM_CHAT_ID);
    
    // Определяем тип данных и форматируем сообщение
    let message = '';
    
    if (data.type === 'registration') {
      // Сообщение о регистрации
      message = `
🎉 *НОВАЯ РЕГИСТРАЦИЯ*

👤 *ПОЛЬЗОВАТЕЛЬ*
• Email: ${data.email}
• Телефон: ${data.phone}
• Время: ${new Date(data.registeredAt).toLocaleString('ru-RU')}

🌐 *ИСТОЧНИК*
• Платформа: Jarvis Leads Web App
• Страница: Регистрация

🎯 *ДЕЙСТВИЯ*
• Отправить приветственное сообщение
• Предложить консультацию по лидогенерации
• Рассказать о возможностях системы

📱 Уведомление от Jarvis Leads CRM
      `.trim();
    } else {
      // Сообщение о заявке лидогенерации (по умолчанию)
      message = `
🚀 *НОВАЯ ЗАЯВКА JARVIS LEADS*

👤 *Контакт:*
• Имя: ${data.contactName || 'Не указано'}
• Email: ${data.contactEmail || 'Не указан'}
• Телефон: ${data.contactPhone || 'Не указан'}

🏢 *Компания:*
• Название: ${data.companyName || 'Не указано'}
• Описание: ${data.companyDescription || 'Не указано'}
• Категория: ${data.businessCategory || 'Не указана'}

📊 *Заказ:*
• Количество лидов: ${data.leadQuantity || 'Не указано'}
• Форматы: ${data.leadFormats?.join(', ') || 'Не указаны'}
• Колл-центр: ${data.needCallCenter ? 'Да' : 'Нет'}
• Стоимость: ${data.totalPrice?.toLocaleString() || 'Не указана'} ₽

📋 *Детали:*
• Номер заказа: ${data.orderNumber || 'Не указан'}
• Время: ${data.timestamp ? new Date(data.timestamp).toLocaleString('ru-RU') : new Date().toLocaleString('ru-RU')}

---
⚡ Обработайте заявку как можно скорее!
      `.trim();
    }

    console.log('📤 Отправляем сообщение в Telegram...');
    console.log('📝 Текст сообщения:', message);
    
    // Отправляем в Telegram с timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 секунд timeout
    
    const telegramResponse = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'Markdown'
      }),
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    
    console.log('📡 Telegram API ответил со статусом:', telegramResponse.status);

    if (!telegramResponse.ok) {
      const errorText = await telegramResponse.text();
      console.error('❌ Ошибка Telegram API:', errorText);
      throw new Error(`Telegram API error: ${telegramResponse.statusText} - ${errorText}`);
    }

    const result = await telegramResponse.json();
    console.log('✅ Telegram API успешно ответил:', result);
    
    return Response.json({ 
      success: true, 
      message: 'Заявка отправлена в Telegram',
      telegramResult: result
    }, { status: 200 });

  } catch (error) {
    console.error('Telegram webhook error:', error);
    return Response.json({ 
      success: false, 
      error: 'Ошибка отправки в Telegram',
      details: error.message 
    }, { status: 500 });
  }
}

export async function OPTIONS() {
  return new Response(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}