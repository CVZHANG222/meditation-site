import { useState } from "react";
import { Layout } from "./components/Layout";
import { useAmbientSound } from "./hooks/useAmbientSound";
import { useTheme } from "./hooks/useTheme";
import { About } from "./pages/About";
import { Breathing } from "./pages/Breathing";
import { Courses } from "./pages/Courses";
import { Home } from "./pages/Home";
import { Timer } from "./pages/Timer";
import type { AmbientSound, Page } from "./types/meditation";

function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [sound, setSound] = useState<AmbientSound>("none");
  const { theme, toggleTheme } = useTheme();
  useAmbientSound(sound);

  const page = {
    home: <Home onNavigate={setCurrentPage} />,
    timer: <Timer />,
    breathing: <Breathing />,
    courses: <Courses />,
    about: <About />,
  }[currentPage];

  return (
    <Layout
      currentPage={currentPage}
      onNavigate={setCurrentPage}
      theme={theme}
      onToggleTheme={toggleTheme}
      sound={sound}
      onChangeSound={setSound}
    >
      {page}
    </Layout>
  );
}

export default App;
