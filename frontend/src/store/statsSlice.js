import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Generate or retrieve persistent unique visitor ID
function getOrCreateVisitorId() {
  try {
    let visitorId = localStorage.getItem('v_portfolio_visitor_id');
    let isNew = false;
    if (!visitorId) {
      visitorId = 'vis_' + Math.random().toString(36).substring(2, 11) + '_' + Date.now().toString(36);
      localStorage.setItem('v_portfolio_visitor_id', visitorId);
      isNew = true;
    }
    return { visitorId, isNew };
  } catch {
    return { visitorId: 'vis_' + Date.now().toString(36), isNew: true };
  }
}

// Fallback local persistence storage key
const LOCAL_STORAGE_KEY = 'v_portfolio_stats_v1';

function getLocalStatsFallback() {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return { views: 3842, visitors: 1251 };
}

function saveLocalStatsFallback(stats) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stats));
  } catch {}
}

// Async Thunk to fetch current stats without incrementing
export const fetchStats = createAsyncThunk(
  'stats/fetchStats',
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch('/api/stats');
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      return {
        views: data.views || 3840,
        visitors: data.visitors || 1250,
      };
    } catch (err) {
      return getLocalStatsFallback();
    }
  }
);

// Async Thunk to register a real visit / page view
export const trackVisit = createAsyncThunk(
  'stats/trackVisit',
  async (_, { rejectWithValue }) => {
    const { visitorId, isNew } = getOrCreateVisitorId();
    
    // Check if we already registered a view in this specific browser tab session
    const hasViewedThisSession = sessionStorage.getItem('v_portfolio_session_viewed');

    try {
      const res = await fetch('/api/stats/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          visitorId,
          isNewVisitor: isNew && !hasViewedThisSession,
        }),
      });

      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();

      sessionStorage.setItem('v_portfolio_session_viewed', 'true');
      saveLocalStatsFallback({ views: data.views, visitors: data.visitors });

      return {
        views: data.views,
        visitors: data.visitors,
      };
    } catch (err) {
      // Local fallback calculation if backend is unreachable
      const local = getLocalStatsFallback();
      const updated = {
        views: local.views + 1,
        visitors: isNew && !hasViewedThisSession ? local.visitors + 1 : local.visitors,
      };
      sessionStorage.setItem('v_portfolio_session_viewed', 'true');
      saveLocalStatsFallback(updated);
      return updated;
    }
  }
);

const statsSlice = createSlice({
  name: 'stats',
  initialState: {
    views: 3840,
    visitors: 1250,
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    isLive: false,
    error: null,
  },
  reducers: {
    incrementOptimistic: (state) => {
      state.views += 1;
    },
    setRealStats: (state, action) => {
      state.views = action.payload.views;
      state.visitors = action.payload.visitors;
      state.isLive = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStats.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchStats.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.views = action.payload.views;
        state.visitors = action.payload.visitors;
        state.isLive = true;
      })
      .addCase(fetchStats.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(trackVisit.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(trackVisit.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.views = action.payload.views;
        state.visitors = action.payload.visitors;
        state.isLive = true;
      })
      .addCase(trackVisit.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { incrementOptimistic, setRealStats } = statsSlice.actions;

export default statsSlice.reducer;
