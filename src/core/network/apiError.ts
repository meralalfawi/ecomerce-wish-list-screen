export function readableApiError(error: unknown): string {
 const e=error as any;
 if(e?.response?.status===401 || e?.response?.status===403) return 'Your session is invalid or expired. Please sign in again.';
 if(e?.response?.data?.message) return String(e.response.data.message);
 if(e?.code==='ECONNABORTED') return 'The request timed out. Please try again.';
 if(e?.message==='Network Error') return 'Network connection failed. Check your internet and retry.';
 if(e?.message) return String(e.message);
 return 'Something went wrong. Please try again.';
}
