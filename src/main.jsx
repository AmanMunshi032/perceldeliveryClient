import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {RouterProvider} from "react-router";
import { router } from './routers/Router.jsx'
import 'aos/dist/aos.css'
import Aos from 'aos';
import Authprovider from './Context/Authprovider.jsx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

Aos.init()
const queryClient = new QueryClient()
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='font-urbanist w-7xl mx-auto '>
  <QueryClientProvider client={queryClient}>
   <Authprovider>
    <RouterProvider router={router} />
   </Authprovider>
  </QueryClientProvider>
    </div>

  </StrictMode>,
)
