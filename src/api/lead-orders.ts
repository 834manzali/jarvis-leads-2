// API endpoint для обработки заказов лидогенерации
export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const orderData = req.body;
    
    // Валидация данных
    if (!orderData.companyName || !orderData.contactEmail || !orderData.contactPhone) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        required: ['companyName', 'contactEmail', 'contactPhone']
      });
    }

    // Логирование заказа
    console.log('📧 Получен новый заказ лидогенерации:', {
      orderNumber: orderData.orderNumber,
      companyName: orderData.companyName,
      contactEmail: orderData.contactEmail,
      leadQuantity: orderData.leadQuantity,
      totalPrice: typeof orderData.totalPrice === 'string' ? orderData.totalPrice : orderData.totalPrice + (orderData.callCenterPrice || 0),
      timestamp: orderData.timestamp
    });

    // Здесь можно добавить:
    // 1. Сохранение в базу данных
    // 2. Отправку в CRM систему
    // 3. Создание задачи для менеджера
    // 4. Отправку уведомлений

    // Пример интеграции с вашей CRM системой
    await sendToCRM(orderData);
    
    // Пример отправки уведомления в Slack
    await sendToSlack(orderData);

    return res.status(200).json({ 
      success: true,
      message: 'Order received successfully',
      orderNumber: orderData.orderNumber
    });
    
  } catch (error) {
    console.error('❌ Ошибка обработки заказа:', error);
    return res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to process order'
    });
  }
}

// Функция отправки в CRM
async function sendToCRM(orderData: any) {
  try {
    // Пример интеграции с популярными CRM
    // Замените на ваш CRM API
    
    // Для AmoCRM
    /* 
    const amoResponse = await fetch('https://yoursubdomain.amocrm.ru/api/v4/leads', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.AMO_ACCESS_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: `Заказ лидогенерации - ${orderData.companyName}`,
        price: orderData.totalPrice + (orderData.callCenterPrice || 0),
        pipeline_id: 123, // ID вашей воронки
        status_id: 456, // ID статуса "новая заявка"
        custom_fields_values: [
          {
            field_id: 789, // ID поля "телефон"
            values: [{ value: orderData.contactPhone }]
          },
          {
            field_id: 790, // ID поля "email"  
            values: [{ value: orderData.contactEmail }]
          }
        ]
      })
    });
    */

    // Для Bitrix24
    /*
    const bitrixResponse = await fetch(`https://yourbitrix.bitrix24.ru/rest/1/${process.env.BITRIX_WEBHOOK_KEY}/crm.lead.add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        fields: {
          TITLE: `Заказ лидогенерации - ${orderData.companyName}`,
          NAME: orderData.contactName,
          EMAIL: [{ VALUE: orderData.contactEmail, VALUE_TYPE: 'WORK' }],
          PHONE: [{ VALUE: orderData.contactPhone, VALUE_TYPE: 'WORK' }],
          OPPORTUNITY: typeof orderData.totalPrice === 'string' ? 0 : orderData.totalPrice + (orderData.callCenterPrice || 0),
          CURRENCY_ID: 'RUB',
          SOURCE_ID: 'WEB',
          COMMENTS: `
            Компания: ${orderData.companyName}
            Описание: ${orderData.companyDescription}
            Количество лидов: ${orderData.leadQuantity}
            Форматы: ${orderData.leadFormats.join(', ')}
            Колл-центр: ${orderData.needCallCenter ? 'Да' : 'Нет'}
          `
        }
      })
    });
    */

    console.log('✅ Данные отправлены в CRM');
  } catch (error) {
    console.error('❌ Ошибка отправки в CRM:', error);
  }
}

// Функция отправки в Slack
async function sendToSlack(orderData: any) {
  try {
    const slackWebhookUrl = process.env.SLACK_WEBHOOK_URL;
    if (!slackWebhookUrl) return;

    const slackMessage = {
      text: "🚀 Новый заказ лидогенерации!",
      blocks: [
        {
          type: "header",
          text: {
            type: "plain_text",
            text: "🚀 Новый заказ лидогенерации!"
          }
        },
        {
          type: "section",
          fields: [
            {
              type: "mrkdwn",
              text: `*Заказ:* ${orderData.orderNumber}`
            },
            {
              type: "mrkdwn", 
              text: `*Компания:* ${orderData.companyName}`
            },
            {
              type: "mrkdwn",
              text: `*Контакт:* ${orderData.contactName}`
            },
            {
              type: "mrkdwn",
              text: `*Телефон:* ${orderData.contactPhone}`
            },
            {
              type: "mrkdwn",
              text: `*Email:* ${orderData.contactEmail}`
            },
            {
              type: "mrkdwn",
              text: `*Лидов:* ${orderData.leadQuantity}`
            },
            {
              type: "mrkdwn",
              text: `*Сумма:* ${typeof orderData.totalPrice === 'string' ? orderData.totalPrice : (orderData.totalPrice + (orderData.callCenterPrice || 0)) + '₽'}`
            }
          ]
        },
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: `*Описание:* ${orderData.companyDescription}`
          }
        },
        {
          type: "actions",
          elements: [
            {
              type: "button",
              text: {
                type: "plain_text",
                text: "📞 Позвонить клиенту"
              },
              style: "primary",
              url: `tel:${orderData.contactPhone}`
            },
            {
              type: "button", 
              text: {
                type: "plain_text",
                text: "📧 Написать email"
              },
              url: `mailto:${orderData.contactEmail}`
            }
          ]
        }
      ]
    };

    await fetch(slackWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(slackMessage)
    });

    console.log('✅ Уведомление отправлено в Slack');
  } catch (error) {
    console.error('❌ Ошибка отправки в Slack:', error);
  }
}