import { useState, useEffect, useRef } from 'react';
import { GameEngine } from './game/engine';
import { GameCanvas, CameraViewportState } from './components/GameCanvas';
import { HUD } from './components/HUD';
import { BriefingModal } from './components/BriefingModal';
import { AirWingPrepModal } from './components/AirWingPrepModal';
import { ArmamentModal } from './components/ArmamentModal';
import { TacticalMapModal } from './components/TacticalMapModal';
import { DockyardModal } from './components/DockyardModal';
import { BattleLogModal } from './components/BattleLogModal';
import { CodexModal } from './components/CodexModal';
import { GameOverModal } from './components/GameOverModal';
import { MainMenu } from './components/MainMenu';
import { FleetSelectScreen } from './components/FleetSelectScreen';
import {
  Ship,
  Aircraft,
  AircraftModel,
  AircraftRole,
  AircraftPayloadType,
  SectorIntel,
  GameScore,
  Era,
  Vector2D,
  AirWingLoadout,
  CombatLogEntry,
  GroundUnit,
  RequisitionItem,
  Island,
  Sonobuoy,
} from './types/game';
import { getRequisitionCatalog } from './game/requisition';
import { airfieldCards, newScore, nextSpeed, selectedUnitsOf } from './engineViews';
import { soundEngine } from './game/audio';
import { isMidSalvo, restoreBattle } from './game/save/battleSave';
import { OpeningDialog, SaveBody, SaveFile, SaveSlot, battleSaveFile, fleetSaveFile, isReadable } from './game/save/saveFile';
import { SaveModal, describeSave } from './components/SaveModal';
import { useDevHooks } from './useDevHooks';
import { useSaves } from './useSaves';
import { Settlement, StoryCampaign, advance, newStoryCampaign, settleEra } from './game/story/storyCampaign';

type Screen = 'menu' | 'fleet' | 'battle';

