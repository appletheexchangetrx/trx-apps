import { AppShell } from '../components/layout/AppShell';
import { NetworkBanner } from '../components/layout/NetworkBanner';
import { PwaUpdatePrompt } from '../components/layout/PwaUpdatePrompt';
import { ItemsPage } from '../features/items/ItemsPage';
export function App(){return <AppShell><NetworkBanner/><ItemsPage/><PwaUpdatePrompt/></AppShell>;}