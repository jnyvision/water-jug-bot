export default async (req) => {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 })
  }

  const TELEGRAM_TOKEN = process.env.VITE_TELEGRAM_TOKEN
  const TELEGRAM_CHAT_ID = process.env.VITE_TELEGRAM_CHAT_ID

  if (!TELEGRAM_TOKEN || !TELEGRAM_CHAT_ID) {
    return new Response('Missing Telegram credentials', { status: 500 })
  }

  let message = '💧 Water jug needs refilling!'

  try {
    const data = await req.json()
    if (typeof data?.message === 'string' && data.message.trim()) {
      message = data.message.trim()
    }
  } catch (e) {
    console.log('No JSON body, using default')
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: message
        })
      }
    )

    if (!response.ok) {
      const detail = await response.text()
      throw new Error(`Telegram ${response.status}: ${detail}`)
    }

    return new Response(JSON.stringify({ success: true, sent: message }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error('Error:', error.message)
    return new Response(JSON.stringify({ error: error.message }), { status: 500 })
  }
}