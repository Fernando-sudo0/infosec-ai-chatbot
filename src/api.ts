export const sendMessageToAPI = async (message: string): Promise<string> => {
  try {
    console.log('Sending message to API:', message);

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: message }],
        max_tokens: 150,
        temperature: 0.7,
      }),
    });

    console.log('Response status:', response.status);
    if (!response.ok) {
      console.error('API request failed:', response);
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();
    console.log('API response:', data);

    if (!data.choices || !data.choices.length) {
      throw new Error('Invalid API response format: No choices found');
    }

    return data.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error in sendMessageToAPI:', error);
    return 'Error: Unable to get a response from the AI';
  }
};