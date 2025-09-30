// Максимально простой debug endpoint для Telegram
export async function POST(request: Request) {
  console.log('🔍 DEBUG: Запрос к telegram-debug endpoint');
  console.log('🔍 DEBUG: Method: POST');
  console.log('🔍 DEBUG: URL:', request.url);

  try {
    // Проверяем переменные окружения
    const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '8206506544:AAFjOMF5xTrPEavJfyzjfC-jLZDSHewgqac';
    const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '8471089541';
    
    console.log('🔍 DEBUG: TELEGRAM_BOT_TOKEN установлен:', !!TELEGRAM_BOT_TOKEN);
    console.log('🔍 DEBUG: TELEGRAM_CHAT_ID установлен:', !!TELEGRAM_CHAT_ID);
    console.log('🔍 DEBUG: BOT TOKEN первые 10 символов:', TELEGRAM_BOT_TOKEN?.substring(0, 10));
    console.log('🔍 DEBUG: CHAT ID:', TELEGRAM_CHAT_ID);
    
    // Попробуем самый простой API call
    const testUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getMe`;
    console.log('🔍 DEBUG: Тестируем URL:', testUrl);
    
    const startTime = Date.now();
    const response = await fetch(testUrl, {
      method: 'GET',
      timeout: 10000 // 10 секунд timeout
    });
    const responseTime = Date.now() - startTime;
    
    console.log('🔍 DEBUG: Ответ получен за', responseTime, 'мс');
    console.log('🔍 DEBUG: Статус ответа:', response.status);
    console.log('🔍 DEBUG: Headers ответа:', Object.fromEntries(response.headers.entries()));
    
    if (!response.ok) {
      const errorBody = await response.text();
      console.error('🔍 DEBUG: Тело ошибки:', errorBody);
      
      return Response.json({
        success: false,
        error: 'Telegram API вернул ошибку',
        status: response.status,
        statusText: response.statusText,
        responseBody: errorBody,
        responseTime: responseTime
      }, { status: 400 });
    }
    
    const result = await response.json();
    console.log('🔍 DEBUG: Успешный ответ от Telegram:', result);
    
    // Теперь попробуем отправить тестовое сообщение
    const messageText = `🔍 DEBUG TEST\nВремя: ${new Date().toISOString()}\nСтатус: Работает!`;
    
    const sendMessageUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    console.log('🔍 DEBUG: Отправляем сообщение на URL:', sendMessageUrl);
    
    const messageStartTime = Date.now();
    const sendResponse = await fetch(sendMessageUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: messageText
      }),
      timeout: 10000
    });
    const messageResponseTime = Date.now() - messageStartTime;
    
    console.log('🔍 DEBUG: Отправка сообщения заняла', messageResponseTime, 'мс');
    console.log('🔍 DEBUG: Статус отправки:', sendResponse.status);
    
    if (!sendResponse.ok) {
      const sendErrorBody = await sendResponse.text();
      console.error('🔍 DEBUG: Ошибка отправки сообщения:', sendErrorBody);
      
      return Response.json({
        success: false,
        error: 'Ошибка отправки сообщения',
        botInfo: result,
        sendStatus: sendResponse.status,
        sendStatusText: sendResponse.statusText,
        sendResponseBody: sendErrorBody,
        sendResponseTime: messageResponseTime
      }, { status: 400 });
    }
    
    const sendResult = await sendResponse.json();
    console.log('🔍 DEBUG: Сообщение отправлено:', sendResult);
    
    return Response.json({
      success: true,
      message: 'Полный тест прошел успешно!',
      botInfo: result,
      sendResult: sendResult,
      timings: {
        botInfoTime: responseTime,
        sendMessageTime: messageResponseTime
      }
    }, { status: 200 });
    
  } catch (error) {
    console.error('🔍 DEBUG: Критическая ошибка:', error);
    
    return Response.json({
      success: false,
      error: 'Критическая ошибка',
      details: error.message,
      stack: error.stack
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