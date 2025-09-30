// Простой тест Telegram API
export async function POST(request: Request) {

  try {
    // Ваши данные бота
    const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '8206506544:AAFjOMF5xTrPEavJfyzjfC-jLZDSHewgqac';
    const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '8471089541';
    
    console.log('🧪 ПРОСТОЙ ТЕСТ Telegram API');
    console.log('🤖 BOT TOKEN:', TELEGRAM_BOT_TOKEN ? 'Есть' : 'Нет');
    console.log('💬 CHAT ID:', TELEGRAM_CHAT_ID);
    
    // Сначала проверим информацию о боте
    const botInfoResponse = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getMe`);
    
    if (!botInfoResponse.ok) {
      const botError = await botInfoResponse.text();
      console.error('❌ Ошибка получения информации о боте:', botError);
      return Response.json({ 
        success: false, 
        error: 'Неверный токен бота',
        details: botError 
      }, { status: 400 });
    }
    
    const botInfo = await botInfoResponse.json();
    console.log('✅ Информация о боте:', botInfo);
    
    // Отправляем простое тестовое сообщение
    const message = `🧪 ПРОСТОЙ ТЕСТ\n\nВремя: ${new Date().toLocaleString('ru-RU')}\nСтатус: API работает!`;
    
    const telegramResponse = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message
      })
    });
    
    console.log('📡 Статус отправки сообщения:', telegramResponse.status);
    
    if (!telegramResponse.ok) {
      const errorText = await telegramResponse.text();
      console.error('❌ Ошибка отправки сообщения:', errorText);
      return Response.json({ 
        success: false, 
        error: 'Ошибка отправки сообщения',
        details: errorText,
        botInfo: botInfo
      }, { status: 400 });
    }
    
    const result = await telegramResponse.json();
    console.log('✅ Сообщение отправлено:', result);
    
    return Response.json({ 
      success: true, 
      message: 'Тест прошел успешно!',
      botInfo: botInfo,
      messageResult: result
    }, { status: 200 });
    
  } catch (error) {
    console.error('💥 Критическая ошибка:', error);
    return Response.json({ 
      success: false, 
      error: 'Критическая ошибка сервера',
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