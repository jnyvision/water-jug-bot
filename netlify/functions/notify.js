export default async (req, context) => {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 })
  }

  const TELEGRAM_TOKEN = process.env.VITE_TELEGRAM_TOKEN
  const TELEGRAM_CHAT_ID = process.env.VITE_TELEGRAM_CHAT_ID

  if (!TELEGRAM_TOKEN || !TELEGRAM_CHAT_ID) {
    return new Response('Missing Telegram credentials', { status: 500 })
  }

  try {
    let message = '💧 Water jug needs refilling!'
    
    if (req.body) {
      try {
        const body = JSON.parse(req.body)
        if (body.message && body.message.trim()) {
          message = body.message
        }
      } catch (e) {
        // use default message if parsing fails
      }
    }

    const response = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: message,
          parse_mode: 'HTML'
        })
      }
    )

    if (!response.ok) {
      throw new Error(`Telegram API error: ${response.status}`)
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error('Notify error:', error)
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}