import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import Overview from './pages/Overview.jsx';
import LoadManagement from './pages/LoadManagement.jsx';
import SecurityCenter from './pages/SecurityCenter.jsx';
import FederatedLearning from './pages/FederatedLearning.jsx';
import ZoneAnalysis from './pages/ZoneAnalysis.jsx';
import EdgeNodes from './pages/EdgeNodes.jsx';
import Alerts from './pages/Alerts.jsx';
function App() {
    return (<Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Overview />}/>
          <Route path="/load-management" element={<LoadManagement />}/>
          <Route path="/security-center" element={<SecurityCenter />}/>
          <Route path="/federated-learning" element={<FederatedLearning />}/>
          <Route path="/zone-analysis" element={<ZoneAnalysis />}/>
          <Route path="/edge-nodes" element={<EdgeNodes />}/>
          <Route path="/alerts" element={<Alerts />}/>
        </Routes>
      </Layout>
    </Router>);
}
export default App;
