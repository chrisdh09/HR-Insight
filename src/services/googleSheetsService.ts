declare const google: any;

const CLIENT_ID = (import.meta as any).env.VITE_GOOGLE_CLIENT_ID;
const SCOPES = [
  'openid',
  'email',
  'profile',
  'https://www.googleapis.com/auth/spreadsheets.readonly'
].join(' ');

let cachedToken: string | null = null;

export const getAccessToken = (): Promise<string> => {
  if (cachedToken) return Promise.resolve(cachedToken);

  return new Promise((resolve, reject) => {
    try {
      const client = google.accounts.oauth2.initTokenClient({
        client_id: CLIENT_ID,
        scope: SCOPES,
        callback: (response: any) => {
          if (response.access_token) {
            cachedToken = response.access_token;
            resolve(response.access_token);
          } else {
            reject(new Error('Auth failed'));
          }
        },
      });
      client.requestAccessToken();
    } catch (error) {
      reject(error);
    }
  });
};

export const fetchSheetData = async (spreadsheetId: string, range: string) => {
  try {
    const token = await getAccessToken();
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}`;
    
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!response.ok) throw new Error('Sheet fetch failed');
    return await response.json();
  } catch (error) {
    console.error("Sheets Service Error:", error);
    throw error;
  }
};
