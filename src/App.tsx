
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import WelcomeScreen from './pages/WelcomeScreen';
import MenuScreen from './pages/MenuScreen';
import ReaderScreen from './pages/ReaderScreen';
import AIAssistantScreen from './pages/AIAssistantScreen';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />
        <Route path="/intro" element={<ReaderScreen />} />
        <Route path="/read/intro" element={<Navigate to="/intro" replace />} />
        <Route path="/menu" element={<MenuScreen />} />
        <Route path="/read/:id" element={<ReaderScreen />} />
        <Route path="/ai-assistant" element={<AIAssistantScreen />} />
      </Routes>
    </BrowserRouter>
  );
}
