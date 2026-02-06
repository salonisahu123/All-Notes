
import { createRoot } from 'react-dom/client'
import './index.css'
import AppRouter from './router/AppRouter.jsx'
import { Provider } from 'react-redux'
import { store } from './store/MyStore.jsx'
// tanstack-query
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'

// Create a client
const queryClient = new QueryClient()


createRoot(document.getElementById('root')).render(
    <Provider store={store}>
          <QueryClientProvider client={queryClient}>
            <AppRouter />
          </QueryClientProvider>
      
    </Provider>

)
