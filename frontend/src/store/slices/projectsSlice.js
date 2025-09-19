import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Demo projects fallback
const demoProjects = [
  {
    id: 'sundarbans-001',
    name: 'Sundarbans Restoration Initiative',
    location: 'West Bengal, India',
    coordinates: { lat: 21.9497, lng: 88.9468 },
    area: 150,
    status: 'Monitoring',
    progress: 75,
    species: ['Rhizophora', 'Avicennia', 'Ceriops'],
    creditsProjected: 2850,
    creditsIssued: 0,
    community: 'Sundarbans Fishermen Cooperative'
  },
  {
    id: 'kerala-002',
    name: 'Kerala Backwater Restoration',
    location: 'Kerala, India',
    coordinates: { lat: 9.9312, lng: 76.2673 },
    area: 89,
    status: 'Implementation',
    progress: 45,
    species: ['Rhizophora', 'Bruguiera'],
    creditsProjected: 1690,
    creditsIssued: 0,
    community: 'Kerala Coastal Village Group'
  },
  {
    id: 'gujarat-003',
    name: 'Gujarat Mangrove Conservation',
    location: 'Gujarat, India',
    coordinates: { lat: 22.2587, lng: 71.1924 },
    area: 320,
    status: 'Credit Issuance',
    progress: 100,
    species: ['Avicennia', 'Rhizophora', 'Ceriops', 'Bruguiera'],
    creditsProjected: 6080,
    creditsIssued: 6080,
    community: 'Gujarat Conservation Trust'
  }
];

// Fetch public projects
export const fetchPublicProjects = createAsyncThunk(
  'projects/fetchPublic',
  async (_, { rejectWithValue }) => {
    try {
      console.log('📡 Fetching projects from backend...');
      
      const response = await fetch(`${API_BASE_URL}/projects/public`);
      
      if (response.ok) {
        const data = await response.json();
        console.log('✅ Projects fetched from backend');
        return data.projects;
      } else {
        throw new Error('Failed to fetch from backend');
      }
    } catch (error) {
      console.log('⚠️ Backend fetch failed, using demo data:', error.message);
      return demoProjects;
    }
  }
);

const projectsSlice = createSlice({
  name: 'projects',
  initialState: {
    projects: demoProjects, // Start with demo data
    selectedProject: null,
    loading: false,
    error: null
  },
  reducers: {
    setSelectedProject: (state, action) => {
      state.selectedProject = action.payload;
    },
    addProject: (state, action) => {
      state.projects.push(action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPublicProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPublicProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.projects = action.payload;
      })
      .addCase(fetchPublicProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        // Keep demo projects if fetch fails
      });
  }
});

export const { setSelectedProject, addProject } = projectsSlice.actions;
export default projectsSlice.reducer;
