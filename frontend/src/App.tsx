// import { useEffect, useState } from "react";
import ContentPane from "./ContentPane";
import NavBar from "./NavBar";
import { Routes, Route } from "react-router-dom";
import { Home } from "./Home";
import MLB from "./components/mlb/MLB";
import { F1 } from "./components/f1/F1";
import { NHL } from "./components/nhl/NHL";
import MLBLayout from "./components/mlb/MLBLayout";
import MLBStandings from "./components/mlb/MLBStandings";
import NHLLayout from "./components/nhl/NHLLayout";
import MLBStatsPage from "./components/mlb/MLBStatsPage";
import MLBLivePage from "./components/mlb/MLBLivePage";
import NHLLivePage from "./components/nhl/NHLLivePage";
import NHLStandings from "./components/nhl/NHLStandings";
import NHLStatsPage from "./components/nhl/NHLStatsPage";
import F1Layout from "./components/f1/F1Layout";
import F1Standings from "./components/f1/F1Standings";
import F1LivePage from "./components/f1/F1LivePage";
import F1StatsPage from "./components/f1/F1StatsPage";

export default function App() {
  return (
    <div className="min-w-screen min-h-screen flex flex-col">
      <NavBar />
      <ContentPane>
        <Routes>
          <Route path="/" element={<Home />} />

          {/* MLB layout with children */}
          <Route path="/mlb" element={<MLBLayout />}>
            <Route index element={<MLB />} />
            <Route path="standings/:year" element={<MLBStandings />} />
            <Route path="stats" element={<MLBStatsPage />} />
            <Route path="live" element={<MLBLivePage />} />
          </Route>

          <Route path="/nhl" element={<NHLLayout />} >
            <Route index element={<NHL />} />
            <Route path="standings/:year" element={<NHLStandings />} />
            <Route path="stats" element={<NHLStatsPage />} />
            <Route path="live" element={<NHLLivePage />} />
          </Route>

          <Route path="/f1" element={<F1Layout />} >
            <Route index element={<F1 />} />
            <Route path="standings/:standingsType/:year" element={<F1Standings />} />
            <Route path="standings/:standingsType/:year/:driver" element={<F1Standings />} />
            <Route path="stats" element={<F1StatsPage />} />
            <Route path="live" element={<F1LivePage />} />
          </Route>

        </Routes>
      </ContentPane>
    </div>
  );
}