import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {AuthRepositoryImpl} from '../../data/AuthRepositoryImpl';
import {SignIn} from '../../domain/SignIn';
import {tokenStorage} from '../../../../core/network/tokenStorage';
import {readableApiError} from '../../../../core/network/apiError';

export const restoreSession = createAsyncThunk<string | null>(
  'auth/restore', () => tokenStorage.get(),
);
export const signIn = createAsyncThunk<
  string, {email: string; password: string}, {rejectValue: string}
>('auth/signIn', async (x, api) => {
  try {
    return await new SignIn(new AuthRepositoryImpl()).execute(x.email, x.password);
  } catch (error) {
    return api.rejectWithValue(readableApiError(error));
  }
});
export const signOut = createAsyncThunk('auth/signOut', async () => {
  await tokenStorage.clear();
});

const slice = createSlice({
  name: 'auth',
  initialState: {
    token: null as string | null,
    restoring: true,
    loading: false,
    error: null as string | null,
  },
  reducers: {},
  extraReducers: b => b
    .addCase(restoreSession.pending, s => {s.restoring = true;})
    .addCase(restoreSession.fulfilled, (s, a) => {s.restoring = false; s.token = a.payload;})
    .addCase(restoreSession.rejected, s => {s.restoring = false; s.token = null;})
    .addCase(signIn.pending, s => {s.loading = true; s.error = null;})
    .addCase(signIn.fulfilled, (s, a) => {s.loading = false; s.token = a.payload;})
    .addCase(signIn.rejected, (s, a) => {s.loading = false; s.error = a.payload || a.error.message || 'Sign in failed';})
    .addCase(signOut.fulfilled, s => {s.token = null; s.error = null;}),
});
export default slice.reducer;
