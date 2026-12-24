type Mail = { subject: string; text: string };

export function render(template: string, data: Record<string, unknown>): Mail {
  if (template === 'newsletter') {
    return { subject: String(data.subject), text: `${data.body}\n\nUnsubscribe: ${data.unsubscribeUrl}\nLakaz Lagon Ltd, Mahébourg, Mauritius` };
  }
  const { publicUrl } = data as { publicUrl: string };
  return {
    subject: 'Check your booking request',
    text: `Thank you. Check and confirm your request: ${publicUrl}\n\n${data.legalName}, BRN ${data.brn}, Mahébourg, Mauritius`,
  };
}
