import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Overview from './pages/Overview'
import LoadManagement from './pages/LoadManagement'
import SecurityCenter from './pages/SecurityCenter'
import FederatedLearning from './pages/FederatedLearning'
import ZoneAnalysis from './pages/ZoneAnalysis'
import EdgeNodes from './pages/EdgeNodes'
import Alerts from './pages/Alerts'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/load-management" element={<LoadManagement />} />
          <Route path="/security-center" element={<SecurityCenter />} />
          <Route path="/federated-learning" element={<FederatedLearning />} />
          <Route path="/zone-analysis" element={<ZoneAnalysis />} />
          <Route path="/edge-nodes" element={<EdgeNodes />} />
          <Route path="/alerts" element={<Alerts />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
