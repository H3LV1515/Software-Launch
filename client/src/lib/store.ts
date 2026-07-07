import { SoftwareProduct, softwareCatalog } from './translations';

export interface LicenseRequest {
  id: string;
  softwareId: string;
  softwareName: string;
  userEmail: string;
  company: string;
  status: 'pending' | 'approved' | 'rejected';
  date: string; // YYYY-MM-DD
  region: 'Luanda' | 'Cabinda' | 'Soyo' | 'Namibe' | 'Benguela' | 'Lobito';
  notes: string;
}

export interface AdminLog {
  id: string;
  timestamp: string;
  level: 'info' | 'warning' | 'error' | 'success';
  message: string;
  user: string;
}

// Initial Simulated Requests
const initialRequests: LicenseRequest[] = [
  {
    id: 'req-1',
    softwareId: 'copia-seis',
    softwareName: 'COPIA Seis',
    userEmail: 'ep.sonangol@sonangol.co.ao',
    company: 'Sonangol E&P',
    status: 'approved',
    date: '2026-06-10',
    region: 'Luanda',
    notes: 'Solicitação de licença corporativa de exploração para o Bloco 17.'
  },
  {
    id: 'req-2',
    softwareId: 'copia-seis',
    softwareName: 'COPIA Seis',
    userEmail: 'drilling.chevron@chevron.com',
    company: 'Chevron Angola',
    status: 'approved',
    date: '2026-06-15',
    region: 'Cabinda',
    notes: 'Sensing depth scans optimization study in Malongo field.'
  },
  {
    id: 'req-3',
    softwareId: 'copia-dynamicsim',
    softwareName: 'COPIA DynamicSim',
    userEmail: 'reservoir.bp@bp.com',
    company: 'BP Angola',
    status: 'pending',
    date: '2026-07-02',
    region: 'Luanda',
    notes: 'Licensing request for phase behavior simulator sandbox analysis.'
  },
  {
    id: 'req-4',
    softwareId: 'copia-digital-lab',
    softwareName: 'COPIA Digital Lab',
    userEmail: 'env.total@totalenergies.com',
    company: 'TotalEnergies Angola',
    status: 'approved',
    date: '2026-06-28',
    region: 'Soyo',
    notes: 'Carbon audit and environmental integration for Soyo Platform A.'
  },
  {
    id: 'req-5',
    softwareId: 'copia-colect',
    softwareName: 'COPIA Colect',
    userEmail: 'survey.somoil@somoil.co.ao',
    company: 'Somoil',
    status: 'pending',
    date: '2026-07-05',
    region: 'Benguela',
    notes: 'Offline geological coordinates collection and survey integration.'
  },
  {
    id: 'req-6',
    softwareId: 'copia-dynamicsim',
    softwareName: 'COPIA DynamicSim',
    userEmail: 'tech.acrep@acrep.com',
    company: 'Acrep',
    status: 'approved',
    date: '2026-06-05',
    region: 'Namibe',
    notes: 'Licença de testes de reservatórios onshore para simulação termodinâmica.'
  },
  {
    id: 'req-7',
    softwareId: 'copia-dynamicsim',
    softwareName: 'COPIA DynamicSim',
    userEmail: 'ops.lng@angolalng.com',
    company: 'Angola LNG',
    status: 'approved',
    date: '2026-06-25',
    region: 'Soyo',
    notes: 'Retrograde condensate and high pressure gas flow pipeline optimization.'
  },
  {
    id: 'req-8',
    softwareId: 'copia-seis',
    softwareName: 'COPIA Seis',
    userEmail: 'exploration@cabgoc.com',
    company: 'Cabinda Gulf Oil Company',
    status: 'rejected',
    date: '2026-05-12',
    region: 'Cabinda',
    notes: 'Duplicated licensing request submitted for standard geological strata.'
  },
  {
    id: 'req-9',
    softwareId: 'copia-colect',
    softwareName: 'COPIA Colect',
    userEmail: 'enviro@alng.com',
    company: 'ALNG Joint Venture',
    status: 'pending',
    date: '2026-07-06',
    region: 'Soyo',
    notes: 'Licença temporária PWA Offline para sensoriamento de pontos em campo.'
  }
];

// Initial Logs
const initialLogs: AdminLog[] = [
  {
    id: 'log-1',
    timestamp: '2026-07-06T05:22:15',
    level: 'info',
    message: 'Sistema administrativo do DPDT Copia inicializado com sucesso.',
    user: 'system'
  },
  {
    id: 'log-2',
    timestamp: '2026-07-06T05:31:40',
    level: 'success',
    message: 'Software catalog sincronizado com a base estática do translations.',
    user: 'system'
  },
  {
    id: 'log-3',
    timestamp: '2026-07-06T06:05:12',
    level: 'success',
    message: 'Licença corporativa para Sonangol E&P (COPIA Seis) aprovada pelo Diretor.',
    user: 'grildomartins625@gmail.com'
  },
  {
    id: 'log-4',
    timestamp: '2026-07-06T06:12:05',
    level: 'warning',
    message: 'Tentativa de requisição duplicada rejeitada automaticamente (Cabgoc - COPIA Seis).',
    user: 'security-firewall'
  },
  {
    id: 'log-5',
    timestamp: '2026-07-06T07:12:30',
    level: 'info',
    message: 'Visualização do sandbox interativo iniciada para COPIA DynamicSim.',
    user: 'grildomartins625@gmail.com'
  }
];

export const getStoredProducts = (): SoftwareProduct[] => {
  const data = localStorage.getItem('copia_products');
  if (!data) {
    localStorage.setItem('copia_products', JSON.stringify(softwareCatalog));
    return softwareCatalog;
  }
  return JSON.parse(data);
};

export const saveStoredProducts = (products: SoftwareProduct[]) => {
  localStorage.setItem('copia_products', JSON.stringify(products));
};

export const getStoredRequests = (): LicenseRequest[] => {
  const data = localStorage.getItem('copia_requests');
  if (!data) {
    localStorage.setItem('copia_requests', JSON.stringify(initialRequests));
    return initialRequests;
  }
  return JSON.parse(data);
};

export const saveStoredRequests = (requests: LicenseRequest[]) => {
  localStorage.setItem('copia_requests', JSON.stringify(requests));
};

export const getStoredLogs = (): AdminLog[] => {
  const data = localStorage.getItem('copia_logs');
  if (!data) {
    localStorage.setItem('copia_logs', JSON.stringify(initialLogs));
    return initialLogs;
  }
  return JSON.parse(data);
};

export const addAdminLog = (level: AdminLog['level'], message: string, user: string = 'grildomartins625@gmail.com') => {
  const logs = getStoredLogs();
  const newLog: AdminLog = {
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString().replace('Z', ''),
    level,
    message,
    user
  };
  const updated = [newLog, ...logs];
  localStorage.setItem('copia_logs', JSON.stringify(updated));
  return updated;
};

export const clearAllLogs = () => {
  localStorage.setItem('copia_logs', JSON.stringify([]));
};
