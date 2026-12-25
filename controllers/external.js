// Public holidays of Kazakhstan help a team avoid planning deadlines on days off.
const DEFAULT_URL = 'https://nagerholidays.com/api/v4/Holidays/KZ';

async function getHolidays(year) {
  const baseUrl = process.env.HOLIDAYS_API_URL || DEFAULT_URL;
  const response = await fetch(`${baseUrl}/${year}`, { signal: AbortSignal.timeout(5000) });
  if (!response.ok) throw new Error(`Holiday API returned status ${response.status}`);
  return response.json();
}

module.exports = async function external(req, res) {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const year = Number(today.slice(0, 4));
    // Next year is included so the list is not empty at the end of December.
    const years = await Promise.all([getHolidays(year), getHolidays(year + 1)]);
    const holidays = years
      .flat()
      .filter(holiday => holiday.date >= today)
      .slice(0, 5)
      .map(holiday => ({ date: holiday.date, name: holiday.name }));

    res.json({ source: 'Nager.Date', country: 'KZ', holidays });
  } catch (error) {
    console.error('External API error:', error.message);
    res.status(502).json({ error: 'External API is unavailable' });
  }
};