export default function App({ initialScreen = 'menu' }: { initialScreen?: Screen }) {
  const [screen, setScreen] = useState<Screen>(initialScreen);
  // Story campaign progress, whether the battle on the engine belongs to it, and that battle's settlement
  const [story, setStory] = useState<StoryCampaign | null>(null);
  const [isStoryBattle, setIsStoryBattle] = useState<boolean>(false);
  const [settlement, setSettlement] = useState<Settlement | null>(null);
  const [battleStarted, setBattleStarted] = useState<boolean>(initialScreen === 'battle');
  const [era, setEra] = useState<Era>('era1');
  const engineRef = useRef<GameEngine | null>(null);
  if (!engineRef.current) {
    engineRef.current = new GameEngine(1, 'era1');
  }
  const engine = engineRef.current;

  const [sectorNumber, setSectorNumber] = useState<number>(1);
  const [playerShips, setPlayerShips] = useState<Ship[]>(() => [...engine.playerShips]);
  const [enemyShips, setEnemyShips] = useState<Ship[]>(() => [...engine.enemyShips]);
  const [aircraft, setAircraft] = useState<Aircraft[]>(() => [...engine.aircraft]);
  const [groundUnits, setGroundUnits] = useState<GroundUnit[]>(() => [...engine.groundUnits]);
  const [sonobuoys, setSonobuoys] = useState<Sonobuoy[]>(() => [...engine.sonobuoys]);
  const [islands, setIslands] = useState<Island[]>(() => [...engine.islands]);
  const [intel, setIntel] = useState<SectorIntel | null>(engine.sectorIntel);
  const [score, setScore] = useState<GameScore>(() => ({ ...engine.score }));
  const [selectedUnitIds, setSelectedUnitIds] = useState<string[]>(() => [...engine.selectedUnitIds]);

  // Pier / Installation interactive map placement state
  const [activePlacementItem, setActivePlacementItem] = useState<RequisitionItem | null>(null);
  const [continuousStamp, setContinuousStamp] = useState<boolean>(true);
  const [sandboxStamp, setSandboxStamp] = useState<boolean>(false);

  // Simulation speed & pause state
  const [gameSpeed, setGameSpeed] = useState<number>(engine.gameSpeed);
  const [isPaused, setIsPaused] = useState<boolean>(engine.isPaused);

  // Active ordnance loadouts for each role
  const [activePayloads, setActivePayloads] = useState<Record<AircraftRole, AircraftPayloadType>>({
    ...engine.activePayloads,
  });

  // Camera external pan target & live viewport state (for minimap & theater plotter)
  const [externalCameraTarget, setExternalCameraTarget] = useState<Vector2D | null>(null);
  const [cameraViewport, setCameraViewport] = useState<CameraViewportState | null>(null);

  // Modal Dialogs
  const [isBriefingOpen, setIsBriefingOpen] = useState<boolean>(true);
  const [isAirPrepOpen, setIsAirPrepOpen] = useState<boolean>(false);
  const [isArmamentOpen, setIsArmamentOpen] = useState<boolean>(false);
  const [isBattleLogOpen, setIsBattleLogOpen] = useState<boolean>(false);
  const [isCodexOpen, setIsCodexOpen] = useState<boolean>(false);
  const [isMapOpen, setIsMapOpen] = useState<boolean>(false);
  const [radarLayerOn, setRadarLayerOn] = useState<boolean>(false);
  const [isDockyardOpen, setIsDockyardOpen] = useState<boolean>(false);
  const [isGameOverOpen, setIsGameOverOpen] = useState<boolean>(false);
  const [isVictory, setIsVictory] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  // Selected facility for popping up context dock ('carrier', 'airbase', 'engineer_construction', 'battalion_cp')
  const [selectedAirfacility, setSelectedAirfacility] = useState<{
    type: 'carrier' | 'airbase' | 'engineer_construction' | 'battalion_cp';
    id?: string;
    timestamp: number;
  } | null>(null);

  // Real-time Combat Logs
  const [combatLogs, setCombatLogs] = useState<CombatLogEntry[]>([...engine.combatLogs]);

  // CAP Orbit Area Designation Mode
  const [isDesignatingCap, setIsDesignatingCap] = useState<boolean>(false);
  // Passive Sonobuoy Drop Designation Mode
  const [isDesignatingSonobuoy, setIsDesignatingSonobuoy] = useState<boolean>(false);

  const handleStartCapDesignation = () => {
    setIsDesignatingSonobuoy(false);
    setActivePlacementItem(null);
    setIsDesignatingCap(true);
  };

  const handleConfirmCapTarget = (worldPos: Vector2D, box?: { x0: number; y0: number; x1: number; y1: number }) => {
    // Ships take the box as a lifeguard station; aircraft as a CAP area (a ships-only selection does not
    // send every airborne fighter there)
    const ids = engine.selectedUnitIds;
    const tookSar = engine.issueShipSarOrder(worldPos, ids, box);
    const planesSelected = engine.aircraft.some((a) => ids.includes(a.id) && a.side === 'player');
    if (planesSelected || !tookSar) engine.issueCapPatrolOrder(worldPos, ids, box);
    setPlayerShips([...engine.playerShips]);
    setAircraft([...engine.aircraft]);
    setCombatLogs([...engine.combatLogs]);
    setIsDesignatingCap(false);
  };

  const handleCancelCap = () => {
    setIsDesignatingCap(false);
  };

  const handleStartSonobuoyDesignation = () => {
    setIsDesignatingCap(false);
    setActivePlacementItem(null);
    setIsDesignatingSonobuoy(true);
  };

  const handleConfirmSonobuoyTarget = (worldPos: Vector2D, keepActive?: boolean) => {
    const ok = engine.orderDropSonobuoy(worldPos, selectedUnitIds);
    setAircraft([...engine.aircraft]);
    setCombatLogs([...engine.combatLogs]);
    if (!ok || !keepActive) {
      setIsDesignatingSonobuoy(false);
    }
  };

  const handleCancelSonobuoy = () => {
    setIsDesignatingSonobuoy(false);
  };

  const lastIslandsVer = useRef<number>(-1);
  const lastCombatLogsVer = useRef<number>(-1);
  const lastSelectedIdsStr = useRef<string>('');
  const lastGameTimeRef = useRef<number>(-1);

  const syncEngineSnapshot = () => {
    setPlayerShips([...engine.playerShips]);
    setEnemyShips([...engine.enemyShips]);
    setAircraft([...engine.aircraft]);
    setGroundUnits([...engine.groundUnits]);
    setSonobuoys([...engine.sonobuoys]);
    setIslands([...engine.islands]);
    setCombatLogs([...engine.combatLogs]);
    setSelectedUnitIds([...engine.selectedUnitIds]);
    setScore({ ...engine.score });
    setIsPaused(engine.isPaused);
    setGameSpeed(engine.gameSpeed);
  };

  // Sync React State from Engine tick (~8 Hz) - Pause-aware & dirty-checked
  useEffect(() => {
    if (screen !== 'battle') return;
    const timer = setInterval(() => {
      const simAdvanced = engine.gameTime !== lastGameTimeRef.current;
      if (simAdvanced) {
        lastGameTimeRef.current = engine.gameTime;
        setPlayerShips([...engine.playerShips]);
        setEnemyShips([...engine.enemyShips]);
        setAircraft([...engine.aircraft]);
        setGroundUnits([...engine.groundUnits]);
        setSonobuoys([...engine.sonobuoys]);
      }

      // Only sync selectedUnitIds if actual selection changed
      const idsStr = engine.selectedUnitIds.join(',');
      if (idsStr !== lastSelectedIdsStr.current) {
        lastSelectedIdsStr.current = idsStr;
        setSelectedUnitIds([...engine.selectedUnitIds]);
      }

      // Only update islands if installations or territory changed
      if (engine.islandsVersion !== lastIslandsVer.current) {
        lastIslandsVer.current = engine.islandsVersion;
        setIslands([...engine.islands]);
      }

      // Only update combatLogs if new log entry was added
      if (engine.combatLogsVersion !== lastCombatLogsVer.current) {
        lastCombatLogsVer.current = engine.combatLogsVersion;
        setCombatLogs([...engine.combatLogs]);
      }

      // Guard score object allocation
      setScore((prev) => {
        if (
          prev.totalScore !== engine.score.totalScore ||
          prev.enemyShipsSunk !== engine.score.enemyShipsSunk ||
          prev.stars !== engine.score.stars
        ) {
          return { ...engine.score };
        }
        return prev;
      });

      setIsPaused((prev) => (prev !== engine.isPaused ? engine.isPaused : prev));
      setGameSpeed((prev) => (prev !== engine.gameSpeed ? engine.gameSpeed : prev));

      if (engine.isVictory && !isGameOverOpen) {
        setIsVictory(true);
        if (isStoryBattle && story) setSettlement(settleEra(story, engine.playerShips));
        saves.autosave();
        setIsGameOverOpen(true);
      } else if (engine.isDefeat && !isGameOverOpen) {
        setIsVictory(false);
        setIsGameOverOpen(true);
      }
    }, 120);

    return () => clearInterval(timer);
  }, [engine, screen, isGameOverOpen, isStoryBattle, story]);

  const resetUiModesForTheater = () => {
    setIsDesignatingCap(false);
    setIsDesignatingSonobuoy(false);
    setActivePlacementItem(null);
    setSelectedAirfacility(null);
    setIsGameOverOpen(false);
    lastIslandsVer.current = -1;
    lastCombatLogsVer.current = -1;
    lastGameTimeRef.current = -1;
    const flagshipPos = engine.getFlagship()?.pos;
    if (flagshipPos) {
      setExternalCameraTarget({ ...flagshipPos });
    }
  };

  // Era Switcher
  const handleSetEra = (newEra: Era) => {
    setEra(newEra);
    engine.setEra(newEra);
    setIntel(engine.sectorIntel);
    setActivePayloads({ ...engine.activePayloads });
    resetUiModesForTheater();
    syncEngineSnapshot();
  };

  const handleLaunchModel = (model: AircraftModel, count: number = 2, payload?: AircraftPayloadType, carrierId?: string) => {
    engine.launchAircraft(model, count, payload, carrierId);
    setAircraft([...engine.aircraft]);
    setPlayerShips([...engine.playerShips]);
    setActivePayloads({ ...engine.activePayloads });
    setSelectedUnitIds([...engine.selectedUnitIds]);
  };

  const handleOrderSelected = (type: 'move' | 'attack' | 'patrol' | 'rtb' | 'idle') => {
    engine.issueOrderToSelected({ type });
  };

  const handleStopUnits = () => {
    engine.stopUnits();
  };

  const handleToggleMute = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
  };

  // Game Speed & Pause
  const handleSetGameSpeed = (speed: number) => {
    engine.setGameSpeed(speed);
    setGameSpeed(speed);
    setIsPaused(engine.isPaused);
  };

  const handleTogglePause = () => {
    const paused = engine.togglePause();
    setIsPaused(paused);
  };

  // Reconfigure Armament / Payload
  const handleSelectPayload = (role: AircraftRole, payload: AircraftPayloadType) => {
    engine.setRolePayload(role, payload);
    setActivePayloads({ ...engine.activePayloads });
  };

  // Pre-Battle Air Wing Custom Loadout
  const handleConfirmAirWingLoadout = (loadout: AirWingLoadout) => {
    engine.applyAirWingLoadout(loadout);
    setPlayerShips([...engine.playerShips]);
    setAircraft([...engine.aircraft]);
    setActivePayloads({ ...engine.activePayloads });
    // Unpause simulation upon entering battle!
    engine.isPaused = false;
    setIsPaused(false);
  };

  /** Starts a new battle in `newEra` at sector 1, with the story fleet if one is given. */
  const startBattle = (newEra: Era, fleet?: readonly string[]) => {
    engine.loadSector(1, newEra, undefined, fleet);
    setIsStoryBattle(!!fleet);
    showBattle('briefing');
  };

  /** Turns the screen to the battle now on the engine. */
  const showBattle = (dialog: OpeningDialog) => {
    setSectorNumber(engine.sectorNumber);
    setEra(engine.era);
    setIntel(engine.sectorIntel);
    setActivePayloads({ ...engine.activePayloads });
    resetUiModesForTheater();
    syncEngineSnapshot();
    setIsAirPrepOpen(dialog === 'airPrep');
    setIsBriefingOpen(dialog === 'briefing');
    setSettlement(null);
    setBattleStarted(true);
    setScreen('battle');
  };

  const captureSave = (slot: SaveSlot): SaveFile | null => {
    if (screen === 'fleet' && story) return fleetSaveFile(slot, story, engine.score, Date.now());
    if (!battleStarted) return null;
    const dialog = isBriefingOpen ? 'briefing' : isAirPrepOpen ? 'airPrep' : null;
    const camera = cameraViewport && { x: cameraViewport.x, y: cameraViewport.y };
    return battleSaveFile(slot, engine, { story, isStoryBattle, dialog, camera }, Date.now());
  };

  const restoreSave = (body: SaveBody): string | null => {
    resumeAfterSaves.current = false;
    setStory(body.story);
    setIsStoryBattle(body.isStoryBattle);
    if (!body.battle) {
      engine.score = { ...body.score };
      setBattleStarted(false);
      setIsGameOverOpen(false);
      setScreen('fleet');
      return null;
    }
    if (!restoreBattle(engine, body.battle)) {
      setBattleStarted(false);
      setScreen('menu');
      return '遊戲更新後地圖已改變，這場作戰無法繼續';
    }
    showBattle(body.dialog);
    if (body.camera) setExternalCameraTarget(body.camera);
    setRadarLayerOn(engine.showRadarCoverage);
    return null;
  };

  const isFighting = () => screen === 'battle' && !engine.isPaused && !engine.isVictory && !engine.isDefeat;
  const saves = useSaves({
    capture: captureSave,
    restore: restoreSave,
    autoSlot: isStoryBattle ? 'auto-story' : 'auto-single',
    isFighting,
    shouldWait: () => isMidSalvo(engine),
  });

  const latestSave = saves.saves.find(isReadable);

  // The battle stands still while the save window is open, then goes on if it was running
  const resumeAfterSaves = useRef(false);
  const handleOpenSaves = () => {
    resumeAfterSaves.current = isFighting();
    if (screen === 'battle') engine.isPaused = true;
    saves.open();
  };
  const handleCloseSaves = () => {
    if (resumeAfterSaves.current) engine.isPaused = false;
    saves.close();
  };
  const saveModal = saves.isOpen && (
    <SaveModal
      {...saves}
      canSave={screen !== 'menu'}
      replacesGame={screen !== 'menu' || battleStarted}
      onSave={saves.save}
      onLoad={saves.load}
      onDelete={saves.remove}
      onClose={handleCloseSaves}
    />
  );

  const handleOpenMenu = () => {
    if (!engine.isVictory && !engine.isDefeat) saves.autosave();
    engine.isPaused = true;
    setIsPaused(true);
    setScreen('menu');
  };

  const handleResumeBattle = () => {
    // The map view starts afresh: put the camera back where it was
    if (cameraViewport) setExternalCameraTarget({ x: cameraViewport.x, y: cameraViewport.y });
    setScreen('battle');
  };

  const handleStartStandalone = () => {
    engine.score = newScore();
    startBattle('era1');
  };

  const handleNewStory = () => {
    setStory(newStoryCampaign());
    engine.score = newScore();
    openFleetSelect();
  };

  /** A story battle ends here: it could not be settled against a fleet chosen afterwards. */
  const openFleetSelect = () => {
    if (isStoryBattle) setBattleStarted(false);
    setIsGameOverOpen(false);
    setScreen('fleet');
  };

  const handleNextSector = () => {
    if (isStoryBattle) {
      const next = settlement && advance(settlement);
      setStory(next);
      if (next) {
        saves.store(fleetSaveFile('auto-story', next, engine.score, Date.now()));
        openFleetSelect();
      } else {
        saves.remove('auto-story');
        setBattleStarted(false);
        setIsGameOverOpen(false);
        setScreen('menu');
      }
      return;
    }
    const nextSector = sectorNumber + 1;
    setSectorNumber(nextSector);
    engine.loadSector(nextSector, era);
    setIntel(engine.sectorIntel);
    resetUiModesForTheater();
    syncEngineSnapshot();
    setIsAirPrepOpen(true);
  };

  const handleRestart = () => {
    if (isStoryBattle) {
      openFleetSelect();
      return;
    }
    engine.score = newScore();
    startBattle(era);
  };

  const handleCycleSpeed = (delta: 1 | -1) => handleSetGameSpeed(nextSpeed(engine.gameSpeed, delta));

  const flagship = engine.getFlagship();
  const radarCoverage = radarLayerOn ? engine.getRadarCoverage() : undefined;

  const selectedUnits = selectedUnitsOf(engine, playerShips, aircraft, groundUnits, selectedUnitIds);

  useDevHooks(engine, setExternalCameraTarget);

  if (screen === 'menu') {
    return (
      <>
        <MainMenu
          canResume={battleStarted}
          latestSave={latestSave ? describeSave(latestSave) : null}
          onLoadLatest={() => latestSave && saves.load(latestSave.slot)}
          onOpenSaves={handleOpenSaves}
          storyBattleWaiting={battleStarted && isStoryBattle}
          story={story}
          onResume={handleResumeBattle}
          onStandalone={handleStartStandalone}
          onNewStory={handleNewStory}
          onContinueStory={openFleetSelect}
        />
        {saveModal}
      </>
    );
  }

  if (screen === 'fleet' && story) {
    return (
      <>
        <FleetSelectScreen
          story={story}
          onChange={setStory}
          onConfirm={() => startBattle(story.era, story.fleet)}
          onBack={() => setScreen('menu')}
          onOpenSaves={handleOpenSaves}
        />
        {saveModal}
      </>
    );
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#06101E] text-slate-100 select-none">
      {/* 2D HTML5 Vector RTS Game Canvas */}
      <GameCanvas
        engine={engine}
        onSelectUnits={(ids) => setSelectedUnitIds(ids)}
        onToggleMap={() => setIsMapOpen((prev) => !prev)}
        onTogglePause={handleTogglePause}
        onRadarLayerChange={setRadarLayerOn}
        onCycleSpeed={handleCycleSpeed}
        externalCameraTarget={externalCameraTarget}
        onClearCameraTarget={() => setExternalCameraTarget(null)}
        onCameraChange={setCameraViewport}
        onSelectAirfacility={(facilityType, facilityId) => {
          if (!facilityType) {
            setSelectedAirfacility(null);
          } else {
            setSelectedAirfacility({
              type: facilityType,
              id: facilityId,
              timestamp: Date.now(),
            });
          }
        }}
        isDesignatingCap={isDesignatingCap}
        onConfirmCapTarget={handleConfirmCapTarget}
        onCancelCap={handleCancelCap}
        isDesignatingSonobuoy={isDesignatingSonobuoy}
        onConfirmSonobuoyTarget={handleConfirmSonobuoyTarget}
        onCancelSonobuoy={handleCancelSonobuoy}
        activePlacementItem={activePlacementItem}
        onConfirmPlacement={(item, worldPos) => {
          const success = engine.purchaseRequisition(item, undefined, worldPos, sandboxStamp);
          if (success) {
            setIslands([...engine.islands]);
            setPlayerShips([...engine.playerShips]);
            setAircraft([...engine.aircraft]);
            if (!continuousStamp) {
              setActivePlacementItem(null);
            }
          }
        }}
        onCancelPlacement={() => setActivePlacementItem(null)}
        onTogglePlacement={() => {
          setActivePlacementItem((prev) => {
            if (prev) return null;
            const catalog = getRequisitionCatalog(era);
            return (
              catalog.find((i) => i.id === 'req-fac-pontoon-pier') ||
              catalog.find((i) => i.category === 'installations') ||
              null
            );
          });
        }}
      />

      {/* Top and Bottom Air-Warfare Centered RTS Plotter HUD */}
      <HUD
        selectedAirfacility={selectedAirfacility}
        isDesignatingCap={isDesignatingCap}
        onStartCapDesignation={handleStartCapDesignation}
        onStartRebase={(ids) => {
          engine.selectUnits(ids, false);
          engine.isDesignatingEscort = false;
          engine.isDesignatingRebase = true;
        }}
        onToggleDipping={() => {
          engine.toggleDippingSonar();
          setAircraft([...engine.aircraft]);
        }}
        onToggleFoxhole={() => {
          engine.toggleFoxholes();
          setGroundUnits([...engine.groundUnits]);
        }}
        onToggleEmcon={() => {
          engine.toggleEmcon();
          setPlayerShips([...engine.playerShips]);
        }}
        onLaunchMoss={() => {
          engine.launchMossSelected();
          setPlayerShips([...engine.playerShips]);
        }}
        onSetGunRoe={(key, value) => {
          engine.setGunRoe(key, value);
          setPlayerShips([...engine.playerShips]);
        }}
        onStartEscort={(ids) => {
          engine.selectUnits(ids, false);
          engine.isDesignatingRebase = false;
          engine.isDesignatingEscort = true;
        }}
        onCancelCap={handleCancelCap}
        sonobuoys={sonobuoys}
        isDesignatingSonobuoy={isDesignatingSonobuoy}
        onStartSonobuoyDesignation={handleStartSonobuoyDesignation}
        onCancelSonobuoy={handleCancelSonobuoy}
        flagship={flagship}
        playerShips={playerShips}
        enemyShips={enemyShips}
        aircraft={aircraft}
        groundUnits={groundUnits}
        alliedShips={engine.alliedShips}
        islands={islands}
        worldSize={engine.worldSize}
        era={era}
        onSetEra={handleSetEra}
        storyMode={isStoryBattle}
        onOpenMenu={handleOpenMenu}
        onOpenSaves={handleOpenSaves}
        selectedUnits={selectedUnits}
        onLaunchModel={handleLaunchModel}
        onOrderSelected={handleOrderSelected}
        onStopUnits={handleStopUnits}
        intel={intel}
        score={score}
        onOpenBriefing={() => setIsBriefingOpen(true)}
        onOpenMap={() => setIsMapOpen(true)}
        radarLayerOn={radarLayerOn}
        radarCoverage={radarCoverage}
        onToggleRadarLayer={() => {
          engine.showRadarCoverage = !engine.showRadarCoverage;
          setRadarLayerOn(engine.showRadarCoverage);
        }}
        onOpenDockyard={() => setIsDockyardOpen(true)}
        onOpenAirPrep={() => setIsAirPrepOpen(true)}
        onOpenArmament={() => setIsArmamentOpen(true)}
        onOpenBattleLog={() => setIsBattleLogOpen(true)}
        onOpenCodex={() => setIsCodexOpen(true)}
        combatLogs={combatLogs}
        gameSpeed={gameSpeed}
        isPaused={isPaused}
        onSetGameSpeed={handleSetGameSpeed}
        onTogglePause={handleTogglePause}
        activePayloads={activePayloads}
        onSelectPayload={handleSelectPayload}
        onMiniMapClick={(pos) => setExternalCameraTarget(pos)}
        cameraViewport={cameraViewport}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        airbasePlanes={engine.airbasePlanes}
        airbaseReplenishTimer={engine.airbaseReplenishTimer}
        convoyReinforceTimer={engine.convoyReinforceTimer}
        nextConvoyEscort={engine.nextConvoyEscort}
        resources={engine.getResourceState()}
        escalation={engine.escalation}
        casualties={engine.casualties}
        activeBannerAlerts={engine.activeBannerAlerts}
        activePlacementItem={activePlacementItem}
        continuousStamp={continuousStamp}
        onToggleContinuousStamp={() => setContinuousStamp((prev) => !prev)}
        sandboxStamp={sandboxStamp}
        onToggleSandboxStamp={() => setSandboxStamp((prev) => !prev)}
        onStartPlacement={(item) => setActivePlacementItem(item)}
        onCancelPlacement={() => setActivePlacementItem(null)}
        onPurchaseRequisition={(item, targetIslandId, customPos) => {
          const success = engine.purchaseRequisition(item, targetIslandId, customPos);
          setPlayerShips([...engine.playerShips]);
          setAircraft([...engine.aircraft]);
          setGroundUnits([...engine.groundUnits]);
          setIslands([...engine.islands]);
          return success;
        }}
        airfields={airfieldCards(engine)}
        onTransferPlanes={(model, count, fromId, toId) => {
          engine.transferAircraft(model, count, fromId, toId);
          setAircraft([...engine.aircraft]);
          setPlayerShips([...engine.playerShips]);
        }}
        onLaunchAirbaseSortie={(model, count, payload, airfieldId) => {
          engine.launchAirbaseSortie(model, count, payload, undefined, airfieldId);
          setAircraft([...engine.aircraft]);
        }}
        onToggleTransportEmbark={(transportId) => {
          engine.toggleTransportEmbarkDisembark(transportId);
          setPlayerShips([...engine.playerShips]);
          setGroundUnits([...engine.groundUnits]);
        }}
        onTriggerLSMRocket={(lsmrId) => {
          engine.triggerLSMRocketBarrage(lsmrId);
          setPlayerShips([...engine.playerShips]);
        }}
        onBuildAirfield={(engineerId) => {
          engine.buildAirfield(engineerId);
          setPlayerShips([...engine.playerShips]);
        }}
        onUnloadAircraft={() => {
          engine.unloadSelectedAircraft();
          setAircraft([...engine.aircraft]);
          setGroundUnits([...engine.groundUnits]);
          setIslands([...engine.islands]);
        }}
      />

      {/* Tactical Operational Dispatch / Briefing */}
      <BriefingModal
        isOpen={isBriefingOpen}
        onClose={() => {
          setIsBriefingOpen(false);
        }}
        intel={intel}
        onStart={() => {
          setIsBriefingOpen(false);
          setIsAirPrepOpen(true);
        }}
        onQuickStart={() => {
          setIsBriefingOpen(false);
          engine.isPaused = false;
          setIsPaused(false);
        }}
      />

      {/* Pre-Battle Air Wing Loadout Preparation Modal */}
      <AirWingPrepModal
        isOpen={isAirPrepOpen}
        onClose={() => setIsAirPrepOpen(false)}
        era={era}
        intel={intel}
        onConfirmLoadout={handleConfirmAirWingLoadout}
      />

      {/* Mid-Battle Aircraft Armament / Payload Reconfiguration Modal */}
      <ArmamentModal
        isOpen={isArmamentOpen}
        onClose={() => setIsArmamentOpen(false)}
        era={era}
        activePayloads={activePayloads}
        onSelectPayload={handleSelectPayload}
      />

      {/* Tactical Battle Log Modal */}
      <CodexModal isOpen={isCodexOpen} onClose={() => setIsCodexOpen(false)} era={era} />
      <BattleLogModal
        isOpen={isBattleLogOpen}
        onClose={() => setIsBattleLogOpen(false)}
        combatLogs={combatLogs}
        casualties={engine.casualties}
        resourceState={engine.getResourceState()}
        onClearLogs={() => {
          engine.combatLogs = [];
          setCombatLogs([]);
        }}
        era={engine.era}
      />

      {/* Full Theater Map Modal */}
      <TacticalMapModal
        isOpen={isMapOpen}
        onClose={() => setIsMapOpen(false)}
        worldSize={engine.worldSize}
        islands={islands}
        playerShips={playerShips}
        alliedShips={engine.alliedShips}
        enemyShips={enemyShips}
        aircraft={aircraft}
        groundUnits={groundUnits}
        sonobuoys={sonobuoys}
        cameraViewport={cameraViewport}
        onFocusWorldPos={(pos) => {
          setExternalCameraTarget(pos);
          setIsMapOpen(false);
        }}
        sectorName={intel?.sectorName || 'Coral Atoll'}
        era={engine.era}
        radarCoverage={radarCoverage}
      />

      {/* Pearl Harbor Dockyard & Era Modernization */}
      <DockyardModal
        isOpen={isDockyardOpen}
        onClose={() => setIsDockyardOpen(false)}
        era={era}
        onSetEra={handleSetEra}
        canAdvance={engine.isVictory}
        onNextSector={handleNextSector}
      />

      {/* After-Action Debriefing / Victory / Defeat */}
      {isGameOverOpen && (
        <GameOverModal
          isVictory={isVictory}
          score={score}
          intel={intel}
          outcome={engine.outcome}
          casualties={engine.casualties}
          onNextSector={handleNextSector}
          onRestart={handleRestart}
          story={isStoryBattle ? settlement ?? 'defeat' : undefined}
        />
      )}
      {saveModal}
    </div>
  );
}
